# Functions

> Source: [https://javascript.info/function-basics](https://javascript.info/function-basics)

<!-- fetched: 2026-09-14 -->

Often we repeat the same action in many places of a script.

Say we want to show a friendly message when a visitor logs in, logs out, and in a few other spots.

Think of a function like a recipe card. You write the steps once, then use the card any time you need that dish. Functions are the main “building blocks” of the program: write the code once, call it many times — no copy-paste.

We’ve already seen examples of built-in functions, like `alert(message)`, `prompt(message, default)` and `confirm(question)`. Now we will make our own.

## [Function Declaration](#function-declaration)

To create a function we can use a *function declaration*. Think of it as naming a helper, then writing down its steps.

It looks like this:

```
function showMessage() {
  alert( 'Hello everyone!' );
}
```

Reading it piece by piece: the `function` keyword comes first, then the *name of the function* (the label on your recipe card), then the *parameters* between the parentheses — comma-separated slots, empty in the example above (more on them later) — and finally the code between curly braces, also called “the function body”.

```
function name(parameter1, parameter2, ... parameterN) {
 // body
}
```

Our new function can be called by its name: `showMessage()`. Calling it means “run the steps now”.

For instance:

```
function showMessage() {
  alert( 'Hello everyone!' );
}

showMessage();
showMessage();
```

The call `showMessage()` runs the code inside the function. Here the message shows up two times.

This is the main purpose of functions: no duplicated code.

Need to change the message later? Edit one place — the function. Every call then uses the new version.

> **One-line summary:** A function declaration gives a piece of code a name, so you can run it again and again just by calling that name.

## [Local variables](#local-variables)

A variable declared inside a function lives only inside that function. It is like a note pinned to your desk at work: useful there, invisible once you go home.

For example:

```
function showMessage() {
  let message = "Hello, I'm JavaScript!"; // local variable

  alert( message );
}

showMessage(); // Hello, I'm JavaScript!

alert( message ); // <-- Error! The variable is local to the function
```

> **One-line summary:** Variables created inside a function stay inside it — the outside world cannot see them.

## [Outer variables](#outer-variables)

A function can also reach outside its own walls and use an outer variable, for example:

```
let userName = 'John';

function showMessage() {
  let message = 'Hello, ' + userName;
  alert(message);
}

showMessage(); // Hello, John
```

The function has full access to the outer variable. It can even modify it.

For instance:

```
let userName = 'John';

function showMessage() {
  userName = "Bob"; // (1) changed the outer variable

  let message = 'Hello, ' + userName;
  alert(message);
}

alert( userName ); // John before the function call

showMessage();

alert( userName ); // Bob, the value was modified by the function
```

The outer variable is used only when there is no local one.

If the function declares its own variable with the same name, the local one *shadows* the outer one. Shadowing is like two Johns in one office: calling “John” reaches the one standing closest. In the code below the function uses the local `userName`. The outer one is ignored:

```
let userName = 'John';

function showMessage() {
  let userName = "Bob"; // declare a local variable

  let message = 'Hello, ' + userName; // Bob
  alert(message);
}

// the function will create and use its own userName
showMessage();

alert( userName ); // John, unchanged, the function did not access the outer variable
```

Global variables

Variables declared outside of any function, such as the outer `userName` in the code above, are called *global*. Think of them as the family noticeboard: everyone in the house can read it and write on it.

Global variables are visible from any function (unless shadowed by locals).

Still, use them sparingly. Modern code has few or no globals. Most variables reside in their functions. Globals are handy mainly for project-level data.

> **One-line summary:** Functions can read and change outer variables, but a local variable with the same name always wins.

## [Parameters](#parameters)

We can pass arbitrary data to functions using parameters. Parameters work like the blank slots on an order form: you fill them in each time you call.

In the example below, the function has two parameters: `from` and `text`.

```
function showMessage(from, text) { // parameters: from, text
  alert(from + ': ' + text);
}

showMessage('Ann', 'Hello!'); // Ann: Hello! (*)
showMessage('Ann', "What's up?"); // Ann: What's up? (**)
```

When the calls in lines `(*)` and `(**)` run, the given values are copied into local variables `from` and `text`. The function then uses these copies.

One more example. We have a variable `from` and pass it in. Notice: the function changes `from`, yet nothing changes outside. The function only receives a photocopy of the value:

```
function showMessage(from, text) {

  from = '*' + from + '*'; // make "from" look nicer

  alert( from + ': ' + text );
}

let from = "Ann";

showMessage(from, "Hello"); // *Ann*: Hello

// the value of "from" is the same, the function modified a local copy
alert( from ); // Ann
```

When a value is passed as a function parameter, it’s also called an *argument*.

To keep the two terms straight:

- A parameter is the variable listed inside the parentheses in the function declaration (a declaration-time term).
- An argument is the value passed to the function when it is called (a call-time term).

So: declare with parameters, call with arguments. It is like a form’s blank fields (parameters) versus what you write into them (arguments).

In the example above: `showMessage` is declared with two parameters, then called with two arguments: `from` and `"Hello"`.

> **One-line summary:** Parameters are the named slots in the declaration; arguments are the real values you pass in at call time.

## [Default values](#default-values)

If a call skips an argument, the matching parameter becomes `undefined`. Nothing crashes — the slot is just empty.

For instance, we can call the `showMessage(from, text)` function with a single argument:

```
showMessage("Ann");
```

That call is not an error. It outputs `"*Ann*: undefined"`. No value was passed for `text`, so it stayed `undefined`.

We can set a spare value — a *default* — right in the declaration, using `=`. It is like a fallback dish: served only when the ordered one is unavailable:

```
function showMessage(from, text = "no text given") {
  alert( from + ": " + text );
}

showMessage("Ann"); // Ann: no text given
```

Now if the `text` parameter is not passed, it gets the value `"no text given"`.

The default also kicks in when the parameter is passed but is exactly `undefined`, like this:

```
showMessage("Ann", undefined); // Ann: no text given
```

Here `"no text given"` is a string, but a default can be any expression. It is computed only when the parameter is missing. So, this is also possible:

```
function showMessage(from, text = anotherFunction()) {
  // anotherFunction() only executed if no text given
  // its result becomes the value of text
}
```

Evaluation of default parameters

In JavaScript, a default parameter is evaluated every time the function is called without the respective parameter.

In the example above, `anotherFunction()` is not called at all when `text` is provided.

On the other hand, it runs every time when `text` is missing.

Default parameters in old JavaScript code

Several years ago, JavaScript had no syntax for default parameters. People worked around it in other ways.

You can still meet these tricks in old scripts.

For example, an explicit check for `undefined`:

```
function showMessage(from, text) {
  if (text === undefined) {
    text = 'no text given';
  }

  alert( from + ": " + text );
}
```

…Or using the `||` operator:

```
function showMessage(from, text) {
  // If the value of text is falsy, assign the default value
  // this assumes that text == "" is the same as no text at all
  text = text || 'no text given';
  ...
}
```

> **One-line summary:** A missing argument becomes `undefined`; use `=` in the declaration to give it a fallback value.

### [Alternative default parameters](#alternative-default-parameters)

Sometimes a default set in the declaration is not enough. We can assign it later, during the function run.

Inside the function, compare the parameter with `undefined` to see if it was passed:

```
function showMessage(text) {
  // ...

  if (text === undefined) { // if the parameter is missing
    text = 'empty message';
  }

  alert(text);
}

showMessage(); // empty message
```

…Or use the `||` operator:

```
function showMessage(text) {
  // if text is undefined or otherwise falsy, set it to 'empty'
  text = text || 'empty';
  ...
}
```

Modern JavaScript engines support the [nullish coalescing operator](/nullish-coalescing-operator) `??`. Use it when values like `0` should count as real data, not as empty:

```
function showCount(count) {
  // if count is undefined or null, show "unknown"
  alert(count ?? "unknown");
}

showCount(0); // 0
showCount(null); // unknown
showCount(); // unknown
```

> **One-line summary:** For late defaults, check `undefined` inside the function; use `??` when `0` and `""` are valid values.

## [Returning a value](#returning-a-value)

A function can hand a result back to the code that called it. Think of it like a shoe repair shop: you drop the shoes off, leave, and later come back to pick them up fixed.

The simplest example is a function that sums two values:

```
function sum(a, b) {
  return a + b;
}

let result = sum(1, 2);
alert( result ); // 3
```

The `return` directive can sit anywhere in the function. When execution reaches it, the function stops right away and hands the value back to the calling code (assigned to `result` above). Like a courier: once the package is delivered, the route ends.

A single function may contain many `return`s. For instance:

```
function checkAge(age) {
  if (age >= 18) {
    return true;
  } else {
    return confirm('Do you have permission from your parents?');
  }
}

let age = prompt('How old are you?', 18);

if ( checkAge(age) ) {
  alert( 'Access granted' );
} else {
  alert( 'Access denied' );
}
```

You can also use `return` with no value. It works like an emergency exit: the function stops immediately.

For example:

```
function showMovie(age) {
  if ( !checkAge(age) ) {
    return;
  }

  alert( "Showing you the movie" ); // (*)
  // ...
}
```

In the code above, if `checkAge(age)` returns `false`, then `showMovie` stops before the `alert`.

A function with an empty `return` or without it returns `undefined`

A function that returns no value behaves as if it returned `undefined`:

```
function doNothing() { /* empty */ }

alert( doNothing() === undefined ); // true
```

An empty `return` means the same as `return undefined`:

```
function doNothing() {
  return;
}

alert( doNothing() === undefined ); // true
```

Never add a newline between `return` and the value

For a long expression in `return`, it is tempting to move it onto a separate line, like this:

```
return
 (some + long + expression + or + whatever * f(a) + f(b))
```

That breaks. JavaScript silently adds a semicolon after `return`, so the code works the same as:

```
return;
 (some + long + expression + or + whatever * f(a) + f(b))
```

So it becomes an empty `return` — the expression never runs.

If we want the returned expression to wrap across multiple lines, start it on the same line as `return`. Or at least put the opening parentheses there as follows:

```
return (
  some + long + expression
  + or +
  whatever * f(a) + f(b)
  )
```

And it works just as we expect.

> **One-line summary:** `return` stops the function and hands back a value; no value (or an empty `return`) means `undefined`, and keep the value on the same line as `return`.

## [Naming a function](#function-naming)

Functions are actions, so their name is usually a verb. Keep it brief and precise, so anyone reading the code instantly knows what it does.

A widespread practice is to start the name with a verbal prefix that loosely describes the action. The team should agree on what each prefix means.

For instance, functions that start with `"show"` usually show something.

Function starting with…

- `"get…"` – return a value,
- `"calc…"` – calculate something,
- `"create…"` – create something,
- `"check…"` – check something and return a boolean, etc.

Examples of such names:

```
showMessage(..)     // shows a message
getAge(..)          // returns the age (gets it somehow)
calcSum(..)         // calculates a sum and returns the result
createForm(..)      // creates a form (and usually returns it)
checkPermission(..) // checks a permission, returns true/false
```

With prefixes in place, a glance at a function name tells you the kind of work it does and the kind of value it returns.

One function – one action

A function should do exactly what its name says — no more.

Two independent actions usually deserve two functions, even when they are always called together (in that case, a 3rd function can call those two).

A few examples of breaking this rule:

- `getAge` – would be bad if it shows an `alert` with the age (should only get).
- `createForm` – would be bad if it modifies the document, adding a form to it (should only create it and return).
- `checkPermission` – would be bad if it displays the `access granted/denied` message (should only perform the check and return the result).

These examples assume common meanings of prefixes. You and your team may agree on other meanings, but they usually differ little. In any case, be firm about what each prefix means and what such a function can and cannot do. All same-prefixed functions should obey the rules. And the team should share the knowledge.

Ultrashort function names

Functions that are used *very often* sometimes have ultrashort names.

For example, the [jQuery](https://jquery.com/) framework defines a function with `$`. The [Lodash](https://lodash.com/) library has its core function named `_`.

These are exceptions. Generally function names should be concise and descriptive.

> **One-line summary:** Name functions with clear verbs and agreed prefixes like `get…`, `calc…`, `create…`, `check…` — and make each function do only what its name promises.

## [Functions == Comments](#functions-comments)

Functions should be short and do exactly one thing. If the thing is big, split it into a few smaller functions. The rule is not always easy to follow, but it is definitely a good one.

A separate function is not only easier to test and debug — its very existence is a great comment!

For instance, compare the two functions `showPrimes(n)` below. Each one outputs [prime numbers](https://en.wikipedia.org/wiki/Prime_number) up to `n`.

The first variant uses a label:

```
function showPrimes(n) {
  nextPrime: for (let i = 2; i < n; i++) {

    for (let j = 2; j < i; j++) {
      if (i % j == 0) continue nextPrime;
    }

    alert( i ); // a prime
  }
}
```

The second variant uses an additional function `isPrime(n)` to test for primality:

```
function showPrimes(n) {

  for (let i = 2; i < n; i++) {
    if (!isPrime(i)) continue;

    alert(i);  // a prime
  }
}

function isPrime(n) {
  for (let i = 2; i < n; i++) {
    if ( n % i == 0) return false;
  }
  return true;
}
```

The second variant is easier to understand, isn’t it? Instead of a code piece we see a name of the action (`isPrime`). People call such code *self-describing*.

So, functions can be created even if we don’t intend to reuse them. They structure the code and make it readable.

> **One-line summary:** Small, single-purpose functions act as built-in comments — they make code self-describing.

## [Summary](#summary)

A function declaration looks like this:

```
function name(parameters, delimited, by, comma) {
  /* code */
}
```

- Values passed to a function as parameters are copied to its local variables.
- A function may access outer variables. But it works only from inside out. The code outside of the function doesn’t see its local variables.
- A function can return a value. If it doesn’t, then its result is `undefined`.

For clean code, use mainly local variables and parameters inside a function, not outer variables.

A function that takes parameters, works with them, and returns a result is always easier to understand than one that takes nothing but modifies outer variables as a side effect.

Function naming:

- A name should clearly describe what the function does. When we see a function call in the code, a good name instantly gives us an understanding what it does and returns.
- A function is an action, so function names are usually verbal.
- There exist many well-known function prefixes like `create…`, `show…`, `get…`, `check…` and so on. Use them to hint what a function does.

Functions are the main building blocks of scripts. We now know the basics, so we can start creating and using them. But that’s only the beginning of the path. We will return to them many times, going deeper into their advanced features.

> **One-line summary:** Functions wrap code into named, reusable blocks: pass values in, get a result out, and keep globals to a minimum.

---

---

## Tasks

## [Tasks](#tasks)

### [Is "else" required?](#is-else-required)

importance: 4

The following function returns `true` if the parameter `age` is greater than `18`.

Otherwise it asks for a confirmation and returns its result:

```
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    // ...
    return confirm('Did parents allow you?');
  }
}
```

Will the function work differently if `else` is removed?

```
function checkAge(age) {
  if (age > 18) {
    return true;
  }
  // ...
  return confirm('Did parents allow you?');
}
```

Is there any difference in the behavior of these two variants?

solution

No difference!

In both cases, `return confirm('Did parents allow you?')` executes exactly when the `if` condition is falsy.

> **One-line summary:** The `else` is optional here — removing it changes nothing.

### [Rewrite the function using '?' or '||'](#rewrite-the-function-using-or)

importance: 4

The following function returns `true` if the parameter `age` is greater than `18`.

Otherwise it asks for a confirmation and returns its result.

```
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    return confirm('Did parents allow you?');
  }
}
```

Rewrite it, to perform the same, but without `if`, in a single line.

Make two variants of `checkAge`:

1. Using a question mark operator `?`
2. Using OR `||`

solution

Using a question mark operator `'?'`:

```
function checkAge(age) {
  return (age > 18) ? true : confirm('Did parents allow you?');
}
```

Using OR `||` (the shortest variant):

```
function checkAge(age) {
  return (age > 18) || confirm('Did parents allow you?');
}
```

Note that the parentheses around `age > 18` are not required here. They exist for better readability.

> **One-line summary:** Both `?` and `||` squeeze the same logic into one line.

### [Function min(a, b)](#function-min-a-b)

importance: 1

Write a function `min(a,b)` which returns the least of two numbers `a` and `b`.

For instance:

```
min(2, 5) == 2
min(3, -1) == -1
min(1, 1) == 1
```

solution

A solution using `if`:

```
function min(a, b) {
  if (a < b) {
    return a;
  } else {
    return b;
  }
}
```

A solution with a question mark operator `'?'`:

```
function min(a, b) {
  return a < b ? a : b;
}
```

P.S. In the case of an equality `a == b` it does not matter what to return.

> **One-line summary:** `min` simply returns the smaller of the two numbers; with `if` or `?`, both work.

### [Function pow(x,n)](#function-pow-x-n)

importance: 4

Write a function `pow(x,n)` that returns `x` in power `n`. Or, in other words, multiplies `x` by itself `n` times and returns the result.

```
pow(3, 2) = 3 * 3 = 9
pow(3, 3) = 3 * 3 * 3 = 27
pow(1, 100) = 1 * 1 * ...* 1 = 1
```

Create a web-page that prompts for `x` and `n`, and then shows the result of `pow(x,n)`.

[Run the demo](#)

P.S. In this task the function should support only natural values of `n`: integers up from `1`.

solution

```
function pow(x, n) {
  let result = x;

  for (let i = 1; i < n; i++) {
    result *= x;
  }

  return result;
}

let x = +prompt("x?", '');
let n = +prompt("n?", '');

if (n < 1) {
  alert(`Power ${n} is not supported, use a positive integer`);
} else {
  alert( pow(x, n) );
}
```