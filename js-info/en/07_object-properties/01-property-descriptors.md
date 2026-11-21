# Property flags and descriptors

> Source: [https://javascript.info/property-descriptors](https://javascript.info/property-descriptors)

<!-- fetched: 2026-09-14 -->

As we know, objects can store properties.

Until now, a property was just a simple "key-value" pair. Think of it as a drawer: the label is the key, the stuff inside is the value. In reality, an object property carries more information than that.

This chapter covers the configuration switches that come with a property. Knowing them lets you lock values and hide properties from loops. The next chapter will turn them into invisible getter/setter functions.

## [Property flags](#property-flags)

Object properties, besides a **`value`**, have three special attributes (so-called "flags"). Flags work like three switches on a drawer: on or off decides what you can do with it.

- **`writable`** – if `true`, the value can be changed, otherwise it’s read-only.
- **`enumerable`** – if `true`, then listed in loops, otherwise not listed.
- **`configurable`** – if `true`, the property can be deleted and these attributes can be modified, otherwise not.

You haven’t seen them yet because they usually stay hidden. Like a suitcase lock you never noticed. When we create a property "the usual way", all of them are `true`. We can also change them anytime.

First, let’s see how to read those flags.

The method [Object.getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor) allows querying the *full* information about a property. It works like reading a product spec sheet: give it a property name, and it returns every detail.

The syntax is:

```
let descriptor = Object.getOwnPropertyDescriptor(obj, propertyName);
```

`obj`
:   The object to get information from.

`propertyName`
:   The name of the property.

The returned value is a so-called "property descriptor" object. Think of it as the detailed form of the drawer: it lists the value and all three flags.

For instance:

```
let user = {
  name: "John"
};

let descriptor = Object.getOwnPropertyDescriptor(user, 'name');

alert( JSON.stringify(descriptor, null, 2 ) );
/* property descriptor:
{
  "value": "John",
  "writable": true,
  "enumerable": true,
  "configurable": true
}
*/
```

To change the flags, we can use [Object.defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty). It works like the drawer manager: it sets each switch for the property.

The syntax is:

```
Object.defineProperty(obj, propertyName, descriptor)
```

`obj`, `propertyName`
:   The object and its property to apply the descriptor.

`descriptor`
:   Property descriptor object to apply.

If the property exists, `defineProperty` updates its flags. Otherwise, it creates the property with the given value and flags. Important: any flag not supplied defaults to `false` — like a forgotten switch, it stays off.

For instance, here a property `name` is created with all falsy flags:

```
let user = {};

Object.defineProperty(user, "name", {
  value: "John"
});

let descriptor = Object.getOwnPropertyDescriptor(user, 'name');

alert( JSON.stringify(descriptor, null, 2 ) );
/*
{
  "value": "John",
  "writable": false,
  "enumerable": false,
  "configurable": false
}
 */
```

Compare it with “normally created” `user.name` above: now all flags are falsy. If that’s not what you want, set them to `true` in the `descriptor`.

Now let’s see the effects of the flags by example.

> **One-line summary:** Every property has three flags (writable, enumerable, configurable) controlling writing, listing, and deleting — read them with `getOwnPropertyDescriptor`, change them with `defineProperty`, and unsupplied flags on creation default to `false`.

## [Non-writable](#non-writable)

This section shows what `writable` actually does. Let’s lock `user.name` so no one can reassign it:

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  writable: false
});

user.name = "Pete"; // Error: Cannot assign to read only property 'name'
```

Now no one can change the user’s name, unless they apply their own `defineProperty` to override ours.

Errors appear only in strict mode

In non-strict mode, writing to non-writable properties causes no error. But the operation still fails. Like pushing a locked door: nobody shouts, yet the door stays shut. Flag-violating actions are silently ignored in non-strict.

Here’s the same example, but the property is created from scratch:

```
let user = { };

Object.defineProperty(user, "name", {
  value: "John",
  // for new properties we need to explicitly list what's true
  enumerable: true,
  configurable: true
});

alert(user.name); // John
user.name = "Pete"; // Error
```

> **One-line summary:** Setting `writable: false` locks the property’s value — reassignment throws in strict mode and silently fails otherwise.

## [Non-enumerable](#non-enumerable)

This section is about `enumerable`: it decides whether a property gets "caught" by a `for..in` loop. You need it when a property should exist without cluttering the key list.

Now let’s add a custom `toString` to `user`.

Normally, a built-in `toString` for objects is non-enumerable — it does not show up in `for..in`. But if we add a `toString` of our own, by default it shows up in `for..in`, like this:

```
let user = {
  name: "John",
  toString() {
    return this.name;
  }
};

// By default, both our properties are listed:
for (let key in user) alert(key); // name, toString
```

If we don’t like that, we can set `enumerable:false`. Then it disappears from `for..in` loops, just like the built-in one:

```
let user = {
  name: "John",
  toString() {
    return this.name;
  }
};

Object.defineProperty(user, "toString", {
  enumerable: false
});

