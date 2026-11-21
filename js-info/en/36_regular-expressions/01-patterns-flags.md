# Patterns and flags

> Source: [https://javascript.info/regexp-introduction](https://javascript.info/regexp-introduction)

<!-- fetched: 2026-09-14 -->

Regular expressions are patterns that provide a powerful way to search and replace in text.

Think of a regexp as a smart search filter for text: you describe the *shape* of what you want ("three digits, then a dash…") and the engine finds every fragment that fits the mold.

In JavaScript, they are available via the [RegExp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp) object, as well as being integrated in methods of strings.

## [Regular Expressions](#regular-expressions)

This section covers the two syntaxes for creating a regexp — read it to learn when slashes `/.../` suffice and when `new RegExp` is the better tool.

A regular expression (also “regexp”, or just “reg”) consists of a *pattern* and optional *flags*.

There are two syntaxes that can be used to create a regular expression object.

The “long” syntax:

```
regexp = new RegExp("pattern", "flags");
```

And the “short” one, using slashes `"/"`:

```
regexp = /pattern/; // no flags
regexp = /pattern/gmi; // with flags g,m and i (to be covered soon)
```

Slashes `/.../` tell JavaScript that we are creating a regular expression. They play the same role as quotes for strings.

In both cases `regexp` becomes an instance of the built-in `RegExp` class.

The main difference between these two syntaxes is that pattern using slashes `/.../` does not allow for expressions to be inserted (like string template literals with `${...}`). They are fully static.

Slashes are used when we know the regular expression at the code writing time – and that’s the most common situation. While `new RegExp` is more often used when we need to create a regexp “on the fly” from a dynamically generated string. For instance:

```
let tag = prompt("What tag do you want to find?", "h2");

let regexp = new RegExp(`<${tag}>`); // same as /<h2>/ if answered "h2" in the prompt above
```

> **One-line summary:** A regexp = pattern + flags; use `/pattern/` for static patterns and `new RegExp(...)` when the pattern is built at runtime — slashes can't embed variables.

## [Flags](#flags)

This section covers the six letters that tune the search — read it to learn what each one switches on, then reach for them as needed.

Regular expressions may have flags that affect the search.

There are only 6 of them in JavaScript:

`i`
:   With this flag the search is case-insensitive: no difference between `A` and `a` (see the example below).

`g`
:   With this flag the search looks for all matches, without it – only the first match is returned.

`m`
:   Multiline mode (covered in the chapter [Multiline mode of anchors ^ $, flag "m"](/regexp-multiline-mode)).

`s`
:   Enables “dotall” mode, that allows a dot `.` to match newline character `\n` (covered in the chapter [Character classes](/regexp-character-classes)).

`u`
:   Enables full Unicode support. The flag enables correct processing of surrogate pairs. More about that in the chapter [Unicode: flag "u" and class \p{...}](/regexp-unicode).

`y`
:   “Sticky” mode: searching at the exact position in the text (covered in the chapter [Sticky flag "y", searching at position](/regexp-sticky))

Colors

From here on the color scheme is:

- regexp – `red`
- string (where we search) – `blue`
- result – `green`

## [Searching: str.match](#searching-str-match)

This section covers `str.match` — read it to learn its three personalities (all matches / first match with details / `null`), including the trap in mode 3.

As mentioned previously, regular expressions are integrated with string methods.

The method `str.match(regexp)` finds all matches of `regexp` in the string `str`.

It has 3 working modes:

1. If the regular expression has flag `g`, it returns an array of all matches:

   ```
   let str = "We will, we will rock you";

   alert( str.match(/we/gi) ); // We,we (an array of 2 substrings that match)
   ```

   Please note that both `We` and `we` are found, because flag `i` makes the regular expression case-insensitive.
2. If there’s no such flag it returns only the first match in the form of an array, with the full match at index `0` and some additional details in properties:

   ```
   let str = "We will, we will rock you";

   let result = str.match(/we/i); // without flag g

   alert( result[0] );     // We (1st match)
   alert( result.length ); // 1

   // Details:
   alert( result.index );  // 0 (position of the match)
   alert( result.input );  // We will, we will rock you (source string)
   ```

   The array may have other indexes, besides `0` if a part of the regular expression is enclosed in parentheses. We’ll cover that in the chapter [Capturing groups](/regexp-groups).
3. And, finally, if there are no matches, `null` is returned (doesn’t matter if there’s flag `g` or not).

   This a very important nuance. If there are no matches, we don’t receive an empty array, but instead receive `null`. Forgetting about that may lead to errors, e.g.:

   ```
   let matches = "JavaScript".match(/HTML/); // = null

   if (!matches.length) { // Error: Cannot read property 'length' of null
     alert("Error in the line above");
   }
   ```

   If we’d like the result to always be an array, we can write it this way:

   ```
   let matches = "JavaScript".match(/HTML/) || [];

   if (!matches.length) {
     alert("No matches"); // now it works
   }
   ```

   > **One-line summary:** The `null`-instead-of-empty-array gotcha is the classic `str.match` pitfall — `|| []` is the safety belt.

## [Replacing: str.replace](#replacing-str-replace)

This section covers `str.replace` — read it to learn how flag `g` controls "first vs all", and the special `$` patterns for building the replacement.

The method `str.replace(regexp, replacement)` replaces matches found using `regexp` in string `str` with `replacement` (all matches if there’s flag `g`, otherwise, only the first one).

For instance:

```
// no flag g
alert( "We will, we will".replace(/we/i, "I") ); // I will, we will

// with flag g
alert( "We will, we will".replace(/we/ig, "I") ); // I will, I will
```

The second argument is the `replacement` string. We can use special character combinations in it to insert fragments of the match:

| Symbols | Action in the replacement string |
| --- | --- |
| `$&` | inserts the whole match |
| `` $` `` | inserts a part of the string before the match |
| `$'` | inserts a part of the string after the match |
| `$n` | if `n` is a 1-2 digit number, then it inserts the contents of n-th parentheses, more about it in the chapter [Capturing groups](/regexp-groups) |
| `$<name>` | inserts the contents of the parentheses with the given `name`, more about it in the chapter [Capturing groups](/regexp-groups) |
| `$$` | inserts character `$` |

> **How to read this table:** each row is one `$`-code you can drop into the replacement string; start with `$&` (the whole match) — the rest mainly matter once you know capturing groups.

An example with `$&`:

```
alert( "I love HTML".replace(/HTML/, "$& and JavaScript") ); // I love HTML and JavaScript
```

## [Testing: regexp.test](#testing-regexp-test)

The method `regexp.test(str)` looks for at least one match, if found, returns `true`, otherwise `false`.

Think of `test` as the quick yes/no question: "is there *any* match?" — the cheapest check when you don't need the match itself.

```
let str = "I love JavaScript";
let regexp = /LOVE/i;

alert( regexp.test(str) ); // true
```

Later in this chapter we’ll study more regular expressions, walk through more examples, and also meet other methods.

Full information about the methods is given in the article [Methods of RegExp and String](/regexp-methods).

## [Summary](#summary)

- A regular expression consists of a pattern and optional flags: `g`, `i`, `m`, `u`, `s`, `y`.
- Without flags and special symbols (that we’ll study later), the search by a regexp is the same as a substring search.
- The method `str.match(regexp)` looks for matches: all of them if there’s `g` flag, otherwise, only the first one.
- The method `str.replace(regexp, replacement)` replaces matches found using `regexp` with `replacement`: all of them if there’s `g` flag, otherwise only the first one.
- The method `regexp.test(str)` returns `true` if there’s at least one match, otherwise, it returns `false`.

> **One-line summary:** Pattern + flags describe the mold, then three methods use it: `match` finds, `replace` swaps, `test` just answers yes/no.