# Generators

> Source: [https://javascript.info/generators](https://javascript.info/generators)

<!-- fetched: 2026-09-14 -->

Regular functions return only one, single value (or nothing).

Generators can return (“yield”) multiple values, one after another, on-demand. Think of a vending machine: you press the button, it drops one can, then waits. Press again, it drops another. Generators work the same way — each request gives you one value, then it pauses. They work great with [iterables](/iterable), allowing to create data streams with ease.

## [Generator functions](#generator-functions)

To create a generator, we need a special syntax construct: `function*`, so-called “generator function”.

It looks like this:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}
```

Generator functions behave differently from regular ones. When such a function is called, it doesn’t run its code right away. Instead, it returns a special object, called a “generator object” — like getting a TV remote: the machine won’t run until you press a button.

Here, take a look:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

// "generator function" creates "generator object"
let generator = generateSequence();
alert(generator); // [object Generator]
```

The function code execution hasn’t started yet:

![](/article/generators/generateSequence-1.svg)

The main method of a generator is `next()`. Each call to `next()` runs the code until the nearest `yield <value>` statement (`value` can be omitted, then it’s `undefined`). Then the function pauses, and the yielded `value` goes back to the outer code.

In everyday words: `next()` is like pressing the remote button. Each press runs the code up to the next `yield`, which acts like a “pause here” sign.

The result of `next()` is always an object with two properties:

- `value`: the yielded value.
- `done`: `true` if the function code has finished, otherwise `false`.

For instance, here we create the generator and get its first yielded value:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

let generator = generateSequence();

let one = generator.next();

alert(JSON.stringify(one)); // {value: 1, done: false}
```

As of now, we got the first value only, and the function execution is on the second line:

![](/article/generators/generateSequence-2.svg)

Let’s call `generator.next()` again. It resumes the code execution and returns the next `yield`:

```
let two = generator.next();

alert(JSON.stringify(two)); // {value: 2, done: false}
```

![](/article/generators/generateSequence-3.svg)

And, if we call it a third time, the execution reaches the `return` statement that finishes the function:

```
let three = generator.next();

alert(JSON.stringify(three)); // {value: 3, done: true}
```

![](/article/generators/generateSequence-4.svg)

Now the generator is done. We see it from `done:true`, and we process `value:3` as the final result.

New calls to `generator.next()` don’t make sense any more. If we do them, they return the same object: `{done: true}`.

`function* f(…)` or `function *f(…)`?

Both syntaxes are correct.

But usually the first syntax is preferred. The star `*` says “this is a generator function” — it describes the kind, not the name, so it should stick with the `function` keyword.

> **One-line summary:** Calling a generator function doesn’t run the code; each `next()` call runs it up to the nearest `yield`, hands out the value, then pauses.

## [Generators are iterable](#generators-are-iterable)

As you probably guessed from the `next()` method, generators are [iterable](/iterable).

That means `for..of` can loop over their values:

```
function* generateSequence() {
  yield 1;
  yield 2;
  return 3;
}

let generator = generateSequence();

for(let value of generator) {
  alert(value); // 1, then 2
}
```

Much nicer than calling `.next().value` over and over, right?

…But look carefully: the example shows `1`, then `2`, and that’s all. It never shows `3`!

Why? `for..of` iteration ignores the final `value` when `done: true`. So, if we want all results shown, we must return them with `yield`:

```
function* generateSequence() {
  yield 1;
  yield 2;
  yield 3;
}

let generator = generateSequence();

for(let value of generator) {
  alert(value); // 1, then 2, then 3
}
```

Because generators are iterable, we can use everything built for iterables. For example, the spread syntax `...`:

```
function* generateSequence() {
  yield 1;
  yield 2;
  yield 3;
}

let sequence = [0, ...generateSequence()];

