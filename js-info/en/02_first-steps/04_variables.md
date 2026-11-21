# Variables

> Source: [https://javascript.info/variables](https://javascript.info/variables)

<!-- fetched: 2026-09-14 -->

Most of the time, a JavaScript application needs to work with information. Here are two examples:

1. An online shop – the information might include goods being sold and a shopping cart.
2. A chat application – the information might include users, messages, and much more.

So how do we "store" that information in code? We use variables. Think of a variable as a storage box: the label is the name, the stuff inside is the value.

## [A variable](#a-variable)

This section shows how to create that "box" for data. You will use this skill in almost every line of code you ever write.

A [variable](https://en.wikipedia.org/wiki/Variable_(computer_science)) is a "named storage" for data. We can use variables to store anything: numbers, text, lists of visitors, you name it.

To create a variable in JavaScript, use the `let` keyword. A keyword is a special word the language reserved in advance — like a traffic sign.

The statement below creates (in other words: *declares*) a variable with the name “message”:

```
let message;
```

Now, we can put some data into it by using the assignment operator `=`. Note: here `=` does not mean "equal" like in math. It means "put into the box":

```
let message;

message = 'Hello'; // store the string 'Hello' in the variable named message
```

The string is now saved into the memory area associated with the variable. To get it back, just call the variable by name:

```
let message;
message = 'Hello!';

alert(message); // shows the variable content
```

To be concise, we can combine the declaration and assignment into a single line:

```
let message = 'Hello!'; // define the variable and assign the value

alert(message); // Hello!
```

We can also declare multiple variables in one line:

```
let user = 'John', age = 25, message = 'Hello';
```

Looks shorter, sure — but don't do it. One variable per line is much easier to read.

The multiline variant is a bit longer, but easier to read:

```
let user = 'John';
let age = 25;
let message = 'Hello';
```

Some people also define multiple variables in this multiline style:

```
let user = 'John',
  age = 25,
  message = 'Hello';
```

…Or even in the “comma-first” style:

```
let user = 'John'
  , age = 25
  , message = 'Hello';
```

Technically, all these variants do the same thing. Picking one is just a matter of taste and aesthetics.

`var` instead of `let`

In older scripts, you may also find another keyword: `var` instead of `let`:

```
var message = 'Hello';
```

`var` is *almost* the same as `let`. It also declares a variable, but in a slightly different, "old-school" way.

The subtle differences between `let` and `var` don't matter to us yet. We'll cover them in detail in the chapter [The old "var"](/var).

> **One-line summary:** A variable is a labelled box for data — create it with `let`, put data in with `=`, and keep one variable per line for readability.

## [A real-life analogy](#a-real-life-analogy)

This section makes the idea of a "variable" concrete with a real-life analogy. Get this picture, and you'll never confuse the concept again.

We can easily grasp a "variable" if we imagine it as a "box" for data, with a uniquely-named sticker on it.

For instance, the variable `message` is a box labelled `"message"` with the value `"Hello!"` in it:

![](/article/variables/variable.svg)

We can put any value in the box.

And change it as many times as we want:

```
let message;

message = 'Hello!';

message = 'World!'; // value changed

alert(message);
```

When the value is changed, the old data is thrown out of the box:

![](/article/variables/variable-change.svg)

We can also declare two variables and copy data from one into the other. Like pouring water from one glass into another: the original stays put, and you get a second copy.

```
let hello = 'Hello world!';

let message;

// copy 'Hello world' from hello into message
message = hello;

// now two variables hold the same data
alert(hello); // Hello world!
alert(message); // Hello world!
```

Declaring twice triggers an error

A variable should be declared only once. Like a house with one license plate — adding a second one causes a "dispute" immediately.

A repeated declaration of the same variable is an error:

```
let message = "This";

// repeated 'let' leads to an error
let message = "That"; // SyntaxError: 'message' has already been declared
```

So, declare a variable once, then refer to it by name without `let`.

> **One-line summary:** Declare each variable exactly once — declaring it again throws an error right away.

Functional languages

It’s interesting to note that there exist so-called [pure functional](https://en.wikipedia.org/wiki/Purely_functional_programming) programming languages, such as [Haskell](https://en.wikipedia.org/wiki/Haskell), that forbid changing variable values.

What does "pure functional" mean? Simple: once something is put in the box, the box is locked forever. Need to store something else? You must grab a new box (declare a new variable) — no reusing the old one.

Sounds odd, but these languages are quite capable of serious development. In areas like parallel computations, this limitation is even a benefit.

> **One-line summary:** "Pure functional" languages lock the box once filled — a new value means a new box.

## [Variable naming](#variable-naming)

This section covers how to name variables so they are both valid and readable. An invalid name errors out; a poor name haunts the whole team.

JavaScript has two limitations on variable names:

1. The name must contain only letters, digits, or the symbols `$` and `_`.
2. The first character must not be a digit.

Examples of valid names:

```
let userName;
let test123;
```

When the name contains multiple words, [camelCase](https://en.wikipedia.org/wiki/CamelCase) is commonly used. A fun name: like a camel's humps — words go one after another, each word (except the first) starting with a capital letter: `myVeryLongName`.

What’s interesting – the dollar sign `'$'` and the underscore `'_'` can also be used in names. They are regular symbols, just like letters, without any special meaning.

These names are valid:

```
let $ = 1; // declared a variable with the name "$"
let _ = 2; // and now a variable with the name "_"

alert($ + _); // 3
```

Examples of incorrect variable names:

```
let 1a; // cannot start with a digit

let my-name; // hyphens '-' aren't allowed in the name
```

Case matters

Variables named `apple` and `APPLE` are two different variables. The computer tells them apart very strictly — like "Smith" and "SMITH" on two different ID cards.

Non-Latin letters are allowed, but not recommended

You can use letters from any language: Cyrillic, Chinese logograms, and so on, like this:

```
let имя = '...';
let 我 = '...';
```

Technically, there is no error here. Such names are allowed. But there is an international convention to use English in variable names. Even a small script may live a long life. Someone from another country may need to read it someday.

Reserved names

There is a [list of reserved words](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#Keywords), which cannot be used as variable names because the language itself has "booked" them. Like priority seats on a bus: empty or not, you can't take them.

For example: `let`, `class`, `return`, and `function` are reserved.

The code below gives a syntax error:

```
let let = 5; // can't name a variable "let", error!
let return = 5; // also can't name it "return", error!
```

An assignment without `use strict`

Normally, we need to declare a variable before using it. But in the old times, it was technically possible to create a variable by a mere assignment, without `let`. This still works today if the script doesn't enable `use strict` — a "strict mode" kept for compatibility with old code.

```
// note: no "use strict" in this example

num = 5; // the variable "num" is created if it didn't exist

alert(num); // 5
```

This is a bad practice and would cause an error in strict mode:

```
"use strict";

num = 5; // error: num is not defined
```

> **One-line summary:** A name may contain letters, digits, `$`, `_`; can't start with a digit; case matters; and reserved words like `let` or `return` are off-limits.

## [Constants](#constants)

This section introduces `const` — a way to create a variable whose value never changes. Use it when you want to "seal" a value.

To declare a constant (unchanging) variable, use `const` instead of `let`:

```
const myBirthday = '18.04.1982';
```

Variables declared using `const` are called “constants”. They cannot be reassigned. An attempt to do so would cause an error:

```
const myBirthday = '18.04.1982';

myBirthday = '01.01.2001'; // error, can't reassign the constant!
```

When a programmer is sure a variable will never change, they declare it with `const`. It seals the value for safety — and tells everyone reading the code what the intent is.

> **One-line summary:** `const` is like `let` but the value is sealed — reassigning it throws an error.

### [Uppercase constants](#uppercase-constants)

This section explains the convention of naming constants in CAPS — and, more importantly, when you actually should.

There is a widespread practice to use constants as aliases for difficult-to-remember values that are known before execution.

Such constants are named using capital letters and underscores.

For instance, let’s make constants for colors in so-called “web” (hexadecimal) format:

```
const COLOR_RED = "#F00";
const COLOR_GREEN = "#0F0";
const COLOR_BLUE = "#00F";
const COLOR_ORANGE = "#FF7F00";

// ...when we need to pick a color
let color = COLOR_ORANGE;
alert(color); // #FF7F00
```

Benefits:

- `COLOR_ORANGE` is much easier to remember than `"#FF7F00"`.
- It is much easier to mistype `"#FF7F00"` than `COLOR_ORANGE`.
- When reading the code, `COLOR_ORANGE` is much more meaningful than `#FF7F00`.

So when should we use capitals for a constant, and when should we name it normally?

Being a “constant” just means a value never changes. But there are two kinds: those known before execution (like the hex code for red), and those *calculated* in run-time — computed during execution, but unchanged after the first assignment.

For instance:

```
const pageLoadTime = /* time taken by a webpage to load */;
```

Nobody knows the value of `pageLoadTime` before the page loads, so it's named normally. It's still a constant, though — it never changes after the assignment.

In other words, capital-named constants are only used as aliases for “hard-coded” values — values written directly into the code.

> **One-line summary:** CAPS are only for constants known before runtime (hard-coded); runtime-calculated constants keep the normal casing.

## [Name things right](#name-things-right)

This section covers a "soft" yet crucial skill: giving variables meaningful names. Good names let you (and your teammates) read code like plain prose.

A variable name should have a clean, obvious meaning, describing the data that it stores.

Variable naming is one of the most important and complex skills in programming. A glance at variable names can reveal which code was written by a beginner versus an experienced developer.

In a real project, most of the time is spent modifying and extending an existing code base rather than writing something from scratch. When you return to some code after a while, well-labelled information is much easier to find. In other words: when the variables have good names.

Please spend time thinking about the right name for a variable before declaring it. The effort will repay you handsomely.

Some good-to-follow rules are:

- Use human-readable names like `userName` or `shoppingCart`.
- Stay away from abbreviations or short names like `a`, `b`, and `c`, unless you know what you’re doing.
- Make names maximally descriptive and concise. Examples of bad names are `data` and `value` — they say nothing. It’s only okay to use them if the context makes it exceptionally obvious what the variable holds.
- Agree on terms within your team and in your mind. If a site visitor is called a “user” then name related variables `currentUser` or `newUser`, not `currentVisitor` or `newManInTown`.

Sounds simple? Indeed it is, but creating descriptive and concise variable names in practice is not. Go for it.

Reuse or create?

And the last note. There are some lazy programmers who, instead of declaring new variables, tend to reuse existing ones.

As a result, their variables are like boxes into which people throw different things without changing their stickers. What’s inside the box now? Who knows? We need to come closer and check.

Such programmers save a little bit on variable declaration but lose ten times more on debugging.

An extra variable is good, not evil.

Modern JavaScript minifiers and browsers optimize code well enough, so it won’t create performance issues. Using different variables for different values can even help the engine optimize your code.

> **One-line summary:** Give variables clear names and don't reuse them carelessly — a spare variable is far cheaper than a bug.

## [Summary](#summary)

We can declare variables to store data by using the `var`, `let`, or `const` keywords.

- `let` – is a modern variable declaration.
- `var` – is an old-school variable declaration. Normally we don’t use it at all, but we’ll cover subtle differences from `let` in the chapter [The old "var"](/var), just in case you need them.
- `const` – is like `let`, but the value of the variable can’t be changed.

Variables should be named in a way that lets us easily understand what’s inside them.

> **One-line summary:** Use `let` for regular variables, `const` for values that never change, `var` only appears in old code — and always name things clearly.

---

---

## Tasks

## [Tasks](#tasks)

### [Working with variables](#working-with-variables)

importance: 2

1. Declare two variables: `admin` and `name`.
2. Assign the value `"John"` to `name`.
3. Copy the value from `name` to `admin`.
4. Show the value of `admin` using `alert` (must output “John”).

solution

In the code below, each line corresponds to the item in the task list.

```
let admin, name; // can declare two variables at once

name = "John";

admin = name;

alert( admin ); // "John"
```

> **One-line summary:** Declare two variables, assign `"John"` to `name`, then copy `name` into `admin` — this copies the value, it doesn't "link" the two variables.

### [Giving the right name](#giving-the-right-name)

importance: 3

1. Create a variable with the name of our planet. How would you name such a variable?
2. Create a variable to store the name of a current visitor to a website. How would you name that variable?

solution

The variable for our planet

#### The variable for our planet

That’s simple:

```
let ourPlanetName = "Earth";
```

Note, we could use a shorter name `planet`, but it might not be obvious what planet it refers to. It’s nice to be more verbose. At least until the variable isNotTooLong.

> **One-line summary:** Spell it out as `ourPlanetName` to avoid ambiguity, even if a bit long.

The name of the current visitor

#### The name of the current visitor

```
let currentUserName = "John";
```

Again, we could shorten that to `userName` if we know for sure that the user is current.

Modern editors and autocomplete make long variable names easy to write. Don’t save on them. A name with 3 words in it is fine.

And if your editor does not have proper autocompletion, get [a new one](/code-editors).

> **One-line summary:** `currentUserName` says exactly "the current user" — far clearer than a generic `userName`.

### [Uppercase const?](#uppercase-const)

importance: 4

Examine the following code:

```
const birthday = '18.04.1982';

const age = someCode(birthday);
```

Here we have a constant `birthday` for the date, and also the `age` constant.

The `age` is calculated from `birthday` using `someCode()` — a function call we haven’t explained yet (we will soon!). The details don’t matter here; the point is that `age` is calculated somehow based on the `birthday`.

Would it be right to use upper case for `birthday`? For `age`? Or even for both?

```
const BIRTHDAY = '18.04.1982'; // make birthday uppercase?

const AGE = someCode(BIRTHDAY); // make age uppercase?
```

solution

We generally use upper case for constants that are “hard-coded”. In other words: the value is known prior to execution and written directly into the code.

In this code, `birthday` is exactly like that. So we could use the upper case for it.

In contrast, `age` is evaluated in run-time. Today we have one age, a year after we’ll have another one. It is constant in the sense that it does not change during code execution. But it’s a bit “less of a constant” than `birthday`: it is calculated, so keep the lower case for it.

> **One-line summary:** `BIRTHDAY` gets caps because it's a hard-coded value; `age` is computed at runtime, so keep it lowercase.