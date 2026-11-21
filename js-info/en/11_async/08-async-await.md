# Async/await

> Source: [https://javascript.info/async-await](https://javascript.info/async-await)

<!-- fetched: 2026-09-14 -->

Promises can get messy to work with. There's a special syntax that makes it much easier, called "async/await". Think of a promise as an order ticket at a restaurant: `async` is the kitchen promising you a meal, and `await` is you standing at the counter until it's ready. It's surprisingly easy to understand and use.

> **One-line summary:** `async/await` is friendlier syntax for promises — easier to read than long chains of `.then`.

## [Async functions](#async-functions)

This section covers the first half of the pair: what the `async` keyword does to a function. Let's start with it. It can be placed before a function, like this:

```
async function f() {
  return 1;
}
```

What does the word "async" before a function mean? One simple thing: the function always returns a promise. Think of it as a shop rule: whatever you buy, it goes into the same kind of bag. Return a plain number? JavaScript wraps it in a resolved promise automatically.

For instance, this function returns a resolved promise with the result of `1`; let’s test it:

```
async function f() {
  return 1;
}

f().then(alert); // 1
```

…We could explicitly return a promise, which would be the same:

```
async function f() {
  return Promise.resolve(1);
}

f().then(alert); // 1
```

So, `async` ensures that the function returns a promise, and wraps non-promises in it. Simple enough, right? But not only that. There's another keyword, `await`, that works only inside `async` functions, and it's pretty cool.

> **One-line summary:** Put `async` before a function and it always hands back a promise, even when you return a plain value.

## [Await](#await)

Now the star of the show: `await`. It saves you from chaining `.then` over and over. Here's the syntax:

```
// works only inside async functions
let value = await promise;
```

The keyword `await` makes JavaScript wait until that promise settles and returns its result. It's like ordering food and getting called when it's ready: the kitchen does the work, you just wait for the result.

Here's an example with a promise that resolves in 1 second:

```
async function f() {

  let promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve("done!"), 1000)
  });

  let result = await promise; // wait until the promise resolves (*)

  alert(result); // "done!"
}

f();
```

The function execution "pauses" at the line `(*)` and resumes when the promise settles, with `result` becoming its result. So the code above shows "done!" in one second.

One important detail: this pause costs nothing. `await` literally suspends the function execution until the promise settles, and then resumes it with the promise result. It doesn't burn any CPU resources. The JavaScript engine can do other jobs in the meantime: execute other scripts, handle events, etc. It's like leaving your phone number at the restaurant and going shopping — you come back when the table is ready.

In short, `await` is just a more elegant syntax of getting the promise result than `promise.then`. And, it's easier to read and write.

Can’t use `await` in regular functions

If we try to use `await` in a non-async function, there would be a syntax error:

```
function f() {
  let promise = Promise.resolve(1);
  let result = await promise; // Syntax error
}
```

A common cause: we forgot to put `async` before the function. As stated earlier, `await` only works inside an `async` function.

Here's `showAvatar()` from the chapter [Promises chaining](/promise-chaining), rewritten with `async/await`. The recipe is simple:

1. We'll need to replace `.then` calls with `await`.
2. Also we should make the function `async` for them to work.

```
async function showAvatar() {

  // read our JSON
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();

  // read github user
  let githubResponse = await fetch(`https://api.github.com/users/${user.name}`);
  let githubUser = await githubResponse.json();

  // show the avatar
  let img = document.createElement('img');
  img.src = githubUser.avatar_url;
  img.className = "promise-avatar-example";
  document.body.append(img);

  // wait 3 seconds
  await new Promise((resolve, reject) => setTimeout(resolve, 3000));

  img.remove();

  return githubUser;
}

showAvatar();
```

Pretty clean and easy to read, right? Much better than before. The code now reads top-to-bottom, like a normal recipe.

Modern browsers allow top-level `await` in modules

Good news: in modern browsers, `await` on top level works just fine, when we're inside a module — no wrapper function needed. We'll cover modules in article [Modules, introduction](/modules-intro).

For instance:

```
// we assume this code runs at top level, inside a module
let response = await fetch('/article/promise-chaining/user.json');
let user = await response.json();

