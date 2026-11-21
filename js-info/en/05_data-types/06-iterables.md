# Iterables

> Source: [https://javascript.info/iterable](https://javascript.info/iterable)

<!-- fetched: 2026-09-14 -->

*Iterable* objects are a generalization of arrays. Think of an iterable like a vending machine: you press the button (`for..of`) and it hands you one item at a time. Any object can become iterable, so any object can be used in a `for..of` loop.

Arrays are iterable, of course. But many other built-in objects are iterable too. Strings, for example.

If an object isn't technically an array, but represents a collection (a list, a set) of something, `for..of` is a great syntax to loop over it. Let's see how to make it work.

## [Symbol.iterator](#symbol-iterator)

This section shows how to build our own iterable, step by step. It matters because once you build one, the whole idea "clicks".

Imagine we have an object that is not an array, but looks like a good fit for `for..of`.

Like a `range` object that represents an interval of numbers:

```
let range = {
  from: 1,
  to: 5
};

// We want the for..of to work:
// for(let num of range) ... num=1,2,3,4,5
```

To make the `range` object iterable (and let `for..of` work), we add a method named `Symbol.iterator` to it. That's a special built-in symbol made just for this job.

The contract is simple, like a handshake between the loop and the object:

1. When `for..of` starts, it calls that method once (or errors if not found). The method must return an *iterator* – an object with the method `next`.
2. Onward, `for..of` works *only with that returned object*.
3. When `for..of` wants the next value, it calls `next()` on that object.
4. The result of `next()` must have the form `{done: Boolean, value: any}`, where `done=true` means the loop is finished, otherwise `value` is the next value.

Here's the full implementation for `range` with remarks:

```
let range = {
  from: 1,
  to: 5
};

// 1. call to for..of initially calls this
range[Symbol.iterator] = function() {

  // ...it returns the iterator object:
  // 2. Onward, for..of works only with the iterator object below, asking it for next values
  return {
    current: this.from,
    last: this.to,

    // 3. next() is called on each iteration by the for..of loop
    next() {
      // 4. it should return the value as an object {done:.., value :...}
      if (this.current <= this.last) {
        return { done: false, value: this.current++ };
      } else {
        return { done: true };
      }
    }
  };
};

// now it works!
for (let num of range) {
  alert(num); // 1, then 2, 3, 4, 5
}
```

> **One-line summary:** Adding a `Symbol.iterator` method that returns an object with `next()` is all it takes to make any object work with `for..of`.

Please note the core feature of iterables: separation of concerns. Think of it like a book and a bookmark being two different things.

- The `range` itself does not have the `next()` method.
- Instead, another object, a so-called "iterator", is created by the call to `range[Symbol.iterator]()`, and its `next()` generates values for the iteration.

So, the iterator object is separate from the object it iterates over.

Technically, we may merge them and use `range` itself as the iterator. That makes the code simpler.

Like this:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.iterator]() {
    this.current = this.from;
    return this;
  },

  next() {
    if (this.current <= this.to) {
      return { done: false, value: this.current++ };
    } else {
      return { done: true };
    }
  }
};

for (let num of range) {
  alert(num); // 1, then 2, 3, 4, 5
}
```

Now `range[Symbol.iterator]()` returns the `range` object itself: it has the necessary `next()` method and remembers the current iteration progress in `this.current`. Shorter? Yes. And sometimes that's fine too.

The downside: you can't have two `for..of` loops running over the object at the same time. They'd share the same iteration state, because there's only one iterator – the object itself. Two parallel for-ofs are rare, though, even in async scenarios.

Infinite iterators

Infinite iterators are also possible. For instance, `range` becomes infinite for `range.to = Infinity`. We can also make an iterable that generates an infinite sequence of pseudorandom numbers. That can be useful too.

There are no limitations on `next`: it can return more and more values, that's normal.

Of course, a `for..of` loop over such an iterable would be endless. But we can always stop it using `break` — like hanging up a phone call when we've heard enough.

> **One-line summary:** An iterator may produce values forever; `break` is how you step off the ride.

## [String is iterable](#string-is-iterable)

This section shows the two iterables you'll meet most often. Strings behave like a row of letters you can walk through one by one.

Arrays and strings are the most widely used built-in iterables.

For a string, `for..of` loops over its characters:

```
for (let char of "test") {
  // triggers 4 times: once for each character
  alert( char ); // t, then e, then s, then t
}
```

And it works correctly with surrogate pairs! (Those are rare symbols like emoji, stored as two internal "half characters" — the loop still treats them as one.)

```
let str = '𝒳😂';
for (let char of str) {
    alert( char ); // 𝒳, and then 😂
}
```

> **One-line summary:** Strings are iterable, and `for..of` even handles emoji and other surrogate pairs correctly.

## [Calling an iterator explicitly](#calling-an-iterator-explicitly)

This section shows how to drive an iterator by hand. Do it once and the loop magic stops being magic.

We'll iterate over a string exactly the same way `for..of` does, but with direct calls. This code creates a string iterator and gets values from it "manually":

```
let str = "Hello";

// does the same as
// for (let char of str) alert(char);

let iterator = str[Symbol.iterator]();

