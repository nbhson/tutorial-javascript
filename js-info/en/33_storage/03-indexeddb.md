# IndexedDB

> Source: [https://javascript.info/indexeddb](https://javascript.info/indexeddb)

<!-- fetched: 2026-09-14 -->

IndexedDB is a database built right into your browser. Think of `localStorage` as a small shoebox for a few papers; IndexedDB is a real filing cabinet with drawers, indexes, and a lock.

What can it do?

- Stores almost any kind of values by keys, multiple key types.
- Supports transactions for reliability. A *transaction* works like a bank transfer: either every step completes, or nothing happens at all.
- Supports key range queries, indexes.
- Can store much bigger volumes of data than `localStorage`.

That power is usually excessive for traditional client-server apps. IndexedDB is intended for offline apps, to be combined with ServiceWorkers and other technologies.

One caveat: the native interface, described in the specification <https://www.w3.org/TR/IndexedDB>, is event-based. So instead of a simple `await`, you attach `onsuccess`/`onerror` handlers, like wiring up a doorbell for every package you expect.

We can also use `async/await` with the help of a promise-based wrapper, like <https://github.com/jakearchibald/idb>. That’s pretty convenient, but the wrapper is not perfect, it can’t replace events for all cases. So we’ll start with events, and then, after we gain an understanding of IndexedDB, we’ll use the wrapper.

Where’s the data?

Technically, the data is usually stored in the visitor’s home directory, along with browser settings, extensions, etc. In other words: it lives on the visitor's computer, inside their browser profile — not on your server.

Different browsers and OS-level users have each their own independant storage. Chrome, Firefox, and different user accounts on the same machine each see a separate pile of data.

## [Open database](#open-database)

This section shows how to connect to a database. Nothing can be stored until one is open, so this is step one for everything that follows.

To start working with IndexedDB, we first need to `open` (connect to) a database.

The syntax:

```
let openRequest = indexedDB.open(name, version);
```

- `name` – a string, the database name. Think of it as a folder label in a filing cabinet.
- `version` – a positive integer version, by default `1` (explained below).

We can have many databases with different names, but all of them exist within the current origin (domain/protocol/port). Different websites can’t access each other’s databases. Your bank's site can't peek into your shopping site's data.

The call returns `openRequest` object, we should listen to events on it. Think of `open` as mailing a request and waiting for a reply, not getting an instant answer:

- `success`: database is ready, there’s the “database object” in `openRequest.result`, we should use it for further calls.
- `error`: opening failed.
- `upgradeneeded`: database is ready, but its version is outdated (see below).

**IndexedDB has a built-in mechanism of “schema versioning”, absent in server-side databases.**

Here's why that matters. Unlike server-side databases, IndexedDB is client-side, the data is stored in the browser, so we, developers, don’t have full-time access to it. So, when we have published a new version of our app, and the user visits our webpage, we may need to update the database. The version number lets us ask: "is the visitor's copy up to date?"

If the local database version is less than specified in `open`, then a special event `upgradeneeded` is triggered, and we can compare versions and upgrade data structures as needed.

The `upgradeneeded` event also triggers when the database doesn’t yet exist (technically, its version is `0`), so we can perform the initialization.

Let’s say we published the first version of our app. That's like handing out edition 1 of a paper form to visitors.

Then we can open the database with version `1` and perform the initialization in an `upgradeneeded` handler like this:

```
let openRequest = indexedDB.open("store", 1);

openRequest.onupgradeneeded = function() {
  // triggers if the client had no database
  // ...perform initialization...
};

openRequest.onerror = function() {
  console.error("Error", openRequest.error);
};

openRequest.onsuccess = function() {
  let db = openRequest.result;
  // continue working with database using db object
};
```

Time passes, and we publish version 2. Some visitors still hold the old edition 1 form, so we need a way to convert their copy.

We can open it with version `2` and perform the upgrade like this:

```
let openRequest = indexedDB.open("store", 2);

openRequest.onupgradeneeded = function(event) {
  // the existing database version is less than 2 (or it doesn't exist)
  let db = openRequest.result;
  switch(event.oldVersion) { // existing db version
    case 0:
      // version 0 means that the client had no database
      // perform initialization
    case 1:
      // client had version 1
      // update
  }
};
```

Please note: as our current version is `2`, the `onupgradeneeded` handler has a code branch for version `0`, suitable for users that are accessing for the first time and have no database, and also for version `1`, for upgrades. One handler, two kinds of visitors.

And then, only if `onupgradeneeded` handler finishes without errors, `openRequest.onsuccess` triggers, and the database is considered successfully opened. If the upgrade throws, the whole open fails.

To delete a database:

```
let deleteRequest = indexedDB.deleteDatabase(name)
// deleteRequest.onsuccess/onerror tracks the result
```

We can’t open a database using an older open call version

One more trap to know about. If the current user database has a higher version than in the `open` call, e.g. the existing DB version is `3`, and we try to `open(...2)`, then that’s an error, `openRequest.onerror` triggers. You can't ask a filing cabinet to "downgrade" itself.

That’s rare, but such a thing may happen when a visitor loads outdated JavaScript code, e.g. from a proxy cache. So the code is old, but his database is new.

To protect from errors, we should check `db.version` and suggest a page reload. Use proper HTTP caching headers to avoid loading the old code, so that you’ll never have such problems.

> **One-line summary:** Opening a database is event-based; the `upgradeneeded` event is the only place where the database version — and therefore its structure — can be changed.

### [Parallel update problem](#parallel-update-problem)

This subsection covers what happens when two tabs hold different versions of the same database. It matters because real visitors open your site in multiple tabs all the time.

As we’re talking about versioning, let’s tackle a small related problem.

Let’s say:

1. A visitor opened our site in a browser tab, with database version `1`.
2. Then we rolled out an update, so our code is newer.
3. And then the same visitor opens our site in another tab.

So there’s a tab with an open connection to DB version `1`, while the second one attempts to update it to version `2` in its `upgradeneeded` handler.

The problem is that a database is shared between two tabs, as it’s the same site, same origin. And it can’t be both version `1` and `2`. Like a shared kitchen: two chefs can't renovate it while one is still cooking. To perform the update to version `2`, all connections to version 1 must be closed, including the one in the first tab.

In order to organize that, the `versionchange` event triggers on the “outdated” database object. We should listen for it and close the old database connection (and probably suggest a page reload, to load the updated code).

If we don’t listen for the `versionchange` event and don’t close the old connection, then the second, new connection won’t be made. The `openRequest` object will emit the `blocked` event instead of `success`. So the second tab won't get in — like a door held open by someone who won't move.

Here’s the code to correctly handle the parallel upgrade. It installs the `onversionchange` handler, that triggers if the current database connection becomes outdated (db version is updated elsewhere) and closes the connection.

```
let openRequest = indexedDB.open("store", 2);

openRequest.onupgradeneeded = ...;
openRequest.onerror = ...;

openRequest.onsuccess = function() {
  let db = openRequest.result;

  db.onversionchange = function() {
    db.close();
    alert("Database is outdated, please reload the page.")
  };

  // ...the db is ready, use it...
};

openRequest.onblocked = function() {
  // this event shouldn't trigger if we handle onversionchange correctly

  // it means that there's another open connection to the same database
  // and it wasn't closed after db.onversionchange triggered for it
};
```

…In other words, here we do two things:

1. The `db.onversionchange` listener informs us about a parallel update attempt, if the current database version becomes outdated.
2. The `openRequest.onblocked` listener informs us about the opposite situation: there’s a connection to an outdated version elsewhere, and it doesn't close, so the newer connection can’t be made. It's the other side of the same coin.

We can handle things more gracefully in `db.onversionchange`, prompt the visitor to save the data before the connection is closed and so on.

Or, an alternative approach would be to not close the database in `db.onversionchange`, but instead use the `onblocked` handler (in the new tab) to alert the visitor, tell him that the newer version can’t be loaded until they close other tabs.

These update collisions happen rarely, but we should at least have some handling for them, at least an `onblocked` handler, to prevent our script from dying silently.

> **One-line summary:** When one tab upgrades the database, `onversionchange` lets old tabs close their connections, and `onblocked` warns us when a stale tab refuses to let go.

## [Object store](#object-store)

This section explains object stores — the "drawers" of the IndexedDB cabinet. Every piece of data lives in one, so we must understand them before writing anything.

To store something in IndexedDB, we need an *object store*.

An object store is a core concept of IndexedDB. Counterparts in other databases are called “tables” or “collections”. In everyday terms: it's a drawer that holds similar items. It’s where the data is stored. A database may have multiple stores: one for users, another one for goods, etc.

Despite being named an “object store”, primitives can be stored too. Strings and numbers fit just as well as full objects.

**We can store almost any value, including complex objects.**

IndexedDB uses the [standard serialization algorithm](https://www.w3.org/TR/html53/infrastructure.html#section-structuredserializeforstorage) to clone-and-store an object. It’s like `JSON.stringify`, but more powerful, capable of storing much more datatypes. Where `JSON.stringify` flattens everything into text, this algorithm takes a photocopy of the object, types and all.

An example of an object that can’t be stored: an object with circular references. Such objects are not serializable. `JSON.stringify` also fails for such objects.

**There must be a unique `key` for every value in the store.**

A key must be one of these types – number, date, string, binary, or array. It's like an ID card number: exactly one per person. It’s a unique identifier, so we can search/remove/update values by the key.

![](/article/indexeddb/indexeddb-structure.svg)

As we’ll see very soon, we can provide a key when we add a value to the store, similar to `localStorage`. But when we store objects, IndexedDB allows setting up an object property as the key, which is much more convenient. Or we can auto-generate keys, and the database numbers items itself, like a ticket machine.

But we need to create an object store first.

The syntax to create an object store:

```
db.createObjectStore(name[, keyOptions]);
```

Please note, the operation is synchronous, no `await` needed. It happens immediately, like writing a label on an empty drawer.

- `name` is the store name, e.g. `"books"` for books,
- `keyOptions` is an optional object with one of two properties:
  - `keyPath` – a path to an object property that IndexedDB will use as the key, e.g. `id`. It tells the database: "the ID card is in this pocket of each object".
  - `autoIncrement` – if `true`, then the key for a newly stored object is generated automatically, as an ever-incrementing number.

If we don’t supply `keyOptions`, then we’ll need to provide a key explicitly later, when storing an object.

For instance, this object store uses `id` property as the key:

```
db.createObjectStore('books', {keyPath: 'id'});
```

**An object store can only be created/modified while updating the DB version, in `upgradeneeded` handler.**

That's a rule to memorize. That’s a technical limitation. Outside of the handler we’ll be able to add/remove/update the data, but object stores can only be created/removed/altered during a version update. Think of it as renovations: you can rearrange furniture (data) anytime, but tearing down walls (structure) only during scheduled renovation.

To perform a database version upgrade, there are two main approaches:

1. We can implement per-version upgrade functions: from 1 to 2, from 2 to 3, from 3 to 4 etc. Then, in `upgradeneeded` we can compare versions (e.g. old 2, now 4) and run per-version upgrades step by step, for every intermediate version (2 to 3, then 3 to 4). Like climbing stairs one step at a time.
2. Or we can just examine the database: get a list of existing object stores as `db.objectStoreNames`. That object is a [DOMStringList](https://html.spec.whatwg.org/multipage/common-dom-interfaces.html#domstringlist) that provides `contains(name)` method to check for existance. And then we can do updates depending on what exists and what doesn’t. Simply: "is the drawer there? No? Build it."

For small databases the second variant may be simpler.

Here’s the demo of the second approach:

```
let openRequest = indexedDB.open("db", 2);

// create/upgrade the database without version checks
openRequest.onupgradeneeded = function() {
  let db = openRequest.result;
  if (!db.objectStoreNames.contains('books')) { // if there's no "books" store
    db.createObjectStore('books', {keyPath: 'id'}); // create it
  }
};
```

To delete an object store:

```
db.deleteObjectStore('books')
```

> **One-line summary:** An object store is the "table" of IndexedDB; it can only be created or removed inside the `upgradeneeded` handler during a version update.

## [Transactions](#transactions)

This section explains transactions — the safety net for data operations. In IndexedDB you cannot skip them, so it pays to understand them well.

The term “transaction” is generic, used in many kinds of databases.

A transaction is a group of operations, that should either all succeed or all fail. Like a shopping cart checkout: you pay and receive the goods, or nothing happens.

For instance, when a person buys something, we need to:

1. Subtract the money from their account.
2. Add the item to their inventory.

It would be pretty bad if we complete the 1st operation, and then something goes wrong, e.g. lights out, and we fail to do the 2nd. The money is gone, but no item arrived. Both should either succeed (purchase complete, good!) or both fail (at least the person kept their money, so they can retry).

Transactions can guarantee that.

**All data operations must be made within a transaction in IndexedDB.** No transaction, no access — that's the law here.

To start a transaction:

```
db.transaction(store[, type]);
```

- `store` is a store name that the transaction is going to access, e.g. `"books"`. Can be an array of store names if we’re going to access multiple stores.
- `type` – a transaction type, one of:
  - `readonly` – can only read, the default.
  - `readwrite` – can only read and write the data, but not create/remove/alter object stores.

There’s also `versionchange` transaction type: such transactions can do everything, but we can’t create them manually. IndexedDB automatically creates a `versionchange` transaction when opening the database, for `upgradeneeded` handler. That’s why it’s a single place where we can update the database structure, create/remove object stores.

Why are there different types of transactions?

Performance is the reason why transactions need to be labeled either `readonly` and `readwrite`.

Many `readonly` transactions are able to access the same store concurrently, but `readwrite` transactions can’t. A `readwrite` transaction “locks” the store for writing. It's like a library reading room: many people can read the same book at once, but only one person may borrow it for editing. The next transaction must wait before the previous one finishes before accessing the same store.

After the transaction is created, we can add an item to the store, like this:

```
let transaction = db.transaction("books", "readwrite"); // (1)

// get an object store to operate on it
let books = transaction.objectStore("books"); // (2)

let book = {
  id: 'js',
  price: 10,
  created: new Date()
};

let request = books.add(book); // (3)

request.onsuccess = function() { // (4)
  console.log("Book added to the store", request.result);
};

request.onerror = function() {
  console.log("Error", request.error);
};
```

There were basically four steps:

1. Create a transaction, mentioning all the stores it’s going to access, at `(1)`.
2. Get the store object using `transaction.objectStore(name)`, at `(2)`.
3. Perform the request to the object store `books.add(book)`, at `(3)`.
4. …Handle request success/error `(4)`, then we can make other requests if needed, etc. Note the pattern: send a request, wait for its event. This repeats everywhere in IndexedDB.

Object stores support two methods to store a value:

- **put(value, [key])**
  Add the `value` to the store. The `key` is supplied only if the object store did not have `keyPath` or `autoIncrement` option. If there’s already a value with the same key, it will be replaced. Like overwriting a file with the same name.
- **add(value, [key])**
  Same as `put`, but if there’s already a value with the same key, then the request fails, and an error with the name `"ConstraintError"` is generated. The cautious option: refuse to overwrite.

Similar to opening a database, we can send a request: `books.add(book)`, and then wait for `success/error` events.

- The `request.result` for `add` is the key of the new object.
- The error is in `request.error` (if any).

> **One-line summary:** Every data operation runs inside a transaction — `readonly` ones can run together, `readwrite` ones lock the store, and results arrive via `success/error` events.

## [Transactions’ autocommit](#transactions-autocommit)

This section answers a puzzle: when exactly does a transaction end? The answer — automatically — surprises many people and causes real bugs, so read this carefully.

In the example above we started the transaction and made `add` request. But as we stated previously, a transaction may have multiple associated requests, that must either all succeed or all fail. How do we mark the transaction as finished, with no more requests to come?

The short answer is: we don’t.

In the next version 3.0 of the specification, there will probably be a manual way to finish the transaction, but right now in 2.0 there isn’t.

**When all transaction requests are finished, and the [microtasks queue](/microtask-queue) is empty, it is committed automatically.** Like a waiter who collects the order and walks to the kitchen the moment nobody at the table wants to add anything else.

Usually, we can assume that a transaction commits when all its requests are complete, and the current code finishes.

So, in the example above no special call is needed to finish the transaction.

Transactions auto-commit principle has an important side effect. We can’t insert an async operation like `fetch`, `setTimeout` in the middle of a transaction. IndexedDB will not keep the transaction waiting till these are done. The waiter has already left for the kitchen; you can't add items to a closed order.

In the code below, `request2` in the line `(*)` fails, because the transaction is already committed, and can’t make any request in it:

```
let request1 = books.add(book);

request1.onsuccess = function() {
  fetch('/').then(response => {
    let request2 = books.add(anotherBook); // (*)
    request2.onerror = function() {
      console.log(request2.error.name); // TransactionInactiveError
    };
  });
};
```

That’s because `fetch` is an asynchronous operation, a macrotask. Transactions are closed before the browser starts doing macrotasks.

Authors of IndexedDB spec believe that transactions should be short-lived. Mostly for performance reasons.

Notably, `readwrite` transactions “lock” the stores for writing. So if one part of the application initiated `readwrite` on `books` object store, then another part that wants to do the same has to wait: the new transaction “hangs” till the first one is done. That can lead to strange delays if transactions take a long time. Picture a queue at a single cashier: everyone waits for the person in front.

So, what to do?

In the example above we could make a new `db.transaction` right before the new request `(*)`.

But it will be even better, if we’d like to keep the operations together, in one transaction, to split apart IndexedDB transactions and “other” async stuff.

First, make `fetch`, prepare the data if needed, afterwards create a transaction and perform all the database requests, it’ll work then. Rule of thumb: gather everything first, then write to the database in one go.

To detect the moment of successful completion, we can listen to `transaction.oncomplete` event:

```
let transaction = db.transaction("books", "readwrite");

// ...perform operations...

transaction.oncomplete = function() {
  console.log("Transaction is complete");
};
```

Only `complete` guarantees that the transaction is saved as a whole. Individual requests may succeed, but the final write operation may go wrong (e.g. I/O error or something). Only the finish line counts, not the individual laps.

To manually abort the transaction, call:

```
transaction.abort();
```

That cancels all modification made by the requests in it and triggers `transaction.onabort` event. Like shredding a draft form: nothing you wrote on it counts anymore.

> **One-line summary:** Transactions commit automatically once your code and microtasks finish — never put `fetch` or `setTimeout` in the middle, and use `oncomplete` to confirm everything was saved.

## [Error handling](#error-handling)

This section is about what to do when requests fail. Writes can fail for many reasons, so handling errors is not optional here.

Write requests may fail.

That’s to be expected, not only because of possible errors at our side, but also for reasons not related to the transaction itself. For instance, the storage quota may be exceeded. Think of a full hard drive: the code is fine, but there's simply no room. So we must be ready to handle such case.

**A failed request automatically aborts the transaction, canceling all its changes.** By default, one bad request rolls back the whole batch — nothing gets saved.

In some situations, we may want to handle the failure (e.g. try another request), without canceling existing changes, and continue the transaction. That’s possible. The `request.onerror` handler is able to prevent the transaction abort by calling `event.preventDefault()`. In plain words: "I've got this one, let the rest continue."

In the example below a new book is added with the same key (`id`) as the existing one. The `store.add` method generates a `"ConstraintError"` in that case. We handle it without canceling the transaction:

```
let transaction = db.transaction("books", "readwrite");

let book = { id: 'js', price: 10 };

let request = transaction.objectStore("books").add(book);

request.onerror = function(event) {
  // ConstraintError occurs when an object with the same id already exists
  if (request.error.name == "ConstraintError") {
    console.log("Book with such id already exists"); // handle the error
    event.preventDefault(); // don't abort the transaction
    // use another key for the book?
  } else {
    // unexpected error, can't handle it
    // the transaction will abort
  }
};

transaction.onabort = function() {
  console.log("Error", transaction.error);
};
```

### [Event delegation](#event-delegation)

This subsection shows a trick to avoid attaching `onerror/onsuccess` to every single request — errors can be caught higher up, like complaints reaching a manager instead of each clerk.

Do we need onerror/onsuccess for every request? Not every time. We can use event delegation instead.

**IndexedDB events bubble: `request` → `transaction` → `database`.**

All events are DOM events, with capturing and bubbling, but usually only bubbling stage is used. Bubbling means the message travels upward, like a complaint going from clerk to supervisor to manager.

So we can catch all errors using `db.onerror` handler, for reporting or other purposes:

```
db.onerror = function(event) {
  let request = event.target; // the request that caused the error

  console.log("Error", request.error);
};
```

…But what if an error is fully handled? We don’t want to report it in that case.

We can stop the bubbling and hence `db.onerror` by using `event.stopPropagation()` in `request.onerror`. In effect: "problem solved here, no need to bother the manager."

```
request.onerror = function(event) {
  if (request.error.name == "ConstraintError") {
    console.log("Book with such id already exists"); // handle the error
    event.preventDefault(); // don't abort the transaction
    event.stopPropagation(); // don't bubble error up, "chew" it
  } else {
    // do nothing
    // transaction will be aborted
    // we can take care of error in transaction.onabort
  }
};
```

> **One-line summary:** Errors bubble up from request to transaction to database, so `db.onerror` catches them all — and `stopPropagation()` silences the ones you've already handled.

## [Searching](#searching)

This section covers how to find data back once it's stored. There are two ways, and picking the right one matters.

There are two main types of search in an object store:

1. By a key value or a key range. In our “books” storage that would be a value or range of values of `book.id`. Like looking up a person by their ID card number.
2. By another object field, e.g. `book.price`. This required an additional data structure, named “index”. Like finding everyone with the same job title — you need a separate directory for that.

### [By key](#by-key)

This subsection is about the simplest search: by key or key range. It's fast, because the store is already organized by keys.

First let’s deal with the first type of search: by key.

Searching methods support both exact key values and so-called “ranges of values” – [IDBKeyRange](https://www.w3.org/TR/IndexedDB/#keyrange) objects that specify an acceptable “key range”. A range is like saying "any page from 10 to 20" instead of one exact page.

`IDBKeyRange` objects are created using following calls:

- `IDBKeyRange.lowerBound(lower, [open])` means: `≥lower` (or `>lower` if `open` is true). The `open` flag simply means "don't include the boundary itself".
- `IDBKeyRange.upperBound(upper, [open])` means: `≤upper` (or `<upper` if `open` is true).
- `IDBKeyRange.bound(lower, upper, [lowerOpen], [upperOpen])` means: between `lower` and `upper`. If the open flags is true, the corresponding key is not included in the range.
- `IDBKeyRange.only(key)` – a range that consists of only one `key`, rarely used.

We’ll see practical examples of using them very soon.

To perform the actual search, there are following methods. They accept a `query` argument that can be either an exact key or a key range:

- `store.get(query)` – search for the first value by a key or a range.
- `store.getAll([query], [count])` – search for all values, limit by `count` if given.
- `store.getKey(query)` – search for the first key that satisfies the query, usually a range.
- `store.getAllKeys([query], [count])` – search for all keys that satisfy the query, usually a range, up to `count` if given.
- `store.count([query])` – get the total count of keys that satisfy the query, usually a range.

A quick way to tell them apart: methods with `Key` in the name return keys (ID card numbers), the others return the full values (whole records).

For instance, we have a lot of books in our store. Remember, the `id` field is the key, so all these methods can search by `id`.

Request examples:

```
// get one book
books.get('js')

// get books with 'css' <= id <= 'html'
books.getAll(IDBKeyRange.bound('css', 'html'))

// get books with id < 'html'
books.getAll(IDBKeyRange.upperBound('html', true))

// get all books
books.getAll()

// get all keys, where id > 'js'
books.getAllKeys(IDBKeyRange.lowerBound('js', true))
```

Object store is always sorted

A nice property worth knowing before moving on.

An object store sorts values by key internally. Like a phone book: entries are already in order.

So requests that return many values always return them in sorted by key order. You never need to sort results yourself.

> **One-line summary:** Search by key uses `IDBKeyRange` and methods like `get/getAll`; results always come back sorted by key.

### [By a field using an index](#by-a-field-using-an-index)

This subsection explains indexes — the tool for searching by fields other than the key, e.g. by price. Without them, you could only search by `id`.

To search by other object fields, we need to create an additional data structure named “index”.

An index is an “add-on” to the store that tracks a given object field. For each value of that field, it stores a list of keys for objects that have that value. Think of a book index at the back of a textbook: look up a term, get the list of pages. There will be a more detailed picture below.

The syntax:

```
objectStore.createIndex(name, keyPath, [options]);
```

- **`name`** – index name,
- **`keyPath`** – path to the object field that the index should track (we’re going to search by that field),
- **`option`** – an optional object with properties:
  - **`unique`** – if true, then there may be only one object in the store with the given value at the `keyPath`. The index will enforce that by generating an error if we try to add a duplicate. Like a rule: one person per ID number.
  - **`multiEntry`** – only used if the value on `keyPath` is an array. In that case, by default, the index will treat the whole array as the key. But if `multiEntry` is true, then the index will keep a list of store objects for each value in that array. So array members become index keys. Like tagging a photo with multiple names — it shows up under each name.

In our example, we store books keyed by `id`.

Let’s say we want to search by `price`.

First, we need to create an index. It must be done in `upgradeneeded`, just like an object store:

```
openRequest.onupgradeneeded = function() {
  // we must create the index here, in versionchange transaction
  let books = db.createObjectStore('books', {keyPath: 'id'});
  let index = books.createIndex('price_idx', 'price');
};
```

- The index will track `price` field.
- The price is not unique, there may be multiple books with the same price, so we don’t set `unique` option.
- The price is not an array, so `multiEntry` flag is not applicable.

Imagine that our `inventory` has 4 books. Here’s the picture that shows exactly what the `index` is:

![](/article/indexeddb/indexeddb-index.svg)

As said, the index for each value of `price` (second argument) keeps the list of keys that have that price.

The index keeps itself up to date automatically, we don’t have to care about it. Add or change a book, and the index adjusts on its own — like a librarian re-shelving without being asked.

Now, when we want to search for a given price, we simply apply the same search methods to the index:

```
let transaction = db.transaction("books"); // readonly
let books = transaction.objectStore("books");
let priceIndex = books.index("price_idx");

let request = priceIndex.getAll(10);

request.onsuccess = function() {
  if (request.result !== undefined) {
    console.log("Books", request.result); // array of books with price=10
  } else {
    console.log("No such books");
  }
};
```

We can also use `IDBKeyRange` to create ranges and looks for cheap/expensive books:

```
// find books where price <= 5
let request = priceIndex.getAll(IDBKeyRange.upperBound(5));
```

Indexes are internally sorted by the tracked object field, `price` in our case. So when we do the search, the results are also sorted by `price`. Handy for "cheapest first" listings.

> **One-line summary:** An index tracks a non-key field like `price`, is created inside `upgradeneeded`, and lets you use the same search methods on that field.

## [Deleting from store](#deleting-from-store)

Short and practical: this section shows how to remove records, by key, by field, or all at once.

The `delete` method looks up values to delete by a query, the call format is similar to `getAll`:

- **`delete(query)`** – delete matching values by query.

For instance:

```
// delete the book with id='js'
books.delete('js');
```

If we’d like to delete books based on a price or another object field, then we should first find the key in the index, and then call `delete`. Two steps: look up the ID card number first, then remove the person.

```
// find the key where price = 5
let request = priceIndex.getKey(5);

request.onsuccess = function() {
  let id = request.result;
  let deleteRequest = books.delete(id);
};
```

To delete everything:

```
books.clear(); // clear the storage.
```

> **One-line summary:** `delete(query)` removes matching records; for non-key fields find the key via an index first, and `clear()` empties the whole store.

## [Cursors](#cursors)

This section introduces cursors — the memory-friendly way to walk through huge stores record by record.

Methods like `getAll/getAllKeys` return an array of keys/values.

But an object storage can be huge, bigger than the available memory. Then `getAll` will fail to get all records as an array. Like trying to copy an entire library onto one sheet of paper — it won't fit.

What to do?

Cursors provide the means to work around that.

**A *cursor* is a special object that traverses the object storage, given a query, and returns one key/value at a time, thus saving memory.** It's a bookmark that moves forward one page at a time, instead of photocopying the whole book.

As an object store is sorted internally by key, a cursor walks the store in key order (ascending by default).

The syntax:

```
// like getAll, but with a cursor:
let request = store.openCursor(query, [direction]);

// to get keys, not values (like getAllKeys): store.openKeyCursor
```

- **`query`** is a key or a key range, same as for `getAll`.
- **`direction`** is an optional argument, which order to use:
  - `"next"` – the default, the cursor walks up from the record with the lowest key.
  - `"prev"` – the reverse order: down from the record with the biggest key.
  - `"nextunique"`, `"prevunique"` – same as above, but skip records with the same key (only for cursors over indexes, e.g. for multiple books with price=5 only the first one will be returned).

**The main difference of the cursor is that `request.onsuccess` triggers multiple times: once for each result.** That's unlike `getAll`, which hands you one finished array. Here the handler fires again and again, once per record.

Here’s an example of how to use a cursor:

```
let transaction = db.transaction("books");
let books = transaction.objectStore("books");

let request = books.openCursor();

// called for each book found by the cursor
request.onsuccess = function() {
  let cursor = request.result;
  if (cursor) {
    let key = cursor.key; // book key (id field)
    let value = cursor.value; // book object
    console.log(key, value);
    cursor.continue();
  } else {
    console.log("No more books");
  }
};
```

The main cursor methods are:

- `advance(count)` – advance the cursor `count` times, skipping values. Like flipping several pages at once.
- `continue([key])` – advance the cursor to the next value in range matching (or immediately after `key` if given).

Whether there are more values matching the cursor or not – `onsuccess` gets called, and then in `result` we can get the cursor pointing to the next record, or `undefined`. `undefined` is the signal "you've reached the end."

In the example above the cursor was made for the object store.

But we also can make a cursor over an index. As we remember, indexes allow to search by an object field. Cursors over indexes do precisely the same as over object stores – they save memory by returning one value at a time.

For cursors over indexes, `cursor.key` is the index key (e.g. price), and we should use `cursor.primaryKey` property for the object key:

```
let request = priceIdx.openCursor(IDBKeyRange.upperBound(5));

// called for each record
request.onsuccess = function() {
  let cursor = request.result;
  if (cursor) {
    let primaryKey = cursor.primaryKey; // next object store key (id field)
    let value = cursor.value; // next object store object (book object)
    let key = cursor.key; // next index key (price)
    console.log(key, value);
    cursor.continue();
  } else {
    console.log("No more books");
  }
};
```

> **One-line summary:** A cursor returns one record per `onsuccess` call, walking the store in key order — perfect when the data is too big to fetch as one array.

## [Promise wrapper](#promise-wrapper)

This section introduces a convenience layer. The event style works, but it's wordy — a promise wrapper lets us write normal `async/await` code instead.

Adding `onsuccess/onerror` to every request is quite a cumbersome task. Sometimes we can make our life easier by using event delegation, e.g. set handlers on the whole transactions, but `async/await` is much more convenient.

Let’s use a thin promise wrapper <https://github.com/jakearchibald/idb> further in this chapter. It creates a global `idb` object with [promisified](/promisify) IndexedDB methods. In plain terms: instead of waiting for a phone call back, you simply `await` the answer.

Then, instead of `onsuccess/onerror` we can write like this:

```
let db = await idb.openDB('store', 1, db => {
  if (db.oldVersion == 0) {
    // perform the initialization
    db.createObjectStore('books', {keyPath: 'id'});
  }
});

let transaction = db.transaction('books', 'readwrite');
let books = transaction.objectStore('books');

try {
  await books.add(...);
  await books.add(...);

  await transaction.complete;

  console.log('jsbook saved');
} catch(err) {
  console.log('error', err.message);
}
```

So we have all the sweet “plain async code” and “try…catch” stuff. Same engine underneath, much tidier steering wheel.

### [Error handling](#error-handling-2)

This subsection shows where errors go when we use the wrapper and forget to catch them.

If we don’t catch an error, then it falls through, till the closest outer `try..catch`. Like an unclaimed package going back down the delivery chain.

An uncaught error becomes an “unhandled promise rejection” event on `window` object.

We can handle such errors like this:

```
window.addEventListener('unhandledrejection', event => {
  let request = event.target; // IndexedDB native request object
  let error = event.reason; //  Unhandled error object, same as request.error
  ...report about the error...
});
```

> **One-line summary:** With the wrapper, uncaught errors surface as `unhandledrejection` on `window` — listen there as a safety net.

### [“Inactive transaction” pitfall](#inactive-transaction-pitfall)

This subsection revisits the auto-commit trap, now in the wrapper's `async/await` world. The rule didn't change, only the syntax did.

As we already know, a transaction auto-commits as soon as the browser is done with the current code and microtasks. So if we put a *macrotask* like `fetch` in the middle of a transaction, then the transaction won’t wait for it to finish. It just auto-commits. So the next request in it would fail.

For a promise wrapper and `async/await` the situation is the same. `await` doesn't keep the transaction alive either.

Here’s an example of `fetch` in the middle of the transaction:

```
let transaction = db.transaction("inventory", "readwrite");
let inventory = transaction.objectStore("inventory");

await inventory.add({ id: 'js', price: 10, created: new Date() });

await fetch(...); // (*)

await inventory.add({ id: 'js', price: 10, created: new Date() }); // Error
```

The next `inventory.add` after `fetch` `(*)` fails with an “inactive transaction” error, because the transaction is already committed and closed at that time. The `await` in front of `fetch` doesn't help — the transaction has already left.

The workaround is the same as when working with native IndexedDB: either make a new transaction or just split things apart.

1. Prepare the data and fetch all that’s needed first.
2. Then save in the database. Fetch first, write second — always in that order.

> **One-line summary:** Even with `async/await`, a `fetch` in the middle kills the transaction — fetch first, then open a fresh transaction and write.

### [Getting native objects](#getting-native-objects)

This final subsection shows the escape hatch: how to reach the raw native objects when the wrapper isn't enough.

Internally, the wrapper performs a native IndexedDB request, adding `onerror/onsuccess` to it, and returns a promise that rejects/resolves with the result. In other words, the wrapper is a translator sitting in front of the same old machinery.

That works fine most of the time. The examples are at the lib page <https://github.com/jakearchibald/idb>.

In few rare cases, when we need the original `request` object, we can access it as `promise.request` property of the promise. It's like asking the translator to hand you the original document:

```
let promise = books.add(book); // get a promise (don't await for its result)

let request = promise.request; // native request object
let transaction = request.transaction; // native transaction object

// ...do some native IndexedDB voodoo...

let result = await promise; // if still needed
```

## [Summary](#summary)

Let's wrap up the whole chapter in plain words.

IndexedDB can be thought of as a “localStorage on steroids”. It’s a simple key-value database, powerful enough for offline apps, yet simple to use. Where `localStorage` is a shoebox of papers, this is a proper filing cabinet with search and safety guarantees.

The best manual is the specification, [the current one](https://www.w3.org/TR/IndexedDB-2/) is 2.0, but few methods from [3.0](https://w3c.github.io/IndexedDB/) (it’s not much different) are partially supported.

The basic usage can be described with a few phrases:

1. Get a promise wrapper like [idb](https://github.com/jakearchibald/idb).
2. Open a database: `idb.openDb(name, version, onupgradeneeded)`
   - Create object storages and indexes in `onupgradeneeded` handler or perform version update if needed.
3. For requests:
   - Create transaction `db.transaction('books')` (readwrite if needed).
   - Get the object store `transaction.objectStore('books')`.
4. Then, to search by a key, call methods on the object store directly.
   - To search by an object field, create an index.
5. If the data does not fit in memory, use a cursor.

Here’s a small demo app:

Result

index.html

```
<!doctype html>
<script src="https://cdn.jsdelivr.net/npm/idb@3.0.2/build/idb.min.js"></script>

<button onclick="addBook()">Add a book</button>
<button onclick="clearBooks()">Clear books</button>

<p>Books list:</p>

<ul id="listElem"></ul>

<script>
let db;

init();

async function init() {
  db = await idb.openDb('booksDb', 1, db => {
    db.createObjectStore('books', {keyPath: 'name'});
  });

  list();
}

async function list() {
  let tx = db.transaction('books');
  let bookStore = tx.objectStore('books');

  let books = await bookStore.getAll();

  if (books.length) {
    listElem.innerHTML = books.map(book => `<li>
        name: ${book.name}, price: ${book.price}
      </li>`).join('');
  } else {
    listElem.innerHTML = '<li>No books yet. Please add books.</li>'
  }

}

async function clearBooks() {
  let tx = db.transaction('books', 'readwrite');
  await tx.objectStore('books').clear();
  await list();
}

async function addBook() {
  let name = prompt("Book name?");
  let price = +prompt("Book price?");

  let tx = db.transaction('books', 'readwrite');

  try {
    await tx.objectStore('books').add({name, price});
    await list();
  } catch(err) {
    if (err.name == 'ConstraintError') {
      alert("Such book exists already");
      await addBook();
    } else {
      throw err;
    }
  }
}

window.addEventListener('unhandledrejection', event => {
  alert("Error: " + event.reason.message);
});

</script>
```