console.log(user);
```

If we're not using modules, or [older browsers](https://caniuse.com/mdn-javascript_operators_await_top_level) must be supported, there's a universal recipe: wrapping into an anonymous async function.

Like this:

```
(async () => {
  let response = await fetch('/article/promise-chaining/user.json');
  let user = await response.json();
  ...
})();
```

`await` accepts "thenables"

So what can you actually put after `await`? Not only real promises. Like `promise.then`, `await` allows us to use thenable objects (those with a callable `then` method). Think of it as a universal power socket: the plug doesn't have to be the official brand, it just has to fit. The idea is that a third-party object may not be a promise, but promise-compatible: if it supports `.then`, that's enough to use it with `await`.

Here’s a demo `Thenable` class; the `await` below accepts its instances:

```
class Thenable {
  constructor(num) {
    this.num = num;
  }
  then(resolve, reject) {
    alert(resolve);
    // resolve with this.num*2 after 1000ms
    setTimeout(() => resolve(this.num * 2), 1000); // (*)
  }
}

async function f() {
  // waits for 1 second, then result becomes 2
  let result = await new Thenable(1);
  alert(result);
}

f();
```

If `await` gets a non-promise object with `.then`, it calls that method providing the built-in functions `resolve` and `reject` as arguments (just as it does for a regular `Promise` executor). Then `await` waits until one of them is called (in the example above it happens in the line `(*)`) and then proceeds with the result.

Async class methods

Class methods can be async too. To declare an async class method, just prepend it with `async`:

```
class Waiter {
  async wait() {
    return await Promise.resolve(1);
  }
}

new Waiter()
  .wait()
  .then(alert); // 1 (this is the same as (result => alert(result)))
```

The meaning is the same: it ensures that the returned value is a promise and enables `await`.

> **One-line summary:** `await` waits for promises (and "thenables"), pauses only the current async function, and works in class methods too.

## [Error handling](#error-handling)

Sooner or later a promise fails. This section shows how `await` turns that failure into a normal error, and how to catch it.

If a promise resolves normally, then `await promise` returns the result. But in the case of a rejection, it throws the error, just as if there were a `throw` statement at that line. Think of a delivery: the parcel arrives (the result), or the courier reports "failed" (the error).

This code:

```
async function f() {
  await Promise.reject(new Error("Whoops!"));
}
```

…is the same as this:

```
async function f() {
  throw new Error("Whoops!");
}
```

In real situations, the promise may take some time before it rejects. In that case there will be a delay before `await` throws an error.

How do we catch it? Using `try..catch`, the same way as a regular `throw`:

```
async function f() {

  try {
    let response = await fetch('http://no-such-url');
  } catch(err) {
    alert(err); // TypeError: failed to fetch
  }
}

f();
```

In the case of an error, the control jumps to the `catch` block. One `try..catch` can also wrap multiple lines:

```
async function f() {

  try {
    let response = await fetch('/no-user-here');
    let user = await response.json();
  } catch(err) {
    // catches errors both in fetch and response.json
    alert(err);
  }
}

f();
```

What if we don't have `try..catch` at all? Then the promise generated by the call of the async function `f()` becomes rejected. We can append `.catch` to handle it:

```
async function f() {
  let response = await fetch('http://no-such-url');
}

