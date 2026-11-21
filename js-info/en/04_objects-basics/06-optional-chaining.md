# Optional chaining '?.'

> Source: [https://javascript.info/optional-chaining](https://javascript.info/optional-chaining)

<!-- fetched: 2026-09-14 -->

This section teaches optional chaining `?.` — a “safety cushion” for reading properties of an object when you’re not sure an intermediate property exists. Instead of the code breaking, it quietly returns `undefined`.

**A recent addition**

This is a recent addition to the language.
Old browsers may need [polyfills](https://javascript.info/polyfills).

The optional chaining `?.` is a safe way to access nested object properties, even if an intermediate property doesn’t exist.

## [The “non-existing property” problem](#the-non-existing-property-problem)

This part describes the problem that `?.` was born to solve: reading a property of “something that isn’t there” throws an error. Understanding the problem shows why `?.` is worth having.

If you’ve just started to read the tutorial and learn JavaScript, maybe the problem hasn’t touched you yet, but it’s quite common.

As an example, let’s say we have `user` objects that hold the information about our users.

Most of our users have addresses in `user.address` property, with the street `user.address.street`, but some did not provide them.

In such case, when we attempt to get `user.address.street`, and the user happens to be without an address, we get an error:

```
let user = {}; // a user without "address" property

alert(user.address.street); // Error!
```

That’s the expected result. JavaScript works like this. As `user.address` is `undefined`, an attempt to get `user.address.street` (like walking into a room of a house that doesn’t exist) fails with an error.

In many practical cases we’d prefer to get `undefined` instead of an error here (meaning “no street”).

…and another example. In Web development, we can get an object that corresponds to a web page element using a special method call, such as `document.querySelector('.elem')`, and it returns `null` when there’s no such element.

```
// document.querySelector('.elem') is null if there's no element
let html = document.querySelector('.elem').innerHTML; // error if it's null
```

Once again, if the element doesn’t exist, we’ll get an error accessing `.innerHTML` property of `null`. And in some cases, when the absence of the element is normal, we’d like to avoid the error and just accept `html = null` as the result.

How can we do this?

The obvious solution would be to check the value using `if` or the conditional operator `?`, before accessing its property, like this:

```
let user = {};

alert(user.address ? user.address.street : undefined);
```

It works, there’s no error… But it’s quite inelegant. As you can see, the `"user.address"` appears twice in the code.

Here’s how the same would look for `document.querySelector`:

```
let html = document.querySelector('.elem') ? document.querySelector('.elem').innerHTML : null;
```

We can see that the element search `document.querySelector('.elem')` is actually called twice here. Not good.

For more deeply nested properties, it becomes even uglier, as more repetitions are required.

E.g. let’s get `user.address.street.name` in a similar fashion.

```
let user = {}; // user has no address

alert(user.address ? user.address.street ? user.address.street.name : null : null);
```

That’s just awful, one may even have problems understanding such code.

There’s a little better way to write it, using the `&&` operator:

```
let user = {}; // user has no address

alert( user.address && user.address.street && user.address.street.name ); // undefined (no error)
```

AND’ing the whole path to the property ensures that all components exist (if not, the evaluation stops), but also isn’t ideal.

As you can see, property names are still duplicated in the code. E.g. in the code above, `user.address` appears three times.

That’s why the optional chaining `?.` was added to the language. To solve this problem once and for all!

> **One-line summary:** Reading a property of something that doesn’t exist throws an error; the hand-made fixes (ternary `if`, `&&`) are clunky and repetitive — that’s exactly where `?.` steps in.

## [Optional chaining](#optional-chaining)

This part introduces the main character properly: how `?.` works and how to use it in the right places.

The optional chaining `?.` stops the evaluation if the value before `?.` is `undefined` or `null` and returns `undefined`.

**Further in this article, for brevity, we’ll be saying that something “exists” if it’s not `null` and not `undefined`.**

In other words, `value?.prop`:

- works as `value.prop`, if `value` exists,
- otherwise (when `value` is `undefined/null`) it returns `undefined`.

Here’s the safe way to access `user.address.street` using `?.`:

```
let user = {}; // user has no address

alert( user?.address?.street ); // undefined (no error)
```

The code is short and clean, there’s no duplication at all.

Here’s an example with `document.querySelector`:

```
let html = document.querySelector('.elem')?.innerHTML; // will be undefined, if there's no element
```

Reading the address with `user?.address` works even if `user` object doesn’t exist:

```
let user = null;

alert( user?.address ); // undefined
alert( user?.address.street ); // undefined
```

Please note: the `?.` syntax makes optional only the value **right before it**, not anything further.

E.g. in `user?.address.street.name` the `?.` allows `user` to safely be `null/undefined` (and returns `undefined` in that case), but that’s only for `user`. Further properties are accessed in a regular way. If we want some of them to be optional, then we’ll need to replace more `.` with `?.`.

**Don’t overuse the optional chaining**

We should use `?.` only where it’s ok that something doesn’t exist.

For example, if according to our code logic `user` object must exist, but `address` is optional, then we should write `user.address?.street`, but not `user?.address?.street`.

Then, if `user` happens to be undefined, we’ll see a programming error about it and fix it. Otherwise, if we overuse `?.`, coding errors can be silenced where not appropriate, and become more difficult to debug. Think of `?.` as a painkiller: taken at the right time it helps, but taken carelessly it hides the real illness.

**The variable before `?.` must be declared**

If there’s no variable `user` at all, then `user?.anything` triggers an error:

```
// ReferenceError: user is not defined
user?.address;
```

The variable must be declared (e.g. `let/const/var user` or as a function parameter). The optional chaining works only for declared variables.

> **One-line summary:** `?.` reads properties safely: if the value before it is null/undefined it returns `undefined` — but don’t overuse it, and the variable before it must be declared.