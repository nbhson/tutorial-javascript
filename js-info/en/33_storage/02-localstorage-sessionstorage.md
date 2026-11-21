# LocalStorage, sessionStorage

> Source: [https://javascript.info/localstorage](https://javascript.info/localstorage)

<!-- fetched: 2026-09-14 -->

Think of your browser as having its own storage closet. That's exactly what web storage is: `localStorage` and `sessionStorage`.

These two "closets" hold data as key/value pairs — like a phone contact list, where the name is the key and the number is the value.

The interesting part: the data survives a page refresh (for `sessionStorage`) and even a full browser restart (for `localStorage`). We'll see that very soon.

We already have cookies. Why additional objects? Here are three good reasons:

- Unlike cookies, web storage objects are not sent to server with each request. So we can store much more. Most modern browsers allow at least 5 megabytes of data (or more), and you can configure that.
- Also unlike cookies, the server can't manipulate storage objects via HTTP headers. Everything's done in JavaScript — you are fully in charge.
- The storage is bound to the origin. An origin is simply the "home address" of a page: domain + protocol + port. So `https://shop.com` and `http://shop.com` are two different homes, each with its own storage, and they can't peek at each other's data.

Both storage objects share the same toolkit — two closets, same kind of handles:

- `setItem(key, value)` – pin a new note to the closet (store key/value pair).
- `getItem(key)` – read a note by its name.
- `removeItem(key)` – peel the note off and throw it away.
- `clear()` – wipe the whole closet.
- `key(index)` – ask what the note at position `index` is called.
- `length` – count how many notes the closet holds.

Looks familiar, right? It's like a `Map` collection (`setItem/getItem/removeItem`), but also allows access by index with `key(index)` — like ordering food by ticket number.

> **One-line summary:** Web storage is the browser's closet for key/value data — roomier and simpler than cookies because the server stays out of it.

## [localStorage demo](#localstorage-demo)

This section shows just how tough `localStorage` data is. Knowing this helps you understand why it suits long-lived settings.

The main features of `localStorage` are:

- Shared between all tabs and windows from the same origin — like a closet the whole family uses.
- The data does not expire. It remains after the browser restart and even OS reboot.

For instance, if you run this code…

```
localStorage.setItem('test', 1);
```

…And close/open the browser or just open the same page in a different window, then you can get it like this:

```
alert( localStorage.getItem('test') ); // 1
```

We only have to be on the same origin (domain/port/protocol), the url path can be different.

The `localStorage` is shared between all windows with the same origin, so if we set the data in one window, the change becomes visible in another one.

> **One-line summary:** `localStorage` is one shared closet for every same-origin tab, and its contents survive even a reboot.

## [Object-like access](#object-like-access)

This section covers a shortcut you may spot in old code. Learn it so you're never surprised — but prefer the proper methods.

We can also use a plain object way of getting/setting keys, like this:

```
// set key
localStorage.test = 2;

// get key
alert( localStorage.test ); // 2

// remove key
delete localStorage.test;
```

That's allowed for historical reasons, and mostly works, but generally not recommended, because:

1. If the key is user-generated, it can be anything, like `length` or `toString`, or another built-in method of `localStorage`. In that case `getItem/setItem` work fine, while object-like access fails:

   ```
   let key = 'length';
   localStorage[key] = 5; // Error, can't assign length
   ```
2. There's a `storage` event, it triggers when we modify the data. That event does not happen for object-like access. We'll see that later in this chapter.

> **One-line summary:** Treating `localStorage` like a plain object works, but stick to `getItem/setItem` to stay safe.

## [Looping over keys](#looping-over-keys)

This section answers: we know how to get/set/remove by key, but how do we grab *all* the keys at once? Handy when listing or bulk-clearing items.

Unfortunately, storage objects are not iterable.

One way is to loop over them as over an array:

```
for(let i=0; i<localStorage.length; i++) {
  let key = localStorage.key(i);
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

Another way is to use `for key in localStorage` loop, just as we do with regular objects.

It iterates over keys, but also outputs few built-in fields that we don't need:

```
// bad try
for(let key in localStorage) {
  alert(key); // shows getItem, setItem and other built-in stuff
}
```

…So we need either to filter fields from the prototype with `hasOwnProperty` check:

```
for(let key in localStorage) {
  if (!localStorage.hasOwnProperty(key)) {
    continue; // skip keys like "setItem", "getItem" etc
  }
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

…Or just get the "own" keys with `Object.keys` and then loop over them if needed:

```
let keys = Object.keys(localStorage);
for(let key of keys) {
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

The latter works, because `Object.keys` only returns the keys that belong to the object, ignoring the prototype — like counting only the clothes you bought, not the ones you borrowed.

> **One-line summary:** To list every key in a storage, `Object.keys(localStorage)` is the cleanest route.

## [Strings only](#strings-only)

This section covers a hidden trap: storage only accepts text. Knowing it saves you from the classic `[object Object]` surprise.

Both the key and the value must be strings.

If you pass anything else — a number, an object — JavaScript quietly turns it into a string, sometimes with a silly result:

```
localStorage.user = {name: "John"};
alert(localStorage.user); // [object Object]
```

To store an object without "mushing" it, call in `JSON` — the tool that packs data into a string, like vacuum-sealing food before freezing:

```
localStorage.user = JSON.stringify({name: "John"});

// sometime later
let user = JSON.parse( localStorage.user );
alert( user.name ); // John
```

Handy trick: you can stringify the whole storage object too, e.g. for debugging — like printing the entire closet inventory at once:

```
// added formatting options to JSON.stringify to make the object look nicer
alert( JSON.stringify(localStorage, null, 2) );
```

> **One-line summary:** Storage holds only strings, so wrap objects with `JSON.stringify` on the way in and `JSON.parse` on the way out.

## [sessionStorage](#sessionstorage)

This section introduces the "little sibling" `sessionStorage`. Knowing its limits saves you from wondering why your data "vanished" when you switched tabs.

`sessionStorage` is used much less often than `localStorage`.

Properties and methods are the same, but it’s much more limited:

- The `sessionStorage` exists only within the current browser tab.
  - Another tab with the same page will have a different storage.
  - But it is shared between iframes in the same tab (assuming they come from the same origin).
- The data survives page refresh, but not closing/opening the tab — like a sticky note you leave at your desk and toss when you leave.

Let’s see that in action.

Run this code…

```
sessionStorage.setItem('test', 1);
```

…Then refresh the page. Now you can still get the data:

```
alert( sessionStorage.getItem('test') ); // after refresh: 1
```

…But if you open the same page in another tab, and try again there, the code above returns `null`, meaning “nothing found”.

That’s exactly because `sessionStorage` is bound not only to the origin, but also to the browser tab. For that reason, `sessionStorage` is used sparingly.

> **One-line summary:** `sessionStorage` lives inside a single tab: a refresh keeps it, closing the tab kills it.

## [Storage event](#storage-event)

This section is the fun part: tabs can actually "talk" to each other through the `storage` event. You need it when several tabs must stay in sync in real time.

When the data gets updated in `localStorage` or `sessionStorage`, [storage](https://html.spec.whatwg.org/multipage/webstorage.html#the-storageevent-interface) event triggers, with properties:

- `key` – the key that was changed (`null` if `.clear()` is called).
- `oldValue` – the old value (`null` if the key is newly added).
- `newValue` – the new value (`null` if the key is removed).
- `url` – the url of the document where the update happened.
- `storageArea` – either `localStorage` or `sessionStorage` object where the update happened.

The important thing is: the event triggers on all `window` objects where the storage is accessible, except the one that caused it.

Let’s elaborate.

Imagine, you have two windows with the same site in each. So `localStorage` is shared between them.

You might want to open this page in two browser windows to test the code below.

If both windows are listening for `window.onstorage`, then each one will react on updates that happened in the other one — like two roommates who hear each other's door knock.

```
// triggers on updates made to the same storage from other documents
window.onstorage = event => { // can also use window.addEventListener('storage', event => {
  if (event.key != 'now') return;
  alert(event.key + ':' + event.newValue + " at " + event.url);
};

localStorage.setItem('now', Date.now());
```

Please note that the event also contains: `event.url` – the url of the document where the data was updated.

Also, `event.storageArea` contains the storage object – the event is the same for both `sessionStorage` and `localStorage`, so `event.storageArea` references the one that was modified. We may even want to set something back in it, to “respond” to a change.

**That allows different windows from the same origin to exchange messages.**

Modern browsers also support [Broadcast channel API](https://developer.mozilla.org/en-US/docs/Web/api/Broadcast_Channel_API), the special API for same-origin inter-window communication, it’s more full featured, but less supported. There are libraries that polyfill that API, based on `localStorage`, that make it available everywhere.

> **One-line summary:** The `storage` event fires in every tab *except the one that made the change* — that's your inter-tab messaging channel.

## [Summary](#summary)

This section wraps up everything about web storage for a quick later lookup.

Web storage objects `localStorage` and `sessionStorage` allow to store key/value pairs in the browser.

- Both `key` and `value` must be strings.
- The limit is 5mb+, depends on the browser.
- They do not expire.
- The data is bound to the origin (domain/port/protocol).

| `localStorage` | `sessionStorage` |
| --- | --- |
| Shared between all tabs and windows with the same origin | Visible within a browser tab, including iframes from the same origin |
| Survives browser restart | Survives page refresh (but not tab close) |

> **How to read it:** Each row is one feature. The left column says how `localStorage` behaves, the right column says how `sessionStorage` behaves for the same feature.

API:

- `setItem(key, value)` – store key/value pair.
- `getItem(key)` – get the value by key.
- `removeItem(key)` – remove the key with its value.
- `clear()` – delete everything.
- `key(index)` – get the key number `index`.
- `length` – the number of stored items.
- Use `Object.keys` to get all keys.
- We access keys as object properties, in that case `storage` event isn’t triggered.

Storage event:

- Triggers on `setItem`, `removeItem`, `clear` calls.
- Contains all the data about the operation (`key/oldValue/newValue`), the document `url` and the storage object `storageArea`.
- Triggers on all `window` objects that have access to the storage except the one that generated it (within a tab for `sessionStorage`, globally for `localStorage`).

> **One-line summary:** Web storage = string key/value pairs in the browser: `localStorage` is permanent and shared across tabs, `sessionStorage` lives in one tab only.

---

---

## Tasks

## [Tasks](#tasks)

Time to practice — doing it by hand makes it stick far better than reading.

> **One-line summary:** Practice section — apply `localStorage` to a real mini-project.

### [Autosave a form field](#autosave-a-form-field)

Create a `textarea` field that “autosaves” its value on every change.

So, if the user accidentally closes the page, and opens it again, he’ll find his unfinished input at place — like a draft you left in the drawer.

Like this:

[Open a sandbox for the task.](https://plnkr.co/edit/Qib2uOppF9MWGXW5?p=preview)

solution

[Open the solution in a sandbox.](https://plnkr.co/edit/tJq9Clang0uVVLTH?p=preview)

> **One-line summary:** This task practices using `localStorage` to autosave form data on every change.