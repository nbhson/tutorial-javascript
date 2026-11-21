# Developer console

> Source: [https://javascript.info/devtools](https://javascript.info/devtools)

<!-- fetched: 2026-09-14 -->

Code is prone to errors. You will quite likely make errors… Oh, what am I talking about? You are *absolutely* going to make errors, at least if you’re a human, not a [robot](https://en.wikipedia.org/wiki/Bender_(Futurama)).

But in the browser, users don’t see errors by default. So, if something goes wrong in the script, we won’t see what’s broken and can’t fix it.

To see errors and get a lot of other useful information about scripts, “developer tools” have been embedded in browsers.

Most developers lean towards Chrome or Firefox for development because those browsers have the best developer tools. Other browsers also provide developer tools, sometimes with special features, but are usually playing “catch-up” to Chrome or Firefox. So most developers have a “favorite” browser and switch to others if a problem is browser-specific.

Developer tools are potent; they have many features. To start, we’ll learn how to open them, look at errors, and run JavaScript commands.

Think of developer tools as the "cabin controls" of the browser: hidden from passengers, but the pilot (you) needs them to see warnings, run checks, and figure out what went wrong.

## [Google Chrome](#google-chrome)

This section walks you through opening DevTools in Chrome and reading your first error. Read it to get hands-on with the console right away.

Open the page [bug.html](/article/devtools/bug.html).

There’s an error in the JavaScript code on it. It’s hidden from a regular visitor’s eyes, so let’s open developer tools to see it.

Press `F12` or, if you’re on Mac, then `Cmd+Opt+J`.

The developer tools will open on the Console tab by default.

It looks somewhat like this:

![](/article/devtools/chrome.webp)

The exact look of developer tools depends on your version of Chrome. It changes from time to time but should be similar.

- Here we can see the red-colored error message. In this case, the script contains an unknown “lalala” command.
- On the right, there is a clickable link to the source `bug.html:12` with the line number where the error has occurred.

Below the error message, there is a blue `>` symbol. It marks a “command line” where we can type JavaScript commands. Press `Enter` to run them.

Now we can see errors, and that’s enough for a start. We’ll come back to developer tools later and cover debugging more in-depth in the chapter [Debugging in the browser](/debugging-chrome).

> **One-line summary:** `F12` (or `Cmd+Opt+J` on Mac) opens Chrome DevTools, where red error messages tell you what broke and where — and the `>` prompt runs your JavaScript on the spot.

Multi-line input

Usually, when we put a line of code into the console, and then press `Enter`, it executes.

To insert multiple lines, press `Shift+Enter`. This way one can enter long fragments of JavaScript code.

## [Firefox, Edge, and others](#firefox-edge-and-others)

This section covers the rest of the browser family. Read it to see how little you need to relearn.

Most other browsers use `F12` to open developer tools.

The look & feel of them is quite similar. Once you know how to use one of these tools (you can start with Chrome), you can easily switch to another.

Like learning to drive: once you can drive one car, you can drive almost any car — the pedals and wheel are in the same places.

## [Safari](#safari)

This section covers Safari's small quirk: its dev tools are hidden until you flip one switch. Read it so you're not confused when `Cmd+Opt+C` does nothing at first.

Safari (Mac browser, not supported by Windows/Linux) is a little bit special here. We need to enable the “Develop menu” first.

Open Settings and go to the “Advanced” pane. There’s a checkbox at the bottom:

![](/article/devtools/safari.png)

Now `Cmd+Opt+C` can toggle the console. Also, note that the new top menu item named “Develop” has appeared. It has many commands and options.

> **One-line summary:** Safari needs a one-time "Develop menu" switch in Settings — after that, `Cmd+Opt+C` works like everyone else's `F12`.

## [Summary](#summary)

This section wraps up the console basics — a quick memory refresh before you move on.

- Developer tools allow us to see errors, run commands, examine variables, and much more.
- They can be opened with `F12` for most browsers on Windows. Chrome for Mac needs `Cmd+Opt+J`, Safari: `Cmd+Opt+C` (need to enable first).

Now we have the environment ready. In the next section, we’ll get down to JavaScript.

> **One-line summary:** DevTools = your cockpit: `F12` to open, red text to spot errors, `>` prompt to run commands — with Safari being the only one needing a one-time setup.