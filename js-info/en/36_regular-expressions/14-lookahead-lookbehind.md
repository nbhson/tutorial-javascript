# Lookahead and lookbehind

> Source: [https://javascript.info/regexp-lookahead-lookbehind](https://javascript.info/regexp-lookahead-lookbehind)

<!-- fetched: 2026-09-14 -->

Sometimes we need to find only those matches for a pattern that are followed or preceded by another pattern. Think of a bouncer at a club door: a person (the main pattern) gets in only if they hold the right wristband (the condition), and the wristband itself never ends up on the guest list.

There’s a special syntax for that, called “lookahead” and “lookbehind”, together referred to as “lookaround”.

This section uses one running example: finding the price from a string like `1 turkey costs 30€`. That is: a number, followed by `€` sign.

## [Lookahead](#lookahead)

This part explains lookahead — a test that asks "what comes right after me?". You need it when `X` should match only if `Y` shows up right behind it.

The syntax is: `X(?=Y)`, it means “look for `X`, but match only if followed by `Y`”. There may be any pattern instead of `X` and `Y`.

For an integer number followed by `€`, the regexp will be `\d+(?=€)`:

```
let str = "1 turkey costs 30€";

alert( str.match(/\d+(?=€)/) ); // 30, the number 1 is ignored, as it's not followed by €
```

Please note: the lookahead is merely a test, the contents of the parentheses `(?=...)` is not included in the result `30`. Like a ticket check: the check happens, but the ticket isn't handed back to you.

When we look for `X(?=Y)`, the regular expression engine finds `X` and then checks if there’s `Y` immediately after it. If it’s not so, then the potential match is skipped, and the search continues.

More complex tests are possible, e.g. `X(?=Y)(?=Z)` means:

1. Find `X`.
2. Check if `Y` is immediately after `X` (skip if isn’t).
3. Check if `Z` is also immediately after `X` (skip if isn’t).
4. If both tests passed, then the `X` is a match, otherwise continue searching.

In other words, such pattern means that we’re looking for `X` followed by `Y` and `Z` at the same time.

That’s only possible if patterns `Y` and `Z` aren’t mutually exclusive.

For example, `\d+(?=\s)(?=.*30)` looks for `\d+` that is followed by a space `(?=\s)`, and there’s `30` somewhere after it `(?=.*30)`:

```
let str = "1 turkey costs 30€";

alert( str.match(/\d+(?=\s)(?=.*30)/) ); // 1
```

In our string that exactly matches the number `1`.

> **One-line summary:** Lookahead `X(?=Y)` is a test for "what's behind me" — `X` matches only when the condition holds, and the condition itself never enters the result.

## [Negative lookahead](#negative-lookahead)

Let’s say that we want a quantity instead, a price is not what we need from the same string. That’s a number `\d+`, NOT followed by `€`. Like checking IDs and only letting in people who do NOT wear the VIP badge.

This part solves that with a negative lookahead — the "opposite" of the test above.

The syntax is: `X(?!Y)`, it means “search `X`, but only if not followed by `Y`”.

```
let str = "2 turkeys cost 60€";

alert( str.match(/\d+\b(?!€)/g) ); // 2 (the price is not matched)
```

> **One-line summary:** Negative lookahead `X(?!Y)` picks the `X`s that are NOT followed by `Y` — exactly how we separate quantities from prices.

## [Lookbehind](#lookbehind)

This part covers lookbehind — the same idea as lookahead, but looking backwards. You need it when the condition sits *before* the main pattern, like a `$` sign standing in front of a number.

Lookbehind browser compatibility

Please Note: Lookbehind is not supported in non-V8 browsers, such as Safari, Internet Explorer.

Lookahead allows to add a condition for “what follows”.

Lookbehind is similar, but it looks behind. That is, it allows to match a pattern only if there’s something before it. Picture a queue: you may enter only if the person in *front* of you holds a ticket — you glance forward, not backward.

The syntax is:

- Positive lookbehind: `(?<=Y)X`, matches `X`, but only if there’s `Y` before it.
- Negative lookbehind: `(?<!Y)X`, matches `X`, but only if there’s no `Y` before it.

For example, let’s change the price to US dollars. The dollar sign is usually before the number, so to look for `$30` we’ll use `(?<=\$)\d+` – an amount preceded by `$`:

```
let str = "1 turkey costs $30";

// the dollar sign is escaped \$
alert( str.match(/(?<=\$)\d+/) ); // 30 (skipped the sole number)
```

And, if we need the quantity – a number, not preceded by `$`, then we can use a negative lookbehind `(?<!\$)\d+`:

```
let str = "2 turkeys cost $60";

alert( str.match(/(?<!\$)\b\d+/g) ); // 2 (the price is not matched)
```

> **One-line summary:** Lookbehind `(?<=Y)X` / `(?<!Y)X` applies the same test in the other direction — take a number only when the currency sign is (or isn't) right in front of it.

## [Capturing groups](#capturing-groups)

This part answers: how do we keep the condition itself in the result? You need it when the currency (`€` or `kr`) is data you also want to collect.

Generally, the contents inside lookaround parentheses does not become a part of the result.

E.g. in the pattern `\d+(?=€)`, the `€` sign doesn’t get captured as a part of the match. That’s natural: we look for a number `\d+`, while `(?=€)` is just a test that it should be followed by `€`.

But in some situations we might want to capture the lookaround expression as well, or a part of it. That’s possible. Just wrap that part into additional parentheses — like putting a "keep this" tag on the part you want to hold onto.

In the example below the currency sign `(€|kr)` is captured, along with the amount:

```
let str = "1 turkey costs 30€";
let regexp = /\d+(?=(€|kr))/; // extra parentheses around €|kr

alert( str.match(regexp) ); // 30, €
```

And here’s the same for lookbehind:

```
let str = "1 turkey costs $30";
let regexp = /(?<=(\$|£))\d+/;

alert( str.match(regexp) ); // 30, $
```

> **One-line summary:** By default lookaround is not captured, but wrapping it in extra parentheses makes it join the result next to the amount.

## [Summary](#summary)

This part wraps everything up and puts all four lookaround types into one quick-lookup table.

Lookahead and lookbehind (commonly referred to as “lookaround”) are useful when we’d like to match something depending on the context before/after it.

For simple regexps we can do the similar thing manually. That is: match everything, in any context, and then filter by context in the loop — like checking every ticket by hand instead of using a scanner.

Remember, `str.match` (without flag `g`) and `str.matchAll` (always) return matches as arrays with `index` property, so we know where exactly in the text it is, and can check the context.

But generally lookaround is more convenient.

Lookaround types:

| Pattern | type | matches |
| --- | --- | --- |
| `X(?=Y)` | Positive lookahead | `X` if followed by `Y` |
| `X(?!Y)` | Negative lookahead | `X` if not followed by `Y` |
| `(?<=Y)X` | Positive lookbehind | `X` if after `Y` |
| `(?<!Y)X` | Negative lookbehind | `X` if not after `Y` |

> **How to read it:** the Pattern column is the syntax, the type column says whether the test looks forward or backward, and the matches column states when `X` wins (the `!` means "negation").

> **One-line summary:** Lookaround matches based on the context before/after without swallowing that context into the result — handier than filtering manually in a loop.

---

---

## Tasks

## [Tasks](#tasks)

### [Find non-negative integers](#find-non-negative-integers)

This task drills negative lookbehind. Solve it and the "looking backward" test is yours.

There’s a string of integer numbers.

Create a regexp that looks for only non-negative ones (zero is allowed).

An example of use:

```
let regexp = /your regexp/g;

let str = "0 12 -5 123 -18";

alert( str.match(regexp) ); // 0, 12, 123
```

solution

The regexp for an integer number is `\d+`.

We can exclude negatives by prepending it with the negative lookbehind: `(?<!-)\d+`.

Although, if we try it now, we may notice one more “extra” result:

```
let regexp = /(?<!-)\d+/g;

let str = "0 12 -5 123 -18";

console.log( str.match(regexp) ); // 0, 12, 123, 8
```

As you can see, it matches `8`, from `-18`. To exclude it, we need to ensure that the regexp starts matching a number not from the middle of another (non-matching) number — a digit must not be "caught" standing in the middle of a neighbor.

We can do it by specifying another negative lookbehind: `(?<!-)(?<!\d)\d+`. Now `(?<!\d)` ensures that a match does not start after another digit, just what we need.

We can also join them into a single lookbehind here:

```
let regexp = /(?<![-\d])\d+/g;

let str = "0 12 -5 123 -18";

alert( str.match(regexp) ); // 0, 12, 123
```

> **One-line summary:** Combining two negative lookbehinds `(?<!-)(?<!\d)` (or the merged `(?<![-\d])`) rules out both the minus sign and matches starting mid-number.

### [Insert After Head](#insert-after-head)

This task applies lookbehind to real HTML: insert content right after a specific tag.

We have a string with an HTML Document.

Write a regular expression that inserts `<h1>Hello</h1>` immediately after `<body>` tag. The tag may have attributes.

For instance:

```
let regexp = /your regular expression/;

let str = `
<html>
  <body style="height: 200px">
  ...
  </body>
</html>
`;

str = str.replace(regexp, `<h1>Hello</h1>`);
```

After that the value of `str` should be:

```
<html>
  <body style="height: 200px"><h1>Hello</h1>
  ...
  </body>
</html>
```

solution

In order to insert after the `<body>` tag, we must first find it. We can use the regular expression pattern `<body.*?>` for that.

In this task, we don’t need to modify the `<body>` tag. We only need to add the text after it.

Here’s how we can do it:

```
let str = '...<body style="...">...';
str = str.replace(/<body.*?>/, '$&<h1>Hello</h1>');

alert(str); // ...<body style="..."><h1>Hello</h1>...
```

In the replacement string `$&` means the match itself, that is, the part of the source text that corresponds to `<body.*?>`. It gets replaced by itself plus `<h1>Hello</h1>`.

An alternative is to use lookbehind:

```
let str = '...<body style="...">...';
str = str.replace(/(?<=<body.*?>)/, `<h1>Hello</h1>`);

alert(str); // ...<body style="..."><h1>Hello</h1>...
```

As you can see, there’s only lookbehind part in this regexp.

It works like this:

- At every position in the text.
- Check if it’s preceded by `<body.*?>`.
- If it’s so, then we have the match.

The tag `<body.*?>` won’t be returned. The result of this regexp is literally an empty string, but it matches only at positions preceded by `<body.*?>`.

So it replaces the “empty line”, preceded by `<body.*?>`, with `<h1>Hello</h1>`. That’s the insertion after `<body>`.

P.S. Regexp flags, such as `s` and `i` can also be useful: `/<body.*?>/si`. The `s` flag makes the dot `.` match a newline character, and `i` flag makes `<body>` also match `<BODY>` case-insensitively.

> **One-line summary:** The empty lookbehind `(?<=<body.*?>)` lets us insert `<h1>Hello</h1>` right after the tag without touching the tag itself.
