# Walking the DOM

> Source: [https://javascript.info/dom-navigation](https://javascript.info/dom-navigation)

<!-- fetched: 2026-09-14 -->

The DOM lets us do anything with elements and their contents. But first, we need to reach the right DOM object.

Think of the DOM as a big apartment building. Every element is an apartment. To visit someone, you first need the address.

All operations on the DOM start with the `document` object. It is the main “entry point”. From it, we can reach any node — like a lobby map that shows every apartment.

Here’s a picture of links that allow for travel between DOM nodes:

![](/article/dom-navigation/dom-links.svg)

Let’s discuss them in more detail.

## [On top: documentElement and body](#on-top-documentelement-and-body)

This section shows the fastest way to reach the top of the page. Why? Because you often need `<html>` or `<body>` right away.

The topmost tree nodes are available directly as `document` properties:

`<html>` = `document.documentElement`
:   The topmost document node is `document.documentElement`. That’s the DOM node of the `<html>` tag. Think of it as the roof of the building.

`<body>` = `document.body`
:   Another widely used DOM node is the `<body>` element – `document.body`. This is where all visible content lives.

`<head>` = `document.head`
:   The `<head>` tag is available as `document.head`. It holds settings, not visible content.

There’s a catch: `document.body` can be `null`

A script cannot access an element that doesn’t exist at the moment of running. It’s like asking for a package before the mail arrives — nothing is there yet.

In particular, if a script is inside `<head>`, then `document.body` is unavailable, because the browser did not read it yet.

So, in the example below the first `alert` shows `null`:

```
<html>

<head>
  <script>
    alert( "From HEAD: " + document.body ); // null, there's no <body> yet
  </script>
</head>

<body>

  <script>
    alert( "From BODY: " + document.body ); // HTMLBodyElement, now it exists
  </script>

</body>
</html>
```

In the DOM world `null` means “doesn’t exist”

In the DOM, the `null` value means “doesn’t exist” or “no such node”. Like asking “who lives in apartment 999?” and the answer is “no one”.

> **One-line summary:** Use `document.documentElement`, `document.body`, and `document.head` to jump straight to the top of the page — but remember `body` may not exist yet for scripts in `<head>`.

## [Children: childNodes, firstChild, lastChild](#children-childnodes-firstchild-lastchild)

This section explains how to list what sits directly inside a node. You need it to read or walk over page content.

There are two terms that we’ll use from now on:

- **Child nodes (or children)** – elements that are direct children. In other words, they are nested exactly in the given one. For instance, `<head>` and `<body>` are children of `<html>` element. Think of your own kids: one generation down only.
- **Descendants** – all elements that are nested in the given one, including children, their children and so on. That’s the whole family tree below you: kids, grandkids, and beyond.

For instance, here `<body>` has children `<div>` and `<ul>` (and few blank text nodes):

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>
      <b>Information</b>
    </li>
  </ul>
</body>
</html>
```

…And descendants of `<body>` are not only direct children `<div>`, `<ul>` but also more deeply nested elements, such as `<li>` (a child of `<ul>`) and `<b>` (a child of `<li>`) – the entire subtree.

**The `childNodes` collection lists all child nodes, including text nodes.** Text nodes are the plain words between tags. Even spaces count, so this list can surprise you.

The example below shows children of `document.body`:

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>Information</li>
  </ul>

  <div>End</div>

  <script>
    for (let i = 0; i < document.body.childNodes.length; i++) {
      alert( document.body.childNodes[i] ); // Text, DIV, Text, UL, ..., SCRIPT
    }
  </script>
  ...more stuff...
</body>
</html>
```

Please note an interesting detail here. If we run the example above, the last element shown is `<script>`. In fact, the document has more stuff below, but at the moment of the script execution the browser did not read it yet, so the script doesn’t see it. The browser reads the page top to bottom, like reading a book page by page.

**Properties `firstChild` and `lastChild` give fast access to the first and last children.** They save you from counting indexes by hand.

They are just shorthands. If there exist child nodes, then the following is always true:

```
elem.childNodes[0] === elem.firstChild
elem.childNodes[elem.childNodes.length - 1] === elem.lastChild
```

There’s also a special function `elem.hasChildNodes()` to check whether there are any child nodes. It answers a simple yes/no question: “does this node have anything inside?”

> **One-line summary:** `childNodes` lists everything directly inside a node (text included), and `firstChild`/`lastChild` are shortcuts for its first and last items.

### [DOM collections](#dom-collections)

This section explains what `childNodes` really is. You need this to avoid treating it like a full array.

As we can see, `childNodes` looks like an array. But actually it’s not an array, but rather a *collection* – a special array-like iterable object. Think of it as a queue at a store: you can walk through it in order, but it’s not the same as a shopping cart with all array tools.

There are two important consequences:

1. We can use `for..of` to iterate over it:

```
for (let node of document.body.childNodes) {
  alert(node); // shows all nodes from the collection
}
```

That’s because it’s iterable (provides the `Symbol.iterator` property, as required).

2. Array methods won’t work, because it’s not an array:

```
alert(document.body.childNodes.filter); // undefined (there's no filter method!)
```

The first thing is nice. The second is tolerable, because we can use `Array.from` to create a “real” array from the collection, if we want array methods. It’s like moving people from a queue into a list so you can use list tools on them.

```
alert( Array.from(document.body.childNodes).filter ); // function
```

DOM collections are read-only

DOM collections, and even more – *all* navigation properties listed in this chapter are read-only.

We can’t replace a child by something else by assigning `childNodes[i] = ...`. It’s like a museum display: you can look, but not rearrange.

Changing DOM needs other methods. We will see them in the next chapter.

DOM collections are live

Almost all DOM collections with minor exceptions are *live*. In other words, they reflect the current state of DOM. Like a mirror: change your hair, the mirror changes too.

If we keep a reference to `elem.childNodes`, and add/remove nodes into DOM, then they appear in the collection automatically.

Don’t use `for..in` to loop over collections

Collections are iterable using `for..of`. Sometimes people try to use `for..in` for that.

Please, don’t. The `for..in` loop iterates over all enumerable properties. And collections have some “extra” rarely used properties that we usually do not want to get. It’s like rummaging through drawers you never needed to open.

```
<body>
<script>
  // shows 0, 1, length, item, values and more.
  for (let prop in document.body.childNodes) alert(prop);
</script>
</body>
```

> **One-line summary:** A collection is array-like but not an array — you can loop with `for..of`, use `Array.from` for array methods, and never loop with `for..in`.

## [Siblings and the parent](#siblings-and-the-parent)

This section covers moving sideways and upward in the tree. You need it to hop between elements at the same level.

*Siblings* are nodes that are children of the same parent. Think of brothers and sisters in one family.

For instance, here `<head>` and `<body>` are siblings:

```
<html>
  <head>...</head><body>...</body>
</html>
```

- `<body>` is said to be the “next” or “right” sibling of `<head>`,
- `<head>` is said to be the “previous” or “left” sibling of `<body>`.

The next sibling is in `nextSibling` property, and the previous one – in `previousSibling`. Picture them as the person to your right and left in a line.

The parent is available as `parentNode`. It’s the one level up — your “mother node”.

For example:

```
// parent of <body> is <html>
alert( document.body.parentNode === document.documentElement ); // true

// after <head> goes <body>
alert( document.head.nextSibling ); // HTMLBodyElement

// before <body> goes <head>
alert( document.body.previousSibling ); // HTMLHeadElement
```

> **One-line summary:** Siblings share one parent — use `nextSibling`/`previousSibling` to move sideways and `parentNode` to move up.

## [Element-only navigation](#element-only-navigation)

This section shows navigation links that skip text and comments. You need it because usually you only care about real tags.

Navigation properties listed above refer to *all* nodes. For instance, in `childNodes` we can see both text nodes, element nodes, and even comment nodes if they exist. That’s like filtering mail: most of it is junk you don’t need.

But for many tasks we don’t want text or comment nodes. We want to manipulate element nodes that represent tags and form the structure of the page.

So let’s see more navigation links that only take *element nodes* into account:

![](/article/dom-navigation/dom-links-elements.svg)

The links are similar to those given above, just with `Element` word inside:

- `children` – only those children that are element nodes.
- `firstElementChild`, `lastElementChild` – first and last element children.
- `previousElementSibling`, `nextElementSibling` – neighbor elements.
- `parentElement` – parent element.

Why `parentElement`? Can the parent be *not* an element?

The `parentElement` property returns the “element” parent, while `parentNode` returns “any node” parent. These properties are usually the same: they both get the parent. Think of `parentNode` as accepting any relative, while `parentElement` only accepts relatives who are “tag people”.

With the one exception of `document.documentElement`:

```
alert( document.documentElement.parentNode ); // document
alert( document.documentElement.parentElement ); // null
```

The reason is that the root node `document.documentElement` (`<html>`) has `document` as its parent. But `document` is not an element node, so `parentNode` returns it and `parentElement` does not.

This detail may be useful when we want to travel up from an arbitrary element `elem` to `<html>`, but not to the `document`:

```
while(elem = elem.parentElement) { // go up till <html>
  alert( elem );
}
```

Let’s modify one of the examples above: replace `childNodes` with `children`. Now it shows only elements. It’s like switching from “everyone in the building” to “only registered residents”:

```
<html>
<body>
  <div>Begin</div>

  <ul>
    <li>Information</li>
  </ul>

  <div>End</div>

  <script>
    for (let elem of document.body.children) {
      alert(elem); // DIV, UL, DIV, SCRIPT
    }
  </script>
  ...
</body>
</html>
```

> **One-line summary:** The `Element`-named properties (`children`, `parentElement`, etc.) skip text and comment nodes, giving you only real tags.

## [More links: tables](#dom-navigation-tables)

This section lists special shortcuts for tables. You need it because tables have their own grid, and plain navigation is clumsy there.

Till now we described the basic navigation properties.

Certain types of DOM elements may provide additional properties, specific to their type, for convenience. It’s like a kitchen having special tools a bedroom never needs.

Tables are a great example of that, and represent a particularly important case:

**The `<table>`** element supports (in addition to the given above) these properties:

- `table.rows` – the collection of `<tr>` elements of the table.
- `table.caption/tHead/tFoot` – references to elements `<caption>`, `<thead>`, `<tfoot>`.
- `table.tBodies` – the collection of `<tbody>` elements (can be many according to the standard, but there will always be at least one – even if it is not in the source HTML, the browser will put it in the DOM).

**`<thead>`, `<tfoot>`, `<tbody>`** elements provide the `rows` property:

- `tbody.rows` – the collection of `<tr>` inside.

**`<tr>`:**

- `tr.cells` – the collection of `<td>` and `<th>` cells inside the given `<tr>`.
- `tr.sectionRowIndex` – the position (index) of the given `<tr>` inside the enclosing `<thead>/<tbody>/<tfoot>`.
- `tr.rowIndex` – the number of the `<tr>` in the table as a whole (including all table rows).

**`<td>` and `<th>`:**

- `td.cellIndex` – the number of the cell inside the enclosing `<tr>`.

An example of usage:

```
<table id="table">
  <tr>
    <td>one</td><td>two</td>
  </tr>
  <tr>
    <td>three</td><td>four</td>
  </tr>
</table>

<script>
  // get td with "two" (first row, second column)
  let td = table.rows[0].cells[1];
  td.style.backgroundColor = "red"; // highlight it
</script>
```

The specification: [tabular data](https://html.spec.whatwg.org/multipage/tables.html).

There are also additional navigation properties for HTML forms. We’ll look at them later when we start working with forms.

> **One-line summary:** Tables ship with their own shortcuts (`rows`, `cells`, `rowIndex`…) so you can reach any cell without walking the whole tree.

## [Summary](#summary)

Let’s wrap up the whole map of navigation links in one place.

Given a DOM node, we can go to its immediate neighbors using navigation properties.

There are two main sets of them:

- For all nodes: `parentNode`, `childNodes`, `firstChild`, `lastChild`, `previousSibling`, `nextSibling`.
- For element nodes only: `parentElement`, `children`, `firstElementChild`, `lastElementChild`, `previousElementSibling`, `nextElementSibling`.

Some types of DOM elements, e.g. tables, provide additional properties and collections to access their content.

> **One-line summary:** Two property sets cover navigation — one for all nodes, one for elements only — plus special shortcuts for tables.

---

---

## Tasks

## [Tasks](#tasks)

### [DOM children](#dom-children)

importance: 5

This task checks that you can reach any element on a page. Try it before reading the solution.

Look at this page:

```
<html>
<body>
  <div>Users:</div>
  <ul>
    <li>John</li>
    <li>Pete</li>
  </ul>
</body>
</html>
```

For each of the following, give at least one way of how to access them:

- The `<div>` DOM node?
- The `<ul>` DOM node?
- The second `<li>` (with Pete)?

solution

There are many ways, for instance:

The `<div>` DOM node:

```
document.body.firstElementChild
// or
document.body.children[0]
// or (the first node is space, so we take 2nd)
document.body.childNodes[1]
```

The `<ul>` DOM node:

```
document.body.lastElementChild
// or
document.body.children[1]
```

The second `<li>` (with Pete):

```
// get <ul>, and then get its last element child
document.body.lastElementChild.lastElementChild
```

### [The sibling question](#the-sibling-question)

importance: 5

This task tests the difference between “all nodes” and “elements only”. Two yes/no questions about siblings.

If `elem` – is an arbitrary DOM element node…

- Is it true that `elem.lastChild.nextSibling` is always `null`?
- Is it true that `elem.children[0].previousSibling` is always `null` ?

solution

1. Yes, true. The element `elem.lastChild` is always the last one, it has no `nextSibling`.
2. No, wrong, because `elem.children[0]` is the first child *among elements*. But there may exist non-element nodes before it. So `previousSibling` may be a text node.

Please note: for both cases if there are no children, then there will be an error.

If there are no children, `elem.lastChild` is `null`, so we can’t access `elem.lastChild.nextSibling`. And the collection `elem.children` is empty (like an empty array `[]`).

### [Select all diagonal cells](#select-all-diagonal-cells)

importance: 5

This task practices the table shortcuts from the section above. You’ll paint the table’s diagonal in red.

Write the code to paint all diagonal table cells in red.

You’ll need to get all diagonal `<td>` from the `<table>` and paint them using the code:

```
// td should be the reference to the table cell
td.style.backgroundColor = 'red';
```

The result should be:

[Open a sandbox for the task.](https://plnkr.co/edit/2AOS4aj5TiW1oD5J?p=preview)

solution

We’ll be using `rows` and `cells` properties to access diagonal table cells.

[Open the solution in a sandbox.](https://plnkr.co/edit/z8AeflcSowLaF4WF?p=preview)