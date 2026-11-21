# Basic operators, maths

> Source: [https://javascript.info/operators](https://javascript.info/operators)

<!-- fetched: 2026-09-14 -->

We know many operators from school. Addition `+`, multiplication `*`, subtraction `-` — these are the everyday tools of maths.

In this chapter we start small, with operators you already know. Then we look at the tricks JavaScript adds on top of school arithmetic.

> **One-line summary:** Operators are symbols that do work on values — here we revise school maths, then learn JavaScript's quirks.

## [Terms: “unary”, “binary”, “operand”](#terms-unary-binary-operand)

Three little words come up constantly: operand, unary, binary. Let's pin them down first — every explanation later uses them.

Think of an operator as a kitchen tool and the operands as the ingredients it works on.

- *An operand* – is what operators are applied to. For instance, in the multiplication of `5 * 2` there are two operands: the left operand is `5` and the right operand is `2`. Sometimes, people call these “arguments” instead of “operands”.
- An operator is *unary* if it has a single operand. One ingredient, one tool. For example, the unary negation `-` reverses the sign of a number:

  ```
  let x = 1;

  x = -x;
  alert( x ); // -1, unary negation was applied
  ```
- An operator is *binary* if it has two operands. The same minus exists in binary form as well:

  ```
  let x = 1, y = 3;
  alert( y - x ); // 2, binary minus subtracts values
  ```

  Formally, in the examples above we have two different operators that share the same symbol: the negation operator, a unary operator that reverses the sign, and the subtraction operator, a binary operator that subtracts one number from another.

  One symbol, two jobs. JavaScript picks the job by counting the operands around it. `-x` (one operand) flips the sign; `y - x` (two operands) subtracts.

> **One-line summary:** An operand is the input, a unary operator takes one input, and a binary operator takes two — like a light switch (one wire) versus a see-saw (two riders).

## [Maths](#maths)

JavaScript supports six maths operators, straight from school:

- Addition `+`,
- Subtraction `-`,
- Multiplication `*`,
- Division `/`,
- Remainder `%`,
- Exponentiation `**`.

The first four behave exactly like school maths, so we can skip them. The last two are less famous — let's meet each one.

### [Remainder %](#remainder)

Careful: `%` looks like a percent sign, but it has nothing to do with percents.

`a % b` gives you the [remainder](https://en.wikipedia.org/wiki/Remainder) — what is *left over* after dividing `a` by `b` as evenly as you can. Like sharing 8 candies among 3 kids: everyone gets 2, and 2 candies stay in the bag. That leftover is the remainder.

For instance:

```
alert( 5 % 2 ); // 1, the remainder of 5 divided by 2
alert( 8 % 3 ); // 2, the remainder of 8 divided by 3
alert( 8 % 4 ); // 0, the remainder of 8 divided by 4
```

> **One-line summary:** `a % b` is the leftover after fair division — not percents, despite the look.

### [Exponentiation \*\*](#exponentiation)

The exponentiation operator `a ** b` raises `a` to the power of `b`. In plain words: multiply `a` by itself, `b` times.

In school maths, we write that as ab.

For instance:

```
alert( 2 ** 2 ); // 2² = 4
alert( 2 ** 3 ); // 2³ = 8
alert( 2 ** 4 ); // 2⁴ = 16
```

Just like in maths, the exponentiation operator is defined for non-integer numbers as well.

For example, a square root is an exponentiation by ½. Sounds strange? Think of it as the reverse question: "which number times itself gives 4?" The answer is 2.

```
alert( 4 ** (1/2) ); // 2 (power of 1/2 is the same as a square root)
alert( 8 ** (1/3) ); // 2 (power of 1/3 is the same as a cubic root)
```

> **One-line summary:** `a ** b` means "multiply `a` by itself `b` times", and fractional powers give you roots.

## [String concatenation with binary +](#string-concatenation-with-binary)

Here comes the first JavaScript twist that school never taught you.

Usually, the plus operator `+` sums numbers.

But, if the binary `+` is applied to strings, it merges (concatenates) them. Think of it as a glue stick: numbers get added, text gets glued.

```
let s = "my" + "string";
alert(s); // mystring
```

Note that if any of the operands is a string, then the other one is converted to a string too. One piece of text drags the other side into text-land.

For example:

```
alert( '1' + 2 ); // "12"
alert( 2 + '1' ); // "21"
```

See, it doesn’t matter whether the first operand is a string or the second one.

Here’s a more complex example:

```
alert(2 + 2 + '1' ); // "41" and not "221"
```

Here, operators work one after another, left to right. The first `+` sums two numbers, so it returns `4`, then the next `+` adds the string `1` to it, so it’s like `4 + '1' = '41'`.

```
alert('1' + 2 + 2); // "122" and not "14"
```

Here, the first operand is a string, the compiler treats the other two operands as strings too. The `2` gets concatenated to `'1'`, so it’s like `'1' + 2 = "12"` and `"12" + 2 = "122"`.

The binary `+` is the only operator that supports strings in such a way. Other arithmetic operators work only with numbers and always convert their operands to numbers.

Here’s the demo for subtraction and division:

```
alert( 6 - '2' ); // 4, converts '2' to a number
alert( '6' / '2' ); // 3, converts both operands to numbers
```

> **One-line summary:** `+` adds numbers but glues strings — and if one side is a string, the whole thing becomes text.

## [Numeric conversion, unary +](#numeric-conversion-unary)

The plus `+` exists in two forms: the binary form that we used above and the unary form.

The unary plus or, in other words, the plus operator `+` applied to a single value, doesn’t do anything to numbers. But if the operand is not a number, the unary plus converts it into a number. Picture a currency exchange booth: it turns any foreign coin into your local money.

For example:

```
// No effect on numbers
let x = 1;
alert( +x ); // 1

let y = -2;
alert( +y ); // -2

// Converts non-numbers
alert( +true ); // 1
alert( +"" );   // 0
```

It actually does the same thing as `Number(...)`, but is shorter.

The need to convert strings to numbers arises very often. For example, if we are getting values from HTML form fields, they are usually strings. What if we want to sum them?

The binary plus would add them as strings — it glues them instead of adding:

```
let apples = "2";
let oranges = "3";

alert( apples + oranges ); // "23", the binary plus concatenates strings
```

If we want to treat them as numbers, we need to convert and then sum them:

```
let apples = "2";
let oranges = "3";

// both values converted to numbers before the binary plus
alert( +apples + +oranges ); // 5

// the longer variant
// alert( Number(apples) + Number(oranges) ); // 5
```

From a mathematician’s standpoint, the abundance of pluses may seem strange. But from a programmer’s standpoint, there’s nothing special: unary pluses are applied first, they convert strings to numbers, and then the binary plus sums them up.

Why are unary pluses applied to values before the binary ones? As we’re going to see, that’s because of their *higher precedence*.

> **One-line summary:** Unary `+` is a shortcut for `Number(...)` — perfect for turning form-field strings into real numbers.

## [Operator precedence](#operator-precedence)

If an expression has more than one operator, who goes first? The answer is *precedence* — the default priority order of operators. Think of queue numbers at a bank counter: the smaller your number, the later you're served.

From school, we all know that the multiplication in the expression `1 + 2 * 2` should be calculated before the addition. That’s exactly the precedence thing. The multiplication is said to have *a higher precedence* than the addition.

Parentheses override any precedence, so if we’re not satisfied with the default order, we can use them to change it. For example, write `(1 + 2) * 2`. Parentheses always win — they're the VIP pass.

There are many operators in JavaScript. Every operator has a corresponding precedence number. The one with the larger number executes first. If the precedence is the same, the execution order is from left to right.

Here’s an extract from the [precedence table](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_Precedence) (you don’t need to remember this, but note that unary operators are higher than corresponding binary ones):

| Precedence | Name | Sign |
| --- | --- | --- |
| … | … | … |
| 14 | unary plus | `+` |
| 14 | unary negation | `-` |
| 13 | exponentiation | `**` |
| 12 | multiplication | `*` |
| 12 | division | `/` |
| 11 | addition | `+` |
| 11 | subtraction | `-` |
| … | … | … |
| 2 | assignment | `=` |
| … | … | … |

> **How to read it:** Each row is one operator: its priority number, plain name, and sign. A bigger "Precedence" number runs first, so unary plus (14) beats addition (11).

As we can see, the “unary plus” has a priority of `14` which is higher than the `11` of “addition” (binary plus). That’s why, in the expression `"+apples + +oranges"`, unary pluses work before the addition.

> **One-line summary:** Operators run by priority number — highest first, ties left to right, and parentheses always override everything.

## [Assignment](#assignment)

Let’s note that an assignment `=` is also an operator. It is listed in the precedence table with the very low priority of `2`. Almost everyone cuts in line ahead of it.

That’s why, when we assign a variable, like `x = 2 * 2 + 1`, the calculations are done first and then the `=` is evaluated, storing the result in `x`.

```
let x = 2 * 2 + 1;

alert( x ); // 5
```

> **One-line summary:** `=` has near-bottom priority, so all maths finishes before the value is stored.

### [Assignment = returns a value](#assignment-returns-a-value)

The fact of `=` being an operator, not a “magical” language construct has an interesting implication.

All operators in JavaScript return a value. That’s obvious for `+` and `-`, but also true for `=`.

The call `x = value` writes the `value` into `x` *and then returns it*. Like a vending machine: it takes your coin, gives you the drink — and you can still hand that drink to a friend.

Here’s a demo that uses an assignment as part of a more complex expression:

```
let a = 1;
let b = 2;

let c = 3 - (a = b + 1);

alert( a ); // 3
alert( c ); // 0
```

In the example above, the result of expression `(a = b + 1)` is the value which was assigned to `a` (that is `3`). It is then used for further evaluations.

Funny code, isn’t it? We should understand how it works, because sometimes we see it in JavaScript libraries.

Although, please don’t write the code like that. Such tricks definitely don’t make code clearer or readable.

> **One-line summary:** `=` stores a value *and* hands that value back, so an assignment can sit inside a bigger expression.

### [Chaining assignments](#chaining-assignments)

Another interesting feature is the ability to chain assignments:

```
let a, b, c;

a = b = c = 2 + 2;

alert( a ); // 4
alert( b ); // 4
alert( c ); // 4
```

Chained assignments evaluate from right to left. First, the rightmost expression `2 + 2` is evaluated and then assigned to the variables on the left: `c`, `b` and `a`. It's like one photocopy passed around the room — everyone ends up with the same page.

Once again, for the purposes of readability it’s better to split such code into a few lines:

```
c = 2 + 2;
b = c;
a = c;
```

That’s easier to read, especially when eye-scanning the code fast.

> **One-line summary:** Chained assignments run right to left and give every variable the same value — but splitting into lines reads better.

## [Modify-in-place](#modify-in-place)

We often need to apply an operator to a variable and store the new result in that same variable. Like topping up a wallet: new balance = old balance + deposit.

For example:

```
let n = 2;
n = n + 5;
n = n * 2;
```

Writing `n = n + 5` every time is wordy. Shortcuts exist: the operators `+=` and `*=`:

```
let n = 2;
n += 5; // now n = 7 (same as n = n + 5)
n *= 2; // now n = 14 (same as n = n * 2)

alert( n ); // 14
```

Short “modify-and-assign” operators exist for all arithmetical and bitwise operators: `/=`, `-=`, etc.

Such operators have the same precedence as a normal assignment, so they run after most other calculations. The right side is finished first:

```
let n = 2;

n *= 3 + 5; // right part evaluated first, same as n *= 8

alert( n ); // 16
```

> **One-line summary:** `n += 5` is just a shorter way to write `n = n + 5`, and it runs only after the right side is fully calculated.

## [Increment/decrement](#increment-decrement)

Increasing or decreasing a number by one is among the most common numerical operations. It's the "+1 like" and "-1 unlike" of programming. So common, in fact, that JavaScript gave it its own operators:

- **Increment** `++` increases a variable by 1:

  ```
  let counter = 2;
  counter++;        // works the same as counter = counter + 1, but is shorter
  alert( counter ); // 3
  ```
- **Decrement** `--` decreases a variable by 1:

  ```
  let counter = 2;
  counter--;        // works the same as counter = counter - 1, but is shorter
  alert( counter ); // 1
  ```

Important:

Increment/decrement can only be applied to variables. Trying to use it on a value like `5++` will give an error. A bare number like `5` is carved in stone — you can't change it, only variables can change.

The operators `++` and `--` can be placed either before or after a variable.

- When the operator goes after the variable, it is in “postfix form”: `counter++`.
- The “prefix form” is when the operator goes before the variable: `++counter`.

Both of these statements do the same thing: increase `counter` by `1`.

Is there any difference? Yes, but we can only see it if we use the returned value of `++/--`.

Let’s clarify. As we know, all operators return a value. Increment/decrement is no exception. The prefix form returns the new value while the postfix form returns the old value (prior to increment/decrement). Prefix is the eager friend — it reports back immediately. Postfix is the shy one — it reports the old state first.

To see the difference, here’s an example:

```
let counter = 1;
let a = ++counter; // (*)

alert(a); // 2
```

In the line `(*)`, the *prefix* form `++counter` increments `counter` and returns the new value, `2`. So, the `alert` shows `2`.

Now, let’s use the postfix form:

```
let counter = 1;
let a = counter++; // (*) changed ++counter to counter++

alert(a); // 1
```

In the line `(*)`, the *postfix* form `counter++` also increments `counter` but returns the *old* value (prior to increment). So, the `alert` shows `1`.

To summarize:

- If the result of increment/decrement is not used, there is no difference in which form to use:

  ```
  let counter = 0;
  counter++;
  ++counter;
  alert( counter ); // 2, the lines above did the same
  ```
- If we’d like to increase a value *and* immediately use the result of the operator, we need the prefix form:

  ```
  let counter = 0;
  alert( ++counter ); // 1
  ```
- If we’d like to increment a value but use its previous value, we need the postfix form:

  ```
  let counter = 0;
  alert( counter++ ); // 0
  ```

Increment/decrement among other operators

The operators `++/--` can be used inside expressions as well. Their precedence is higher than most other arithmetical operations, so they fire early.

For instance:

```
let counter = 1;
alert( 2 * ++counter ); // 4
```

Compare with:

```
let counter = 1;
alert( 2 * counter++ ); // 2, because counter++ returns the "old" value
```

Though technically okay, such notation usually makes code less readable. One line does multiple things – not good.

While reading code, a fast “vertical” eye-scan can easily miss something like `counter++` and it won’t be obvious that the variable increased.

We advise a style of “one line – one action”:

```
let counter = 1;
alert( 2 * counter );
counter++;
```

> **One-line summary:** `++` and `--` change a variable by 1; prefix returns the new value, postfix returns the old one — and keep them on their own line for readability.

## [Bitwise operators](#bitwise-operators)

Bitwise operators treat arguments as 32-bit integer numbers and work on the level of their binary representation. Picture a row of 32 light switches, each on or off — these operators flip or compare the switches directly, not the number on the door.

These operators are not JavaScript-specific. They are supported in most programming languages.

The list of operators:

- AND ( `&` )
- OR ( `|` )
- XOR ( `^` )
- NOT ( `~` )
- LEFT SHIFT ( `<<` )
- RIGHT SHIFT ( `>>` )
- ZERO-FILL RIGHT SHIFT ( `>>>` )

These operators are used very rarely, when we need to fiddle with numbers on the very lowest (bitwise) level. We won’t need these operators any time soon, as web development has little use of them, but in some special areas, such as cryptography, they are useful. You can read the [Bitwise Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_Operators#bitwise_operators) chapter on MDN when a need arises.

> **One-line summary:** Bitwise operators work on the 0/1 switches inside a number — rarely needed in web work, but handy in areas like cryptography.

## [Comma](#comma)

The comma operator `,` is one of the rarest and most unusual operators. Sometimes, it’s used to write shorter code, so we need to know it in order to understand what’s going on.

The comma operator allows us to evaluate several expressions, dividing them with a comma `,`. Each of them is evaluated but only the result of the last one is returned. It's a relay race where only the last runner's finish time counts — earlier runners run, but their times are tossed away.

For example:

```
let a = (1 + 2, 3 + 4);

alert( a ); // 7 (the result of 3 + 4)
```

Here, the first expression `1 + 2` is evaluated and its result is thrown away. Then, `3 + 4` is evaluated and returned as the result.

Comma has a very low precedence

Please note that the comma operator has very low precedence, lower than `=`, so parentheses are important in the example above.

Without them: `a = 1 + 2, 3 + 4` evaluates `+` first, summing the numbers into `a = 3, 7`, then the assignment operator `=` assigns `a = 3`, and the rest is ignored. It’s like `(a = 1 + 2), 3 + 4`.

Why do we need an operator that throws away everything except the last expression?

Sometimes, people use it in more complex constructs to put several actions in one line.

For example:

```
// three operations in one line
for (a = 1, b = 3, c = a * b; a < 10; a++) {
 ...
}
```

Such tricks are used in many JavaScript frameworks. That’s why we’re mentioning them. But usually they don’t improve code readability so we should think well before using them.

> **One-line summary:** The comma runs several expressions in a row but keeps only the last result — compact, yet rarely good for readability.

---

---

## Tasks

## [Tasks](#tasks)

### [The postfix and prefix forms](#the-postfix-and-prefix-forms)

importance: 5

What are the final values of all variables `a`, `b`, `c` and `d` after the code below? Trace it step by step before looking at the answer.

```
let a = 1, b = 1;

let c = ++a; // ?
let d = b++; // ?
```

solution

The answer is:

- `a = 2`
- `b = 2`
- `c = 2`
- `d = 1`

```
let a = 1, b = 1;

alert( ++a ); // 2, prefix form returns the new value
alert( b++ ); // 1, postfix form returns the old value

alert( a ); // 2, incremented once
alert( b ); // 2, incremented once
```

The key: `++a` (prefix) hands back the new value, so `c` gets `2`. `b++` (postfix) hands back the old value, so `d` gets `1`. Both variables still end up incremented.

> **One-line summary:** Prefix returns the new value, postfix returns the old value — the variable ends up the same either way.

### [Assignment result](#assignment-result)

importance: 3

What are the values of `a` and `x` after the code below? Remember that an assignment returns its value.

```
let a = 2;

let x = 1 + (a *= 2);
```

solution

The answer is:

- `a = 4` (multiplied by 2)
- `x = 5` (calculated as 1 + 4)

`a *= 2` doubles `a` in place, and the whole expression evaluates to that new value, `4`. So `x` becomes `1 + 4 = 5`.

> **One-line summary:** `a *= 2` both updates `a` and returns the new value, which then feeds the addition.

### [Type conversions](#type-conversions)

importance: 5

What are results of these expressions? Write your guesses down first — the surprises here are exactly the quirks we covered above.

```
"" + 1 + 0
"" - 1 + 0
true + false
6 / "3"
"2" * "3"
4 + 5 + "px"
"$" + 4 + 5
"4" - 2
"4px" - 2
"  -9  " + 5
"  -9  " - 5
null + 1
undefined + 1
" \t \n" - 2
```

Think well, write down and then compare with the answer.

solution

```
"" + 1 + 0 = "10" // (1)
"" - 1 + 0 = -1 // (2)
true + false = 1
6 / "3" = 2
"2" * "3" = 6
4 + 5 + "px" = "9px"
"$" + 4 + 5 = "$45"
"4" - 2 = 2
"4px" - 2 = NaN
"  -9  " + 5 = "  -9  5" // (3)
"  -9  " - 5 = -14 // (4)
null + 1 = 1 // (5)
undefined + 1 = NaN // (6)
" \t \n" - 2 = -2 // (7)
```

1. The addition with a string `"" + 1` converts `1` to a string: `"" + 1 = "1"`, and then we have `"1" + 0`, the same rule is applied.
2. The subtraction `-` (like most math operations) only works with numbers, it converts an empty string `""` to `0`.
3. The addition with a string appends the number `5` to the string.
4. The subtraction always converts to numbers, so it makes `" -9 "` a number `-9` (ignoring spaces around it).
5. `null` becomes `0` after the numeric conversion.
6. `undefined` becomes `NaN` after the numeric conversion.
7. Space characters are trimmed off string start and end when a string is converted to a number. Here the whole string consists of space characters, such as `\t`, `\n` and a “regular” space between them. So, similarly to an empty string, it becomes `0`.

The pattern to remember: binary `+` glues when it meets a string, while `-`, `*`, `/` force everything into numbers.

> **One-line summary:** Walk each expression left to right — `+` with a string means concatenation, any other maths means numeric conversion.

### [Fix the addition](#fix-the-addition)

importance: 5

Here’s a code that asks the user for two numbers and shows their sum.

It works incorrectly. The output in the example below is `12` (for default prompt values). Can you spot why before reading on?

Why? Fix it. The result should be `3`.

```
let a = prompt("First number?", 1);
let b = prompt("Second number?", 2);

alert(a + b); // 12
```

solution

The reason is that prompt returns user input as a string.

So variables have values `"1"` and `"2"` respectively.

```
let a = "1"; // prompt("First number?", 1);
let b = "2"; // prompt("Second number?", 2);

alert(a + b); // 12
```

What we should do is to convert strings to numbers before `+`. For example, using `Number()` or prepending them with `+`.

For example, right before `prompt`:

```
let a = +prompt("First number?", 1);
let b = +prompt("Second number?", 2);

alert(a + b); // 3
```

Or in the `alert`:

```
let a = prompt("First number?", 1);
let b = prompt("Second number?", 2);

alert(+a + +b); // 3
```

Using both unary and binary `+` in the latest code. Looks funny, doesn’t it?

The lesson: `prompt` always returns a string, so convert to numbers before adding.

> **One-line summary:** `prompt` gives you strings — apply unary `+` (or `Number()`) before summing.