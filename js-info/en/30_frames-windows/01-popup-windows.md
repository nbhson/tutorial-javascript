# Popups and window methods

> Source: [https://javascript.info/popup-windows](https://javascript.info/popup-windows)

<!-- fetched: 2026-09-14 -->

A popup window is one of the oldest methods to show additional document to user. Think of it as a small side window your page pops open on top of everything else.

Basically, you just run:

```
window.open('https://javascript.info/')
```

…And it will open a new window with given URL. Most modern browsers are configured to open url in new tabs instead of separate windows.

Popups exist from really ancient times. The initial idea was to show another content without closing the main window. It's like keeping your current page open while peeking at another one. As of now, there are other ways to do that: we can load content dynamically with [fetch](/fetch) and show it in a dynamically generated `<div>`. So, popups is not something we use everyday.

Also, popups are tricky on mobile devices, that don’t show multiple windows simultaneously.

Still, there are tasks where popups are still used, e.g. for OAuth authorization (login with Google/Facebook/…), because:

1. A popup is a separate window which has its own independent JavaScript environment. So opening a popup from a third-party, non-trusted site is safe.
2. It’s very easy to open a popup.
3. A popup can navigate (change URL) and send messages to the opener window.

## [Popup blocking](#popup-blocking)

This section explains when the browser says "no" to popups, and why. Browsers do it to protect you from ad-flooded pages.

In the past, evil sites abused popups a lot. A bad page could open tons of popup windows with ads. So now most browsers try to block popups and protect the user.

**Most browsers block popups if they are called outside of user-triggered event handlers like `onclick`.**

In plain words: a popup must be a reply to a click or similar user action. A popup fired by itself, with no click behind it, gets blocked.

For example:

```
// popup blocked
window.open('https://javascript.info');

// popup allowed
button.onclick = () => {
  window.open('https://javascript.info');
};
```

This way users are somewhat protected from unwanted popups, but the functionality is not disabled totally.

> **One-line summary:** Browsers block popups unless they happen right after a user action like a click.

## [window.open](#window-open)

Here is the recipe for opening a popup, and what each ingredient does.

The syntax to open a popup is: `window.open(url, name, params)`:

url
:   An URL to load into the new window.

name
:   A name of the new window. Each window has a `window.name`, and here we can specify which window to use for the popup. If there’s already a window with such name – the given URL opens in it, otherwise a new window is opened. The name works like a label on a jar: same label, same jar.

params
:   The configuration string for the new window. It contains settings, delimited by a comma. There must be no spaces in params, for instance: `width=200,height=100`.

Settings for `params`:

- Position:
  - `left/top` (numeric) – coordinates of the window top-left corner on the screen. There is a limitation: a new window cannot be positioned offscreen.
  - `width/height` (numeric) – width and height of a new window. There is a limit on minimal width/height, so it’s impossible to create an invisible window.
- Window features:
  - `menubar` (yes/no) – shows or hides the browser menu on the new window.
  - `toolbar` (yes/no) – shows or hides the browser navigation bar (back, forward, reload etc) on the new window.
  - `location` (yes/no) – shows or hides the URL field in the new window. FF and IE don’t allow to hide it by default.
  - `status` (yes/no) – shows or hides the status bar. Again, most browsers force it to show.
  - `resizable` (yes/no) – allows to disable the resize for the new window. Not recommended.
  - `scrollbars` (yes/no) – allows to disable the scrollbars for the new window. Not recommended.

There is also a number of less supported browser-specific features, which are usually not used. Check [window.open in MDN](https://developer.mozilla.org/en/DOM/window.open) for examples.

> **One-line summary:** `window.open(url, name, params)` opens a popup; `params` is a comma-separated string of settings with no spaces.

## [Example: a minimalistic window](#example-a-minimalistic-window)

Let's see what a stripped-down popup looks like, and how browsers correct odd settings.

Let’s open a window with minimal set of features, just to see which of them browser allows to disable:

```
let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,
width=0,height=0,left=-1000,top=-1000`;

open('/', 'test', params);
```

Here most “window features” are disabled and window is positioned offscreen. Run it and see what really happens. Most browsers “fix” odd things like zero `width/height` and offscreen `left/top`. For instance, Chrome open such a window with full width/height, so that it occupies the full screen.

Let’s add normal positioning options and reasonable `width`, `height`, `left`, `top` coordinates:

```
let params = `scrollbars=no,resizable=no,status=no,location=no,toolbar=no,menubar=no,
width=600,height=300,left=100,top=100`;

open('/', 'test', params);
```

Most browsers show the example above as required.

Rules for omitted settings:

- If there is no 3rd argument in the `open` call, or it is empty, then the default window parameters are used.
- If there is a string of params, but some `yes/no` features are omitted, then the omitted features assumed to have `no` value. So if you specify params, make sure you explicitly set all required features to yes.
- If there is no `left/top` in params, then the browser tries to open a new window near the last opened window.
- If there is no `width/height`, then the new window will be the same size as the last opened.

Think of it as ordering food: give no order notes and you get the default dish. Give notes, and anything you didn't mention is left off.

> **One-line summary:** Omit `params` and you get defaults; provide any params and unstated yes/no features become `no`.

## [Accessing popup from window](#accessing-popup-from-window)

The `open` call returns a reference to the new window. A reference is like the key to that window: with it, you can reach in and change things.

In this example, we generate popup content from JavaScript:

```
let newWin = window.open("about:blank", "hello", "width=200,height=200");

newWin.document.write("Hello, world!");
```

And here we modify the contents after loading:

```
let newWindow = open('/', 'example', 'width=300,height=300')
newWindow.focus();

alert(newWindow.location.href); // (*) about:blank, loading hasn't started yet

newWindow.onload = function() {
  let html = `<div style="font-size:30px">Welcome!</div>`;
  newWindow.document.body.insertAdjacentHTML('afterbegin', html);
};
```

Please note: immediately after `window.open`, the new window isn’t loaded yet. That’s demonstrated by `alert` in line `(*)`. So we wait for `onload` to modify it. We could also use `DOMContentLoaded` handler for `newWin.document`. It's like the new tenant hasn't moved in yet, so don't redecorate before `onload`.

Same origin policy

Windows may freely access content of each other only if they come from the same origin (the same protocol://domain:port).

Otherwise, e.g. if the main window is from `site.com`, and the popup from `gmail.com`, that’s impossible for user safety reasons. For the details, see chapter [Cross-window communication](/cross-window-communication).

> **One-line summary:** `window.open` hands back a reference to the popup, but only same-origin windows may freely read and edit each other.

## [Accessing window from popup](#accessing-window-from-popup)

The door works both ways: the popup can also reach the window that opened it. The handle for that is `window.opener`.

A popup may access the “opener” window as well using `window.opener` reference. It is `null` for all windows except popups.

If you run the code below, it replaces the opener (current) window content with “Test”:

```
let newWin = window.open("about:blank", "hello", "width=200,height=200");

newWin.document.write(
  "<script>window.opener.document.body.innerHTML = 'Test'<\/script>"
);
```

So the connection between the windows is bidirectional: the main window and the popup have a reference to each other.

> **One-line summary:** `window.opener` lets a popup reach back to the window that opened it, so the link goes both ways.

## [Closing a popup](#closing-a-popup)

This section covers the two basics of popup life: closing one and checking whether it's still open.

To close a window: `win.close()`.

To check if a window is closed: `win.closed`.

Technically, the `close()` method is available for any `window`, but `window.close()` is ignored by most browsers if `window` is not created with `window.open()`. So it’ll only work on a popup.

The `closed` property is `true` if the window is closed. That’s useful to check if the popup (or the main window) is still open or not. A user can close it anytime, and our code should take that possibility into account. It's like a customer hanging up mid-call: check the line before you keep talking.

This code loads and then closes the window:

```
let newWindow = open('/', 'example', 'width=300,height=300');

newWindow.onload = function() {
  newWindow.close();
  alert(newWindow.closed); // true
};
```

> **One-line summary:** `close()` shuts a popup down and `closed` tells you if it's gone — and users may close it at any moment.

## [Moving and resizing](#moving-and-resizing)

Here are the tools for placing a popup where you want it on screen.

There are methods to move/resize a window:

`win.moveBy(x,y)`
:   Move the window relative to current position `x` pixels to the right and `y` pixels down. Negative values are allowed (to move left/up).

`win.moveTo(x,y)`
:   Move the window to coordinates `(x,y)` on the screen.

`win.resizeBy(width,height)`
:   Resize the window by given `width/height` relative to the current size. Negative values are allowed.

`win.resizeTo(width,height)`
:   Resize the window to the given size.

There’s also `window.onresize` event.

Only popups

To prevent abuse, the browser usually blocks these methods. They only work reliably on popups that we opened, that have no additional tabs.

No minification/maximization

JavaScript has no way to minify or maximize a window. These OS-level functions are hidden from Frontend-developers.

Move/resize methods do not work for maximized/minimized windows.

> **One-line summary:** `moveBy/moveTo/resizeBy/resizeTo` place and size popups, but browsers restrict them to popups we opened ourselves.

## [Scrolling a window](#scrolling-a-window)

Next: how to scroll a window's content from code, instead of making the user drag the scrollbar.

We already talked about scrolling a window in the chapter [Window sizes and scrolling](/size-and-scroll-window).

`win.scrollBy(x,y)`
:   Scroll the window `x` pixels right and `y` down relative the current scroll. Negative values are allowed.

`win.scrollTo(x,y)`
:   Scroll the window to the given coordinates `(x,y)`.

`elem.scrollIntoView(top = true)`
:   Scroll the window to make `elem` show up at the top (the default) or at the bottom for `elem.scrollIntoView(false)`.

There’s also `window.onscroll` event.

> **One-line summary:** `scrollBy/scrollTo/scrollIntoView` scroll a window from code, and `onscroll` reports the scrolling.

## [Focus/blur on a window](#focus-blur-on-a-window)

This last section explains how to know when the user is looking at your window — and why browsers limit that knowledge.

"Focus" simply means the window the user is currently paying attention to, like the person currently holding the microphone.

Theoretically, there are `window.focus()` and `window.blur()` methods to focus/unfocus on a window. And there are also `focus/blur` events that allow to catch the moment when the visitor focuses on a window and switches elsewhere.

Although, in practice they are severely limited, because in the past evil pages abused them.

For instance, look at this code:

```
window.onblur = () => window.focus();
```

When a user attempts to switch out of the window (`window.onblur`), it brings the window back into focus. The intention is to “lock” the user within the `window`.

So browsers had to introduce many limitations to forbid the code like that and protect the user from ads and evils pages. They depend on the browser.

For instance, a mobile browser usually ignores `window.focus()` completely. Also focusing doesn’t work when a popup opens in a separate tab rather than a new window.

Still, there are some use cases when such calls do work and can be useful.

For instance:

- When we open a popup, it might be a good idea to run `newWindow.focus()` on it. Just in case, for some OS/browser combinations it ensures that the user is in the new window now.
- If we want to track when a visitor actually uses our web-app, we can track `window.onfocus/onblur`. That allows us to suspend/resume in-page activities, animations etc. But please note that the `blur` event means that the visitor switched out from the window, but they still may observe it. The window is in the background, but still may be visible.

> **One-line summary:** `focus`/`blur` hint at where the user's attention is, but browsers limit them to stop abusive pages.

## [Summary](#summary)

Let's wrap up the whole chapter in a few lines.

Popup windows are used rarely, as there are alternatives: loading and displaying information in-page, or in iframe.

If we’re going to open a popup, a good practice is to inform the user about it. An “opening window” icon near a link or button would allow the visitor to survive the focus shift and keep both windows in mind.

- A popup can be opened by the `open(url, name, params)` call. It returns the reference to the newly opened window.
- Browsers block `open` calls from the code outside of user actions. Usually a notification appears, so that a user may allow them.
- Browsers open a new tab by default, but if sizes are provided, then it’ll be a popup window.
- The popup may access the opener window using the `window.opener` property.
- The main window and the popup can freely read and modify each other if they have the same origin. Otherwise, they can change location of each other and [exchange messages](/cross-window-communication).

To close the popup: use `close()` call. Also the user may close them (just like any other windows). The `window.closed` is `true` after that.

- Methods `focus()` and `blur()` allow to focus/unfocus a window. But they don’t work all the time.
- Events `focus` and `blur` allow to track switching in and out of the window. But please note that a window may still be visible even in the background state, after `blur`.

> **One-line summary:** Open popups with `open()`, reach them via the returned reference and `window.opener`, close them with `close()` — and let the user know a popup is coming.