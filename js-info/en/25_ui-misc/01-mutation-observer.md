# Mutation observer

> Source: [https://javascript.info/mutation-observer](https://javascript.info/mutation-observer)

<!-- fetched: 2026-09-14 -->

What is `MutationObserver`? Think of it as a security camera mounted at your front door — the camera being a DOM element. The camera does nothing but watch. Yet whenever someone walks by (the element changes), it instantly calls you (runs a callback).

`MutationObserver` is a built-in object that observes a DOM element and fires a callback when it detects a change.

We’ll first take a look at the syntax, and then explore a real-world use case, to see where such thing may be useful.

## [Syntax](#syntax)

This section shows you how to "install the camera": create an observer, attach it to a node, and pick which kinds of changes you want to hear about.

`MutationObserver` is easy to use.

Step 1 — create an observer with a callback-function. The callback is the "person answering the phone" from the camera:

```
let observer = new MutationObserver(callback);
```

Step 2 — attach it to a DOM node:

```
observer.observe(node, config);
```

`config` is an object with boolean options — picture each option as a switch that picks "what kind of changes to react on":

- `childList` – changes in the direct children of `node`,
- `subtree` – in all descendants of `node`,
- `attributes` – attributes of `node`,
- `attributeFilter` – an array of attribute names, to observe only selected ones.
- `characterData` – whether to observe `node.data` (text content),

Few other options:

- `attributeOldValue` – if `true`, pass both the old and the new value of attribute to callback (see below), otherwise only the new one (needs `attributes` option),
- `characterDataOldValue` – if `true`, pass both the old and the new value of `node.data` to callback (see below), otherwise only the new one (needs `characterData` option).

Then after any changes, the `callback` is executed. The changes arrive in the first argument, as a list of [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord) objects, and the observer itself as the second argument.

Read a [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord) like an incident report: each record describes exactly one change. These objects have properties:

- `type` – mutation type, one of
  - `"attributes"`: attribute modified
  - `"characterData"`: data modified, used for text nodes,
  - `"childList"`: child elements added/removed,
- `target` – where the change occurred: an element for `"attributes"`, or text node for `"characterData"`, or an element for a `"childList"` mutation,
- `addedNodes/removedNodes` – nodes that were added/removed,
- `previousSibling/nextSibling` – the previous and next sibling to added/removed nodes,
- `attributeName/attributeNamespace` – the name/namespace (for XML) of the changed attribute,
- `oldValue` – the previous value, only for attribute or text changes, if the corresponding option is set `attributeOldValue`/`characterDataOldValue`.

For example, here’s a `<div>` with a `contentEditable` attribute. That attribute lets us focus on it and edit — like switching a page into "type directly on it" mode.

```
<div contentEditable id="elem">Click and <b>edit</b>, please</div>

<script>
let observer = new MutationObserver(mutationRecords => {
  console.log(mutationRecords); // console.log(the changes)
});

// observe everything except attributes
observer.observe(elem, {
  childList: true, // observe direct children
  subtree: true, // and lower descendants too
  characterDataOldValue: true // pass old data to callback
});
</script>
```

If we run this code in the browser, then focus on the given `<div>` and change the text inside `<b>edit</b>`, `console.log` will show one mutation:

```
mutationRecords = [{
  type: "characterData",
  oldValue: "edit",
  target: <text node>,
  // other properties empty
}];
```

If we do a more complex editing operation, e.g. remove the whole `<b>edit</b>`, the mutation event may carry multiple mutation records at once:

```
mutationRecords = [{
  type: "childList",
  target: <div#elem>,
  removedNodes: [<b>],
  nextSibling: <text node>,
  previousSibling: <text node>
  // other properties empty
}, {
  type: "characterData"
  target: <text node>
  // ...mutation details depend on how the browser handles such removal
  // it may coalesce two adjacent text nodes "edit " and ", please" into one node
  // or it may leave them separate text nodes
}];
```

So, `MutationObserver` allows to react on any changes within DOM subtree.

> **One-line summary:** `MutationObserver` is a "camera" for the DOM — create it with a callback, attach it with `observe(node, config)`, and every change arrives as a MutationRecord incident report.

## [Usage for integration](#usage-for-integration)

This section answers the practical question: what is an observer actually good for?

Imagine the situation when you need to add a third-party script. It contains useful functionality, but also does something unwanted, e.g. shows ads `<div class="ads">Unwanted ads</div>`.

Naturally, the third-party script provides no mechanism to remove it. Like a coffee machine that comes with a wall calendar glued on — you have to peel it off yourself.

Using `MutationObserver`, we can detect when the unwanted element appears in our DOM and remove it.

There are other situations when a third-party script adds something into our document, and we’d like to detect when it happens, to adapt our page, dynamically resize something etc.

`MutationObserver` allows to implement this.

> **One-line summary:** When an outside script inserts something you don’t control, the observer catches it red-handed so you can react right away.

## [Usage for architecture](#usage-for-architecture)

This section shows a cleaner architectural use: gather one repetitive job into a single place.

Let’s say we’re making a website about programming. Naturally, articles and other materials may contain source code snippets.

Such snippet in an HTML markup looks like this:

```
...
<pre class="language-javascript"><code>
  // here's the code
  let hello = "world";
</code></pre>
...
```

For better readability and, at the same time, to beautify it, we’ll use a JavaScript syntax highlighting library on our site, like [Prism.js](https://prismjs.com/). Syntax highlighting is like highlighting a book with colored markers — code turns red, green, blue, and your eyes stop drowning in gray text. To get syntax highlighting for the above snippet in Prism, `Prism.highlightElement(pre)` is called, which examines the contents of such `pre` elements and adds special tags and styles for colored syntax highlighting into those elements, similar to what you see in examples here, on this page.

Now the tricky part: when and where should we run that highlighting method? Well, we can do it on `DOMContentLoaded` event, or put the script at the bottom of the page. The moment our DOM is ready, we can search for elements `pre[class*="language"]` and call `Prism.highlightElement` on them:

```
// highlight all code snippets on the page
document.querySelectorAll('pre[class*="language"]').forEach(elem => Prism.highlightElement(elem));
```

Everything’s simple so far, right? We find code snippets in HTML and highlight them.

Now let’s go on. Let’s say we’re going to dynamically fetch materials from a server. We’ll study methods for that [later in the tutorial](/fetch). For now it only matters that we fetch an HTML article from a webserver and display it on demand:

```
let article = /* fetch new content from server */
articleElem.innerHTML = article;
```

The new `article` HTML may contain code snippets. We need to call `Prism.highlightElement` on them, otherwise they won’t get highlighted.

**Where and when to call `Prism.highlightElement` for a dynamically loaded article?**

The blunt way: append that call to the code that loads an article, like this:

```
let article = /* fetch new content from server */
articleElem.innerHTML = article;

let snippets = articleElem.querySelectorAll('pre[class*="language-"]');
snippets.forEach(elem => Prism.highlightElement(elem));
```

…But, imagine if we have many places in the code where we load our content – articles, quizzes, forum posts, etc. Do we need to put the highlighting call everywhere? That’s like reminding every family member to switch off the lights when leaving a room — tiring and easy to forget.

And what if the content is loaded by a third-party module? For example, we have a forum written by someone else, that loads content dynamically, and we’d like to add syntax highlighting to it. No one likes patching third-party scripts.

Luckily, there’s another option.

We can use `MutationObserver` to automatically detect when code snippets are inserted into the page and highlight them.

So we’ll handle the highlighting functionality in one place, relieving us from the need to integrate it everywhere.

### [Dynamic highlight demo](#dynamic-highlight-demo)

This section is a working example, so you can watch the observer "catch" new code and color it.

If you run this code, it starts observing the element below and highlighting any code snippets that appear there:

```
let observer = new MutationObserver(mutations => {

  for(let mutation of mutations) {
    // examine new nodes, is there anything to highlight?

    for(let node of mutation.addedNodes) {
      // we track only elements, skip other nodes (e.g. text nodes)
      if (!(node instanceof HTMLElement)) continue;

      // check the inserted element for being a code snippet
      if (node.matches('pre[class*="language-"]')) {
        Prism.highlightElement(node);
      }

      // or maybe there's a code snippet somewhere in its subtree?
      for(let elem of node.querySelectorAll('pre[class*="language-"]')) {
        Prism.highlightElement(elem);
      }
    }
  }

});

let demoElem = document.getElementById('highlight-demo');

observer.observe(demoElem, {childList: true, subtree: true});
```

Here, below, there’s an HTML-element and JavaScript that dynamically fills it using `innerHTML`.

Please run the previous code (above, observes that element), and then the code below. You’ll see how `MutationObserver` detects and highlights the snippet.

A demo-element with `id="highlight-demo"`, run the code above to observe it.

The following code populates its `innerHTML`, that causes the `MutationObserver` to react and highlight its contents:

```
let demoElem = document.getElementById('highlight-demo');

// dynamically insert content with code snippets
demoElem.innerHTML = `A code snippet is below:
  <pre class="language-javascript"><code> let hello = "world!"; </code></pre>
  <div>Another one:</div>
  <div>
    <pre class="language-css"><code>.class { margin: 5px; } </code></pre>
  </div>
`;
```

Now we have `MutationObserver` that can track all highlighting in observed elements or the whole `document`. We can add/remove code snippets in HTML without thinking about it.

> **One-line summary:** Instead of calling the highlighter everywhere content gets loaded, let the observer catch freshly inserted code and color it — one place handles it all.

## [Additional methods](#additional-methods)

This section adds two control methods: one to stop watching, one to fetch leftover reports.

There’s a method to stop observing the node:

- `observer.disconnect()` – stops the observation.

When we stop the observing, it might be possible that some changes were not yet processed by the observer. In such cases, we use:

- `observer.takeRecords()` – gets a list of unprocessed mutation records – those that happened, but the callback has not handled them.

These methods can be used together, like this:

```
// get a list of unprocessed mutations
// should be called before disconnecting,
// if you care about possibly unhandled recent mutations
let mutationRecords = observer.takeRecords();

// stop tracking changes
observer.disconnect();
...
```

Note: records returned by `observer.takeRecords()` are removed from the processing queue.

The callback won’t be called for records returned by `observer.takeRecords()`. In plain words: once you’ve taken the report, the camera won’t mention it again.

Garbage collection interaction

Observers use weak references to nodes internally. A weak reference is like writing someone’s phone number on a sticky note — that person can still "disappear" (get cleaned from memory) and you have no way to keep them around. That is, if a node is removed from the DOM, and becomes unreachable, then it can be garbage collected.

The mere fact that a DOM node is observed doesn’t prevent the garbage collection.

> **One-line summary:** `disconnect()` stops watching, `takeRecords()` grabs still-unprocessed changes, and observing a node does not save it from garbage collection.

## [Summary](#summary)

`MutationObserver` can react to changes in DOM – attributes, text content and adding/removing elements.

We can use it to track changes introduced by other parts of our code, as well as to integrate with third-party scripts.

`MutationObserver` can track any changes. The config “what to observe” options are used for optimizations, not to spend resources on unneeded callback invocations.

> **One-line summary:** `MutationObserver` = a camera for the DOM: it reports every change, fits anywhere code touches the DOM, and the right config keeps it cheap.
