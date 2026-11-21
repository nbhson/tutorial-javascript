# Data types

> Source: [https://javascript.info/types](https://javascript.info/types)

<!-- fetched: 2026-09-14 -->

A value in JavaScript is always of a certain type. For example, a string or a number.

There are eight basic data types in JavaScript. Here, we’ll cover them in general and in the next chapters we’ll talk about each of them in detail. Think of them as eight kinds of boxes in a storeroom — each box is made for one kind of stuff.

We can put any type in a variable. For example, a variable can at one moment be a string and then store a number:

```
// no error
let message = "hello";
message = 123456;
```

Programming languages that allow such things, such as JavaScript, are called “dynamically typed”, meaning that there exist data types, but variables are not bound to any of them. The box (the variable) is fixed, but what you put inside can change freely.

## [Number](#number)

This section covers the `number` type — the one you’ll use most when doing math. It holds both whole numbers and decimals in a single type.

```
let n = 123;
n = 12.345;
```

The *number* type represents both integer and floating point numbers. “Floating point” just means a number with a decimal part, like 12.345 on your electricity bill.

There are many operations for numbers, e.g. multiplication `*`, division `/`, addition `+`, subtraction `-`, and so on.

Besides regular numbers, there are so-called “special numeric values” which also belong to this data type: `Infinity`, `-Infinity` and `NaN`.

- `Infinity` represents the mathematical [Infinity](https://en.wikipedia.org/wiki/Infinity) ∞. It is a special value that’s greater than any number.

  We can get it as a result of division by zero:

  ```
  alert( 1 / 0 ); // Infinity
  ```

  Or just reference it directly:

  ```
  alert( Infinity ); // Infinity
  ```
- `NaN` represents a computational error. It is a result of an incorrect or an undefined mathematical operation, for instance:

  ```
  alert( "not a number" / 2 ); // NaN, such division is erroneous
  ```

  `NaN` is sticky. Any further mathematical operation on `NaN` returns `NaN` — like an ink stain that smears onto everything it touches:

  ```
  alert( NaN + 1 ); // NaN
  alert( 3 * NaN ); // NaN
  alert( "not a number" / 2 - 1 ); // NaN
  ```

  So, if there’s a `NaN` somewhere in a mathematical expression, it propagates to the whole result (there’s only one exception to that: `NaN ** 0` is `1`).

Mathematical operations are safe

Doing maths is “safe” in JavaScript. We can do anything: divide by zero, treat non-numeric strings as numbers, etc.

The script will never stop with a fatal error (“die”). At worst, we’ll get `NaN` as the result.

Special numeric values formally belong to the “number” type. Of course they are not numbers in the common sense of this word.

We’ll see more about working with numbers in the chapter [Numbers](/number).

> **One-line summary:** `number` covers integers, decimals, `Infinity` and `NaN`; math in JS is always safe — worst case you get `NaN`.

## [BigInt](#bigint-type)

This section introduces `BigInt` — a type for integers too big for `number`. You rarely need it, but you should know it exists.

In JavaScript, the “number” type cannot safely represent integer values larger than `(253-1)` (that’s `9007199254740991`), or less than `-(253-1)` for negatives. Think of that limit as a truck’s maximum load — overload it and cargo goes missing.

To be really precise, the “number” type can store larger integers (up to `1.7976931348623157 * 10308`), but outside of the safe integer range `±(253-1)` there’ll be a precision error, because not all digits fit into the fixed 64-bit storage. So an “approximate” value may be stored.

For example, these two numbers (right above the safe range) are the same:

```
console.log(9007199254740991 + 1); // 9007199254740992
console.log(9007199254740991 + 2); // 9007199254740992
```

So to say, all odd integers greater than `(253-1)` can’t be stored at all in the “number” type.

For most purposes `±(253-1)` range is quite enough, but sometimes we need the entire range of really big integers, e.g. for cryptography or microsecond-precision timestamps.

`BigInt` type was recently added to the language to represent integers of arbitrary length.

A `BigInt` value is created by appending `n` to the end of an integer:

```
// the "n" at the end means it's a BigInt
const bigInt = 1234567890123456789012345678901234567890n;
```

As `BigInt` numbers are rarely needed, we don’t cover them here, but devoted them a separate chapter [BigInt](/bigint). Read it when you need such big numbers.

> **One-line summary:** `BigInt` stores integers of any length — just append `n` to the number, though you’ll seldom need it.

## [String](#string)

This section covers strings — the type that holds text. Names, email addresses, message content: all strings.

A string in JavaScript must be surrounded by quotes.

```
let str = "Hello";
let str2 = 'Single quotes are ok too';
let phrase = `can embed another ${str}`;
```

In JavaScript, there are 3 types of quotes.

1. Double quotes: `"Hello"`.
2. Single quotes: `'Hello'`.
3. Backticks: `` `Hello` ``.

Double and single quotes are “simple” quotes. There’s practically no difference between them in JavaScript.

Backticks are “extended functionality” quotes. They allow us to embed variables and expressions into a string by wrapping them in `${…}`, for example: think of `${…}` as a blank slot on a form — whatever you write there, JS fills in the value for you.

```
let name = "John";

// embed a variable
alert( `Hello, ${name}!` ); // Hello, John!

// embed an expression
alert( `the result is ${1 + 2}` ); // the result is 3
```

The expression inside `${…}` is evaluated and the result becomes a part of the string. We can put anything in there: a variable like `name` or an arithmetical expression like `1 + 2` or something more complex.

Please note that this can only be done in backticks. Other quotes don’t have this embedding functionality!

```
alert( "the result is ${1 + 2}" ); // the result is ${1 + 2} (double quotes do nothing)
```

We’ll cover strings more thoroughly in the chapter [Strings](/string).

There is no *character* type.

In some languages, there is a special “character” type for a single character. For example, in the C language and in Java it is called “char”.

In JavaScript, there is no such type. There’s only one type: `string`. A string may consist of zero characters (be empty), one character or many of them.

> **One-line summary:** Strings live in quotes; only backticks embed values via `${…}`, and JS has no separate single-character type.

## [Boolean (logical type)](#boolean-logical-type)

This section covers boolean — a type with exactly two values, yes or no. Like a light switch: on or off, nothing in between.

The boolean type has only two values: `true` and `false`.

This type is commonly used to store yes/no values: `true` means “yes, correct”, and `false` means “no, incorrect”.

For instance:

```
let nameFieldChecked = true; // yes, name field is checked
let ageFieldChecked = false; // no, age field is not checked
```

Boolean values also come as a result of comparisons:

```
let isGreater = 4 > 1;

alert( isGreater ); // true (the comparison result is "yes")
```

We’ll cover booleans more deeply in the chapter [Logical operators](/logical-operators).

> **One-line summary:** Boolean holds `true`/`false` — perfect for yes/no answers and comparison results.

## [The “null” value](#the-null-value)

This section covers `null` — the value meaning “deliberately empty”. Use it when you want to say: this variable has nothing, on purpose.

The special `null` value does not belong to any of the types described above.

It forms a separate type of its own which contains only the `null` value:

```
let age = null;
```

In JavaScript, `null` is not a “reference to a non-existing object” or a “null pointer” like in some other languages.

It’s just a special value which represents “nothing”, “empty” or “value unknown”.

The code above states that `age` is unknown.

> **One-line summary:** `null` is an intentional “empty” value — you assign it to say a variable holds nothing yet.

## [The “undefined” value](#the-undefined-value)

This section covers `undefined` — “not assigned yet”. Unlike `null`, you don’t set it on purpose; JavaScript sets it for you.

The special value `undefined` also stands apart. It makes a type of its own, just like `null`.

The meaning of `undefined` is “value is not assigned”. A good analogy: `null` is a “sold out” sign you hang on the shelf yourself; `undefined` is a brand-new shelf nobody has labeled yet.

If a variable is declared, but not assigned, then its value is `undefined`:

```
let age;

alert(age); // shows "undefined"
```

Technically, it is possible to explicitly assign `undefined` to a variable:

```
let age = 100;

// change the value to undefined
age = undefined;

alert(age); // "undefined"
```

…But we don’t recommend doing that. Normally, one uses `null` to assign an “empty” or “unknown” value to a variable, while `undefined` is reserved as a default initial value for unassigned things.

> **One-line summary:** `undefined` means “nothing assigned” — leave it to JavaScript; use `null` when you empty a variable on purpose.

## [Objects and Symbols](#objects-and-symbols)

This section introduces the last two types: `object` and `symbol`. An object is the roomiest type — it can hold many things at once.

The `object` type is special.

All other types are called “primitive” because their values can contain only a single thing (be it a string or a number or whatever). Picture primitives as individual items, while an object is a cabinet with many drawers — one item per drawer. In contrast, objects are used to store collections of data and more complex entities.

Being that important, objects deserve a special treatment. We’ll deal with them later in the chapter [Objects](/object), after we learn more about primitives.

The `symbol` type is used to create unique identifiers for objects. We have to mention it here for the sake of completeness, but also postpone the details till we know objects.

> **One-line summary:** Seven primitives each hold a single value; only `object` holds collections — `symbol` makes unique identifiers.

## [The typeof operator](#type-typeof)

This section covers `typeof` — the tool for asking “what type is this?”. Handy when you need a quick check on a value from elsewhere.

The `typeof` operator returns the type of the operand. It’s useful when we want to process values of different types differently or just want to do a quick check.

A call to `typeof x` returns a string with the type name:

```
typeof undefined // "undefined"

typeof 0 // "number"

typeof 10n // "bigint"

typeof true // "boolean"

typeof "foo" // "string"

typeof Symbol("id") // "symbol"

typeof Math // "object"  (1)

typeof null // "object"  (2)

typeof alert // "function"  (3)
```

The last three lines may need additional explanation:

1. `Math` is a built-in object that provides mathematical operations. We will learn it in the chapter [Numbers](/number). Here, it serves just as an example of an object.
2. The result of `typeof null` is `"object"`. That’s an officially recognized error in `typeof`, coming from very early days of JavaScript and kept for compatibility. Definitely, `null` is not an object. It is a special value with a separate type of its own. The behavior of `typeof` is wrong here.
3. The result of `typeof alert` is `"function"`, because `alert` is a function. We’ll study functions in the next chapters where we’ll also see that there’s no special “function” type in JavaScript. Functions belong to the object type. But `typeof` treats them differently, returning `"function"`. That also comes from the early days of JavaScript. Technically, such behavior isn’t correct, but can be convenient in practice.

The `typeof(x)` syntax

You may also come across another syntax: `typeof(x)`. It’s the same as `typeof x`.

To put it clear: `typeof` is an operator, not a function. The parentheses here aren’t a part of `typeof`. It’s the kind of parentheses used for mathematical grouping — the same as in `(2 + 2)`.

Usually, such parentheses contain a mathematical expression, such as `(2 + 2)`, but here they contain only one argument `(x)`. Syntactically, they allow to avoid a space between the `typeof` operator and its argument, and some people like it.

Some people prefer `typeof(x)`, although the `typeof x` syntax is much more common.

> **One-line summary:** `typeof` tells you a value’s type; remember the two quirks — `typeof null` gives `"object"` (a historic bug) and functions give `"function"`.

## [Summary](#summary)

This section packs the whole article into one short list. If you read only one part, read this list.

There are 8 basic data types in JavaScript.

- Seven primitive data types:
  - `number` for numbers of any kind: integer or floating-point, integers are limited by `±(253-1)`.
  - `bigint` for integer numbers of arbitrary length.
  - `string` for strings. A string may have zero or more characters, there’s no separate single-character type.
  - `boolean` for `true`/`false`.
  - `null` for unknown values – a standalone type that has a single value `null`.
  - `undefined` for unassigned values – a standalone type that has a single value `undefined`.
  - `symbol` for unique identifiers.
- And one non-primitive data type:
  - `object` for more complex data structures.

The `typeof` operator allows us to see which type is stored in a variable.

- Usually used as `typeof x`, but `typeof(x)` is also possible.
- Returns a string with the name of the type, like `"string"`.
- For `null` returns `"object"` – this is an error in the language, it’s not actually an object.

In the next chapters, we’ll concentrate on primitive values and once we’re familiar with them, we’ll move on to objects.

> **One-line summary:** JS has 7 primitive types plus `object`, and `typeof` checks types — just remember `typeof null` returning `"object"` is a historic bug.

---

---

## Tasks

This section has a practice task with a solution. Try it yourself first, then peek at the answer.

## [Tasks](#tasks)

### [String quotes](#string-quotes)

importance: 5

What is the output of the script?

```
let name = "Ilya";

alert( `hello ${1}` ); // ?

alert( `hello ${"name"}` ); // ?

alert( `hello ${name}` ); // ?
```

solution

Backticks embed the expression inside `${...}` into the string. Remember the rule: numbers stay as-is, quoted strings print with quotes, variables are replaced by their value.

```
let name = "Ilya";

// the expression is a number 1
alert( `hello ${1}` ); // hello 1

// the expression is a string "name"
alert( `hello ${"name"}` ); // hello name

// the expression is a variable, embed it
alert( `hello ${name}` ); // hello Ilya
```