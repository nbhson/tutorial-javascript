# Cross-window communication

> Source: [https://javascript.info/cross-window-communication](https://javascript.info/cross-window-communication)

<!-- fetched: 2026-09-14 -->

The "Same Origin" (same site) policy limits access of windows and frames to each other.

Think of it as apartment building rules. Residents of one tower cannot just walk into the next one.

Why does this rule exist? Picture a user with two tabs open: one from `john-smith.com`, one from `gmail.com`. Nobody wants a script from `john-smith.com` snooping through their `gmail.com` mail. So the purpose of this policy is to protect users from information theft.

## [Same Origin](#same-origin)

This section answers a simple question: when do two pages count as "family"? You need it to guess which script may touch which.

Two URLs are said to have the "same origin" if they match on 3 things: protocol, domain and port.

Think of origin as a postal address. One mismatched part means a different house.

These URLs all share the same origin:

- `http://site.com`
- `http://site.com/`
- `http://site.com/my/page.html`

These ones do not:

- `http://www.site.com` (another domain: `www.` matters)
- `http://site.org` (another domain: `.org` matters)
- `https://site.com` (another protocol: `https`)
- `http://site.com:8080` (another port: `8080`)

The "Same Origin" policy states that:

- Have a reference to another window, e.g. a popup from `window.open` or a window inside `<iframe>`? If it shares your origin, you can do anything with it.
- A different origin means the opposite. You can touch nothing: variables, document, whatever. The only exception is `location`: you may *write* it (redirecting the user), but you cannot *read* it. So you never learn where the user is. No information leak.

### [In action: iframe](#in-action-iframe)

This section shows how Same Origin plays out with `<iframe>`. You will meet iframes a lot when embedding other pages.

An `<iframe>` tag is like a glass box placed inside the page. Inside lives a separate window, with its own `document` and `window` objects.

We can access them using properties:

- `iframe.contentWindow` to get the window inside the `<iframe>`.
- `iframe.contentDocument` to get the document inside the `<iframe>`, shorthand for `iframe.contentWindow.document`.

Whenever you reach into the glass box, the browser checks the iframe's origin. A mismatch means access denied (writing to `location` stays allowed).

For instance, let’s try reading and writing to `<iframe>` from another origin:

```
<iframe src="https://example.com" id="iframe"></iframe>

<script>
  iframe.onload = function() {
    // we can get the reference to the inner window
    let iframeWindow = iframe.contentWindow; // OK
    try {
      // ...but not to the document inside it
      let doc = iframe.contentDocument; // ERROR
    } catch(e) {
      alert(e); // Security Error (another origin)
    }

    // also we can't READ the URL of the page in iframe
    try {
      // Can't read URL from the Location object
      let href = iframe.contentWindow.location.href; // ERROR
    } catch(e) {
      alert(e); // Security Error
    }

    // ...we can WRITE into location (and thus load something else into the iframe)!
    iframe.contentWindow.location = '/'; // OK

    iframe.onload = null; // clear the handler, not to run it after the location change
  };
</script>
```

The code above throws errors for every operation except:

- Getting the reference to the inner window `iframe.contentWindow` – that's allowed.
- Writing to `location`.

The other way around, if the `<iframe>` has the same origin, we are free to do anything with it:

```
<!-- iframe from the same site -->
<iframe src="/" id="iframe"></iframe>

<script>
  iframe.onload = function() {
    // just do anything
    iframe.contentDocument.body.prepend("Hello, world!");
  };
</script>
```

`iframe.onload` vs `iframe.contentWindow.onload`

The `iframe.onload` event (on the `<iframe>` tag) is essentially the same as `iframe.contentWindow.onload` (on the embedded window object). Both fire when the iframe fully loads with all resources.

…But for an iframe from another origin, we cannot touch `iframe.contentWindow.onload`. So stick to `iframe.onload` to be safe.

> **One-line summary:** Same origin means windows act like family; different origin means only a write-only `location` knock on the door — and origin = protocol + domain + port.

## [Windows on subdomains: document.domain](#windows-on-subdomains-document-domain)

This section shows how to bring subdomains closer together. You need it when several sub-sites of one big site must talk to each other.

By definition, two URLs with different domains have different origins.

But if windows share the same second-level domain, for instance `john.site.com`, `peter.site.com` and `site.com` (their common second-level domain is `site.com`), we can ask the browser to look the other way. The windows are then treated as "same origin" for talking to each other.

To make it work, each such window should run the code:

```
document.domain = 'site.com';
```

That's all. Now they interact without limitations. Again, only pages with the same second-level domain get this deal.

Deprecated, but still working

The `document.domain` property is in the process of being removed from the [specification](https://html.spec.whatwg.org/multipage/origin.html#relaxing-the-same-origin-restriction). Cross-window messaging (postMessage, explained below) is the suggested replacement.

That said, as of now all browsers support it. And the support will be kept in the future, not to break old code that relies on `document.domain`.

> **One-line summary:** Subdomains sharing a second-level domain can set the same `document.domain` and become "same origin" — but this trick is deprecated.

## [Iframe: wrong document pitfall](#iframe-wrong-document-pitfall)

This section warns about a classic trap with same-origin iframes: grabbing the "wrong document". Knowing it saves you from very confusing bugs.

When an iframe comes from the same origin, we may access its `document`. But there's a pitfall, unrelated to cross-origin stuff, and important to know.

Right upon creation, an iframe immediately has a document. But that's not the document you are waiting for — the real one loads in later!

It's like arriving at a restaurant too early: the table is set, but for someone else.

So if we do something with the document immediately, that work will probably be lost.

Here, look:

```
<iframe src="/" id="iframe"></iframe>

<script>
  let oldDoc = iframe.contentDocument;
  iframe.onload = function() {
    let newDoc = iframe.contentDocument;
    // the loaded document is not the same as initial!
    alert(oldDoc == newDoc); // false
  };
</script>
```

We shouldn't work with the document of a not-yet-loaded iframe. That's the *wrong document*. Any event handlers set on it will be ignored.

How to detect the moment when the right document is there?

The safe answer: when `iframe.onload` fires. But it only fires when the whole iframe with all resources is loaded.

Want to catch the moment earlier? Use checks inside `setInterval`:

```
<iframe src="/" id="iframe"></iframe>

<script>
  let oldDoc = iframe.contentDocument;

  // every 100 ms check if the document is the new one
  let timer = setInterval(() => {
    let newDoc = iframe.contentDocument;
    if (newDoc == oldDoc) return;

    alert("New document is here!");

    clearInterval(timer); // cancel setInterval, don't need it any more
  }, 100);
</script>
```

> **One-line summary:** Never touch the `document` of a not-yet-loaded iframe — it's the fake one; wait for `iframe.onload` or poll with `setInterval` to catch the real one.

## [Collection: window.frames](#collection-window-frames)

This section introduces `window.frames` — a phone book for frames. It helps you find a child window by number or by name.

An alternative way to get a window object for `<iframe>` – is to get it from the named collection `window.frames`:

- By number: `window.frames[0]` – the window object for the first frame in the document.
- By name: `window.frames.iframeName` – the window object for the frame with `name="iframeName"`.

For instance:

```
<iframe src="/" style="height:80px" name="win" id="iframe"></iframe>

<script>
  alert(iframe.contentWindow == frames[0]); // true
  alert(iframe.contentWindow == frames.win); // true
</script>
```

An iframe may have other iframes inside. The corresponding `window` objects form a family tree.

The three useful "contacts" in that tree are:

- `window.frames` – the collection of "children" windows (for nested frames).
- `window.parent` – the reference to the "parent" (outer) window.
- `window.top` – the reference to the topmost parent window, the family patriarch.

For instance:

```
window.frames[0].parent === window; // true
```

The `top` property also checks whether the page is running inside a frame or not:

```
if (window == top) { // current window == window.top?
  alert('The script is in the topmost window, not in a frame');
} else {
  alert('The script runs in a frame!');
}
```

> **One-line summary:** `window.frames`, `window.parent` and `window.top` are the three "contacts" for walking up and down the frame family tree.

## [The “sandbox” iframe attribute](#the-sandbox-iframe-attribute)

This section explains the `sandbox` attribute — a "holding cell" for iframes. Use it when you must embed untrusted code.

The `sandbox` attribute lets you lock away certain actions inside an `<iframe>`, so it cannot run shady code. It "sandboxes" the iframe by treating it as coming from another origin and/or applying other limitations.

There's a "default set" of restrictions applied for `<iframe sandbox src="...">`. To relax specific ones, list them space-separated: `<iframe sandbox="allow-forms allow-popups">`.

In other words: an empty `"sandbox"` is the strictest lock possible. The list after it names the locks we choose to lift.

Here's a list of limitations:

`allow-same-origin`
:   By default `"sandbox"` forces the "different origin" state on the iframe, even if its `src` points to the same site. Scripts inside inherit all the implied restrictions. This option removes that lock.

`allow-top-navigation`
:   Allows the `iframe` to change `parent.location`.

`allow-forms`
:   Allows to submit forms from `iframe`.

`allow-scripts`
:   Allows to run scripts from the `iframe`.

`allow-popups`
:   Allows to `window.open` popups from the `iframe`

See [the manual](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe) for more.

The example below demonstrates a sandboxed iframe with the default set of restrictions: `<iframe sandbox src="...">`. It has some JavaScript and a form.

Please note that nothing works. So the default set is really harsh:

Result

index.html

sandboxed.html

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <div>The iframe below has the <code>sandbox</code> attribute.</div>

  <iframe sandbox src="sandboxed.html" style="height:60px;width:90%"></iframe>

</body>
</html>
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <button onclick="alert(123)">Click to run a script (doesn't work)</button>

  <form action="http://google.com">
    <input type="text">
    <input type="submit" value="Submit (doesn't work)">
  </form>

</body>
</html>
```

Please note:

The purpose of the `"sandbox"` attribute is only to *add more* restrictions. It cannot remove them. In particular, it can’t relax same-origin restrictions if the iframe comes from another origin.

Please note:

The purpose of the `"sandbox"` attribute is only to *add more* restrictions. It cannot remove them. In particular, it can't relax same-origin restrictions if the iframe comes from another origin.

> **One-line summary:** `sandbox` is a holding cell for iframes: locked tight by default, and you may only lift specific locks by listing them — never add fewer than before.

## [Cross-window messaging](#cross-window-messaging)

This section teaches `postMessage` — a "mail service" between windows. It works even across origins, as long as both sides agree.

The `postMessage` interface allows windows to talk to each other no matter which origin they are from.

So, it's a way around the "Same Origin" policy. A window from `john-smith.com` can talk to `gmail.com` and exchange information. But only if both sides agree and call the corresponding JavaScript functions. That keeps it safe for users.

The interface has two parts.

### [postMessage](#postmessage)

The window that wants to send a message calls the [postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window.postMessage) method of the receiving window. In other words, to send a message to `win`, call `win.postMessage(data, targetOrigin)`.

Arguments:

`data`
:   The data to send. Any object works. The data is cloned using the "structured serialization algorithm" — like a notarized photocopy: the receiver gets its own copy, not your original. IE supports only strings, so `JSON.stringify` complex objects to support that browser.

`targetOrigin`
:   Specifies the origin the receiving window must have. Only a window from the given origin gets the message.

The `targetOrigin` is a safety measure. Remember: if the target window is from another origin, we can't read its `location`. So we can't be sure which site is open in it right now. The user could have navigated away, and the sender window has no idea.

Specifying `targetOrigin` ensures that the window only receives the data if it's still at the right site. Important when the data is sensitive.

For instance, here `win` will only receive the message if it has a document from the origin `http://example.com`:

```
<iframe src="http://example.com" name="example">

<script>
  let win = window.frames.example;

  win.postMessage("message", "http://example.com");
</script>
```

If we don't want that check, set `targetOrigin` to `*`.

```
<iframe src="http://example.com" name="example">

<script>
  let win = window.frames.example;

  win.postMessage("message", "*");
</script>
```

> **One-line summary:** Send with `win.postMessage(data, targetOrigin)` — `targetOrigin` is the checkpoint that verifies the receiver is really who you think.

### [onmessage](#onmessage)

This section covers the receiving side. The target window needs a handler on the `message` event, and should check who sent the mail.

To receive a message, the target window should have a handler on the `message` event. It triggers when `postMessage` is called (and the `targetOrigin` check passes).

The event object has special properties:

`data`
:   The data from `postMessage` — the parcel inside the mailbox.

`origin`
:   The origin of the sender, for instance `http://javascript.info`.

`source`
:   The reference to the sender window. To reply, call `source.postMessage(...)` right away.

To assign that handler, use `addEventListener`. The short syntax `window.onmessage` does not work.

Here’s an example:

```
window.addEventListener("message", function(event) {
  if (event.origin != 'http://javascript.info') {
    // something from an unknown domain, let's ignore it
    return;
  }

  alert( "received: " + event.data );

  // can message back using event.source.postMessage(...)
});
```

The full example:

Result

iframe.html

index.html

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  Receiving iframe.
  <script>
    window.addEventListener('message', function(event) {
      alert(`Received ${event.data} from ${event.origin}`);
    });
  </script>

</body>
</html>
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
</head>

<body>

  <form id="form">
    <input type="text" placeholder="Enter message" name="message">
    <input type="submit" value="Click to send">
  </form>

  <iframe src="iframe.html" id="iframe" style="display:block;height:60px"></iframe>

  <script>
    form.onsubmit = function() {
      iframe.contentWindow.postMessage(this.message.value, '*');
      return false;
    };
  </script>

</body>
</html>
```

> **One-line summary:** The receiver listens with `addEventListener("message", ...)`, reads `event.data`, and checks `event.origin` before trusting anything.

## [Summary](#summary)

To call methods and access the content of another window, we first need its "name tag" — a reference to it.

For popups we have these references:

- From the opener window: `window.open` – opens a new window and returns a reference to it,
- From the popup: `window.opener` – is a reference to the opener window from a popup.

For iframes, we can access parent/children windows using:

- `window.frames` – a collection of nested window objects,
- `window.parent`, `window.top` are the references to parent and top windows,
- `iframe.contentWindow` is the window inside an `<iframe>` tag.

If windows share the same origin (host, port, protocol), they are one family. Anything goes between them.

Otherwise, only possible actions are:

- Change the `location` of another window (write-only access).
- Post a message to it.

Exceptions are:

- Windows that share the same second-level domain: `a.site.com` and `b.site.com`. Then setting `document.domain='site.com'` in both of them puts them into the "same origin" state.
- If an iframe has a `sandbox` attribute, it is forcefully put into the "different origin" state, unless the `allow-same-origin` is specified in the attribute value. That can be used to run untrusted code in iframes from the same site.

The `postMessage` interface allows two windows with any origins to talk:

1. The sender calls `targetWin.postMessage(data, targetOrigin)`.
2. If `targetOrigin` is not `'*'`, then the browser checks if window `targetWin` has the origin `targetOrigin`.
3. If it is so, then `targetWin` triggers the `message` event with special properties:

   - `origin` – the origin of the sender window (like `http://my.site.com`)
   - `source` – the reference to the sender window.
   - `data` – the data, any object in everywhere except IE that supports only strings.

   We should use `addEventListener` to set the handler for this event inside the target window.

> **One-line summary:** With a reference and the same origin, anything goes; otherwise only write `location` or send mail via `postMessage`.