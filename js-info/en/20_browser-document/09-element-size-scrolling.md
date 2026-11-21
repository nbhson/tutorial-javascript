# Element size and scrolling

> Source: [https://javascript.info/size-and-scroll](https://javascript.info/size-and-scroll)

<!-- fetched: 2026-09-14 -->

JavaScript gives us many properties for reading an element’s width, height and geometry. Picture an element as a parcel: an outer shell, inner padding, and the space for contents.

We often need them when moving or positioning elements in JavaScript.

## [Sample element](#sample-element)

This section introduces the sample element we’ll measure throughout the chapter. Knowing it well makes the numbers later easy to follow.

As a sample element to demonstrate properties we’ll use the one given below:

```
<div id="example">
  ...Text...
</div>
<style>
  #example {
    width: 300px;
    height: 200px;
    border: 25px solid #E8C48F;
    padding: 20px;
    overflow: auto;
  }
</style>
```

It has the border, padding and scrolling. The full set of features. There are no margins, as they are not the part of the element itself, and there are no special properties for them.

The element looks like this:

![](/article/size-and-scroll/metric-css.svg)

You can [open the document in the sandbox](https://plnkr.co/edit/xPOfAnuT7lGQc7dP?p=preview).

Mind the scrollbar

The picture above shows the trickiest case: the element has a scrollbar. Some browsers (not all) reserve space for it by taking it from the content (labeled as “content width” above).

So, without scrollbar the content width would be `300px`. But if the scrollbar is `16px` wide (it varies by device and browser), only `300 - 16 = 284px` remains. Examples in this chapter assume a scrollbar, so the numbers stay consistent. Without it, calculations are simpler.

The `padding-bottom` area may be filled with text

Our illustrations usually show paddings empty. But if text overflows the element, browsers draw it over `padding-bottom`. That’s normal.

> **One-line summary:** The sample element has border, padding and a scrollbar — a “full kit” for practicing every measurement in this chapter.

## [Geometry](#geometry)

This section shows the whole geometry map first. Seeing the big picture keeps you from getting lost later.

Here’s the overall picture with geometry properties:

![](/article/size-and-scroll/metric-all.svg)

Values of these properties are technically numbers, but these numbers are “of pixels”. In plain words: they are pixel measurements.

Let’s start exploring the properties starting from the outside of the element — like peeling an onion, outside in.

> **One-line summary:** Geometry properties return pixel numbers; we’ll walk them from the outermost layer inward.

## [offsetParent, offsetLeft/Top](#offsetparent-offsetleft-top)

This section answers “measured from what?”. When you position an element, you need to know the reference point.

These properties are rarely needed, but still they are the “most outer” geometry properties, so we’ll start with them.

The `offsetParent` is the nearest ancestor that the browser uses for calculating coordinates during rendering. Think of it as the “survey marker” for measuring.

That’s the nearest ancestor that is one of the following:

1. CSS-positioned (`position` is `absolute`, `relative`, `fixed` or `sticky`), or
2. `<td>`, `<th>`, or `<table>`, or
3. `<body>`.

Properties `offsetLeft/offsetTop` provide x/y coordinates relative to `offsetParent` upper-left corner. Like measuring your spot from the corner of the yard, not from the far end of the street.

In the example below the inner `<div>` has `<main>` as `offsetParent` and `offsetLeft/offsetTop` shifts from its upper-left corner (`180`):

```
<main style="position: relative" id="main">
  <article>
    <div id="example" style="position: absolute; left: 180px; top: 180px">...</div>
  </article>
</main>
<script>
  alert(example.offsetParent.id); // main
  alert(example.offsetLeft); // 180 (note: a number, not a string "180px")
  alert(example.offsetTop); // 180
</script>
```

![](/article/size-and-scroll/metric-offset-parent.svg)

There are several occasions when `offsetParent` is `null`:

1. For not shown elements (`display:none` or not in the document).
2. For `<body>` and `<html>`.
3. For elements with `position:fixed`.

> **One-line summary:** `offsetParent` is the reference point for coordinates, and `offsetLeft/offsetTop` are distances from that point.

## [offsetWidth/Height](#offsetwidth-height)

This section measures the element as a whole, borders included. It’s the simplest and most used measurement.

Now let’s move on to the element itself.

These two properties are the simplest ones. They provide the “outer” width/height of the element. Or, in other words, its full size including borders. Think of measuring a parcel from its very outer edge, tape included.

![](/article/size-and-scroll/metric-offset-width-height.svg)

For our sample element:

- `offsetWidth = 390` – the outer width, can be calculated as inner CSS-width (`300px`) plus paddings (`2 * 20px`) and borders (`2 * 25px`).
- `offsetHeight = 290` – the outer height.

Geometry properties are zero/null for elements that are not displayed

Geometry properties are calculated only for displayed elements.

If an element (or any of its ancestors) has `display:none` or is not in the document, then all geometry properties are zero (or `null` for `offsetParent`).

For example, `offsetParent` is `null`, and `offsetWidth`, `offsetHeight` are `0` when we created an element, but haven’t inserted it into the document yet, or it (or its ancestor) has `display:none`.

We can use this to check if an element is hidden, like this:

```
function isHidden(elem) {
  return !elem.offsetWidth && !elem.offsetHeight;
}
```

Please note that such `isHidden` returns `true` for elements that are on-screen, but have zero sizes.

> **One-line summary:** `offsetWidth/offsetHeight` give the full outer size including borders, and are always 0 for hidden elements.

## [clientTop/Left](#clienttop-left)

This section measures the borders. Sounds trivial, but there’s a small trap below.

Inside the element we have the borders.

To measure them, there are properties `clientTop` and `clientLeft`.

In our example:

- `clientLeft = 25` – left border width
- `clientTop = 25` – top border width

![](/article/size-and-scroll/metric-client-left-top.svg)

…But to be precise – these properties are not border width/height, but rather relative coordinates of the inner side from the outer side.

What’s the difference?

It shows when the document runs right-to-left (an Arabic or Hebrew operating system). The scrollbar then sits on the left, not the right. And `clientLeft` also includes the scrollbar width.

In that case, `clientLeft` would be not `25`, but with the scrollbar width `25 + 16 = 41`.

Here’s the example in hebrew:

![](/article/size-and-scroll/metric-client-left-top-rtl.svg)

> **One-line summary:** `clientTop/clientLeft` measure from the outer to the inner corner — usually the border thickness, unless the scrollbar sits on the left.

## [clientWidth/Height](#clientwidth-height)

This section measures the “inside” of the element. You need it to know the space really available for content.

These properties provide the size of the area inside the element borders.

They include the content width together with paddings, but without the scrollbar. Picture measuring the tabletop inside the frame, the cloth included, but the blocking chair excluded:

![](/article/size-and-scroll/metric-client-width-height.svg)

On the picture above let’s first consider `clientHeight`.

There’s no horizontal scrollbar, so it’s exactly the sum of what’s inside the borders: CSS-height `200px` plus top and bottom paddings (`2 * 20px`) total `240px`.

Now `clientWidth` – here the content width is not `300px`, but `284px`, because `16px` are occupied by the scrollbar. So the sum is `284px` plus left and right paddings, total `324px`.

**If there are no paddings, then `clientWidth/Height` is exactly the content area, inside the borders and the scrollbar (if any).**

![](/article/size-and-scroll/metric-client-width-nopadding.svg)

So when there’s no padding we can use `clientWidth/clientHeight` to get the content area size.

> **One-line summary:** `clientWidth/clientHeight` measure the area inside the borders (paddings in, scrollbar out) — the space really available for content.

## [scrollWidth/Height](#scrollwidth-height)

This section counts the hidden, scrolled-away content too. You need it to know the total content size, not just the visible slice.

These properties are like `clientWidth/clientHeight`, but they also include the scrolled out (hidden) parts. Imagine a paper scroll: `clientHeight` is the part on the desk, `scrollHeight` is the whole paper.

![](/article/size-and-scroll/metric-scroll-width-height.svg)

On the picture above:

- `scrollHeight = 723` – is the full inner height of the content area including the scrolled out parts.
- `scrollWidth = 324` – is the full inner width, here we have no horizontal scroll, so it equals `clientWidth`.

We can use these properties to expand the element wide to its full width/height.

Like this:

```
// expand the element to the full content height
element.style.height = `${element.scrollHeight}px`;
```

Click the button to expand the element:

text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text text

element.style.height = `${element.scrollHeight}px`

## [scrollLeft/scrollTop](#scrollleft-scrolltop)

This section tracks “how far have we scrolled”. You need it to read or control the scroll position.

Properties `scrollLeft/scrollTop` are the width/height of the hidden, scrolled out part of the element. Like a bookmark in a book: it tells which page you’re on.

On the picture below we can see `scrollHeight` and `scrollTop` for a block with a vertical scroll.

![](/article/size-and-scroll/metric-scroll-top.svg)

In other words, `scrollTop` is “how much is scrolled up”.

`scrollLeft/scrollTop` can be modified

Most of the geometry properties here are read-only, but `scrollLeft/scrollTop` can be changed, and the browser will scroll the element.

If you click the element below, the code `elem.scrollTop += 10` executes. That makes the element content scroll `10px` down.

Click  
Me  
1  
2  
3  
4  
5  
6  
7  
8  
9

Setting `scrollTop` to `0` or a big value, such as `1e9` will make the element scroll to the very top/bottom respectively.

> **One-line summary:** `scrollTop/scrollLeft` tell how far you’ve scrolled — and they’re the rare writable ones that actually scroll the element.

## [Don’t take width/height from CSS](#don-t-take-width-height-from-css)

This section warns about a popular trap: reading sizes from CSS. It deserves its own section.

We’ve just covered geometry properties of DOM elements, that can be used to get widths, heights and calculate distances.

But as we know from the chapter [Styles and classes](/styles-and-classes), we can read CSS-height and width using `getComputedStyle`.

So why not to read the width of an element with `getComputedStyle`, like this?

```
let elem = document.body;

alert( getComputedStyle(elem).width ); // show CSS width for elem
```

Why should we use geometry properties instead? There are two reasons:

1. First, CSS `width/height` depend on another property: `box-sizing` that defines “what is” CSS width and height. A change in `box-sizing` for CSS purposes may break such JavaScript.
2. Second, CSS `width/height` may be `auto`, for instance for an inline element:

   ```
   <span id="elem">Hello!</span>

   <script>
     alert( getComputedStyle(elem).width ); // auto
   </script>
   ```

   From the CSS standpoint, `width:auto` is perfectly normal, but in JavaScript we need an exact size in `px` that we can use in calculations. So here CSS width is useless.

And there’s one more reason: a scrollbar. Sometimes the code that works fine without a scrollbar becomes buggy with it, because a scrollbar takes the space from the content in some browsers. So the real width available for the content is *less* than CSS width. And `clientWidth/clientHeight` take that into account.

…But with `getComputedStyle(elem).width` the situation is different. Some browsers (e.g. Chrome) return the real inner width, minus the scrollbar, and some of them (e.g. Firefox) – CSS width (ignore the scrollbar). Such cross-browser differences is the reason not to use `getComputedStyle`, but rather rely on geometry properties.

If your browser reserves the space for a scrollbar (most browsers for Windows do), then you can test it below.

The element with text has CSS `width:300px`.

On a Desktop Windows OS, Firefox, Chrome, Edge all reserve the space for the scrollbar. But Firefox shows `300px`, while Chrome and Edge show less. That’s because Firefox returns the CSS width and other browsers return the “real” width.

Please note that the described difference is only about reading `getComputedStyle(...).width` from JavaScript, visually everything is correct.

> **One-line summary:** Skip `getComputedStyle` for sizes — use geometry properties for exact, browser-stable pixel numbers.

## [Summary](#summary)

Let’s put all the measurements on one card for quick lookup.

Elements have the following geometry properties:

- `offsetParent` – is the nearest positioned ancestor or `td`, `th`, `table`, `body`.
- `offsetLeft/offsetTop` – coordinates relative to the upper-left edge of `offsetParent`.
- `offsetWidth/offsetHeight` – “outer” width/height of an element including borders.
- `clientLeft/clientTop` – the distances from the upper-left outer corner to the upper-left inner (content + padding) corner. For left-to-right OS they are always the widths of left/top borders. For right-to-left OS the vertical scrollbar is on the left so `clientLeft` includes its width too.
- `clientWidth/clientHeight` – the width/height of the content including paddings, but without the scrollbar.
- `scrollWidth/scrollHeight` – the width/height of the content, just like `clientWidth/clientHeight`, but also include scrolled-out, invisible part of the element.
- `scrollLeft/scrollTop` – width/height of the scrolled out upper part of the element, starting from its upper-left corner.

All properties are read-only except `scrollLeft/scrollTop` that make the browser scroll the element if changed.

> **One-line summary:** Remember four groups: offset (position + outer size), client (inside the borders), scroll (including hidden parts), and the writable `scrollTop/scrollLeft`.

---

---

## Tasks

## [Tasks](#tasks)

### [What's the scroll from the bottom?](#what-s-the-scroll-from-the-bottom)

importance: 5

This task practices computing “how much is left to scroll”. You’ll combine three properties you just learned.

The `elem.scrollTop` property is the size of the scrolled out part from the top. How to get the size of the bottom scroll (let’s call it `scrollBottom`)?

Write the code that works for an arbitrary `elem`.

P.S. Please check your code: if there’s no scroll or the element is fully scrolled down, then it should return `0`.

solution

The solution is:

```
let scrollBottom = elem.scrollHeight - elem.scrollTop - elem.clientHeight;
```

In other words: (full height) minus (scrolled out top part) minus (visible part) – that’s exactly the scrolled out bottom part.

### [What is the scrollbar width?](#what-is-the-scrollbar-width)

importance: 3

This task measures the scrollbar by subtraction. One more “minus one number” trick.

Write the code that returns the width of a standard scrollbar.

For Windows it usually varies between `12px` and `20px`. If the browser doesn’t reserve any space for it (the scrollbar is half-translucent over the text, also happens), then it may be `0px`.

P.S. The code should work for any HTML document, do not depend on its content.

solution

To get the scrollbar width, we can create an element with the scroll, but without borders and paddings.

Then the difference between its full width `offsetWidth` and the inner content area width `clientWidth` will be exactly the scrollbar:

```
// create a div with the scroll
let div = document.createElement('div');

div.style.overflowY = 'scroll';
div.style.width = '50px';
div.style.height = '50px';

// must put it in the document, otherwise sizes will be 0
document.body.append(div);
let scrollWidth = div.offsetWidth - div.clientWidth;

div.remove();

alert(scrollWidth);
```

### [Place the ball in the field center](#place-the-ball-in-the-field-center)

importance: 5

This classic task centers a ball in the field. You’ll combine coordinates and sizes from this chapter.

Here’s how the source document looks:

What are coordinates of the field center?

Calculate them and use to place the ball into the center of the green field:

- The element should be moved by JavaScript, not CSS.
- The code should work with any ball size (`10`, `20`, `30` pixels) and any field size, not be bound to the given values.

P.S. Sure, centering could be done with CSS, but here we want exactly JavaScript. Further we’ll meet other topics and more complex situations when JavaScript must be used. Here we do a “warm-up”.

[Open a sandbox for the task.](https://plnkr.co/edit/vrbv3tdVE12i9qWj?p=preview)

solution

The ball has `position:absolute`. It means that its `left/top` coordinates are measured from the nearest positioned element, that is `#field` (because it has `position:relative`).

The coordinates start from the inner left-upper corner of the field:

![](/task/put-ball-in-center/field.svg)

The inner field width/height is `clientWidth/clientHeight`. So the field center has coordinates `(clientWidth/2, clientHeight/2)`.

…But if we set `ball.style.left/top` to such values, then not the ball as a whole, but the left-upper edge of the ball would be in the center:

```
ball.style.left = Math.round(field.clientWidth / 2) + 'px';
ball.style.top = Math.round(field.clientHeight / 2) + 'px';
```

Here’s how it looks:

To align the ball center with the center of the field, we should move the ball to the half of its width to the left and to the half of its height to the top:

```
ball.style.left = Math.round(field.clientWidth / 2 - ball.offsetWidth / 2) + 'px';
ball.style.top = Math.round(field.clientHeight / 2 - ball.offsetHeight / 2) + 'px';
```

Now the ball is finally centered.

Attention: the pitfall!

The code won’t work reliably while `<img>` has no width/height:

```
<img src="ball.png" id="ball">
```

When the browser does not know the width/height of an image (from tag attributes or CSS), then it assumes them to equal `0` until the image finishes loading.

So the value of `ball.offsetWidth` will be `0` until the image loads. That leads to wrong coordinates in the code above.

After the first load, the browser usually caches the image, and on reloads it will have the size immediately. But on the first load the value of `ball.offsetWidth` is `0`.

We should fix that by adding `width/height` to `<img>`:

```
<img src="ball.png" width="40" height="40" id="ball">
```

…Or provide the size in CSS:

```
#ball {
  width: 40px;
  height: 40px;
}
```

[Open the solution in a sandbox.](https://plnkr.co/edit/R5JkVBsfnBee3d4x?p=preview)

### [The difference: CSS width versus clientWidth](#the-difference-css-width-versus-clientwidth)

importance: 5

This final task checks your understanding. List the differences between the two ways of measuring.

What’s the difference between `getComputedStyle(elem).width` and `elem.clientWidth`?

Give at least 3 differences. The more the better.

solution

Differences:

1. `clientWidth` is numeric, while `getComputedStyle(elem).width` returns a string with `px` at the end.
2. `getComputedStyle` may return non-numeric width like `"auto"` for an inline element.
3. `clientWidth` is the inner content area of the element plus paddings, while CSS width (with standard `box-sizing`) is the inner content area *without paddings*.
4. If there’s a scrollbar and the browser reserves the space for it, some browser substract that space from CSS width (cause it’s not available for content any more), and some do not. The `clientWidth` property is always the same: scrollbar size is substracted if reserved.