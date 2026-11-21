# WeakMap and WeakSet

> Source: [https://javascript.info/weakmap-weakset](https://javascript.info/weakmap-weakset)

<!-- fetched: 2026-09-14 -->

First, a quick refresher from the chapter [Garbage collection](/garbage-collection): the JavaScript engine keeps a value in memory only while it is “reachable” — that is, someone can still reach and use it. Think of a parked bike: as long as someone remembers where it is locked, it stays there; once nobody remembers, it gets cleared away.

For instance:

```
let john = { name: "John" };

// the object can be accessed, john is the reference to it

// overwrite the reference
john = null;

// the object will be removed from memory
```

Usually, properties of an object, elements of an array, or items of another data structure are considered reachable. In plain words: as long as the parent structure is alive, everything inside it stays in memory. It’s like a backpack — whatever you put inside stays with you while you carry the bag.

For instance, if we put an object into an array, then while the array is alive, the object stays alive too — even with no other references to it.

Like this:

```
let john = { name: "John" };

let array = [ john ];

john = null; // overwrite the reference

// the object previously referenced by john is stored inside the array
// therefore it won't be garbage-collected
// we can get it as array[0]
```

Similarly, if we use an object as the key in a regular `Map`, that object stays alive as long as the `Map` does. It keeps occupying memory and may never be garbage collected.

For instance:

```
let john = { name: "John" };

let map = new Map();
map.set(john, "...");

john = null; // overwrite the reference

// john is stored inside the map,
// we can get it by using map.keys()
```

[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) is fundamentally different here: it doesn’t hold objects tightly. It doesn’t prevent garbage-collection of key objects.

Let’s see what that means in practice.

## [WeakMap](#weakmap)

This section explains the key difference between `WeakMap` and `Map` — once you get it, you’ll know when WeakMap is the right tool.

The first difference between [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) and [`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) is that keys must be objects, not primitive values:

```
let weakMap = new WeakMap();

let obj = {};

weakMap.set(obj, "ok"); // works fine (object key)

// can't use a string as the key
weakMap.set("test", "Whoops"); // Error, because "test" is not an object
```

Now, if we use an object as the key and there are no other references to that object, it gets removed from memory (and from the map) automatically.

```
let john = { name: "John" };

let weakMap = new WeakMap();
weakMap.set(john, "...");

john = null; // overwrite the reference

// john is removed from memory!
```

Compare this with the regular `Map` example above. If `john` exists only as a key of `WeakMap`, it is deleted from the map (and memory) automatically.

`WeakMap` does not support iteration, nor the methods `keys()`, `values()`, `entries()`. So there’s no way to get all keys or values from it.

Here is the full list of methods `WeakMap` has:

- [`weakMap.set(key, value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/set)
- [`weakMap.get(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/get)
- [`weakMap.delete(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/delete)
- [`weakMap.has(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/has)

Why such a limitation? For technical reasons. When an object has lost all other references (like `john` above), it is supposed to be garbage-collected automatically. But *when the cleanup happens* is not exactly specified.

The JavaScript engine decides that. It may clean up memory immediately, or wait and clean later, batching several deletions. Technically, the current element count of a `WeakMap` is not known. The engine may have cleaned it, or not, or only partially. For that reason, methods that access all keys/values are not supported.

So where do we actually need such a data structure?

> **One-line summary:** A `WeakMap` only accepts objects as keys, can’t be counted or listed, and automatically drops a key–value pair once nobody uses the key anymore.

## [Use case: additional data](#use-case-additional-data)

This section shows the most common use of `WeakMap`: attaching extra data to an object without keeping that object alive.

The main area of application for `WeakMap` is an *additional data storage*.

Imagine we’re working with an object that “belongs” to another code — maybe a third-party library. We want to store some data attached to it, but only while the object is alive. `WeakMap` is exactly what’s needed.

We put the data into a `WeakMap` with the object as the key. When the object gets garbage collected, the data disappears automatically. Like a sticky note on a rental car: return the car, and the note goes with it.

```
weakMap.set(john, "secret documents");
// if john dies, secret documents will be destroyed automatically
```

Let’s look at an example.

Say we have code that keeps a visit count for users. The information lives in a map: a user object is the key, the visit count is the value. When a user leaves (their object gets garbage collected), we don’t want to keep their visit count anymore.

Here’s a counting function with `Map`:

```
// 📁 visitsCount.js
let visitsCountMap = new Map(); // map: user => visits count

// increase the visits count
function countUser(user) {
  let count = visitsCountMap.get(user) || 0;
  visitsCountMap.set(user, count + 1);
}
```

And here’s another part of the code, maybe another file using it:

```
// 📁 main.js
let john = { name: "John" };

countUser(john); // count his visits

// later john leaves us
john = null;
```

Now the `john` object should be garbage collected, but it remains in memory — it’s a key in `visitsCountMap`.

We must clean `visitsCountMap` whenever we remove users. Otherwise it grows in memory indefinitely. That cleaning can be a tedious chore in complex architectures.

We can skip it entirely by switching to `WeakMap`:

```
// 📁 visitsCount.js
let visitsCountMap = new WeakMap(); // weakmap: user => visits count

// increase the visits count
function countUser(user) {
  let count = visitsCountMap.get(user) || 0;
  visitsCountMap.set(user, count + 1);
}
```

Now we don’t have to clean `visitsCountMap`. Once the `john` object becomes unreachable — except as a `WeakMap` key — it gets removed from memory, along with the information stored under that key.

> **One-line summary:** `WeakMap` lets you attach side data to objects owned by someone else, and the data vanishes with the object.

## [Use case: caching](#use-case-caching)

This section shows how to use `WeakMap` as a cache, so cached results never keep dead objects alive.

Another common example is caching. We can store (“cache”) results from a function so that future calls on the same object can reuse them.

To achieve that, we could use `Map` (not the optimal scenario):

```
// 📁 cache.js
let cache = new Map();

// calculate and remember the result
function process(obj) {
  if (!cache.has(obj)) {
    let result = /* calculations of the result for */ obj;

    cache.set(obj, result);
    return result;
  }

  return cache.get(obj);
}

// Now we use process() in another file:

// 📁 main.js
let obj = {/* let's say we have an object */};

let result1 = process(obj); // calculated

// ...later, from another place of the code...
let result2 = process(obj); // remembered result taken from cache

// ...later, when the object is not needed any more:
obj = null;

alert(cache.size); // 1 (Ouch! The object is still in cache, taking memory!)
```

For multiple calls of `process(obj)` with the same object, the result is calculated only the first time, then taken from `cache`. The downside: we must clean `cache` when the object is no longer needed.

If we replace `Map` with `WeakMap`, this problem disappears. The cached result is removed from memory automatically once the object gets garbage collected.

```
// 📁 cache.js
let cache = new WeakMap();

// calculate and remember the result
function process(obj) {
  if (!cache.has(obj)) {
    let result = /* calculate the result for */ obj;

    cache.set(obj, result);
    return result;
  }

  return cache.get(obj);
}

// 📁 main.js
let obj = {/* some object */};

let result1 = process(obj);
let result2 = process(obj);

// ...later, when the object is not needed any more:
obj = null;

// Can't get cache.size, as it's a WeakMap,
// but it's 0 or soon be 0
// When obj gets garbage collected, cached data will be removed as well
```

> **One-line summary:** Use `WeakMap` as a cache and results clean themselves up along with their objects — no manual cache clearing.

## [WeakSet](#weakset)

This section introduces `WeakMap`’s sibling: `WeakSet`, which marks objects instead of storing data about them.

[`WeakSet`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet) behaves similarly:

- It is analogous to `Set`, but we may only add objects to `WeakSet` (not primitives).
- An object exists in the set while it is reachable from somewhere else.
- Like `Set`, it supports [`add`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/add), [`has`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/has) and [`delete`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/delete), but not `size`, `keys()` and no iterations.

Being “weak”, it also serves as additional storage. But not for arbitrary data — rather for “yes/no” facts. A membership in `WeakSet` may mean something about the object, like a stamp on a hand at a concert: it just says “this person is on the list”.

For instance, we can add users to `WeakSet` to keep track of those who visited our site:

```
let visitedSet = new WeakSet();

let john = { name: "John" };
let pete = { name: "Pete" };
let mary = { name: "Mary" };

visitedSet.add(john); // John visited us
visitedSet.add(pete); // Then Pete
visitedSet.add(john); // John again

// visitedSet has 2 users now

// check if John visited?
alert(visitedSet.has(john)); // true

// check if Mary visited?
alert(visitedSet.has(mary)); // false

john = null;

// visitedSet will be cleaned automatically
```

The most notable limitation of `WeakMap` and `WeakSet` is the absence of iterations, and the inability to get all current content. That may seem inconvenient, but it doesn’t stop `WeakMap/WeakSet` from doing their main job — being an “additional” storage for objects stored/managed somewhere else.

> **One-line summary:** `WeakSet` is like `Set` but objects-only: it marks “yes/no” facts and drops the mark when the object is gone.

## [Summary](#summary)

This section wraps up the whole article in a few lines you can actually remember.

[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) is a `Map`-like collection that allows only objects as keys and removes them, with their associated values, once they become inaccessible by other means.

[`WeakSet`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet) is a `Set`-like collection that stores only objects and removes them once they become inaccessible by other means.

Their main advantage is that they hold weak references to objects, so the garbage collector can remove them easily.

The price to pay: no support for `clear`, `size`, `keys`, `values`…

`WeakMap` and `WeakSet` are used as “secondary” data structures on top of the “primary” object storage. Once the object is removed from primary storage, if it survives only as a `WeakMap` key or inside a `WeakSet`, it gets cleaned up automatically.

> **One-line summary:** WeakMap/WeakSet are side storage for objects: object alive, data stays; object gone, data goes with it.

---

---

## Tasks

## [Tasks](#tasks)

### [Store "unread" flags](#store-unread-flags)

importance: 5

There’s an array of messages:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];
```

Your code can access the array, but the messages are managed by someone else’s code. That code regularly adds new messages and removes old ones, and you never know the exact moments when it happens.

The question: which data structure could store “has this message been read?” It must answer “was it read?” for any given message object.

P.S. When a message is removed from `messages`, it should disappear from your structure as well.

P.P.S. Don’t modify message objects or add our properties to them. They are managed by someone else’s code, and touching them may lead to bad consequences.

solution

The idea: use `WeakSet` to mark read messages — like a stamp on the hand that washes off by itself.

Let’s store read messages in `WeakSet`:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

let readMessages = new WeakSet();

// two messages have been read
readMessages.add(messages[0]);
readMessages.add(messages[1]);
// readMessages has 2 elements

// ...let's read the first message again!
readMessages.add(messages[0]);
// readMessages still has 2 unique elements

// answer: was the message[0] read?
alert("Read message 0: " + readMessages.has(messages[0])); // true

messages.shift();
// now readMessages has 1 element (technically memory may be cleaned later)
```

The `WeakSet` allows to store a set of messages and easily check whether a message is in it.

It cleans up itself automatically. The tradeoff: we can’t iterate over it, and can’t get “all read messages” directly. But we can iterate over all messages and filter those that are in the set.

Another solution could be to add a property like `message.isRead=true` after a message is read. Message objects are managed by another code, so that’s generally discouraged. We could use a symbolic property to avoid conflicts.

Like this:

```
// the symbolic property is only known to our code
let isRead = Symbol("isRead");
messages[0][isRead] = true;
```

Now third-party code probably won’t see our extra property.

Symbols lower the probability of problems, but using `WeakSet` is still better architecturally.

> **One-line summary:** Mark read messages in a `WeakSet`: no touching of other people’s objects, and marks disappear on their own.

### [Store read dates](#store-read-dates)

importance: 5

This task levels up the previous one: not just “read or not”, but “read when?”.

There’s an array of messages as in the [previous task](/task/recipients-read). The situation is similar.

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];
```

The question now: which data structure would you suggest to store “when the message was read?”.

In the previous task we only stored a “yes/no” fact. Now we need to store a date, and it should stay in memory only until the message is garbage collected.

P.S. Dates can be stored as objects of the built-in `Date` class, which we’ll cover later.

solution

To store a date, we can use `WeakMap`:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

let readMap = new WeakMap();

readMap.set(messages[0], new Date(2017, 1, 1));
// Date object we'll study later
```

> **One-line summary:** Use a `WeakMap` with the object as key and a `Date` as value to remember read times, cleaned up together with the message.