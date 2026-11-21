# Alternation (OR) |

> Source: [https://javascript.info/regexp-alternation](https://javascript.info/regexp-alternation)

<!-- fetched: 2026-09-14 -->

The term "alternation" in regular expressions is really just a fancy word for "OR".

Think of it like ordering drinks: "tea or coffee" — either one works. This section teaches you how to say "or" in regex.

In a regular expression it is denoted with a vertical line character `|`.

For instance, we need to find programming languages: HTML, PHP, Java or JavaScript.

The corresponding regexp: `html|php|java(script)?`.

A usage example:

```
let regexp = /html|php|css|java(script)?/gi;

let str = "First HTML appeared, then CSS, then JavaScript";

alert( str.match(regexp) ); // 'HTML', 'CSS', 'JavaScript'
```

We already saw a similar thing – square brackets. They allow to choose between multiple characters, for instance `gr[ae]y` matches `gray` or `grey`.

The difference is like choosing between "pick one of three dishes on the menu" (square brackets) and "pick any restaurant in town" (alternation). Square brackets allow only characters or character classes. Alternation allows any expressions. A regexp `A|B|C` means one of expressions `A`, `B` or `C`.

For instance:

- `gr(a|e)y` means exactly the same as `gr[ae]y`.
- `gra|ey` means `gra` or `ey`.

To apply alternation to a chosen part of the pattern, we can enclose it in parentheses:

- `I love HTML|CSS` matches `I love HTML` or `CSS`.
- `I love (HTML|CSS)` matches `I love HTML` or `I love CSS`.

Parentheses work like quotation marks in speech: without them, the `|` splits the whole sentence; with them, it only splits what's inside.

> **One-line summary:** `|` means "or" in regex, and parentheses limit how far that "or" reaches.

## [Example: regexp for time](#example-regexp-for-time)

This part walks through a real problem: writing a regex that accepts valid times like `hh:mm` and rejects nonsense like `25:99`. It shows both the power and the trap of alternation.

In previous articles there was a task to build a regexp for searching time in the form `hh:mm`, for instance `12:00`. But a simple `\d\d:\d\d` is too vague. It accepts `25:99` as the time (as 99 minutes match the pattern, but that time is invalid).

How can we make a better pattern?

We can use more careful matching. First, the hours:

- If the first digit is `0` or `1`, then the next digit can be any: `[01]\d`.
- Otherwise, if the first digit is `2`, then the next must be `[0-3]`.
- (no other first digit is allowed)

We can write both variants in a regexp using alternation: `[01]\d|2[0-3]`.

Next, minutes must be from `00` to `59`. In the regular expression language that can be written as `[0-5]\d`: the first digit `0-5`, and then any digit.

If we glue hours and minutes together, we get the pattern: `[01]\d|2[0-3]:[0-5]\d`.

We’re almost done, but there’s a problem. The alternation `|` now happens to be between `[01]\d` and `2[0-3]:[0-5]\d`.

That is: minutes are added to the second alternation variant, here’s a clear picture:

```
[01]\d  |  2[0-3]:[0-5]\d
```

That pattern looks for `[01]\d` or `2[0-3]:[0-5]\d`.

But that’s wrong, the alternation should only be used in the “hours” part of the regular expression, to allow `[01]\d` OR `2[0-3]`. Let’s correct that by enclosing “hours” into parentheses: `([01]\d|2[0-3]):[0-5]\d`.

It's the same mistake as saying "rice, or pho with friends" when you meant "rice with friends, or pho". The meaning changes completely — parentheses pin the meaning down.

The final solution:

```
let regexp = /([01]\d|2[0-3]):[0-5]\d/g;

alert("00:00 10:10 23:59 25:99 1:2".match(regexp)); // 00:00,10:10,23:59
```

> **One-line summary:** Wrap the hours part in parentheses — `([01]\d|2[0-3]):[0-5]\d` — so `|` only splits the hours, not the whole time.

---

---

## Tasks

## [Tasks](#tasks)

### [Find programming languages](#find-programming-languages)

This first task shows a classic alternation trap: the order of branches matters.

There are many programming languages, for instance Java, JavaScript, PHP, C, C++.

Create a regexp that finds them in the string `Java JavaScript PHP C++ C`:

```
let regexp = /your regexp/g;

alert("Java JavaScript PHP C++ C".match(regexp)); // Java JavaScript PHP C++ C
```

solution

The first idea can be to list the languages with `|` in-between.

But that doesn’t work right:

```
let regexp = /Java|JavaScript|PHP|C|C\+\+/g;

let str = "Java, JavaScript, PHP, C, C++";

alert( str.match(regexp) ); // Java,Java,PHP,C,C
```

The regular expression engine checks the branches one by one, like scanning a guest list top to bottom and stopping at the first matching name. That is: first it checks if we have `Java`, otherwise – looks for `JavaScript` and so on.

As a result, `JavaScript` can never be found, just because `Java` is checked first.

The same with `C` and `C++`.

There are two solutions for that problem:

1. Change the order to check the longer match first: `JavaScript|Java|C\+\+|C|PHP`.
2. Merge variants with the same start: `Java(Script)?|C(\+\+)?|PHP`.

In action:

```
let regexp = /Java(Script)?|C(\+\+)?|PHP/g;

let str = "Java, JavaScript, PHP, C, C++";

alert( str.match(regexp) ); // Java,JavaScript,PHP,C,C++
```

> **One-line summary:** Put the longer branch first (`JavaScript|Java`) or merge shared starts (`Java(Script)?`), because regex always takes the first branch that matches.

### [Find bbtag pairs](#find-bbtag-pairs)

A “bb-tag” looks like `[tag]...[/tag]`, where `tag` is one of: `b`, `url` or `quote`.

Everyday picture: a bb-tag is gift wrapping — `[b]` is the tape at the start, `[/b]` the tape at the end, and the gift is in between. We need to find the whole package: both tapes plus what's inside.

For instance:

```
[b]text[/b]
[url]http://google.com[/url]
```

BB-tags can be nested. But a tag can’t be nested into itself, for instance:

```
Normal:
[url] [b]http://google.com[/b] [/url]
[quote] [b]text[/b] [/quote]

Can't happen:
[b][b]text[/b][/b]
```

Tags can contain line breaks, that’s normal:

```
[quote]
  [b]text[/b]
[/quote]
```

Create a regexp to find all BB-tags with their contents.

For instance:

```
let regexp = /your regexp/flags;

let str = "..[url]http://google.com[/url]..";
alert( str.match(regexp) ); // [url]http://google.com[/url]
```

If tags are nested, then we need the outer tag (if we want we can continue the search in its content):

```
let regexp = /your regexp/flags;

let str = "..[url][b]http://google.com[/b][/url]..";
alert( str.match(regexp) ); // [url][b]http://google.com[/b][/url]
```

solution

Opening tag is `\[(b|url|quote)]`.

Then to find everything till the closing tag – let’s use the pattern `.*?` with flag `s` to match any character including the newline and then add a backreference to the closing tag.

The full pattern: `\[(b|url|quote)\].*?\[/\1]`.

The backreference `\1` works like a ticket with a name printed on it: whatever name the opening tag wrote (`b`, `url` or `quote`), the closing tag must carry the exact same name.

Where is alternation here? Inside `\[(b|url|quote)\]` — it picks one of the three tag names.

In action:

```
let regexp = /\[(b|url|quote)].*?\[\/\1]/gs;

let str = `
  [b]hello![/b]
  [quote]
    [url]http://google.com[/url]
  [/quote]
`;

alert( str.match(regexp) ); // [b]hello![/b],[quote][url]http://google.com[/url][/quote]
```

Please note that besides escaping `[`, we had to escape a slash for the closing tag `[\/\1]`, because normally the slash closes the pattern.

> **One-line summary:** Use `\[(b|url|quote)\].*?\[/\1]` with flag `s` — alternation picks the tag name, and the backreference `\1` makes sure the closing tag matches the opening one.

### [Find quoted strings](#find-quoted-strings)

Create a regexp to find strings in double quotes `"..."`.

The strings should support escaping, the same way as JavaScript strings do. For instance, quotes can be inserted as `\"` a newline as `\n`, and the backslash itself as `\\`.

```
let str = "Just like \"here\".";
```

Please note, in particular, that an escaped quote `\"` does not end a string.

So we should search from one quote to the other ignoring escaped quotes on the way.

Picture it like reading a quotation aloud: a quote mark is the start or finish line, but `\"` is just a quote "waving you through" — it's not a finish line.

That’s the essential part of the task, otherwise it would be trivial.

Examples of strings to match:

```
.. "test me" ..
.. "Say \"Hello\"!" ... (escaped quotes inside)
.. "\\" ..  (double backslash inside)
.. "\\ \"" ..  (double backslash and an escaped quote inside)
```

In JavaScript we need to double the backslashes to pass them right into the string, like this:

```
let str = ' .. "test me" .. "Say \\"Hello\\"!" .. "\\\\ \\"" .. ';

// the in-memory string
alert(str); //  .. "test me" .. "Say \"Hello\"!" .. "\\ \"" ..
```

solution

The solution: `/"(\\.|[^"\\])*"/g`.

Step by step:

- First we look for an opening quote `"`
- Then if we have a backslash `\\` (we have to double it in the pattern because it is a special character), then any character is fine after it (a dot).
- Otherwise we take any character except a quote (that would mean the end of the string) and a backslash (to prevent lonely backslashes, the backslash is only used with some other symbol after it): `[^"\\]`
- …And so on till the closing quote.

In action:

```
let regexp = /"(\\.|[^"\\])*"/g;
let str = ' .. "test me" .. "Say \\"Hello\\"!" .. "\\\\ \\"" .. ';

alert( str.match(regexp) ); // "test me","Say \"Hello\"!","\\ \""
```

> **One-line summary:** The pattern `/"(\\.|[^"\\])*"/g` reads: opening quote → repeat (backslash plus any character, or any character that is neither quote nor backslash) → closing quote.

### [Find the full tag](#find-the-full-tag)

Write a regexp to find the tag `<style...>`. It should match the full tag: it may have no attributes `<style>` or have several of them `<style type="..." id="...">`.

…But the regexp should not match `<styler>`!

For instance:

```
let regexp = /your regexp/g;

alert( '<style> <styler> <style test="...">'.match(regexp) ); // <style>, <style test="...">
```

solution

The pattern start is obvious: `<style`.

…But then we can’t simply write `<style.*?>`, because `<styler>` would match it — like searching for "Hanoi" and accidentally also getting "Hanoi 2".

We need either a space after `<style` and then optionally something else or the ending `>`.

In the regexp language: `<style(>|\s.*?>)`.

Here alternation picks between two options: a bare tag (just `>`) or a tag with attributes (a space, then anything up to `>`).

In action:

```
let regexp = /<style(>|\s.*?>)/g;

alert( '<style> <styler> <style test="...">'.match(regexp) ); // <style>, <style test="...">
```

> **One-line summary:** `<style(>|\s.*?>)` uses alternation to choose between "bare tag" and "tag with attributes", which is why it never matches `<styler>`.
