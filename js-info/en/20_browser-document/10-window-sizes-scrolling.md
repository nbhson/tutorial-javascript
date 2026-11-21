# Window sizes and scrolling

> Source: [https://javascript.info/size-and-scroll-window](https://javascript.info/size-and-scroll-window)

<!-- fetched: 2026-09-14 -->

How do we find the width and height of the browser window? How do we get the full width and height of the document, including the scrolled out part? How do we scroll the page using JavaScript?

For this type of information, we can use the root document element `document.documentElement`, that corresponds to the `<html>` tag. But there are additional methods and peculiarities to consider.

Think of this chapter as measuring a window before hanging curtains: you need to know the glass size, the full wall size including hidden parts, and how to slide the view up or down.

## [Width/height of the window](#width-height-of-the-window)

This section covers measuring the visible area of the browser window — read it to learn which property to use and why `window.innerWidth` can mislead you.

To get window width and height, we can use the `clientWidth/clientHeight` of `document.documentElement`:

![](/article/size-and-scroll-window/document-client-width-height.svg)

For instance, this button shows the height of your window:

alert(document.documentElement.clientHeight)

Not `window.innerWidth/innerHeight`

Browsers also support properties like `window.innerWidth/innerHeight`. They look like what we want, so why not to use them instead?

If there exists a scrollbar, and it occupies some space, `clientWidth/clientHeight` provide the width/height without it (subtract it). In other words, they return the width/height of the visible part of the document, available for the content.

`window.innerWidth/innerHeight` includes the scrollbar.

If there’s a scrollbar, and it occupies some space, then these two lines show different values:

```
alert( window.innerWidth ); // full window width
alert( document.documentElement.clientWidth ); // window width minus the scrollbar
```

In most cases, we need the *available* window width in order to draw or position something within scrollbars (if there are any), so we should use `documentElement.clientHeight/clientWidth`.

`DOCTYPE` is important

Please note: top-level geometry properties may work a little bit differently when there’s no `<!DOCTYPE HTML>` in HTML. Odd things are possible.

In modern HTML we should always write `DOCTYPE`.

> **One-line summary:** For the usable window size use `documentElement.clientWidth/clientHeight` — it subtracts the scrollbar, which `window.innerWidth/innerHeight` includes.

## [Width/height of the document](#width-height-of-the-document)

This section covers measuring the whole document, including the part scrolled out of view — read it to learn the odd `Math.max` recipe that works reliably everywhere.

Theoretically, as the root document element is `document.documentElement`, and it encloses all the content, we could measure the document’s full size as `document.documentElement.scrollWidth/scrollHeight`.

But on that element, for the whole page, these properties do not work as intended. In Chrome/Safari/Opera, if there’s no scroll, then `documentElement.scrollHeight` may be even less than `documentElement.clientHeight`! Weird, right?

To reliably obtain the full document height, we should take the maximum of these properties:

```
let scrollHeight = Math.max(
  document.body.scrollHeight, document.documentElement.scrollHeight,
  document.body.offsetHeight, document.documentElement.offsetHeight,
  document.body.clientHeight, document.documentElement.clientHeight
);

alert('Full document height, with scrolled out part: ' + scrollHeight);
```

Why so? Better don’t ask. These inconsistencies come from ancient times, not a “smart” logic.

> **One-line summary:** The document's full height is the *maximum* of six geometry properties — an ugly historical workaround, but the only one that's reliable.

## [Get the current scroll](#page-scroll)

This section covers reading the current scroll position — read it to learn the one property pair that works in all browsers.

DOM elements have their current scroll state in their `scrollLeft/scrollTop` properties.

For document scroll, `document.documentElement.scrollLeft/scrollTop` works in most browsers, except older WebKit-based ones, like Safari (bug [5991](https://bugs.webkit.org/show_bug.cgi?id=5991)), where we should use `document.body` instead of `document.documentElement`.

Luckily, we don’t have to remember these peculiarities at all, because the scroll is available in the special properties, `window.pageXOffset/pageYOffset`:

```
alert('Current scroll from the top: ' + window.pageYOffset);
alert('Current scroll from the left: ' + window.pageXOffset);
```

These properties are read-only.

Also available as `window` properties `scrollX` and `scrollY`

For historical reasons, both properties exist, but they are the same:

- `window.pageXOffset` is an alias of `window.scrollX`.
- `window.pageYOffset` is an alias of `window.scrollY`.

> **One-line summary:** `window.pageXOffset/pageYOffset` (aliases: `scrollX/scrollY`) read the current scroll — simple, universal, and read-only.

## [Scrolling: scrollTo, scrollBy, scrollIntoView](#window-scroll)

Important:

This section covers changing the scroll position from code — read it to learn the difference between scrolling *relatively* and scrolling *to absolute coordinates*.

To scroll the page with JavaScript, its DOM must be fully built.

For instance, if we try to scroll the page with a script in `<head>`, it won’t work.

Regular elements can be scrolled by changing `scrollTop/scrollLeft`.

We can do the same for the page using `document.documentElement.scrollTop/scrollLeft` (except Safari, where `document.body.scrollTop/Left` should be used instead).

Alternatively, there’s a simpler, universal solution: special methods [window.scrollBy(x,y)](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollBy) and [window.scrollTo(pageX,pageY)](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo).

- The method `scrollBy(x,y)` scrolls the page *relative to its current position*. For instance, `scrollBy(0,10)` scrolls the page `10px` down.

  The button below demonstrates this:

  window.scrollBy(0,10)
- The method `scrollTo(pageX,pageY)` scrolls the page *to absolute coordinates*, so that the top-left corner of the visible part has coordinates `(pageX, pageY)` relative to the document’s top-left corner. It’s like setting `scrollLeft/scrollTop`.

  To scroll to the very beginning, we can use `scrollTo(0,0)`.

  window.scrollTo(0,0)

These methods work for all browsers the same way.

> **One-line summary:** `scrollBy` moves the page *by* some pixels, `scrollTo` jumps *to* a fixed spot — like walking a few steps versus teleporting to an address.

## [scrollIntoView](#scrollintoview)

This section covers the most convenient scrolling method — read it to learn how to bring any element into view with one call.

For completeness, let’s cover one more method: [elem.scrollIntoView(top)](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView).

The call to `elem.scrollIntoView(top)` scrolls the page to make `elem` visible. It has one argument:

- If `top=true` (that’s the default), then the page will be scrolled to make `elem` appear on the top of the window. The upper edge of the element will be aligned with the window top.
- If `top=false`, then the page scrolls to make `elem` appear at the bottom. The bottom edge of the element will be aligned with the window bottom.

The button below scrolls the page to position itself at the window top:

this.scrollIntoView()

And this button scrolls the page to position itself at the bottom:

this.scrollIntoView(false)

> **One-line summary:** `elem.scrollIntoView(top)` is the "spotlight" button: it scrolls the page until `elem` is on stage, aligned to the top (default) or bottom.

## [Forbid the scrolling](#forbid-the-scrolling)

This section covers freezing the page in place — read it to learn the `overflow: "hidden"` trick and its one drawback.

Sometimes we need to make the document “unscrollable”. For instance, when we need to cover the page with a large message requiring immediate attention, and we want the visitor to interact with that message, not with the document.

To make the document unscrollable, it’s enough to set `document.body.style.overflow = "hidden"`. The page will “freeze” at its current scroll position.

Try it:

document.body.style.overflow = ‘hidden’

document.body.style.overflow = ‘’

The first button freezes the scroll, while the second one releases it.

We can use the same technique to freeze the scroll for other elements, not just for `document.body`.

The drawback of the method is that the scrollbar disappears. If it occupied some space, then that space is now free and the content “jumps” to fill it.

That looks a bit odd, but can be worked around if we compare `clientWidth` before and after the freeze. If it increased (the scrollbar disappeared), then add `padding` to `document.body` in place of the scrollbar to keep the content width the same.

> **One-line summary:** `document.body.style.overflow = "hidden"` is the page's parking brake — but compensate the vanished scrollbar with padding, or the content will jump.

## [Summary](#summary)

This section recaps all the geometry and scrolling tools in two short lists — read it as a cheat sheet before writing layout code.

Geometry:

- Width/height of the visible part of the document (content area width/height): `document.documentElement.clientWidth/clientHeight`
- Width/height of the whole document, with the scrolled out part:

  ```
  let scrollHeight = Math.max(
    document.body.scrollHeight, document.documentElement.scrollHeight,
    document.body.offsetHeight, document.documentElement.offsetHeight,
    document.body.clientHeight, document.documentElement.clientHeight
  );
  ```

Scrolling:

- Read the current scroll: `window.pageYOffset/pageXOffset`.
- Change the current scroll:

  - `window.scrollTo(pageX,pageY)` – absolute coordinates,
  - `window.scrollBy(x,y)` – scroll relative the current place,
  - `elem.scrollIntoView(top)` – scroll to make `elem` visible (align with the top/bottom of the window).

> **One-line summary:** Measure with `clientWidth/clientHeight`, read scroll with `pageXOffset/pageYOffset`, move scroll with `scrollTo`/`scrollBy`/`scrollIntoView` — that's the whole toolkit.