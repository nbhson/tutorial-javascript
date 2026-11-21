# Promises chaining

> Source: [https://javascript.info/promise-chaining](https://javascript.info/promise-chaining)

<!-- fetched: 2026-09-14 -->

Let's return to the problem from the chapter [Introduction: callbacks](/callbacks): we have a sequence of asynchronous tasks to run one after another — for instance, loading scripts. How can we code it well?

Promises provide a couple of recipes for that.

This chapter covers promise chaining — linking async steps into one long line, like items moving along an assembly line.

It looks like this:

```
new Promise(function(resolve, reject) {

  setTimeout(() => resolve(1), 1000); // (*)

}).then(function(result) { // (**)

  alert(result); // 1
  return result * 2;

}).then(function(result) { // (***)

  alert(result); // 2
  return result * 2;

}).then(function(result) {

  alert(result); // 4
  return result * 2;

});
```

The idea: the result is passed through the chain of `.then` handlers, like a parcel handed from station to station.

Here the flow is:

1. The initial promise resolves in 1 second `(*)`,
2. Then the `.then` handler runs `(**)`. It returns a value, which becomes the result of a new promise (resolved with `2`).
3. The next `then` `(***)` gets the previous result, processes it (doubles), and passes it to the next handler.
4. …and so on.

The result travels along the chain, so we see the `alert` sequence: `1` → `2` → `4`.

![](/article/promise-chaining/promise-then-chain.svg)

The whole thing works, because every call to a `.then` returns a new promise. So we can call the next `.then` on it.

When a handler returns a value, that value becomes the result of the promise. The next `.then` is called with it.

**A classic newbie error: technically we can also add many `.then` to a single promise. This is not chaining.**

For example:

```
let promise = new Promise(function(resolve, reject) {
  setTimeout(() => resolve(1), 1000);
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});

promise.then(function(result) {
  alert(result); // 1
  return result * 2;
});
```

What we did here is just adding several handlers to one promise. They don't hand the result to each other. Each processes it independently.

Here's the picture (compare it with the chaining above):

![](/article/promise-chaining/promise-then-many.svg)

All `.then` on the same promise get the same result — the result of that promise. So in the code above, every `alert` shows `1`.

In practice we rarely need multiple handlers for one promise. Chaining is used much more often.

> **One-line summary:** Chaining means linking `.then` calls in a row, each handler receiving the previous handler's result.

## [Returning promises](#returning-promises)

This section covers returning a promise from inside `.then` — the way to insert a "waiting step" into the chain.

A handler in `.then(handler)` may create and return a promise.

Then further handlers wait until it settles, and only then get its result. Like a transfer depot: the parcel pauses there briefly before moving on.

For instance:

```
new Promise(function(resolve, reject) {

  setTimeout(() => resolve(1), 1000);

}).then(function(result) {

  alert(result); // 1

  return new Promise((resolve, reject) => { // (*)
    setTimeout(() => resolve(result * 2), 1000);
  });

}).then(function(result) { // (**)

  alert(result); // 2

  return new Promise((resolve, reject) => {
    setTimeout(() => resolve(result * 2), 1000);
  });

}).then(function(result) {

  alert(result); // 4

});
```

Here the first `.then` shows `1` and returns `new Promise(…)` in the line `(*)`. After one second it resolves, and the result (the argument of `resolve`, here it’s `result * 2`) is passed on to the handler of the second `.then`. That handler is in the line `(**)`, it shows `2` and does the same thing.

So the output is the same as in the previous example: 1 → 2 → 4, but now with 1 second delay between `alert` calls.

Returning promises lets us build chains of asynchronous actions.

> **One-line summary:** If a handler returns a promise, the whole chain waits for it before moving on.

## [Example: loadScript](#example-loadscript)

This section applies the technique to a concrete example: loading several scripts one by one, in order.

Let's use the promisified `loadScript` (defined in the [previous chapter](/promise-basics#loadscript)) to load scripts one by one, in sequence:

```
loadScript("/article/promise-chaining/one.js")
  .then(function(script) {
    return loadScript("/article/promise-chaining/two.js");
  })
  .then(function(script) {
    return loadScript("/article/promise-chaining/three.js");
  })
  .then(function(script) {
    // use functions declared in scripts
    // to show that they indeed loaded
    one();
    two();
    three();
  });
```

This code can be made bit shorter with arrow functions:

```
loadScript("/article/promise-chaining/one.js")
  .then(script => loadScript("/article/promise-chaining/two.js"))
  .then(script => loadScript("/article/promise-chaining/three.js"))
  .then(script => {
    // scripts are loaded, we can use functions declared there
    one();
    two();
    three();
  });
```

Here each `loadScript` call returns a promise, and the next `.then` runs when it resolves. Then it starts loading the next script. So scripts load one after another.

We can add more asynchronous actions to the chain. Note that the code stays "flat" — it grows down, not to the right. No "pyramid of doom" in sight.

Technically, we could nest `.then` directly on each `loadScript`, like this:

```
loadScript("/article/promise-chaining/one.js").then(script1 => {
  loadScript("/article/promise-chaining/two.js").then(script2 => {
    loadScript("/article/promise-chaining/three.js").then(script3 => {
      // this function has access to variables script1, script2 and script3
      one();
      two();
      three();
    });
  });
});
```

This code does the same: loads 3 scripts in sequence. But it "grows to the right". We're back to the callback problem — a nested pile that's hard to read.

Beginners sometimes don't know about chaining, so they write it this way. Generally, chaining is preferred.

Sometimes nesting directly is fine, because the nested function sees the outer scope. In the example above, the most nested callback has access to all variables `script1`, `script2`, `script3`. But that's the exception, not the rule.

Thenables

To be precise, a handler may return not exactly a promise, but a so-called "thenable" — any object that has a `.then` method. It gets treated just like a promise. Everyday analogy: a paper ticket or a phone QR code — as long as it "has the ticket code", the scanner accepts it.

The idea: 3rd-party libraries may build their own "promise-compatible" objects. They can have extra methods, yet still fit into native chains, because they implement `.then`.

Here's an example of a thenable object:

```
class Thenable {
  constructor(num) {
    this.num = num;
  }
  then(resolve, reject) {
    alert(resolve); // function() { native code }
    // resolve with this.num*2 after the 1 second
    setTimeout(() => resolve(this.num * 2), 1000); // (**)
  }
}

new Promise(resolve => resolve(1))
  .then(result => {
    return new Thenable(result); // (*)
  })
  .then(alert); // shows 2 after 1000ms
```

JavaScript checks the object returned by the `.then` handler in line `(*)`: if it has a callable method named `then`, then it calls that method providing native functions `resolve`, `reject` as arguments (similar to an executor) and waits until one of them is called. In the example above `resolve(2)` is called after 1 second `(**)`. Then the result is passed further down the chain.

This feature allows us to integrate custom objects with promise chains without having to inherit from `Promise`.

> **One-line summary:** A handler may return a promise (or thenable) — the chain automatically waits for it.

## [Bigger example: fetch](#bigger-example-fetch)

This section shows a more real-life example: network calls with `fetch`, the most common use of promises in frontend.

We'll use the [fetch](/fetch) method to load user info from a remote server. It has many optional parameters (covered in [separate chapters](/fetch)), but the basic syntax is quite simple:

```
let promise = fetch(url);
```

This makes a network request to the `url` and returns a promise. The promise resolves with a `response` object when the server responds with headers, but *before the full response is downloaded*. In other words: the parcel just arrived at the door, box still closed.

To read the full response, call `response.text()`. It returns a promise that resolves when the full text has downloaded, with that text as the result.

The code below requests `user.json` and loads its text:

```
fetch('/article/promise-chaining/user.json')
  // .then below runs when the remote server responds
  .then(function(response) {
    // response.text() returns a new promise that resolves with the full response text
    // when it loads
    return response.text();
  })
  .then(function(text) {
    // ...and here's the content of the remote file
    alert(text); // {"name": "iliakan", "isAdmin": true}
  });
```

The `response` object returned from `fetch` also includes `response.json()`: it reads the remote data and parses it as JSON. That's even more convenient here, so let's use it.

We'll also use arrow functions for brevity:

```
// same as above, but response.json() parses the remote content as JSON
fetch('/article/promise-chaining/user.json')
  .then(response => response.json())
  .then(user => alert(user.name)); // iliakan, got user name
```

Now let’s do something with the loaded user.

For instance, we can make one more request to GitHub, load the user profile and show the avatar:

```
// Make a request for user.json
fetch('/article/promise-chaining/user.json')
  // Load it as json
  .then(response => response.json())
  // Make a request to GitHub
  .then(user => fetch(`https://api.github.com/users/${user.name}`))
  // Load the response as json
  .then(response => response.json())
  // Show the avatar image (githubUser.avatar_url) for 3 seconds (maybe animate it)
  .then(githubUser => {
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => img.remove(), 3000); // (*)
  });
