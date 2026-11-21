# Styles and classes

> Source: [https://javascript.info/styles-and-classes](https://javascript.info/styles-and-classes)

<!-- fetched: 2026-09-14 -->

Here's an important rule before we touch JavaScript's ways with styles and classes. It sounds obvious, but people break it all the time.

There are generally two ways to style an element:

1. Create a class in CSS and add it: `<div class="...">`
2. Write properties directly into `style`: `<div style="...">`.

JavaScript can modify both classes and `style` properties.

Always prefer CSS classes over `style`. Treat `style` as a backup, used only when classes "can't handle it" — like keeping tools in a toolbox instead of scattering them around the house.

For example, `style` is fine when we calculate an element's coordinates on the fly and set them from JavaScript, like this:

```
let top = /* complex calculations */;
let left = /* complex calculations */;

elem.style.left = left; // e.g '123px', calculated at run-time
elem.style.top = top; // e.g '456px'
```

For other cases — making text red, adding a background icon — describe it in CSS, then add the class (JavaScript can do that). It's more flexible and easier to maintain.

> **One-line summary:** style with CSS classes by default; reach for `elem.style` only when values must be computed at runtime.

## [className and classList](#classname-and-classlist)

Changing a class is one of the most common actions in scripts. This section shows the two tools for it.

In the ancient time, JavaScript had a limitation: a reserved word like `"class"` could not be an object property. That's gone now, but back then `elem.class` was impossible.

So a similar-looking property was introduced: `"className"`. `elem.className` maps to the `"class"` attribute.

For instance:

```
<body class="main page">
  <script>
    alert(document.body.className); // main page
  </script>
</body>
```

Assigning to `elem.className` replaces the whole string of classes. Sometimes that's what we need. Often we just want to add or remove a single class — like inviting one more guest without clearing the whole table.

Another property handles that: `elem.classList`.

`elem.classList` is a special object with methods to `add/remove/toggle` a single class.

For instance:

```
<body class="main page">
  <script>
    // add a class
    document.body.classList.add('article');

    alert(document.body.className); // main page article
  </script>
</body>
```

So we can work with the full class string via `className`, or with single classes via `classList`. Pick by need.

Methods of `classList`:

- `elem.classList.add/remove("class")` – adds/removes the class.
- `elem.classList.toggle("class")` – adds the class if missing, removes it otherwise. Like a light switch.
- `elem.classList.contains("class")` – checks for the given class, returns `true/false`.

Besides, `classList` is iterable, so we can list all classes with `for..of`, like this:

```
<body class="main page">
  <script>
    for (let name of document.body.classList) {
      alert(name); // main, and then page
    }
  </script>
</body>
```

> **One-line summary:** `className` replaces the whole class string; `classList` adds/removes/toggles single classes.

## [Element style](#element-style)

This section is about reading and writing inline styles — you'll use it whenever you tweak styles from JS.

The property `elem.style` is an object that mirrors the `"style"` attribute. Setting `elem.style.width="100px"` works the same as writing `width:100px` into the attribute.

Multi-word properties use camelCase:

```
background-color  => elem.style.backgroundColor
z-index           => elem.style.zIndex
border-left-width => elem.style.borderLeftWidth
```

For instance:

```
document.body.style.backgroundColor = prompt('background color?', 'green');
```

Browser-prefixed properties like `-moz-border-radius`, `-webkit-border-radius` follow the same rule: a dash means upper case.

For instance:

```
button.style.MozBorderRadius = '5px';
button.style.WebkitBorderRadius = '5px';
```

> **One-line summary:** `elem.style` mirrors the `style` attribute; CSS dashes become camelCase.

## [Resetting the style property](#resetting-the-style-property)

Sometimes we set a style property, then want to remove it later.

For instance, to hide an element: `elem.style.display = "none"`.

Later we may want `style.display` gone, as if it were never set. Don't use `delete elem.style.display`. Assign an empty string instead: `elem.style.display = ""`.

```
// if we run this code, the <body> will blink
document.body.style.display = "none"; // hide

setTimeout(() => document.body.style.display = "", 1000); // back to normal
```

With `style.display` set to an empty string, the browser applies CSS classes and built-in styles normally — as if `style.display` never existed.

There's also a dedicated method, `elem.style.removeProperty('style property')`. We can remove a property like this:

```
document.body.style.background = 'red'; //set background to red

setTimeout(() => document.body.style.removeProperty('background'), 1000); // remove background after 1 second
```

Full rewrite with `style.cssText`

Normally we assign style properties one by one with `style.*`. We can't do `div.style="color: red; width: 100px"`, because `div.style` is an object, and it's read-only.

To set the whole style as one string, there's a special property `style.cssText`:

```
<div id="div">Button</div>

<script>
  // we can set special style flags like "important" here
  div.style.cssText=`color: red !important;
    background-color: yellow;
    width: 100px;
    text-align: center;
  `;

  alert(div.style.cssText);
</script>
```

This property is rarely used. Assigning it wipes all existing styles: it replaces, it doesn't add. It may delete something you needed. But it's safe for new elements, when no existing style is at risk.

The same result via an attribute: `div.setAttribute('style', 'color: red...')`.

> **One-line summary:** reset a style with `""` or `removeProperty()`; `cssText` replaces the whole style string — handle with care.

## [Mind the units](#mind-the-units)

Don't forget CSS units. Without them the assignment is silently ignored — like mailing a letter with no address.

For instance, don't set `elem.style.top` to `10`. Set it to `10px`. Otherwise nothing happens:

```
<body>
  <script>
    // doesn't work!
    document.body.style.margin = 20;
    alert(document.body.style.margin); // '' (empty string, the assignment is ignored)

    // now add the CSS unit (px) - and it works
    document.body.style.margin = '20px';
    alert(document.body.style.margin); // 20px

    alert(document.body.style.marginTop); // 20px
    alert(document.body.style.marginLeft); // 20px
  </script>
</body>
```

Note: in the last lines the browser "unpacks" `style.margin` and infers `style.marginLeft` and `style.marginTop` from it.

> **One-line summary:** always add units (`'20px'`) when assigning to `elem.style`, or the value is ignored.

## [Computed styles: getComputedStyle](#computed-styles-getcomputedstyle)

Modifying a style is easy. But how do you *read* it?

Say we want an element's size, margins, or color. Where do we get them?

**The `style` property only reflects the value of the `"style"` attribute — no CSS cascade.**

So `elem.style` can't read anything coming from CSS classes. It only reads the note stuck on the door, not the blueprint of the house.

For instance, here `style` doesn't see the margin:

```
<head>
  <style> body { color: red; margin: 5px } </style>
</head>
<body>

  The red text
  <script>
    alert(document.body.style.color); // empty
    alert(document.body.style.marginTop); // empty
  </script>
</body>
```

…But what if we need to grow the margin by `20px`? Then we need its current value first.

There's another method for that: `getComputedStyle`.

The syntax is:

```
getComputedStyle(element, [pseudo])
```

element
:   Element to read the value for.

pseudo
:   A pseudo-element if required, for instance `::before`. An empty string or no argument means the element itself.

The result is an object with styles, like `elem.style`, but now counting all CSS classes.

For instance:

```
<head>
  <style> body { color: red; margin: 5px } </style>
</head>
<body>

  <script>
    let computedStyle = getComputedStyle(document.body);

    // now we can read the margin and the color from it

    alert( computedStyle.marginTop ); // 5px
    alert( computedStyle.color ); // rgb(255, 0, 0)
  </script>

</body>
```

Computed and resolved values

Two concepts exist in [CSS](https://drafts.csswg.org/cssom/#resolved-values):

1. A *computed* style value is the value after all CSS rules and inheritance are applied through the cascade. It can look like `height:1em` or `font-size:125%` — units still "raw".
2. A *resolved* style value is the one finally applied to the element. Values like `1em` or `125%` are relative. The browser takes the computed value and turns all units fixed and absolute: `height:20px` or `font-size:16px`. For geometry, resolved values may be fractional, like `width:50.5px`.

Long ago, `getComputedStyle` was built to return computed values. But resolved values turned out far more handy, so the standard changed.

Nowadays `getComputedStyle` returns the resolved value, usually in `px` for geometry.

`getComputedStyle` requires the full property name

Always ask for the exact property you want: `paddingLeft`, `marginTop`, `borderTopWidth`. Anything less and the result is not guaranteed.

For instance, given `paddingLeft/paddingTop`, what should `getComputedStyle(elem).padding` return? Nothing, or a "generated" value from the known paddings? The spec says nothing here.

Styles applied to `:visited` links are hidden!

Visited links can be colored with the `:visited` CSS pseudoclass.

But `getComputedStyle` can't read that color. Otherwise any page could plant a link, check the styles, and learn which sites you visited — a privacy hole.

JavaScript can't see `:visited` styles at all. CSS also forbids geometry-changing styles in `:visited`, closing the side door. It's a privacy fence, and a good one.

> **One-line summary:** `getComputedStyle` returns the final resolved styles from all CSS, except `:visited` styles which stay hidden.

## [Summary](#summary)

Let's pack it all up.

To manage classes, there are two DOM properties:

- `className` – the string value, good for managing the whole set of classes.
- `classList` – the object with methods `add/remove/toggle/contains`, good for individual classes.

To change the styles:

- The `style` property is an object with camelCased styles. Reading and writing it means modifying individual properties in the `"style"` attribute. For `important` and other rare stuff, see the method list at [MDN](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleDeclaration).
- The `style.cssText` property corresponds to the whole `"style"` attribute — the full string of styles.

To read the resolved styles (counting all classes, after all CSS is applied and values finalized):

- `getComputedStyle(elem, [pseudo])` returns a style-like object with them. Read-only.

> **One-line summary:** `className`/`classList` manage classes, `style`/`cssText` write styles, `getComputedStyle` reads final styles.

---

---

## Tasks

## [Tasks](#tasks)

### [Create a notification](#create-a-notification)

importance: 5

Write a function `showNotification(options)` that creates a notification: `<div class="notification">` with the given content. The notification must disappear on its own after 1.5 seconds.

The options are:

```
// shows an element with the text "Hello" near the right-top of the window
showNotification({
  top: 10, // 10px from the top of the window (by default 0px)
  right: 10, // 10px from the right edge of the window (by default 0px)
  html: "Hello!", // the HTML of notification
  className: "welcome" // an additional class for the div (optional)
});
```

[Demo in new window](https://en.js.cx/task/create-notification/solution/)

Use CSS positioning to place the element at the given top/right coordinates. The source document already has the necessary styles.

[Open a sandbox for the task.](https://plnkr.co/edit/TYrJoVr9FomtsmT4?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/Qo5nJ3qMmbNMvej2?p=preview)

> **One-line summary:** create the div, position it with top/right styles, then remove it after a 1.5s `setTimeout`.