// f() becomes a rejected promise
f().catch(alert); // TypeError: failed to fetch // (*)
```

If we forget to add `.catch` there, then we get an unhandled promise error (viewable in the console). Like a parcel nobody signs for, it just sits there as a problem. We can catch such errors using a global `unhandledrejection` event handler as described in the chapter [Error handling with promises](/promise-error-handling).

`async/await` and `promise.then/catch`

Which style should you use, then? When we use `async/await`, we rarely need `.then`, because `await` handles the waiting for us. And we can use a regular `try..catch` instead of `.catch`. That's usually (but not always) more convenient.

But there's one exception: the top level of the code, outside any `async` function. There we're syntactically unable to use `await`, so it's a normal practice to add `.then/catch` to handle the final result or falling-through error, like in the line `(*)` of the example above.

`async/await` works well with `Promise.all`

What about waiting for many promises at once? When we need to wait for multiple promises, we can wrap them in `Promise.all` and then `await`:

```
// wait for the array of results
let results = await Promise.all([
  fetch(url1),
  fetch(url2),
  ...
]);
```

In the case of an error, it propagates as usual, from the failed promise to `Promise.all`, and then becomes an exception that we can catch using `try..catch` around the call.

> **One-line summary:** A rejected promise makes `await` throw — catch it with `try..catch` inside, or with `.catch` outside async functions.

## [Summary](#summary)

Here's the whole chapter in a nutshell. The `async` keyword before a function has two effects:

1. Makes it always return a promise.
2. Allows `await` to be used in it.

The `await` keyword before a promise makes JavaScript wait until that promise settles, and then:

1. If it's an error, an exception is generated — same as if `throw error` were called at that very place.
2. Otherwise, it returns the result.

Together they provide a great framework to write asynchronous code that is easy to both read and write.

With `async/await` we rarely need to write `promise.then/catch` by hand. But don't forget: it's all promises underneath. Sometimes (e.g. in the outermost scope) we still have to use those methods. Also `Promise.all` is nice when we are waiting for many tasks simultaneously.

> **One-line summary:** `async` = always return a promise; `await` = wait for it, then give the result or throw the error.

---

---

## Tasks

## [Tasks](#tasks)

### [Rewrite using async/await](#rewrite-using-async-await)

Rewrite this example code from the chapter [Promises chaining](/promise-chaining) using `async/await` instead of `.then/catch`. Same job, friendlier syntax:

```
function loadJson(url) {
  return fetch(url)
    .then(response => {
      if (response.status == 200) {
        return response.json();
      } else {
        throw new Error(response.status);
      }
    });
}

loadJson('https://javascript.info/no-such-user.json')
  .catch(alert); // Error: 404
```

solution

The notes are below the code:

```
async function loadJson(url) { // (1)
  let response = await fetch(url); // (2)

  if (response.status == 200) {
    let json = await response.json(); // (3)
    return json;
  }

  throw new Error(response.status);
}

loadJson('https://javascript.info/no-such-user.json')
  .catch(alert); // Error: 404 (4)
```

Notes:

1. The function `loadJson` becomes `async`. That's the ticket allowing `await` inside.
2. All `.then` inside are replaced with `await`. The code now reads step by step.
3. We can `return response.json()` instead of awaiting for it, like this:

   ```
   if (response.status == 200) {
     return response.json(); // (3)
   }
   ```

   Then the outer code would have to `await` for that promise to resolve. In our case it doesn't matter.
4. The error thrown from `loadJson` is handled by `.catch`. We can't use `await loadJson(…)` there, because we're not in an `async` function.

> **One-line summary:** Mark the function `async`, swap every `.then` for `await`, and keep `.catch` outside for the final error.

### [Rewrite "rethrow" with async/await](#rewrite-rethrow-with-async-await)

Below you can find the "rethrow" example. Rewrite it using `async/await` instead of `.then/catch`.

And get rid of the recursion in favour of a loop in `demoGithubUser`: with `async/await` that becomes easy to do. No more function calling itself — a plain `while` loop can ask again and again.

```
class HttpError extends Error {
  constructor(response) {
    super(`${response.status} for ${response.url}`);
    this.name = 'HttpError';
    this.response = response;
  }
}

function loadJson(url) {
  return fetch(url)
    .then(response => {
      if (response.status == 200) {
        return response.json();
      } else {
        throw new HttpError(response);
      }
    });
}

