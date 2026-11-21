# Manuals and specifications

> Source: [https://javascript.info/manuals-specifications](https://javascript.info/manuals-specifications)

<!-- fetched: 2026-09-14 -->

This book is a *tutorial*. It aims to help you gradually learn the language. But once you’re familiar with the basics, you’ll need other resources.

Think of this page as your "map of reference shelves": which book to open when you need the exact truth (the specification), which one for everyday lookups (MDN), and which one to check "will this work in that browser?" (compatibility tables).

## [Specification](#specification)

This section covers the ECMA-262 specification. Read it to learn where the absolute, formal source of truth lives.

[The ECMA-262 specification](https://www.ecma-international.org/publications/standards/Ecma-262.htm) contains the most in-depth, detailed and formalized information about JavaScript. It defines the language.

But being that formalized, it’s difficult to understand at first. So if you need the most trustworthy source of information about the language details, the specification is the right place. But it’s not for everyday use.

Analogy: the specification is like a country's legal code — every answer is in there, but you wouldn't read it for breakfast; you go to it when you need the final ruling.

A new specification version is released every year. Between these releases, the latest specification draft is at <https://tc39.es/ecma262/>.

To read about new bleeding-edge features, including those that are “almost standard” (so-called “stage 3”), see proposals at <https://github.com/tc39/proposals>.

Also, if you’re developing for the browser, then there are other specifications covered in the [second part](/browser-environment) of the tutorial.

> **One-line summary:** The ECMA-262 specification is JavaScript's "legal code" — final but heavy; read it when you need the ultimate answer, not for daily lookups.

## [Manuals](#manuals)

This section covers MDN, your everyday reference book. Read it to learn where to look up any function or method quickly.

- **MDN (Mozilla) JavaScript Reference** is the main manual with examples and other information. It’s great to get in-depth information about individual language functions, methods etc.

  You can find it at <https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference>.

Although, it’s often best to use an internet search instead. Just use “MDN [term]” in the query, e.g. <https://google.com/search?q=MDN+parseInt> to search for the `parseInt` function.

> **One-line summary:** MDN is JavaScript's everyday dictionary — and "MDN + function name" in a search bar is usually the fastest door into it.

## [Compatibility tables](#compatibility-tables)

This section covers tools for checking browser support. Read them before shipping a shiny new feature to real users.

JavaScript is a developing language, new features get added regularly.

To see their support among browser-based and other engines, see:

- <https://caniuse.com> – per-feature tables of support, e.g. to see which engines support modern cryptography functions: <https://caniuse.com/#feat=cryptography>.
- <https://kangax.github.io/compat-table> – a table with language features and engines that support those or don’t support.

All these resources are useful in real-life development, as they contain valuable information about language details, their support, etc.

Please remember them (or this page) for the cases when you need in-depth information about a particular feature.

> **One-line summary:** caniuse.com and the compat-table are your "passport checks" — consult them to see which browsers will actually let your feature through.