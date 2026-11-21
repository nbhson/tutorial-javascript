# Coding Style

> Source: [https://javascript.info/coding-style](https://javascript.info/coding-style)

<!-- fetched: 2026-09-14 -->

Our code must be as clean and easy to read as possible.

Think of writing a letter: same content, but messy handwriting puts readers off. Code is the same — keep it tidy so others (and you in three months) can understand it.

That is actually the art of programming – to take a complex task and code it in a way that is both correct and human-readable. A good code style greatly assists in that.

## [Syntax](#syntax)

This section is the rulebook for "writing pretty code" — small rules that make code easier to read and harder to break.

Here is a cheat sheet with some suggested rules (see below for more details):

![](/article/coding-style/code-style.svg)

Now let’s discuss the rules and reasons for them in detail.

There are no “you must” rules

Nothing is set in stone here. These are style preferences, not religious dogmas.

### [Curly Braces](#curly-braces)

This section answers: where should the `{` go, and when do we need braces at all.

In most JavaScript projects curly braces are written in “Egyptian” style with the opening brace on the same line as the corresponding keyword – not on a new line. There should also be a space before the opening bracket, like this:

```
if (condition) {
  // do this
  // ...and that
  // ...and that
}
```

A single-line construct, such as `if (condition) doSomething()`, is an important edge case. Should we use braces at all?

Here are the annotated variants so you can judge their readability for yourself:

1. 😠 Beginners sometimes do that. Bad! Curly braces are not needed:

   ```
   if (n < 0) {alert(`Power ${n} is not supported`);}
   ```
2. 😠 Split to a separate line without braces. Never do that, easy to make an error when adding new lines:

   ```
   if (n < 0)
     alert(`Power ${n} is not supported`);
   ```
3. 😏 One line without braces – acceptable, if it’s short:

   ```
   if (n < 0) alert(`Power ${n} is not supported`);
   ```
4. 😃 The best variant:

   ```
   if (n < 0) {
     alert(`Power ${n} is not supported`);
   }
   ```

For a very brief code, one line is allowed, e.g. `if (cond) return null`. But a code block (the last variant) is usually more readable.

> **One-line summary:** Always use "Egyptian style" braces (`{` on the same line), except when the statement is very short.

### [Line Length](#line-length)

This section covers breaking long lines — nobody likes scrolling sideways to read code.

No one likes to read a long horizontal line of code. It’s best practice to split them.

For example:

```
// backtick quotes ` allow to split the string into multiple lines
let str = `
  ECMA International's TC39 is a group of JavaScript developers,
  implementers, academics, and more, collaborating with the community
  to maintain and evolve the definition of JavaScript.
`;
```

And, for `if` statements:

```
if (
  id === 123 &&
  moonPhase === 'Waning Gibbous' &&
  zodiacSign === 'Libra'
) {
  letTheSorceryBegin();
}
```

The maximum line length should be agreed upon at the team-level. It’s usually 80 or 120 characters.

> **One-line summary:** Break long lines into short ones; teams usually agree on 80 or 120 characters as the limit.

### [Indents](#indents)

This section explains two kinds of indentation: horizontal (leading spaces) and vertical (blank lines). Good indents let your eyes see the structure instantly.

There are two types of indents:

- **Horizontal indents: 2 or 4 spaces.**

  A horizontal indentation is made using either 2 or 4 spaces or the horizontal tab symbol (key `Tab`). Which one to choose is an old holy war. Spaces are more common nowadays.

  One advantage of spaces over tabs is that spaces allow more flexible configurations of indents than the tab symbol.

  For instance, we can align the parameters with the opening bracket, like this:

  ```
  show(parameters,
       aligned, // 5 spaces padding at the left
       one,
       after,
       another
    ) {
    // ...
  }
  ```
- **Vertical indents: empty lines for splitting code into logical blocks.**

  Even a single function can often be divided into logical blocks. In the example below, the initialization of variables, the main loop and returning the result are split vertically:

  ```
  function pow(x, n) {
    let result = 1;
    //              <--
    for (let i = 0; i < n; i++) {
      result *= x;
    }
    //              <--
    return result;
  }
  ```

  Insert an extra newline where it helps to make the code more readable. There should not be more than nine lines of code without a vertical indentation.

  Imagine code as a page of a book: a page with no paragraphs (blank lines) tires your eyes immediately.

> **One-line summary:** Indent 2 (or 4) spaces horizontally for structure, and add blank lines vertically to split code into visible blocks.

### [Semicolons](#semicolons)

This section settles the classic debate: should you end every line with a semicolon `;`.

A semicolon should be present after each statement, even if it could possibly be skipped.

There are languages where a semicolon is truly optional and it is rarely used. In JavaScript, though, there are cases where a line break is not interpreted as a semicolon, leaving the code vulnerable to errors. See more about that in the chapter [Code structure](/structure#semicolon).

If you’re an experienced JavaScript programmer, you may choose a no-semicolon code style like [StandardJS](https://standardjs.com/). Otherwise, it’s best to use semicolons to avoid possible pitfalls. The majority of developers put semicolons.

> **One-line summary:** Beginners should always write semicolons — they're cheap insurance against JavaScript's automatic line-break guessing.

### [Nesting Levels](#nesting-levels)

This section shows how to avoid "nesting dolls" code — the deeper it goes, the harder it is to follow.

Try to avoid nesting code too many levels deep.

For example, in the loop, it’s sometimes a good idea to use the [`continue`](/while-for#continue) directive to avoid extra nesting.

For example, instead of adding a nested `if` conditional like this:

```
for (let i = 0; i < 10; i++) {
  if (cond) {
    ... // <- one more nesting level
  }
}
```

We can write:

```
for (let i = 0; i < 10; i++) {
  if (!cond) continue;
  ...  // <- no extra nesting level
}
```

A similar thing can be done with `if/else` and `return`.

For example, two constructs below are identical.

Option 1:

```
function pow(x, n) {
  if (n < 0) {
    alert("Negative 'n' not supported");
  } else {
    let result = 1;

    for (let i = 0; i < n; i++) {
      result *= x;
    }

    return result;
  }
}
```

Option 2:

```
function pow(x, n) {
  if (n < 0) {
    alert("Negative 'n' not supported");
    return;
  }

  let result = 1;

  for (let i = 0; i < n; i++) {
    result *= x;
  }

  return result;
}
```

The second one is more readable because the “special case” of `n < 0` is handled early on. Once the check is done we can move on to the “main” code flow without the need for additional nesting.

This trick is called "early return": deal with the odd case first and exit, so the main part of the code stays flat instead of being buried inside an `else`.

> **One-line summary:** Reduce nesting by handling special cases first with an early `return`/`continue`, keeping the main flow flat and readable.

## [Function Placement](#function-placement)

This section answers: where should helper functions live — before or after the code that uses them.

If you are writing several “helper” functions and the code that uses them, there are three ways to organize the functions.

1. Declare the functions *above* the code that uses them:

   ```
   // function declarations
   function createElement() {
     ...
   }

   function setHandler(elem) {
     ...
   }

   function walkAround() {
     ...
   }

   // the code which uses them
   let elem = createElement();
   setHandler(elem);
   walkAround();
   ```
2. Code first, then functions

   ```
   // the code which uses the functions
   let elem = createElement();
   setHandler(elem);
   walkAround();

   // --- helper functions ---
   function createElement() {
     ...
   }

   function setHandler(elem) {
     ...
   }

   function walkAround() {
     ...
   }
   ```
3. Mixed: a function is declared where it’s first used.

Most of time, the second variant is preferred.

That’s because when reading code, we first want to know *what it does*. If the code goes first, then it becomes clear from the start. Then, maybe we won’t need to read the functions at all, especially if their names are descriptive of what they actually do.

> **One-line summary:** Put the main code first and helper functions below — readers learn "what" before "how".

## [Style Guides](#style-guides)

This section introduces style guides — a shared rulebook for writing code, like the house rules everyone in a flat agrees on.

A style guide contains general rules about “how to write” code, e.g. which quotes to use, how many spaces to indent, the maximal line length, etc. A lot of minor things.

When all members of a team use the same style guide, the code looks uniform, regardless of which team member wrote it.

Of course, a team can always write their own style guide, but usually there’s no need to. There are many existing guides to choose from.

Some popular choices:

- [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html)
- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [Idiomatic.JS](https://github.com/rwaldron/idiomatic.js)
- [StandardJS](https://standardjs.com/)
- (plus many more)

If you’re a novice developer, start with the cheat sheet at the beginning of this chapter. Then you can browse other style guides to pick up more ideas and decide which one you like best.

> **One-line summary:** A shared style guide makes the whole team's code look like one person wrote it; pick an existing famous guide instead of inventing one.

## [Automated Linters](#automated-linters)

This section introduces linters — tools that automatically check code style and typos, like a spell-checker for code.

Linters are tools that can automatically check the style of your code and make improving suggestions.

The great thing about them is that style-checking can also find some bugs, like typos in variable or function names. Because of this feature, using a linter is recommended even if you don’t want to stick to one particular “code style”.

Here are some well-known linting tools:

- [JSLint](https://www.jslint.com/) – one of the first linters.
- [JSHint](https://jshint.com/) – more settings than JSLint.
- [ESLint](https://eslint.org/) – probably the newest one.

All of them can do the job. The author uses [ESLint](https://eslint.org/).

Most linters are integrated with many popular editors: just enable the plugin in the editor and configure the style.

For instance, for ESLint you should do the following:

1. Install [Node.js](https://nodejs.org/).
2. Install ESLint with the command `npm install -g eslint` (npm is a JavaScript package installer).
3. Create a config file named `.eslintrc` in the root of your JavaScript project (in the folder that contains all your files).
4. Install/enable the plugin for your editor that integrates with ESLint. The majority of editors have one.

Here’s an example of an `.eslintrc` file:

```
{
  "extends": "eslint:recommended",
  "env": {
    "browser": true,
    "node": true,
    "es6": true
  },
  "rules": {
    "no-console": 0,
    "indent": 2
  }
}
```

Here the directive `"extends"` denotes that the configuration is based on the “eslint:recommended” set of settings. After that, we specify our own.

It is also possible to download style rule sets from the web and extend them instead. See <https://eslint.org/docs/user-guide/getting-started> for more details about installation.

Also certain IDEs have built-in linting, which is convenient but not as customizable as ESLint.

> **One-line summary:** A linter automatically checks style and even typos in names; ESLint is the most popular choice.

## [Summary](#summary)

This section nails down the spirit of the chapter: every rule exists to serve the reader of the code.

All syntax rules described in this chapter (and in the style guides referenced) aim to increase the readability of your code. All of them are debatable.

When we think about writing “better” code, the questions we should ask ourselves are: “What makes the code more readable and easier to understand?” and “What can help us avoid errors?” These are the main things to keep in mind when choosing and debating code styles.

Reading popular style guides will allow you to keep up to date with the latest ideas about code style trends and best practices.

> **One-line summary:** Every style rule serves one goal: code that's easier to read and harder to break.

---

---

## Tasks

## [Tasks](#tasks)

### [Bad style](#bad-style)

importance: 4

Practice spotting style mistakes: find what's wrong with the code below, then clean it up.

What’s wrong with the code style below?

```
function pow(x,n)
{
  let result=1;
  for(let i=0;i<n;i++) {result*=x;}
  return result;
}

let x=prompt("x?",''), n=prompt("n?",'')
if (n<=0)
{
  alert(`Power ${n} is not supported, please enter an integer number greater than zero`);
}
else
{
  alert(pow(x,n))
}
```

Fix it.

solution

You could note the following:

```
function pow(x,n)  // <- no space between arguments
{  // <- curly brace on a separate line
  let result=1;   // <- no spaces before or after =
  for(let i=0;i<n;i++) {result*=x;}   // <- no spaces
  // the contents of { ... } should be on a new line
  return result;
}

let x=prompt("x?",''), n=prompt("n?",'') // <-- technically possible,
// but better make it 2 lines, also there's no spaces and missing ;
if (n<=0)  // <- no spaces inside (n <= 0), and should be extra line above it
{   // <- curly brace on a separate line
  // below - long lines can be split into multiple lines for improved readability
  alert(`Power ${n} is not supported, please enter an integer number greater than zero`);
}
else // <- could write it on a single line like "} else {"
{
  alert(pow(x,n))  // no spaces and missing ;
}
```

The fixed variant:

```
function pow(x, n) {
  let result = 1;

  for (let i = 0; i < n; i++) {
    result *= x;
  }

  return result;
}

let x = prompt("x?", "");
let n = prompt("n?", "");

if (n <= 0) {
  alert(`Power ${n} is not supported,
    please enter an integer number greater than zero`);
} else {
  alert( pow(x, n) );
}
```

> **One-line summary:** The main sins: missing spaces, `{` on its own line, and missing semicolons — the fixed version applies the chapter's rules.