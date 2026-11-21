# Events: change, input, cut, copy, paste

> Source: [https://javascript.info/events-change-input](https://javascript.info/events-change-input)

<!-- fetched: 2026-09-14 -->

Let’s cover various events that accompany data updates.

Think of this chapter as the security cameras around a form: `change` and `input` watch the value being edited, while `cut/copy/paste` watch the clipboard traffic in and out.

## [Event: change](#event-change)

This section covers the `change` event — read it to learn when exactly it fires (the answer differs between text inputs and other controls).

The `change` event triggers when the element has finished changing.

Think of it as the "I'm done here" signal: it waits until you finish — leave the field, pick an option — before speaking up.

For text inputs that means that the event occurs when it loses focus.

For instance, while we are typing in the text field below – there’s no event. But when we move the focus somewhere else, for instance, click on a button – there will be a `change` event:

```
<input type="text" onchange="alert(this.value)">
<input type="button" value="Button">
```

For other elements: `select`, `input type=checkbox/radio` it triggers right after the selection changes:

```
<select onchange="alert(this.value)">
  <option value="">Select something</option>
  <option value="1">Option 1</option>
  <option value="2">Option 2</option>
  <option value="3">Option 3</option>
</select>
```

> **One-line summary:** `change` fires when an edit is "committed" — on blur for text inputs, immediately for `select` and checkbox/radio.

## [Event: input](#event-input)

This section covers the `input` event — read it to learn the event that fires on *every* keystroke or modification, and its one limitation.

The `input` event triggers every time after a value is modified by the user.

If `change` is the "I'm done" signal, `input` is the live commentator: it reports every single modification the moment it happens.

Unlike keyboard events, it triggers on any value change, even those that does not involve keyboard actions: pasting with a mouse or using speech recognition to dictate the text.

For instance:

```
<input type="text" id="input"> oninput: <span id="result"></span>
<script>
  input.oninput = function() {
    result.innerHTML = input.value;
  };
</script>
```

If we want to handle every modification of an `<input>` then this event is the best choice.

On the other hand, `input` event doesn’t trigger on keyboard input and other actions that do not involve value change, e.g. pressing arrow keys `⇦` `⇨` while in the input.

Can’t prevent anything in `oninput`

The `input` event occurs after the value is modified.

So we can’t use `event.preventDefault()` there – it’s just too late, there would be no effect.

> **One-line summary:** `input` is the live commentator on every value change — but it always speaks *after* the fact, so you can't cancel it there.

## [Events: cut, copy, paste](#events-cut-copy-paste)

This section covers the clipboard events — read it to learn how to intercept or inspect cut/copy/paste actions, and the browser's safety rules around them.

These events occur on cutting/copying/pasting a value.

They belong to [ClipboardEvent](https://www.w3.org/TR/clipboard-apis/#clipboard-event-interfaces) class and provide access to the data that is cut/copied/pasted.

We also can use `event.preventDefault()` to abort the action, then nothing gets copied/pasted.

For instance, the code below prevents all `cut/copy/paste` events and shows the text we’re trying to cut/copy/paste:

```
<input type="text" id="input">
<script>
  input.onpaste = function(event) {
    alert("paste: " + event.clipboardData.getData('text/plain'));
    event.preventDefault();
  };

  input.oncut = input.oncopy = function(event) {
    alert(event.type + '-' + document.getSelection());
    event.preventDefault();
  };
</script>
```

Please note: inside `cut` and `copy` event handlers a call to `event.clipboardData.getData(...)` returns an empty string. That’s because technically the data isn’t in the clipboard yet. If we use `event.preventDefault()` it won’t be copied at all.

So the example above uses `document.getSelection()` to get the selected text. You can find more details about document selection in the article [Selection and Range](/selection-range).

It’s possible to copy/paste not just text, but everything. For instance, we can copy a file in the OS file manager, and paste it.

That’s because `clipboardData` implements `DataTransfer` interface, commonly used for drag’n’drop and copy/pasting. It’s a bit beyond our scope now, but you can find its methods in the [DataTransfer specification](https://html.spec.whatwg.org/multipage/dnd.html#the-datatransfer-interface).

Also, there’s an additional asynchronous API of accessing the clipboard: `navigator.clipboard`. More about it in the specification [Clipboard API and events](https://www.w3.org/TR/clipboard-apis/), [not supported by Firefox](https://caniuse.com/async-clipboard).

### [Safety restrictions](#safety-restrictions)

The clipboard is a “global” OS-level thing. A user may switch between various applications, copy/paste different things, and a browser page shouldn’t see all that.

Think of the clipboard as a shared office printer tray: the page may only reach into it while the user is actively standing there (copying/pasting), not sneak a peek whenever it likes.

So most browsers allow seamless read/write access to the clipboard only in the scope of certain user actions, such as copying/pasting etc.

It’s forbidden to generate “custom” clipboard events with `dispatchEvent` in all browsers except Firefox. And even if we manage to dispatch such event, the specification clearly states that such “synthetic” events must not provide access to the clipboard.

Even if someone decides to save `event.clipboardData` in an event handler, and then access it later – it won’t work.

To reiterate, [event.clipboardData](https://www.w3.org/TR/clipboard-apis/#clipboardevent-clipboarddata) works solely in the context of user-initiated event handlers.

On the other hand, [navigator.clipboard](https://www.w3.org/TR/clipboard-apis/#h-navigator-clipboard) is the more recent API, meant for use in any context. It asks for user permission, if needed.

## [Summary](#summary)

Data change events:

| Event | Description | Specials |
| --- | --- | --- |
| `change` | A value was changed. | For text inputs triggers on focus loss. |
| `input` | For text inputs on every change. | Triggers immediately unlike `change`. |
| `cut/copy/paste` | Cut/copy/paste actions. | The action can be prevented. The `event.clipboardData` property gives access to the clipboard. All browsers except Firefox also support `navigator.clipboard`. |

> **How to read this table:** each row is one event family; the Specials column holds the gotchas that trip people up most — read it bottom-up if you only have time for the traps.

---

---

## Tasks

## [Tasks](#tasks)

### [Deposit calculator](#deposit-calculator)

importance: 5

Create an interface that allows to enter a sum of bank deposit and percentage, then calculates how much it will be after given periods of time.

Here’s the demo:

Any input change should be processed immediately.

The formula is:

```
// initial: the initial money sum
// interest: e.g. 0.05 means 5% per year
// years: how many years to wait
let result = Math.round(initial * (1 + interest) ** years);
```

[Open a sandbox for the task.](https://plnkr.co/edit/UtN5jTOKRwNl9ke2?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/y6KtVv6LsK2xfVsB?p=preview)

> **One-line summary:** `change` waits for "done", `input` reports live, and the clipboard trio lets you inspect or veto cut/copy/paste — with `input` being the go-to for tracking every modification.