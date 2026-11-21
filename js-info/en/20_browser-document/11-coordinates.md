# Coordinates

> Source: [https://javascript.info/coordinates](https://javascript.info/coordinates)

<!-- fetched: 2026-09-14 -->

To move elements around, you first need to know where they are. That’s what coordinates are for.

Think of giving someone directions: “from your front door” or “from the city center”? Two starting points give two different answers. The browser works the same way, with two systems:

1. **Relative to the window** – similar to `position:fixed`, calculated from the window top/left edge.
   - we’ll denote these coordinates as `clientX/clientY`, the reasoning for such name will become clear later, when we study event properties.
2. **Relative to the document** – similar to `position:absolute` in the document root, calculated from the document top/left edge.
   - we’ll denote them `pageX/pageY`.

When the page is not scrolled at all, the window top and the document top coincide, so both systems give the same numbers. Scroll down, and they split apart: a point in front of your eyes (window) changes, while its place in the document stays put.

On this picture we take a point in the document and demonstrate its coordinates before the scroll (left) and after it (right):

![](/article/coordinates/document-and-window-coordinates-scrolled.svg)

When the document scrolled:

- `pageY` – document-relative coordinate stayed the same, it’s counted from the document top (now scrolled out).
- `clientY` – window-relative coordinate did change (the arrow became shorter), as the same point became closer to window top.

## [Element coordinates: getBoundingClientRect](#element-coordinates-getboundingclientrect)

This section introduces the main tool: getting the coordinates of any element.

The method `elem.getBoundingClientRect()` returns window coordinates for a minimal rectangle that encloses `elem` as an object of built-in [DOMRect](https://www.w3.org/TR/geometry-1/#domrect) class.

Picture laying a cloth snugly around an object: that cloth is the returned rectangle.

Main `DOMRect` properties:

- `x/y` – X/Y-coordinates of the rectangle origin relative to window,
- `width/height` – width/height of the rectangle (can be negative).

Additionally, there are derived properties:

- `top/bottom` – Y-coordinate for the top/bottom rectangle edge,
- `left/right` – X-coordinate for the left/right rectangle edge.

For instance click this button to see its window coordinates:

function showRect(elem) {
let r = elem.getBoundingClientRect();
alert(`x:${r.x}
y:${r.y}
width:${r.width}
height:${r.height}
top:${r.top}
bottom:${r.bottom}
left:${r.left}
right:${r.right}
`);
}

If you scroll the page and repeat, you’ll notice that as window-relative button position changes, its window coordinates (`y/top/bottom` if you scroll vertically) change as well.

Here’s the picture of `elem.getBoundingClientRect()` output:

![](/article/coordinates/coordinates.svg)

As you can see, `x/y` and `width/height` fully describe the rectangle. Derived properties can be easily calculated from them:

- `left = x`
- `top = y`
- `right = x + width`
- `bottom = y + height`

The derived properties are just sums, like knowing a starting point and a distance, then inferring the destination.

Please note:

- Coordinates may be decimal fractions, such as `10.5`. That’s normal, internally browser uses fractions in calculations. We don’t have to round them when setting to `style.left/top`.
- Coordinates may be negative. For instance, if the page is scrolled so that `elem` is now above the window, then `elem.getBoundingClientRect().top` is negative.

Negative numbers are not a bug. They just mean the element is above the visible area — like a building floor numbered -1.

Why derived properties are needed? Why does `top/left` exist if there’s `x/y`?

Mathematically, a rectangle is uniquely defined with its starting point `(x,y)` and the direction vector `(width,height)`. So the additional derived properties are for convenience.

Technically it’s possible for `width/height` to be negative, that allows for “directed” rectangle, e.g. to represent mouse selection with properly marked start and end.

Negative `width/height` values mean that the rectangle starts at its bottom-right corner and then “grows” left-upwards.

Here’s a rectangle with negative `width` and `height` (e.g. `width=-200`, `height=-100`):

![](/article/coordinates/coordinates-negative.svg)

As you can see, `left/top` do not equal `x/y` in such case.

In practice though, `elem.getBoundingClientRect()` always returns positive width/height, here we mention negative `width/height` only for you to understand why these seemingly duplicate properties are not actually duplicates.

Internet Explorer: no support for `x/y`

Internet Explorer doesn’t support `x/y` properties for historical reasons.

So we can either make a polyfill (add getters in `DomRect.prototype`) or just use `top/left`, as they are always the same as `x/y` for positive `width/height`, in particular in the result of `elem.getBoundingClientRect()`.

A polyfill is a “patch kit”: extra JavaScript that adds features an old browser lacks.

Coordinates right/bottom are different from CSS position properties

There are obvious similarities between window-relative coordinates and CSS `position:fixed`.

But in CSS positioning, `right` property means the distance from the right edge, and `bottom` property means the distance from the bottom edge.

If we just look at the picture above, we can see that in JavaScript it is not so. All window coordinates are counted from the top-left corner, including these ones.

Remember: in JavaScript, `right/bottom` are not “distances from the right/bottom edge”. They are still counted from the top-left corner, unlike CSS.

> **One-line summary:** `getBoundingClientRect()` gives the element’s bounding rectangle in window coordinates; derived properties are just arithmetic on `x/y` and `width/height`.

## [elementFromPoint(x, y)](#elementFromPoint)

This section asks the reverse question: given a point, which element sits under it?

The call to `document.elementFromPoint(x, y)` returns the most nested element at window coordinates `(x, y)`.

“Most nested” means deepest in the tree. If text sits in a `<span>` inside a `<p>`, you get the `<span>` — like opening boxes within boxes and taking out the smallest item.

The syntax is:

```
let elem = document.elementFromPoint(x, y);
```

For instance, the code below highlights and outputs the tag of the element that is now in the middle of the window:

```
let centerX = document.documentElement.clientWidth / 2;
let centerY = document.documentElement.clientHeight / 2;

let elem = document.elementFromPoint(centerX, centerY);

elem.style.background = "red";
alert(elem.tagName);
```

As it uses window coordinates, the element may be different depending on the current scroll position.

For out-of-window coordinates the `elementFromPoint` returns `null`

The method `document.elementFromPoint(x,y)` only works if `(x,y)` are inside the visible area.

If any of the coordinates is negative or exceeds the window width/height, then it returns `null`.

The point must be visible. Ask about a point outside the screen, and the method only answers `null` — like knocking on a shop door after closing time.

Here’s a typical error that may occur if we don’t check for it:

```
let elem = document.elementFromPoint(x, y);
// if the coordinates happen to be out of the window, then elem = null
elem.style.background = ''; // Error!
```

> **One-line summary:** `elementFromPoint(x, y)` returns the deepest element at a window-coordinate point, but `null` if the point is outside the visible area.

## [Using for “fixed” positioning](#using-for-fixed-positioning)

This section turns coordinates into something practical: placing an element next to another one.

Most of time we need coordinates in order to position something.

To show something near an element, we can use `getBoundingClientRect` to get its coordinates, and then CSS `position` together with `left/top` (or `right/bottom`).

For instance, the function `createMessageUnder(elem, html)` below shows the message under `elem`:

```
let elem = document.getElementById("coords-show-mark");

function createMessageUnder(elem, html) {
  // create message element
  let message = document.createElement('div');
  // better to use a css class for the style here
  message.style.cssText = "position:fixed; color: red";

  // assign coordinates, don't forget "px"!
  let coords = elem.getBoundingClientRect();

  message.style.left = coords.left + "px";
  message.style.top = coords.bottom + "px";

  message.innerHTML = html;

  return message;
}

// Usage:
// add it for 5 seconds in the document
let message = createMessageUnder(elem, 'Hello, world!');
document.body.append(message);
setTimeout(() => message.remove(), 5000);
```

Click the button to run it:

Button with id=“coords-show-mark”, the message will appear under it

The code can be modified to show the message at the left, right, below, apply CSS animations to “fade it in” and so on. That’s easy, as we have all the coordinates and sizes of the element.

But note the important detail: when the page is scrolled, the message flows away from the button.

This is the classic pitfall. The message uses `position:fixed`, so it sticks to the window. The page scrolls under it. Like a sticky note pasted on the bus window while the scenery moves.

The reason is obvious: the message element relies on `position:fixed`, so it remains at the same place of the window while the page scrolls away.

To change that, we need to use document-based coordinates and `position:absolute`.

> **One-line summary:** Get coordinates from `getBoundingClientRect` and place elements with `position:fixed` — but remember, scrolling moves the page while the fixed element stays put.

## [Document coordinates](#getCoords)

This section covers the second system: coordinates measured from the document, not the window.

Document-relative coordinates start from the upper-left corner of the document, not the window.

In CSS, window coordinates correspond to `position:fixed`, while document coordinates are similar to `position:absolute` on top.

Analogy: `fixed` is a sticker on the bus window, `absolute` is a nail in the bus wall. The bus drives; the sticker stays glued to the glass, the nail travels with the bus.

We can use `position:absolute` and `top/left` to put something at a certain place of the document, so that it remains there during a page scroll. But we need the right coordinates first.

There’s no standard method to get the document coordinates of an element. But it’s easy to write it.

The two coordinate systems are connected by the formula:

- `pageY` = `clientY` + height of the scrolled-out vertical part of the document.
- `pageX` = `clientX` + width of the scrolled-out horizontal part of the document.

The function `getCoords(elem)` will take window coordinates from `elem.getBoundingClientRect()` and add the current scroll to them:

```
// get document coordinates of the element
function getCoords(elem) {
  let box = elem.getBoundingClientRect();

  return {
    top: box.top + window.pageYOffset,
    right: box.right + window.pageXOffset,
    bottom: box.bottom + window.pageYOffset,
    left: box.left + window.pageXOffset
  };
}
```

If in the example above we used it with `position:absolute`, then the message would stay near the element on scroll.

The formula is a single addition: document coordinates = window coordinates + the scrolled-out part of the document.

The modified `createMessageUnder` function:

```
function createMessageUnder(elem, html) {
  let message = document.createElement('div');
  message.style.cssText = "position:absolute; color: red";

  let coords = getCoords(elem);

  message.style.left = coords.left + "px";
  message.style.top = coords.bottom + "px";

  message.innerHTML = html;

  return message;
}
```

## [Summary](#summary)

A quick recap of the two systems before the practice tasks.

Any point on the page has coordinates:

1. Relative to the window – `elem.getBoundingClientRect()`.
2. Relative to the document – `elem.getBoundingClientRect()` plus the current page scroll.

Window coordinates are great to use with `position:fixed`, and document coordinates do well with `position:absolute`.

Both coordinate systems have their pros and cons; there are times we need one or the other one, just like CSS `position` `absolute` and `fixed`.

> **One-line summary:** Window coordinates come from `getBoundingClientRect()`, document coordinates add the scroll; one pairs with `position:fixed`, the other with `position:absolute`.

---

---

## Tasks

## [Tasks](#tasks)

### [Find window coordinates of the field](#find-window-coordinates-of-the-field)

importance: 5

A hands-on drill with `getBoundingClientRect` and border properties.

In the iframe below you can see a document with the green “field”.

Use JavaScript to find window coordinates of corners pointed by with arrows.

There’s a small feature implemented in the document for convenience. A click at any place shows coordinates there.

Your code should use DOM to get window coordinates of:

1. Upper-left, outer corner (that’s simple).
2. Bottom-right, outer corner (simple too).
3. Upper-left, inner corner (a bit harder).
4. Bottom-right, inner corner (there are several ways, choose one).

The coordinates that you calculate should be the same as those returned by the mouse click.

P.S. The code should also work if the element has another size or border, not bound to any fixed values.

[Open a sandbox for the task.](https://plnkr.co/edit/XKeG6RccvYDmVJg6?p=preview)

solution

Outer corners

#### Outer corners

Outer corners are basically what we get from [elem.getBoundingClientRect()](https://developer.mozilla.org/en-US/docs/DOM/element.getBoundingClientRect).

Outer corners come for free — no extra math needed.

Coordinates of the upper-left corner `answer1` and the bottom-right corner `answer2`:

```
let coords = elem.getBoundingClientRect();

let answer1 = [coords.left, coords.top];
let answer2 = [coords.right, coords.bottom];
```

Left-upper inner corner

#### Left-upper inner corner

That differs from the outer corner by the border width. A reliable way to get the distance is `clientLeft/clientTop`:

The inner corner is inset by exactly the border thickness, which `clientLeft/clientTop` reports.

```
let answer3 = [coords.left + field.clientLeft, coords.top + field.clientTop];
```

Right-bottom inner corner

#### Right-bottom inner corner

In our case we need to substract the border size from the outer coordinates.

We could use CSS way:

```
let answer4 = [
  coords.right - parseInt(getComputedStyle(field).borderRightWidth),
  coords.bottom - parseInt(getComputedStyle(field).borderBottomWidth)
];
```

An alternative way would be to add `clientWidth/clientHeight` to coordinates of the left-upper corner. That’s probably even better:

```
let answer4 = [
  coords.left + elem.clientLeft + elem.clientWidth,
  coords.top + elem.clientTop + elem.clientHeight
];
```

[Open the solution in a sandbox.](https://plnkr.co/edit/IBrRCQXy9m5vPo60?p=preview)

> **One-line summary:** Outer corners come straight from `getBoundingClientRect()`, inner corners step in by the border thickness via `clientLeft/clientTop`.

### [Show a note near the element](#show-a-note-near-the-element)

importance: 5

This task is about placing a note next to an element, at one of three given positions.

Create a function `positionAt(anchor, position, elem)` that positions `elem`, depending on `position` near `anchor` element.

The `position` must be a string with any one of 3 values:

- `"top"` – position `elem` right above `anchor`
- `"right"` – position `elem` immediately at the right of `anchor`
- `"bottom"` – position `elem` right below `anchor`

It’s used inside function `showNote(anchor, position, html)`, provided in the task source code, that creates a “note” element with given `html` and shows it at the given `position` near the `anchor`.

Here’s the demo of notes:

[Open a sandbox for the task.](https://plnkr.co/edit/7i4DSsh8UGU7my5X?p=preview)

solution

In this task we only need to accurately calculate the coordinates. See the code for details.

Please note: the elements must be in the document to read `offsetHeight` and other properties.
A hidden (`display:none`) or out of the document element has no size.

Easy-to-miss point: an element must be in the document to have a size. A hidden element is like an item in a sealed box — it exists, but you can’t measure it yet.

[Open the solution in a sandbox.](https://plnkr.co/edit/KpPSh1WNclyAoe8B?p=preview)

> **One-line summary:** The only job is precise coordinate math; remember that hidden or detached elements have no measurable size.

### [Show a note near the element (absolute)](#show-a-note-near-the-element-absolute)

importance: 5

Modify the solution of the [previous task](/task/position-at) so that the note uses `position:absolute` instead of `position:fixed`.

That will prevent its “runaway” from the element when the page scrolls.

Take the solution of that task as a starting point. To test the scroll, add the style `<body style="height: 2000px">`.

solution

The solution is actually pretty simple:

- Use `position:absolute` in CSS instead of `position:fixed` for `.note`.
- Use the function [getCoords()](/coordinates#getCoords) from the chapter [Coordinates](/coordinates) to get document-relative coordinates.

[Open the solution in a sandbox.](https://plnkr.co/edit/faOuXhUKYA1U0wWo?p=preview)

> **One-line summary:** Switch `position:fixed` to `position:absolute` and use `getCoords()` so the note sticks to the document and never “runs away”.

### [Position the note inside (absolute)](#position-the-note-inside-absolute)

importance: 5

Extend the previous task [Show a note near the element (absolute)](/task/position-at-absolute): teach the function `positionAt(anchor, position, elem)` to insert `elem` inside the `anchor`.

New values for `position`:

- `top-out`, `right-out`, `bottom-out` – work the same as before, they insert the `elem` over/right/under `anchor`.
- `top-in`, `right-in`, `bottom-in` – insert `elem` inside the `anchor`: stick it to the upper/right/bottom edge.

For instance:

```
// shows the note above blockquote
positionAt(blockquote, "top-out", note);

// shows the note inside blockquote, at the top
positionAt(blockquote, "top-in", note);
```

The result:

As the source code, take the solution of the task [Show a note near the element (absolute)](/task/position-at-absolute).

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/tzu5AT4fJA5WaMtF?p=preview)

> **One-line summary:** Extend `positionAt` with `-out` values (place outside the edge) and `-in` values (stick inside the edge) of the `anchor`.