```

The code works; see comments for details. But there's a potential problem — a classic mistake for promise beginners.

Look at the line `(*)`: how can we do something *after* the avatar has finished showing and gets removed? For instance, show a form to edit that user. As of now, there's no way.

To make the chain extendable, we need to return a promise that resolves when the avatar finishes showing.

Like this:

```
fetch('/article/promise-chaining/user.json')
  .then(response => response.json())
  .then(user => fetch(`https://api.github.com/users/${user.name}`))
  .then(response => response.json())
  .then(githubUser => new Promise(function(resolve, reject) { // (*)
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => {
      img.remove();
      resolve(githubUser); // (**)
    }, 3000);
  }))
  // triggers after 3 seconds
  .then(githubUser => alert(`Finished showing ${githubUser.name}`));
```

That is, the `.then` handler in line `(*)` now returns `new Promise`, which settles only after `resolve(githubUser)` is called in `setTimeout` `(**)`. The next `.then` in the chain waits for it.

Good practice: an asynchronous action should always return a promise. Then later actions can be planned after it. Even if we don't extend the chain now, we may need it later.

Finally, we can split the code into reusable functions:

```
function loadJson(url) {
  return fetch(url)
    .then(response => response.json());
}

function loadGithubUser(name) {
  return loadJson(`https://api.github.com/users/${name}`);
}

