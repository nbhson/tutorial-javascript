# Array methods

> Source: [https://javascript.info/array-methods](https://javascript.info/array-methods)

<!-- fetched: 2026-09-14 -->

Arrays come with a whole toolbox of methods. To keep things simple, this chapter sorts them into groups by job — so you can grab the right tool fast.

## [Add/remove items](#add-remove-items)

Picture an array as a line of people waiting for a bus. You can add someone to the back of the line, or take someone from the front. These four methods do exactly that, at the two ends of the array:

- `arr.push(...items)` – adds items to the end,
- `arr.pop()` – extracts an item from the end,
- `arr.shift()` – extracts an item from the beginning,
- `arr.unshift(...items)` – adds items to the beginning.

A "method" is just a built-in action the array already knows how to do. You call it, the array does the work.

Here are a few others.

> **One-line summary:** `push`/`pop` work at the end of the array, `shift`/`unshift` work at the beginning.

### [splice](#splice)

Say you want to delete one element from an array. How do you do it?

An array is really an object at heart. So maybe the normal `delete` keyword works? Let’s try:

```
let arr = ["I", "go", "home"];

delete arr[1]; // remove "go"

alert( arr[1] ); // undefined

// now arr = ["I",  , "home"];
alert( arr.length ); // 3
```

The element is gone, but the array still has 3 items: `arr.length == 3`.

Why? `delete obj.key` only empties the slot by its `key`. Nothing else. That’s fine for objects. But with arrays we usually want no hole left behind. We want the rest to slide over, so the array gets shorter.

So we need a special method for this job.

Meet [arr.splice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice). It’s the Swiss army knife for arrays. It can insert, remove and replace elements — all in one tool.

The syntax is:

```
arr.splice(start[, deleteCount, elem1, ..., elemN])
```

It works like scissors plus glue. Starting at index `start`, it cuts out `deleteCount` elements, then glues `elem1, ..., elemN` into the gap. It hands you back the pieces it cut out.

Examples make this easy to see.

Let’s start with the deletion:

```
let arr = ["I", "study", "JavaScript"];

arr.splice(1, 1); // from index 1 remove 1 element

alert( arr ); // ["I", "JavaScript"]
```

Easy, right? At index `1`, it removed `1` element.

Next: we remove 3 elements and put 2 new ones in their place:

```
let arr = ["I", "study", "JavaScript", "right", "now"];

// remove 3 first elements and replace them with another
arr.splice(0, 3, "Let's", "dance");

alert( arr ) // now ["Let's", "dance", "right", "now"]
```

`splice` also hands back what it removed:

```
let arr = ["I", "study", "JavaScript", "right", "now"];

// remove 2 first elements
let removed = arr.splice(0, 2);

alert( removed ); // "I", "study" <-- array of removed elements
```

`splice` can also insert without deleting anything. Just set `deleteCount` to `0`:

```
let arr = ["I", "study", "JavaScript"];

// from index 2
// delete 0
// then insert "complex" and "language"
arr.splice(2, 0, "complex", "language");

alert( arr ); // "I", "study", "complex", "language", "JavaScript"
```

Negative indexes allowed

A negative index counts from the end, like floors counted down from the lobby into the basement: `-1` is the last item, `-2` the one before it. Many array methods accept it. For example:

```
let arr = [1, 2, 5];

// from index -1 (one step from the end)
// delete 0 elements,
// then insert 3 and 4
arr.splice(-1, 0, 3, 4);

alert( arr ); // 1,2,3,4,5
```

> **One-line summary:** `splice` cuts and inserts elements right inside the array, and returns the pieces it cut out.

### [slice](#slice)

The method [arr.slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) is much simpler than its look-alike `arr.splice`.

The syntax is:

```
arr.slice([start], [end])
```

It works like a photocopy machine. It copies all items from index `start` up to `end` (not including `end`) into a new array. Both `start` and `end` may be negative — then they count from the end of the array.

It’s the array cousin of the string method `str.slice`. Same idea, but the copies are subarrays, not substrings.

For instance:

```
let arr = ["t", "e", "s", "t"];

alert( arr.slice(1, 3) ); // e,s (copy from 1 to 3)

alert( arr.slice(-2) ); // s,t (copy from -2 till the end)
```

Calling it with no arguments, `arr.slice()`, copies the whole array. That’s handy when you want to change a copy and keep the original safe.

> **One-line summary:** `slice` copies a piece of the array into a new array; the original stays untouched.

### [concat](#concat)

The method [arr.concat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/concat) merges things into a new array. Think of pouring several cups of water into one bigger jug.

The syntax is:

```
arr.concat(arg1, arg2...)
```

It takes any number of arguments – arrays or single values.

The result is one new array: first the items of `arr`, then `arg1`, `arg2` and so on.

If an argument `argN` is an array, its elements are poured in one by one. Otherwise the argument goes in as a single item.

For instance:

```
let arr = [1, 2];

// create an array from: arr and [3,4]
alert( arr.concat([3, 4]) ); // 1,2,3,4

// create an array from: arr and [3,4] and [5,6]
alert( arr.concat([3, 4], [5, 6]) ); // 1,2,3,4,5,6

// create an array from: arr and [3,4], then add values 5 and 6
alert( arr.concat([3, 4], 5, 6) ); // 1,2,3,4,5,6
```

Normally, only real arrays get "poured in" element by element. Other objects are dropped in whole, even if they look like arrays:

```
let arr = [1, 2];

let arrayLike = {
  0: "something",
  length: 1
};

alert( arr.concat(arrayLike) ); // 1,2,[object Object]
```

…But if an array-like object wears a special `Symbol.isConcatSpreadable` badge, `concat` treats it like a real array: its elements are added one by one:

```
let arr = [1, 2];

let arrayLike = {
  0: "something",
  1: "else",
  [Symbol.isConcatSpreadable]: true,
  length: 2
};

alert( arr.concat(arrayLike) ); // 1,2,something,else
```

> **One-line summary:** `concat` builds a new array from the old one plus any arrays or values you pass in.

## [Iterate: forEach](#iterate-foreach)

The [arr.forEach](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach) method is a delivery route: it stops at every element and runs your function there.

The syntax:

```
arr.forEach(function(item, index, array) {
  // ... do something with an item
});
```

For instance, this shows each element of the array:

```
// for each element call alert
["Bilbo", "Gandalf", "Nazgul"].forEach(alert);
```

And this version also reports each item’s position in the array:

```
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
  alert(`${item} is at index ${index} in ${array}`);
});
```

Whatever the function returns is thrown away. `forEach` ignores it.

> **One-line summary:** `forEach` runs your function on every element, like a mailman visiting every house — and returns nothing.

## [Searching in array](#searching-in-array)

Now let’s cover methods that search in an array.

> **One-line summary:** The next sections show the tools for finding items in an array: by value or by condition.

### [indexOf/lastIndexOf and includes](#indexof-lastindexof-and-includes)

The methods [arr.indexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) and [arr.includes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) are the array versions of the same-named string methods. Same syntax, but they look for items instead of characters:

- `arr.indexOf(item, from)` – looks for `item` starting from index `from`, and returns the index where it was found, otherwise `-1`.
- `arr.includes(item, from)` – looks for `item` starting from index `from`, returns `true` if found.

In practice, you pass just one argument: the `item` to find. The search then starts at the beginning.

For instance:

```
let arr = [1, 0, false];

alert( arr.indexOf(0) ); // 1
alert( arr.indexOf(false) ); // 2
alert( arr.indexOf(null) ); // -1

alert( arr.includes(1) ); // true
```

One catch: `indexOf` compares with strict equality `===`. So looking for `false` finds exactly `false`, never `0`.

If you only need a yes/no answer and don’t care where the item is, prefer `arr.includes`.

The method [arr.lastIndexOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/lastIndexOf) works like `indexOf`, but searches from right to left.

```
let fruits = ['Apple', 'Orange', 'Apple']

alert( fruits.indexOf('Apple') ); // 0 (first Apple)
alert( fruits.lastIndexOf('Apple') ); // 2 (last Apple)
```

The `includes` method handles `NaN` correctly

A small but nice extra of `includes`: it handles `NaN` correctly, while `indexOf` does not:

```
const arr = [NaN];
alert( arr.indexOf(NaN) ); // -1 (wrong, should be 0)
alert( arr.includes(NaN) );// true (correct)
```

That’s because `includes` arrived in JavaScript much later. Internally it uses a newer comparison algorithm.

> **One-line summary:** Use `indexOf` when you need the position, `includes` for a simple yes/no check — and `includes` is the only one that finds `NaN`.

### [find and findIndex/findLastIndex](#find-and-findindex-findlastindex)

Imagine an array of objects — say, a list of users. How do you pick the one that matches a condition?

That’s the job of [arr.find(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find). You give it a test, it returns the first item that passes.

The syntax is:

```
let result = arr.find(function(item, index, array) {
  // if true is returned, item is returned and iteration is stopped
  // for falsy scenario returns undefined
});
```

The function runs on the elements, one after another:

- `item` is the element.
- `index` is its index.
- `array` is the array itself.

The moment the function returns `true`, the search stops and that `item` comes back. If nothing passes, you get `undefined`.

For example, here’s an array of users, each with `id` and `name`. Let’s find the one with `id == 1`:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

let user = users.find(item => item.id == 1);

alert(user.name); // John
```

Arrays of objects appear everywhere in real projects, so `find` is a daily tool.

Notice the function we passed, `item => item.id == 1`. It uses one argument — that’s typical. The other arguments are rarely needed.

The [arr.findIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex) method has the same syntax. It returns the index of the found element instead of the element. Nothing found? You get `-1`.

The [arr.findLastIndex](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/findLastIndex) method is like `findIndex`, but searches from right to left, like `lastIndexOf`.

Here’s an example:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"},
  {id: 4, name: "John"}
];

// Find the index of the first John
alert(users.findIndex(user => user.name == 'John')); // 0

// Find the index of the last John
alert(users.findLastIndex(user => user.name == 'John')); // 3
```

> **One-line summary:** `find` returns the first matching item, `findIndex`/`findLastIndex` return its position instead.

### [filter](#filter)

The `find` method stops at the first element that passes the test.

What if many elements pass? Use [arr.filter(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter). It works like a sieve: everything that passes goes into a new array.

The syntax is like `find`, but `filter` returns an array of all matching elements:

```
let results = arr.filter(function(item, index, array) {
  // if true item is pushed to results and the iteration continues
  // returns empty array if nothing found
});
```

For instance:

```
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

// returns array of the first two users
let someUsers = users.filter(item => item.id < 3);

alert(someUsers.length); // 2
```

> **One-line summary:** `filter` keeps every element that passes your test and returns them in a new array.

## [Transform an array](#transform-an-array)

Let’s move on to methods that transform and reorder an array.

> **One-line summary:** These methods take an array and produce a new one (or rearrange it) — `map`, `sort`, `reverse`, `split/join` and `reduce`.

### [map](#map)

The [arr.map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map) method is a workhorse — one of the most used array tools.

Think of a production line: each element goes in, your function transforms it, and a new array of results comes out.

The syntax is:

```
let result = arr.map(function(item, index, array) {
  // returns the new value instead of item
});
```

For instance, here we turn each element into its length:

```
let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
alert(lengths); // 5,7,6
```

> **One-line summary:** `map` transforms every element through your function and returns the results as a new array.

### [sort(fn)](#sort-fn)

The call to [arr.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) sorts the array *in place*. That means it rearranges the original array itself — like tidying up your desk, not buying a new one.

It also returns the sorted array. But usually you can ignore the return value, because `arr` itself has already changed.

For instance:

```
let arr = [ 1, 2, 15 ];

// the method reorders the content of arr
arr.sort();

alert( arr );  // 1, 15, 2
```

Notice anything strange in the result?

The order became `1, 15, 2`. Wrong. But why?

**The items are sorted as strings by default.**

Literals first: all elements are turned into strings before comparing. Strings are then ordered like words in a dictionary. In a dictionary, `"2" > "15"` because `"2"` comes after `"1"`.

To sort by your own rules, pass a function to `arr.sort()`.

The function takes two values and says which is bigger:

```
function compare(a, b) {
  if (a > b) return 1; // if the first value is greater than the second
  if (a == b) return 0; // if values are equal
  if (a < b) return -1; // if the first value is less than the second
}
```

For instance, to sort as numbers:

```
function compareNumeric(a, b) {
  if (a > b) return 1;
  if (a == b) return 0;
  if (a < b) return -1;
}

let arr = [ 1, 2, 15 ];

arr.sort(compareNumeric);

alert(arr);  // 1, 2, 15
```

Now it sorts as we wanted.

Step back and think about it. `arr` can hold anything: numbers, strings, objects. We have a pile of *some items*. To sort a pile, we need an *ordering function* that knows how to compare its elements. The default one compares as strings.

The `arr.sort(fn)` method runs a generic sorting algorithm. We don’t need to know how it works inside (usually an optimized [quicksort](https://en.wikipedia.org/wiki/Quicksort) or [Timsort](https://en.wikipedia.org/wiki/Timsort)). It walks the array and compares elements using our `fn`. Our only job is to write that comparison.

By the way, curious which elements get compared? Just alert them:

```
[1, -2, 15, 2, 0, 8].sort(function(a, b) {
  alert( a + " <> " + b );
  return a - b;
});
```

The algorithm may compare one element with several others along the way. But it tries to keep the number of comparisons low.

A comparison function may return any number

In fact, the function only needs a positive number for “greater” and a negative number for “less”.

That allows to write shorter functions:

```
let arr = [ 1, 2, 15 ];

arr.sort(function(a, b) { return a - b; });

alert(arr);  // 1, 2, 15
```

Arrow functions for the best

Remember [arrow functions](/arrow-functions-basics)? They make the sorter shorter:

```
arr.sort( (a, b) => a - b );
```

This works exactly like the longer version above.

Use `localeCompare` for strings

Remember how [strings](/string#correct-comparisons) are compared? By default, letters are compared by their character codes.

For many alphabets that’s wrong. Better use `str.localeCompare` to sort letters properly, like `Ö`.

For example, let’s sort a few countries in German:

```
let countries = ['Österreich', 'Andorra', 'Vietnam'];

alert( countries.sort( (a, b) => a > b ? 1 : -1) ); // Andorra, Vietnam, Österreich (wrong)

alert( countries.sort( (a, b) => a.localeCompare(b) ) ); // Andorra,Österreich,Vietnam (correct!)
```

> **One-line summary:** `sort()` orders items as strings by default; pass your own comparison function to sort any other way.

### [reverse](#reverse)

The method [arr.reverse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reverse) flips the array, last item first — like rewinding a film.

For instance:

```
let arr = [1, 2, 3, 4, 5];
arr.reverse();

alert( arr ); // 5,4,3,2,1
```

It also returns the array `arr` after the reversal.

> **One-line summary:** `reverse()` flips the element order in place and returns the same array.

### [split and join](#split-and-join)

Here’s a real-life scene. We’re building a messaging app. The user types a comma-separated list of receivers: `John, Pete, Mary`. But our code would much rather work with an array of names than one long string. How do we convert it?

The [str.split(delim)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) method does the job. It cuts the string into an array at every `delim` — like cutting a loaf into slices.

In the example below, we split by a comma followed by a space:

```
let names = 'Bilbo, Gandalf, Nazgul';

let arr = names.split(', ');

for (let name of arr) {
  alert( `A message to ${name}.` ); // A message to Bilbo  (and other names)
}
```

The `split` method takes an optional second number — a limit on the array length. Extra elements beyond the limit are dropped. In practice, this is rarely used:

```
let arr = 'Bilbo, Gandalf, Nazgul, Saruman'.split(', ', 2);

alert(arr); // Bilbo, Gandalf
```

Split into letters

The call to `split(s)` with an empty `s` cuts the string into single letters:

```
let str = "test";

alert( str.split('') ); // t,e,s,t
```

The call [arr.join(glue)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join) is `split` in reverse. It glues the items of `arr` into one string, with `glue` between them.

For instance:

```
let arr = ['Bilbo', 'Gandalf', 'Nazgul'];

let str = arr.join(';'); // glue the array into a string using ;

alert( str ); // Bilbo;Gandalf;Nazgul
```

> **One-line summary:** `split` cuts a string into an array, `join` glues an array back into a string.

### [reduce/reduceRight](#reduce-reduceright)

When we just need to visit every element – `forEach`, `for` or `for..of` will do.

When we need to visit and transform each element – `map` is the tool.

The methods [arr.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) and [arr.reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight) belong to the same family, but they’re trickier. Their job: boil the whole array down to one single value. Like adding up a shopping bill, item by item.

The syntax is:

```
let value = arr.reduce(function(accumulator, item, index, array) {
  // ...
}, [initial]);
```

The function runs on every element, one by one. Each call “carries on” its result to the next call — like a runner passing a baton.

Arguments:

- `accumulator` – is the result of the previous function call, equals `initial` the first time (if `initial` is provided).
- `item` – is the current array item.
- `index` – is its position.
- `array` – is the array.

The result of the previous call is passed into the next call as its first argument.

So that first argument is the “baton”: it holds the combined result of all previous steps. At the end, it becomes the result of `reduce`.

Sounds complicated?

Examples make it click.

Here we sum up an array in one line:

```
let arr = [1, 2, 3, 4, 5];

let result = arr.reduce((sum, current) => sum + current, 0);

alert(result); // 15
```

The function we passed uses only 2 arguments — that’s usually enough.

Let’s trace what happens, step by step.

1. On the first run, `sum` is the `initial` value (the last argument of `reduce`), equals `0`, and `current` is the first array element, equals `1`. So the function result is `1`.
2. On the second run, `sum = 1`, we add the second array element (`2`) to it and return.
3. On the 3rd run, `sum = 3` and we add one more element to it, and so on…

The calculation flow:

![](/article/array-methods/reduce.svg)

Or as a table, where each row is one function call on the next array element:

|  | `sum` | `current` | result |
| --- | --- | --- | --- |
| the first call | `0` | `1` | `1` |
| the second call | `1` | `2` | `3` |
| the third call | `3` | `3` | `6` |
| the fourth call | `6` | `4` | `10` |
| the fifth call | `10` | `5` | `15` |

> **How to read it:** Each row is one call of the function. The `sum` column is what came in from the previous call, `current` is the next array element, and `result` is what gets passed on.

Here we can clearly see how the result of the previous call becomes the first argument of the next one.

We also can omit the initial value:

```
let arr = [1, 2, 3, 4, 5];

// removed initial value from reduce (no 0)
let result = arr.reduce((sum, current) => sum + current);

alert( result ); // 15
```

The result is the same. Without an initial value, `reduce` takes the first array element as the starting value and begins from the 2nd element.

The calculation table is the same as above, just without the first row.

But be careful here. If the array is empty, `reduce` without an initial value throws an error.

Here’s an example:

```
let arr = [];

// Error: Reduce of empty array with no initial value
// if the initial value existed, reduce would return it for the empty arr.
arr.reduce((sum, current) => sum + current);
```

So the advice is simple: always pass the initial value.

The method [arr.reduceRight](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduceRight) does the same, but walks from right to left.

> **One-line summary:** `reduce` boils the array down to one value by passing each result to the next call; always give it an initial value.

## [Array.isArray](#array-isarray)

Here’s a surprise: an array is not its own type in JavaScript. It’s an object wearing an array costume.

So `typeof` can’t tell a plain object from an array:

```
alert(typeof {}); // object
alert(typeof []); // object (same)
```

…But arrays are so common that JavaScript got a special checker: [Array.isArray(value)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray). It returns `true` for arrays, `false` for everything else.

```
alert(Array.isArray({})); // false

alert(Array.isArray([])); // true
```

> **One-line summary:** `typeof` calls arrays "object", so use `Array.isArray(value)` to check if something is really an array.

## [Most methods support “thisArg”](#most-methods-support-thisarg)

Almost all array methods that run a function – `find`, `filter`, `map` and friends, with `sort` as a notable exception – accept one extra optional parameter: `thisArg`.

We skipped it above because it’s rarely used. But for completeness, here it is.

Here’s the full syntax of these methods:

```
arr.find(func, thisArg);
arr.filter(func, thisArg);
arr.map(func, thisArg);
// ...
// thisArg is the optional last argument
```

The `thisArg` value becomes `this` inside `func`.

Quick refresher: `this` is “the owner” a method refers to while running. For example, here we use a method of the `army` object as the filter, and `thisArg` passes that owner along:

```
let army = {
  minAge: 18,
  maxAge: 27,
  canJoin(user) {
    return user.age >= this.minAge && user.age < this.maxAge;
  }
};

let users = [
  {age: 16},
  {age: 20},
  {age: 23},
  {age: 30}
];

// find users, for who army.canJoin returns true
let soldiers = users.filter(army.canJoin, army);

alert(soldiers.length); // 2
alert(soldiers[0].age); // 20
alert(soldiers[1].age); // 23
```

But if we had written `users.filter(army.canJoin)`, the method would run as a standalone function, with `this=undefined`. Instant error.

The same call can also be written as `users.filter(user => army.canJoin(user))`. It does the same. Most people find the arrow version easier to read, so it’s more common.

> **One-line summary:** `thisArg` is an optional last argument that sets what `this` means inside your function.

## [Summary](#summary)

A cheat sheet of array methods:

- To add/remove elements:

  - `push(...items)` – adds items to the end,
  - `pop()` – extracts an item from the end,
  - `shift()` – extracts an item from the beginning,
  - `unshift(...items)` – adds items to the beginning.
  - `splice(pos, deleteCount, ...items)` – at index `pos` deletes `deleteCount` elements and inserts `items`.
  - `slice(start, end)` – creates a new array, copies elements from index `start` till `end` (not inclusive) into it.
  - `concat(...items)` – returns a new array: copies all members of the current one and adds `items` to it. If any of `items` is an array, then its elements are taken.
- To search among elements:

  - `indexOf/lastIndexOf(item, pos)` – look for `item` starting from position `pos`, and return the index or `-1` if not found.
  - `includes(value)` – returns `true` if the array has `value`, otherwise `false`.
  - `find/filter(func)` – filter elements through the function, return first/all values that make it return `true`.
  - `findIndex` is like `find`, but returns the index instead of a value.
- To iterate over elements:

  - `forEach(func)` – calls `func` for every element, does not return anything.
- To transform the array:

  - `map(func)` – creates a new array from results of calling `func` for every element.
  - `sort(func)` – sorts the array in-place, then returns it.
  - `reverse()` – reverses the array in-place, then returns it.
  - `split/join` – convert a string to array and back.
  - `reduce/reduceRight(func, initial)` – calculate a single value over the array by calling `func` for each element and passing an intermediate result between the calls.
- Additionally:

  - `Array.isArray(value)` checks `value` for being an array, if so returns `true`, otherwise `false`.

Heads up: `sort`, `reverse` and `splice` change the original array itself.

These are the daily tools, covering 99% of cases. A few more exist:

- [arr.some(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some)/[arr.every(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) check the array.

  The function `fn` runs on each element, like with `map`. If any (for `some`) or all (for `every`) results are `true`, the answer is `true`. Otherwise `false`.

  Think of them as `||` and `&&` in bulk: `arr.some()` returns `true` and stops as soon as `fn` gives a truthy value; `arr.every()` returns `false` and stops as soon as `fn` gives a falsy value.

  `every` can also compare arrays:

  ```
  function arraysEqual(arr1, arr2) {
    return arr1.length === arr2.length && arr1.every((value, index) => value === arr2[index]);
  }

  alert( arraysEqual([1, 2], [1, 2])); // true
  ```
- [arr.fill(value, start, end)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill) – fills the array with repeating `value` from index `start` to `end`.
- [arr.copyWithin(target, start, end)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/copyWithin) – copies its elements from position `start` till position `end` into *itself*, at position `target` (overwrites existing).
- [arr.flat(depth)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flat)/[arr.flatMap(fn)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/flatMap) create a new flat array from a multidimensional array.

For the full list, see the [manual](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array).

At first, the number of methods looks overwhelming. It’s not.

Skim the cheat sheet just to know what exists. Then solve the tasks of this chapter for practice.

Later, whenever you’re stuck on an array problem, come back here. Find the right method on the cheat sheet and copy an example. Soon you’ll remember them without even trying.

> **One-line summary:** The cheat sheet above is your map: skim it once, practice with the tasks, and return to it whenever you need a method.

---

---

## Tasks

## [Tasks](#tasks)

### [Translate border-left-width to borderLeftWidth](#translate-border-left-width-to-borderleftwidth)

importance: 5

Write the function `camelize(str)` that changes dash-separated words like “my-short-string” into camel-cased “myShortString”.

In plain words: remove all dashes, and capitalize the first letter of every word after a dash.

Examples:

```
camelize("background-color") == 'backgroundColor';
camelize("list-style-image") == 'listStyleImage';
camelize("-webkit-transition") == 'WebkitTransition';
```

P.S. Hint: use `split` to split the string into an array, transform it and `join` back.

[Open a sandbox with tests.](https://plnkr.co/edit/dAF0dZ4YJPWUo1fa?p=preview)

solution

```
function camelize(str) {
  return str
    .split('-') // splits 'my-long-word' into array ['my', 'long', 'word']
    .map(
      // capitalizes first letters of all array items except the first one
      // converts ['my', 'long', 'word'] into ['my', 'Long', 'Word']
      (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(''); // joins ['my', 'Long', 'Word'] into 'myLongWord'
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/g0rn2sRMwfr1CM0a?p=preview)

> **One-line summary:** Split the string at the dashes, capitalize each part after the first, then glue everything back.

### [Filter range](#filter-range)

importance: 4

Write a function `filterRange(arr, a, b)`. It takes an array `arr` and two bounds. It collects the elements with values from `a` to `b` (both included) and returns them as a new array.

The original array must stay unchanged. The function returns a new array.

For instance:

```
let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

alert( filtered ); // 3,1 (matching values)

alert( arr ); // 5,3,8,1 (not modified)
```

[Open a sandbox with tests.](https://plnkr.co/edit/qw1z3b5aNgvbQOMQ?p=preview)

solution

```
function filterRange(arr, a, b) {
  // added brackets around the expression for better readability
  return arr.filter(item => (a <= item && item <= b));
}

let arr = [5, 3, 8, 1];

let filtered = filterRange(arr, 1, 4);

alert( filtered ); // 3,1 (matching values)

alert( arr ); // 5,3,8,1 (not modified)
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/laSpPelqqxEKI5n3?p=preview)

> **One-line summary:** `filter` with the condition `a <= item && item <= b` returns the matches in a fresh array.

### [Filter range "in place"](#filter-range-in-place)

importance: 4

Write a function `filterRangeInPlace(arr, a, b)`. It takes an array `arr` and removes everything that falls outside `a..b`. The test for keeping an element: `a ≤ arr[i] ≤ b`.

This time the function changes the array itself. It returns nothing.

For instance:

```
let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

alert( arr ); // [3, 1]
```

[Open a sandbox with tests.](https://plnkr.co/edit/34AaQvUB4VBEpPu1?p=preview)

solution

```
function filterRangeInPlace(arr, a, b) {

  for (let i = 0; i < arr.length; i++) {
    let val = arr[i];

    // remove if outside of the interval
    if (val < a || val > b) {
      arr.splice(i, 1);
      i--;
    }
  }

}

let arr = [5, 3, 8, 1];

filterRangeInPlace(arr, 1, 4); // removed the numbers except from 1 to 4

alert( arr ); // [3, 1]
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/j80aBKHMgBo6i5SE?p=preview)

> **One-line summary:** Walk the array, `splice` out anything outside the range, and step the index back after each removal.

### [Sort in decreasing order](#sort-in-decreasing-order)

importance: 4

```
let arr = [5, 2, 1, -10, 8];

// ... your code to sort it in decreasing order

alert( arr ); // 8, 5, 2, 1, -10
```

solution

```
let arr = [5, 2, 1, -10, 8];

arr.sort((a, b) => b - a);

alert( arr );
```

### [Copy and sort array](#copy-and-sort-array)

importance: 5

We have an array of strings `arr`. We want a sorted copy, while `arr` itself stays untouched.

Create a function `copySorted(arr)` that returns such a copy.

```
let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

alert( sorted ); // CSS, HTML, JavaScript
alert( arr ); // HTML, JavaScript, CSS (no changes)
```

solution

We can use `slice()` to make a copy, then sort the copy:

```
function copySorted(arr) {
  return arr.slice().sort();
}

let arr = ["HTML", "JavaScript", "CSS"];

let sorted = copySorted(arr);

alert( sorted );
alert( arr );
```

> **One-line summary:** `arr.slice().sort()` sorts a copy, so the original array stays as it was.

### [Create an extendable calculator](#create-an-extendable-calculator)

importance: 5

Create a constructor function `Calculator`. Objects it builds should be “extendable” calculators.

The task has two parts.

1. First, write the method `calculate(str)`. It takes a string like `"1 + 2"`, shaped “NUMBER operator NUMBER” (spaces in between), and returns the result. It must understand plus `+` and minus `-`.

   Usage example:

   ```
   let calc = new Calculator;

   alert( calc.calculate("3 + 7") ); // 10
   ```
2. Then add the method `addMethod(name, func)`. It teaches the calculator a new operation. `name` is the operator sign, `func(a,b)` is the two-argument function that computes it.

   For instance, let’s add the multiplication `*`, division `/` and power `**`:

   ```
   let powerCalc = new Calculator;
   powerCalc.addMethod("*", (a, b) => a * b);
   powerCalc.addMethod("/", (a, b) => a / b);
   powerCalc.addMethod("**", (a, b) => a ** b);

   let result = powerCalc.calculate("2 ** 3");
   alert( result ); // 8
   ```

- No parentheses or complex expressions here.
- Numbers and the operator are separated by exactly one space.
- Feel free to add error handling.

[Open a sandbox with tests.](https://plnkr.co/edit/A5OT4UUNYiIOziiQ?p=preview)

solution

- Notice how the methods are stored: they’re simply added to the `this.methods` property.
- All tests and numeric conversions happen inside `calculate`. Later, it could be extended to handle more complex expressions.

```
function Calculator() {

  this.methods = {
    "-": (a, b) => a - b,
    "+": (a, b) => a + b
  };

  this.calculate = function(str) {

    let split = str.split(' '),
      a = +split[0],
      op = split[1],
      b = +split[2];

    if (!this.methods[op] || isNaN(a) || isNaN(b)) {
      return NaN;
    }

    return this.methods[op](a, b);
  };

  this.addMethod = function(name, func) {
    this.methods[name] = func;
  };
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/ITgICzRf4STvCgso?p=preview)

> **One-line summary:** Store operations in a `methods` object; `addMethod` adds new ones, `calculate` looks them up and runs them.

### [Map to names](#map-to-names)

importance: 5

You have an array of `user` objects, and each one has a `user.name`. Write the code that turns the array into an array of names.

For instance:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = /* ... your code */

alert( names ); // John, Pete, Mary
```

solution

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];

let names = users.map(item => item.name);

alert( names ); // John, Pete, Mary
```

> **One-line summary:** `users.map(item => item.name)` picks one field out of every object.

### [Map to objects](#map-to-objects)

importance: 5

You have an array of `user` objects, and each one has `name`, `surname` and `id`.

Write the code that builds another array from it: objects with `id` and `fullName`, where `fullName` is `name` plus `surname` glued together.

For instance:

```
let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];

let usersMapped = /* ... your code ... */

/*
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

alert( usersMapped[0].id ) // 1
alert( usersMapped[0].fullName ) // John Smith
```

So, really, you map one array of objects onto another. Try using `=>` here. There’s a small catch.

solution

```
let john = { name: "John", surname: "Smith", id: 1 };
let pete = { name: "Pete", surname: "Hunt", id: 2 };
let mary = { name: "Mary", surname: "Key", id: 3 };

let users = [ john, pete, mary ];

let usersMapped = users.map(user => ({
  fullName: `${user.name} ${user.surname}`,
  id: user.id
}));

/*
usersMapped = [
  { fullName: "John Smith", id: 1 },
  { fullName: "Pete Hunt", id: 2 },
  { fullName: "Mary Key", id: 3 }
]
*/

alert( usersMapped[0].id ); // 1
alert( usersMapped[0].fullName ); // John Smith
```

Please note that in the arrow functions we need to use additional brackets.

We can’t write like this:

```
let usersMapped = users.map(user => {
  fullName: `${user.name} ${user.surname}`,
  id: user.id
});
```

Remember the two kinds of arrow functions: short body `value => expr` and block body `value => {...}`.

Here JavaScript reads `{` as the start of the function body, not the start of an object. The fix: wrap the object in “normal” brackets:

```
let usersMapped = users.map(user => ({
  fullName: `${user.name} ${user.surname}`,
  id: user.id
}));
```

Now fine.

> **One-line summary:** `map` with an arrow function returning an object — remember the extra parentheses around `{...}`.

### [Sort users by age](#sort-users-by-age)

importance: 5

Write the function `sortByAge(users)`. It takes an array of objects that each have an `age` property, and sorts them by that age.

For instance:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let arr = [ pete, john, mary ];

sortByAge(arr);

// now: [john, mary, pete]
alert(arr[0].name); // John
alert(arr[1].name); // Mary
alert(arr[2].name); // Pete
```

solution

```
function sortByAge(arr) {
  arr.sort((a, b) => a.age - b.age);
}

let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let arr = [ pete, john, mary ];

sortByAge(arr);

// now sorted is: [john, mary, pete]
alert(arr[0].name); // John
alert(arr[1].name); // Mary
alert(arr[2].name); // Pete
```

> **One-line summary:** `sort((a, b) => a.age - b.age)` puts the objects in age order.

### [Shuffle an array](#shuffle-an-array)

importance: 3

Write the function `shuffle(array)` that shuffles the array — reorders its elements randomly.

Each run of `shuffle` may produce a different order. For instance:

```
let arr = [1, 2, 3];

shuffle(arr);
// arr = [3, 2, 1]

shuffle(arr);
// arr = [2, 1, 3]

shuffle(arr);
// arr = [3, 1, 2]
// ...
```

Every possible order should be equally likely. For instance, `[1,2,3]` may come out as `[1,2,3]`, `[1,3,2]`, `[3,1,2]` and so on — each with the same chance.

solution

A simple attempt could be:

```
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

let arr = [1, 2, 3];
shuffle(arr);
alert(arr);
```

It sort of works: `Math.random() - 0.5` is positive or negative at random, so the comparison function reorders elements randomly.

But `sort` was never built for this trick. Not all orders come out equally likely.

For instance, the code below runs `shuffle` 1000000 times and counts how often each result appears:

```
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

// counts of appearances for all possible permutations
let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 1000000; i++) {
  let array = [1, 2, 3];
  shuffle(array);
  count[array.join('')]++;
}

// show counts of all possible permutations
for (let key in count) {
  alert(`${key}: ${count[key]}`);
}
```

An example result (depends on JS engine):

```
123: 250706
132: 124425
213: 249618
231: 124880
312: 125148
321: 125223
```

The bias is clear: `123` and `213` show up much more often than the rest.

The exact numbers vary between JavaScript engines, but the approach is clearly unreliable.

Why? `sort` is a “black box”: you throw in an array and a comparison function, and expect a sorted array back. But a totally random comparison drives the black box crazy — and each engine goes crazy in its own way.

There are better ways. One classic is the [Fisher-Yates shuffle](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle). The idea: walk the array from the end, and swap each element with a random one before it:

```
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1)); // random index from 0 to i

    // swap elements array[i] and array[j]
    // we use "destructuring assignment" syntax to achieve that
    // you'll find more details about that syntax in later chapters
    // same can be written as:
    // let t = array[i]; array[i] = array[j]; array[j] = t
    [array[i], array[j]] = [array[j], array[i]];
  }
}
```

Let’s test it the same way:

```
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// counts of appearances for all possible permutations
let count = {
  '123': 0,
  '132': 0,
  '213': 0,
  '231': 0,
  '321': 0,
  '312': 0
};

for (let i = 0; i < 1000000; i++) {
  let array = [1, 2, 3];
  shuffle(array);
  count[array.join('')]++;
}

// show counts of all possible permutations
for (let key in count) {
  alert(`${key}: ${count[key]}`);
}
```

The example output:

```
123: 166693
132: 166647
213: 166628
231: 167517
312: 166199
321: 166316
```

Looks good now: all orders appear with the same probability.

Performance-wise, Fisher-Yates is also much faster — no “sorting” overhead at all.

> **One-line summary:** Don’t shuffle with a random `sort` comparator; use Fisher-Yates — fair and fast.

### [Get average age](#get-average-age)

importance: 4

Write the function `getAverageAge(users)`. It takes an array of objects that each have an `age` property, and returns the average age.

The formula: `(age1 + age2 + ... + ageN) / N`.

For instance:

```
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];

alert( getAverageAge(arr) ); // (25 + 30 + 29) / 3 = 28
```

solution

```
function getAverageAge(users) {
  return users.reduce((prev, user) => prev + user.age, 0) / users.length;
}

let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 29 };

let arr = [ john, pete, mary ];

alert( getAverageAge(arr) ); // 28
```

> **One-line summary:** Sum the ages with `reduce`, then divide by `users.length`.

### [Filter unique array members](#filter-unique-array-members)

importance: 4

Let `arr` be an array.

Create a function `unique(arr)` that returns an array holding only the unique items of `arr` — no repeats.

For instance:

```
function unique(arr) {
  /* your code */
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(strings) ); // Hare, Krishna, :-O
```

[Open a sandbox with tests.](https://plnkr.co/edit/mFMUjLrwRvMtnn3X?p=preview)

solution

Walk through the array items:

- For each item, check if the result array already has it.
- If yes, skip it. If no, add it.

```
function unique(arr) {
  let result = [];

  for (let str of arr) {
    if (!result.includes(str)) {
      result.push(str);
    }
  }

  return result;
}

let strings = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(strings) ); // Hare, Krishna, :-O
```

This code works, but it hides a performance problem.

`result.includes(str)` walks the whole `result` array, comparing each element against `str`, to find a match.

So with `100` elements in `result` and no match, it makes exactly `100` comparisons. With `result` of size `10000`, that’s `10000` comparisons.

On its own, that’s fine: JavaScript engines are fast, so walking `10000` items takes microseconds.

But we run this test for every element of `arr`, inside the `for` loop.

With `arr.length` of `10000`, that’s roughly `10000*10000` = 100 million comparisons. Too many.

So this solution is only good for small arrays.

Later in the chapter [Map and Set](/map-set) we’ll see how to speed it up.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/OzceFOlUD2uLSUkZ?p=preview)

> **One-line summary:** Keep a result array and `push` only items it doesn’t already include — fine for small arrays.

### [Create keyed object from array](#create-keyed-object-from-array)

importance: 4

Say we received an array of users shaped `{id:..., name:..., age:... }`.

Create a function `groupById(arr)` that turns it into an object: each `id` becomes a key, and the user object becomes its value.

For example:

```
let users = [
  {id: 'john', name: "John Smith", age: 20},
  {id: 'ann', name: "Ann Smith", age: 24},
  {id: 'pete', name: "Pete Peterson", age: 31},
];

let usersById = groupById(users);

/*
// after the call we should have:

usersById = {
  john: {id: 'john', name: "John Smith", age: 20},
  ann: {id: 'ann', name: "Ann Smith", age: 24},
  pete: {id: 'pete', name: "Pete Peterson", age: 31},
}
*/
```

Such a function is very handy when working with server data: you can look up any user by `id` in one step.

In this task, assume `id` is unique. No two array items share the same `id`.

Please use the array `.reduce` method in the solution.

[Open a sandbox with tests.](https://plnkr.co/edit/ShPqltMuCH00bAlM?p=preview)

solution

```
function groupById(array) {
  return array.reduce((obj, value) => {
    obj[value.id] = value;
    return obj;
  }, {})
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/PRYORtEl1Sm930JM?p=preview)

> **One-line summary:** `reduce` into an object: `obj[value.id] = value` for each item, starting from `{}`.