# Rest parameters and spread syntax

> Source: [https://javascript.info/rest-parameters-spread](https://javascript.info/rest-parameters-spread)

<!-- fetched: 2026-09-14 -->

Many JavaScript built-in functions support an arbitrary number of arguments. Think of it like a bus that picks up as many passengers as show up — one, five, or twenty.

For instance:

- `Math.max(arg1, arg2, ..., argN)` – returns the greatest of the arguments.
- `Object.assign(dest, src1, ..., srcN)` – copies properties from `src1..N` into `dest`.
- …and so on.

In this chapter we’ll learn how to do the same. And also, how to pass arrays to such functions as parameters.

## [Rest parameters `...`](#rest-parameters)

A function can be called with any number of arguments, no matter how it is defined.

Like here:

```
function sum(a, b) {
  return a + b;
}

alert( sum(1, 2, 3, 4, 5) );
```

There will be no error because of “excessive” arguments. But of course in the result only the first two will be counted, so the result in the code above is `3`. Like a taxi with two seats: five people squeeze in, nobody complains, but three of them are simply ignored.

The rest of the parameters can be included in the function definition by using three dots `...` followed by the name of the array that will contain them. The dots literally mean “gather the remaining parameters into an array”. Picture a pocket at the end of the line: whatever else comes in gets swept into that pocket.

For instance, to gather all arguments into array `args`:

```
function sumAll(...args) { // args is the name for the array
  let sum = 0;

  for (let arg of args) sum += arg;

  return sum;
}

alert( sumAll(1) ); // 1
alert( sumAll(1, 2) ); // 3
alert( sumAll(1, 2, 3) ); // 6
```

We can choose to get the first parameters as variables, and gather only the rest.

Here the first two arguments go into variables and the rest go into `titles` array:

```
function showName(firstName, lastName, ...titles) {
  alert( firstName + ' ' + lastName ); // Julius Caesar

  // the rest go into titles array
  // i.e. titles = ["Consul", "Imperator"]
  alert( titles[0] ); // Consul
  alert( titles[1] ); // Imperator
  alert( titles.length ); // 2
}

showName("Julius", "Caesar", "Consul", "Imperator");
```

The rest parameters must be at the end

The rest parameters gather all remaining arguments, so the following does not make sense and causes an error:

```
function f(arg1, ...rest, arg2) { // arg2 after ...rest ?!
  // error
}
```

The `...rest` must always be last.

> **One-line summary:** Rest parameters `...` gather every remaining argument into an array, and they must always sit at the end of the parameter list.

## [The “arguments” variable](#the-arguments-variable)

This section covers the old-school way of grabbing all arguments. You will meet `arguments` in legacy code, so it pays to know what it is and why rest parameters replaced it.

There is also a special array-like object named `arguments` that contains all arguments by their index. Think of numbered lockers: to get an item, open the locker with that number.

For instance:

```
function showName() {
  alert( arguments.length );
  alert( arguments[0] );
  alert( arguments[1] );

  // it's iterable
  // for(let arg of arguments) alert(arg);
}

// shows: 2, Julius, Caesar
showName("Julius", "Caesar");

// shows: 1, Ilya, undefined (no second argument)
showName("Ilya");
```

In old times, rest parameters did not exist in the language, and using `arguments` was the only way to get all arguments of the function. And it still works, we can find it in the old code.

But the downside is that although `arguments` is both array-like and iterable, it’s not an array. It does not support array methods, so we can’t call `arguments.map(...)` for example.

Also, it always contains all arguments. We can’t capture them partially, like we did with rest parameters.

So when we need these features, then rest parameters are preferred.

Arrow functions do not have `"arguments"`

If we access the `arguments` object from an arrow function, it takes them from the outer “normal” function. Like a kid borrowing a wallet from a parent: the arrow function has no wallet of its own, so it reaches for the enclosing function’s.

Here’s an example:

```
function f() {
  let showArg = () => alert(arguments[0]);
  showArg();
}

f(1); // 1
```

As we remember, arrow functions don’t have their own `this`. Now we know they don’t have the special `arguments` object either.

> **One-line summary:** `arguments` is an array-like object holding every argument — fine in old code, but rest parameters are better because they capture a chosen part and give you a real array.

## [Spread syntax](#spread-syntax)

This section solves the opposite problem: turning an array into a list of arguments. This is the part you will actually use most often when calling functions.

We’ve just seen how to get an array from the list of parameters.

But sometimes we need to do exactly the reverse — like unpacking a packed suitcase and laying every item out on the table.

For instance, there’s a built-in function [Math.max](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/max) that returns the greatest number from a list:

```
alert( Math.max(3, 5, 1) ); // 5
```

Now let’s say we have an array `[3, 5, 1]`. How do we call `Math.max` with it?

Passing it “as is” won’t work, because `Math.max` expects a list of numeric arguments, not a single array:

```
let arr = [3, 5, 1];

alert( Math.max(arr) ); // NaN
```

And surely we can’t manually list items in the code `Math.max(arr[0], arr[1], arr[2])`, because we may be unsure how many there are. As our script executes, there could be a lot, or there could be none. And that would get ugly.

*Spread syntax* to the rescue! It looks similar to rest parameters, also using `...`, but does quite the opposite. Quick way to keep them straight: rest “gathers” (the dots sit where parameters are **declared**), spread “spreads” (the dots sit where a function is **called**).

When `...arr` is used in the function call, it “expands” an iterable object `arr` into the list of arguments.

For `Math.max`:

```
let arr = [3, 5, 1];

alert( Math.max(...arr) ); // 5 (spread turns array into a list of arguments)
```

We also can pass multiple iterables this way:

```
let arr1 = [1, -2, 3, 4];
let arr2 = [8, 3, -8, 1];

alert( Math.max(...arr1, ...arr2) ); // 8
```

We can even combine the spread syntax with normal values:

```
let arr1 = [1, -2, 3, 4];
let arr2 = [8, 3, -8, 1];

alert( Math.max(1, ...arr1, 2, ...arr2, 25) ); // 25
```

Also, the spread syntax can be used to merge arrays:

```
let arr = [3, 5, 1];
let arr2 = [8, 9, 15];

let merged = [0, ...arr, 2, ...arr2];

alert(merged); // 0,3,5,1,2,8,9,15 (0, then arr, then 2, then arr2)
```

In the examples above we used an array to demonstrate the spread syntax, but any iterable will do.

For instance, here we use the spread syntax to turn the string into array of characters:

```
let str = "Hello";

alert( [...str] ); // H,e,l,l,o
```

The spread syntax internally uses iterators to gather elements, the same way as `for..of` does.

So, for a string, `for..of` returns characters and `...str` becomes `"H","e","l","l","o"`. The list of characters is passed to array initializer `[...str]`.

For this particular task we could also use `Array.from`, because it converts an iterable (like a string) into an array:

```
let str = "Hello";

// Array.from converts an iterable into an array
alert( Array.from(str) ); // H,e,l,l,o
```

The result is the same as `[...str]`.

But there’s a subtle difference between `Array.from(obj)` and `[...obj]`:

- `Array.from` operates on both array-likes and iterables.
- The spread syntax works only with iterables.

So, for the task of turning something into an array, `Array.from` tends to be more universal.

> **One-line summary:** Spread syntax `...` unpacks an array (or any iterable) into a list of arguments — perfect for calls like `Math.max` and for merging arrays.

## [Copy an array/object](#copy-an-array-object)

This section shows the shortest way to copy an array or object. A copy is a second house: same contents, but renovating one does not wreck the other.

Remember when we talked about `Object.assign()` [in the past](/object-copy#cloning-and-merging-object-assign)?

It is possible to do the same thing with the spread syntax.

```
let arr = [1, 2, 3];

let arrCopy = [...arr]; // spread the array into a list of parameters
                        // then put the result into a new array

// do the arrays have the same contents?
alert(JSON.stringify(arr) === JSON.stringify(arrCopy)); // true

// are the arrays equal?
alert(arr === arrCopy); // false (not same reference)

// modifying our initial array does not modify the copy:
arr.push(4);
alert(arr); // 1, 2, 3, 4
alert(arrCopy); // 1, 2, 3
```

Note that it is possible to do the same thing to make a copy of an object:

```
let obj = { a: 1, b: 2, c: 3 };

let objCopy = { ...obj }; // spread the object into a list of parameters
                          // then return the result in a new object

// do the objects have the same contents?
alert(JSON.stringify(obj) === JSON.stringify(objCopy)); // true

// are the objects equal?
alert(obj === objCopy); // false (not same reference)

// modifying our initial object does not modify the copy:
obj.d = 4;
alert(JSON.stringify(obj)); // {"a":1,"b":2,"c":3,"d":4}
alert(JSON.stringify(objCopy)); // {"a":1,"b":2,"c":3}
```

This way of copying an object is much shorter than `let objCopy = Object.assign({}, obj)` or for an array `let arrCopy = Object.assign([], arr)` so we prefer to use it whenever we can.

> **One-line summary:** Spread copies arrays and objects into an independent duplicate — same contents, but changing one no longer affects the other.

## [Summary](#summary)

This section wraps up the whole article in a few lines. If you remember only one thing, remember the rest-vs-spread rule below.

When we see `"..."` in the code, it is either rest parameters or the spread syntax.

There’s an easy way to distinguish between them:

- When `...` is at the end of function parameters, it’s “rest parameters” and gathers the rest of the list of arguments into an array.
- When `...` occurs in a function call or alike, it’s called a “spread syntax” and expands an array into a list.

Use patterns:

- Rest parameters are used to create functions that accept any number of arguments.
- The spread syntax is used to pass an array to functions that normally require a list of many arguments.

Together they help to travel between a list and an array of parameters with ease.

All arguments of a function call are also available in “old-style” `arguments`: array-like iterable object.

> **One-line summary:** Dots in a parameter list mean rest (gather into an array); dots in a call mean spread (unpack an array) — one symbol, two opposite directions.