# Async iteration and generators

> Source: [https://javascript.info/async-iterators-generators](https://javascript.info/async-iterators-generators)

<!-- fetched: 2026-09-14 -->

Asynchronous iteration lets us walk through data that arrives bit by bit, on demand. Think of reading chat messages as they arrive, instead of waiting for the whole inbox to fill up — that's the same idea when a big file downloads chunk by chunk over a network. Asynchronous generators make this even easier.

Let's see a simple example first, to grasp the syntax, and then review a real-life use case.

## [Recall iterables](#recall-iterables)

Let's recall the topic about iterables — the foundation for the async parts coming later.

The idea is that we have an object, such as `range` here:

```
let range = {
  from: 1,
  to: 5
};
```

…And we'd like to use `for..of` loop on it, such as `for(value of range)`, to get values from `1` to `5`.

In plain words: we want to give the object an *iteration ability* — let it hand out its values one at a time.

That is done with a special method named `Symbol.iterator`:

- The `for..of` construct calls this method once when the loop starts, and it should return an object with the `next` method.
- For each iteration, `next()` is called for the next value — like drawing tickets from a box, one by one.
- `next()` should return `{done: true/false, value:<loop value>}`, where `done:true` means "out of tickets", the loop ends.

Here’s an implementation for the iterable `range`:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.iterator]() { // called once, in the beginning of for..of
    return {
      current: this.from,
      last: this.to,

      next() { // called every iteration, to get the next value
        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

for(let value of range) {
  alert(value); // 1 then 2, then 3, then 4, then 5
}
```

If anything is unclear, please visit the chapter [Iterables](/iterable), it gives all the details about regular iterables.

> **One-line summary:** An iterable is an object with `Symbol.iterator`, so `for..of` can walk its values one by one.

## [Async iterables](#async-iterables)

This section answers: what if the values arrive late, like over a network? Then we need an async iterable.

Asynchronous iteration is needed when values come asynchronously: after `setTimeout` or another kind of delay.

The most common case: the object must make a network request to deliver the next value. A real-life example follows shortly.

To make an object iterable asynchronously:

1. Use `Symbol.asyncIterator` instead of `Symbol.iterator`.
2. The `next()` method should return a promise — a "promise" that the next value will arrive.
   - The `async` keyword handles it; simply write `async next()`.
3. To walk over such an object, use a `for await (let item of iterable)` loop.
   - Note the `await` word.

As a starting example, let's make an iterable `range` object like the one before, but now each value arrives after a one-second wait.

All we need to do is to perform a few replacements in the code above:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.asyncIterator]() { // (1)
    return {
      current: this.from,
      last: this.to,

      async next() { // (2)

        // note: we can use "await" inside the async next:
        await new Promise(resolve => setTimeout(resolve, 1000)); // (3)

        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        } else {
          return { done: true };
        }
      }
    };
  }
};

(async () => {

  for await (let value of range) { // (4)
    alert(value); // 1,2,3,4,5
  }

})()
```

As we can see, the structure is similar to regular iterators:

1. To make an object asynchronously iterable, it must have a method `Symbol.asyncIterator` `(1)`.
2. This method must return the object with `next()` returning a promise `(2)`.
3. `next()` doesn't have to be `async`; a regular method returning a promise works too. But `async` lets us use `await`, which is convenient. Here we just delay a second `(3)`.
4. To iterate, we use `for await(let value of range)` `(4)` — just add "await" after "for". It calls `range[Symbol.asyncIterator]()` once, then its `next()` for values.

Here's a small table with the differences:

|  | Iterators | Async iterators |
| --- | --- | --- |
| Object method to provide iterator | `Symbol.iterator` | `Symbol.asyncIterator` |
| `next()` return value is | any value | `Promise` |
| to loop, use | `for..of` | `for await..of` |

> **How to read it:** Each row compares one point: regular iterators in the middle column, async ones in the right column. Read across a row to see the single "async" difference.

The spread syntax `...` doesn’t work asynchronously

Features that require regular, synchronous iterators, don’t work with asynchronous ones.

For instance, a spread syntax won't work:

```
alert( [...range] ); // Error, no Symbol.iterator
```

That's natural: spread looks for `Symbol.iterator`, not `Symbol.asyncIterator`.

Same for `for..of`: without `await`, it needs `Symbol.iterator`.

> **One-line summary:** Async iterable = swap `Symbol.iterator` for `Symbol.asyncIterator`, return a promise from `next()`, and use `for await..of`.

## [Recall generators](#recall-generators)

This section refreshes generators — the tool that makes iteration code much shorter. Most of the time, we'll use generators to build iterables.

In plain words, generators are "functions that generate (yield) values". Like a vending machine: press once, get one item; press again, get another. The chapter [Generators](/generators) explains them in detail.

Generators are labelled with `function*` (note the star), use `yield` to hand out values, and we can loop over them with `for..of`.

This example generates a sequence of values from `start` to `end`:

```
function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

for(let value of generateSequence(1, 5)) {
  alert(value); // 1, then 2, then 3, then 4, then 5
}
```

As we already know, to make an object iterable, we should add `Symbol.iterator` to it.

```
let range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    return <object with next to make range iterable>
  }
}
```

A common practice for `Symbol.iterator` is to return a generator, it makes the code shorter, as you can see:

```
let range = {
  from: 1,
  to: 5,

  *[Symbol.iterator]() { // a shorthand for [Symbol.iterator]: function*()
    for(let value = this.from; value <= this.to; value++) {
      yield value;
    }
  }
};

for(let value of range) {
  alert(value); // 1, then 2, then 3, then 4, then 5
}
```

Please see the chapter [Generators](/generators) if you'd like more details.

In regular generators we can't use `await`. All values must arrive immediately, as `for..of` requires.

What if we want to generate values with a wait in between — from network requests, for instance?

Asynchronous generators solve exactly that.

> **One-line summary:** Generators (`function*` + `yield`) are the shortest way to build an iterable.

## [Async generators (finally)](#async-generators-finally)

This is the main section of the article. When we need an object that asynchronously produces a sequence of values, use an async generator.

The syntax is simple: prepend `function*` with `async`. That makes the generator asynchronous.

Then use `for await (...)` to iterate over it, like this:

```
async function* generateSequence(start, end) {

  for (let i = start; i <= end; i++) {

    // Wow, can use await!
    await new Promise(resolve => setTimeout(resolve, 1000));

    yield i;
  }

}

(async () => {

  let generator = generateSequence(1, 5);
  for await (let value of generator) {
    alert(value); // 1, then 2, then 3, then 4, then 5 (with delay between)
  }

})();
```

As the generator is asynchronous, we can use `await` inside it: wait on promises, make network requests and so on.

Under-the-hood difference

Technically, if you remember the details about generators, there's an internal difference worth knowing.

For async generators, the `generator.next()` method is asynchronous — it returns promises.

In a regular generator we'd use `result = generator.next()` to get values. In an async generator, we add `await`:

```
result = await generator.next(); // result = {value: ..., done: true/false}
```

That's why async generators work with `for await...of`.

> **One-line summary:** An async generator is `async function*`: `await` allowed inside, iterated with `for await..of`.

### [Async iterable range](#async-iterable-range)

This section combines the two previous pieces: using an async generator as `Symbol.asyncIterator`.

Regular generators can be used as `Symbol.iterator` to make the iteration code shorter.

Similarly, async generators can be used as `Symbol.asyncIterator` for asynchronous iteration.

For instance, we can make the `range` object deliver one value per second, by replacing synchronous `Symbol.iterator` with asynchronous `Symbol.asyncIterator`:

```
let range = {
  from: 1,
  to: 5,

  // this line is same as [Symbol.asyncIterator]: async function*() {
  async *[Symbol.asyncIterator]() {
    for(let value = this.from; value <= this.to; value++) {

      // make a pause between values, wait for something
      await new Promise(resolve => setTimeout(resolve, 1000));

      yield value;
    }
  }
};

(async () => {

  for await (let value of range) {
    alert(value); // 1, then 2, then 3, then 4, then 5
  }

})();
```

Now values come with a delay of 1 second between them.

Please note:

Technically, we can add both `Symbol.iterator` and `Symbol.asyncIterator` to the object, so it's both synchronously (`for..of`) and asynchronously (`for await..of`) iterable.

In practice though, that would be a weird thing to do.

> **One-line summary:** The shorthand `async *[Symbol.asyncIterator]()` builds an async iterable in just a few lines.

## [Real-life example: paginated data](#real-life-example-paginated-data)

This section shows async generators at work in real life, not just textbook examples.

Many online services deliver paginated data. For instance, we need a list of users: one request returns a fixed count (e.g. 100 users) — "one page", plus a URL to the next page.

This pattern is very common. It's not about users, but just about anything.

For instance, GitHub lets us retrieve commits in the same, paginated fashion:

- We make a request to `fetch` with the address `https://api.github.com/repos/<repo>/commits`.
- It responds with a JSON of 30 commits, plus a link to the next page in the `Link` header.
- We use that link for the next request to get more commits, and so on.

For our code, we'd like a simpler way to get commits.

Let's make a function `fetchCommits(repo)` that gets commits for us, making requests whenever needed. It handles all the pagination work; for us it's just a simple `for await..of` loop.

So the usage will be like this:

```
for await (let commit of fetchCommits("username/repository")) {
  // process commit
}
```

Here’s such function, implemented as async generator:

```
async function* fetchCommits(repo) {
  let url = `https://api.github.com/repos/${repo}/commits`;

  while (url) {
    const response = await fetch(url, { // (1)
      headers: {'User-Agent': 'Our script'}, // github needs any user-agent header
    });

    const body = await response.json(); // (2) response is JSON (array of commits)

    // (3) the URL of the next page is in the headers, extract it
    let nextPage = response.headers.get('Link').match(/<(.*?)>; rel="next"/);
    nextPage = nextPage?.[1];

    url = nextPage;

    for(let commit of body) { // (4) yield commits one by one, until the page ends
      yield commit;
    }
  }
}
```

More explanations about how it works:

1. We use the browser [fetch](/fetch) method to download the commits.

   - The initial URL is `https://api.github.com/repos/<repo>/commits`, and the next page will be in the `Link` header of the response.
   - `fetch` lets us supply authorization and other headers if needed — here GitHub requires `User-Agent`.
2. The commits are returned in JSON format.
3. We get the next page URL from the `Link` header of the response. It has a special format, so we use a regular expression (learned in [Regular expressions](/regular-expressions)).

   - The next page URL may look like `https://api.github.com/repositories/93253246/commits?page=2`. GitHub generates it itself.
4. Then we yield the received commits one by one. When they finish, the next `while(url)` iteration triggers, making one more request.

An example of use (shows commit authors in console):

```
(async () => {

  let count = 0;

  for await (const commit of fetchCommits('javascript-tutorial/en.javascript.info')) {

    console.log(commit.author.login);

    if (++count == 100) { // let's stop at 100 commits
      break;
    }
  }

})();

// Note: If you are running this in an external sandbox, you'll need to paste here the function fetchCommits described above
```

That's just what we wanted.

The internal mechanics of paginated requests is invisible from the outside. For us, it's just an async generator that returns commits.

> **One-line summary:** An async generator wraps all multi-page fetching into one simple `for await..of` loop.

## [Summary](#summary)

Regular iterators and generators work fine with data that arrives instantly.

When data comes with delays, use their async counterparts, and `for await..of` instead of `for..of`.

Syntax differences between async and regular iterators:

|  | Iterable | Async Iterable |
| --- | --- | --- |
| Method to provide iterator | `Symbol.iterator` | `Symbol.asyncIterator` |
| `next()` return value is | `{value:…, done: true/false}` | `Promise` that resolves to `{value:…, done: true/false}` |

> **How to read it:** Middle column is the regular version, right column is the async one. One row shows one difference.

Syntax differences between async and regular generators:

|  | Generators | Async generators |
| --- | --- | --- |
| Declaration | `function*` | `async function*` |
| `next()` return value is | `{value:…, done: true/false}` | `Promise` that resolves to `{value:…, done: true/false}` |

> **How to read it:** Compares declaration and `next()` return type between regular and async generators.

In web-development we often meet streams of data, flowing chunk by chunk. For instance, downloading or uploading a big file.

We can use async generators to process such data. Also noteworthy: some environments, like browsers, offer another API called Streams, with special interfaces to work with such streams — transforming data and passing it from one stream to another (e.g. download from one place and immediately send elsewhere).

> **One-line summary:** Slow-arriving data? Use async iterators/generators with `for await..of`.