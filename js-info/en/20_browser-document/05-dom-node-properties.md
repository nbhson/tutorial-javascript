# Node properties: type, tag and contents

> Source: [https://javascript.info/basic-dom-node-properties](https://javascript.info/basic-dom-node-properties)

<!-- fetched: 2026-09-14 -->

Think of a web page as a family tree. The document is the trunk, tags are branches, and text is the leaves. These "family members" are DOM nodes.

This chapter explains what DOM nodes are. Then it covers their most used properties.

> **One-line summary:** This chapter introduces DOM node properties, starting with the class hierarchy every node belongs to.

## [DOM node classes](#dom-node-classes)

Different DOM nodes behave differently. For instance, an element node for tag `<a>` works like a door with a lock: it has link-related properties. An `<input>` node works like a form field on paper: it has input-related properties. Text nodes are not the same as element nodes. But all of them share common properties and methods too, because all DOM node classes form a single hierarchy.

Each DOM node belongs to a built-in class.

The root of the hierarchy is [EventTarget](https://dom.spec.whatwg.org/#eventtarget). [Node](https://dom.spec.whatwg.org/#interface-node) inherits from it. Other DOM nodes inherit from `Node`.

Here’s the picture, explanations to follow:

![](/article/basic-dom-node-properties/dom-class-hierarchy.svg)

The classes are:

- [EventTarget](https://dom.spec.whatwg.org/#eventtarget) – is the root “abstract” class for everything.

  Nobody ever creates objects of this class. Think of it as an empty foundation slab. Thanks to it, all DOM nodes support so-called “events”, we’ll study them later.
- [Node](https://dom.spec.whatwg.org/#interface-node) – is also an “abstract” class, serving as a base for DOM nodes.

  It provides the core tree functionality: `parentNode`, `nextSibling`, `childNodes` and so on (they are getters). You never create a `Node` object directly. But other classes inherit from it, and they get the `Node` functionality for free.
- [Document](https://dom.spec.whatwg.org/#interface-document), for historical reasons often inherited by `HTMLDocument` (though the latest spec doesn’t dictate it) – is a document as a whole.

  The `document` global object belongs exactly to this class. Think of it as the front door to the whole DOM.
- [CharacterData](https://dom.spec.whatwg.org/#interface-characterdata) – an “abstract” class, inherited by:

  - [Text](https://dom.spec.whatwg.org/#interface-text) – the class corresponding to a text inside elements, e.g. `Hello` in `<p>Hello</p>`.
  - [Comment](https://dom.spec.whatwg.org/#interface-comment) – the class for comments. Comments are never shown, but each one still becomes a member of the DOM.
- [Element](https://dom.spec.whatwg.org/#interface-element) – is the base class for DOM elements.

  It provides element-level navigation like `nextElementSibling`, `children` and searching methods like `getElementsByTagName`, `querySelector`.

  A browser supports not only HTML, but also XML and SVG. So the `Element` class serves as a base for more specific classes: `SVGElement`, `XMLElement` (we don’t need them here) and `HTMLElement`.
- Finally, [HTMLElement](https://html.spec.whatwg.org/multipage/dom.html#htmlelement) is the basic class for all HTML elements. We’ll work with it most of the time.

  Concrete HTML elements inherit from it:

  - [HTMLInputElement](https://html.spec.whatwg.org/multipage/forms.html#htmlinputelement) – the class for `<input>` elements,
  - [HTMLBodyElement](https://html.spec.whatwg.org/multipage/semantics.html#htmlbodyelement) – the class for `<body>` elements,
  - [HTMLAnchorElement](https://html.spec.whatwg.org/multipage/semantics.html#htmlanchorelement) – the class for `<a>` elements,
  - …and so on.

There are many other tags with their own classes. Those classes may have specific properties and methods. Some elements, such as `<span>`, `<section>`, `<article>`, have no specific properties, so they are plain instances of `HTMLElement`.

So, the full set of properties and methods of a given node comes as the result of the chain of inheritance. It works like a hand-me-down: each class passes its tools down to the next one.

For example, let’s consider the DOM object for an `<input>` element. It belongs to [HTMLInputElement](https://html.spec.whatwg.org/multipage/forms.html#htmlinputelement) class.

It gets properties and methods as a superposition of (listed in inheritance order):

- `HTMLInputElement` – this class provides input-specific properties,
- `HTMLElement` – it provides common HTML element methods (and getters/setters),
- `Element` – provides generic element methods,
- `Node` – provides common DOM node properties,
- `EventTarget` – gives the support for events (to be covered),
- …and finally it inherits from `Object`, so “plain object” methods like `hasOwnProperty` are also available.

How do we see a DOM node’s class name? Every object usually has a `constructor` property. It references the class constructor, and `constructor.name` is its name:

```
alert( document.body.constructor.name ); // HTMLBodyElement
```

…Or we can just `toString` it:

```
alert( document.body ); // [object HTMLBodyElement]
```

We also can use `instanceof` to check the inheritance:

```
alert( document.body instanceof HTMLBodyElement ); // true
alert( document.body instanceof HTMLElement ); // true
alert( document.body instanceof Element ); // true
alert( document.body instanceof Node ); // true
alert( document.body instanceof EventTarget ); // true
```

As we can see, DOM nodes are regular JavaScript objects. They use prototype-based classes for inheritance. It’s like a chain of family recipes: each class passes its recipes down to the next.

That’s also easy to see by outputting an element with `console.dir(elem)` in a browser. There in the console you can see `HTMLElement.prototype`, `Element.prototype` and so on.

`console.dir(elem)` versus `console.log(elem)`

Most browsers support two commands in their developer tools: `console.log` and `console.dir`. Both print their arguments to the console. For JavaScript objects they usually do the same.

But for DOM elements they are different:

- `console.log(elem)` shows the element DOM tree.
- `console.dir(elem)` shows the element as a DOM object, good to explore its properties.

Try it on `document.body`.

IDL in the spec

The specification does not describe DOM classes in JavaScript. It uses a special [Interface description language](https://en.wikipedia.org/wiki/Interface_description_language) (IDL) instead. Think of it as a blueprint format, and it’s usually easy to understand.

In IDL all properties are prepended with their types. For instance, `DOMString`, `boolean` and so on.

Here’s an excerpt from it, with comments:

```
// Define HTMLInputElement
// The colon ":" means that HTMLInputElement inherits from HTMLElement
interface HTMLInputElement: HTMLElement {
  // here go properties and methods of <input> elements

  // "DOMString" means that the value of a property is a string
  attribute DOMString accept;
  attribute DOMString alt;
  attribute DOMString autocomplete;
  attribute DOMString value;

  // boolean value property (true/false)
  attribute boolean autofocus;
  ...
  // now the method: "void" means that the method returns no value
  void select();
  ...
}
```

> **One-line summary:** Every DOM node belongs to a built-in class, and its full set of properties is the sum of the whole inheritance chain.

## [The “nodeType” property](#the-nodetype-property)

This section shows an older, number-based way to check what kind of node you have.

The `nodeType` property is that “old-fashioned” way to get the “type” of a DOM node.

It has a numeric value:

- `elem.nodeType == 1` for element nodes,
- `elem.nodeType == 3` for text nodes,
- `elem.nodeType == 9` for the document object,
- there are few other values in [the specification](https://dom.spec.whatwg.org/#node).

For instance:

```
<body>
  <script>
  let elem = document.body;

  // let's examine: what type of node is in elem?
  alert(elem.nodeType); // 1 => element

  // and its first child is...
  alert(elem.firstChild.nodeType); // 3 => text

  // for the document object, the type is 9
  alert( document.nodeType ); // 9
  </script>
</body>
```

In modern scripts, we can use `instanceof` and other class-based tests to see the node type, but sometimes `nodeType` may be simpler. We can only read `nodeType`, not change it.

> **One-line summary:** `nodeType` gives a read-only number for the node kind: `1` element, `3` text, `9` document.

## [Tag: nodeName and tagName](#tag-nodename-and-tagname)

Here we learn how to read a node’s tag name, and the small difference between the two ways to do it.

Given a DOM node, we can read its tag name from `nodeName` or `tagName` properties:

For instance:

```
alert( document.body.nodeName ); // BODY
alert( document.body.tagName ); // BODY
```

Is there any difference between `tagName` and `nodeName`?

Sure, the difference is reflected in their names, but is indeed a bit subtle.

- The `tagName` property exists only for `Element` nodes.
- The `nodeName` is defined for any `Node`:
  - for elements it means the same as `tagName`.
  - for other node types (text, comment, etc.) it has a string with the node type.

In other words, `tagName` only works on element nodes (it comes from the `Element` class). `nodeName` can also describe other node types. A simple rule: if you hold an element, use either; if not, use `nodeName`.

For instance, let’s compare `tagName` and `nodeName` for the `document` and a comment node:

```
<body><!-- comment -->

  <script>
    // for comment
    alert( document.body.firstChild.tagName ); // undefined (not an element)
    alert( document.body.firstChild.nodeName ); // #comment

    // for document
    alert( document.tagName ); // undefined (not an element)
    alert( document.nodeName ); // #document
  </script>
</body>
```

If we only deal with elements, then we can use both `tagName` and `nodeName` – there’s no difference.

The tag name is always uppercase except in XML mode

The browser has two modes of processing documents: HTML and XML. Usually the HTML-mode is used for webpages. XML-mode is enabled when the browser receives an XML-document with the header: `Content-Type: application/xml+xhtml`.

In HTML mode `tagName/nodeName` is always uppercased: it’s `BODY` either for `<body>` or `<BoDy>`.

In XML mode the case is kept “as is”. Nowadays XML mode is rarely used.

> **One-line summary:** `tagName` works only on elements, `nodeName` on any node; both give the uppercase tag name in HTML mode.

## [innerHTML: the contents](#innerhtml-the-contents)

This section covers `innerHTML`, the most direct way to read and replace everything inside an element.

The [innerHTML](https://w3c.github.io/DOM-Parsing/#the-innerhtml-mixin) property gives you the HTML inside the element as a string.

We can also modify it. So it’s one of the most powerful ways to change the page. Think of it as the contents of a lunchbox: open it, see everything inside, or swap the whole lunch.

The example shows the contents of `document.body` and then replaces it completely:

```
<body>
  <p>A paragraph</p>
  <div>A div</div>

  <script>
    alert( document.body.innerHTML ); // read the current contents
    document.body.innerHTML = 'The new BODY!'; // replace it
  </script>

</body>
```

We can try to insert invalid HTML, the browser will fix our errors:

```
<body>

  <script>
    document.body.innerHTML = '<b>test'; // forgot to close the tag
    alert( document.body.innerHTML ); // <b>test</b> (fixed)
  </script>

</body>
```

Scripts don’t execute

If `innerHTML` inserts a `<script>` tag into the document – it becomes a part of HTML, but doesn’t execute.

### [Beware: “innerHTML+=” does a full overwrite](#beware-innerhtml-does-a-full-overwrite)

This short section warns about a common trap: `innerHTML+=` looks like an addition but isn’t.

We can append HTML to an element by using `elem.innerHTML+="more html"`.

Like this:

```
chatDiv.innerHTML += "<div>Hello<img src='smile.gif'/> !</div>";
chatDiv.innerHTML += "How goes?";
```

But we should be very careful about doing it, because what’s going on is *not* an addition, but a full overwrite.

Technically, these two lines do the same:

```
elem.innerHTML += "...";
// is a shorter way to write:
elem.innerHTML = elem.innerHTML + "..."
```

In other words, `innerHTML+=` does this:

1. The old contents is removed.
2. The new `innerHTML` is written instead (a concatenation of the old and the new one).

It’s like renovating a room by demolishing it completely and rebuilding it. **As the content is “zeroed-out” and rewritten from the scratch, all images and other resources will be reloaded**.

In the `chatDiv` example above the line `chatDiv.innerHTML+="How goes?"` re-creates the HTML content and reloads `smile.gif` (hope it’s cached). If `chatDiv` has a lot of other text and images, then the reload becomes clearly visible.

There are other side-effects as well. For instance, if the existing text was selected with the mouse, then most browsers will remove the selection upon rewriting `innerHTML`. And if there was an `<input>` with a text entered by the visitor, then the text will be removed. And so on.

Luckily, there are other ways to add HTML besides `innerHTML`, and we’ll study them soon.

> **One-line summary:** `innerHTML+=` rewrites everything from scratch, so images reload and user input may be lost.

## [outerHTML: full HTML of the element](#outerhtml-full-html-of-the-element)

This section shows `outerHTML`, which is `innerHTML` plus the element itself — with one surprising twist.

The `outerHTML` property contains the full HTML of the element. That’s like `innerHTML` plus the element itself: the lunchbox and its lid, not just the lunch.

Here’s an example:

```
<div id="elem">Hello <b>World</b></div>

<script>
  alert(elem.outerHTML); // <div id="elem">Hello <b>World</b></div>
</script>
```

**Beware: unlike `innerHTML`, writing to `outerHTML` does not change the element. Instead, it replaces it in the DOM.**

Yeah, sounds strange, and strange it is, that’s why we make a separate note about it here. Take a look.

Consider the example:

```
<div>Hello, world!</div>

<script>
  let div = document.querySelector('div');

  // replace div.outerHTML with <p>...</p>
  div.outerHTML = '<p>A new element</p>'; // (*)

  // Wow! 'div' is still the same!
  alert(div.outerHTML); // <div>Hello, world!</div> (**)
</script>
```

Looks really odd, right?

In the line `(*)` we replaced `div` with `<p>A new element</p>`. In the outer document (the DOM) we can see the new content instead of the `<div>`. But, as we can see in line `(**)`, the value of the old `div` variable hasn’t changed!

The `outerHTML` assignment does not modify the DOM element (the object referenced by, in this case, the variable ‘div’), but removes it from the DOM and inserts the new HTML in its place.

So what happened in `div.outerHTML=...` is this: the old item was taken out of the shelf, a new one was placed there, but your old receipt still points to the old item.

- `div` was removed from the document.
- Another piece of HTML `<p>A new element</p>` was inserted in its place.
- `div` still has its old value. The new HTML wasn’t saved to any variable.

It’s so easy to make an error here: modify `div.outerHTML` and then continue to work with `div` as if it had the new content in it. But it doesn’t. Such thing is correct for `innerHTML`, but not for `outerHTML`.

We can write to `elem.outerHTML`, but should keep in mind that it doesn’t change the element we’re writing to (‘elem’). It puts the new HTML in its place instead. We can get references to the new elements by querying the DOM.

> **One-line summary:** Writing to `outerHTML` replaces the element in the DOM, but the old variable keeps the old node.

## [nodeValue/data: text node content](#nodevalue-data-text-node-content)

This section covers how to read the text of non-element nodes, like text and comments.

The `innerHTML` property is only valid for element nodes.

Other node types, such as text nodes, have their counterpart: `nodeValue` and `data` properties. These two are almost the same for practical use, there are only minor specification differences. So we’ll use `data`, because it’s shorter. Think of `data` as the plain text on a sticky note.

An example of reading the content of a text node and a comment:

```
<body>
  Hello
  <!-- Comment -->
  <script>
    let text = document.body.firstChild;
    alert(text.data); // Hello

    let comment = text.nextSibling;
    alert(comment.data); // Comment
  </script>
</body>
```

For text nodes we can imagine a reason to read or modify them, but why comments?

Sometimes developers embed information or template instructions into HTML in them, like this:

```
<!-- if isAdmin -->
  <div>Welcome, Admin!</div>
<!-- /if -->
```

…Then JavaScript can read it from `data` property and process embedded instructions.

> **One-line summary:** For text and comment nodes, read or change their content with `data` (or `nodeValue`).

## [textContent: pure text](#textcontent-pure-text)

This section introduces `textContent`, the safest way to put plain text into an element.

The `textContent` provides access to the *text* inside the element: only text, minus all `<tags>`. It’s like straining soup: only the broth (text) remains, all the solid bits (tags) are filtered out.

For instance:

```
<div id="news">
  <h1>Headline!</h1>
  <p>Martians attack people!</p>
</div>

<script>
  // Headline! Martians attack people!
  alert(news.textContent);
</script>
```

As we can see, only text is returned, as if all `<tags>` were cut out, but the text in them remained.

In practice, reading such text is rarely needed.

**Writing to `textContent` is much more useful, because it allows to write text the “safe way”.**

Let’s say we have an arbitrary string, for instance entered by a user, and want to show it.

- With `innerHTML` we’ll have it inserted “as HTML”, with all HTML tags.
- With `textContent` we’ll have it inserted “as text”, all symbols are treated literally.

Compare the two:

```
<div id="elem1"></div>
<div id="elem2"></div>

<script>
  let name = prompt("What's your name?", "<b>Winnie-the-Pooh!</b>");

  elem1.innerHTML = name;
  elem2.textContent = name;
</script>
```

1. The first `<div>` gets the name “as HTML”: all tags become tags, so we see the bold name.
2. The second `<div>` gets the name “as text”, so we literally see `<b>Winnie-the-Pooh!</b>`.

In most cases, we expect the text from a user, and want to treat it as text. We don’t want unexpected HTML in our site. An assignment to `textContent` does exactly that.

> **One-line summary:** `textContent` reads all text without tags, and writes text safely — user input can never become HTML.

## [The “hidden” property](#the-hidden-property)

This section shows the quickest way to hide an element: the `hidden` property.

The “hidden” attribute and the DOM property specifies whether the element is visible or not. It works like a light switch: on, the element shows; off, it disappears.

We can use it in HTML or assign it using JavaScript, like this:

```
<div>Both divs below are hidden</div>

<div hidden>With the attribute "hidden"</div>

<div id="elem">JavaScript assigned the property "hidden"</div>

<script>
  elem.hidden = true;
</script>
```

Technically, `hidden` works the same as `style="display:none"`. But it’s shorter to write.

Here’s a blinking element:

```
<div id="elem">A blinking element</div>

<script>
  setInterval(() => elem.hidden = !elem.hidden, 1000);
</script>
```

> **One-line summary:** `hidden = true` hides an element, the same as `style="display:none"`, just shorter.

## [More properties](#more-properties)

This section lists extra properties that come with specific element types.

DOM elements also have additional properties, in particular those that depend on the class:

- `value` – the value for `<input>`, `<select>` and `<textarea>` (`HTMLInputElement`, `HTMLSelectElement`…).
- `href` – the “href” for `<a href="...">` (`HTMLAnchorElement`).
- `id` – the value of “id” attribute, for all elements (`HTMLElement`).
- …and much more…

For instance:

```
<input type="text" id="elem" value="value">

<script>
  alert(elem.type); // "text"
  alert(elem.id); // "elem"
  alert(elem.value); // value
</script>
```

Most standard HTML attributes have the corresponding DOM property, and we can access it like that.

If we want to know the full list of supported properties for a given class, we can find them in the specification. For instance, `HTMLInputElement` is documented at <https://html.spec.whatwg.org/#htmlinputelement>.

Or if we’d like to get them fast or are interested in a concrete browser specification – we can always output the element using `console.dir(elem)` and read the properties. Or explore “DOM properties” in the Elements tab of the browser developer tools.

> **One-line summary:** Each element class adds its own properties like `value`, `href`, `id`; look them up in the spec or `console.dir`.

## [Summary](#summary)

Each DOM node belongs to a certain class. The classes form a hierarchy. The full set of properties and methods come as the result of inheritance.

Main DOM node properties are:

`nodeType`
:   We can use it to see if a node is a text or an element node. It has a numeric value: `1` for elements,`3` for text nodes, and a few others for other node types. Read-only.

`nodeName/tagName`
:   For elements, tag name (uppercased unless XML-mode). For non-element nodes `nodeName` describes what it is. Read-only.

`innerHTML`
:   The HTML content of the element. Can be modified.

`outerHTML`
:   The full HTML of the element. A write operation into `elem.outerHTML` does not touch `elem` itself. Instead it gets replaced with the new HTML in the outer context.

`nodeValue/data`
:   The content of a non-element node (text, comment). These two are almost the same, usually we use `data`. Can be modified.

`textContent`
:   The text inside the element: HTML minus all `<tags>`. Writing into it puts the text inside the element, with all special characters and tags treated exactly as text. Can safely insert user-generated text and protect from unwanted HTML insertions.

`hidden`
:   When set to `true`, does the same as CSS `display:none`.

DOM nodes also have other properties depending on their class. For instance, `<input>` elements (`HTMLInputElement`) support `value`, `type`, while `<a>` elements (`HTMLAnchorElement`) support `href` etc. Most standard HTML attributes have a corresponding DOM property.

However, HTML attributes and DOM properties are not always the same, as we’ll see in the next chapter.

> **One-line summary:** Nodes have classes, `nodeType`, `nodeName/tagName`, `innerHTML`, `outerHTML`, `data`, `textContent`, `hidden`, plus class-specific extras like `value`.

---

---

## Tasks

## [Tasks](#tasks)

### [Count descendants](#count-descendants)

importance: 5

There’s a tree structured as nested `ul/li`. Picture a folder tree: folders inside folders.

Write the code that for each `<li>` shows:

1. What’s the text inside it (without the subtree)
2. The number of nested `<li>` – all descendants, including the deeply nested ones.

[Demo in new window](https://en.js.cx/task/tree-info/solution/)

[Open a sandbox for the task.](https://plnkr.co/edit/HILrCNC2WQL70wBY?p=preview)

solution

Let’s make a loop over `<li>`:

```
for (let li of document.querySelectorAll('li')) {
  ...
}
```

In the loop we need to get the text inside every `li`.

We can read the text from the first child node of `li`, that is the text node:

```
for (let li of document.querySelectorAll('li')) {
  let title = li.firstChild.data;

  // title is the text in <li> before any other nodes
}
```

Then we can get the number of descendants as `li.getElementsByTagName('li').length`.

[Open the solution in a sandbox.](https://plnkr.co/edit/F1UQNdzRcv7xkTpk?p=preview)

> **One-line summary:** Read the text with `li.firstChild.data`, count descendants with `li.getElementsByTagName('li').length`.

### [What's in the nodeType?](#what-s-in-the-nodetype)

importance: 5

What does the script show? Take a guess before running it.

```
<html>

<body>
  <script>
    alert(document.body.lastChild.nodeType);
  </script>
</body>

</html>
```

solution

There’s a catch here.

At the time of `<script>` execution the last DOM node is exactly `<script>`, because the browser did not process the rest of the page yet. The browser reads the page top to bottom, like reading a book page by page.

So the result is `1` (element node).

```
<html>

<body>
  <script>
    alert(document.body.lastChild.nodeType);
  </script>
</body>

</html>
```

> **One-line summary:** The answer is `1`, because `document.body.lastChild` is still the running `<script>` element itself.

### [Tag in comment](#tag-in-comment)

importance: 3

What does this code show?

```
<script>
  let body = document.body;

  body.innerHTML = "<!--" + body.tagName + "-->";

  alert( body.firstChild.data ); // what's here?
</script>
```

solution

The answer: **`BODY`**.

```
<script>
  let body = document.body;

  body.innerHTML = "<!--" + body.tagName + "-->";

  alert( body.firstChild.data ); // BODY
</script>
```

What’s going on step by step:

1. The content of `<body>` is replaced with the comment. The comment is `<!--BODY-->`, because `body.tagName == "BODY"`. As we remember, `tagName` is always uppercase in HTML.
2. The comment is now the only child node, so we get it in `body.firstChild`.
3. The `data` property of the comment is its contents (inside `<!--...-->`): `"BODY"`.

> **One-line summary:** The script prints `BODY`: the tag becomes a comment, and `data` reads the comment’s text back.

### [Where's the "document" in the hierarchy?](#where-s-the-document-in-the-hierarchy)

importance: 4

Which class does the `document` belong to?

What’s its place in the DOM hierarchy? Think of the family tree again: who are `document`’s parents?

Does it inherit from `Node` or `Element`, or maybe `HTMLElement`?

solution

We can see which class it belongs by outputting it, like:

```
alert(document); // [object HTMLDocument]
```

Or:

```
alert(document.constructor.name); // HTMLDocument
```

So, `document` is an instance of `HTMLDocument` class.

What’s its place in the hierarchy?

Yeah, we could browse the specification, but it would be faster to figure out manually.

Let’s traverse the prototype chain via `__proto__`. It’s like climbing the family tree one step at a time: check the parent, then the grandparent, and so on.

As we know, methods of a class are in the `prototype` of the constructor. For instance, `HTMLDocument.prototype` has methods for documents.

Also, there’s a reference to the constructor function inside the `prototype`:

```
alert(HTMLDocument.prototype.constructor === HTMLDocument); // true
```

To get a name of the class as a string, we can use `constructor.name`. Let’s do it for the whole `document` prototype chain, till class `Node`:

```
alert(HTMLDocument.prototype.constructor.name); // HTMLDocument
alert(HTMLDocument.prototype.__proto__.constructor.name); // Document
alert(HTMLDocument.prototype.__proto__.__proto__.constructor.name); // Node
```

That’s the hierarchy.

We also could examine the object using `console.dir(document)` and see these names by opening `__proto__`. The console takes them from `constructor` internally.

> **One-line summary:** `document` is an `HTMLDocument`; its chain is `HTMLDocument → Document → Node`.