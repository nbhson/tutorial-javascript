# CSS-animations

> Source: [https://javascript.info/css-animations](https://javascript.info/css-animations)

<!-- fetched: 2026-09-14 -->

CSS animations let you animate things on a page without writing any JavaScript.

Think of it like a washing machine: you press one button (set some CSS), and it runs the whole cycle by itself. JavaScript can still join in, like a hand tweaking the dial mid-cycle. It can control CSS animations and make them better with very little code.

## [CSS transitions](#css-transition)

A CSS transition tells the browser: "when this property changes, don't jump — slide there smoothly." Like a dimmer switch instead of a plain on/off switch. You describe which property to animate, and the browser paints every in-between frame.

You only change the property. The browser does the smooth sliding for you.

For instance, the CSS below animates changes of `background-color` for 3 seconds:

```
.animated {
  transition-property: background-color;
  transition-duration: 3s;
}
```

Now any element with the `.animated` class gets its `background-color` changes stretched over 3 seconds. Instead of snapping to the new color, it fades there.

Click the button below to animate the background:

```
<button id="color">Click me</button>

<style>
  #color {
    transition-property: background-color;
    transition-duration: 3s;
  }
</style>

<script>
  color.onclick = function() {
    this.style.backgroundColor = 'red';
  };
</script>
```

There are 4 properties to describe CSS transitions:

- `transition-property`
- `transition-duration`
- `transition-timing-function`
- `transition-delay`

We’ll cover them one by one below. For now, note one shortcut: the shorthand `transition` property packs them together in the order `property duration timing-function delay`. It can also animate several properties at once — like packing four items into one bag.

For instance, this button animates both `color` and `font-size`:

```
<button id="growing">Click me</button>

<style>
#growing {
  transition: font-size 3s, color 2s;
}
</style>

<script>
growing.onclick = function() {
  this.style.fontSize = '36px';
  this.style.color = 'red';
};
</script>
```

Now let’s walk through these properties one by one.

> **One-line summary:** A CSS transition tells the browser to smoothly slide a property from its old value to the new one instead of snapping instantly.

## [transition-property](#transition-property)

This is the guest list: which properties get the smooth treatment. You write names like `left`, `margin-left`, `height`, `color`. Or write `all` to invite every property to the party.

One caveat: some properties simply can’t be animated. But [most of the generally used properties are animatable](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animated_properties), so you’re covered for everyday work.

> **One-line summary:** `transition-property` picks which CSS properties get animated — name them, or use `all` for everything.

## [transition-duration](#transition-duration)

This is the trip time: how long the whole ride takes. Write it in [CSS time format](https://www.w3.org/TR/css3-values/#time): seconds `s` or milliseconds `ms`. Think `3s` for a relaxed walk, `300ms` for a quick blink.

> **One-line summary:** `transition-duration` sets how long the animation runs, in seconds (`s`) or milliseconds (`ms`).

## [transition-delay](#transition-delay)

This is a countdown before the ride starts. If `transition-delay` is `1s` and `transition-duration` is `2s`, the property changes but the animation waits 1 second first. Then it runs for 2 seconds.

Negative values work like skipping ahead in a video. A `-1s` delay on a `2s` animation means: start immediately, but from the halfway point. Total remaining time: 1 second.

Here the animation shifts numbers from `0` to `9` using CSS `translate` property:

Result

script.js

style.css

index.html

```
stripe.onclick = function() {
  stripe.classList.add('animate');
};
```

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: linear;
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script src="script.js"></script>
</body>

</html>
```

The `transform` property is animated like this:

```
#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
}
```

In the example above, JavaScript adds the `.animate` class to the element — like pressing the start button — and the animation begins:

```
stripe.classList.add('animate');
```

Thanks to negative delays, we can also jump into the middle of a transition. Here we start from an exact number, matching the current second:

Here if you click the digit – it starts the animation from the current second:

Result

script.js

style.css

index.html

```
stripe.onclick = function() {
  let sec = new Date().getSeconds() % 10;
  stripe.style.transitionDelay = '-' + sec + 's';
  stripe.classList.add('animate');
};
```

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: linear;
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:
  <div id="digit"><div id="stripe">0123456789</div></div>

  <script src="script.js"></script>
</body>
</html>
```

JavaScript does it with an extra line:

```
stripe.onclick = function() {
  let sec = new Date().getSeconds() % 10;
  // for instance, -3s here starts the animation from the 3rd second
  stripe.style.transitionDelay = '-' + sec + 's';
  stripe.classList.add('animate');
};
```

> **One-line summary:** `transition-delay` waits before starting; a negative value skips ahead, starting the animation partway through.

## [transition-timing-function](#transition-timing-function)

This property sets the pace of the trip. Does the animation leave the station slowly, then speed up? Or race off and brake at the end? The timing function decides.

It looks like the scariest of the four at first glance. Give it a few minutes, and it turns out to be quite friendly.

It accepts two kinds of values: a Bezier curve or steps. Let’s start with the curve, since it’s the more common one.

> **One-line summary:** `transition-timing-function` sets the pace of the animation — either a smooth curve or discrete steps.

### [Bezier curve](#bezier-curve)

A [Bezier curve](/bezier-curve) is a way to draw a smooth line with a few control points — like pins on a board that bend a rubber band. The timing function can be set as such a curve with 4 control points that satisfy the conditions:

1. First control point: `(0,0)`.
2. Last control point: `(1,1)`.
3. For intermediate points, the values of `x` must be in the interval `0..1`, `y` can be anything.

In CSS you write: `cubic-bezier(x2, y2, x3, y3)`. You only give the 2nd and 3rd points. The 1st is pinned at `(0,0)` and the 4th at `(1,1)` — they never move.

The timing function describes how fast the animation process goes.

- The `x` axis is the time: `0` – the start, `1` – the end of `transition-duration`.
- The `y` axis specifies the completion of the process: `0` – the starting value of the property, `1` – the final value.

The simplest case: a steady cruise at constant speed, like a train on a straight track. That is the curve `cubic-bezier(0, 0, 1, 1)`.

Here’s how that curve looks:

![](/article/css-animations/bezier-linear.svg)

…As you can see, it’s just a straight line. Time (`x`) passes, and completion (`y`) climbs steadily from `0` to `1`.

The train in the example below goes from left to right with the permanent speed (click it):

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 0;
  transition: left 5s cubic-bezier(0, 0, 1, 1);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='450px'">

</body>

</html>
```

The CSS `transition` is based on that curve:

```
.train {
  left: 0;
  transition: left 5s cubic-bezier(0, 0, 1, 1);
  /* click on a train sets left to 450px, thus triggering the animation */
}
```

…And how can we show a train slowing down?

We can use another Bezier curve: `cubic-bezier(0.0, 0.5, 0.5 ,1.0)`.

The graph:

![](/article/css-animations/train-curve.svg)

See how the curve shoots up early and then flattens? The process starts fast and eases off, like a cyclist coasting to a stop.

Here’s the timing function in action (click the train):

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 0px;
  transition: left 5s cubic-bezier(0.0, 0.5, 0.5, 1.0);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='450px'">

</body>

</html>
```

CSS:

```
.train {
  left: 0;
  transition: left 5s cubic-bezier(0, .5, .5, 1);
  /* click on a train sets left to 450px, thus triggering the animation */
}
```

You don’t have to draw curves by hand. There are built-in ones: `linear`, `ease`, `ease-in`, `ease-out` and `ease-in-out` — like preset stations on a radio.

The `linear` is shorthand for `cubic-bezier(0, 0, 1, 1)` — the straight line we saw above.

Other names are shorthands for the following `cubic-bezier`:

| `ease`\* | `ease-in` | `ease-out` | `ease-in-out` |
| --- | --- | --- | --- |
| `(0.25, 0.1, 0.25, 1.0)` | `(0.42, 0, 1.0, 1.0)` | `(0, 0, 0.58, 1.0)` | `(0.42, 0, 0.58, 1.0)` |
|  |  |  |  |

> **How to read it:** each column is a shorthand name, and the cell below it is the full `cubic-bezier(...)` value that name stands for.

`*` – by default, if there’s no timing function, `ease` is used.

So we could use `ease-out` for our slowing down train:

```
.train {
  left: 0;
  transition: left 5s ease-out;
  /* same as transition: left 5s cubic-bezier(0, .5, .5, 1); */
}
```

But it looks a bit differently.

**A Bezier curve can make the animation exceed its range.**

The `y` coordinates of the control points can be anything — even negative or huge numbers. The curve then stretches beyond the normal box, so the animation overshoots its range. Think of a runner who backs up before the start line, then charges past the finish.

In the example below the animation code is:

```
.train {
  left: 100px;
  transition: left 5s cubic-bezier(.5, -1, .5, 2);
  /* click on a train sets left to 450px */
}
```

The property `left` should animate from `100px` to `400px`.

But if you click the train, you’ll see that:

- First, the train goes *back*: `left` becomes less than `100px`.
- Then it goes forward, a little bit farther than `400px`.
- And then back again – to `400px`.

Result

style.css

index.html

```
.train {
  position: relative;
  cursor: pointer;
  width: 177px;
  height: 160px;
  left: 100px;
  transition: left 5s cubic-bezier(.5, -1, .5, 2);
}
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <img class="train" src="https://js.cx/clipart/train.gif" onclick="this.style.left='400px'">

</body>

</html>
```

The reason is clear from the graph of this Bezier curve:

![](/article/css-animations/bezier-train-over.svg)

We pushed the `y` of the 2nd point below zero, and the 3rd point’s `y` above `1`. So the curve escapes the “regular” quadrant — the `y` leaves the standard `0..1` range.

Remember, `y` measures “how done the animation is”. `y = 0` is the starting value and `y = 1` is the ending value. So `y<0` pushes the property before the starting `left`, and `y>1` past the final `left`.

That was a “soft” overshoot. With `y` values like `-99` and `99`, the train would fly out of the range much further.

But how do we make a Bezier curve for a specific task? There are many tools.

- For instance, we can do it on the site <https://cubic-bezier.com>.
- Browser developer tools also have special support for Bezier curves in CSS:
  1. Open the developer tools with `F12` (Mac: `Cmd+Opt+I`).
  2. Select the `Elements` tab, then pay attention to the `Styles` sub-panel at the right side.
  3. CSS properties with a word `cubic-bezier` will have an icon before this word.
  4. Click this icon to edit the curve.

> **One-line summary:** A Bezier curve (`cubic-bezier`) shapes the animation’s pace, and its `y` values can even push the animation past its start and end.

### [Steps](#steps)

This second kind of timing function breaks the smooth ride into discrete hops. The timing function `steps(number of steps[, start/end])` allows splitting a transition into multiple steps.

Let’s see that in an example with digits.

Here’s a list of digits, without any animations, just as a source:

Result

style.css

index.html

```
#digit {
  border: 1px solid red;
  width: 1.2em;
}

#stripe {
  display: inline-block;
  font: 32px monospace;
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <div id="digit"><div id="stripe">0123456789</div></div>

</body>
</html>
```

In the HTML, a stripe of digits is enclosed into a fixed-length `<div id="digits">`:

```
<div id="digit">
  <div id="stripe">0123456789</div>
</div>
```

The `#digit` div has a fixed width and a border, so it looks like a red window. We’ll make a timer: the digits will appear one by one, in discrete jumps. Like flipping through pages, not sliding a scrollbar.

To achieve that, we’ll hide the `#stripe` outside of `#digit` using `overflow: hidden`, and then shift the `#stripe` to the left step-by-step.

There will be 9 steps, a step-move for each digit:

```
#stripe.animate  {
  transform: translate(-90%);
  transition: transform 9s steps(9, start);
}
```

The first argument of `steps(9, start)` is the number of steps. The transform will be split into 9 parts (10% each). The time interval is automatically divided into 9 parts as well, so `transition: 9s` gives us 9 seconds for the whole animation – 1 second per digit. Like climbing a staircase: one step per second, no gliding.

The second argument is one of two words: `start` or `end`.

`start` means the first step happens immediately, right at the beginning of the animation.

In action:

Result

style.css

index.html

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: steps(9, start);
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script>
    digit.onclick = function() {
      stripe.classList.add('animate');
    }
  </script>

</body>

</html>
```

A click on the digit changes it to `1` (the first step) immediately, and then changes in the beginning of the next second.

The process is progressing like this:

- `0s` – `-10%` (first change in the beginning of the 1st second, immediately)
- `1s` – `-20%`
- …
- `8s` – `-90%`
- (the last second shows the final value).

The first change was immediate because of `start` in the `steps`.

The alternative value `end` means the change lands at the *end* of each second, not the beginning. Like a clock that ticks after the second has passed, not before.

So the process for `steps(9, end)` would go like this:

- `0s` – `0` (during the first second nothing changes)
- `1s` – `-10%` (first change at the end of the 1st second)
- `2s` – `-20%`
- …
- `9s` – `-90%`

Here’s `steps(9, end)` in action (note the pause before the first digit change):

Result

style.css

index.html

```
#digit {
  width: .5em;
  overflow: hidden;
  font: 32px monospace;
  cursor: pointer;
}

