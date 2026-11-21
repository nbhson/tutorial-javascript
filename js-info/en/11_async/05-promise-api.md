# Promise API

> Source: [https://javascript.info/promise-api](https://javascript.info/promise-api)

<!-- fetched: 2026-09-14 -->

The `Promise` class has 6 static methods. Think of them as 6 pre-made tools. Each tool solves a different "waiting" problem. We'll cover when to use each one.

## [Promise.all](#promise-all)

This section covers `Promise.all`. You need it when you want to run many tasks at once and wait for every task to finish.

Imagine you send 3 friends to buy 3 things. You wait at home until all 3 come back. That is `Promise.all`.

Say you want to download several URLs in parallel. You process the content only after all downloads finish.

That's what `Promise.all` is for.

The syntax is:

```
let promise = Promise.all(iterable);
```

`Promise.all` takes an iterable (usually an array of promises) and returns a new promise.

The new promise resolves when *all* listed promises resolve. The result is an array of all their results, in order.

For instance, the `Promise.all` below settles after 3 seconds. Its result is the array `[1, 2, 3]`:

```
Promise.all([
  new Promise(resolve => setTimeout(() => resolve(1), 3000)), // 1
  new Promise(resolve => setTimeout(() => resolve(2), 2000)), // 2
  new Promise(resolve => setTimeout(() => resolve(3), 1000))  // 3
]).then(alert); // 1,2,3 when promises are ready: each promise contributes an array member
```

Note one thing: the result array keeps the original order. Even if promise 1 is the slowest, its result still comes first. It's like queue numbers: you keep your place no matter when you arrive.

A common trick: map an array of job data into an array of promises. Then wrap that array in `Promise.all`.

For instance, if we have an array of URLs, we can fetch them all like this:

```
let urls = [
  'https://api.github.com/users/iliakan',
  'https://api.github.com/users/remy',
  'https://api.github.com/users/jeresig'
];

// map every url to the promise of the fetch
let requests = urls.map(url => fetch(url));

// Promise.all waits until all jobs are resolved
Promise.all(requests)
  .then(responses => responses.forEach(
    response => alert(`${response.url}: ${response.status}`)
  ));
```

Here is a bigger example. It fetches user info for an array of GitHub users by name. (We could fetch goods by ids the same way. The logic is identical:)

```
let names = ['iliakan', 'remy', 'jeresig'];

let requests = names.map(name => fetch(`https://api.github.com/users/${name}`));

Promise.all(requests)
  .then(responses => {
    // all responses are resolved successfully
    for(let response of responses) {
      alert(`${response.url}: ${response.status}`); // shows 200 for every url
    }

    return responses;
  })
  // map array of responses into an array of response.json() to read their content
  .then(responses => Promise.all(responses.map(r => r.json())))
  // all JSON answers are parsed: "users" is the array of them
  .then(users => users.forEach(user => alert(user.name)));
```

**If any promise rejects, the promise returned by `Promise.all` immediately rejects with that error.**

Think "all or nothing". One bad apple spoils the whole batch.

For instance:

```
Promise.all([
  new Promise((resolve, reject) => setTimeout(() => resolve(1), 1000)),
  new Promise((resolve, reject) => setTimeout(() => reject(new Error("Whoops!")), 2000)),
  new Promise((resolve, reject) => setTimeout(() => resolve(3), 3000))
]).catch(alert); // Error: Whoops!
```

Here the second promise rejects after two seconds. That immediately rejects `Promise.all`. So `.catch` runs. The rejection error becomes the outcome of the whole `Promise.all`.

In case of an error, other promises are ignored

If one promise rejects, `Promise.all` rejects at once. It "forgets" the other promises in the list. Their results get ignored.

Say you make several `fetch` calls, like in the example above. If one fails, the others still keep running. But `Promise.all` stops watching them. They will probably settle. Their results just get ignored.

`Promise.all` does not cancel them. Promises have no concept of "cancellation". [Another chapter](/fetch-abort) covers `AbortController`, which can help. But it's not part of the Promise API.

`Promise.all(iterable)` allows non-promise "regular" values in `iterable`

Normally, `Promise.all(...)` takes an iterable (in most cases an array) of promises. But if an item is not a promise, it passes through to the result array "as is".

For instance, here the results are `[1, 2, 3]`:

```
Promise.all([
  new Promise((resolve, reject) => {
    setTimeout(() => resolve(1), 1000)
  }),
  2,
  3
]).then(alert); // 1, 2, 3
```

So we can pass ready-made values to `Promise.all` where convenient.

> **One-line summary:** `Promise.all` runs many promises in parallel and returns an array of all results, but fails fast if any single one rejects.

## [Promise.allSettled](#promise-allsettled)

This section covers `Promise.allSettled`. Use it when you want *every* result, even the failed ones.

A recent addition

This is a recent addition to the language.
Old browsers may need [polyfills](https://javascript.info/polyfills).

`Promise.all` rejects as a whole if any promise rejects. That's good for "all or nothing" cases. You need *all* results to succeed before you can proceed:

```
Promise.all([
  fetch('/template.html'),
  fetch('/style.css'),
  fetch('/data.json')
]).then(render); // render method needs results of all fetches
```

`Promise.allSettled` just waits for all promises to settle. It does not care about the outcome. The resulting array holds:

- `{status:"fulfilled", value:result}` for successful responses,
- `{status:"rejected", reason:error}` for errors.

It's like collecting exam papers from every student, pass or fail. You get each paper back with a grade attached.

For example, we'd like to fetch info about multiple users. Even if one request fails, we still care about the others.

Let's use `Promise.allSettled`:

```
let urls = [
  'https://api.github.com/users/iliakan',
  'https://api.github.com/users/remy',
  'https://no-such-url'
];

Promise.allSettled(urls.map(url => fetch(url)))
  .then(results => { // (*)
    results.forEach((result, num) => {
      if (result.status == "fulfilled") {
        alert(`${urls[num]}: ${result.value.status}`);
      }
      if (result.status == "rejected") {
        alert(`${urls[num]}: ${result.reason}`);
      }
    });
  });
```

The `results` in the line `(*)` above will be:

```
[
  {status: 'fulfilled', value: ...response...},
  {status: 'fulfilled', value: ...response...},
  {status: 'rejected', reason: ...error object...}
]
```

So for each promise we get its status plus the `value` or `error`.

> **One-line summary:** `Promise.allSettled` waits for every promise and reports each one's outcome, success or failure, without failing as a whole.

### [Polyfill](#polyfill)

This section shows how to add `Promise.allSettled` to old browsers that lack it.

If the browser doesn't support `Promise.allSettled`, it's easy to polyfill:

```
if (!Promise.allSettled) {
  const rejectHandler = reason => ({ status: 'rejected', reason });

  const resolveHandler = value => ({ status: 'fulfilled', value });

  Promise.allSettled = function (promises) {
    const convertedPromises = promises.map(p => Promise.resolve(p).then(resolveHandler, rejectHandler));
    return Promise.all(convertedPromises);
  };
}
```

In this code, `promises.map` takes input values, turns them into promises (just in case a non-promise was passed) with `p => Promise.resolve(p)`, and then adds `.then` handler to every one.

That handler turns a successful result `value` into `{status:'fulfilled', value}`, and an error `reason` into `{status:'rejected', reason}`. That’s exactly the format of `Promise.allSettled`.

In this code, `promises.map` takes each input value. It turns it into a promise first (in case a non-promise was passed) with `p => Promise.resolve(p)`. Then it attaches a `.then` handler to each one.

That handler wraps a success `value` as `{status:'fulfilled', value}`. It wraps an error `reason` as `{status:'rejected', reason}`. That's exactly the `Promise.allSettled` format.

Now we can use `Promise.allSettled` to get the results of *all* given promises, even if some reject.

> **One-line summary:** The polyfill reuses `Promise.all`, but converts every outcome into a status object so nothing gets dropped on failure.

## [Promise.race](#promise-race)

This section covers `Promise.race`. Use it when only the *first* result matters.

It's like a footrace: only who crosses the line first counts. Everyone else is ignored.

It works similar to `Promise.all`, but waits only for the first settled promise. It takes that promise's result (or error).

The syntax is:

```
let promise = Promise.race(iterable);
```

For instance, here the result will be `1`:

```
Promise.race([
  new Promise((resolve, reject) => setTimeout(() => resolve(1), 1000)),
  new Promise((resolve, reject) => setTimeout(() => reject(new Error("Whoops!")), 2000)),
  new Promise((resolve, reject) => setTimeout(() => resolve(3), 3000))
]).then(alert); // 1
```

The first promise here was fastest, so it became the result. After the first settled promise "wins the race", all further results and errors are ignored.

> **One-line summary:** `Promise.race` returns the result or error of the first promise that settles, and ignores the rest.

## [Promise.any](#promise-any)

This section covers `Promise.any`. Use it when you want the first *success*, not just the first finisher.

`Promise.race` takes the first promise to settle, even if it failed. `Promise.any` is pickier: it waits for the first *fulfilled* promise. If all given promises reject, the returned promise rejects with [`AggregateError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError). That's a special error object. It stores all the promise errors in its `errors` property.