// Ask for a user name until github returns a valid user
function demoGithubUser() {
  let name = prompt("Enter a name?", "iliakan");

  return loadJson(`https://api.github.com/users/${name}`)
    .then(user => {
      alert(`Full name: ${user.name}.`);
      return user;
    })
    .catch(err => {
      if (err instanceof HttpError && err.response.status == 404) {
        alert("No such user, please reenter.");
        return demoGithubUser();
      } else {
        throw err;
      }
    });
}

demoGithubUser();
```

solution

There are no tricks here. Just replace `.catch` with `try..catch` inside `demoGithubUser` and add `async/await` where needed:

```
class HttpError extends Error {
  constructor(response) {
    super(`${response.status} for ${response.url}`);
    this.name = 'HttpError';
    this.response = response;
  }
}

async function loadJson(url) {
  let response = await fetch(url);
  if (response.status == 200) {
    return response.json();
  } else {
    throw new HttpError(response);
  }
}

// Ask for a user name until github returns a valid user
async function demoGithubUser() {

  let user;
  while(true) {
    let name = prompt("Enter a name?", "iliakan");

    try {
      user = await loadJson(`https://api.github.com/users/${name}`);
      break; // no error, exit loop
    } catch(err) {
      if (err instanceof HttpError && err.response.status == 404) {
        // loop continues after the alert
        alert("No such user, please reenter.");
      } else {
        // unknown error, rethrow
        throw err;
      }
    }
  }

  alert(`Full name: ${user.name}.`);
  return user;
}

demoGithubUser();
```

The trick worth noting: the old recursion became a simple `while (true)` loop. When `loadJson` succeeds, `break` exits the loop. On a 404 error, we alert and loop again. Any other error is rethrown.

> **One-line summary:** Swap `.catch` for `try..catch`, add `async/await`, and turn recursion into a plain loop.

### [Call async from non-async](#call-async-from-non-async)

We have a "regular" function called `f`. How can you call the `async` function `wait()` and use its result inside of `f`? Remember: `await` is not allowed here, so we need another way.

```
async function wait() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return 10;
}

function f() {
  // ...what should you write here?
  // we need to call async wait() and wait to get 10
  // remember, we can't use "await"
}
```

P.S. The task is technically very simple, but the question is quite common for developers new to async/await.

solution

That's the case when knowing how it works inside is helpful. An async function is just a promise factory. So just treat `async` call as promise and attach `.then` to it:

```
async function wait() {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return 10;
}

function f() {
  // shows 10 after 1 second
  wait().then(result => alert(result));
}

f();
```

> **One-line summary:** Outside an async function, treat the call as a promise and use `.then` to get its result.

### [Dangerous Promise.all](#dangerous-promise-all)

`Promise.all` is a great way to parallelize multiple operations. It's especially useful when we need to make parallel requests to multiple services. Like placing a group food order: all dishes get cooked at the same time.

However, there's a hidden danger. We'll see an example in this task and explore how to avoid it.

Let's say we have a connection to a remote service, such as a database.

There're two functions: `connect()` and `disconnect()`.

When connected, we can send requests using `database.query(...)` – an async function which usually returns the result but also may throw an error.

Here's a simple implementation:

```
let database;

function connect() {
  database = {
    async query(isOk) {
      if (!isOk) throw new Error('Query failed');
    }
  };
}

function disconnect() {
  database = null;
}

// intended usage:
// connect()
// ...
// database.query(true) to emulate a successful call
// database.query(false) to emulate a failed call
// ...
// disconnect()
```

Now here's the problem.

We wrote the code to connect and send 3 queries in parallel (all of them take different time, e.g. 100, 200 and 300ms), then disconnect:

```
// Helper function to call async function `fn` after `ms` milliseconds
function delay(fn, ms) {
  return new Promise((resolve, reject) => {
    setTimeout(() => fn().then(resolve, reject), ms);
  });
}

async function run() {
  connect();

  try {
    await Promise.all([
      // these 3 parallel jobs take different time: 100, 200 and 300 ms
      // we use the `delay` helper to achieve this effect
      delay(() => database.query(true), 100),
      delay(() => database.query(false), 200),
      delay(() => database.query(false), 300)
    ]);
  } catch(error) {
    console.log('Error handled (or was it?)');
  }

  disconnect();
}