#stripe {
  display: inline-block
}

#stripe.animate {
  transform: translate(-90%);
  transition-property: transform;
  transition-duration: 9s;
  transition-timing-function: steps(9, end);
}
```

```
<!DOCTYPE html>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  Click below to animate:

  <div id="digit"><div id="stripe">0123456789</div></div>

  <script>
    digit.onclick = function() {
      stripe.classList.add('animate');
    }
  </script>

</body>

</html>
```

There are also some pre-defined shorthands for `steps(...)`:

- `step-start` – the same as `steps(1, start)`. The animation starts immediately and takes 1 step. So it starts and finishes instantly, as if there were no animation.
- `step-end` – the same as `steps(1, end)`: make the animation in a single step at the end of `transition-duration`.

These values are rarely used. They aren’t a real animation, just a single-step change. We mention them here for completeness.

> **One-line summary:** `steps(...)` chops the animation into equal discrete jumps, with `start` jumping first and `end` jumping after each interval.

## [Event: “transitionend”](#event-transitionend)

When the CSS animation finishes, the `transitionend` event fires. It’s the doorbell that rings when the animation is done.

It is widely used to run an action after the animation. We can also chain animations together this way.

For instance, the ship in the example below starts to sail there and back when clicked, each time farther and farther to the right:

The animation is initiated by the function `go` that re-runs each time the transition finishes, and flips the direction:

```
boat.onclick = function() {
  //...
  let times = 1;

  function go() {
    if (times % 2) {
      // sail to the right
      boat.classList.remove('back');
      boat.style.marginLeft = 100 * times + 200 + 'px';
    } else {
      // sail to the left
      boat.classList.add('back');
      boat.style.marginLeft = 100 * times - 200 + 'px';
    }

  }

  go();

  boat.addEventListener('transitionend', function() {
    times++;
    go();
  });
};
```

The event object for `transitionend` has a few specific properties:

`event.propertyName`
:   The property that finished animating. Handy when we animate multiple properties at once — like knowing which guest arrived.

`event.elapsedTime`
:   The time (in seconds) the animation took, without `transition-delay`.

> **One-line summary:** `transitionend` fires when a CSS transition finishes, letting JavaScript run follow-up code or chain the next animation.

## [Keyframes](#keyframes)

Sometimes one smooth slide isn’t enough — you want a whole routine. We can join multiple simple animations together using the `@keyframes` CSS rule.

Think of `@keyframes` as a dance choreography sheet. It specifies the “name” of the animation and the moves — what, when and where to animate. Then the `animation` property puts the dancer (element) on stage and sets extra parameters.

Here’s an example with explanations:

```
<div class="progress"></div>