The syntax is:

```
let promise = Promise.any(iterable);
```

For instance, here the result will be `1`:

```
Promise.any([
  new Promise((resolve, reject) => setTimeout(() => reject(new Error("Whoops!")), 1000)),
  new Promise((resolve, reject) => setTimeout(() => resolve(1), 2000)),
  new Promise((resolve, reject) => setTimeout(() => resolve(3), 3000))
]).then(alert); // 1
```

The first promise here was fastest, but it was rejected. So the second promise became the result. After the first fulfilled promise "wins the race", all further results are ignored.

Here's an example when all promises fail:

```
Promise.any([
  new Promise((resolve, reject) => setTimeout(() => reject(new Error("Ouch!")), 1000)),
  new Promise((resolve, reject) => setTimeout(() => reject(new Error("Error!")), 2000))
]).catch(error => {
  console.log(error.constructor.name); // AggregateError
  console.log(error.errors[0]); // Error: Ouch!
  console.log(error.errors[1]); // Error: Error!
});
```

As you can see, the error objects of failed promises live in the `errors` property of the `AggregateError` object.

> **One-line summary:** `Promise.any` returns the first successful result, or an `AggregateError` listing every failure if all promises reject.

## [Promise.resolve/reject](#promise-resolve-reject)

This section covers two older helpers: `Promise.resolve` and `Promise.reject`. They matter less today, but you'll still meet them in older code.

