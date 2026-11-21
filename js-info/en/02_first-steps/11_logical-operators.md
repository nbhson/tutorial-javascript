# Logical operators

> Source: [https://javascript.info/logical-operators](https://javascript.info/logical-operators)

<!-- fetched: 2026-09-14 -->

There are four logical operators in JavaScript: `||` (OR), `&&` (AND), `!` (NOT), `??` (Nullish Coalescing). This article covers the first three; `??` gets its own article next.

They are called “logical”, but don't let the name fool you. Any value works with them, not just booleans, and the result can be any type too.

Let's see the details.

## [|| (OR)](#or)

This section covers the OR operator — the tool you need when "at least one condition being true is enough".

The “OR” operator is represented with two vertical line symbols:

```
result = a || b;
```

In classical programming, OR only works with booleans: if any argument is `true`, it returns `true`; otherwise it returns `false`.

In JavaScript, the operator is trickier and more powerful. But first, let's see how it behaves with plain booleans.

There are four possible logical combinations:

```
alert( true || true );   // true
alert( false || true );  // true
alert( true || false );  // true
alert( false || false ); // false
```

The result is always `true`, except when both operands are `false`.

What if an operand is not a boolean? JavaScript converts it to a boolean first. Think of it as a bouncer at a door: everyone gets checked, "in" or "out", before entering.

For instance, the number `1` counts as `true`, the number `0` as `false`:

```
if (1 || 0) { // works just like if( true || false )
  alert( 'truthy!' );
}
```

Most of the time, OR `||` sits inside an `if` statement. It tests whether *any* of the given conditions is `true`.

For example:

```
let hour = 9;

if (hour < 10 || hour > 18) {
  alert( 'The office is closed.' );
}
```

We can pass more conditions:

```
let hour = 12;
let isWeekend = true;

if (hour < 10 || hour > 18 || isWeekend) {
  alert( 'The office is closed.' ); // it is the weekend
}
```

> **One-line summary:** OR gives `true` when at least one side is true — perfect for "any of these conditions" checks.

## [OR "||" finds the first truthy value](#or-finds-the-first-truthy-value)

That was the classical part. Now comes JavaScript's "extra" behavior, and it's what makes `||` genuinely useful.

The extended algorithm works like this.

Given multiple OR'ed values:

```
result = value1 || value2 || value3;
```

The OR `||` operator does the following:

- Evaluates operands from left to right.
- For each operand, converts it to boolean. If the result is `true`, stops and returns the original value of that operand.
- If all operands have been evaluated (i.e. all were `false`), returns the last operand.

A value is returned in its original form, without the conversion.

So a chain of OR `||` returns the first truthy value, or the last value if nothing was truthy. It works like trying doors down a hallway: you stop at the first one that opens.

For instance:

```
alert( 1 || 0 ); // 1 (1 is truthy)

alert( null || 1 ); // 1 (1 is the first truthy value)
alert( null || 0 || 1 ); // 1 (the first truthy value)

alert( undefined || null || 0 ); // 0 (all falsy, returns the last value)
```

This opens up some interesting uses beyond a “pure, classical, boolean-only OR”.

1. **Getting the first truthy value from a list of variables or expressions.**

   Say we have `firstName`, `lastName` and `nickName` variables, all optional (they may be undefined or hold falsy values).

   We can use OR `||` to pick whichever one has data and show it (or `"Anonymous"` if nothing is set):

   ```
   let firstName = "";
   let lastName = "";
   let nickName = "SuperCoder";

   alert( firstName || lastName || nickName || "Anonymous"); // SuperCoder
   ```

   If all variables were falsy, `"Anonymous"` would show up.

2. **Short-circuit evaluation.**

   OR `||` has another trick called “short-circuit” evaluation.

   The idea: `||` processes its arguments until it hits the first truthy value, then returns it immediately. The remaining arguments are never touched.

   Think of it as calling friends for a ride: the first one who says "yes" ends the calls.

   This matters when an operand isn't just a value, but an expression with a side effect, such as a variable assignment or a function call.

   In the example below, only the second message is printed:

   ```
   true || alert("not printed");
   false || alert("printed");
   ```

   In the first line, the OR `||` operator stops as soon as it sees `true`, so the `alert` never runs.

   Sometimes people use this feature to execute commands only if the condition on the left is falsy.

   > **One-line summary:** A chain of `||` returns the first truthy value and skips everything after it.

## [&& (AND)](#and)

Now for the mirror twin: AND — the operator for when *every* condition must hold.

The AND operator is represented with two ampersands `&&`:

```
result = a && b;
```

In classical programming, AND returns `true` if both operands are truthy and `false` otherwise:

```
alert( true && true );   // true
alert( false && true );  // false
alert( true && false );  // false
alert( false && false ); // false
```

An example with `if`:

```
let hour = 12;
let minute = 30;

if (hour == 12 && minute == 30) {
  alert( 'The time is 12:30' );
}
```

Just as with OR, any value is allowed as an operand of AND:

```
if (1 && 0) { // evaluated as true && false
  alert( "won't work, because the result is falsy" );
}
```

> **One-line summary:** AND gives `true` only when both sides are true — for "all of these conditions" checks.

## [AND “&&” finds the first falsy value](#and-finds-the-first-falsy-value)

AND has its own extended algorithm, the exact mirror of OR's.

Given multiple AND'ed values:

```
result = value1 && value2 && value3;
```

The AND `&&` operator does the following:

- Evaluates operands from left to right.
- For each operand, converts it to a boolean. If the result is `false`, stops and returns the original value of that operand.
- If all operands have been evaluated (i.e. all were truthy), returns the last operand.

In other words, AND returns the first falsy value or the last value if none were found.

The rules mirror OR. The difference: AND hunts for the first *falsy* value, OR hunts for the first *truthy* one.

Examples:

```
// if the first operand is truthy,
// AND returns the second operand:
alert( 1 && 0 ); // 0
alert( 1 && 5 ); // 5

// if the first operand is falsy,
// AND returns it. The second operand is ignored
alert( null && 5 ); // null
alert( 0 && "no matter what" ); // 0
```

We can also pass several values in a row. See how the first falsy one is returned:

```
alert( 1 && 2 && null && 3 ); // null
```

When all values are truthy, the last value is returned:

```
alert( 1 && 2 && 3 ); // 3, the last one
```

Precedence of AND `&&` is higher than OR `||`

Which runs first when you mix `&&` and `||`? AND does — it binds tighter, like multiplication before addition in math.

The precedence of AND `&&` operator is higher than OR `||`.

So the code `a && b || c && d` is essentially the same as if the `&&` expressions were in parentheses: `(a && b) || (c && d)`.

Don’t replace `if` with `||` or `&&`

Sometimes people use AND `&&` as a “shorter way to write `if`”. It works, but it costs readability.

For instance:

```
let x = 1;

(x > 0) && alert( 'Greater than zero!' );
```

The action in the right part of `&&` would execute only if the evaluation reaches it. That is, only if `(x > 0)` is true.

So we basically have an analogue for:

```
let x = 1;

if (x > 0) alert( 'Greater than zero!' );
```

Although, the variant with `&&` appears shorter, `if` is more obvious and tends to be a little bit more readable. So we recommend using every construct for its purpose: use `if` if we want `if` and use `&&` if we want AND.

> **One-line summary:** AND stops at the first falsy value it meets — the mirror image of OR — and runs before `||` in mixed expressions.

## [! (NOT)](#not)

Last of the trio: NOT — the simplest operator, and the usual way to flip a true/false value.

The boolean NOT operator is represented with an exclamation sign `!`.

The syntax is pretty simple:

```
result = !value;
```

The operator accepts a single argument and does the following:

1. Converts the operand to boolean type: `true/false`.
2. Returns the inverse value.

For instance:

```
alert( !true ); // false
alert( !0 ); // true
```

A double NOT `!!` is sometimes used for converting a value to boolean type:

```
alert( !!"non-empty string" ); // true
alert( !!null ); // false
```

That is, the first NOT converts the value to boolean and returns the inverse, and the second NOT inverses it again. In the end, we have a plain value-to-boolean conversion. Picture a mirror facing another mirror: the flip cancels out.

There’s a more verbose way to do the same thing – a built-in `Boolean` function:

```
alert( Boolean("non-empty string") ); // true
alert( Boolean(null) ); // false
```

The precedence of NOT `!` is the highest of all logical operators, so it always executes first, before `&&` or `||`.

> **One-line summary:** `!` flips true to false and back, while `!!` is a quick trick to convert any value to a boolean.

---

---

## Tasks

## [Tasks](#tasks)

### [What's the result of OR?](#what-s-the-result-of-or)

importance: 5

What is the code below going to output?

```
alert( null || 2 || undefined );
```

solution

The answer is `2`, that’s the first truthy value.

```
alert( null || 2 || undefined );
```

> **One-line summary:** `null || 2 || undefined` stops at `2`, the first truthy value.

### [What's the result of OR'ed alerts?](#what-s-the-result-of-or-ed-alerts)

importance: 3

What will the code below output?

```
alert( alert(1) || 2 || alert(3) );
```

solution

The answer: first `1`, then `2`.

```
alert( alert(1) || 2 || alert(3) );
```

The call to `alert` does not return a value. Or, in other words, it returns `undefined`.

1. The first OR `||` evaluates its left operand `alert(1)`. That shows the first message with `1`.
2. The `alert` returns `undefined`, so OR goes on to the second operand searching for a truthy value.
3. The second operand `2` is truthy, so the execution is halted, `2` is returned and then shown by the outer alert.

There will be no `3`, because the evaluation does not reach `alert(3)`.

> **One-line summary:** `alert` returns `undefined` (falsy), so OR skips it and returns `2`.

### [What is the result of AND?](#what-is-the-result-of-and)

importance: 5

What is this code going to show?

```
alert( 1 && null && 2 );
```

solution

The answer: `null`, because it’s the first falsy value from the list.

```
alert(1 && null && 2);
```

> **One-line summary:** AND stops at the first falsy value — here, `null`.

### [What is the result of AND'ed alerts?](#what-is-the-result-of-and-ed-alerts)

importance: 3

What will this code show?

```
alert( alert(1) && alert(2) );
```

solution

The answer: `1`, and then `undefined`.

```
alert( alert(1) && alert(2) );
```

The call to `alert` returns `undefined` (it just shows a message, so there’s no meaningful return).

Because of that, `&&` evaluates the left operand (outputs `1`), and immediately stops, because `undefined` is a falsy value. And `&&` looks for a falsy value and returns it, so it’s done.

> **One-line summary:** `alert(1)` returns `undefined`, a falsy value, so AND grabs it and stops.

### [The result of OR AND OR](#the-result-of-or-and-or)

importance: 5

What will the result be?

```
alert( null || 2 && 3 || 4 );
```

solution

The answer: `3`.

```
alert( null || 2 && 3 || 4 );
```

The precedence of AND `&&` is higher than `||`, so it executes first.

The result of `2 && 3 = 3`, so the expression becomes:

```
null || 3 || 4
```

Now the result is the first truthy value: `3`.

> **One-line summary:** AND runs before OR, so `2 && 3` evaluates first and the final answer is `3`.

### [Check the range between](#check-the-range-between)

importance: 3

Write an `if` condition to check that `age` is between `14` and `90` inclusively.

“Inclusively” means that `age` can reach the edges `14` or `90`.

solution

```
if (age >= 14 && age <= 90)
```

> **One-line summary:** Pin down both edges with AND: `age` must be at least 14 and at most 90.

### [Check the range outside](#check-the-range-outside)

importance: 3

Write an `if` condition to check that `age` is NOT between `14` and `90` inclusively.

Create two variants: the first one using NOT `!`, the second one – without it.

solution

The first variant:

```
if (!(age >= 14 && age <= 90))
```

The second variant:

```
if (age < 14 || age > 90)
```

> **One-line summary:** Either negate the whole check with `!`, or restate it as "outside the range" with OR.

### [A question about "if"](#a-question-about-if)

importance: 5

Which of these `alert`s are going to execute?

What will the results of the expressions be inside `if(...)`?

```
if (-1 || 0) alert( 'first' );
if (-1 && 0) alert( 'second' );
if (null || -1 && 1) alert( 'third' );
```

solution

The answer: the first and the third will execute.

Details:

```
// Runs.
// The result of -1 || 0 = -1, truthy
if (-1 || 0) alert( 'first' );

// Doesn't run
// -1 && 0 = 0, falsy
if (-1 && 0) alert( 'second' );

// Executes
// Operator && has a higher precedence than ||
// so -1 && 1 executes first, giving us the chain:
// null || -1 && 1  ->  null || 1  ->  1
if (null || -1 && 1) alert( 'third' );
```

> **One-line summary:** Two things to remember: `-1` is truthy, and AND runs before OR.

### [Check the login](#check-the-login)

importance: 3

Write the code which asks for a login with `prompt`.

If the visitor enters `"Admin"`, then `prompt` for a password, if the input is an empty line or `Esc` – show “Canceled”, if it’s another string – then show “I don’t know you”.

The password is checked as follows:

- If it equals “TheMaster”, then show “Welcome!”,
- Another string – show “Wrong password”,
- For an empty string or cancelled input, show “Canceled”

The schema:

![](/task/check-login/ifelse_task.svg)

Please use nested `if` blocks. Mind the overall readability of the code.

Hint: passing an empty input to a prompt returns an empty string `''`. Pressing `ESC` during a prompt returns `null`.

[Run the demo](#)

solution

```
let userName = prompt("Who's there?", '');

if (userName === 'Admin') {

  let pass = prompt('Password?', '');

  if (pass === 'TheMaster') {
    alert( 'Welcome!' );
  } else if (pass === '' || pass === null) {
    alert( 'Canceled' );
  } else {
    alert( 'Wrong password' );
  }

} else if (userName === '' || userName === null) {
  alert( 'Canceled' );
} else {
  alert( "I don't know you" );
}
```

Note the vertical indents inside the `if` blocks. They are technically not required, but make the code more readable.

> **One-line summary:** Nest the `if` blocks in order — ask the name, then the password — and handle empty/cancelled input separately.