<style>
  @keyframes go-left-right {        /* give it a name: "go-left-right" */
    from { left: 0px; }             /* animate from left: 0px */
    to { left: calc(100% - 50px); } /* animate to left: 100%-50px */
  }

  .progress {
    animation: go-left-right 3s infinite alternate;
    /* apply the animation "go-left-right" to the element
       duration 3 seconds
       number of times: infinite
       alternate direction every time
    */

    position: relative;
    border: 2px solid green;
    width: 50px;
    height: 20px;
    background: lime;
  }
</style>
```

There are many articles about `@keyframes` and a [detailed specification](https://drafts.csswg.org/css-animations/).

You probably won’t need `@keyframes` often. Reach for it only when things must be in constant motion on your site, like a spinning logo.

> **One-line summary:** `@keyframes` defines a named multi-step animation routine, and the `animation` property attaches it to an element.

## [Performance](#performance)

Most CSS properties can be animated, because most of them are numeric values. For instance, `width`, `color`, `font-size` are all numbers. When you animate them, the browser gradually changes these numbers frame by frame, creating a smooth effect.

However, not all animations will look as smooth as you’d like. Different properties cost different amounts of effort to change — some are cheap, some are heavy. Like carrying one bag versus moving the whole wardrobe.

In more technical details, when there’s a style change, the browser goes through 3 steps to render the new look:

1. **Layout**: re-compute the geometry and position of each element, then
2. **Paint**: re-compute how everything should look like at their places, including background, colors,
3. **Composite**: render the final results into pixels on screen, apply CSS transforms if they exist.

During a CSS animation, this process repeats every frame. However, CSS properties that never affect geometry or position, such as `color`, may skip the Layout step. If a `color` changes, the browser doesn’t calculate any new geometry, it goes to Paint → Composite. And a few properties go straight to Composite. You can find a longer list of CSS properties and which stages they trigger at <https://csstriggers.com>.

The calculations may take time, especially on pages with many elements and a complex layout. The delays are actually visible on most devices — the result is “jittery”, less fluid animations.

Animations of properties that skip the Layout step are faster. It’s even better if Paint is skipped too.

The `transform` property is a great choice, because:

- CSS transforms affect the target element box as a whole (rotate, flip, stretch, shift it).
- CSS transforms never affect neighbour elements.

…So browsers apply `transform` “on top” of existing Layout and Paint calculations, in the Composite stage.

In other words, the browser first calculates the Layout (sizes, positions), then paints colors and backgrounds at the Paint stage, and only then applies `transform` to the element boxes that need it.

Changes (animations) of the `transform` property never trigger Layout and Paint steps. Better still, the browser uses the graphics accelerator (a special chip on the CPU or graphics card) for CSS transforms, making them very efficient.

Luckily, `transform` is very powerful. With `transform` on an element, you can rotate and flip it, stretch and shrink it, move it around, and [much more](https://developer.mozilla.org/docs/Web/CSS/transform#syntax). So instead of `left/margin-left` we can use `transform: translateX(…)`, and `transform: scale` to change size.

The `opacity` property also never triggers Layout (and skips Paint in Mozilla Gecko too). We can use it for show/hide or fade-in/fade-out effects.

Pairing `transform` with `opacity` usually solves most needs, giving fluid, good-looking animations.

For example, here clicking on the `#boat` element adds the class with `transform: translateX(300px)` and `opacity: 0`, thus making it move `300px` to the right and disappear:

```
<img src="https://js.cx/clipart/boat.png" id="boat">

<style>
#boat {
  cursor: pointer;
  transition: transform 2s ease-in-out, opacity 2s ease-in-out;
}

.move {
  transform: translateX(300px);
  opacity: 0;
}
</style>
<script>
  boat.onclick = () => boat.classList.add('move');
</script>
```

Here’s a more complex example, with `@keyframes`:

```
<h2 onclick="this.classList.toggle('animated')">click me to start / stop</h2>
<style>
  .animated {
    animation: hello-goodbye 1.8s infinite;
    width: fit-content;
  }
  @keyframes hello-goodbye {
    0% {
      transform: translateY(-60px) rotateX(0.7turn);
      opacity: 0;
    }
    50% {
      transform: none;
      opacity: 1;
    }
    100% {
      transform: translateX(230px) rotateZ(90deg) scale(0.5);
      opacity: 0;
    }
  }
</style>
```

> **One-line summary:** Prefer `transform` and `opacity` for animations — they skip the heavy Layout/Paint stages and use the graphics chip, so they run smoothly.

## [Summary](#summary)

CSS animations allow smoothly (or step-by-step) animated changes of one or multiple CSS properties.

They are good for most animation tasks. We can also use JavaScript for animations — the next chapter is devoted to that.