Methods `Promise.resolve` and `Promise.reject` are rarely needed in modern code. The `async/await` syntax (covered [a bit later](/async-await)) makes them somewhat obsolete.

We cover them here for completeness, and for those who can't use `async/await` for some reason.

### [Promise.resolve](#promise-resolve)

`Promise.resolve(value)` creates an already-resolved promise with the result `value`.

Think of it as gift-wrapping a plain item so it fits a "promise" gift box. The gift is ready; the box just makes the shape match.

Same as:

```
let promise = new Promise(resolve => resolve(value));
```

The method is used for compatibility, when a function is expected to return a promise.

For example, the `loadCached` function below fetches a URL and remembers (caches) its content. Later calls with the same URL get the previous content from cache right away. It uses `Promise.resolve` to wrap that cached value, so the returned value is *always* a promise:

```
let cache = new Map();

function loadCached(url) {
  if (cache.has(url)) {
    return Promise.resolve(cache.get(url)); // (*)
  }

  return fetch(url)
    .then(response => response.text())
    .then(text => {
      cache.set(url,text);
      return text;
    });
}
```

We can write `loadCached(url).then(…)`, because the function is guaranteed to return a promise. We can always use `.then` after `loadCached`. That's the purpose of `Promise.resolve` in line `(*)`.

> **One-line summary:** `Promise.resolve` wraps a plain value in an already-resolved promise, so callers can always use `.then`.

### [Promise.reject](#promise-reject)

`Promise.reject(error)` creates an already-rejected promise with `error`.

Same as:

```
let promise = new Promise((resolve, reject) => reject(error));
```

In practice, this method is almost never used.

> **One-line summary:** `Promise.reject` wraps an error in an already-rejected promise, but real code rarely needs it.

## [Summary](#summary)

This section recaps the 6 static methods so you can pick the right one fast.

There are 6 static methods of `Promise` class:

1. `Promise.all(promises)` – waits for all promises to resolve and returns an array of their results. If any of the given promises rejects, it becomes the error of `Promise.all`, and all other results are ignored.
2. `Promise.allSettled(promises)` (recently added method) – waits for all promises to settle and returns their results as an array of objects with:
   - `status`: `"fulfilled"` or `"rejected"`
   - `value` (if fulfilled) or `reason` (if rejected).
3. `Promise.race(promises)` – waits for the first promise to settle, and its result/error becomes the outcome.
4. `Promise.any(promises)` (recently added method) – waits for the first promise to fulfill, and its result becomes the outcome. If all of the given promises are rejected, [`AggregateError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AggregateError) becomes the error of `Promise.any`.
5. `Promise.resolve(value)` – makes a resolved promise with the given value.
6. `Promise.reject(error)` – makes a rejected promise with the given error.

Of all these, `Promise.all` is probably the most common in practice.

> **One-line summary:** Pick `Promise.all` for "all must succeed", `allSettled` for every outcome, `race` for the first finisher, `any` for the first success, and `resolve`/`reject` for wrapping ready-made values.