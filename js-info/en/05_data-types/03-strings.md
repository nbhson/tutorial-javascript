# Strings

> Source: [https://javascript.info/string](https://javascript.info/string)

<!-- fetched: 2026-09-14 -->

In JavaScript, textual data lives in strings. There is no separate type for a single character.

Think of a string like a beaded necklace. Each bead is a character. There is no "single bead" type — even one character is still a tiny necklace (a string).

Under the hood, every string is stored as [UTF-16](https://en.wikipedia.org/wiki/UTF-16). It does not depend on the page encoding.

## [Quotes](#quotes)

Let’s recall the kinds of quotes.

This section answers: how many ways can I wrap text, and which one should I pick? You need this in every line of code that touches text.

Strings can be enclosed within either single quotes, double quotes or backticks:

```
let single = 'single-quoted';
let double = "double-quoted";

let backticks = `backticks`;
```

Single and double quotes are essentially the same. Backticks are the special one. They let you inject any expression into the string by wrapping it in `${…}` — like a window cut into a wall, where you can see and place live values inside fixed text:

```
function sum(a, b) {
  return a + b;
}

alert(`1 + 2 = ${sum(1, 2)}.`); // 1 + 2 = 3.
```

Backticks have one more perk: a string can span multiple lines. Just press Enter and keep typing — like writing on paper, line after line:

```
let guestList = `Guests:
 * John
 * Pete
 * Mary
`;

alert(guestList); // a list of guests, multiple lines
```

Looks natural, right? But single or double quotes do not work this way.

If we use them and try to write multiple lines, we get an error:

```
let guestList = "Guests: // Error: Unexpected token ILLEGAL
  * John";
```

Single and double quotes come from the early days of the language. Multiline text was not on the menu back then. Backticks arrived much later, so they are more flexible.

Backticks also allow a “template function” before the first backtick. The syntax is: `` func`string` ``. JavaScript calls `func` automatically. It receives the string plus the embedded expressions and can process them. This feature is called “tagged templates”. It is rare, but you can read about it in the MDN: [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals#Tagged_templates).

> **One-line summary:** Three quote styles exist; use backticks when you need multiline text or `${…}` placeholders, otherwise single or double quotes are fine.

## [Special characters](#special-characters)

You can still build multiline strings with single and double quotes. The trick is the “newline character”, written as `\n`. It is a hidden "press Enter" signal inside the text:

```
let guestList = "Guests:\n * John\n * Pete\n * Mary";

alert(guestList); // a multiline list of guests, same as above
```

As a simpler example, these two lines produce the exact same string. They are just written differently:

```
let str1 = "Hello\nWorld"; // two lines using a "newline symbol"

// two lines using a normal newline and backticks
let str2 = `Hello
World`;

alert(str1 == str2); // true
```

There are other, less common special characters:

| Character | Description |
| --- | --- |
| `\n` | New line |
| `\r` | In Windows text files a combination of two characters `\r\n` represents a new break, while on non-Windows OS it’s just `\n`. That’s for historical reasons, most Windows software also understands `\n`. |
| `\'`, `\"`, `` \` `` | Quotes |
| `\\` | Backslash |
| `\t` | Tab |
| `\b`, `\f`, `\v` | Backspace, Form Feed, Vertical Tab – mentioned for completeness, coming from old times, not used nowadays (you can forget them right now). |

> **How to read it:** The left column shows the escape you type inside a string; the right column tells what it turns into. The last row is museum stuff — old printers used it, you almost never will.

As you can see, all special characters start with a backslash `\`. It is also called an “escape character”. Picture it as a secret knock: the backslash tells JavaScript "the next character is not what it looks like — read it specially".

Because the backslash is itself special, showing a real backslash `\` inside a string means doubling it:

```
alert( `The backslash: \\` ); // The backslash: \
```

So-called “escaped” quotes `\'`, `\"`, `` \` `` insert a quote into a string wrapped in the same kind of quote.

For instance:

```
alert( 'I\'m the Walrus!' ); // I'm the Walrus!
```

As you can see, we must put a backslash before the inner quote `\'`. Otherwise JavaScript reads it as the end of the string.

Only the quotes that match the outer ones need escaping. As a cleaner solution, we can switch to double quotes or backticks instead:

```
alert( "I'm the Walrus!" ); // I'm the Walrus!
```

Besides these special characters, there’s also a special notation for Unicode codes `\u…`. It’s rarely used and is covered in the optional chapter about [Unicode](/unicode).

> **One-line summary:** `\n` is the "Enter key" inside a string, the backslash is the escape character that unlocks special symbols, and doubling `\\` prints a literal backslash.

## [String length](#string-length)

This section shows how to measure a string. You need it whenever you must check input length, like a password rule.

The `length` property holds the string length:

```
alert( `My\n`.length ); // 3
```

Note that `\n` counts as a single “special” character. So the length is indeed `3`.

`length` is a property

People coming from other languages often type `str.length()` instead of `str.length`. That does not work.

Please note: `str.length` is a plain number stored on the string, not a function. Think of it like the price tag glued to a product — you read it, you don't call it. No parentheses needed. Not `.length()`, but `.length`.

> **One-line summary:** `str.length` gives the character count — read it as a property, never call it like a function.

## [Accessing characters](#accessing-characters)

Here you'll learn how to grab a single character out of a string. It's like picking one bead off the necklace.

To get a character at position `pos`, use square brackets `[pos]` or call the method [str.at(pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/at). Counting starts at zero — like floors in many European buildings, where the "first" floor is ground level:

```
let str = `Hello`;

// the first character
alert( str[0] ); // H
alert( str.at(0) ); // H

// the last character
alert( str[str.length - 1] ); // o
alert( str.at(-1) );
```

The `.at(pos)` method has one benefit: it accepts negative positions. If `pos` is negative, counting starts from the end of the string.

So `.at(-1)` means the last character, `.at(-2)` is the one before it, and so on.

Square brackets always return `undefined` for negative indexes. For instance:

```
let str = `Hello`;

alert( str[-2] ); // undefined
alert( str.at(-2) ); // l
```

You can also walk through every character using `for..of`:

```
for (let char of "Hello") {
  alert(char); // H,e,l,l,o (char becomes "H", then "e", then "l" etc)
}
```

> **One-line summary:** Read characters with `str[0]` or `str.at(pos)`; prefer `.at(-1)` when you want to count from the end.

## [Strings are immutable](#strings-are-immutable)

Strings in JavaScript cannot be changed after creation. You cannot swap a character in place — like a printed book, you can't repaint one letter; you must print a new page.

Let’s try it to show that it doesn’t work:

```
let str = 'Hi';

str[0] = 'h'; // error
alert( str[0] ); // doesn't work
```

The usual workaround: build a whole new string, then assign it to `str` in place of the old one.

For instance:

```
let str = 'Hi';

str = 'h' + str[1]; // replace the string

alert( str ); // hi
```

In the following sections we’ll see more examples of this.

> **One-line summary:** Strings never change in place — every "edit" really means building a brand-new string.

## [Changing the case](#changing-the-case)

Need "JOHN" instead of "john"? This section covers the two methods that flip letter case.

Methods [toLowerCase()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase) and [toUpperCase()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase) change the case:

```
alert( 'Interface'.toUpperCase() ); // INTERFACE
alert( 'Interface'.toLowerCase() ); // interface
```

Or, if we want a single character lowercased:

```
alert( 'Interface'[0].toLowerCase() ); // 'i'
```

> **One-line summary:** `toUpperCase()` and `toLowerCase()` flip a string's letter case; they work on one character too.

## [Searching for a substring](#searching-for-a-substring)

Now for the real detective work: finding a piece of text inside a bigger text. You'll use this for search boxes, filters, and checks like "does this URL contain /admin?".

There are multiple ways to look for a substring within a string.

### [str.indexOf](#str-indexof)

The first method is [str.indexOf(substr, pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/indexOf).

It looks for `substr` in `str`, starting from position `pos`. It returns the position where the match was found, or `-1` if nothing is found. Think of it like GPS: it reports the exact address of the match, or "not found" (-1) if the address does not exist.

For instance:

```
let str = 'Widget with id';

alert( str.indexOf('Widget') ); // 0, because 'Widget' is found at the beginning
alert( str.indexOf('widget') ); // -1, not found, the search is case-sensitive

alert( str.indexOf("id") ); // 1, "id" is found at the position 1 (..idget with id)
```

The optional second parameter sets the position to start searching from.

For instance, the first occurrence of `"id"` is at position `1`. To look for the next occurrence, start the search from position `2`:

```
let str = 'Widget with id';

alert( str.indexOf('id', 2) ) // 12
```

If we want all occurrences, run `indexOf` in a loop. Each new call starts right after the previous match:

```
let str = 'As sly as a fox, as strong as an ox';

let target = 'as'; // let's look for it

let pos = 0;
while (true) {
  let foundPos = str.indexOf(target, pos);
  if (foundPos == -1) break;

  alert( `Found at ${foundPos}` );
  pos = foundPos + 1; // continue the search from the next position
}
```

The same algorithm can be layed out shorter:

```
let str = "As sly as a fox, as strong as an ox";
let target = "as";

let pos = -1;
while ((pos = str.indexOf(target, pos + 1)) != -1) {
  alert( pos );
}
```

`str.lastIndexOf(substr, position)`

There is also a similar method [str.lastIndexOf(substr, position)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/lastIndexOf) that searches from the end of the string back to its beginning.

It lists the occurrences in reverse order.

There is a slight inconvenience with `indexOf` in an `if` test. We can’t put it in the `if` like this:

```
let str = "Widget with id";

if (str.indexOf("Widget")) {
    alert("We found it"); // doesn't work!
}
```

The `alert` above never fires. Why? `str.indexOf("Widget")` returns `0` — the match sits at the very start. But `if` treats `0` as `false`.

So, we should actually check for `-1`, like this:

```
let str = "Widget with id";

if (str.indexOf("Widget") != -1) {
    alert("We found it"); // works now!
}
```

> **One-line summary:** `indexOf` gives the match position (or `-1` if absent) — always test against `-1`, never use it directly in `if`.

### [includes, startsWith, endsWith](#includes-startswith-endswith)

Need a simple yes/no answer instead of a position? These three methods are your yes/no buttons.

The more modern method [str.includes(substr, pos)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) returns `true/false` depending on whether `str` contains `substr` within.

It’s the right choice when you only need to test for a match, not its position:

```
alert( "Widget with id".includes("Widget") ); // true

alert( "Hello".includes("Bye") ); // false
```

The optional second argument of `str.includes` is the position to start searching from:

```
alert( "Widget".includes("id") ); // true
alert( "Widget".includes("id", 3) ); // false, from position 3 there is no "id"
```

The methods [str.startsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith) and [str.endsWith](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/endsWith) do exactly what their names say:

```
alert( "Widget".startsWith("Wid") ); // true, "Widget" starts with "Wid"
alert( "Widget".endsWith("get") ); // true, "Widget" ends with "get"
```

> **One-line summary:** Use `includes`, `startsWith`, `endsWith` when you want a plain true/false check without caring about positions.

> **One-line summary:** For finding text inside strings, use `indexOf` when you need the position and `includes` when you just need yes/no.

## [Getting a substring](#getting-a-substring)

This section is about cutting a piece out of a string — like slicing bread. Three tools exist; you'll learn which one to reach for.

There are 3 methods in JavaScript to get a substring: `substring`, `substr` and `slice`.

`str.slice(start [, end])`
:   Returns the part of the string from `start` to (but not including) `end`.

    For instance:

    ```
    let str = "stringify";
    alert( str.slice(0, 5) ); // 'strin', the substring from 0 to 5 (not including 5)
    alert( str.slice(0, 1) ); // 's', from 0 to 1, but not including 1, so only character at 0
    ```

    If the second argument is missing, `slice` goes till the end of the string:

    ```
    let str = "stringify";
    alert( str.slice(2) ); // 'ringify', from the 2nd position till the end
    ```

    Negative values for `start/end` are also possible. They count from the string end, like pages counted backwards from the back cover:

    ```
    let str = "stringify";

    // start at the 4th position from the right, end at the 1st from the right
    alert( str.slice(-4, -1) ); // 'gif'
    ```

`str.substring(start [, end])`
:   Returns the part of the string *between* `start` and `end` (not including `end`).

    This is almost the same as `slice`, but it allows `start` to be greater than `end`. In that case it simply swaps the two values instead of returning nothing.

    For instance:

    ```
    let str = "stringify";

    // these are same for substring
    alert( str.substring(2, 6) ); // "ring"
    alert( str.substring(6, 2) ); // "ring"

    // ...but not for slice:
    alert( str.slice(2, 6) ); // "ring" (the same)
    alert( str.slice(6, 2) ); // "" (an empty string)
    ```

    Negative arguments are (unlike slice) not supported. They are treated as `0`.

`str.substr(start [, length])`
:   Returns the part of the string from `start`, with the given `length`.

    Unlike the previous methods, this one takes a `length` instead of an ending position. You say "how many", not "until where":

    ```
    let str = "stringify";
    alert( str.substr(2, 4) ); // 'ring', from the 2nd position get 4 characters
    ```

    The first argument may be negative, to count from the end:

    ```
    let str = "stringify";
    alert( str.substr(-4, 2) ); // 'gi', from the 4th position get 2 characters
    ```

    This method lives in the [Annex B](https://tc39.es/ecma262/#sec-string.prototype.substr) of the language specification. That means only browser-hosted JavaScript engines must support it, and it is not recommended. In practice, it’s supported everywhere.

Let’s recap these methods to avoid any confusion:

| method | selects… | negatives |
| --- | --- | --- |
| `slice(start, end)` | from `start` to `end` (not including `end`) | allows negatives |
| `substring(start, end)` | between `start` and `end` (not including `end`) | negative values mean `0` |
| `substr(start, length)` | from `start` get `length` characters | allows negative `start` |

> **How to read it:** Each row is one method. "selects…" tells you what part it cuts out, and "negatives" tells you how it handles negative numbers — the biggest practical difference between them.

Which one to choose?

All of them can do the job. Formally, `substr` has a minor drawback: it is described not in the core JavaScript specification, but in Annex B. That annex covers browser-only features kept for historical reasons, so non-browser environments may not support it. In practice, it works everywhere.

Of the other two, `slice` is a little more flexible. It allows negative arguments and is shorter to write.

So, for practical use it’s enough to remember only `slice`.

> **One-line summary:** Three cutting tools exist, but `slice` is the one to remember — it accepts negatives and does what you expect.

## [Comparing strings](#comparing-strings)

Why does `'a' > 'Z'` return true? This section explains how JavaScript orders letters, and why that order sometimes looks wrong.

As we know from the chapter [Comparisons](/comparison), strings are compared character-by-character in alphabetical order.

Although, there are some oddities.

1. A lowercase letter is always greater than the uppercase:

   ```
   alert( 'a' > 'Z' ); // true
   ```
2. Letters with diacritical marks are “out of order”:

   ```
   alert( 'Österreich' > 'Zealand' ); // true
   ```

   This may lead to strange results when we sort country names. People usually expect `Zealand` to come after `Österreich` in the list.

To understand what happens, remember: strings in JavaScript are encoded using [UTF-16](https://en.wikipedia.org/wiki/UTF-16). Each character has a corresponding numeric code.

There are special methods to get the character for a code, and back:

`str.codePointAt(pos)`
:   Returns a decimal number representing the code for the character at position `pos`. Like asking "what number is this letter wearing?" — every letter secretly carries one:

    ```
    // different case letters have different codes
    alert( "Z".codePointAt(0) ); // 90
    alert( "z".codePointAt(0) ); // 122
    alert( "z".codePointAt(0).toString(16) ); // 7a (if we need a hexadecimal value)
    ```

`String.fromCodePoint(code)`
:   Creates a character by its numeric `code`. The reverse move: give it a number, get the letter back:

    ```
    alert( String.fromCodePoint(90) ); // Z
    alert( String.fromCodePoint(0x5a) ); // Z (we can also use a hex value as an argument)
    ```

Now let’s see the characters with codes `65..220` (the latin alphabet and a little bit extra) by making a string of them:

```
let str = '';

for (let i = 65; i <= 220; i++) {
  str += String.fromCodePoint(i);
}
alert( str );
// Output:
// ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~
// ¡¢£¤¥¦§¨©ª«¬­®¯°±²³´µ¶·¸¹º»¼½¾¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÐÑÒÓÔÕÖ×ØÙÚÛÜ
```

See? Capital characters go first, then a few special ones, then lowercase characters, with `Ö` near the end of the output.

Now it becomes obvious why `a > Z`.

Characters are compared by their numeric code. The greater code means the greater character. The code for `a` (97) is greater than the code for `Z` (90).

- All lowercase letters come after uppercase letters because their codes are greater.
- Some letters like `Ö` stand apart from the main alphabet. Here, its code is greater than anything from `a` to `z`.

> **One-line summary:** JavaScript compares strings by hidden UTF-16 codes, so `'a' > 'Z'` and `Ö` sorts oddly.

### [Correct comparisons](#correct-comparisons)

Human alphabetical order is trickier than number order, because every language sorts letters its own way. This section shows the right tool for the job.

The “right” algorithm for string comparisons is more complex than it may seem. Alphabets differ from language to language.

So, the browser needs to know the language to compare correctly.

Luckily, modern browsers support the internationalization standard [ECMA-402](https://www.ecma-international.org/publications-and-standards/standards/ecma-402/).

It provides a special method that compares strings in different languages, following their rules.

The call [str.localeCompare(str2)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare) returns an integer indicating whether `str` is less, equal or greater than `str2` according to the language rules:

- Returns a negative number if `str` is less than `str2`.
- Returns a positive number if `str` is greater than `str2`.
- Returns `0` if they are equivalent.

For instance:

```
alert( 'Österreich'.localeCompare('Zealand') ); // -1
```

This method actually has two additional arguments specified in [the documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare). They let you pick the language (by default taken from the environment; letter order depends on the language) and set extra rules like case sensitivity, or whether `"a"` and `"á"` count as the same.

> **One-line summary:** Plain `<`/`>` compares hidden character codes, which looks wrong for accented letters — use `localeCompare` for human-correct sorting.

## [Summary](#summary)

Quick recap of the whole chapter — everything about strings on one screen, so you can skim it before coding.

- There are 3 types of quotes. Backticks allow a string to span multiple lines and embed expressions `${…}`.
- We can use special characters, such as a line break `\n`.
- To get a character, use: `[]` or `at` method.
- To get a substring, use: `slice` or `substring`.
- To lowercase/uppercase a string, use: `toLowerCase/toUpperCase`.
- To look for a substring, use: `indexOf`, or `includes/startsWith/endsWith` for simple checks.
- To compare strings according to the language, use: `localeCompare`, otherwise they are compared by character codes.

There are several other helpful methods in strings:

- `str.trim()` – removes (“trims”) spaces from the beginning and end of the string.
- `str.repeat(n)` – repeats the string `n` times.
- …and more to be found in the [manual](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String).

Strings also have methods for search/replace with regular expressions. But that’s a big topic, so it has a separate tutorial section: [Regular expressions](/regular-expressions).

Also, for now it’s important to know that strings are based on Unicode encoding. That brings the comparison issues we saw above. There’s more about Unicode in the chapter [Unicode, String internals](/unicode).

> **One-line summary:** Strings give you quotes, escapes, character access, slicing, searching, and case changes — and `localeCompare` when human order matters.

---

---

## Tasks

> **One-line summary:** Time to practice — four small string exercises follow, each with a sandbox link and a solution.

## [Tasks](#tasks)

Here are the four exercises. Try each one in the sandbox before peeking at the solution.

> **One-line summary:** Four hands-on string tasks: uppercase a first character, detect spam, truncate text, and pull a number out of `"$120"`.

### [Uppercase the first character](#uppercase-the-first-character)

importance: 5

Write a function `ucFirst(str)` that returns the string `str` with the uppercased first character, for instance:

```
ucFirst("john") == "John";
```

[Open a sandbox with tests.](https://plnkr.co/edit/O8isa6qN6mtA8Ah1?p=preview)

solution

Remember: strings are immutable. We can’t “replace” the first character directly.

But we can build a new string from the old one, with the uppercased first character:

```
let newStr = str[0].toUpperCase() + str.slice(1);
```

There’s a small trap, though. If `str` is empty, `str[0]` is `undefined`. And `undefined` has no `toUpperCase()` method — so we’d get an error.

The easiest fix: test for the empty string first, like this:

```
function ucFirst(str) {
  if (!str) return str;

  return str[0].toUpperCase() + str.slice(1);
}

alert( ucFirst("john") ); // John
```

> **One-line summary:** Uppercase the first character with `str[0].toUpperCase() + str.slice(1)`, guarding the empty-string case.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/FxVLnrCBpNYl7pzy?p=preview)

### [Check for spam](#check-for-spam)

importance: 5

Write a function `checkSpam(str)` that returns `true` if `str` contains ‘viagra’ or ‘XXX’, otherwise `false`.

The function must be case-insensitive:

```
checkSpam('buy ViAgRA now') == true
checkSpam('free xxxxx') == true
checkSpam("innocent rabbit") == false
```

[Open a sandbox with tests.](https://plnkr.co/edit/AVyO0colH2sbXF9o?p=preview)

solution

The search must ignore letter case. So bring the whole string to lower case first, then search:

```
function checkSpam(str) {
  let lowerStr = str.toLowerCase();

  return lowerStr.includes('viagra') || lowerStr.includes('xxx');
}

alert( checkSpam('buy ViAgRA now') );
alert( checkSpam('free xxxxx') );
alert( checkSpam("innocent rabbit") );
```

> **One-line summary:** Lowercase the input first, then check it with `includes('viagra') || includes('xxx')`.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/WnJrxb6EyqVP8v3e?p=preview)

### [Truncate the text](#truncate-the-text)

importance: 5

Create a function `truncate(str, maxlength)` that checks the length of the `str` and, if it exceeds `maxlength` – replaces the end of `str` with the ellipsis character `"…"`, to make its length equal to `maxlength`.

The result of the function should be the truncated (if needed) string.

For instance:

```
truncate("What I'd like to tell on this topic is:", 20) == "What I'd like to te…"

truncate("Hi everyone!", 20) == "Hi everyone!"
```

[Open a sandbox with tests.](https://plnkr.co/edit/44bL5nMqGyAqKb5u?p=preview)

solution

The result must be exactly `maxlength` long. So we cut the text one character shorter, leaving room for the ellipsis.

Note that `"…"` is a single Unicode character, not three dots.

```
function truncate(str, maxlength) {
  return (str.length > maxlength) ?
    str.slice(0, maxlength - 1) + '…' : str;
}
```

> **One-line summary:** If the text is too long, slice it to `maxlength - 1` characters and glue `"…"` on the end.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/gGuuxcl1laKFOyTI?p=preview)

### [Extract the money](#extract-the-money)

importance: 4

We have a cost in the form `"$120"`. The dollar sign comes first, then the number.

Create a function `extractCurrencyValue(str)` that would extract the numeric value from such string and return it.

The example:

```
alert( extractCurrencyValue('$120') === 120 ); // true
```

[Open a sandbox with tests.](https://plnkr.co/edit/LCTiYS8qoKZaiQbF?p=preview)

solution

```
function extractCurrencyValue(str) {
  return +str.slice(1);
}
```

> **One-line summary:** Drop the currency sign with `slice(1)`, then convert the rest to a number with unary `+`.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/AtmDbb9HlGcErvbk?p=preview)