run();
```

Two of these queries happen to be unsuccessful, but we're smart enough to wrap the `Promise.all` call into a `try..catch` block.

However, this doesn't help! This script actually leads to an uncaught error in console!

Why? How to avoid it?

solution

Here's the root of the problem: `Promise.all` immediately rejects when one of its promises rejects, but it do nothing to cancel the other promises.

Think of the group order again: one dish fails, the waiter brings back the bad news right away. But the kitchen keeps cooking the other dishes anyway.

In our case, the second query fails, so `Promise.all` rejects, and the `try...catch` block catches this error. Meanwhile, other promises are *not affected* – they independently continue their execution. In our case, the third query throws an error of its own after a bit of time. And that error is never caught, we can see it in the console.

The problem is especially dangerous in server-side environments, such as Node.js, when an uncaught error may cause the process to crash. That's like the whole kitchen shutting down over one burnt dish.

How to fix it?

An ideal solution would be to cancel all unfinished queries when one of them fails. This way we avoid any potential errors.

However, the bad news is that service calls (such as `database.query`) are often implemented by a 3rd-party library which doesn't support cancellation. Then there's no way to cancel a call.

As an alternative, we can write our own wrapper function around `Promise.all` which adds a custom `then/catch` handler to each promise to track them: results are gathered and, if an error occurs, all subsequent promises are ignored.

```
function customPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let resultsCount = 0;
    let hasError = false; // we'll set it to true upon first error

    promises.forEach((promise, index) => {
      promise
        .then(result => {
          if (hasError) return; // ignore the promise if already errored
          results[index] = result;
          resultsCount++;
          if (resultsCount === promises.length) {
            resolve(results); // when all results are ready - successs
          }
        })
        .catch(error => {
          if (hasError) return; // ignore the promise if already errored
          hasError = true; // wops, error!
          reject(error); // fail with rejection
        });
    });
  });
}
```

This approach has an issue of its own – it's often undesirable to `disconnect()` when queries are still in the process. Like hanging up the phone while the other person is still talking.

It may be important that all queries complete, especially if some of them make important updates.

So we should wait until all promises are settled before going further with the execution and eventually disconnecting.

Here's another implementation. It behaves similar to `Promise.all` – also resolves with the first error, but waits until all promises are settled.

```
function customPromiseAllWait(promises) {
  return new Promise((resolve, reject) => {
    const results = new Array(promises.length);
    let settledCount = 0;
    let firstError = null;

    promises.forEach((promise, index) => {
      Promise.resolve(promise)
        .then(result => {
          results[index] = result;
        })
        .catch(error => {
          if (firstError === null) {
            firstError = error;
          }
        })
        .finally(() => {
          settledCount++;
          if (settledCount === promises.length) {
            if (firstError !== null) {
              reject(firstError);
            } else {
              resolve(results);
            }
          }
        });
    });
  });
}
```

Now `await customPromiseAllWait(...)` will stall the execution until all queries are processed.

This is a more reliable approach, as it guarantees a predictable execution flow.

Lastly, if we'd like to process all errors, we can use either use `Promise.allSettled` or write a wrapper around it to gathers all errors in a single [AggregateError](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError) object and rejects with it. One basket for all the complaints.

```
// wait for all promises to settle
// return results if no errors
// throw AggregateError with all errors if any
function allOrAggregateError(promises) {
  return Promise.allSettled(promises).then(results => {
    const errors = [];
    const values = [];

    results.forEach((res, i) => {
      if (res.status === 'fulfilled') {
        values[i] = res.value;
      } else {
        errors.push(res.reason);
      }
    });

    if (errors.length > 0) {
      throw new AggregateError(errors, 'One or more promises failed');
    }

    return values;
  });
}
```

> **One-line summary:** `Promise.all` doesn't cancel the other promises — either track them yourself, or use `Promise.allSettled` to wait for everyone.