while (true) {
  let result = iterator.next();
  if (result.done) break;
  alert(result.value); // outputs characters one by one
}
```

You rarely need this, but it gives more control than `for..of`. For instance, you can split the iteration: iterate a bit, stop, do something else, then resume later — like pausing a movie.

> **One-line summary:** Calling `next()` by hand reproduces `for..of`, but lets you pause and resume whenever you like.

## [Iterables and array-likes](#array-like)

This section separates two look-alike terms. Mixing them up causes real bugs, so it's worth two minutes.

- *Iterables* are objects that implement the `Symbol.iterator` method, as described above.
- *Array-likes* are objects that have indexes and `length`, so they look like arrays — like a photocopy of an array: same shape, no moving parts.

In day-to-day JavaScript, we meet objects that are iterables or array-likes, or both.

For instance, strings are both iterable (`for..of` works on them) and array-like (they have numeric indexes and `length`).

But an iterable may not be array-like. And vice versa, an array-like may not be iterable.

For example, the `range` above is iterable but not array-like: it has no indexed properties and no `length`.

Here's an object that is array-like but not iterable:

```
let arrayLike = { // has indexes and length => array-like
  0: "Hello",
  1: "World",
  length: 2
};

// Error (no Symbol.iterator)
for (let item of arrayLike) {}
```

Both iterables and array-likes are usually *not arrays*: they lack `push`, `pop` and friends. That's inconvenient if we want to treat such an object as an array. Say we want to use array methods on `range` — how?

> **One-line summary:** "Iterable" means `for..of` works; "array-like" means it has indexes and `length` — and an object can be either, both, or neither.

## [Array.from](#array-from)

This section introduces the bridge between those objects and real arrays. It's the tool you'll reach for most often here.

There's a universal method, [Array.from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from), that takes an iterable or array-like value and makes a "real" `Array` from it — like pouring loose candy into a proper box. Then array methods work on it.

For instance:

```
let arrayLike = {
  0: "Hello",
  1: "World",
  length: 2
};

let arr = Array.from(arrayLike); // (*)
alert(arr.pop()); // World (method works)
```

At the line `(*)`, `Array.from` takes the object, checks whether it's an iterable or array-like, makes a new array, and copies all items over.

The same happens for an iterable:

```
// assuming that range is taken from the example above
let arr = Array.from(range);
alert(arr); // 1,2,3,4,5 (array toString conversion works)
```

The full syntax for `Array.from` also allows an optional "mapping" function:

```
Array.from(obj[, mapFn, thisArg])
```

The optional second argument `mapFn` is a function applied to each element before it goes into the array, and `thisArg` sets `this` for it. It's like having a helper stamp each item as it enters the box.

For instance:

```
// assuming that range is taken from the example above

// square each number
let arr = Array.from(range, num => num * num);

alert(arr); // 1,4,9,16,25
```

Here we use `Array.from` to turn a string into an array of characters:

```
let str = '𝒳😂';

// splits str into array of characters
let chars = Array.from(str);

alert(chars[0]); // 𝒳
alert(chars[1]); // 😂
alert(chars.length); // 2
```

Unlike `str.split`, it relies on the iterable nature of the string — so, just like `for..of`, it handles surrogate pairs correctly.

Technically it does the same as:

```
let str = '𝒳😂';

let chars = []; // Array.from internally does the same loop
for (let char of str) {
  chars.push(char);
}

alert(chars);
```

…But it is shorter.

We can even build a surrogate-aware `slice` on it:

```
function slice(str, start, end) {
  return Array.from(str).slice(start, end).join('');
}

let str = '𝒳😂𩷶';

alert( slice(str, 1, 3) ); // 😂𩷶

// the native method does not support surrogate pairs
alert( str.slice(1, 3) ); // garbage (two pieces from different surrogate pairs)
```

> **One-line summary:** `Array.from` converts any iterable or array-like into a real array, with an optional per-item mapping function.

## [Summary](#summary)

Objects that can be used in `for..of` are called *iterable*.

- Technically, iterables must implement the method named `Symbol.iterator`.
  - The result of `obj[Symbol.iterator]()` is called an *iterator*. It handles further iteration process.
  - An iterator must have the method named `next()` that returns an object `{done: Boolean, value: any}`, here `done:true` denotes the end of the iteration process, otherwise the `value` is the next value.
- The `Symbol.iterator` method is called automatically by `for..of`, but we also can do it directly.
- Built-in iterables like strings or arrays, also implement `Symbol.iterator`.
- String iterator knows about surrogate pairs.

Objects that have indexed properties and `length` are called *array-like*. Such objects may also have other properties and methods, but lack the built-in methods of arrays.

If we look inside the specification, most built-in methods assume they work with iterables or array-likes instead of "real" arrays, because that's more abstract.

`Array.from(obj[, mapFn, thisArg])` makes a real `Array` from an iterable or array-like `obj`, and we can then use array methods on it. The optional arguments `mapFn` and `thisArg` allow us to apply a function to each item.

> **One-line summary:** Iterable = works with `for..of`; array-like = has indexes and `length`; `Array.from` turns either one into a real array.