Limitations of CSS animations compared to JavaScript animations:

Merits

- Simple things done simply.
- Fast and lightweight for CPU.

Demerits

- JavaScript animations are flexible. They can implement any animation logic, like an “explosion” of an element.
- Not just property changes. We can create new elements in JavaScript as part of the animation.

In early examples in this chapter, we animate `font-size`, `left`, `width`, `height`, etc. In real life projects, we should use `transform: scale()` and `transform: translate()` for better performance.

The majority of animations can be implemented using CSS as described in this chapter. And the `transitionend` event lets JavaScript run after the animation, so it integrates fine with the code.

But in the next chapter we’ll do some JavaScript animations to cover more complex cases.

> **One-line summary:** CSS transitions and keyframes cover most animation needs cheaply; use `transform`/`opacity` for speed and `transitionend` to hook in JavaScript.

---

---

## Tasks

## [Tasks](#tasks)

### [Animate a plane (CSS)](#animate-a-plane-css)

importance: 5

Show the animation like on the picture below (click the plane):

- The picture grows on click from `40x24px` to `400x240px` (10 times larger).
- The animation takes 3 seconds.
- At the end output: “Done!”.
- During the animation process, there may be more clicks on the plane. They shouldn’t “break” anything — extra clicks must be harmless, like knocking on a door that’s already open.

