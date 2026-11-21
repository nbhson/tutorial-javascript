# Variable scope, closure

> Source: [https://javascript.info/closure](https://javascript.info/closure)

<!-- fetched: 2026-09-14 -->

JavaScript is a function-first language. You can create a function anytime. You can hand it to another function, and call it later from a totally different spot.

We already know a function can read variables outside of it (“outer” variables).

But here’s the puzzle: what if those outer variables change after the function is created? Does the function see the new values or the old ones?

And if the function travels elsewhere and gets called there, can it still reach the outer variables from its birthplace?

Let’s dig in and answer these questions, plus harder ones.

We’ll talk about `let/const` variables here

JavaScript has 3 ways to declare a variable: `let`, `const` (the modern pair), and `var` (the old-timer).

- In this article we’ll use `let` variables in examples.
- Variables, declared with `const`, behave the same, so this article is about `const` too.
- The old `var` has some notable differences, they will be covered in the article [The old "var"](/var).

## [Code blocks](#code-blocks)

If a variable is declared inside a code block `{...}`, it’s only visible inside that block. Think of a block as a closed room: anything you put inside stays inside.

For example:

```
{
  // do some job with local variables that should not be seen outside

  let message = "Hello"; // only visible in this block

  alert(message); // Hello
}

alert(message); // Error: message is not defined
```

We can use this to isolate a piece of code that does its own task, with variables that only belong to it. Like two hotel rooms both named “Room 101” — they’re on different floors, so no clash:

```
{
  // show message
  let message = "Hello";
  alert(message);
}

{
  // show another message
  let message = "Goodbye";
  alert(message);
}
```

There’d be an error without blocks

Please note, without separate blocks there would be an error, if we use `let` with the existing variable name. It’s like registering the same guest twice in one hotel — the system rejects it:

```
// show message
let message = "Hello";
alert(message);

// show another message
let message = "Goodbye"; // Error: variable already declared
alert(message);
```

For `if`, `for`, `while` and so on, variables declared in `{...}` are also only visible inside:

```
if (true) {
  let phrase = "Hello!";

  alert(phrase); // Hello!
}

alert(phrase); // Error, no such variable!
```

Here, after `if` finishes, the `alert` below won’t see the `phrase`, hence the error. The room is closed and the variable goes with it.

That’s great, as it allows us to create block-local variables, specific to an `if` branch.

The similar thing holds true for `for` and `while` loops:

```
for (let i = 0; i < 3; i++) {
  // the variable i is only visible inside this for
  alert(i); // 0, then 1, then 2
}

alert(i); // Error, no such variable
```

Visually, `let i` is outside of `{...}`. But the `for` construct is special here: the variable, declared inside it, is considered a part of the block.

> **One-line summary:** A variable born inside `{...}` lives and dies inside that block — nothing outside can see it.

## [Nested functions](#nested-functions)

A function is called “nested” when it is created inside another function. Think of a helper who works in the same office as you — they can grab anything on your desk.

It is easily possible to do this with JavaScript.

We can use it to organize our code, like this:

```
function sayHiBye(firstName, lastName) {

  // helper nested function to use below
  function getFullName() {
    return firstName + " " + lastName;
  }

  alert( "Hello, " + getFullName() );
  alert( "Bye, " + getFullName() );

}
```

Here the *nested* function `getFullName()` is made for convenience. It can access the outer variables and so can return the full name. Nested functions are quite common in JavaScript.

What’s much more interesting, a nested function can be returned: either as a property of a new object or as a result by itself. It can then be used somewhere else. No matter where, it still has access to the same outer variables. It’s like an employee moving to a branch office — they still remember the HQ phone book.

Below, `makeCounter` creates the “counter” function that returns the next number on each invocation:

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();

alert( counter() ); // 0
alert( counter() ); // 1
alert( counter() ); // 2
```

Despite being simple, slightly modified variants of that code have practical uses, for instance, as a [random number generator](https://en.wikipedia.org/wiki/Pseudorandom_number_generator) to generate random values for automated tests.

How does this work? If we create multiple counters, will they be independent? What’s going on with the variables here?

Understanding such things is great for the overall knowledge of JavaScript and beneficial for more complex scenarios. So let’s go a bit in-depth.

> **One-line summary:** A function created inside another can carry its home variables with it — that’s the seed of closures.

## [Lexical Environment](#lexical-environment)

Here be dragons!

The in-depth technical explanation lies ahead. In plain words: we’re about to see where JavaScript actually stores variables. Knowing this makes closures stop feeling like magic.

As far as I’d like to avoid low-level language details, any understanding without them would be lacking and incomplete, so get ready.

For clarity, the explanation is split into multiple steps.

### [Step 1. Variables](#step-1-variables)

In JavaScript, every running function, code block `{...}`, and the script as a whole have an internal (hidden) associated object known as the *Lexical Environment*. Picture it as a clipboard that each piece of running code carries around, listing the variables it can see.

The Lexical Environment object consists of two parts:

1. *Environment Record* – an object that stores all local variables as its properties (and some other information like the value of `this`).
2. A reference to the *outer lexical environment*, the one associated with the outer code.

**A “variable” is just a property of the special internal object, `Environment Record`. “To get or change a variable” means “to get or change a property of that object”.** So reading a variable is really just opening a drawer in that clipboard.

In this simple code without functions, there is only one Lexical Environment:

![](/article/closure/lexical-environment-global.svg)

This is the so-called *global* Lexical Environment, associated with the whole script.

On the picture above, the rectangle means Environment Record (variable store) and the arrow means the outer reference. The global Lexical Environment has no outer reference, that’s why the arrow points to `null`.

As the code starts executing and goes on, the Lexical Environment changes.

Here’s a little bit longer code:

![](/article/closure/closure-variable-phrase.svg)

Rectangles on the right-hand side demonstrate how the global Lexical Environment changes during the execution:

1. When the script starts, the Lexical Environment is pre-populated with all declared variables.
   - Initially, they are in the “Uninitialized” state. That’s a special internal state, it means that the engine knows about the variable, but it cannot be referenced until it has been declared with `let`. It’s almost the same as if the variable didn’t exist. Like a name already on the guest list, but the guest hasn’t checked in — you can’t hand them a key yet.
2. Then `let phrase` definition appears. There’s no assignment yet, so its value is `undefined`. We can use the variable from this point forward.
3. `phrase` is assigned a value.
4. `phrase` changes the value.

Everything looks simple for now, right?

- A variable is a property of a special internal object, associated with the currently executing block/function/script.
- Working with variables is actually working with the properties of that object.

Lexical Environment is a specification object

“Lexical Environment” is a specification object: it only exists “theoretically” in the [language specification](https://tc39.es/ecma262/#sec-lexical-environments) to describe how things work. We can’t get this object in our code and manipulate it directly. Like the “average family” in a statistics report — useful for explaining, but you’ll never meet one in person.

JavaScript engines also may optimize it, discard variables that are unused to save memory and perform other internal tricks, as long as the visible behavior remains as described.

> **One-line summary:** A variable is just an entry in a hidden clipboard (the Lexical Environment) that the engine keeps for each block, function, or script.

### [Step 2. Function Declarations](#step-2-function-declarations)

A function is also a value, like a variable.

**The difference is that a Function Declaration is instantly fully initialized.** It arrives pre-assembled, like furniture delivered ready to use — no assembly required.

When a Lexical Environment is created, a Function Declaration immediately becomes a ready-to-use function (unlike `let`, that is unusable till the declaration).

That’s why we can use a function, declared as Function Declaration, even before the declaration itself.

For example, here’s the initial state of the global Lexical Environment when we add a function:

![](/article/closure/closure-function-declaration.svg)

Naturally, this behavior only applies to Function Declarations, not Function Expressions where we assign a function to a variable, such as `let say = function(name)...`.

> **One-line summary:** Function Declarations are usable from the moment their environment is created — even on lines above the declaration.

### [Step 3. Inner and outer Lexical Environment](#step-3-inner-and-outer-lexical-environment)

This step explains where a function looks when it needs a variable it doesn’t own.

When a function runs, at the beginning of the call, a new Lexical Environment is created automatically to store local variables and parameters of the call. Each call gets its own fresh clipboard.

For instance, for `say("John")`, it looks like this (the execution is at the line, labelled with an arrow):

![](/article/closure/lexical-environment-simple.svg)

During the function call we have two Lexical Environments: the inner one (for the function call) and the outer one (global):

- The inner Lexical Environment corresponds to the current execution of `say`. It has a single property: `name`, the function argument. We called `say("John")`, so the value of the `name` is `"John"`.
- The outer Lexical Environment is the global Lexical Environment. It has the `phrase` variable and the function itself.

The inner Lexical Environment has a reference to the `outer` one. Like a chain of command: check your own desk first, then your manager’s.

**When the code wants to access a variable – the inner Lexical Environment is searched first, then the outer one, then the more outer one and so on until the global one.**

If a variable is not found anywhere, that’s an error in strict mode (without `use strict`, an assignment to a non-existing variable creates a new global variable, for compatibility with old code).

In this example the search proceeds as follows:

- For the `name` variable, the `alert` inside `say` finds it immediately in the inner Lexical Environment.
- When it wants to access `phrase`, then there is no `phrase` locally, so it follows the reference to the outer Lexical Environment and finds it there.

![](/article/closure/lexical-environment-simple-lookup.svg)

> **One-line summary:** Variable lookup moves outward, clipboard by clipboard, from the innermost scope up to the global one.

### [Step 4. Returning a function](#step-4-returning-a-function)

Let’s return to the `makeCounter` example. This step shows why a returned function still remembers its home variables.

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();
```

At the beginning of each `makeCounter()` call, a new Lexical Environment object is created, to store variables for this `makeCounter` run.

So we have two nested Lexical Environments, just like in the example above:

![](/article/closure/closure-makecounter.svg)

What’s different is that, during the execution of `makeCounter()`, a tiny nested function is created of only one line: `return count++`. We don’t run it yet, only create.

All functions remember the Lexical Environment in which they were made. Technically, there’s no magic here: all functions have the hidden property named `[[Environment]]`, that keeps the reference to the Lexical Environment where the function was created. Think of it as a function carrying a photo of its birthplace — it never forgets where it came from.

![](/article/closure/closure-makecounter-environment.svg)

So, `counter.[[Environment]]` has the reference to `{count: 0}` Lexical Environment. That’s how the function remembers where it was created, no matter where it’s called. The `[[Environment]]` reference is set once and forever at function creation time.

Later, when `counter()` is called, a new Lexical Environment is created for the call, and its outer Lexical Environment reference is taken from `counter.[[Environment]]`:

![](/article/closure/closure-makecounter-nested-call.svg)

Now when the code inside `counter()` looks for `count` variable, it first searches its own Lexical Environment (empty, as there are no local variables there), then the Lexical Environment of the outer `makeCounter()` call, where it finds and changes it.

**A variable is updated in the Lexical Environment where it lives.**

Here’s the state after the execution:

![](/article/closure/closure-makecounter-nested-call-2.svg)

If we call `counter()` multiple times, the `count` variable will be increased to `2`, `3` and so on, at the same place.

Closure

There is a general programming term “closure”, that developers generally should know.

A [closure](https://en.wikipedia.org/wiki/Closure_(computer_programming)) is a function that remembers its outer variables and can access them. Like a bus ticket you bought at home: you’ve left the house, but the ticket still works. In some languages, that’s not possible, or a function should be written in a special way to make it happen. But as explained above, in JavaScript, all functions are naturally closures (there is only one exception, to be covered in [The "new Function" syntax](/new-function)).

That is: they automatically remember where they were created using a hidden `[[Environment]]` property, and then their code can access outer variables.

When on an interview, a frontend developer gets a question about “what’s a closure?”, a valid answer would be a definition of the closure and an explanation that all functions in JavaScript are closures, and maybe a few more words about technical details: the `[[Environment]]` property and how Lexical Environments work.

> **One-line summary:** A closure is a function bundled with the variables of the place where it was born — and in JavaScript, every function is one.

## [Garbage collection](#garbage-collection)

This section answers a practical worry: do closures eat memory forever? Short answer: only as long as they’re reachable.

Usually, a Lexical Environment is removed from memory with all the variables after the function call finishes. That’s because there are no references to it. As any JavaScript object, it’s only kept in memory while it’s reachable. It works like regular trash collection: nothing points at it, so it gets taken away.

However, if there’s a nested function that is still reachable after the end of a function, then it has `[[Environment]]` property that references the lexical environment.

In that case the Lexical Environment is still reachable even after the completion of the function, so it stays alive.

For example:

```
function f() {
  let value = 123;

  return function() {
    alert(value);
  }
}

let g = f(); // g.[[Environment]] stores a reference to the Lexical Environment
// of the corresponding f() call
```

Please note that if `f()` is called many times, and resulting functions are saved, then all corresponding Lexical Environment objects will also be retained in memory. In the code below, all 3 of them:

```
function f() {
  let value = Math.random();

  return function() { alert(value); };
}

// 3 functions in array, every one of them links to Lexical Environment
// from the corresponding f() run
let arr = [f(), f(), f()];
```

A Lexical Environment object dies when it becomes unreachable (just like any other object). In other words, it exists only while there’s at least one nested function referencing it. Cut the last reference and the whole memory is freed.

In the code below, after the nested function is removed, its enclosing Lexical Environment (and hence the `value`) is cleaned from memory:

```
function f() {
  let value = 123;

  return function() {
    alert(value);
  }
}

let g = f(); // while g function exists, the value stays in memory

g = null; // ...and now the memory is cleaned up
```

### [Real-life optimizations](#real-life-optimizations)

As we’ve seen, in theory while a function is alive, all outer variables are also retained.

But in practice, JavaScript engines try to optimize that. They analyze variable usage and if it’s obvious from the code that an outer variable is not used – it is removed.

**An important side effect in V8 (Chrome, Edge, Opera) is that such variable will become unavailable in debugging.**

Try running the example below in Chrome with the Developer Tools open.

When it pauses, in the console type `alert(value)`.

```
function f() {
  let value = Math.random();

  function g() {
    debugger; // in console: type alert(value); No such variable!
  }

  return g;
}

let g = f();
g();
```

As you could see – there is no such variable! In theory, it should be accessible, but the engine optimized it out.

That may lead to funny (if not such time-consuming) debugging issues. One of them – we can see a same-named outer variable instead of the expected one:

```
let value = "Surprise!";

function f() {
  let value = "the closest value";

  function g() {
    debugger; // in console: type alert(value); Surprise!
  }

  return g;
}

let g = f();
g();
```

This feature of V8 is good to know. If you are debugging with Chrome/Edge/Opera, sooner or later you will meet it.

That is not a bug in the debugger, but rather a special feature of V8. Perhaps it will be changed sometime. You can always check for it by running the examples on this page.

> **One-line summary:** A closure keeps its outer variables in memory only while it’s reachable — and V8 may quietly drop unused ones, so don’t trust the debugger blindly.

---

---

## Tasks

## [Tasks](#tasks)

### [Does a function pickup latest changes?](#does-a-function-pickup-latest-changes)

importance: 5

The function sayHi uses an external variable name. When the function runs, which value is it going to use? Will it grab the value from creation time, or check the current one?

```
let name = "John";

function sayHi() {
  alert("Hi, " + name);
}

name = "Pete";

sayHi(); // what will it show: "John" or "Pete"?
```

Such situations are common both in browser and server-side development. A function may be scheduled to execute later than it is created, for instance after a user action or a network request.

So, the question is: does it pick up the latest changes?

solution

The answer is: **Pete**.

A function gets outer variables as they are now, it uses the most recent values. Like ordering a dish by today’s menu, not yesterday’s.

Old variable values are not saved anywhere. When a function wants a variable, it takes the current value from its own Lexical Environment or the outer one.

> **One-line summary:** A function always reads the *current* value of outer variables — old values are never snapshotted.

### [Which variables are available?](#which-variables-are-available)

importance: 5

The function `makeWorker` below makes another function and returns it. That new function can be called from somewhere else.

Will it have access to the outer variables from its creation place, or the invocation place, or both? In daily terms: does an employee follow the HQ handbook, or the rules of whatever branch they happen to stand in?

```
function makeWorker() {
  let name = "Pete";

  return function() {
    alert(name);
  };
}

let name = "John";

// create a function
let work = makeWorker();

// call it
work(); // what will it show?
```

Which value it will show? “Pete” or “John”?

solution

The answer is: **Pete**.

The `work()` function in the code below gets `name` from the place of its origin through the outer lexical environment reference:

![](/task/closure-variable-access/lexenv-nested-work.svg)

So, the result is `"Pete"` here.

But if there were no `let name` in `makeWorker()`, then the search would go outside and take the global variable as we can see from the chain above. In that case the result would be `"John"`.

> **One-line summary:** A function looks up variables at its *birthplace* (via `[[Environment]]`), not at the place it’s called from.

### [Are counters independent?](#are-counters-independent)

importance: 5

Here we make two counters: `counter` and `counter2` using the same `makeCounter` function.

Are they independent? What is the second counter going to show? `0,1` or `2,3` or something else? Imagine two siblings each given their own piggy bank — or do they share one?

```
function makeCounter() {
  let count = 0;

  return function() {
    return count++;
  };
}

let counter = makeCounter();
let counter2 = makeCounter();

alert( counter() ); // 0
alert( counter() ); // 1

alert( counter2() ); // ?
alert( counter2() ); // ?
```

solution

The answer: **0,1.**

Functions `counter` and `counter2` are created by different invocations of `makeCounter`.

So they have independent outer Lexical Environments, each one has its own `count`. Two piggy banks, two locks.

> **One-line summary:** Every call of `makeCounter()` creates its own `count`, so counters are fully independent.

### [Counter object](#counter-object)

importance: 5

Here a counter object is made with the help of the constructor function. Think of `up` and `down` as two roommates sharing one fridge (`count`) — will it work? What will it show?

```
function Counter() {
  let count = 0;

  this.up = function() {
    return ++count;
  };
  this.down = function() {
    return --count;
  };
}

let counter = new Counter();

alert( counter.up() ); // ?
alert( counter.up() ); // ?
alert( counter.down() ); // ?
```

solution

Surely it will work just fine.

Both nested functions are created within the same outer Lexical Environment, so they share access to the same `count` variable. One fridge, two doors:

```
function Counter() {
  let count = 0;

  this.up = function() {
    return ++count;
  };

  this.down = function() {
    return --count;
  };
}

let counter = new Counter();

alert( counter.up() ); // 1
alert( counter.up() ); // 2
alert( counter.down() ); // 1
```

> **One-line summary:** Methods created in the same constructor call share one closure `count`, so `up` and `down` work on the same number.

### [Function in if](#function-in-if)

importance: 5

Look at the code. What will be the result of the call at the last line? Hint: remember the closed-room rule from the “Code blocks” section.

```
let phrase = "Hello";

if (true) {
  let user = "John";

  function sayHi() {
    alert(`${phrase}, ${user}`);
  }
}

sayHi();
```

solution

The result is **an error**.

The function `sayHi` is declared inside the `if`, so it only lives inside it. There is no `sayHi` outside.

> **One-line summary:** A Function Declaration inside a block is block-local — outside the block it doesn’t exist.

### [Sum with closures](#sum-with-closures)

importance: 4

Write function `sum` that works like this: `sum(a)(b) = a+b`.

Yes, exactly this way, using double parentheses (not a mistype). It’s like a vending machine: first you press a slot to load a coin, then a second press dispenses the result.

For instance:

```
sum(1)(2) = 3
sum(5)(-1) = 4
```

solution

For the second parentheses to work, the first ones must return a function. The first call has to “remember” `a` for the second call — that’s a closure doing its job.

Like this:

```
function sum(a) {

  return function(b) {
    return a + b; // takes "a" from the outer lexical environment
  };

}

alert( sum(1)(2) ); // 3
alert( sum(5)(-1) ); // 4
```

> **One-line summary:** Return a function from the first call; it remembers `a` via closure, so the second call adds `b` to it.

### [Is variable visible?](#is-variable-visible)

importance: 4

What will be the result of this code? Careful — there’s a trick here.

```
let x = 1;

function func() {
  console.log(x); // ?

  let x = 2;
}

func();
```

P.S. There’s a pitfall in this task. The solution is not obvious.

solution

The result is: **error**.

Try running it:

```
let x = 1;

function func() {
  console.log(x); // ReferenceError: Cannot access 'x' before initialization
  let x = 2;
}

func();
```

In this example we can observe the peculiar difference between a “non-existing” and “uninitialized” variable.

As you may have read in the article [Variable scope, closure](/closure), a variable starts in the “uninitialized” state from the moment when the execution enters a code block (or a function). And it stays uninitalized until the corresponding `let` statement.

In other words, a variable technically exists, but can’t be used before `let`.

The code above demonstrates it.

```
function func() {
  // the local variable x is known to the engine from the beginning of the function,
  // but "uninitialized" (unusable) until let ("dead zone")
  // hence the error

  console.log(x); // ReferenceError: Cannot access 'x' before initialization

  let x = 2;
}
```

This zone of temporary unusability of a variable (from the beginning of the code block till `let`) is sometimes called the “dead zone”. Picture a locked room: the variable is inside, but you don’t have the key until `let` runs.

> **One-line summary:** A local `let x` makes `x` “known but unusable” from the top of the function until its `let` line — the “dead zone”.

### [Filter through function](#filter-through-function)

importance: 5

We have a built-in method `arr.filter(f)` for arrays. It filters all elements through the function `f`. If it returns `true`, then that element is returned in the resulting array. Like a bouncer with a checklist: anyone who passes the check gets in.

Make a set of “ready to use” filters:

- `inBetween(a, b)` – between `a` and `b` or equal to them (inclusively).
- `inArray([...])` – in the given array.

The usage must be like this:

- `arr.filter(inBetween(3,6))` – selects only values between 3 and 6.
- `arr.filter(inArray([1,2,3]))` – selects only elements matching with one of the members of `[1,2,3]`.

For instance:

```
/* .. your code for inBetween and inArray */
let arr = [1, 2, 3, 4, 5, 6, 7];

alert( arr.filter(inBetween(3, 6)) ); // 3,4,5,6

alert( arr.filter(inArray([1, 2, 10])) ); // 1,2
```

[Open a sandbox with tests.](https://plnkr.co/edit/VjHggNnmZjJqoUyY?p=preview)

solution

Filter inBetween

#### Filter inBetween

```
function inBetween(a, b) {
  return function(x) {
    return x >= a && x <= b;
  };
}

let arr = [1, 2, 3, 4, 5, 6, 7];
alert( arr.filter(inBetween(3, 6)) ); // 3,4,5,6
```

Filter inArray

#### Filter inArray

```
function inArray(arr) {
  return function(x) {
    return arr.includes(x);
  };
}

let arr = [1, 2, 3, 4, 5, 6, 7];
alert( arr.filter(inArray([1, 2, 10])) ); // 1,2
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/t3Y0JoreWEhO5nED?p=preview)

> **One-line summary:** Both filters are closures: the outer call stores `a`/`b` or the array, and the inner function uses them per element.

### [Sort by field](#sort-by-field)

importance: 5

We’ve got an array of objects to sort:

```
let users = [
  { name: "John", age: 20, surname: "Johnson" },
  { name: "Pete", age: 18, surname: "Peterson" },
  { name: "Ann", age: 19, surname: "Hathaway" }
];
```

The usual way to do that would be:

```
// by name (Ann, John, Pete)
users.sort((a, b) => a.name > b.name ? 1 : -1);

// by age (Pete, Ann, John)
users.sort((a, b) => a.age > b.age ? 1 : -1);
```

Can we make it even less verbose, like this?

```
users.sort(byField('name'));
users.sort(byField('age'));
```

So, instead of writing a function, just put `byField(fieldName)`.

Write the function `byField` that can be used for that. The idea: one factory that builds a comparer for any field you name.

[Open a sandbox with tests.](https://plnkr.co/edit/NVcpKrKxSrM51sLP?p=preview)

solution

```
function byField(fieldName){
  return (a, b) => a[fieldName] > b[fieldName] ? 1 : -1;
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/fM9R72meB79VtlBx?p=preview)

> **One-line summary:** `byField` returns a closure that remembers `fieldName`, so one factory replaces many one-off comparers.

### [Army of functions](#army-of-functions)

importance: 5

The following code creates an array of `shooters`.

Every function is meant to output its number. But something is wrong… Think of ten shooters who all read the same whiteboard instead of their own name tags.

```
function makeArmy() {
  let shooters = [];

  let i = 0;
  while (i < 10) {
    let shooter = function() { // create a shooter function,
      alert( i ); // that should show its number
    };
    shooters.push(shooter); // and add it to the array
    i++;
  }

  // ...and return the array of shooters
  return shooters;
}

let army = makeArmy();

// all shooters show 10 instead of their numbers 0, 1, 2, 3...
army[0](); // 10 from the shooter number 0
army[1](); // 10 from the shooter number 1
army[2](); // 10 ...and so on.
```

Why do all of the shooters show the same value?

Fix the code so that they work as intended.

[Open a sandbox with tests.](https://plnkr.co/edit/HpB8vhw3UAlD3wEI?p=preview)

solution

Let’s examine what exactly happens inside `makeArmy`, and the solution will become obvious.

1. It creates an empty array `shooters`:

   ```
   let shooters = [];
   ```
2. Fills it with functions via `shooters.push(function)` in the loop.

   Every element is a function, so the resulting array looks like this:

   ```
   shooters = [
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); },
     function () { alert(i); }
   ];
   ```
3. The array is returned from the function.

   Then, later, the call to any member, e.g. `army[5]()` will get the element `army[5]` from the array (which is a function) and calls it.

   Now why do all such functions show the same value, `10`?

   That’s because there’s no local variable `i` inside `shooter` functions. When such a function is called, it takes `i` from its outer lexical environment.

   Then, what will be the value of `i`?

   If we look at the source:

   ```
   function makeArmy() {
     ...
     let i = 0;
     while (i < 10) {
       let shooter = function() { // shooter function
         alert( i ); // should show its number
       };
       shooters.push(shooter); // add function to the array
       i++;
     }
     ...
   }
   ```

   We can see that all `shooter` functions are created in the lexical environment of `makeArmy()` function. But when `army[5]()` is called, `makeArmy` has already finished its job, and the final value of `i` is `10` (`while` stops at `i=10`). All shooters read the same whiteboard — and the loop already wrote `10` on it.

   As the result, all `shooter` functions get the same value from the outer lexical environment and that is, the last value, `i=10`.

   ![](/task/make-army/lexenv-makearmy-empty.svg)

   As you can see above, on each iteration of a `while {...}` block, a new lexical environment is created. So, to fix this, we can copy the value of `i` into a variable within the `while {...}` block, like this:

   ```
   function makeArmy() {
     let shooters = [];

     let i = 0;
     while (i < 10) {
         let j = i;
         let shooter = function() { // shooter function
           alert( j ); // should show its number
         };
       shooters.push(shooter);
       i++;
     }

     return shooters;
   }

   let army = makeArmy();

   // Now the code works correctly
   army[0](); // 0
   army[5](); // 5
   ```

   Here `let j = i` declares an “iteration-local” variable `j` and copies `i` into it. Primitives are copied “by value”, so we actually get an independent copy of `i`, belonging to the current loop iteration. Now each shooter has its own name tag instead of a shared whiteboard.

   The shooters work correctly, because the value of `i` now lives a little bit closer. Not in `makeArmy()` Lexical Environment, but in the Lexical Environment that corresponds to the current loop iteration:

   ![](/task/make-army/lexenv-makearmy-while-fixed.svg)

   Such a problem could also be avoided if we used `for` in the beginning, like this:

   ```
   function makeArmy() {

     let shooters = [];

     for(let i = 0; i < 10; i++) {
       let shooter = function() { // shooter function
         alert( i ); // should show its number
       };
       shooters.push(shooter);
     }

     return shooters;
   }

   let army = makeArmy();

   army[0](); // 0
   army[5](); // 5
   ```

   That’s essentially the same, because `for` on each iteration generates a new lexical environment, with its own variable `i`. So `shooter` generated in every iteration references its own `i`, from that very iteration.

   ![](/task/make-army/lexenv-makearmy-for-fixed.svg)

Now, as you’ve put so much effort into reading this, and the final recipe is so simple – just use `for`, you may wonder – was it worth that?

Well, if you could easily answer the question, you wouldn’t read the solution. So, hopefully this task must have helped you to understand things a bit better.

Besides, there are indeed cases when one prefers `while` to `for`, and other scenarios, where such problems are real.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/71PUiPA2uT028lWJ?p=preview)

> **One-line summary:** All shooters shared one `i` from the outer scope; fix it by giving each iteration its own variable (`let j = i`) or simply using `for`.