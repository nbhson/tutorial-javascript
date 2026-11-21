# The "switch" statement

> Source: [https://javascript.info/switch](https://javascript.info/switch)

<!-- fetched: 2026-09-14 -->

A `switch` statement can replace multiple `if` checks.

Think of it as a vending machine: instead of asking "is it button 1? is it button 2? is it button 3?", you hand the machine one value and it jumps straight to the matching button.

It gives a more descriptive way to compare a value with multiple variants.

> **One-line summary:** `switch` is a tidy alternative to a long chain of `if` checks when comparing one value against many options.

## [The syntax](#the-syntax)

This section shows the exact shape of a `switch`. Learn the layout, and reading any switch becomes easy.

The `switch` has one or more `case` blocks and an optional default.

It looks like this:

```
switch(x) {
  case 'value1':  // if (x === 'value1')
    ...
    [break]

  case 'value2':  // if (x === 'value2')
    ...
    [break]

  default:
    ...
    [break]
}
```

- The value of `x` is checked for a strict equality to the value from the first `case` (that is, `value1`) then to the second (`value2`) and so on.
- If the equality is found, `switch` starts to execute the code starting from the corresponding `case`, until the nearest `break` (or until the end of `switch`).
- If no case is matched then the `default` code is executed (if it exists).

> **One-line summary:** A `switch` checks `x` against each `case` in order and runs the code from the first match until a `break`.

## [An example](#an-example)

This section walks through a real `switch` step by step, so you can watch it make decisions.

An example of `switch` (the executed code is highlighted):

```
let a = 2 + 2;

switch (a) {
  case 3:
    alert( 'Too small' );
    break;
  case 4:
    alert( 'Exactly!' );
    break;
  case 5:
    alert( 'Too big' );
    break;
  default:
    alert( "I don't know such values" );
}
```

Here the `switch` starts to compare `a` from the first `case` variant that is `3`. The match fails.

Then `4`. That's a match, so the execution starts from `case 4` until the nearest `break`.

**If there is no `break` then the execution continues with the next `case` without any checks.**

Missing `break` is like missing a stop sign: the code just keeps running into the next case.

An example without `break`:

```
let a = 2 + 2;

switch (a) {
  case 3:
    alert( 'Too small' );
  case 4:
    alert( 'Exactly!' );
  case 5:
    alert( 'Too big' );
  default:
    alert( "I don't know such values" );
}
```

In the example above we'll see sequential execution of three `alert`s:

```
alert( 'Exactly!' );
alert( 'Too big' );
alert( "I don't know such values" );
```

Any expression can be a `switch/case` argument

Both `switch` and `case` allow arbitrary expressions.

For example:

```
let a = "1";
let b = 0;

switch (+a) {
  case b + 1:
    alert("this runs, because +a is 1, exactly equals b+1");
    break;

  default:
    alert("this doesn't run");
}
```

Here `+a` gives `1`, that's compared with `b + 1` in `case`, and the corresponding code is executed.

> **One-line summary:** `switch` matches strictly and runs code from the matching `case` down to the nearest `break` — no `break`, no stopping.

## [Grouping of “case”](#grouping-of-case)

This section shows a neat trick: making several cases share one piece of code. It keeps your switch short and DRY.

Several variants of `case` which share the same code can be grouped.

For example, if we want the same code to run for `case 3` and `case 5`:

```
let a = 3;

switch (a) {
  case 4:
    alert('Right!');
    break;

  case 3: // (*) grouped two cases
  case 5:
    alert('Wrong!');
    alert("Why don't you take a math class?");
    break;

  default:
    alert('The result is strange. Really.');
}
```

Now both `3` and `5` show the same message.

The ability to "group" cases is a side effect of how `switch/case` works without `break`. Here the execution of `case 3` starts from the line `(*)` and goes through `case 5`, because there's no `break`.

> **One-line summary:** Stack cases with no code between them to make them share the same block.

## [Type matters](#type-matters)

This section covers the classic trap: `switch` compares strictly, so `"3"` and `3` are strangers to each other.

Let's emphasize that the equality check is always strict. The values must be of the same type to match.

For example, let's consider the code:

```
let arg = prompt("Enter a value?");
switch (arg) {
  case '0':
  case '1':
    alert( 'One or zero' );
    break;

  case '2':
    alert( 'Two' );
    break;

  case 3:
    alert( 'Never executes!' );
    break;
  default:
    alert( 'An unknown value' );
}
```

1. For `0`, `1`, the first `alert` runs.
2. For `2` the second `alert` runs.
3. But for `3`, the result of the `prompt` is a string `"3"`, which is not strictly equal `===` to the number `3`. So we've got a dead code in `case 3`! The `default` variant will execute.

> **One-line summary:** `switch` uses strict `===`, so string `"3"` never matches number `3`.

---

---

## Tasks

## [Tasks](#tasks)

### [Rewrite the "switch" into an "if"](#rewrite-the-switch-into-an-if)

importance: 5

Your turn: rewrite a `switch` using `if..else`. It cements how the two forms relate.

Write the code using `if..else` which would correspond to the following `switch`:

```
switch (browser) {
  case 'Edge':
    alert( "You've got the Edge!" );
    break;

  case 'Chrome':
  case 'Firefox':
  case 'Safari':
  case 'Opera':
    alert( 'Okay we support these browsers too' );
    break;

  default:
    alert( 'We hope that this page looks ok!' );
}
```

solution

To precisely match the functionality of `switch`, the `if` must use a strict comparison `'==='`.

For given strings though, a simple `'=='` works too.
```
if(browser == 'Edge') {
  alert("You've got the Edge!");
} else if (browser == 'Chrome'
 || browser == 'Firefox'
 || browser == 'Safari'
 || browser == 'Opera') {
  alert( 'Okay we support these browsers too' );
} else {
  alert( 'We hope that this page looks ok!' );
}
```

Please note: the construct `browser == 'Chrome' || browser == 'Firefox' …` is split into multiple lines for better readability.

But the `switch` construct is still cleaner and more descriptive.

> **One-line summary:** Any `switch` can be rewritten with `if..else`, but the switch usually reads better.

### [Rewrite "if" into "switch"](#rewrite-if-into-switch)

importance: 4

The reverse drill: turn chained `if`s into one `switch`. This locks in the case-grouping trick.

Rewrite the code below using a single `switch` statement:

```
let a = +prompt('a?', '');

if (a == 0) {
  alert( 0 );
}
if (a == 1) {
  alert( 1 );
}

if (a == 2 || a == 3) {
  alert( '2,3' );
}
```

solution

The first two checks turn into two `case`. The third check is split into two cases:

```
let a = +prompt('a?', '');

switch (a) {
  case 0:
    alert( 0 );
    break;

  case 1:
    alert( 1 );
    break;

  case 2:
  case 3:
    alert( '2,3' );
    break;
}
```

Please note: the `break` at the bottom is not required. But we put it to make the code future-proof.

In the future, there is a chance that we'd want to add one more `case`, for example `case 4`. And if we forget to add a break before it, at the end of `case 3`, there will be an error. So that's a kind of self-insurance.

> **One-line summary:** An extra `break` at the end costs nothing today and saves you from a bug tomorrow.