alert(sequence); // 0, 1, 2, 3
```

In the code above, `...generateSequence()` turns the iterable generator object into an array of items (read more about the spread syntax in the chapter [Rest parameters and spread syntax](/rest-parameters-spread#spread-syntax))

> **One-line summary:** Generators are iterable, so `for..of` and spread `...` work out of the box — but `for..of` skips the final `return` value.

## [Using generators for iterables](#using-generators-for-iterables)

This section shows how generators turn long, manual iterator code into a few lines.

Some time ago, in the chapter [Iterables](/iterable) we created an iterable `range` object that returns values `from..to`.

Here’s the old code, to refresh your memory:

```
let range = {
  from: 1,
  to: 5,

  // for..of range calls this method once in the very beginning
  [Symbol.iterator]() {
    // ...it returns the iterator object:
    // onward, for..of works only with that object, asking it for next values
    return {
      current: this.from,
      last: this.to,

      // next() is called on each iteration by the for..of loop
      next() {
        // it should return the value as an object {done:.., value :...}
        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

// iteration over range returns numbers from range.from to range.to
alert([...range]); // 1,2,3,4,5
```

We can swap all that machinery for a generator function by setting it as `Symbol.iterator`.

Here’s the same `range`, but much more compact:

```
let range = {
  from: 1,
  to: 5,

  *[Symbol.iterator]() { // a shorthand for [Symbol.iterator]: function*()
    for(let value = this.from; value <= this.to; value++) {
      yield value;
    }
  }
};

alert( [...range] ); // 1,2,3,4,5
```

That works because `range[Symbol.iterator]()` now returns a generator. Its methods are exactly what `for..of` expects:

- it has a `.next()` method
- that returns values in the form `{value: ..., done: true/false}`

That’s no coincidence. Generators were added to JavaScript precisely to make iterators easy.

The generator version is much shorter than the original iterable code of `range`. The behavior stays the same.

Generators may generate values forever

The examples above produce finite sequences. But we can also make a generator that yields values forever — say, an unending stream of pseudo-random numbers.

Such a generator needs a `break` (or `return`) inside `for..of`. Otherwise the loop repeats forever and hangs.

> **One-line summary:** Setting a generator as `[Symbol.iterator]` gives you a full iterable with far less code — and a generator can even run forever if you don’t stop it.

## [Generator composition](#generator-composition)

This section shows how to chain generators into one — handy when you need to merge several value streams.

Generator composition is a special feature that lets generators transparently “embed” each other.

For instance, we have a function that generates a sequence of numbers:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
```

Now we’d like to reuse it to generate a more complex sequence:

- first, digits `0..9` (with character codes 48…57),
- followed by uppercase alphabet letters `A..Z` (character codes 65…90)
- followed by lowercase alphabet letters `a..z` (character codes 97…122)

We can use this sequence e.g. to create passwords by selecting characters from it (could add syntax characters as well), but let’s generate it first.

A regular function would call each helper, store the results, and join them at the end.

Generators have a special `yield*` syntax instead. It “embeds” (composes) one generator into another — like joining two water hoses: values flow straight through, with no bucket in between.

The composed generator:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

function* generatePasswordCodes() {

  // 0..9
  yield* generateSequence(48, 57);

  // A..Z
  yield* generateSequence(65, 90);

  // a..z
  yield* generateSequence(97, 122);

}

let str = '';

for(let code of generatePasswordCodes()) {
  str += String.fromCharCode(code);
}

alert(str); // 0..9A..Za..z
```

The `yield*` directive *delegates* the execution to another generator. In plain words: `yield* gen` iterates over the generator `gen` and transparently forwards its yields outside. It’s as if the outer generator yielded those values itself.

The result is the same as if we inlined the code from nested generators:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

function* generateAlphaNum() {

  // yield* generateSequence(48, 57);
  for (let i = 48; i <= 57; i++) yield i;

  // yield* generateSequence(65, 90);
  for (let i = 65; i <= 90; i++) yield i;

  // yield* generateSequence(97, 122);
  for (let i = 97; i <= 122; i++) yield i;

}

let str = '';

for(let code of generateAlphaNum()) {
  str += String.fromCharCode(code);
}

alert(str); // 0..9A..Za..z
```

A generator composition is a natural way to insert a flow of one generator into another. It doesn’t use extra memory to store intermediate results.

> **One-line summary:** `yield*` lets one generator borrow another and emit its values as its own — no extra memory for intermediate results.

## [“yield” is a two-way street](#yield-is-a-two-way-street)

This section reveals the real power of generators: they can also receive values, not just produce them.

Until this moment, generators were similar to iterable objects, with a special syntax to generate values. But in fact they are much more powerful and flexible.

That’s because `yield` is a two-way street: it not only returns the result to the outside, but also can pass the value inside the generator.

To do so, we call `generator.next(arg)` with an argument. That argument becomes the result of `yield`.

Think of a ping-pong match: the outer code hits the ball (a value) in, and the generator hits one back.

Let’s see an example:

```
function* gen() {
  // Pass a question to the outer code and wait for an answer
  let result = yield "2 + 2 = ?"; // (*)

  alert(result);
}

let generator = gen();

let question = generator.next().value; // <-- yield returns the value

generator.next(4); // --> pass the result into the generator
```

![](/article/generators/genYield2.svg)

1. The first call `generator.next()` must be made without an argument (any argument is ignored). It starts the execution and returns the result of the first `yield "2+2=?"`. The generator then pauses, staying on the line `(*)`.
2. Then, as shown at the picture above, the result of `yield` gets into the `question` variable in the calling code.
3. On `generator.next(4)`, the generator resumes, and `4` gets in as the result: `let result = 4`.

Please note, the outer code does not have to immediately call `next(4)`. It may take time. That’s not a problem: the generator will wait.

For instance:

```
// resume the generator after some time
setTimeout(() => generator.next(4), 1000);
```

As we can see, unlike regular functions, a generator and the calling code can exchange results by passing values in `next/yield`.

To make things more obvious, here’s another example, with more calls:

```
function* gen() {
  let ask1 = yield "2 + 2 = ?";

  alert(ask1); // 4

  let ask2 = yield "3 * 3 = ?"

  alert(ask2); // 9
}

let generator = gen();

alert( generator.next().value ); // "2 + 2 = ?"

alert( generator.next(4).value ); // "3 * 3 = ?"

alert( generator.next(9).done ); // true
```

The execution picture:

![](/article/generators/genYield2-2.svg)

1. The first `.next()` starts the execution… It reaches the first `yield`.
2. The result is returned to the outer code.
3. The second `.next(4)` passes `4` back as the result of the first `yield`, and resumes the execution.
4. …It reaches the second `yield`, which becomes the result of the generator call.
5. The third `next(9)` passes `9` in as the result of the second `yield`. The execution then reaches the end of the function, so `done: true`.

It’s like a “ping-pong” game. Each `next(value)` (except the first) passes a value in; it becomes the result of the current `yield`. Then you get back the result of the next `yield`.

> **One-line summary:** `next(arg)` feeds a value into the generator as the result of `yield`, so the two sides can talk back and forth like ping-pong.

## [generator.throw](#generator-throw)

This section shows how to throw an error into the generator from outside — useful when the calling code must signal that something went wrong.

As we observed in the examples above, the outer code may pass a value into the generator, as the result of `yield`.

…But it can also initiate (throw) an error there. That’s natural, as an error is a kind of result.

To pass an error into a `yield`, we should call `generator.throw(err)`. In that case, the `err` is thrown in the line with that `yield`.

For instance, here the yield of `"2 + 2 = ?"` leads to an error:

```
function* gen() {
  try {
    let result = yield "2 + 2 = ?"; // (1)

    alert("The execution does not reach here, because the exception is thrown above");
  } catch(e) {
    alert(e); // shows the error
  }
}

let generator = gen();

let question = generator.next().value;

generator.throw(new Error("The answer is not found in my database")); // (2)
```

The error, thrown into the generator at line `(2)`, leads to an exception in line `(1)` with `yield`. In the example above, `try..catch` catches it and shows it.

If we don’t catch it, then just like any exception, it “falls out” the generator into the calling code.

The current line of the calling code is the line with `generator.throw`, labelled as `(2)`. So we can catch it here, like this:

```
function* generate() {
  let result = yield "2 + 2 = ?"; // Error in this line
}

let generator = generate();

let question = generator.next().value;

try {
  generator.throw(new Error("The answer is not found in my database"));
} catch(e) {
  alert(e); // shows the error
}
```

If we don’t catch the error there, then, as usual, it falls through to the outer calling code (if any) and, if uncaught, kills the script.

> **One-line summary:** `generator.throw(err)` throws the error at the paused `yield` — the generator can catch it with `try..catch`, or it falls out like any exception.

## [generator.return](#generator-return)

This section shows how to stop a generator from outside, no matter where it is.

`generator.return(value)` finishes the generator execution and return the given `value`. It’s like a “power off” button: the machine stops at once.

```
function* gen() {
  yield 1;
  yield 2;
  yield 3;
}

const g = gen();

g.next();        // { value: 1, done: false }
g.return('foo'); // { value: "foo", done: true }
g.next();        // { value: undefined, done: true }
```

If we again use `generator.return()` in a completed generator, it will return that value again ([MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Generator/return)).

Often we don’t use it, as most of time we want to get all returning values. But it can be useful when we want to stop the generator under a specific condition.

> **One-line summary:** `generator.return(value)` shuts the generator down immediately and hands back `value` as the final result.

## [Summary](#summary)

- Generators are created by generator functions `function* f(…) {…}`.
- Inside generators (only) there exists a `yield` operator.
- The outer code and the generator may exchange results via `next/yield` calls.

In modern JavaScript, generators are rare. But sometimes they shine: a function that talks with the calling code while running is quite unique. And, surely, they are great for making iterable objects.

Also, in the next chapter we’ll learn async generators, which are used to read streams of asynchronously generated data (e.g paginated fetches over a network) in `for await ... of` loops.

In web-programming we often work with streamed data, so that’s another very important use case.

> **One-line summary:** Generators are created with `function*`, use `yield`, and can exchange data with the caller — great for iterables and async streams.

---

---

## Tasks

## [Tasks](#tasks)

### [Pseudo-random generator](#pseudo-random-generator)

There are many areas where we need random data.

One of them is testing. We may need random data: text, numbers, etc. to test things out well.

In JavaScript, we could use `Math.random()`. But if something goes wrong, we’d like to repeat the test with exactly the same data.

For that, so called “seeded pseudo-random generators” are used. Think of a seed like a planting seed: the same seed always grows the same plant. The generator takes a first value (the seed) and builds the next ones with a formula. The same seed gives the same sequence, so the whole flow is easily reproducible. We only need to remember the seed.

An example of such formula, that generates somewhat uniformly distributed values:

```
next = previous * 16807 % 2147483647
```

If we use `1` as the seed, the values will be:

1. `16807`
2. `282475249`
3. `1622650073`
4. …and so on…

The task is to create a generator function `pseudoRandom(seed)` that takes `seed` and creates the generator with this formula.

Usage example:

```
let generator = pseudoRandom(1);

alert(generator.next().value); // 16807
alert(generator.next().value); // 282475249
alert(generator.next().value); // 1622650073
```

[Open a sandbox with tests.](https://plnkr.co/edit/CKGufQMDfkwSF7x0?p=preview)

solution

```
function* pseudoRandom(seed) {
  let value = seed;

  while(true) {
    value = value * 16807 % 2147483647;
    yield value;
  }

};

let generator = pseudoRandom(1);

alert(generator.next().value); // 16807
alert(generator.next().value); // 282475249
alert(generator.next().value); // 1622650073
```

Please note, the same can be done with a regular function, like this:

```
function pseudoRandom(seed) {
  let value = seed;

  return function() {
    value = value * 16807 % 2147483647;
    return value;
  }
}

let generator = pseudoRandom(1);

alert(generator()); // 16807
alert(generator()); // 282475249
alert(generator()); // 1622650073
```

That also works. But then we lose `for..of` iteration and generator composition, which may be useful elsewhere.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/kO26Hfb7SKYVx0rq?p=preview)

> **One-line summary:** A closure can replace a generator here, but you lose `for..of` and `yield*` along the way.