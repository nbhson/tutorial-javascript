# Custom elements

> Source: [https://javascript.info/custom-elements](https://javascript.info/custom-elements)

<!-- fetched: 2026-09-14 -->

HTML has many ready-made tags. But the list is not endless. There is no `<easy-tabs>` or `<sliding-carousel>`.

Custom elements fix this. We describe an element with our own class. The class gives it methods, properties, and events. After that, we can use the new tag like any built-in tag.

Think of it like installing a new app on your phone: the phone works fine by default, but a new app adds new abilities.

There are two kinds of custom elements:

1. **Autonomous custom elements** – “all-new” elements, extending the abstract `HTMLElement` class.
2. **Customized built-in elements** – extending built-in elements, like a customized button, based on `HTMLButtonElement` etc.

A simple picture: autonomous means building a new tool from scratch. Customized built-in means upgrading a tool you already own, like adding a better handle to your existing hammer.

First we’ll cover autonomous elements, and then move to customized built-in ones.

To create a custom element, we need to tell the browser several details about it: how to show it, what to do when the element is added or removed to page, etc.

That’s done by making a class with special methods. Think of these methods as a checklist the browser reads: “what to do when you meet this tag?”.

Here’s a sketch with the full list:

```
class MyElement extends HTMLElement {
  constructor() {
    super();
    // element created
  }

  connectedCallback() {
    // browser calls this method when the element is added to the document
    // (can be called many times if an element is repeatedly added/removed)
  }

  disconnectedCallback() {
    // browser calls this method when the element is removed from the document
    // (can be called many times if an element is repeatedly added/removed)
  }

  static get observedAttributes() {
    return [/* array of attribute names to monitor for changes */];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    // called when one of attributes listed above is modified
  }

  adoptedCallback() {
    // called when the element is moved to a new document
    // (happens in document.adoptNode, very rarely used)
  }

  // there can be other element methods and properties
}
```

After that, we need to register the element:

```
// let the browser know that <my-element> is served by our new class
customElements.define("my-element", MyElement);
```

Now the browser knows the tag `<my-element>`. It creates an instance of `MyElement` for each one, and calls the methods listed above. We can also make one in JavaScript with `document.createElement('my-element')`.

Custom element name must contain a hyphen `-`

Custom element name must have a hyphen `-`, e.g. `my-element` and `super-button` are valid names, but `myelement` is not.

That’s to ensure that there are no name conflicts between built-in and custom HTML elements.

It works like a surname rule. Two people named “Nguyen” can live apart, but everyone in one family list must share it. The hyphen marks a tag as “custom”, so it can never clash with a built-in tag.

> **One-line summary:** A custom element is just a class with optional callback methods, registered via `customElements.define`, and its tag name must contain a hyphen.

Custom element name must contain a hyphen `-`

Custom element name must have a hyphen `-`, e.g. `my-element` and `super-button` are valid names, but `myelement` is not.

That’s to ensure that there are no name conflicts between built-in and custom HTML elements.

## [Example: “time-formatted”](#example-time-formatted)

Let’s build something real. This section shows a full custom element in action.

HTML already has a `<time>` element for dates and times. But it does no formatting by itself. It is like a plain notebook that stores a number, but never writes it nicely for you.

Let’s create `<time-formatted>` element that displays the time in a nice, language-aware format:

```
<script>
class TimeFormatted extends HTMLElement { // (1)

  connectedCallback() {
    let date = new Date(this.getAttribute('datetime') || Date.now());

    this.innerHTML = new Intl.DateTimeFormat("default", {
      year: this.getAttribute('year') || undefined,
      month: this.getAttribute('month') || undefined,
      day: this.getAttribute('day') || undefined,
      hour: this.getAttribute('hour') || undefined,
      minute: this.getAttribute('minute') || undefined,
      second: this.getAttribute('second') || undefined,
      timeZoneName: this.getAttribute('time-zone-name') || undefined,
    }).format(date);
  }

}

customElements.define("time-formatted", TimeFormatted); // (2)
</script>

<!-- (3) -->
<time-formatted datetime="2019-12-01"
  year="numeric" month="long" day="numeric"
  hour="numeric" minute="numeric" second="numeric"
  time-zone-name="short"
></time-formatted>
```

1. The class has only one method `connectedCallback()` – the browser calls it when `<time-formatted>` element is added to page (or when HTML parser detects it), and it uses the built-in [Intl.DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat) data formatter, well-supported across the browsers, to show a nicely formatted time.
2. We need to register our new element by `customElements.define(tag, class)`.
3. And then we can use it everywhere.

`Intl.DateTimeFormat` is a built-in “translator” for dates. Give it a date and options, and it prints “December 1, 2019” in the reader’s language. No external library needed.

Custom elements upgrade

If the browser encounters any `<time-formatted>` elements before `customElements.define`, that’s not an error. But the element is yet unknown, just like any non-standard tag.

Picture a restaurant getting an order for a dish that is not on the menu yet. It doesn’t crash. It just waits until the chef adds the recipe.

Such “undefined” elements can be styled with CSS selector `:not(:defined)`.

When `customElement.define` is called, they are “upgraded”: a new instance of `TimeFormatted`
is created for each, and `connectedCallback` is called. They become `:defined`.

To get the information about custom elements, there are methods:

- `customElements.get(name)` – returns the class for a custom element with the given `name`,
- `customElements.whenDefined(name)` – returns a promise that resolves (without value) when a custom element with the given `name` becomes defined.

> **One-line summary:** Elements found before `define` are inert placeholders; once defined they get “upgraded”, and `customElements.get`/`whenDefined` let you check that state.

Rendering in `connectedCallback`, not in `constructor`

In the example above, element content is rendered (created) in `connectedCallback`.

Why not in the `constructor`?

The reason is simple: when `constructor` is called, it’s yet too early. The element is created, but the browser did not yet process/assign attributes at this stage: calls to `getAttribute` would return `null`. So we can’t really render there.

It is like decorating a cake before it comes out of the oven. Wait until it exists fully, then decorate.

Besides, if you think about it, that’s better performance-wise – to delay the work until it’s really needed.

The `connectedCallback` triggers when the element is added to the document. Not just appended to another element as a child, but actually becomes a part of the page. So we can build detached DOM, create elements and prepare them for later use. They will only be actually rendered when they make it into the page.

> **One-line summary:** Render in `connectedCallback`, because in the `constructor` attributes are not assigned yet and any work there may be wasted.

## [Observing attributes](#observing-attributes)

This section makes the element respond to attribute changes — a normal expectation for any HTML element.

In the current implementation of `<time-formatted>`, after the element is rendered, further attribute changes don’t have any effect. That’s strange for an HTML element. Usually, when we change an attribute, like `a.href`, we expect the change to be immediately visible. So let’s fix this.

We can observe attributes by providing their list in `observedAttributes()` static getter. For such attributes, `attributeChangedCallback` is called when they are modified. It doesn’t trigger for other, unlisted attributes (that’s for performance reasons).

The list is a “watchlist”, like CCTV cameras installed only on chosen doors. Attributes on the watchlist trigger the callback; the rest stay unwatched to save effort.

Here’s a new `<time-formatted>`, that auto-updates when attributes change:

```
<script>
class TimeFormatted extends HTMLElement {

  render() { // (1)
    let date = new Date(this.getAttribute('datetime') || Date.now());

    this.innerHTML = new Intl.DateTimeFormat("default", {
      year: this.getAttribute('year') || undefined,
      month: this.getAttribute('month') || undefined,
      day: this.getAttribute('day') || undefined,
      hour: this.getAttribute('hour') || undefined,
      minute: this.getAttribute('minute') || undefined,
      second: this.getAttribute('second') || undefined,
      timeZoneName: this.getAttribute('time-zone-name') || undefined,
    }).format(date);
  }

  connectedCallback() { // (2)
    if (!this.rendered) {
      this.render();
      this.rendered = true;
    }
  }

  static get observedAttributes() { // (3)
    return ['datetime', 'year', 'month', 'day', 'hour', 'minute', 'second', 'time-zone-name'];
  }

  attributeChangedCallback(name, oldValue, newValue) { // (4)
    this.render();
  }

}

customElements.define("time-formatted", TimeFormatted);
</script>

<time-formatted id="elem" hour="numeric" minute="numeric" second="numeric"></time-formatted>

<script>
setInterval(() => elem.setAttribute('datetime', new Date()), 1000); // (5)
</script>
```

1. The rendering logic is moved to `render()` helper method.
2. We call it once when the element is inserted into page.
3. For a change of an attribute, listed in `observedAttributes()`, `attributeChangedCallback` triggers.
4. …and re-renders the element.
5. At the end, we can easily make a live timer.

> **One-line summary:** Put attribute names in `observedAttributes()` and the browser will call `attributeChangedCallback` — and re-render — every time one of them changes.

## [Rendering order](#rendering-order)

This section explains a timing trap: parents are always built before children, and callbacks run during that build.

When HTML parser builds the DOM, elements are processed one after another, parents before children. E.g. if we have `<outer><inner></inner></outer>`, then `<outer>` element is created and connected to DOM first, and then `<inner>`.

It is like assembling furniture: the cabinet frame is set up before the shelves go inside.

That leads to important consequences for custom elements.

For example, if a custom element tries to access `innerHTML` in `connectedCallback`, it gets nothing:

```
<script>
customElements.define('user-info', class extends HTMLElement {

  connectedCallback() {
    alert(this.innerHTML); // empty (*)
  }

});
</script>

<user-info>John</user-info>
```

If you run it, the `alert` is empty.

That’s exactly because there are no children on that stage, the DOM is unfinished. HTML parser connected the custom element `<user-info>`, and is going to proceed to its children, but just didn’t yet.

If we’d like to pass information to custom element, we can use attributes. They are available immediately.

Or, if we really need the children, we can defer access to them with zero-delay `setTimeout`.

`setTimeout(..., 0)` means: “run this later, when the current work is done”. The parser finishes its job first, then our code runs.

This works:

```
<script>
customElements.define('user-info', class extends HTMLElement {

  connectedCallback() {
    setTimeout(() => alert(this.innerHTML)); // John (*)
  }

});
</script>

<user-info>John</user-info>
```

Now the `alert` in line `(*)` shows “John”, as we run it asynchronously, after the HTML parsing is complete. We can process children if needed and finish the initialization.

On the other hand, this solution is also not perfect. If nested custom elements also use `setTimeout` to initialize themselves, then they queue up: the outer `setTimeout` triggers first, and then the inner one.

So the outer element finishes the initialization before the inner one.

Think of a line at a single cashier: the outer element joins the queue first, so it is served first too.

Let’s demonstrate that on example:

```
<script>
customElements.define('user-info', class extends HTMLElement {
  connectedCallback() {
    alert(`${this.id} connected.`);
    setTimeout(() => alert(`${this.id} initialized.`));
  }
});
</script>

<user-info id="outer">
  <user-info id="inner"></user-info>
</user-info>
```

Output order:

1. outer connected.
2. inner connected.
3. outer initialized.
4. inner initialized.

We can clearly see that the outer element finishes initialization `(3)` before the inner one `(4)`.

There’s no built-in callback that triggers after nested elements are ready. If needed, we can implement such thing on our own. For instance, inner elements can dispatch events like `initialized`, and outer ones can listen and react on them.

> **One-line summary:** Parents are connected before children, so `innerHTML` is empty in `connectedCallback`; use attributes immediately or `setTimeout(..., 0)` — which still inits outer elements first.

## [Customized built-in elements](#customized-built-in-elements)

This section covers the second kind of custom element: upgrading a tag that already exists.

New elements that we create, such as `<time-formatted>`, don’t have any associated semantics. They are unknown to search engines, and accessibility devices can’t handle them.

But such things can be important. E.g, a search engine would be interested to know that we actually show a time. And if we’re making a special kind of button, why not reuse the existing `<button>` functionality?

“Semantics” means meaning. To a search engine or a screen reader, `<time-formatted>` is just a strange word. A real `<button>`, in contrast, announces itself: “I am clickable, I can be disabled”. Starting from a built-in element is like renovating a house with water and electricity already installed, instead of building on an empty lot.

We can extend and customize built-in HTML elements by inheriting from their classes.

For example, buttons are instances of `HTMLButtonElement`, let’s build upon it.

1. Extend `HTMLButtonElement` with our class:

   ```
   class HelloButton extends HTMLButtonElement { /* custom element methods */ }
   ```
2. Provide the third argument to `customElements.define`, that specifies the tag:

   ```
   customElements.define('hello-button', HelloButton, {extends: 'button'});
   ```

   There may be different tags that share the same DOM-class, that’s why specifying `extends` is needed.
3. At the end, to use our custom element, insert a regular `<button>` tag, but add `is="hello-button"` to it:

   ```
   <button is="hello-button">...</button>
   ```

Here’s a full example:

```
<script>
// The button that says "hello" on click
class HelloButton extends HTMLButtonElement {
  constructor() {
    super();
    this.addEventListener('click', () => alert("Hello!"));
  }
}

customElements.define('hello-button', HelloButton, {extends: 'button'});
</script>

<button is="hello-button">Click me</button>

<button is="hello-button" disabled>Disabled</button>
```

Our new button extends the built-in one. So it keeps the same styles and standard features like `disabled` attribute.

> **One-line summary:** Inherit from the built-in class, pass `{extends: 'tag'}` to `define`, and use the tag with `is="..."` to keep all built-in behavior.

## [References](#references)

- HTML Living Standard: <https://html.spec.whatwg.org/#custom-elements>.
- Compatiblity: <https://caniuse.com/#feat=custom-elementsv1>.

## [Summary](#summary)

Quick recap with the two recipes side by side.

Custom elements can be of two types:

1. “Autonomous” – new tags, extending `HTMLElement`.

   Definition scheme:

   ```
   class MyElement extends HTMLElement {
     constructor() { super(); /* ... */ }
     connectedCallback() { /* ... */ }
     disconnectedCallback() { /* ... */  }
     static get observedAttributes() { return [/* ... */]; }
     attributeChangedCallback(name, oldValue, newValue) { /* ... */ }
     adoptedCallback() { /* ... */ }
    }
   customElements.define('my-element', MyElement);
   /* <my-element> */
   ```
2. “Customized built-in elements” – extensions of existing elements.

   Requires one more `.define` argument, and `is="..."` in HTML:

   ```
   class MyButton extends HTMLButtonElement { /*...*/ }
   customElements.define('my-button', MyElement, {extends: 'button'});
   /* <button is="my-button"> */
   ```

Custom elements are well-supported among browsers. There’s a polyfill <https://github.com/webcomponents/polyfills/tree/master/packages/webcomponentsjs>.

A polyfill is a “patch kit” for old browsers: it adds missing features in JavaScript, so your code runs even where support is missing.

> **One-line summary:** Two recipes: extend `HTMLElement` for a brand-new tag, or extend a built-in class with `{extends: ...}` + `is="..."` to upgrade an existing one.

---

---

## Tasks

## [Tasks](#tasks)

### [Live timer element](#live-timer-element)

Here is a practice task. It combines everything above: callbacks, attributes, and custom events.

We already have `<time-formatted>` element to show a nicely formatted time.

Create `<live-timer>` element to show the current time:

1. It should use `<time-formatted>` internally, not duplicate its functionality.
2. Ticks (updates) every second.
3. For every tick, a custom event named `tick` should be generated, with the current date in `event.detail` (see chapter [Dispatching custom events](/dispatch-events)).

Usage:

```
<live-timer id="elem"></live-timer>

<script>
  elem.addEventListener('tick', event => console.log(event.detail));
</script>
```

Demo:

[Open a sandbox for the task.](https://plnkr.co/edit/SiC4UP2HxHDnkHtL?p=preview)

solution

Please note:

1. We clear `setInterval` timer when the element is removed from the document. That’s important, otherwise it continues ticking even if not needed any more. And the browser can’t clear the memory from this element and referenced by it.
2. We can access current date as `elem.date` property. All class methods and properties are naturally element methods and properties.

The first note is about a leak: a timer that keeps running is like an alarm clock ringing after everyone left the room. Clean it up in `disconnectedCallback`.

[Open the solution in a sandbox.](https://plnkr.co/edit/0gsHybZRfaKxKkOm?p=preview)

> **One-line summary:** Reuse `<time-formatted>` inside, tick every second with `setInterval`, fire a `tick` event — and clear the timer on removal.