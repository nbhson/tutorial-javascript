# Shadow DOM slots, composition

> Source: [https://javascript.info/slots-composition](https://javascript.info/slots-composition)

<!-- fetched: 2026-09-14 -->

Many types of components, such as tabs, menus, image galleries, and so on, need the content to render.

Just like the built-in browser `<select>` expects `<option>` items, our `<custom-tabs>` may expect the actual tab content to be passed. And a `<custom-menu>` may expect menu items.

The code that makes use of `<custom-menu>` can look like this:

```
<custom-menu>
  <title>Candy menu</title>
  <item>Lollipop</item>
  <item>Fruit Toast</item>
  <item>Cup Cake</item>
</custom-menu>
```

…Then our component should render it properly, as a nice menu with given title and items, handle menu events, etc.

How to implement it?

We could try to analyze the element content and dynamically copy-rearrange DOM nodes. Possible, but there's a catch: if we move elements into shadow DOM, CSS styles from the document no longer apply there, so the visual styling may be lost. And it takes some coding, too.

Luckily, we don't have to. Shadow DOM supports `<slot>` elements. Think of a slot as an empty socket in a power strip: whatever plug (element) from the light DOM matches it, the browser plugs it in automatically.

## [Named slots](#named-slots)

This section shows slots in action with a simple example. It's the core mechanic of "filling" a component with outside content.

Here, `<user-card>` shadow DOM provides two slots, filled from light DOM:

```
<script>
customElements.define('user-card', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `
      <div>Name:
        <slot name="username"></slot>
      </div>
      <div>Birthday:
        <slot name="birthday"></slot>
      </div>
    `;
  }
});
</script>

<user-card>
  <span slot="username">John Smith</span>
  <span slot="birthday">01.01.2001</span>
</user-card>
```

In the shadow DOM, `<slot name="X">` defines an "insertion point" — a place where elements with `slot="X"` are rendered. Like a reserved parking spot: only cars with that exact permit park there.

Then the browser performs "composition": it takes elements from the light DOM and renders them in the corresponding slots of the shadow DOM. In the end, we get exactly what we want — a component that can be filled with data.

Here’s the DOM structure after the script, not taking composition into account:

```
<user-card>
  #shadow-root
    <div>Name:
      <slot name="username"></slot>
    </div>
    <div>Birthday:
      <slot name="birthday"></slot>
    </div>
  <span slot="username">John Smith</span>
  <span slot="birthday">01.01.2001</span>
</user-card>
```

We created the shadow DOM, so here it is, under `#shadow-root`. Now the element has both light and shadow DOM.

For rendering, for each `<slot name="...">` in shadow DOM, the browser looks for `slot="..."` with the same name in the light DOM. Those elements get rendered inside the slots:

![](/article/slots-composition/shadow-dom-user-card.svg)

The result is called “flattened” DOM:

```
<user-card>
  #shadow-root
    <div>Name:
      <slot name="username">
        <!-- slotted element is inserted into the slot -->
        <span slot="username">John Smith</span>
      </slot>
    </div>
    <div>Birthday:
      <slot name="birthday">
        <span slot="birthday">01.01.2001</span>
      </slot>
    </div>
</user-card>
```

…But the flattened DOM exists only for rendering and event-handling purposes. It's kind of "virtual". That's how things are shown. The nodes in the document are actually not moved around!

You can easily check this by running `querySelectorAll`: the nodes are still at their original places.

```
// light DOM <span> nodes are still at the same place, under `<user-card>`
alert( document.querySelectorAll('user-card span').length ); // 2
```

So, the flattened DOM is derived from shadow DOM by inserting slots. The browser renders it and uses it for style inheritance and event propagation (more about that later). But JavaScript still sees the document "as is", before flattening.

> **One-line summary:** A named slot `<slot name="X">` is an insertion point where light DOM elements marked `slot="X"` get rendered — but only for display; the real DOM never moves.

Only top-level children may have slot=“…” attribute

The `slot="..."` attribute only works for direct children of the shadow host (in our example, the `<user-card>` element). For nested elements, it's ignored.

For example, the second `<span>` here is ignored (as it's not a top-level child of `<user-card>`):

```
<user-card>
  <span slot="username">John Smith</span>
  <div>
    <!-- invalid slot, must be direct child of user-card -->
    <span slot="birthday">01.01.2001</span>
  </div>
</user-card>
```

If there are multiple elements in light DOM with the same slot name, they are appended into the slot, one after another — like several letters addressed to the same mailbox.

For example, this:

```
<user-card>
  <span slot="username">John</span>
  <span slot="username">Smith</span>
</user-card>
```

Gives this flattened DOM with two elements in `<slot name="username">`:

```
<user-card>
  #shadow-root
    <div>Name:
      <slot name="username">
        <span slot="username">John</span>
        <span slot="username">Smith</span>
      </slot>
    </div>
    <div>Birthday:
      <slot name="birthday"></slot>
    </div>
</user-card>
```

## [Slot fallback content](#slot-fallback-content)

This section shows how to give a slot a "default" value. Handy when the outside code may or may not provide something.

If we put something inside a `<slot>`, it becomes the fallback, "default" content. The browser shows it if there's no corresponding filler in light DOM.

For example, in this piece of shadow DOM, `Anonymous` renders if there's no `slot="username"` in light DOM.

```
<div>Name:
  <slot name="username">Anonymous</slot>
</div>
```

> **One-line summary:** Content written inside `<slot>...</slot>` is the fallback — shown only when the light DOM provides nothing for that slot.

## [Default slot: first unnamed](#default-slot-first-unnamed)

This section covers the "catch-all" slot: the first unnamed `<slot>` collects everything that has no assigned place.

The first `<slot>` in shadow DOM that doesn’t have a name is a “default” slot. It gets all nodes from the light DOM that aren’t slotted elsewhere.

For example, let’s add the default slot to our `<user-card>` that shows all unslotted information about the user:

```
<script>
customElements.define('user-card', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `
    <div>Name:
      <slot name="username"></slot>
    </div>
    <div>Birthday:
      <slot name="birthday"></slot>
    </div>
    <fieldset>
      <legend>Other information</legend>
      <slot></slot>
    </fieldset>
    `;
  }
});
</script>

<user-card>
  <div>I like to swim.</div>
  <span slot="username">John Smith</span>
  <span slot="birthday">01.01.2001</span>
  <div>...And play volleyball too!</div>
</user-card>
```

All the unslotted light DOM content gets into the “Other information” fieldset.

Elements are appended to a slot one after another, so both unslotted pieces of information end up in the default slot together.

The flattened DOM looks like this:

```
<user-card>
  #shadow-root
    <div>Name:
      <slot name="username">
        <span slot="username">John Smith</span>
      </slot>
    </div>
    <div>Birthday:
      <slot name="birthday">
        <span slot="birthday">01.01.2001</span>
      </slot>
    </div>
    <fieldset>
      <legend>Other information</legend>
      <slot>
        <div>I like to swim.</div>
        <div>...And play volleyball too!</div>
      </slot>
    </fieldset>
</user-card>
```

> **One-line summary:** The first unnamed `<slot>` is the default slot — it collects every light DOM node that has no `slot="..."` home of its own.

## [Menu example](#menu-example)

This section puts everything together into a working `<custom-menu>`. It's the practical payoff of all the slot theory above.

Now let’s back to `<custom-menu>`, mentioned at the beginning of the chapter.

We can use slots to distribute elements.

Here’s the markup for `<custom-menu>`:

```
<custom-menu>
  <span slot="title">Candy menu</span>
  <li slot="item">Lollipop</li>
  <li slot="item">Fruit Toast</li>
  <li slot="item">Cup Cake</li>
</custom-menu>
```

The shadow DOM template with proper slots:

```
<template id="tmpl">
  <style> /* menu styles */ </style>
  <div class="menu">
    <slot name="title"></slot>
    <ul><slot name="item"></slot></ul>
  </div>
</template>
```

1. `<span slot="title">` goes into `<slot name="title">`.
2. There are many `<li slot="item">` in the `<custom-menu>`, but only one `<slot name="item">` in the template. So all such `<li slot="item">` are appended to `<slot name="item">` one after another, thus forming the list.

The flattened DOM becomes:

```
<custom-menu>
  #shadow-root
    <style> /* menu styles */ </style>
    <div class="menu">
      <slot name="title">
        <span slot="title">Candy menu</span>
      </slot>
      <ul>
        <slot name="item">
          <li slot="item">Lollipop</li>
          <li slot="item">Fruit Toast</li>
          <li slot="item">Cup Cake</li>
        </slot>
      </ul>
    </div>
</custom-menu>
```

One might notice that, in a valid DOM, `<li>` must be a direct child of `<ul>`. But that’s the flattened DOM — it describes how the component is rendered, so such things happen naturally here.

We just need to add a `click` handler to open/close the list, and the `<custom-menu>` is ready:

```
customElements.define('custom-menu', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});

    // tmpl is the shadow DOM template (above)
    this.shadowRoot.append( tmpl.content.cloneNode(true) );

    // we can't select light DOM nodes, so let's handle clicks on the slot
    this.shadowRoot.querySelector('slot[name="title"]').onclick = () => {
      // open/close the menu
      this.shadowRoot.querySelector('.menu').classList.toggle('closed');
    };
  }
});
```

Here’s the full demo:

Of course, we can add more functionality to it: events, methods and so on.

> **One-line summary:** With a title slot plus an item slot, `<custom-menu>` assembles itself from outside markup — slots do the assembly work for free.

## [Updating slots](#updating-slots)

This section answers: what happens when the outside code adds or removes slotted elements later? Good news — the browser keeps up automatically.

What if the outer code wants to add/remove menu items dynamically?

**The browser monitors slots and updates the rendering if slotted elements are added/removed.**

Also, as light DOM nodes are not copied but just rendered in slots, changes inside them immediately become visible.

So we don’t have to do anything to update the rendering. But if the component code wants to know about slot changes, the `slotchange` event is available.

For example, here the menu item is inserted dynamically after 1 second, and the title changes after 2 seconds:

```
<custom-menu id="menu">
  <span slot="title">Candy menu</span>
</custom-menu>

<script>
customElements.define('custom-menu', class extends HTMLElement {
  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `<div class="menu">
      <slot name="title"></slot>
      <ul><slot name="item"></slot></ul>
    </div>`;

    // shadowRoot can't have event handlers, so using the first child
    this.shadowRoot.firstElementChild.addEventListener('slotchange',
      e => alert("slotchange: " + e.target.name)
    );
  }
});

setTimeout(() => {
  menu.insertAdjacentHTML('beforeEnd', '<li slot="item">Lollipop</li>')
}, 1000);

setTimeout(() => {
  menu.querySelector('[slot="title"]').innerHTML = "New menu";
}, 2000);
</script>
```

The menu rendering updates each time without our intervention.

There are two `slotchange` events here:

1. At initialization:

   `slotchange: title` triggers immediately, as the `slot="title"` from the light DOM gets into the corresponding slot.
2. After 1 second:

   `slotchange: item` triggers, when a new `<li slot="item">` is added.

Please note: there’s no `slotchange` event after 2 seconds, when the content of `slot="title"` is modified. That’s because there’s no slot change. We modify the content inside the slotted element — that's another thing entirely.

If we’d like to track internal modifications of light DOM from JavaScript, that’s also possible using a more generic mechanism: [MutationObserver](/mutation-observer).

> **One-line summary:** The browser re-renders slots automatically on add/remove; `slotchange` fires only when the slot's set of nodes changes, not when their inner content does.

## [Slot API](#slot-api)

This section lists the JavaScript methods for looking into slots — useful when a component needs to know exactly what it's showing.

Finally, let’s mention the slot-related JavaScript methods.

As we’ve seen before, JavaScript looks at the “real” DOM, without flattening. But if the shadow tree has `{mode: 'open'}`, we can figure out which elements are assigned to a slot and, vice-versa, which slot an element sits in:

- `node.assignedSlot` – returns the `<slot>` element that the `node` is assigned to.
- `slot.assignedNodes({flatten: true/false})` – DOM nodes, assigned to the slot. The `flatten` option is `false` by default. If explicitly set to `true`, then it looks more deeply into the flattened DOM, returning nested slots in case of nested components and the fallback content if no node assigned.
- `slot.assignedElements({flatten: true/false})` – DOM elements, assigned to the slot (same as above, but only element nodes).

These methods are useful when we need to not just show the slotted content, but also track it in JavaScript.

For example, if the `<custom-menu>` component wants to know what it shows, it could track `slotchange` and get the items from `slot.assignedElements`:

```
<custom-menu id="menu">
  <span slot="title">Candy menu</span>
  <li slot="item">Lollipop</li>
  <li slot="item">Fruit Toast</li>
</custom-menu>

<script>
customElements.define('custom-menu', class extends HTMLElement {
  items = []

  connectedCallback() {
    this.attachShadow({mode: 'open'});
    this.shadowRoot.innerHTML = `<div class="menu">
      <slot name="title"></slot>
      <ul><slot name="item"></slot></ul>
    </div>`;

    // triggers when slot content changes
    this.shadowRoot.firstElementChild.addEventListener('slotchange', e => {
      let slot = e.target;
      if (slot.name == 'item') {
        this.items = slot.assignedElements().map(elem => elem.textContent);
        alert("Items: " + this.items);
      }
    });
  }
});

// items update after 1 second
setTimeout(() => {
  menu.insertAdjacentHTML('beforeEnd', '<li slot="item">Cup Cake</li>')
}, 1000);
</script>
```

> **One-line summary:** `assignedSlot`, `assignedNodes()`, and `assignedElements()` are the two-way bridge between a node and its slot — JavaScript's window into the rendered content.

## [Summary](#summary)

Let's wrap up the whole chapter idea in plain words.

Usually, if an element has shadow DOM, then its light DOM is not displayed. Slots allow showing elements from light DOM in specified places of shadow DOM.

There are two kinds of slots:

- Named slots: `<slot name="X">...</slot>` – gets light children with `slot="X"`.
- Default slot: the first `<slot>` without a name (subsequent unnamed slots are ignored) – gets unslotted light children.
- If there are many elements for the same slot – they are appended one after another.
- The content of `<slot>` element is used as a fallback. It’s shown if there are no light children for the slot.

The process of rendering slotted elements inside their slots is called “composition”. The result is called a “flattened DOM”.

Composition does not really move nodes, from JavaScript point of view the DOM is still same.

JavaScript can access slots using methods:

- `slot.assignedNodes/Elements()` – returns nodes/elements inside the `slot`.
- `node.assignedSlot` – the reverse property, returns slot by a node.

If we’d like to know what we’re showing, we can track slot contents using:

- `slotchange` event – triggers the first time a slot is filled, and on any add/remove/replace operation of the slotted element, but not its children. The slot is `event.target`.
- [MutationObserver](/mutation-observer) to go deeper into slot content, watch changes inside it.

Now, as we know how to show elements from light DOM in shadow DOM, let’s see how to style them properly. The basic rule is that shadow elements are styled inside, and light elements – outside, but there are notable exceptions.

We’ll see the details in the next chapter.

> **One-line summary:** Slots bring light DOM content into shadow DOM for display (named slots by name, the first unnamed slot as catch-all, in-slot content as fallback) — without ever moving the real nodes.