// Now our toString disappears:
for (let key in user) alert(key); // name
```

Non-enumerable properties are also excluded from `Object.keys`:

```
alert(Object.keys(user)); // name
```

> **One-line summary:** `enumerable: false` hides a property from `for..in` and `Object.keys`, useful when a property should work quietly in the background.

## [Non-configurable](#non-configurable)

This section covers `configurable` — the strongest switch. It decides whether a property can be deleted or have its flags changed. Knowing it explains why `Math.PI` can’t be touched.

The non-configurable flag (`configurable:false`) is sometimes preset for built-in objects and properties.

A non-configurable property can’t be deleted, and its attributes can’t be modified. Think of it like a wax seal: once stamped, it can’t be undone.

For instance, `Math.PI` is non-writable, non-enumerable and non-configurable:

```
let descriptor = Object.getOwnPropertyDescriptor(Math, 'PI');

alert( JSON.stringify(descriptor, null, 2 ) );
/*
{
  "value": 3.141592653589793,
  "writable": false,
  "enumerable": false,
  "configurable": false
}
*/
```

So, a programmer is unable to change the value of `Math.PI` or overwrite it.

```
Math.PI = 3; // Error, because it has writable: false

// delete Math.PI won't work either
```

We also can’t change `Math.PI` to be `writable` again:

```
// Error, because of configurable: false
Object.defineProperty(Math, "PI", { writable: true });
```

There’s absolutely nothing we can do with `Math.PI`.

Making a property non-configurable is a one-way road. Like parking in a lot with no exit ramp: you can’t change it back with `defineProperty`.

**Please note: `configurable: false` prevents changes of property flags and its deletion, while allowing to change its value.**

Here `user.name` is non-configurable, but we can still change it (as it’s writable):

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  configurable: false
});

user.name = "Pete"; // works fine
delete user.name; // Error
```

And here we make `user.name` a “forever sealed” constant, just like the built-in `Math.PI`:

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  writable: false,
  configurable: false
});

// won't be able to change user.name or its flags
// all this won't work:
user.name = "Pete";
delete user.name;
Object.defineProperty(user, "name", { value: "Pete" });
```

The only attribute change possible: writable true → false

There’s still a minor exception about changing flags.

For a non-configurable property, you can only change `writable: true` to `false`. In other words, you can lock further but never unlock. Not the other way around though.

> **One-line summary:** `configurable: false` permanently blocks deletion and flag changes, with one exception allowed: lowering `writable` from `true` to `false`.

## [Object.defineProperties](#object-defineproperties)

This section introduces setting flags on many properties at once, so you don’t have to call `defineProperty` over and over.

There’s a method [Object.defineProperties(obj, descriptors)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties) that allows defining many properties at once. If `defineProperty` flips one switch at a time, this one flips the whole switchboard.

The syntax is:

```
Object.defineProperties(obj, {
  prop1: descriptor1,
  prop2: descriptor2
  // ...
});
```

For instance:

```
Object.defineProperties(user, {
  name: { value: "John", writable: false },
  surname: { value: "Smith", writable: false },
  // ...
});
```

So, we can set many properties at once.

> **One-line summary:** `Object.defineProperties` defines a batch of properties at once instead of calling `defineProperty` for each.

## [Object.getOwnPropertyDescriptors](#object-getownpropertydescriptors)

This section gives you a one-shot way to grab the flags of every property. It matters most when you need to clone an object without losing its flags.

To get all property descriptors at once, we can use the method [Object.getOwnPropertyDescriptors(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors).

Together with `Object.defineProperties`, it becomes a "flags-aware" way of cloning an object:

```
let clone = Object.defineProperties({}, Object.getOwnPropertyDescriptors(obj));
```

Normally when we clone an object, we copy properties by assignment, like this:

```
for (let key in user) {
  clone[key] = user[key]
}
```

…But that does not copy the flags. If you want a "better" clone, `Object.defineProperties` is the preferred way.

Another difference: `for..in` ignores symbolic and non-enumerable properties. But `Object.getOwnPropertyDescriptors` returns *all* descriptors, including symbolic and non-enumerable ones. Like copying a house: one way copies only the living room, the other copies the hidden storage too.

> **One-line summary:** `Object.getOwnPropertyDescriptors` grabs descriptors for every property (even symbolic/hidden ones), and combined with `defineProperties` produces a clone that keeps the flags.

## [Sealing an object globally](#sealing-an-object-globally)

This section moves from single properties up to the whole object. All three methods below relate to the `configurable`/`writable` flags you just learned.

Property descriptors work at the level of individual properties.

There are also methods that limit access to the *whole* object:

[Object.preventExtensions(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions)
:   Forbids the addition of new properties to the object.

[Object.seal(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal)
:   Forbids adding/removing of properties. Sets `configurable: false` for all existing properties.

[Object.freeze(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
:   Forbids adding/removing/changing of properties. Sets `configurable: false, writable: false` for all existing properties.

And also there are tests for them:

[Object.isExtensible(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isExtensible)
:   Returns `false` if adding properties is forbidden, otherwise `true`.

[Object.isSealed(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isSealed)
:   Returns `true` if adding/removing properties is forbidden, and all existing properties have `configurable: false`.

[Object.isFrozen(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isFrozen)
:   Returns `true` if adding/removing/changing properties is forbidden, and all current properties are `configurable: false, writable: false`.

These methods are rarely used in practice. A simple way to remember the three levels: `preventExtensions` blocks new items in the suitcase, `seal` zips it shut, `freeze` freezes the whole thing.

> **One-line summary:** `preventExtensions`, `seal`, and `freeze` progressively lock the whole object (no adds → no adds/removes → no changes), with the `is*` methods to check the state.