[Open a sandbox for the task.](https://plnkr.co/edit/KHFIZQde023GpAh4?p=preview)

solution

CSS to animate both `width` and `height`:

```
/* original class */

#flyjet {
  transition: all 3s;
}

/* JS adds .growing */
#flyjet.growing {
  width: 400px;
  height: 240px;
}
```

Please note that `transitionend` triggers two times – once for every property. So if we don’t perform an additional check then the message would show up 2 times. Like a doorbell wired to two buttons: one press of the door, two rings.

[Open the solution in a sandbox.](https://plnkr.co/edit/dJPTPqcl2XV55DPu?p=preview)

> **One-line summary:** Animate `width` and `height` with `transition: all 3s`, and remember `transitionend` fires once per property.

### [Animate the flying plane (CSS)](#animate-the-flying-plane-css)

importance: 5

Modify the solution of the previous task [Animate a plane (CSS)](/task/animate-logo-css) to make the plane grow more than its original size 400x240px (jump out), and then return to that size. The plane should overshoot, like a person who leans too far forward and steps back.

Here’s how it should look (click on the plane):

Take the solution of the previous task as the source.

solution

We need to choose the right Bezier curve for that animation. It should have `y>1` somewhere for the plane to “jump out”. Remember, `y>1` means the animation goes past its final value before settling back.

For instance, we can take both control points with `y>1`, like: `cubic-bezier(0.25, 1.5, 0.75, 1.5)`.

The graph:

![](/task/animate-logo-bezier-css/bezier-up.svg)

[Open the solution in a sandbox.](https://plnkr.co/edit/Bg8o7SFJIh2bcZNs?p=preview)

> **One-line summary:** Pick a Bezier curve with `y>1` control points so the plane overshoots its final size and settles back.

### [Animated circle](#animated-circle)

importance: 5

Create a function `showCircle(cx, cy, radius)` that shows an animated growing circle. Think of a soap bubble inflating from a point.

- `cx,cy` are window-relative coordinates of the center of the circle,
- `radius` is the radius of the circle.

Click the button below to see how it should look like:

The source document has an example of a circle with right styles, so the task is precisely to do the animation right.

[Open a sandbox for the task.](https://plnkr.co/edit/OzkTI5FREB9INJ34?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/GdNDBSIAExU66SrG?p=preview)

> **One-line summary:** Write `showCircle(cx, cy, radius)` so the circle animates smoothly from nothing to its full size.

### [Animated circle with callback](#animated-circle-with-callback)

In the task [Animated circle](/task/animate-circle) an animated growing circle is shown.

Now let’s say we need not just a circle, but to show a message inside it. The message should appear *after* the animation is complete (the circle is fully grown). Otherwise it would look ugly — like putting the frosting on before the cake is baked.

In the solution of the task, the function `showCircle(cx, cy, radius)` draws the circle, but gives no way to track when it’s ready.

Add a callback argument: `showCircle(cx, cy, radius, callback)` to be called when the animation is complete. A callback is a function you hand over now, to be called later — like leaving your number so the shop calls you when the order is ready. The `callback` should receive the circle `<div>` as an argument.

Here’s the example:

```
showCircle(150, 150, 100, div => {
  div.classList.add('message-ball');
  div.append("Hello, world!");
});
```

Demo:

Take the solution of the task [Animated circle](/task/animate-circle) as the base.

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/sJbTVivu38I4jIY2?p=preview)

> **One-line summary:** Add a `callback` argument to `showCircle(...)` so code runs only after the circle finishes growing.