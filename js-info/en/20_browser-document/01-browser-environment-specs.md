# Browser environment, specs

> Source: [https://javascript.info/browser-environment](https://javascript.info/browser-environment)

<!-- fetched: 2026-09-14 -->

The JavaScript language was initially created for web browsers. Since then, it has evolved into a language with many uses and platforms.

A platform may be a browser, or a web-server or another *host*, or even a “smart” coffee machine if it can run JavaScript. Each of these provides platform-specific functionality. The JavaScript specification calls that a *host environment*.

A host environment provides its own objects and functions in addition to the language core. Web browsers give a means to control web pages. Node.js provides server-side features, and so on.

Think of JavaScript itself as a bare engine, and the host environment as the vehicle it's installed in: the same engine drives a car (browser), a truck (Node.js), or even a coffee machine — each adds its own controls.

Here's a bird's-eye view of what we have when JavaScript runs in a web browser:

![](/article/browser-environment/windowObjects.svg)

There's a "root" object called `window`. It has two roles:

1. First, it is a global object for JavaScript code, as described in the chapter [Global object](/global-object).
2. Second, it represents the "browser window" and provides methods to control it.

Picture `window` as the front desk of the building: it's both the address where all global things live and the person you ask to operate the building itself.

For instance, we can use it as a global object:

```
function sayHi() {
  alert("Hello");
}

// global functions are methods of the global object:
window.sayHi();
```

And we can use it as a browser window, to show the window height:

```
alert(window.innerHeight); // inner window height
```

There are more window-specific methods and properties, which we'll cover later.

> **One-line summary:** In the browser, `window` is both the global object and the remote control for the browser window itself.

## [DOM (Document Object Model)](#dom-document-object-model)

This section covers the DOM — read it to learn how the entire page becomes a tree of objects you can read and modify from JavaScript.

The Document Object Model, or DOM for short, represents all page content as objects that can be modified.

Imagine the page as a model-kit version of itself: every tag is a snap-together piece, and you can rearrange, repaint, or add pieces while it's standing.

The `document` object is the main "entry point" to the page. We can change or create anything on the page using it.

For instance:

```
// change the background color to red
document.body.style.background = "red";

// change it back after 1 second
setTimeout(() => document.body.style.background = "", 1000);
```

Here, we used `document.body.style`, but there’s much, much more. Properties and methods are described in the specification: [DOM Living Standard](https://dom.spec.whatwg.org).

DOM is not only for browsers

The DOM specification explains the structure of a document and provides objects to manipulate it. There are non-browser instruments that use DOM too.

For instance, server-side scripts that download HTML pages and process them can also use the DOM. They may support only a part of the specification though.

CSSOM for styling

There’s also a separate specification, [CSS Object Model (CSSOM)](https://www.w3.org/TR/cssom-1/) for CSS rules and stylesheets, that explains how they are represented as objects, and how to read and write them.

The CSSOM is used together with the DOM when we modify style rules for the document. In practice though, the CSSOM is rarely required, because we rarely need to modify CSS rules from JavaScript (usually we just add/remove CSS classes, not modify their CSS rules), but that’s also possible.

> **One-line summary:** The DOM turns the whole page into editable objects, with `document` as the front door — CSSOM plays the same role for styles, but is rarely needed.

## [BOM (Browser Object Model)](#bom-browser-object-model)

This section covers the BOM — read it to learn about the browser extras that have nothing to do with the page content: `navigator`, `location`, `alert/confirm/prompt`.

The Browser Object Model (BOM) represents additional objects provided by the browser (host environment) for working with everything except the document.

If the DOM is the page itself, the BOM is everything around the page — the browser's dashboard: what browser you're driving, what URL you're at, where you want to go next.

For instance:

- The [navigator](https://developer.mozilla.org/en-US/docs/Web/API/Window/navigator) object provides background information about the browser and the operating system. There are many properties, but the two most widely known are: `navigator.userAgent` – about the current browser, and `navigator.platform` – about the platform (can help to differentiate between Windows/Linux/Mac etc).
- The [location](https://developer.mozilla.org/en-US/docs/Web/API/Window/location) object allows us to read the current URL and can redirect the browser to a new one.

Here’s how we can use the `location` object:

```
alert(location.href); // shows current URL
if (confirm("Go to Wikipedia?")) {
  location.href = "https://wikipedia.org"; // redirect the browser to another URL
}
```

The functions `alert/confirm/prompt` are also a part of the BOM: they are not directly related to the document, but represent pure browser methods for communicating with the user.

Specifications

The BOM is a part of the general [HTML specification](https://html.spec.whatwg.org).

Yes, you heard that right. The HTML spec at <https://html.spec.whatwg.org> is not only about the “HTML language” (tags, attributes), but also covers a bunch of objects, methods, and browser-specific DOM extensions. That’s “HTML in broad terms”. Also, some parts have additional specs listed at <https://spec.whatwg.org>.

> **One-line summary:** The BOM is the browser's dashboard — `navigator` for "what am I running on", `location` for "where am I", plus `alert/confirm/prompt` for talking to the user.

## [Summary](#summary)

This section packs the three standards into one place — read it to know which specification to search for when a feature behaves mysteriously.

Talking about standards, we have:

DOM specification
:   Describes the document structure, manipulations, and events, see <https://dom.spec.whatwg.org>.

CSSOM specification
:   Describes stylesheets and style rules, manipulations with them, and their binding to documents, see <https://www.w3.org/TR/cssom-1/>.

HTML specification
:   Describes the HTML language (e.g. tags) and also the BOM (browser object model) – various browser functions: `setTimeout`, `alert`, `location` and so on, see <https://html.spec.whatwg.org>. It takes the DOM specification and extends it with many additional properties and methods.

Additionally, some classes are described separately at <https://spec.whatwg.org/>.

Please note these links, as there’s so much to learn that it’s impossible to cover everything and remember it all.

When you’d like to read about a property or a method, the Mozilla manual at <https://developer.mozilla.org/en-US/> is also a nice resource, but the corresponding spec may be better: it’s more complex and longer to read, but will make your fundamental knowledge sound and complete.

To find something, it’s often convenient to use an internet search “WHATWG [term]” or “MDN [term]”, e.g <https://google.com?q=whatwg+localstorage>, <https://google.com?q=mdn+localstorage>.

> **One-line summary:** Remember the map: DOM = the page, CSSOM = the styles, HTML spec = the tags plus the BOM — and "WHATWG/MDN + term" is the fastest way to look any of them up.

Now, we’ll get down to learning the DOM, because the document plays the central role in the UI.