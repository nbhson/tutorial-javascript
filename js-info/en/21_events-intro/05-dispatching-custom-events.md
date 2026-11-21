# Dispatching custom events

> Source: [https://javascript.info/dispatch-events](https://javascript.info/dispatch-events)

<!-- fetched: 2026-09-14 -->

We can not only assign handlers, but also generate events from JavaScript.

In plain words: besides "listening" for events, we can also build our own bell and ring it ourselves. This part explains why that ability is useful.

Custom events can be used to create “graphical components”. For instance, a root element of our own JS-based menu may trigger events telling what happens with the menu: `open` (menu open), `select` (an item is selected) and so on. Another code may listen for the events and observe what’s happening with the menu.

It’s like a shop bell above the door: whoever cares listens, the rest ignore it. Your menu rings `open`, interested code picks it up.

We can generate not only completely new events, that we invent for our own purposes, but also built-in ones, such as `click`, `mousedown` etc. That may be helpful for automated testing.

## [Event constructor](#event-constructor)

This section shows how to create an event object in code, before "ringing" it on an element.

Built-in event classes form a hierarchy, similar to DOM element classes. The root is the built-in [Event](https://dom.spec.whatwg.org/#events) class.

The hierarchy works like a family tree: `MouseEvent`, `KeyboardEvent`... are all descendants of the ancestor `Event`.

We can create `Event` objects like this:

```
let event = new Event(type[, options]);
```

Arguments:

- *type* – event type, a string like `"click"` or our own like `"my-event"`.
- *options* – the object with two optional properties:

  - `bubbles: true/false` – if `true`, then the event bubbles.
  - `cancelable: true/false` – if `true`, then the “default action” may be prevented. Later we’ll see what it means for custom events.

  By default both are false: `{bubbles: false, cancelable: false}`.

Think of the two flags as switches: `bubbles` decides whether the ring carries upward, `cancelable` decides whether a listener may "hang up" and stop the action.

> **One-line summary:** `new Event(type, options)` builds an event object with two key flags: `bubbles` (does it travel up?) and `cancelable` (can a listener cancel it?).

## [dispatchEvent](#dispatchevent)

This section shows how to "ring" the event you just created on a real element.

After an event object is created, we should “run” it on an element using the call `elem.dispatchEvent(event)`.

Imagine pressing your own doorbell: `dispatchEvent` is the finger that presses it.

Then handlers react on it as if it were a regular browser event. If the event was created with the `bubbles` flag, then it bubbles.

In the example below the `click` event is initiated in JavaScript. The handler works same way as if the button was clicked:

```
<button id="elem" onclick="alert('Click!');">Autoclick</button>

<script>
  let event = new Event("click");
  elem.dispatchEvent(event);
</script>
```

event.isTrusted

There is a way to tell a “real” user event from a script-generated one.

The property `event.isTrusted` is `true` for events that come from real user actions and `false` for script-generated events.

It’s like a delivery signature: a real hand signature (the user) differs from a machine-printed one (script). Note that `isTrusted` is read-only — it cannot be faked.

> **One-line summary:** `dispatchEvent` runs the event as if the browser produced it, and `event.isTrusted` reveals whether it was real or script-made.

## [Bubbling example](#bubbling-example)

This section builds a custom event that bubbles — audible from parent elements too.

We can create a bubbling event with the name `"hello"` and catch it on `document`.

All we need is to set `bubbles` to `true`:

```
<h1 id="elem">Hello from the script!</h1>

<script>
  // catch on document...
  document.addEventListener("hello", function(event) { // (1)
    alert("Hello from " + event.target.tagName); // Hello from H1
  });

  // ...dispatch on elem!
  let event = new Event("hello", {bubbles: true}); // (2)
  elem.dispatchEvent(event);

  // the handler on document will activate and display the message.

</script>
```

Notes:

1. We should use `addEventListener` for our custom events, because `on<event>` only exists for built-in events, `document.onhello` doesn’t work.
2. Must set `bubbles:true`, otherwise the event won’t bubble up.

The bubbling mechanics is the same for built-in (`click`) and custom (`hello`) events. There are also capturing and bubbling stages.

> **One-line summary:** With `bubbles: true`, a custom event bubbles just like a native one, but you must listen with `addEventListener`.

## [MouseEvent, KeyboardEvent and others](#mouseevent-keyboardevent-and-others)

This section is about specialized "bells": for mouse actions use the mouse bell, not the generic one.

Here’s a short list of classes for UI Events from the [UI Event specification](https://www.w3.org/TR/uievents):

- `UIEvent`
- `FocusEvent`
- `MouseEvent`
- `WheelEvent`
- `KeyboardEvent`
- …

We should use them instead of `new Event` if we want to create such events. For instance, `new MouseEvent("click")`.

The right constructor allows to specify standard properties for that type of event.

Like `clientX/clientY` for a mouse event:

```
let event = new MouseEvent("click", {
  bubbles: true,
  cancelable: true,
  clientX: 100,
  clientY: 100
});

alert(event.clientX); // 100
```

Please note: the generic `Event` constructor does not allow that.

Let’s try:

```
let event = new Event("click", {
  bubbles: true, // only bubbles and cancelable
  cancelable: true, // work in the Event constructor
  clientX: 100,
  clientY: 100
});

alert(event.clientX); // undefined, the unknown property is ignored!
```

Technically, we can work around that by assigning directly `event.clientX=100` after creation. So that’s a matter of convenience and following the rules. Browser-generated events always have the right type.

The full list of properties for different UI events is in the specification, for instance, [MouseEvent](https://www.w3.org/TR/uievents/#mouseevent).

> **One-line summary:** Use the matching constructor (like `MouseEvent`) to set type-specific properties; the generic `Event` silently ignores them.

## [Custom events](#custom-events)

This section introduces `CustomEvent`: a made-to-measure event for your components, with its own data pocket.

For our own, completely new events types like `"hello"` we should use `new CustomEvent`. Technically [CustomEvent](https://dom.spec.whatwg.org/#customevent) is the same as `Event`, with one exception.

In the second argument (object) we can add an additional property `detail` for any custom information that we want to pass with the event.

For instance:

```
<h1 id="elem">Hello for John!</h1>

<script>
  // additional details come with the event to the handler
  elem.addEventListener("hello", function(event) {
    alert(event.detail.name);
  });

  elem.dispatchEvent(new CustomEvent("hello", {
    detail: { name: "John" }
  }));
</script>
```

The `detail` property can have any data. Technically we could live without, because we can assign any properties into a regular `new Event` object after its creation. But `CustomEvent` provides the special `detail` field for it to evade conflicts with other event properties.

Besides, the event class describes “what kind of event” it is, and if the event is custom, then we should use `CustomEvent` just to be clear about what it is.

Think of `detail` as a pocket attached to the envelope: the receiver opens `event.detail` and finds everything you sent.

> **One-line summary:** `CustomEvent` works like `Event` plus a `detail` field for carrying your own data with the event.

## [event.preventDefault()](#event-preventdefault)

This section answers: how can a listener "cancel the action" before it happens?

Many browser events have a “default action”, such as navigating to a link, starting a selection, and so on.

For new, custom events, there are definitely no default browser actions, but a code that dispatches such event may have its own plans what to do after triggering the event.

By calling `event.preventDefault()`, an event handler may send a signal that those actions should be canceled.

In that case the call to `elem.dispatchEvent(event)` returns `false`. And the code that dispatched it knows that it shouldn’t continue.

Let’s see a practical example – a hiding rabbit (could be a closing menu or something else).

Below you can see a `#rabbit` and `hide()` function that dispatches `"hide"` event on it, to let all interested parties know that the rabbit is going to hide.

Any handler can listen for that event with `rabbit.addEventListener('hide',...)` and, if needed, cancel the action using `event.preventDefault()`. Then the rabbit won’t disappear:

```
<pre id="rabbit">
  |\   /|
   \|_|/
   /. .\
  =\_Y_/=
   {>o<}
</pre>
<button onclick="hide()">Hide()</button>

<script>
  function hide() {
    let event = new CustomEvent("hide", {
      cancelable: true // without that flag preventDefault doesn't work
    });
    if (!rabbit.dispatchEvent(event)) {
      alert('The action was prevented by a handler');
    } else {
      rabbit.hidden = true;
    }
  }

  rabbit.addEventListener('hide', function(event) {
    if (confirm("Call preventDefault?")) {
      event.preventDefault();
    }
  });
</script>
```

Please note: the event must have the flag `cancelable: true`, otherwise the call `event.preventDefault()` is ignored.

The flow is like submitting a leave request: `dispatchEvent` files it, `preventDefault` is the boss stamping "denied", and the sender sees the stamp and stops.

> **One-line summary:** For a `cancelable` event, a handler calls `preventDefault()`, and `dispatchEvent` returns `false` to tell the sender to stop.

## [Events-in-events are synchronous](#events-in-events-are-synchronous)

This section explains the ordering when one event is fired while another is still being handled.

Usually events are processed in a queue. That is: if the browser is processing `onclick` and a new event occurs, e.g. mouse moved, then its handling is queued up, corresponding `mousemove` handlers will be called after `onclick` processing is finished.

The notable exception is when one event is initiated from within another one, e.g. using `dispatchEvent`. Such events are processed immediately: the new event handlers are called, and then the current event handling is resumed.

For instance, in the code below the `menu-open` event is triggered during the `onclick`.

It’s processed immediately, without waiting for `onclick` handler to end:

```
<button id="menu">Menu (click me)</button>

<script>
  menu.onclick = function() {
    alert(1);

    menu.dispatchEvent(new CustomEvent("menu-open", {
      bubbles: true
    }));

    alert(2);
  };

  // triggers between 1 and 2
  document.addEventListener('menu-open', () => alert('nested'));
</script>
```

The output order is: 1 → nested → 2.

Please note that the nested event `menu-open` is caught on the `document`. The propagation and handling of the nested event is finished before the processing gets back to the outer code (`onclick`).

That’s not only about `dispatchEvent`, there are other cases. If an event handler calls methods that trigger other events – they are processed synchronously too, in a nested fashion.

Let’s say we don’t like it. We’d want `onclick` to be fully processed first, independently from `menu-open` or any other nested events.

Then we can either put the `dispatchEvent` (or another event-triggering call) at the end of `onclick` or, maybe better, wrap it in the zero-delay `setTimeout`:

```
<button id="menu">Menu (click me)</button>

<script>
  menu.onclick = function() {
    alert(1);

    setTimeout(() => menu.dispatchEvent(new CustomEvent("menu-open", {
      bubbles: true
    })));

    alert(2);
  };

  document.addEventListener('menu-open', () => alert('nested'));
</script>
```

Now `dispatchEvent` runs asynchronously after the current code execution is finished, including `menu.onclick`, so event handlers are totally separate.

It’s like saying "call me back after this is done": `setTimeout` reschedules the call until the current work settles.

The output order becomes: 1 → 2 → nested.

> **One-line summary:** An event dispatched inside another event runs immediately (synchronously); wrap it in `setTimeout` if you want them separate.

## [Summary](#summary)

To generate an event from code, we first need to create an event object.

The generic `Event(name, options)` constructor accepts an arbitrary event name and the `options` object with two properties:

- `bubbles: true` if the event should bubble.
- `cancelable: true` if the `event.preventDefault()` should work.

Other constructors of native events like `MouseEvent`, `KeyboardEvent` and so on accept properties specific to that event type. For instance, `clientX` for mouse events.

For custom events we should use `CustomEvent` constructor. It has an additional option named `detail`, we should assign the event-specific data to it. Then all handlers can access it as `event.detail`.

Despite the technical possibility of generating browser events like `click` or `keydown`, we should use them with great care.

We shouldn’t generate browser events as it’s a hacky way to run handlers. That’s bad architecture most of the time.

It’s pressing someone else’s doorbell to force them to open the door — possible, but not something anyone should do.

Native events might be generated:

- As a dirty hack to make 3rd-party libraries work the needed way, if they don’t provide other means of interaction.
- For automated testing, to “click the button” in the script and see if the interface reacts correctly.

Custom events with our own names are often generated for architectural purposes, to signal what happens inside our menus, sliders, carousels etc.

> **One-line summary:** Use `Event`/`CustomEvent` for your own architectural signals inside components, and avoid faking browser events except for tests or library workarounds.