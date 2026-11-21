# Greedy and lazy quantifiers

> Source: [https://javascript.info/regexp-greedy-and-lazy](https://javascript.info/regexp-greedy-and-lazy)

<!-- fetched: 2026-09-14 -->

Quantifiers are very simple from the first sight, but in fact they can be tricky.

A quantifier is like a photocopier's "copy button". It tells the regex: repeat this character how many times? Once, many times, or as many as possible?

We should understand how the search works very well if we plan to look for something more complex than `/\d+/`.

Let’s take the following task as an example.

We have a text and need to replace all quotes `"..."` with guillemet marks: `«...»`. They are preferred for typography in many countries.

For instance: `"Hello, world"` should become `«Hello, world»`. There exist other quotes, such as `„Witaj, świecie!”` (Polish) or `「你好，世界」` (Chinese), but for our task let’s choose `«...»`.

The first thing to do is to locate quoted strings, and then we can replace them.

A regular expression like `/".+"/g` (a quote, then something, then the other quote) may seem like a good fit, but it isn’t!

One key detail: the dot `.` in a regex is an "all-access pass". It lets in any character except a newline.

Let’s try it:

```
let regexp = /".+"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch" and her "broom"
```

…We can see that it works not as intended!

Instead of finding two matches `"witch"` and `"broom"`, it finds one: `"witch" and her "broom"`.

That can be described as “greediness is the cause of all evil”.

## [Greedy search](#greedy-search)

This section explains why a regex "grabs" more than you asked for. Once you see it, you can fix such bugs yourself.

To find a match, the regular expression engine uses the following algorithm:

- For every position in the string
  - Try to match the pattern at that position.
  - If there’s no match, go to the next position.

These common words do not make it obvious why the regexp fails, so let’s elaborate how the search works for the pattern `".+"`.

First, two keywords. **Greedy** means "grab as much as possible", like piling your buffet plate full. **Backtracking** means "walk back": you took too much, so you return items one by one.

1. The first pattern character is a quote `"`.

   The regular expression engine tries to find it at the zero position of the source string `a "witch" and her "broom" is one`, but there’s `a` there, so there’s immediately no match.

   Then it advances: goes to the next positions in the source string and tries to find the first character of the pattern there, fails again, and finally finds the quote at the 3rd position:

   ![](/article/regexp-greedy-and-lazy/witch_greedy1.svg)
2. The quote is detected, and then the engine tries to find a match for the rest of the pattern. It tries to see if the rest of the subject string conforms to `.+"`.

   In our case the next pattern character is `.` (a dot). It denotes “any character except a newline”, so the next string letter `'w'` fits:

   ![](/article/regexp-greedy-and-lazy/witch_greedy2.svg)
3. Then the dot repeats because of the quantifier `.+`. The regular expression engine adds to the match one character after another.

   …Until when? All characters match the dot, so it only stops when it reaches the end of the string:

   ![](/article/regexp-greedy-and-lazy/witch_greedy3.svg)
4. Now the engine finished repeating `.+` and tries to find the next character of the pattern. It’s the quote `"`. But there’s a problem: the string has finished, there are no more characters!

   The regular expression engine understands that it took too many `.+` and starts to *backtrack*.

   In other words, it shortens the match for the quantifier by one character:

   ![](/article/regexp-greedy-and-lazy/witch_greedy4.svg)

   Now it assumes that `.+` ends one character before the string end and tries to match the rest of the pattern from that position.

   If there were a quote there, then the search would end, but the last character is `'e'`, so there’s no match.
5. …So the engine decreases the number of repetitions of `.+` by one more character:

   ![](/article/regexp-greedy-and-lazy/witch_greedy5.svg)

   The quote `'"'` does not match `'n'`.
6. The engine keep backtracking: it decreases the count of repetition for `'.'` until the rest of the pattern (in our case `'"'`) matches:

   ![](/article/regexp-greedy-and-lazy/witch_greedy6.svg)
7. The match is complete.
8. So the first match is `"witch" and her "broom"`. If the regular expression has flag `g`, then the search will continue from where the first match ends. There are no more quotes in the rest of the string `is one`, so no more results.

That’s probably not what we expected, but that’s how it works.

It’s like asking a vendor for 1 kg of oranges and watching them bag the whole stall. Then they remove oranges one by one until exactly 1 kg remains.

**In the greedy mode (by default) a quantified character is repeated as many times as possible.**

The regexp engine adds to the match as many characters as it can for `.+`, and then shortens that one by one, if the rest of the pattern doesn’t match.

For our task we want another thing. That’s where a lazy mode can help.

> **One-line summary:** Greedy is the default — the regex takes the longest possible match, then backtracks step by step to fit the rest of the pattern.

## [Lazy mode](#lazy-mode)

This section shows how to "rein in" a greedy regex. One extra `?` is all it takes.

The lazy mode of quantifiers is an opposite to the greedy mode. It means: “repeat minimal number of times”.

If greedy is the buffet guest piling the plate, lazy is the market shopper: buy only what you need today.

We can enable it by putting a question mark `'?'` after the quantifier, so that it becomes `*?` or `+?` or even `??` for `'?'`.

To make things clear: usually a question mark `?` is a quantifier by itself (zero or one), but if added *after another quantifier (or even itself)* it gets another meaning – it switches the matching mode from greedy to lazy.

The regexp `/".+?"/g` works as intended: it finds `"witch"` and `"broom"`:

```
let regexp = /".+?"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch", "broom"
```

To clearly understand the change, let’s trace the search step by step.

1. The first step is the same: it finds the pattern start `'"'` at the 3rd position:

   ![](/article/regexp-greedy-and-lazy/witch_greedy1.svg)
2. The next step is also similar: the engine finds a match for the dot `'.'`:

   ![](/article/regexp-greedy-and-lazy/witch_greedy2.svg)
3. And now the search goes differently. Because we have a lazy mode for `+?`, the engine doesn’t try to match a dot one more time, but stops and tries to match the rest of the pattern `'"'` right now:

   ![](/article/regexp-greedy-and-lazy/witch_lazy3.svg)

   If there were a quote there, then the search would end, but there’s `'i'`, so there’s no match.
4. Then the regular expression engine increases the number of repetitions for the dot and tries one more time:

   ![](/article/regexp-greedy-and-lazy/witch_lazy4.svg)

   Failure again. Then the number of repetitions is increased again and again…
5. …Till the match for the rest of the pattern is found:

   ![](/article/regexp-greedy-and-lazy/witch_lazy5.svg)
6. The next search starts from the end of the current match and yield one more result:

   ![](/article/regexp-greedy-and-lazy/witch_lazy6.svg)

In this example we saw how the lazy mode works for `+?`. Quantifiers `*?` and `??` work the similar way – the regexp engine increases the number of repetitions only if the rest of the pattern can’t match on the given position.

**Laziness is only enabled for the quantifier with `?`.**

Other quantifiers remain greedy.

For instance:

```
alert( "123 456".match(/\d+ \d+?/) ); // 123 4
```

1. The pattern `\d+` tries to match as many digits as it can (greedy mode), so it finds `123` and stops, because the next character is a space `' '`.
2. Then there’s a space in the pattern, it matches.
3. Then there’s `\d+?`. The quantifier is in lazy mode, so it finds one digit `4` and tries to check if the rest of the pattern matches from there.

   …But there’s nothing in the pattern after `\d+?`.

   The lazy mode doesn’t repeat anything without a need. The pattern finished, so we’re done. We have a match `123 4`.

> **One-line summary:** Add `?` after a quantifier (`+?`, `*?`, `??`) to switch to lazy — repeat as little as possible, then try the rest of the pattern immediately.

Optimizations

Modern regular expression engines can optimize internal algorithms to work faster. So they may work a bit differently from the described algorithm.

But to understand how regular expressions work and to build regular expressions, we don’t need to know about that. They are only used internally to optimize things.

Complex regular expressions are hard to optimize, so the search may work exactly as described as well.

> **One-line summary:** Real engines may optimize for speed, but the greedy/lazy model above is still the right way to reason when writing regexps.

## [Alternative approach](#alternative-approach)

This section shows another trick that often beats lazy mode: an "exclusion character class".

With regexps, there’s often more than one way to do the same thing.

In our case we can find quoted strings without lazy mode using the regexp `"[^"]+"`:

The syntax `[^"]` works like a bouncer at a club door: "anyone except a quote gets in". The moment a quote shows up, it's turned away — and the repetition stops.

```
let regexp = /"[^"]+"/g;

let str = 'a "witch" and her "broom" is one';

alert( str.match(regexp) ); // "witch", "broom"
```

The regexp `"[^"]+"` gives correct results, because it looks for a quote `'"'` followed by one or more non-quotes `[^"]`, and then the closing quote.

When the regexp engine looks for `[^"]+` it stops the repetitions when it meets the closing quote, and we’re done.

Please note, that this logic does not replace lazy quantifiers!

It is just different. There are times when we need one or another.

**Let’s see an example where lazy quantifiers fail and this variant works right.**

For instance, we want to find links of the form `<a href="..." class="doc">`, with any `href`.

Which regular expression to use?

The first idea might be: `/<a href=".*" class="doc">/g`.

Let’s check it:

```
let str = '...<a href="link" class="doc">...';
let regexp = /<a href=".*" class="doc">/g;

// Works!
alert( str.match(regexp) ); // <a href="link" class="doc">
```

It worked. But let’s see what happens if there are many links in the text?

```
let str = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href=".*" class="doc">/g;

// Whoops! Two links in one match!
alert( str.match(regexp) ); // <a href="link1" class="doc">... <a href="link2" class="doc">
```

Now the result is wrong for the same reason as our “witches” example. The quantifier `.*` took too many characters.

The match looks like this:

```
<a href="....................................." class="doc">
<a href="link1" class="doc">... <a href="link2" class="doc">
```

Let’s modify the pattern by making the quantifier `.*?` lazy:

```
let str = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href=".*?" class="doc">/g;

// Works!
alert( str.match(regexp) ); // <a href="link1" class="doc">, <a href="link2" class="doc">
```

Now it seems to work, there are two matches:

```
<a href="....." class="doc">    <a href="....." class="doc">
<a href="link1" class="doc">... <a href="link2" class="doc">
```

…But let’s test it on one more text input:

```
let str = '...<a href="link1" class="wrong">... <p style="" class="doc">...';
let regexp = /<a href=".*?" class="doc">/g;

// Wrong match!
alert( str.match(regexp) ); // <a href="link1" class="wrong">... <p style="" class="doc">
```

Now it fails. The match includes not just a link, but also a lot of text after it, including `<p...>`.

Why?

That’s what’s going on:

1. First the regexp finds a link start `<a href="`.
2. Then it looks for `.*?`: takes one character (lazily!), check if there’s a match for `" class="doc">` (none).
3. Then takes another character into `.*?`, and so on… until it finally reaches `" class="doc">`.

But the problem is: that’s already beyond the link `<a...>`, in another tag `<p>`. Not what we want.

Here’s the picture of the match aligned with the text:

```
<a href="..................................." class="doc">
<a href="link1" class="wrong">... <p style="" class="doc">
```

So, we need the pattern to look for `<a href="...something..." class="doc">`, but both greedy and lazy variants have problems.

The correct variant can be: `href="[^"]*"`. It will take all characters inside the `href` attribute till the nearest quote, just what we need.

A working example:

```
let str1 = '...<a href="link1" class="wrong">... <p style="" class="doc">...';
let str2 = '...<a href="link1" class="doc">... <a href="link2" class="doc">...';
let regexp = /<a href="[^"]*" class="doc">/g;

// Works!
alert( str1.match(regexp) ); // null, no matches, that's correct
alert( str2.match(regexp) ); // <a href="link1" class="doc">, <a href="link2" class="doc">
```

A quick note on why `[^"]*` wins here: it stops at the *nearest* quote. The lazy `.*?` instead hunts for the farthest `" class="doc">`, so it can spill into another tag.

> **One-line summary:** When lazy mode still overreaches, use an exclusion class like `[^"]*` — it stops exactly at the nearest boundary character.

## [Summary](#summary)

Quantifiers have two modes of work:

Greedy
:   By default the regular expression engine tries to repeat the quantified character as many times as possible. For instance, `\d+` consumes all possible digits. When it becomes impossible to consume more (no more digits or string end), then it continues to match the rest of the pattern. If there’s no match then it decreases the number of repetitions (backtracks) and tries again.

Lazy
:   Enabled by the question mark `?` after the quantifier. The regexp engine tries to match the rest of the pattern before each repetition of the quantified character.

As we’ve seen, the lazy mode is not a “panacea” from the greedy search. An alternative is a “fine-tuned” greedy search, with exclusions, as in the pattern `"[^"]+"`.

> **One-line summary:** Greedy takes the most, lazy takes the least (`+?`, `*?`), and when both get confused, an exclusion class `[^"]+` saves the day.

---

---

## Tasks

## [Tasks](#tasks)

### [A match for /d+? d+?/](#a-match-for-d-d)

What’s the match here?

```
alert( "123 456".match(/\d+? \d+?/g) ); // ?
```

solution

The result is: `123 4`.

First the lazy `\d+?` tries to take as little digits as it can, but it has to reach the space, so it takes `123`.

Then the second `\d+?` takes only one digit, because that’s enough.

> **One-line summary:** Lazy takes as little as possible, but the whole pattern must still match — hence `123` and `4`.

### [Find HTML comments](#find-html-comments)

Find all HTML comments in the text:

```
let regexp = /your regexp/g;

let str = `... <!-- My -- comment
 test --> ..  <!----> ..
`;

alert( str.match(regexp) ); // '<!-- My -- comment \n test -->', '<!---->'
```

solution

We need to find the beginning of the comment `<!--`, then everything till the end of `-->`.

An acceptable variant is `<!--.*?-->` – the lazy quantifier makes the dot stop right before `-->`. We also need to add flag `s` for the dot to include newlines.

Otherwise multiline comments won’t be found:

```
let regexp = /<!--.*?-->/gs;

let str = `... <!-- My -- comment
 test --> ..  <!----> ..
`;

alert( str.match(regexp) ); // '<!-- My -- comment \n test -->', '<!---->'
```

> **One-line summary:** `<!--.*?-->` with flag `s` stops right before the first `-->` and covers multiline comments too.

### [Find HTML tags](#find-html-tags)

Create a regular expression to find all (opening and closing) HTML tags with their attributes.

An example of use:

```
let regexp = /your regexp/g;

let str = '<> <a href="/"> <input type="radio" checked> <b>';

alert( str.match(regexp) ); // '<a href="/">', '<input type="radio" checked>', '<b>'
```

Here we assume that tag attributes may not contain `<` and `>` (inside quotes too), that simplifies things a bit.

solution

The solution is `<[^<>]+>`.

```
let regexp = /<[^<>]+>/g;

let str = '<> <a href="/"> <input type="radio" checked> <b>';

alert( str.match(regexp) ); // '<a href="/">', '<input type="radio" checked>', '<b>'
```

> **One-line summary:** `<[^<>]+>` is an "angle-bracket-free zone" — it grabs everything between `<` and `>` and stops right there.