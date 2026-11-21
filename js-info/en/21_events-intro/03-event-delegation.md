# Event delegation

> Source: [https://javascript.info/event-delegation](https://javascript.info/event-delegation)

<!-- fetched: 2026-09-14 -->

This article covers one of the most powerful event-handling patterns: *event delegation*. It lets you attach one handler instead of hundreds.

Capturing and bubbling are what make this pattern possible.

The idea is simple — like a company switchboard: instead of a separate hotline per employee, everyone shares one number. If we have many elements handled in a similar way, instead of assigning a handler to each of them, we put a single handler on their common ancestor.

In the handler, we get `event.target` to see where the event actually happened, and handle it.

Let’s see an example: the [Ba-Gua diagram](http://en.wikipedia.org/wiki/Ba_gua), reflecting the ancient Chinese philosophy.

Here it is:

The HTML is like this:

```
<table>
  <tr>
    <th colspan="3"><em>Bagua</em> Chart: Direction, Element, Color, Meaning</th>
  </tr>
  <tr>
    <td class="nw"><strong>Northwest</strong><br>Metal<br>Silver<br>Elders</td>
    <td class="n">...</td>
    <td class="ne">...</td>
  </tr>
  <tr>...2 more lines of this kind...</tr>
  <tr>...2 more lines of this kind...</tr>
</table>
```

The table has 9 cells, but it could be 99 or 9999 — doesn’t matter.

**Our task is to highlight a cell `<td>` on click.**

Instead of assigning an `onclick` handler to each `<td>` (there can be many), we set up the “catch-all” handler on the `<table>` element. Like a lobby receptionist: instead of guarding every room, stand in one spot and ask where each visitor wants to go.

It will use `event.target` to get the clicked element and highlight it.

The code:

```
let selectedTd;

table.onclick = function(event) {
  let target = event.target; // where was the click?

  if (target.tagName != 'TD') return; // not on TD? Then we're not interested

  highlight(target); // highlight it
};

function highlight(td) {
  if (selectedTd) { // remove the existing highlight if any
    selectedTd.classList.remove('highlight');
  }
  selectedTd = td;
  selectedTd.classList.add('highlight'); // highlight the new td
}
```

Such code doesn’t care how many cells the table has. We can add/remove `<td>` dynamically at any time, and the highlighting still works.

Still, there’s a drawback.

The click may happen not on the `<td>` itself, but inside it.

In our case, looking inside the HTML, we can see nested tags inside `<td>`, like `<strong>`:

```
<td>
  <strong>Northwest</strong>
  ...
</td>
```

Naturally, if a click happens on that `<strong>`, it becomes the value of `event.target`.

![](/article/event-delegation/bagua-bubble.svg)

In the `table.onclick` handler, we should take that `event.target` and figure out whether the click was inside a `<td>`.

Here’s the improved code:

```
table.onclick = function(event) {
  let td = event.target.closest('td'); // (1)

  if (!td) return; // (2)

  if (!table.contains(td)) return; // (3)

  highlight(td); // (4)
};
```

Explanations:

1. The method `elem.closest(selector)` returns the nearest ancestor that matches the selector. Here we look for a `<td>` on the way up from the source element — like asking “which table group are you sitting with?” to find the right one.
2. If `event.target` is not inside any `<td>`, the call returns immediately, as there’s nothing to do.
3. With nested tables, `event.target` may be a `<td>` that belongs to another table. So we check whether it’s actually *our table’s* `<td>`.
4. And, if so, highlight it.

As a result, we get fast, efficient highlighting code that doesn’t care about the total number of `<td>` in the table.

> **One-line summary:** Put one handler on the common ancestor, use `event.target` (with `closest`) to find the real element inside, then handle it.

## [Delegation example: actions in markup](#delegation-example-actions-in-markup)

This section shows another use of delegation: wiring up actions in markup with attributes, instead of assigning handlers per button.

There are other uses for event delegation.

Let’s say we want a menu with buttons “Save”, “Load”, “Search” and so on. And there’s an object with methods `save`, `load`, `search`… How to match them up?

The first idea may be to assign a separate handler to each button. But there’s a more elegant solution: add a handler for the whole menu, plus `data-action` attributes on the buttons to say which method to call:

```
<button data-action="save">Click to Save</button>
```

The handler reads the attribute and executes the method. Take a look at the working example:

```
<div id="menu">
  <button data-action="save">Save</button>
  <button data-action="load">Load</button>
  <button data-action="search">Search</button>
</div>

<script>
  class Menu {
    constructor(elem) {
      this._elem = elem;
      elem.onclick = this.onClick.bind(this); // (*)
    }

    save() {
      alert('saving');
    }

    load() {
      alert('loading');
    }

    search() {
      alert('searching');
    }

    onClick(event) {
      let action = event.target.dataset.action;
      if (action) {
        this[action]();
      }
    };
  }

  new Menu(menu);
</script>
```

Please note that `this.onClick` is bound to `this` at `(*)`. That’s important: otherwise `this` inside it would reference the DOM element (`elem`), not the `Menu` object, and `this[action]` wouldn’t work as needed.

So, what advantages does delegation give us here?

- No need to write code assigning a handler to each button. Just make a method and put it in the markup.
- The HTML structure is flexible: we can add/remove buttons at any time.

We could also use classes `.action-save`, `.action-load`, but the `data-action` attribute is better semantically. And we can use it in CSS rules too.

> **One-line summary:** Put the action name into `data-action` in markup, and one handler reads it and calls the right method.

## [The “behavior” pattern](#the-behavior-pattern)

This section introduces the “behavior” pattern: writing behaviors into HTML attributes so the whole page shares them without extra JS.

We can also use event delegation to add “behaviors” to elements *declaratively*, with special attributes and classes.

The pattern has two parts:

1. We add a custom attribute to an element describing its behavior.
2. A document-wide handler tracks events, and if an event happens on an attributed element, it performs the action.

> **One-line summary:** The behavior pattern = describe a behavior with an HTML attribute + one document-wide handler that executes it.

### [Behavior: Counter](#behavior-counter)

First example: the `data-counter` attribute adds the behavior “increase value on click” to buttons. Think of it as sticking a “click to add one” label on a button — whoever gets the label gets the job.

```
Counter: <input type="button" value="1" data-counter>
One more counter: <input type="button" value="2" data-counter>

<script>
  document.addEventListener('click', function(event) {

    if (event.target.dataset.counter != undefined) { // if the attribute exists...
      event.target.value++;
    }

  });
</script>
```

If we click a button, its value increases. The buttons aren’t the point — the general approach is.

There can be as many `data-counter` attributes as we want. We can add new ones to the HTML at any moment. With event delegation, we “extended” HTML: added an attribute describing a new behavior.

For document-level handlers – always `addEventListener`

When assigning an event handler to the `document` object, always use `addEventListener`, not `document.on<event>`. The latter causes conflicts: new handlers overwrite old ones.

In real projects, it’s normal to have many handlers on `document`, set by different parts of the code.

> **One-line summary:** The `data-counter` attribute plus one listener on `document` makes any labeled button count clicks.

### [Behavior: Toggler](#behavior-toggler)

One more behavior example: a click on an element with the `data-toggle-id` attribute shows/hides the element with the given `id`. Like a light switch labeled with the room name.

```
<button data-toggle-id="subscribe-mail">
  Show the subscription form
</button>

<form id="subscribe-mail" hidden>
  Your mail: <input type="email">
</form>

<script>
  document.addEventListener('click', function(event) {
    let id = event.target.dataset.toggleId;
    if (!id) return;

    let elem = document.getElementById(id);

    elem.hidden = !elem.hidden;
  });
</script>
```

Let’s recap what we did. Now, to add toggling to an element, there’s no need to know JavaScript — just use the `data-toggle-id` attribute.

That’s really convenient: no need to write JavaScript for every such element. Just use the behavior. The document-level handler makes it work for any element on the page.

We can combine multiple behaviors on a single element as well.

The “behavior” pattern can replace little mini-fragments of JavaScript.

> **One-line summary:** With `data-toggle-id` and one shared listener, any button can show/hide its target without extra JS.

## [Summary](#summary)

This section boils event delegation down to a 3-step algorithm, plus its pros and cons.

Event delegation is really cool! It’s one of the most helpful patterns for DOM events.

It’s often used to add the same handling to many similar elements, but not only for that.

The algorithm:

1. Put a single handler on the container.
2. In the handler, check the source element `event.target`.
3. If the event happened inside an element we care about, handle it.

Benefits:

- Simplifies initialization and saves memory: no need to add many handlers.
- Less code: adding or removing elements doesn’t require adding/removing handlers.
- DOM modifications: we can mass add/remove elements with `innerHTML` and the like.

Delegation has its limitations, of course:

- First, the event must bubble. Some events don’t. Also, low-level handlers should not use `event.stopPropagation()`.
- Second, delegation may add CPU load: the container-level handler reacts to events anywhere in the container, whether we care or not. Usually the load is negligible.

> **One-line summary:** Event delegation = 1 handler on the parent + checking `event.target`: less code that adapts to DOM changes, at the cost of needing bubbling and a bit of CPU.

---

---

## Tasks

## [Tasks](#tasks)

### [Hide messages with delegation](#hide-messages-with-delegation)

importance: 5

This task practices delegation for real: a delete button shared through one listener.

There’s a list of messages with removal buttons `[x]`. Make the buttons work.

Like this:

P.S. There should be only one event listener on the container, using event delegation.

[Open a sandbox for the task.](https://plnkr.co/edit/DAtj1Sf3roead0td?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/4lxsl5ZY8rW2kT0s?p=preview)

> **One-line summary:** One listener on the container, check whether `event.target` is an `[x]` button, then hide the parent message.

### [Tree menu](#tree-menu)

importance: 5

This task builds a collapse/expand tree with exactly one delegated handler.

Create a tree that shows/hides node children on click:

Requirements:

- Only one event handler (use delegation).
- A click outside the node title (on empty space) should do nothing.

[Open a sandbox for the task.](https://plnkr.co/edit/w3HHOacWRFRmWmfD?p=preview)

solution

The solution has two parts.

1. Wrap every tree node title into a `<span>`. Then we can CSS-style them on `:hover` and handle clicks exactly on the text, because the `<span>` width is exactly the text width (unlike without it).
2. Set a handler on the `tree` root node and handle clicks on those `<span>` titles.

[Open the solution in a sandbox.](https://plnkr.co/edit/YoJ5i6rY45o7oaXk?p=preview)

> **One-line summary:** Wrap titles in `<span>` to know exactly what was clicked, then one handler on the tree root toggles branches.

### [Sortable table](#sortable-table)

importance: 4

This task combines `data-*` attributes with delegation: click a header to sort the column.

Make the table sortable: clicks on `<th>` elements should sort it by the corresponding column.

Each `<th>` has the type in the attribute, like this:

```
<table id="grid">
  <thead>
    <tr>
      <th data-type="number">Age</th>
      <th data-type="string">Name</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>5</td>
      <td>John</td>
    </tr>
    <tr>
      <td>10</td>
      <td>Ann</td>
    </tr>
    ...
  </tbody>
</table>
```

In the example above, the first column has numbers and the second one has strings. The sorting function should handle both types.

Only `"string"` and `"number"` types need to be supported.

The working example:

P.S. The table can be big, with any number of rows and columns.

[Open a sandbox for the task.](https://plnkr.co/edit/pfEuFs8BE2Sw3Iw9?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/QRZyAxlQ8rEy1YMn?p=preview)

> **One-line summary:** Read the `data-type` of the clicked `<th>`, then sort the `tbody` as numbers or strings accordingly.

### [Tooltip behavior](#tooltip-behavior)

importance: 5

The final task pulls everything together: a page-wide tooltip via delegation with `mouseover`/`mouseout`.

Create JS-code for the tooltip behavior.

When the mouse comes over an element with `data-tooltip`, the tooltip appears over it; when the mouse leaves, it hides.

An example of annotated HTML:

```
<button data-tooltip="the tooltip is longer than the element">Short button</button>
<button data-tooltip="HTML<br>tooltip">One more button</button>
```

Should work like this:

In this task, assume all elements with `data-tooltip` have only text inside. No nested tags (yet).

Details:

- The distance between the element and the tooltip should be `5px`.
- The tooltip should be centered relative to the element, if possible.
- The tooltip should not cross the window edges. Normally it goes above the element; if the element is at the page top with no space, then below it.
- The tooltip content is given in the `data-tooltip` attribute. It can be arbitrary HTML.

You’ll need two events here:

- `mouseover` triggers when a pointer comes over an element.
- `mouseout` triggers when a pointer leaves an element.

Please use event delegation: set up two handlers on `document` to track all “overs” and “outs” of elements with `data-tooltip` and manage the tooltip from there.

Once implemented, even people unfamiliar with JavaScript can add annotated elements.

P.S. Only one tooltip may show at a time.

[Open a sandbox for the task.](https://plnkr.co/edit/h6G2YUWOGQHhcHVO?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/s8bChzqdT2cphbpW?p=preview)

> **One-line summary:** Two `mouseover`/`mouseout` listeners on `document` plus reading `data-tooltip` is all it takes to power tooltips site-wide.