function showAvatar(githubUser) {
  return new Promise(function(resolve, reject) {
    let img = document.createElement('img');
    img.src = githubUser.avatar_url;
    img.className = "promise-avatar-example";
    document.body.append(img);

    setTimeout(() => {
      img.remove();
      resolve(githubUser);
    }, 3000);
  });
}

// Use them:
loadJson('/article/promise-chaining/user.json')
  .then(user => loadGithubUser(user.name))
  .then(showAvatar)
  .then(githubUser => alert(`Finished showing ${githubUser.name}`));
  // ...
```

## [Summary](#summary)

If a `.then` (or `catch/finally`, doesn't matter) handler returns a promise, the rest of the chain waits until it settles. Then its result (or error) is passed further.

Here's a full picture:

![](/article/promise-chaining/promise-handler-variants.svg)

> **One-line summary:** A handler returning a promise makes the chain wait until it settles, then pass its result on.

---

---

## Tasks

## [Tasks](#tasks)

### [Promise: then versus catch](#promise-then-versus-catch)

The question: are these code fragments equal? Do they behave the same way in any circumstances, for any handler functions?

```
promise.then(f1).catch(f2);
```

Versus:

```
promise.then(f1, f2);
```

solution

The short answer: **no, they are not equal**:

The difference: if an error happens in `f1`, it's handled by `.catch` in this piece:

```
promise
  .then(f1)
  .catch(f2);
```

…But not here:

```
promise
  .then(f1, f2);
```

Because an error travels down the chain, and in the second piece there's nothing below `f1`.

In plain words: `.then` hands results/errors to the next `.then/catch` below it. The first example has a `catch` below; the second doesn't. So the error stays unhandled.

> **One-line summary:** A `.catch` further down the chain catches errors from `f1`; a second-argument `f2` does not.