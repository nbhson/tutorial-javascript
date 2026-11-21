# Resource loading: onload and onerror

> Source: [https://javascript.info/onload-onerror](https://javascript.info/onload-onerror)

<!-- fetched: 2026-09-14 -->

The browser lets us track how external resources load – scripts, iframes, pictures and so on.

Think of ordering a package online. Two events tell you how the delivery went:

- `onload` – the package arrived,
- `onerror` – the delivery failed.

An event is just a signal from the browser: "something happened, here is your chance to react."

## [Loading a script](#loading-a-script)

Say we need to load a third-party script and call a function that lives inside it.

We can load it dynamically, like this:

```
let script = document.createElement('script');
script.src = "my.js";

document.head.append(script);
```

…But how do we run the function declared inside that script? We must wait until the script loads. Only then can we call it. It's like waiting for a guest to arrive before handing them a gift.

Please note:

For our own scripts we could use [JavaScript modules](/modules) here, but they are not widely adopted by third-party libraries.

> **One-line summary:** Loading a script dynamically is easy — the real question is knowing when it's ready to use.

### [script.onload](#script-onload)

The main helper is the `load` event. It fires after the script was loaded and executed.

For instance:

```
let script = document.createElement('script');

// can load any script, from any domain
script.src = "https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.3.0/lodash.js"
document.head.append(script);

script.onload = function() {
  // the script creates a variable "_"
  alert( _.VERSION ); // shows library version
};
```

So in `onload` we can use script variables, run functions etc. The event is our green light: "the script is ready, go ahead."

…And what if the loading failed? For instance, there's no such script (error 404) or the server is down (unavailable).

> **One-line summary:** `script.onload` fires after the script loads and runs, so it's the safe spot to use its variables and functions.

### [script.onerror](#script-onerror)

Errors during the loading of the script can be tracked in an `error` event.

For instance, let's request a script that doesn't exist:

```
let script = document.createElement('script');
script.src = "https://example.com/404.js"; // no such script
document.head.append(script);

script.onerror = function() {
  alert("Error loading " + this.src); // Error loading https://example.com/404.js
};
```

Please note that we can't get HTTP error details here. We don't know if it was a 404 or 500 or something else. Just that the loading failed. Like a mail notice that says "delivery failed" without telling you why.

Important:

Events `onload`/`onerror` track only the loading itself.

Errors that may occur during script processing and execution are out of scope for these events. That is: if a script loaded successfully, then `onload` triggers, even if it has programming errors in it. To track script errors, one can use `window.onerror` global handler.

> **One-line summary:** `script.onerror` only tells you that loading failed, never the error details — and `onload`/`onerror` only track loading, not code errors.

## [Other resources](#other-resources)

The `load` and `error` events also work for other resources, basically for any resource that has an external `src`. Same doorbell, other houses.

For example:

```
let img = document.createElement('img');
img.src = "https://js.cx/clipart/train.gif"; // (*)

img.onload = function() {
  alert(`Image loaded, size ${img.width}x${img.height}`);
};

img.onerror = function() {
  alert("Error occurred while loading image");
};
```

There are some notes though:

- Most resources start loading when they are added to the document. But `<img>` is an exception. It starts loading when it gets a src `(*)`.
- For `<iframe>`, the `iframe.onload` event triggers when the iframe loading finished, both for successful load and in case of an error.

That's for historical reasons.

> **One-line summary:** Any element with an external `src` fires `load`/`error`, except `<iframe>` which always fires `load`.

## [Crossorigin policy](#crossorigin-policy)

There's a rule: scripts from one site can't access contents of the other site. Think of it as hotel room keys: your key opens your room only. So, e.g. a script at `https://facebook.com` can't read the user's mailbox at `https://gmail.com`.

Or, to be more precise, one origin (domain/port/protocol triplet) can't access the content from another one. So even if we have a subdomain, or just another port, these are different origins with no access to each other.

This rule also affects resources from other domains.

If we're using a script from another domain, and there's an error in it, we can't get error details.

For example, let's take a script `error.js` that consists of a single (bad) function call:

```
// 📁 error.js
noSuchFunction();
```

Now load it from the same site where it's located:

```
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script src="/article/onload-onerror/crossorigin/error.js"></script>
```

We can see a good error report, like this:

```
Uncaught ReferenceError: noSuchFunction is not defined
https://javascript.info/article/onload-onerror/crossorigin/error.js, 1:1
```

Now let's load the same script from another domain:

```
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script src="https://cors.javascript.info/article/onload-onerror/crossorigin/error.js"></script>
```

The report is different, like this:

```
Script error.
, 0:0
```

Details may vary depending on the browser, but the idea is the same: any information about the internals of a script, including error stack traces, is hidden. Exactly because it's from another domain. The hotel hides the guest list from strangers.

Why do we need error details?

There are many services (and we can build our own) that listen for global errors using `window.onerror`, save errors and provide an interface to access and analyze them. That's great, as we can see real errors, triggered by our users. But if a script comes from another origin, then there's not much information about errors in it, as we've just seen.

Similar cross-origin policy (CORS) is enforced for other types of resources as well.

**To allow cross-origin access, the `<script>` tag needs to have the `crossorigin` attribute, plus the remote server must provide special headers.**

There are three levels of cross-origin access:

1. **No `crossorigin` attribute** – access prohibited.
2. **`crossorigin="anonymous"`** – access allowed if the server responds with the header `Access-Control-Allow-Origin` with `*` or our origin. Browser does not send authorization information and cookies to remote server.
3. **`crossorigin="use-credentials"`** – access allowed if the server sends back the header `Access-Control-Allow-Origin` with our origin and `Access-Control-Allow-Credentials: true`. Browser sends authorization information and cookies to remote server.

Please note:

You can read more about cross-origin access in the chapter [Fetch: Cross-Origin Requests](/fetch-crossorigin). It describes the `fetch` method for network requests, but the policy is exactly the same.

Such thing as "cookies" is out of our current scope, but you can read about them in the chapter [Cookies, document.cookie](/cookie).

In our case, we didn't have any crossorigin attribute. So the cross-origin access was prohibited. Let's add it.

We can choose between `"anonymous"` (no cookies sent, one server-side header needed) and `"use-credentials"` (sends cookies too, two server-side headers needed).

If we don't care about cookies, then `"anonymous"` is the way to go:

```
<script>
window.onerror = function(message, url, line, col, errorObj) {
  alert(`${message}\n${url}, ${line}:${col}`);
};
</script>
<script crossorigin="anonymous" src="https://cors.javascript.info/article/onload-onerror/crossorigin/error.js"></script>
```

Now, assuming that the server provides an `Access-Control-Allow-Origin` header, everything's fine. We have the full error report.

> **One-line summary:** Scripts from another origin hide their error details; add `crossorigin` (plus server headers) to lift the curtain.

## [Summary](#summary)

Images `<img>`, external styles, scripts and other resources provide `load` and `error` events to track their loading:

- `load` triggers on a successful load,
- `error` triggers on a failed load.

The only exception is `<iframe>`: for historical reasons it always triggers `load`, for any load completion, even if the page is not found.

The `readystatechange` event also works for resources, but is rarely used, because `load/error` events are simpler.

> **One-line summary:** Use `load`/`error` to track resource loading; `<iframe>` is the odd one that always fires `load`.

---

---

## Tasks

## [Tasks](#tasks)

### [Load images with a callback](#load-images-with-a-callback)

importance: 4

Normally, images are loaded when they are created. So when we add `<img>` to the page, the user does not see the picture immediately. The browser needs to load it first.

To show an image immediately, we can create it "in advance", like this:

```
let img = document.createElement('img');
img.src = 'my.jpg';
```

The browser starts loading the image and remembers it in the cache. Later, when the same image appears in the document (no matter how), it shows up immediately. Like cooking rice ahead of time, so lunch takes seconds.

**Create a function `preloadImages(sources, callback)` that loads all images from the array `sources` and, when ready, runs `callback`.**

For instance, this will show an `alert` after the images are loaded:

```
function loaded() {
  alert("Images loaded")
}

preloadImages(["1.jpg", "2.jpg", "3.jpg"], loaded);
```

In case of an error, the function should still assume the picture "loaded".

In other words, the `callback` is executed when all images are either loaded or errored out.

The function is useful, for instance, when we plan to show a gallery with many scrollable images, and want to be sure that all images are loaded.

In the source document you can find links to test images, and also the code to check whether they are loaded or not. It should output `300`.

[Open a sandbox for the task.](https://plnkr.co/edit/e0RmWgFyyYt5k1ic?p=preview)

solution

The algorithm:

1. Make `img` for every source.
2. Add `onload/onerror` for every image.
3. Increase the counter when either `onload` or `onerror` triggers.
4. When the counter value equals to the sources count – we're done: `callback()`.

[Open the solution in a sandbox.](https://plnkr.co/edit/wGSahhItuRACQKBU?p=preview)

> **One-line summary:** `preloadImages` = load each image in advance, count settled ones, call `callback` when all are done.
