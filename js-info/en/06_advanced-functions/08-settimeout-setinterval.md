# Scheduling: setTimeout and setInterval

> Source: [https://javascript.info/settimeout-setinterval](https://javascript.info/settimeout-setinterval)

<!-- fetched: 2026-09-14 -->

Sometimes we don't want a function to run right now. We want it to run later, at a specific moment. That's called "scheduling a call".

Think of it like setting an alarm clock before bed: the phone is quiet now, but it will ring at the right time.

There are two methods for it:

- `setTimeout` runs a function once, after a waiting time.
- `setInterval` runs a function again and again, repeating at that same waiting time.

These methods are not a part of JavaScript specification. But most environments have the internal scheduler and provide these methods. In particular, they are supported in all browsers and Node.js.

## [setTimeout](#settimeout)

This section shows how to use `setTimeout` — the tool for "run this later, once". You'll use it constantly for delayed actions.

The syntax:

```
let timerId = setTimeout(func|code, [delay], [arg1], [arg2], ...)
```

Read the syntax like an order form: what to run, how long to wait, then extra inputs.

Parameters:

`func|code`
:   Function or a string of code to execute.
    Usually, that’s a function. For historical reasons, a string of code can be passed, but that’s not recommended.

`delay`
:   The delay before run, in milliseconds (1000 ms = 1 second), by default 0.

`arg1`, `arg2`…
:   Arguments for the function

For instance, this code calls `sayHi()` after one second:

```
function sayHi() {
  alert('Hello');
}

setTimeout(sayHi, 1000);
```

With arguments:

```
function sayHi(phrase, who) {
  alert( phrase + ', ' + who );
}

setTimeout(sayHi, 1000, "Hello", "John"); // Hello, John
```

If the first argument is a string, then JavaScript creates a function from it.

So, this will also work:

```
setTimeout("alert('Hello')", 1000);
```

But using strings is not recommended, use arrow functions instead of them, like this:

```
setTimeout(() => alert('Hello'), 1000);
```

Pass a function, but don’t run it

Novice developers sometimes make a mistake by adding brackets `()` after the function. Here's why that breaks: `setTimeout` wants the meal itself, not the meal already eaten.

```
// wrong!
setTimeout(sayHi(), 1000);
```

That doesn’t work, because `setTimeout` expects a reference to a function. And here `sayHi()` runs the function, and the *result of its execution* is passed to `setTimeout`. In our case the result of `sayHi()` is `undefined` (the function returns nothing), so nothing is scheduled.

So the rule is simple: hand over the function's name, without `()`.

> **One-line summary:** `setTimeout(func, delay)` tells the browser "run `func` after `delay` milliseconds — but pass the function itself, never call it."

### [Canceling with clearTimeout](#canceling-with-cleartimeout)

Sometimes plans change. This section shows how to cancel a scheduled call before it fires — like stopping an alarm you no longer need.

A call to `setTimeout` returns a “timer identifier” `timerId` that we can use to cancel the execution.

The syntax to cancel:

```
let timerId = setTimeout(...);
clearTimeout(timerId);
```

In the code below, we schedule the function and then cancel it (changed our mind). As a result, nothing happens:

```
let timerId = setTimeout(() => alert("never happens"), 1000);
alert(timerId); // timer identifier

clearTimeout(timerId);
alert(timerId); // same identifier (doesn't become null after canceling)
```

As we can see from `alert` output, in a browser the timer identifier is a number. In other environments, this can be something else. For instance, Node.js returns a timer object with additional methods.

Again, there is no universal specification for these methods, so that’s fine.

For browsers, timers are described in the [timers section](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers) of HTML Living Standard.

> **One-line summary:** `setTimeout` hands back a timer id, and `clearTimeout(id)` cancels the call before it happens.

## [setInterval](#setinterval)

This section covers `setInterval` — the tool for repeating actions, like a clock that ticks forever until you unplug it.

The `setInterval` method has the same syntax as `setTimeout`:

```
let timerId = setInterval(func|code, [delay], [arg1], [arg2], ...)
```

All arguments have the same meaning. But unlike `setTimeout` it runs the function not only once, but regularly after the given interval of time.

To stop further calls, we should call `clearInterval(timerId)`.

The following example will show the message every 2 seconds. After 5 seconds, the output is stopped:

```
// repeat with the interval of 2 seconds
let timerId = setInterval(() => alert('tick'), 2000);

// after 5 seconds stop
setTimeout(() => { clearInterval(timerId); alert('stop'); }, 5000);
```

Time goes on while `alert` is shown

In most browsers, including Chrome and Firefox the internal timer continues “ticking” while showing `alert/confirm/prompt`.

So if you run the code above and don’t dismiss the `alert` window for some time, then the next `alert` will be shown immediately as you do it. The actual interval between alerts will be shorter than 2 seconds.

> **One-line summary:** `setInterval` repeats the function every `delay` ms, and `clearInterval(id)` stops the loop.

## [Nested setTimeout](#nested-settimeout)

This section shows a second way to repeat actions: a `setTimeout` that schedules itself again. It gives you more control than `setInterval`.

There are two ways of running something regularly.

One is `setInterval`. The other one is a nested `setTimeout`, like this:

```
/** instead of:
let timerId = setInterval(() => alert('tick'), 2000);
*/

let timerId = setTimeout(function tick() {
  alert('tick');
  timerId = setTimeout(tick, 2000); // (*)
}, 2000);
```

The `setTimeout` above schedules the next call right at the end of the current one `(*)`.

The nested `setTimeout` is a more flexible method than `setInterval`. This way the next call may be scheduled differently, depending on the results of the current one.

For instance, we need to write a service that sends a request to the server every 5 seconds asking for data, but in case the server is overloaded, it should increase the interval to 10, 20, 40 seconds…

Here’s the pseudocode:

```
let delay = 5000;

let timerId = setTimeout(function request() {
  ...send request...

  if (request failed due to server overload) {
    // increase the interval to the next run
    delay *= 2;
  }

  timerId = setTimeout(request, delay);

}, delay);
```

And if the functions that we’re scheduling are CPU-hungry, then we can measure the time taken by the execution and plan the next call sooner or later.

**Nested `setTimeout` allows to set the delay between the executions more precisely than `setInterval`.**

Let’s compare two code fragments. The first one uses `setInterval`:

```
let i = 1;
setInterval(function() {
  func(i++);
}, 100);
```

The second one uses nested `setTimeout`:

```
let i = 1;
setTimeout(function run() {
  func(i++);
  setTimeout(run, 100);
}, 100);
```

For `setInterval` the internal scheduler will run `func(i++)` every 100ms:

![](/article/settimeout-setinterval/setinterval-interval.svg)

Did you notice?

**The real delay between `func` calls for `setInterval` is less than in the code!**

Why? Think of it like a work shift: the timer starts counting from the *beginning* of each run, not the end. So the time `func` spends working "eats" part of the 100ms break.

That’s normal, because the time taken by `func`’s execution “consumes” a part of the interval.

It is possible that `func`’s execution turns out to be longer than we expected and takes more than 100ms.

In this case the engine waits for `func` to complete, then checks the scheduler and if the time is up, runs it again *immediately*.

In the edge case, if the function always executes longer than `delay` ms, then the calls will happen without a pause at all.

And here is the picture for the nested `setTimeout`:

![](/article/settimeout-setinterval/settimeout-interval.svg)

**The nested `setTimeout` ensures a minimum delay (100ms here) between the end of one call and the beginning of the subsequent one.**

That’s because a new call is planned at the end of the previous one. With `setInterval` the next run is booked from the start time; with nested `setTimeout` it's booked after the work is done.

That’s because a new call is planned at the end of the previous one.

Garbage collection and setInterval/setTimeout callback

First, a quick term: *garbage collection* is JavaScript's automatic cleaner. It throws variables away once nothing refers to them anymore — like the city collecting trash nobody claims.

When a function is passed in `setInterval/setTimeout`, an internal reference is created to it and saved in the scheduler. It prevents the function from being garbage collected, even if there are no other references to it.

```
// the function stays in memory until the scheduler calls it
setTimeout(function() {...}, 100);
```

For `setInterval` the function stays in memory until `clearInterval` is called.

There’s a side effect. A function references the outer lexical environment, so, while it lives, outer variables live too. They may take much more memory than the function itself. So when we don’t need the scheduled function anymore, it’s better to cancel it, even if it’s very small.

Think of it like a gym locker: the scheduler holds the key, so the locker (and everything inside) stays occupied until you cancel the timer.

> **One-line summary:** The scheduler keeps a reference to your callback, so cancel timers you no longer need or their data stays in memory.

## [Zero delay setTimeout](#zero-delay-settimeout)

This section explains `setTimeout(func, 0)` — a way to say "run this right after the current script finishes", not "run this instantly".

There’s a special use case: `setTimeout(func, 0)`, or just `setTimeout(func)`.

This schedules the execution of `func` as soon as possible. But the scheduler will invoke it only after the currently executing script is complete.

So the function is scheduled to run “right after” the current script.

For instance, this outputs “Hello”, then immediately “World”:

```
setTimeout(() => alert("World"));

alert("Hello");
```

The first line “puts the call into calendar after 0ms”. But the scheduler will only “check the calendar” after the current script is complete, so `"Hello"` is first, and `"World"` – after it.

Picture a restaurant: your order goes in first ("World"), but the chef finishes the dish already on the stove ("Hello") before starting yours.

There are also advanced browser-related use cases of zero-delay timeout, that we’ll discuss in the chapter [Event loop: microtasks and macrotasks](/event-loop).

Zero delay is in fact not zero (in a browser)

In the browser, there’s a limitation of how often nested timers can run. The [HTML Living Standard](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers) says: “after five nested timers, the interval is forced to be at least 4 milliseconds.”.

So after five nested timers, the browser slows you down on purpose — like a tollgate that caps your speed after the fifth car.

Let’s demonstrate what it means with the example below. The `setTimeout` call in it re-schedules itself with zero delay. Each call remembers the real time from the previous one in the `times` array. What do the real delays look like? Let’s see:

```
let start = Date.now();
let times = [];

setTimeout(function run() {
  times.push(Date.now() - start); // remember delay from the previous call

  if (start + 100 < Date.now()) alert(times); // show the delays after 100ms
  else setTimeout(run); // else re-schedule
});

// an example of the output:
// 1,1,1,1,9,15,20,24,30,35,40,45,50,55,59,64,70,75,80,85,90,95,100
```

First timers run immediately (just as written in the spec), and then we see `9, 15, 20, 24...`. The 4+ ms obligatory delay between invocations comes into play.

The similar thing happens if we use `setInterval` instead of `setTimeout`: `setInterval(f)` runs `f` few times with zero-delay, and afterwards with 4+ ms delay.

That limitation comes from ancient times and many scripts rely on it, so it exists for historical reasons.

For server-side JavaScript, that limitation does not exist, and there exist other ways to schedule an immediate asynchronous job, like [setImmediate](https://nodejs.org/api/timers.html#timers_setimmediate_callback_args) for Node.js. So this note is browser-specific.

> **One-line summary:** "Zero delay" really means "as soon as possible, after the current script" — and in browsers it's at least 4ms after five nested timers.

## [Summary](#summary)

This section recaps the whole chapter: the four timer facts worth remembering.

- Methods `setTimeout(func, delay, ...args)` and `setInterval(func, delay, ...args)` allow us to run the `func` once/regularly after `delay` milliseconds.
- To cancel the execution, we should call `clearTimeout/clearInterval` with the value returned by `setTimeout/setInterval`.
- Nested `setTimeout` calls are a more flexible alternative to `setInterval`, allowing us to set the time *between* executions more precisely.
- Zero delay scheduling with `setTimeout(func, 0)` (the same as `setTimeout(func)`) is used to schedule the call “as soon as possible, but after the current script is complete”.
- The browser limits the minimal delay for five or more nested calls of `setTimeout` or for `setInterval` (after 5th call) to 4ms. That’s for historical reasons.

Please note that all scheduling methods do not *guarantee* the exact delay.

For example, the in-browser timer may slow down for a lot of reasons:

- The CPU is overloaded.
- The browser tab is in the background mode.
- The laptop is on battery saving mode.

All that may increase the minimal timer resolution (the minimal delay) to 300ms or even 1000ms depending on the browser and OS-level performance settings.

So treat timer delays as "at least this long", never as an exact promise. Real-world examples: your laptop on battery saving mode is like a phone on low power — it drags its feet.

> **One-line summary:** Timers schedule work for later, but the exact delay is a minimum, not a guarantee.

---

---

## Tasks

## [Tasks](#tasks)

### [Output every second](#output-every-second)

importance: 5

Here you'll practice both repeating styles from the chapter by printing numbers once per second.

Write a function `printNumbers(from, to)` that outputs a number every second, starting from `from` and ending with `to`.

Make two variants of the solution.

1. Using `setInterval`.
2. Using nested `setTimeout`.

solution

Using `setInterval`:

```
function printNumbers(from, to) {
  let current = from;

  let timerId = setInterval(function() {
    alert(current);
    if (current == to) {
      clearInterval(timerId);
    }
    current++;
  }, 1000);
}

// usage:
printNumbers(5, 10);
```

Using nested `setTimeout`:

```
function printNumbers(from, to) {
  let current = from;

  setTimeout(function go() {
    alert(current);
    if (current < to) {
      setTimeout(go, 1000);
    }
    current++;
  }, 1000);
}

// usage:
printNumbers(5, 10);
```

Note that in both solutions, there is an initial delay before the first output. The function is called after `1000ms` the first time.

That's like a microwave: it starts counting before it beeps, not the other way around.

If we also want the function to run immediately, then we can add an additional call on a separate line, like this:

```
function printNumbers(from, to) {
  let current = from;

  function go() {
    alert(current);
    if (current == to) {
      clearInterval(timerId);
    }
    current++;
  }

  go();
  let timerId = setInterval(go, 1000);
}

printNumbers(5, 10);
```

> **One-line summary:** Both `setInterval` and nested `setTimeout` can print every second; call the function once extra if you want the first number immediately.

### [What will setTimeout show?](#what-will-settimeout-show)

importance: 5

This task checks the key rule: `setTimeout` never interrupts running code. It waits its turn, like a customer in a queue.

In the code below there’s a `setTimeout` call scheduled, then a heavy calculation is run, that takes more than 100ms to finish.

When will the scheduled function run?

1. After the loop.
2. Before the loop.
3. In the beginning of the loop.

What is `alert` going to show?

```
let i = 0;

setTimeout(() => alert(i), 100); // ?

// assume that the time to execute this function is >100ms
for(let j = 0; j < 100000000; j++) {
  i++;
}
```

solution

Any `setTimeout` will run only after the current code has finished.

The loop is the "current code", so the timer waits for it — even though 100ms passed long ago. It's like a delivery driver: they arrive in 100ms, but wait outside until you finish your meeting.

The `i` will be the last one: `100000000`.

```
let i = 0;

setTimeout(() => alert(i), 100); // 100000000

// assume that the time to execute this function is >100ms
for(let j = 0; j < 100000000; j++) {
  i++;
}
```

> **One-line summary:** Answer 1 — the callback runs after the loop, so it shows the final value `100000000`.