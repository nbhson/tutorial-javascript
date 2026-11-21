# Promise

> Source: [https://javascript.info/promise-basics](https://javascript.info/promise-basics)

<!-- fetched: 2026-09-14 -->

Imagine that you’re a top singer, and fans ask day and night for your upcoming song. This opening story explains the whole chapter: promise is best understood through everyday life.

To get some relief, you promise to send it to them when it’s published. You give your fans a list. They can fill in their email addresses, so that when the song becomes available, all subscribed parties instantly receive it. It works like signing up for store news: leave your email, then just wait for the message. And even if something goes very wrong, say, a fire in the studio, so that you can’t publish the song, they will still be notified.

Everyone is happy: you, because the people don’t crowd you anymore, and fans, because they won’t miss the song.

This is a real-life analogy for things we often have in programming:

1. A “producing code” that does something and takes time. For instance, some code that loads the data over a network. That’s a “singer”.
2. A “consuming code” that wants the result of the “producing code” once it’s ready. Many functions may need that result. These are the “fans”.
3. A *promise* is a special JavaScript object that links the “producing code” and the “consuming code” together. In plain words: a promise is a “written pledge”. In terms of our analogy: this is the “subscription list”. The “producing code” takes whatever time it needs to produce the promised result, and the “promise” makes that result available to all of the subscribed code when it’s ready.

The analogy isn’t terribly accurate, because JavaScript promises are more complex than a simple subscription list: they have additional features and limitations. But it’s fine to begin with.

> **One-line summary:** A promise is a code-level “pledge”: slow code promises a result later, and anyone who needs it subscribes to receive it.

The constructor syntax for a promise object is:

```
let promise = new Promise(function(resolve, reject) {
  // executor (the producing code, "singer")
});
```

The function passed to `new Promise` is called the *executor*. In plain words: the executor is the “worker who keeps the pledge”. When `new Promise` is created, the executor runs automatically. It contains the producing code which should eventually produce the result. In terms of the analogy above: the executor is the “singer”.

Its arguments `resolve` and `reject` are callbacks provided by JavaScript itself. Think of them as two ready-made “signal buttons”: your only job is to press one. Our code is only inside the executor.

When the executor obtains the result, be it soon or late, doesn’t matter, it should call one of these callbacks:

- `resolve(value)` — if the job is finished successfully, with result `value`. Like calling back: “Done, here’s the result”.
- `reject(error)` — if an error has occurred, `error` is the error object. Like texting back: “Sorry, something broke”.

So to summarize: the executor runs automatically and attempts to perform a job. When it is finished with the attempt, it calls `resolve` if it was successful or `reject` if there was an error.

The `promise` object returned by the `new Promise` constructor has these internal properties. Picture the promise as a delivery order with two status fields:

- `state` — initially `"pending"`, then changes to either `"fulfilled"` when `resolve` is called or `"rejected"` when `reject` is called. `"pending"` means “still working, please wait”.
- `result` — initially `undefined`, then changes to `value` when `resolve(value)` is called or `error` when `reject(error)` is called.

So the executor eventually moves `promise` to one of these states:

![](/article/promise-basics/promise-resolve-reject.svg)

Later we’ll see how “fans” can subscribe to these changes.

Here’s an example of a promise constructor and a simple executor function with “producing code” that takes time (via `setTimeout`):

```
let promise = new Promise(function(resolve, reject) {
  // the function is executed automatically when the promise is constructed

  // after 1 second signal that the job is done with the result "done"
  setTimeout(() => resolve("done"), 1000);
});
```

We can see two things by running the code above:

1. The executor is called automatically and immediately (by `new Promise`).
2. The executor receives two arguments: `resolve` and `reject`. These functions are pre-defined by the JavaScript engine, so we don’t need to create them. We should only call one of them when ready.

   After one second of “processing”, the executor calls `resolve("done")` to produce the result. This changes the state of the `promise` object:

   ![](/article/promise-basics/promise-resolve-1.svg)

That was an example of a successful job completion, a “fulfilled promise”. In plain words: the pledge was kept.

And now an example of the executor rejecting the promise with an error:

```
let promise = new Promise(function(resolve, reject) {
  // after 1 second signal that the job is finished with an error
  setTimeout(() => reject(new Error("Whoops!")), 1000);
});
```

The call to `reject(...)` moves the promise object to `"rejected"` state:

![](/article/promise-basics/promise-reject-1.svg)

To summarize, the executor should perform a job (usually something that takes time) and then call `resolve` or `reject` to change the state of the corresponding promise object.

A promise that is either resolved or rejected is called “settled”, as opposed to an initially “pending” promise. In plain words: “settled” means the story has an ending, good or bad.

> **One-line summary:** The executor runs right away when the promise is created, then calls `resolve` (success) or `reject` (failure), and the outcome can never change a second time.

There can be only a single result or an error

The executor should call only one `resolve` or one `reject`. Any state change is final. Like grading an exam: graded once, no re-grading.

All further calls of `resolve` and `reject` are ignored:

```
let promise = new Promise(function(resolve, reject) {
  resolve("done");

  reject(new Error("…")); // ignored
  setTimeout(() => resolve("…")); // ignored
});
```

The idea is that a job done by the executor may have only one result or an error. A pledge can only be kept or broken, never both.

Also, `resolve`/`reject` expect only one argument (or none) and will ignore additional arguments.

Reject with `Error` objects

When something goes wrong, the executor should call `reject`. That can be done with any type of argument (just like `resolve`). But it is recommended to use `Error` objects (or objects that inherit from `Error`). Why? An `Error` object records where the accident happened (the stack trace), like a note left at the scene of a problem. The reasoning for that will soon become apparent.

Immediately calling `resolve`/`reject`

In practice, an executor usually does something asynchronously and calls `resolve`/`reject` after some time, but it doesn’t have to. We also can call `resolve` or `reject` immediately, like this:

```
let promise = new Promise(function(resolve, reject) {
  // not taking our time to do the job
  resolve(123); // immediately give the result: 123
});
```

For instance, this might happen when we start to do a job but then see that everything has already been completed and cached. A real-life version: you plan to cook dinner, then find leftovers in the fridge. No cooking needed, just eat.

That’s fine. We immediately have a resolved promise.

The `state` and `result` are internal

The properties `state` and `result` of the Promise object are internal. Think of an ATM: you press buttons and get cash, but you can’t open the vault inside. We can’t directly access them. We can use the methods `.then`/`.catch`/`.finally` for that. They are described below.

## [Consumers: then, catch](#consumers-then-catch)

This section introduces the “fans” side: how code subscribes to receive the result. It’s the most important part of the chapter.

A Promise object serves as a link between the executor (the “producing code” or “singer”) and the consuming functions (the “fans”), which will receive the result or error. Consuming functions can be registered (subscribed) using the methods `.then` and `.catch`.

### [then](#then)

This section covers `.then`, the fundamental tool for subscribing to a result. If you learn one thing from this chapter, learn this.

The most important, fundamental one is `.then`.

The syntax is:

```
promise.then(
  function(result) { /* handle a successful result */ },
  function(error) { /* handle an error */ }
);
```

The first argument of `.then` is a function that runs when the promise is resolved and receives the result. Picture two lines at a counter: one for “collecting the parcel”, one for “collecting a complaint”.

The second argument of `.then` is a function that runs when the promise is rejected and receives the error.

For instance, here’s a reaction to a successfully resolved promise:

```
let promise = new Promise(function(resolve, reject) {
  setTimeout(() => resolve("done!"), 1000);
});

// resolve runs the first function in .then
promise.then(
  result => alert(result), // shows "done!" after 1 second
  error => alert(error) // doesn't run
);
```

The first function was executed.

And in the case of a rejection, the second one:

```
let promise = new Promise(function(resolve, reject) {
  setTimeout(() => reject(new Error("Whoops!")), 1000);
});

// reject runs the second function in .then
promise.then(
  result => alert(result), // doesn't run
  error => alert(error) // shows "Error: Whoops!" after 1 second
);
```

If we’re interested only in successful completions, then we can provide only one function argument to `.then`. Like reading only the good news:

```
let promise = new Promise(resolve => {
  setTimeout(() => resolve("done!"), 1000);
});

promise.then(alert); // shows "done!" after 1 second
```

> **One-line summary:** `.then(fn1, fn2)` registers two functions: fn1 runs on success, fn2 on error; for success-only cases one function is enough.

### [catch](#catch)

This section shows how to handle errors alone, when success doesn’t interest you.

If we’re interested only in errors, then we can use `null` as the first argument: `.then(null, errorHandlingFunction)`. Or we can use `.catch(errorHandlingFunction)`, which is exactly the same:

```
let promise = new Promise((resolve, reject) => {
  setTimeout(() => reject(new Error("Whoops!")), 1000);
});

// .catch(f) is the same as promise.then(null, f)
promise.catch(alert); // shows "Error: Whoops!" after 1 second
```

The call `.catch(f)` is a complete analog of `.then(null, f)`, it’s just a shorthand. Read “catch” as “catch the error” and you’ll never forget it.

> **One-line summary:** `.catch(f)` is just a shorter way to write `.then(null, f)` — use it when you only care about errors.

## [Cleanup: finally](#cleanup-finally)

This section is about `finally`: the place for cleanup that runs no matter what.

Just like there’s a `finally` clause in a regular `try {...} catch {...}`, there’s `finally` in promises.

The call `.finally(f)` is similar to `.then(f, f)` in the sense that `f` runs always, when the promise is settled: be it resolve or reject. In plain words: `f` is the cleaning crew — win or lose, they still mop the floor.

The idea of `finally` is to set up a handler for performing cleanup/finalizing after the previous operations are complete.

E.g. stopping loading indicators, closing no longer needed connections, etc.

Think of it as a party finisher. Irresepective of whether a party was good or bad, how many friends were in it, we still need (or at least should) do a cleanup after it.

The code may look like this:

```
new Promise((resolve, reject) => {
  /* do something that takes time, and then call resolve or maybe reject */
})
  // runs when the promise is settled, doesn't matter successfully or not
  .finally(() => stop loading indicator)
  // so the loading indicator is always stopped before we go on
  .then(result => show result, err => show error)
```

Please note that `finally(f)` isn’t exactly an alias of `then(f,f)` though.

There are important differences. Three details below are why `finally` exists as its own method:

1. A `finally` handler has no arguments. In `finally` we don’t know whether the promise is successful or not. That’s all right, as our task is usually to perform “general” finalizing procedures. Like a cleaner: they don’t need to know how the party went, they just sweep.

   Please take a look at the example above: as you can see, the `finally` handler has no arguments, and the promise outcome is handled by the next handler.
2. A `finally` handler “passes through” the result or error to the next suitable handler. Like a transit station: goods pass through without being held.

   For instance, here the result is passed through `finally` to `then`:

   ```
   new Promise((resolve, reject) => {
     setTimeout(() => resolve("value"), 2000);
   })
     .finally(() => alert("Promise ready")) // triggers first
     .then(result => alert(result)); // <-- .then shows "value"
   ```

   As you can see, the `value` returned by the first promise is passed through `finally` to the next `then`.

   That’s very convenient, because `finally` is not meant to process a promise result. As said, it’s a place to do generic cleanup, no matter what the outcome was.

   And here’s an example of an error, for us to see how it’s passed through `finally` to `catch`:

   ```
   new Promise((resolve, reject) => {
     throw new Error("error");
   })
     .finally(() => alert("Promise ready")) // triggers first
     .catch(err => alert(err));  // <-- .catch shows the error
   ```
3. A `finally` handler also shouldn’t return anything. If it does, the returned value is silently ignored. In plain words: finish cleaning and go home, don’t bring anything back.

   The only exception to this rule is when a `finally` handler throws an error. Then this error goes to the next handler, instead of any previous outcome.

To summarize:

- A `finally` handler doesn’t get the outcome of the previous handler (it has no arguments). This outcome is passed through instead, to the next suitable handler.
- If a `finally` handler returns something, it’s ignored.
- When `finally` throws an error, then the execution goes to the nearest error handler.

These features are helpful and make things work just the right way if we use `finally` how it’s supposed to be used: for generic cleanup procedures.

> **One-line summary:** `finally` always runs, takes no result, returns nothing — it exists purely for cleanup.

We can attach handlers to settled promises

This section explains another strength: subscribing “late” still works.

If a promise is pending, `.then/catch/finally` handlers wait for its outcome.

Sometimes, it might be that a promise is already settled when we add a handler to it.

In such case, these handlers just run immediately:

```
// the promise becomes resolved immediately upon creation
let promise = new Promise(resolve => resolve("done!"));

promise.then(alert); // done! (shows up right now)
```

Note that this makes promises more powerful than the real life “subscription list” scenario. If the singer has already released their song and then a person signs up on the subscription list, they probably won’t receive that song. Subscriptions in real life must be done prior to the event. Promises are different: late subscribers still get the song.

Promises are more flexible. We can add handlers any time: if the result is already there, they just execute. Like a shop that keeps the item reserved for anyone who walks in later.

## [Example: loadScript](#loadscript)

This section moves from theory to practice: converting a callback-based function into a promise-based one.

Next, let’s see more practical examples of how promises can help us write asynchronous code.

We’ve got the `loadScript` function for loading a script from the previous chapter.

Here’s the callback-based variant, just to remind us of it:

```
function loadScript(src, callback) {
  let script = document.createElement('script');
  script.src = src;

  script.onload = () => callback(null, script);
  script.onerror = () => callback(new Error(`Script load error for ${src}`));

  document.head.append(script);
}
```

Let’s rewrite it using Promises. Callbacks mean “hand over the instructions up front”; promises mean “just tell me when you’re done”.

The new function `loadScript` will not require a callback. Instead, it will create and return a Promise object that resolves when the loading is complete. The outer code can add handlers (subscribing functions) to it using `.then`:

```
function loadScript(src) {
  return new Promise(function(resolve, reject) {
    let script = document.createElement('script');
    script.src = src;

    script.onload = () => resolve(script);
    script.onerror = () => reject(new Error(`Script load error for ${src}`));

    document.head.append(script);
  });
}
```

Usage:

```
let promise = loadScript("https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.11/lodash.js");

promise.then(
  script => alert(`${script.src} is loaded!`),
  error => alert(`Error: ${error.message}`)
);

promise.then(script => alert('Another handler...'));
```

We can immediately see a few benefits over the callback-based pattern:

| Promises | Callbacks |
| --- | --- |
| Promises allow us to do things in the natural order. First, we run `loadScript(script)`, and `.then` we write what to do with the result. | We must have a `callback` function at our disposal when calling `loadScript(script, callback)`. In other words, we must know what to do with the result *before* `loadScript` is called. |
| We can call `.then` on a Promise as many times as we want. Each time, we’re adding a new “fan”, a new subscribing function, to the “subscription list”. More about this in the next chapter: [Promises chaining](/promise-chaining). | There can be only one callback. |

> **How to read it:** Compare the two columns row by row for the same situation. Each row shows one advantage promises have over callbacks.

So promises give us better code flow and flexibility. But there’s more. We’ll see that in the next chapters.

> **One-line summary:** The `loadScript` example shows promises giving a natural code order and allowing many listeners for one result.

---

---

## Tasks

## [Tasks](#tasks)

### [Re-resolve a promise?](#re-resolve-a-promise)

This task checks whether you remember the “first call wins” rule.

What’s the output of the code below?

```
let promise = new Promise(function(resolve, reject) {
  resolve(1);

  setTimeout(() => resolve(2), 1000);
});

promise.then(alert);
```

solution

The output is: `1`.

The second call to `resolve` is ignored, because only the first call of `reject/resolve` is taken into account. Further calls are ignored. Like a queue at a counter: served once, then it’s done.

> **One-line summary:** Only the first `resolve`/`reject` call counts, so the printed result is `1`.

### [Delay with a promise](#delay-with-a-promise)

This task is practice in “wrapping” an old callback function into a promise.

The built-in function `setTimeout` uses callbacks. Create a promise-based alternative.

The function `delay(ms)` should return a promise. That promise should resolve after `ms` milliseconds, so that we can add `.then` to it, like this:

```
function delay(ms) {
  // your code
}

delay(3000).then(() => alert('runs after 3 seconds'));
```

solution

```
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

delay(3000).then(() => alert('runs after 3 seconds'));
```

Please note that in this task `resolve` is called without arguments. We don’t return any value from `delay`, just ensure the delay. Like an alarm clock: the ring is what matters, no message attached.

> **One-line summary:** `delay(ms)` just wraps `setTimeout` in a promise and calls `resolve` when time is up.

### [Animated circle with promise](#animated-circle-with-promise)

The last task converts one more callback function into a promise, this time for a visual case.

Rewrite the `showCircle` function in the solution of the task [Animated circle with callback](/task/animate-circle-callback) so that it returns a promise instead of accepting a callback.

The new usage:

```
showCircle(150, 150, 100).then(div => {
  div.classList.add('message-ball');
  div.append("Hello, world!");
});
```

Take the solution of the task [Animated circle with callback](/task/animate-circle-callback) as the base.

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/OowYulxp2BjbQnEj?p=preview)

> **One-line summary:** `showCircle` now returns a promise, so `.then` draws the message after the circle animation finishes.