# The clickjacking attack

> Source: [https://javascript.info/clickjacking](https://javascript.info/clickjacking)

<!-- fetched: 2026-09-14 -->

The “clickjacking” attack allows an evil page to click on a “victim site” *on behalf of the visitor*.

In plain words: clickjacking means “click theft”. The hacker lays an invisible button over the one you see. You think you click A, but you really click B.

Many sites were hacked this way, including Twitter, Facebook, Paypal and other sites. They have all been fixed, of course.

## [The idea](#the-idea)

This section explains the core trick. Get the idea, and the rest of the article falls into place.

The idea is very simple.

Picture a sheet of clear glass placed over a poster. You tap the poster, but your finger actually touches the glass — and someone behind the glass profits.

Here’s how clickjacking was done with Facebook:

1. A visitor is lured to the evil page. It doesn’t matter how.
2. The page has a harmless-looking link on it (like “get rich now” or “click here, very funny”).
3. Over that link the evil page positions a transparent `<iframe>` with `src` from facebook.com, in such a way that the “Like” button is right above that link. Usually that’s done with `z-index`.
4. In attempting to click the link, the visitor in fact clicks the button.

> **One-line summary:** The hacker stacks a transparent Facebook iframe over a harmless link, so your click becomes his “Like”.

## [The demo](#the-demo)

This section shows the attack running for real. The code looks long, but the core is just a few CSS lines that position the iframe.

Here’s how the evil page looks. To make things clear, the `<iframe>` is half-transparent (in real evil pages it’s fully transparent):

```
<style>
iframe { /* iframe from the victim site */
  width: 400px;
  height: 100px;
  position: absolute;
  top:0; left:-20px;
  opacity: 0.5; /* in real opacity:0 */
  z-index: 1;
}
</style>

<div>Click to get rich now:</div>

<!-- The url from the victim site -->
<iframe src="/clickjacking/facebook.html"></iframe>

<button>Click here!</button>

<div>...And you're cool (I'm a cool hacker actually)!</div>
```

The full demo of the attack:

Result

facebook.html

index.html

```
<!DOCTYPE HTML>
<html>

<body style="margin:10px;padding:10px">

  <input type="button" onclick="alert('Like pressed on facebook.html!')" value="I LIKE IT !">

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

  <style>
    iframe {
      width: 400px;
      height: 100px;
      position: absolute;
      top: 5px;
      left: -14px;
      opacity: 0.5;
      z-index: 1;
    }
  </style>

  <div>Click to get rich now:</div>

  <!-- The url from the victim site -->
  <iframe src="facebook.html"></iframe>

  <button>Click here!</button>

  <div>...And you're cool (I'm a cool hacker actually)!</div>

</body>
</html>
```

Here we have a half-transparent `<iframe src="facebook.html">`, and in the example we can see it hovering over the button. A click on the button actually clicks on the iframe, but that’s not visible to the user, because the iframe is transparent.

As a result, if the visitor is authorized on Facebook (“remember me” is usually turned on), then it adds a “Like”. On Twitter that would be a “Follow” button.

Here’s the same example, but closer to reality, with `opacity:0` for `<iframe>`:

Result

facebook.html

index.html

```
<!DOCTYPE HTML>
<html>

<body style="margin:10px;padding:10px">

  <input type="button" onclick="alert('Like pressed on facebook.html!')" value="I LIKE IT !">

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

  <style>
    iframe {
      width: 400px;
      height: 100px;
      position: absolute;
      top: 5px;
      left: -14px;
      opacity: 0;
      z-index: 1;
    }
  </style>

  <div>Click to get rich now:</div>

  <!-- The url from the victim site -->
  <iframe src="facebook.html"></iframe>

  <button>Click here!</button>

  <div>...And you're cool (I'm a cool hacker actually)!</div>

</body>
</html>
```

All we need to attack – is to position the `<iframe>` on the evil page in such a way that the button is right over the link. So that when a user clicks the link, they actually click the button. That’s usually doable with CSS.

> **One-line summary:** The whole trick is CSS positioning of a transparent iframe, so victims click the wrong button without noticing.

Clickjacking is for clicks, not for keyboard

The attack only affects mouse actions (or similar, like taps on mobile).

Keyboard input is much difficult to redirect. Technically, if we have a text field to hack, then we can position an iframe in such a way that text fields overlap each other. So when a visitor tries to focus on the input they see on the page, they actually focus on the input inside the iframe.

But then there’s a problem. Everything that the visitor types will be hidden, because the iframe is not visible.

People will usually stop typing when they can’t see their new characters printing on the screen.

> **One-line summary:** A click is easy to steal, typed text is not — people panic when their keystrokes don’t show up.

## [Old-school defences (weak)](#old-school-defences-weak)

This section covers the first defence in history and why it failed. Knowing how it breaks helps you understand the newer defences.

The oldest defence is a bit of JavaScript which forbids opening the page in a frame (so-called “framebusting”).

The idea: “if I’m trapped in a box, I’ll climb out myself”. The code is tiny.

That looks like this:

```
if (top != window) {
  top.location = window.location;
}
```

That is: if the window finds out that it’s not on top, then it automatically makes itself the top.

This not a reliable defence, because there are many ways to hack around it. Let’s cover a few.

### [Blocking top-navigation](#blocking-top-navigation)

This section shows the hacker’s first move against framebusting.

We can block the transition caused by changing `top.location` in [beforeunload](/onload-ondomcontentloaded#window.onbeforeunload) event handler.

The top page (enclosing one, belonging to the hacker) sets a preventing handler to it, like this:

`beforeunload` works like a door latch: before anyone leaves, the browser asks one question. The hacker abuses that question to keep the victim in.

```
window.onbeforeunload = function() {
  return false;
};
```

When the `iframe` tries to change `top.location`, the visitor gets a message asking them whether they want to leave.

In most cases the visitor would answer negatively because they don’t know about the iframe – all they can see is the top page, there’s no reason to leave. So `top.location` won’t change!

In action:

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

  <div>Changes top.location to javascript.info</div>

  <script>
    top.location = 'https://javascript.info';
  </script>

</body>

</html>
```

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">

  <style>
    iframe {
      width: 400px;
      height: 100px;
      position: absolute;
      top: 0;
      left: -20px;
      opacity: 0;
      z-index: 1;
    }
  </style>

  <script>
    function attack() {

      window.onbeforeunload = function() {
        window.onbeforeunload = null;
        return "Want to leave without learning all the secrets (he-he)?";
      };

      document.body.insertAdjacentHTML('beforeend', '<iframe src="iframe.html">');
    }
  </script>
</head>

<body>

  <p>After a click on the button the visitor gets a "strange" question about whether they want to leave.</p>

  <p>Probably they would respond "No", and the iframe protection is hacked.</p>

  <button onclick="attack()">Add a "protected" iframe</button>

</body>
</html>
```

> **One-line summary:** The hacker hijacks the browser’s own `beforeunload` dialog, so the trapped page can never escape the frame.

### [Sandbox attribute](#sandbox-attribute)

This section adds a second defence: locking the iframe in a cage.

Think of `sandbox` as letting a guest in but confiscating their keys. The iframe still runs, yet it loses certain powers.

One of the things restricted by the `sandbox` attribute is navigation. A sandboxed iframe may not change `top.location`.

So we can add the iframe with `sandbox="allow-scripts allow-forms"`. That would relax the restrictions, permitting scripts and forms. But we omit `allow-top-navigation` so that changing `top.location` is forbidden.

Here’s the code:

```
<iframe sandbox="allow-scripts allow-forms" src="facebook.html"></iframe>
```

There are other ways to work around that simple protection too.

> **One-line summary:** A `sandbox` without `allow-top-navigation` keeps the iframe caged, though other workarounds still exist.

## [X-Frame-Options](#x-frame-options)

This section introduces the strongest server-side defence. It’s the first thing to try on a real site.

The server-side header `X-Frame-Options` can permit or forbid displaying the page inside a frame.

Treat it as a “no filming” sign on your door: posted by the server itself, it tells the browser whether your page may be framed at all.

It must be sent exactly as HTTP-header: the browser will ignore it if found in HTML `<meta>` tag. So, `<meta http-equiv="X-Frame-Options"...>` won’t do anything.

The header may have 3 values:

`DENY`
:   Never ever show the page inside a frame.

`SAMEORIGIN`
:   Allow inside a frame if the parent document comes from the same origin.

`ALLOW-FROM domain`
:   Allow inside a frame if the parent document is from the given domain.

> **How to read it:** the three entries above are the header’s values, from strictest (block all) to loosest (block other domains only). Pick one based on whether your own site needs to be framed.

For instance, Twitter uses `X-Frame-Options: SAMEORIGIN`.

Here’s the result:

```
<iframe src="https://twitter.com"></iframe>
```

Depending on your browser, the `iframe` above is either empty or alerting you that the browser won’t permit that page to be navigating in this way.

> **One-line summary:** `X-Frame-Options`, sent only as a real HTTP header, orders the browser to forbid or limit framing of the page.

## [Showing with disabled functionality](#showing-with-disabled-functionality)

This section fixes the side effect: `X-Frame-Options` blocks friendly sites too. We need something smarter.

The `X-Frame-Options` header has a side effect. Other sites won’t be able to show our page in a frame, even if they have good reasons to do so.

So there are other solutions… For instance, we can “cover” the page with a `<div>` with styles `height: 100%; width: 100%;`, so that it will intercept all clicks. That `<div>` is to be removed if `window == top` or if we figure out that we don’t need the protection.

Picture a canvas covering a shopfront. Legitimate visitors get it lifted. Anyone who drags the shop somewhere else still sees the canvas — nothing can be touched.

Something like this:

```
<style>
  #protector {
    height: 100%;
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    z-index: 99999999;
  }
</style>

<div id="protector">
  <a href="/" target="_blank">Go to the site</a>
</div>

<script>
  // there will be an error if top window is from the different origin
  // but that's ok here
  if (top.document.domain == document.domain) {
    protector.remove();
  }
</script>
```

The demo:

Result

iframe.html

index.html

```
<!doctype html>
<html>

<head>
  <meta charset="UTF-8">

  <style>
    #protector {
      height: 100%;
      width: 100%;
      position: absolute;
      left: 0;
      top: 0;
      z-index: 99999999;
    }
  </style>

</head>

<body>

<div id="protector">
  <a href="/" target="_blank">Go to the site</a>
</div>

<script>

  if (top.document.domain == document.domain) {
    protector.remove();
  }

</script>

  This text is always visible.

  But if the page was open inside a document from another domain, the div over it would prevent any actions.

  <button onclick="alert(1)">Click wouldn't work in that case</button>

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

  <iframe src="iframe.html"></iframe>

</body>
</html>
```

## [Samesite cookie attribute](#samesite-cookie-attribute)

This section adds a third line of defence, living in cookies instead of the UI.

The `samesite` cookie attribute can also prevent clickjacking attacks.

In everyday terms, `samesite` makes a cookie “personal gear”: it’s only used when you open the site yourself, never handed over through a frame.

A cookie with such attribute is only sent to a website if it’s opened directly, not via a frame, or otherwise. More information in the chapter [Cookies, document.cookie](/cookie#samesite).

If the site, such as Facebook, had `samesite` attribute on its authentication cookie, like this:

```
Set-Cookie: authorization=secret; samesite
```

…Then such cookie wouldn’t be sent when Facebook is open in iframe from another site. So the attack would fail.

The `samesite` cookie attribute will not have an effect when cookies are not used. This may allow other websites to easily show our public, unauthenticated pages in iframes.

However, this may also allow clickjacking attacks to work in a few limited cases. An anonymous polling website that prevents duplicate voting by checking IP addresses, for example, would still be vulnerable to clickjacking because it does not authenticate users using cookies.

> **One-line summary:** With `samesite`, cookies are not sent inside frames, so the attack loses its “ammo” — but only on sites that log users in with cookies.

## [Summary](#summary)

This closing section gathers the whole article: why clickjacking is dangerous and which three defences to remember.

Clickjacking is a way to “trick” users into clicking on a victim site without even knowing what’s happening. That’s dangerous if there are important click-activated actions.

A hacker can post a link to their evil page in a message, or lure visitors to their page by some other means. There are many variations.

From one perspective – the attack is “not deep”: all a hacker is doing is intercepting a single click. But from another perspective, if the hacker knows that after the click another control will appear, then they may use cunning messages to coerce the user into clicking on them as well.

The attack is quite dangerous, because when we engineer the UI we usually don’t anticipate that a hacker may click on behalf of the visitor. So vulnerabilities can be found in totally unexpected places.

- It is recommended to use `X-Frame-Options: SAMEORIGIN` on pages (or whole websites) which are not intended to be viewed inside frames.
- Use a covering `<div>` if we want to allow our pages to be shown in iframes, but still stay safe.

> **One-line summary:** Stop clickjacking with `X-Frame-Options`, a covering `<div>`, or the `samesite` cookie — depending on whether your pages allow framing.