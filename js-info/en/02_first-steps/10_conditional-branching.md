# Conditional branching: if, '?'

> Source: [https://javascript.info/ifelse](https://javascript.info/ifelse)

<!-- fetched: 2026-09-14 -->

Sometimes our program must take different roads depending on the situation. Like coming to a fork in the road: one way when it rains, another when it's sunny.

To do that, we can use the `if` statement and the conditional operator `?`, that's also called a "question mark" operator.

## [The “if” statement](#the-if-statement)

The `if(...)` statement checks a condition written in parentheses. If the check comes out `true`, it runs the block of code.

For example:

```
let year = prompt('In which year was ECMAScript-2015 specification published?', '');

if (year == 2015) alert( 'You are right!' );
```

In the example above, the condition is a simple equality check (`year == 2015`), but it can be much more complex.

To run more than one statement, wrap the block in curly braces. Without them, only the first statement belongs to the `if`:

```
if (year == 2015) {
  alert( "That's correct!" );
  alert( "You're so smart!" );
}
```

Tip: wrap the code block in curly braces `{}` every time you use an `if`, even with a single statement. It costs nothing and keeps the code readable.

> **One-line summary:** `if` runs a block of code only when its condition is `true`, and curly braces make the block clear.

## [Boolean conversion](#boolean-conversion)

The `if (…)` statement takes the expression in its parentheses and converts the result to a boolean — a plain yes/no.

Let’s recall the conversion rules from the chapter [Type Conversions](/type-conversions):

- The number `0`, an empty string `""`, `null`, `undefined`, and `NaN` all become `false`. They are called "falsy" values — think of them as "empty pockets".
- All other values become `true`. They are called "truthy".

So, the code under this condition would never execute:

```
if (0) { // 0 is falsy
  ...
}
```

…and inside this condition – it always will:

```
if (1) { // 1 is truthy
  ...
}
```

We can also pass a pre-evaluated boolean value to `if`, like this:

```
let cond = (year == 2015); // equality evaluates to true or false

if (cond) {
  ...
}
```

> **One-line summary:** `if` treats `0`, `""`, `null`, `undefined`, `NaN` as false ("falsy") and everything else as true ("truthy").

## [The “else” clause](#the-else-clause)

The `if` statement can carry an optional `else` block. It runs when the condition is falsy — the "otherwise" branch of the fork.

For example:

```
let year = prompt('In which year was the ECMAScript-2015 specification published?', '');

if (year == 2015) {
  alert( 'You guessed it right!' );
} else {
  alert( 'How can you be so wrong?' ); // any value except 2015
}
```

> **One-line summary:** `else` is the fallback path that runs whenever the `if` condition fails.

## [Several conditions: “else if”](#several-conditions-else-if)

Sometimes one fork isn't enough — you want to test several variants in a row. The `else if` clause chains the checks, like a series of doors tried one after another.

For example:

```
let year = prompt('In which year was the ECMAScript-2015 specification published?', '');

if (year < 2015) {
  alert( 'Too early...' );
} else if (year > 2015) {
  alert( 'Too late' );
} else {
  alert( 'Exactly!' );
}
```

In the code above, JavaScript first checks `year < 2015`. If that fails, it moves to `year > 2015`. If that fails too, the last `alert` runs.

You can stack as many `else if` blocks as you like. The final `else` is optional.

> **One-line summary:** `else if` chains several checks; the first condition that passes wins, and the final `else` catches everything left.

## [Conditional operator ‘?’](#conditional-operator)

Sometimes we need to assign a variable one value or another, depending on a condition.

For instance:

```
let accessAllowed;
let age = prompt('How old are you?', '');

if (age > 18) {
  accessAllowed = true;
} else {
  accessAllowed = false;
}

alert(accessAllowed);
```

The "conditional" or "question mark" operator does the same job in one short line. Think of it as a tiny scale: the condition tips it one way or the other.

The operator is written as a question mark `?`. It's also called "ternary", because it has three operands. It's actually the only operator in JavaScript with that many.

The syntax is:

```
let result = condition ? value1 : value2;
```

The `condition` is evaluated: if it's truthy, `value1` is returned; otherwise, `value2`.

For example:

```
let accessAllowed = (age > 18) ? true : false;
```

Technically, the parentheses around `age > 18` can be dropped. The question mark operator has low precedence, so the comparison `>` runs first anyway.

This example will do the same thing as the previous one:

```
// the comparison operator "age > 18" executes first anyway
// (no need to wrap it into parentheses)
let accessAllowed = age > 18 ? true : false;
```

But parentheses make the code easier to read, so we recommend keeping them.

Please note:

In the example above, the question mark operator isn't even needed. The comparison itself already returns `true/false`:

```
// the same
let accessAllowed = age > 18;
```

> **One-line summary:** `condition ? value1 : value2` picks one of two values in a single line — a compact one-value `if..else`.

## [Multiple ‘?’](#multiple)

A chain of question mark operators can return a value depending on several conditions — like a row of guards, each passing you on to the next until one lets you through.

For instance:

```
let age = prompt('age?', 18);

let message = (age < 3) ? 'Hi, baby!' :
  (age < 18) ? 'Hello!' :
  (age < 100) ? 'Greetings!' :
  'What an unusual age!';

alert( message );
```

It's hard to read at first glance. But look closer: it's just an ordinary sequence of tests.

1. The first question mark checks whether `age < 3`.
2. If true – it returns `'Hi, baby!'`. Otherwise, it continues to the expression after the colon “:”, checking `age < 18`.
3. If that’s true – it returns `'Hello!'`. Otherwise, it continues to the expression after the next colon “:”, checking `age < 100`.
4. If that’s true – it returns `'Greetings!'`. Otherwise, it continues to the expression after the last colon “:”, returning `'What an unusual age!'`.

Here’s how this looks using `if..else`:

```
if (age < 3) {
  message = 'Hi, baby!';
} else if (age < 18) {
  message = 'Hello!';
} else if (age < 100) {
  message = 'Greetings!';
} else {
  message = 'What an unusual age!';
}
```

## [Non-traditional use of ‘?’](#non-traditional-use-of)

Sometimes the question mark `?` is used as a replacement for `if`:

```
let company = prompt('Which company created JavaScript?', '');

(company == 'Netscape') ?
   alert('Right!') : alert('Wrong.');
```

Depending on the condition `company == 'Netscape'`, either the first or the second expression after the `?` runs and shows an alert.

No result is assigned to a variable here. Instead, different code runs depending on the condition.

**It’s not recommended to use the question mark operator in this way.**

The notation is shorter than the equivalent `if` statement, which tempts some programmers. But it's harder to read.

Here is the same code using `if` for comparison:

```
let company = prompt('Which company created JavaScript?', '');

if (company == 'Netscape') {
  alert('Right!');
} else {
  alert('Wrong.');
}
```

Our eyes scan code vertically. Blocks that span several lines are easier to follow than one long horizontal line.

The question mark operator `?` exists to return one value or another depending on its condition. Use it for exactly that. Use `if` when you need to run different branches of code.

> **One-line summary:** `?` is made for choosing between two values, not for replacing `if` — keep your branches in `if`.

---

---

## Tasks

## [Tasks](#tasks)

### [if (a string with zero)](#if-a-string-with-zero)

importance: 5

Will `alert` be shown?

```
if ("0") {
  alert( 'Hello' );
}
```

solution

**Yes, it will.**

Any string except an empty one becomes `true` in a logical check. The string `"0"` is not empty, so it passes — even though it looks like zero.

We can run and check:

```
if ("0") {
  alert( 'Hello' );
}
```

> **One-line summary:** `"0"` is a non-empty string, so it's truthy and the `alert` runs.

### [The name of JavaScript](#the-name-of-javascript)

importance: 2

Using the `if..else` construct, write the code which asks: ‘What is the “official” name of JavaScript?’

If the visitor enters “ECMAScript”, then output “Right!”, otherwise – output: “You don’t know? ECMAScript!”

![](/task/check-standard/ifelse_task2.svg)

[Demo in new window](https://en.js.cx/task/check-standard/ifelse_task2/)

solution

```
<!DOCTYPE html>
<html>

<body>
  <script>
    'use strict';

    let value = prompt('What is the "official" name of JavaScript?', '');

    if (value == 'ECMAScript') {
      alert('Right!');
    } else {
      alert("You don't know? ECMAScript!");
    }
  </script>

</body>

</html>
```

> **One-line summary:** a plain `if..else` handles the two possible answers — one branch for the right name, one for everything else.

### [Show the sign](#show-the-sign)

importance: 2

Using `if..else`, write the code which gets a number via `prompt` and then shows in `alert`:

- `1`, if the value is greater than zero,
- `-1`, if less than zero,
- `0`, if equals zero.

In this task we assume that the input is always a number.

[Demo in new window](https://en.js.cx/task/sign/if_sign/)

solution

```
let value = prompt('Type a number', 0);

if (value > 0) {
  alert( 1 );
} else if (value < 0) {
  alert( -1 );
} else {
  alert( 0 );
}
```

> **One-line summary:** three possible outcomes map neatly onto `if` / `else if` / `else`.

### [Rewrite 'if' into '?'](#rewrite-if-into)

importance: 5

Rewrite this `if` using the conditional operator `'?'`:

```
let result;

if (a + b < 4) {
  result = 'Below';
} else {
  result = 'Over';
}
```

solution

```
let result = (a + b < 4) ? 'Below' : 'Over';
```

> **One-line summary:** when both branches assign to the same variable, one ternary line replaces the whole `if..else`.

### [Rewrite 'if..else' into '?'](#rewrite-if-else-into)

importance: 5

Rewrite `if..else` using multiple ternary operators `'?'`.

For readability, it’s recommended to split the code into multiple lines.

```
let message;

if (login == 'Employee') {
  message = 'Hello';
} else if (login == 'Director') {
  message = 'Greetings';
} else if (login == '') {
  message = 'No login';
} else {
  message = '';
}
```

solution

```
let message = (login == 'Employee') ? 'Hello' :
  (login == 'Director') ? 'Greetings' :
  (login == '') ? 'No login' :
  '';
```

> **One-line summary:** chained ternaries turn a multi-branch `if..else` into one expression — readable only if each branch sits on its own line.