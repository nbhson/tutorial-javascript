# JavaScript specials

> Source: [https://javascript.info/javascript-specials](https://javascript.info/javascript-specials)

<!-- fetched: 2026-09-14 -->

This chapter is a quick recap of the JavaScript features we've learned so far. Think of it as packing list check before a trip: we open the bag and make sure every tool is still there.

## [Code structure](#code-structure)

This section explains how JavaScript tells one command apart from the next. You need it to dodge annoying "missing semicolon" bugs.

Statements are separated with a semicolon — like full stops between sentences:

```
alert('Hello'); alert('World');
```

Usually, a line-break works as a separator too, so this also runs:

```
alert('Hello')
alert('World')
```

That trick is called "automatic semicolon insertion". The engine quietly adds the missing semicolon for you. Sometimes it fails, for instance:

```
alert("There will be an error after this message")

[1, 2].forEach(alert)
```

Why? The engine joins the two lines into one: `alert(...)[1, 2]` — and that makes no sense. It's like writing two sentences without a full stop and getting one nonsense sentence.

Most codestyle guides agree: put a semicolon after each statement. Simple rule, no surprises.

Semicolons are not needed after code blocks `{...}` and constructs built from them, like loops:

```
function f() {
  // no semicolon needed after function declaration
}

for(;;) {
  // no semicolon needed after the loop
}
```

…But even an "extra" semicolon somewhere is not an error. The engine just ignores it.

More in: [Code structure](/structure).

> **One-line summary:** Separate statements with semicolons — the auto-insertion helps but can fail, so don't rely on it.

## [Strict mode](#strict-mode)

This section covers a one-line switch that turns on all modern JavaScript behavior. Without it, the language quietly runs in a forgiving "old mode".

To fully enable modern JavaScript, start your script with `"use strict"`.

```
'use strict';

...
```

The directive must sit at the top of a script, or at the start of a function body.

It works like the "modern mode" switch on a washing machine: without it the machine still washes, but with old defaults. Without `"use strict"`, everything still runs, yet some features behave the old, "compatible" way. We generally want the modern behavior.

Some modern features (like classes, which we'll study later) switch strict mode on by themselves.

More in: [The modern mode, "use strict"](/strict-mode).

> **One-line summary:** Start scripts with `"use strict"` to get modern behavior instead of legacy quirks.

## [Variables](#variables)

This section recaps how to store data and what names you may use. It matters because variables are the "boxes" holding everything your program works with.

You can declare a variable with:

- `let`
- `const` (constant, can't be changed)
- `var` (old-style, we'll see it later)

A variable name can include:

- Letters and digits, but the first character may not be a digit.
- Characters `$` and `_` are normal, on par with letters.
- Non-Latin alphabets and hieroglyphs are also allowed, but commonly not used.

Variables are dynamically typed. Think of them as unlabeled jars: the same jar can hold sugar today and rice tomorrow. A variable can store any value:

```
let x = 5;
x = "John";
```

There are 8 data types:

- `number` for both floating-point and integer numbers,
- `bigint` for integer numbers of arbitrary length,
- `string` for strings,
- `boolean` for logical values: `true/false`,
- `null` – a type with a single value `null`, meaning "empty" or "does not exist",
- `undefined` – a type with a single value `undefined`, meaning "not assigned",
- `object` and `symbol` – for complex data structures and unique identifiers, we haven't learnt them yet.

The `typeof` operator tells you the type of a value — like asking "what's in this jar?". It has two exceptions:

```
typeof null == "object" // error in the language
typeof function(){} == "function" // functions are treated specially
```

More in: [Variables](/variables) and [Data types](/types).

> **One-line summary:** Use `let`/`const` for variables, names follow simple rules, values come in 8 types — and `typeof null` returning `"object"` is a language bug we live with.

## [Interaction](#interaction)

This section shows the three built-in functions for talking to a visitor in the browser. You need them for quick demos and simple pages.

We're using a browser as a working environment, so the basic UI functions are:

[`prompt(question, [default])`](https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt)
:   Ask a `question`, and return either what the visitor entered or `null` if they clicked "cancel". Like a form with one field and a cancel button.

[`confirm(question)`](https://developer.mozilla.org/en-US/docs/Web/API/Window/confirm)
:   Ask a `question` and offer Ok or Cancel. The answer comes back as `true/false`.

[`alert(message)`](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert)
:   Output a `message`. Like a sticky note slapped on the screen.

All these functions are *modal*: they pause the script and block the page until the visitor answers. Imagine a receptionist who stops everything and waits until you reply — nothing else happens in the meantime.

For instance:

```
let userName = prompt("Your name?", "Alice");
let isTeaWanted = confirm("Do you want some tea?");

alert( "Visitor: " + userName ); // Alice
alert( "Tea wanted: " + isTeaWanted ); // true
```

More in: [Interaction: alert, prompt, confirm](/alert-prompt-confirm).

> **One-line summary:** `prompt` asks for text, `confirm` asks yes/no, `alert` shows a message — and all three freeze the page until answered.

## [Operators](#operators)

This section is a catalog of JavaScript operators. Skim it now, return later when an operator behaves oddly.

JavaScript supports the following operators:

Arithmetical
:   The regular ones: `* + - /`, plus `%` for the remainder and `**` for power. `%` is like dividing candy among kids and keeping what's left over.

    The binary plus `+` concatenates strings. If any operand is a string, the other one is converted to a string too:

    ```
    alert( '1' + 2 ); // '12', string
    alert( 1 + '2' ); // '12', string
    ```

Assignments
:   There is a simple assignment: `a = b`, and combined ones like `a *= 2` — shorthand for "update in place".

Bitwise
:   Bitwise operators work with 32-bit integers at the lowest, bit level — think of flipping individual switches inside a number. See the [docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_Operators#bitwise_operators) when they are needed.

Conditional
:   The only operator with three parts: `cond ? resultA : resultB`. If `cond` is truthy, it returns `resultA`, otherwise `resultB`. Like an if/else squeezed into one line.

Logical operators
:   AND `&&` and OR `||` short-circuit: they stop as soon as the answer is clear, and return the value where they stopped (not necessarily `true`/`false`). NOT `!` converts the operand to boolean and flips it.

Nullish coalescing operator
:   The `??` operator picks a defined value from a list of variables. `a ?? b` gives `a`, unless `a` is `null/undefined`, then `b`. Like "use my key, but if I forgot it, use the spare".

Comparisons
:   Equality check `==` converts values of different types to a number first (except `null` and `undefined`, which equal each other and nothing else), so these are equal:

    ```
    alert( 0 == false ); // true
    alert( 0 == '' ); // true
    ```

    Other comparisons convert to a number as well.

    The strict equality operator `===` skips the conversion: different types always mean different values for it.

    Values `null` and `undefined` are special: they equal `==` each other and don't equal anything else.

    Greater/less comparisons compare strings character-by-character; other types are converted to a number.

Other operators
:   There are a few others, like the comma operator.

More in: [Basic operators, maths](/operators), [Comparisons](/comparison), [Logical operators](/logical-operators), [Nullish coalescing operator '??'](/nullish-coalescing-operator).

> **One-line summary:** Prefer `===` over `==` to avoid surprise type conversions, and remember `+` glues strings while `??` supplies a fallback.

## [Loops](#loops)

This section recaps how to repeat work without copy-pasting code. You'll use loops in almost every script.

- We covered 3 types of loops:

  ```
  // 1
  while (condition) {
    ...
  }

  // 2
  do {
    ...
  } while (condition);

  // 3
  for(let i = 0; i < 10; i++) {
    ...
  }
  ```
- The variable declared in a `for(let...)` loop is visible only inside the loop. But we can also omit `let` and reuse an existing variable.
- Directives `break/continue` exit the whole loop or just the current iteration. Use labels to break nested loops — like an emergency exit for the outer building, not just the room.

Details in: [Loops: while and for](/while-for).

Later we'll study more types of loops to deal with objects.

> **One-line summary:** `while`/`do...while`/`for` cover repetition, and `break`/`continue` give you an early exit or a skip.

## [The “switch” construct](#the-switch-construct)

This section shows a cleaner way to compare one value against many options. It replaces long chains of `if/else if`.

The "switch" construct can replace multiple `if` checks. It uses `===` (strict equality) for comparisons — no type conversion, so `"18"` and `18` are different cases.

For instance:

```
let age = prompt('Your age?', 18);

switch (age) {
  case 18:
    alert("Won't work"); // the result of prompt is a string, not a number
    break;

  case "18":
    alert("This works!");
    break;

  default:
    alert("Any value not equal to one above");
}
```

Details in: [The "switch" statement](/switch).

> **One-line summary:** `switch` compares one value against many cases with strict `===` — mind the types, as `prompt` returns strings.

## [Functions](#functions)

This section recaps the three ways to create a function. Functions are the main building blocks of your code, so it's worth knowing all three forms.

We covered three ways to create a function in JavaScript:

1. Function Declaration: the function in the main code flow

   ```
   function sum(a, b) {
     let result = a + b;

     return result;
   }
   ```
2. Function Expression: the function in the context of an expression

   ```
   let sum = function(a, b) {
     let result = a + b;

     return result;
   };
   ```
3. Arrow functions:

   ```
   // expression on the right side
   let sum = (a, b) => a + b;

   // or multi-line syntax with { ... }, need return here:
   let sum = (a, b) => {
     // ...
     return a + b;
   }

   // without arguments
   let sayHi = () => alert("Hello");

   // with a single argument
   let double = n => n * 2;
   ```

- Functions may have local variables: those declared inside its body or its parameter list. Such variables are only visible inside the function — like ingredients used inside a closed kitchen.
- Parameters can have default values: `function sum(a = 1, b = 2) {...}`.
- Functions always return something. If there's no `return` statement, the result is `undefined`.

Details: see [Functions](/function-basics), [Arrow functions, the basics](/arrow-functions-basics).

> **One-line summary:** Declare functions three ways, give parameters defaults, and remember: no `return` means `undefined`.

## [More to come](#more-to-come)

That was a brief list of JavaScript features. So far we've studied only the basics — the starter menu. Further in the tutorial you'll find more specials and advanced features of JavaScript.

> **One-line summary:** The basics are now on the table — the advanced features come next in the tutorial.
