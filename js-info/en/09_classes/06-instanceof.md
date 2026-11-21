# Class checking: "instanceof"

> Source: [https://javascript.info/instanceof](https://javascript.info/instanceof)

<!-- fetched: 2026-09-14 -->

The `instanceof` operator allows to check whether an object belongs to a certain class. It also takes inheritance into account. Think of it as a family-tree check: "is this person part of the Trần family?" — whether they're a child, grandchild, or great-grandchild, as long as it's the same family line, the answer is yes.

Such a check may be necessary in many cases. For example, it can be used for building a *polymorphic* function, the one that treats arguments differently depending on their type — like a receptionist who routes each call to the right department automatically.

## [The instanceof operator](#ref-instanceof)

This section explains how `instanceof` actually works — like watching the family-verification process from the top down.

The syntax is:

```
obj instanceof Class
```

It returns `true` if `obj` belongs to the `Class` or a class inheriting from it.

For instance:

```
class Rabbit {}
let rabbit = new Rabbit();

// is it an object of Rabbit class?
alert( rabbit instanceof Rabbit ); // true
```

It also works with constructor functions:

```
// instead of class
function Rabbit() {}

alert( new Rabbit() instanceof Rabbit ); // true
```

…And with built-in classes like `Array`:

```
let arr = [1, 2, 3];
alert( arr instanceof Array ); // true
alert( arr instanceof Object ); // true
```

Please note that `arr` also belongs to the `Object` class. That’s because `Array` prototypically inherits from `Object` — like being both a "child of the Trần household" and a "grandchild of the wider Trần clan".

Normally, `instanceof` examines the prototype chain for the check. We can also set a custom logic in the static method `Symbol.hasInstance`.

The algorithm of `obj instanceof Class` works roughly as follows — imagine checking a guest list generation by generation, starting from the closest:

1. If there’s a static method `Symbol.hasInstance`, then just call it: `Class[Symbol.hasInstance](obj)`. It should return either `true` or `false`, and we’re done. That’s how we can customize the behavior of `instanceof` — like writing your own verification rule instead of using the original list.

   For example:

   ```
   // set up instanceof check that assumes that
   // anything with canEat property is an animal
   class Animal {
     static [Symbol.hasInstance](obj) {
       if (obj.canEat) return true;
     }
   }

   let obj = { canEat: true };

   alert(obj instanceof Animal); // true: Animal[Symbol.hasInstance](obj) is called
   ```
2. Most classes do not have `Symbol.hasInstance`. In that case, the standard logic is used: `obj instanceof Class` checks whether `Class.prototype` is equal to one of the prototypes in the `obj` prototype chain. The prototype chain is like a family line: you → parent → grandparent.

   In other words, compare one after another:

   ```
   obj.__proto__ === Class.prototype?
   obj.__proto__.__proto__ === Class.prototype?
   obj.__proto__.__proto__.__proto__ === Class.prototype?
   ...
   // if any answer is true, return true
   // otherwise, if we reached the end of the chain, return false
   ```

   In the example above `rabbit.__proto__ === Rabbit.prototype`, so that gives the answer immediately.

   In the case of an inheritance, the match will be at the second step:

   ```
   class Animal {}
   class Rabbit extends Animal {}

   let rabbit = new Rabbit();
   alert(rabbit instanceof Animal); // true

   // rabbit.__proto__ === Animal.prototype (no match)
   // rabbit.__proto__.__proto__ === Animal.prototype (match!)
   ```

Here’s the illustration of what `rabbit instanceof Animal` compares with `Animal.prototype`:

![](/article/instanceof/instanceof.svg)

By the way, there’s also a method [objA.isPrototypeOf(objB)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/object/isPrototypeOf), that returns `true` if `objA` is somewhere in the chain of prototypes for `objB`. So the test of `obj instanceof Class` can be rephrased as `Class.prototype.isPrototypeOf(obj)`.

It’s funny, but the `Class` constructor itself does not participate in the check! Only the chain of prototypes and `Class.prototype` matters — in other words, verification goes through the "family record book", not the "name of whoever created you".

That can lead to interesting consequences when a `prototype` property is changed after the object is created — like a family book being rewritten after you were born: you suddenly no longer "match the family line".

Like here:

```
function Rabbit() {}
let rabbit = new Rabbit();

// changed the prototype
Rabbit.prototype = {};

// ...not a rabbit any more!
alert( rabbit instanceof Rabbit ); // false
```

> **One-line summary:** `instanceof` walks the prototype chain (inheritance included) and ignores the constructor — change `Class.prototype` after object creation and the result changes too.

## [Bonus: Object.prototype.toString for the type](#bonus-object-prototype-tostring-for-the-type)

This bonus section shows a lesser-known trick: using `toString` to inspect the type of anything, even when `typeof` and `instanceof` fall short.

We already know that plain objects are converted to string as `[object Object]`:

```
let obj = {};

alert(obj); // [object Object]
alert(obj.toString()); // the same
```

That’s their implementation of `toString`. But there’s a hidden feature that makes `toString` actually much more powerful than that. We can use it as an extended `typeof` and an alternative for `instanceof` — like a multi-purpose lens that works on far more objects than the regular one.

Sounds strange? Indeed. Let’s demystify.

By [specification](https://tc39.github.io/ecma262/#sec-object.prototype.tostring), the built-in `toString` can be extracted from the object and executed in the context of any other value. And its result depends on that value — like a name tag that changes depending on who stands in front of the mirror.

- For a number, it will be `[object Number]`
- For a boolean, it will be `[object Boolean]`
- For `null`: `[object Null]`
- For `undefined`: `[object Undefined]`
- For arrays: `[object Array]`
- …etc (customizable).

Let’s demonstrate:

```
// copy toString method into a variable for convenience
let objectToString = Object.prototype.toString;

// what type is this?
let arr = [];

alert( objectToString.call(arr) ); // [object Array]
```

Here we used [call](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/function/call) as described in the chapter [Decorators and forwarding, call/apply](/call-apply-decorators) to execute the function `objectToString` in the context `this=arr`. In plain words: "borrow someone else's function and tell it to run on your data".

Internally, the `toString` algorithm examines `this` and returns the corresponding result. More examples:

```
let s = Object.prototype.toString;

alert( s.call(123) ); // [object Number]
alert( s.call(null) ); // [object Null]
alert( s.call(alert) ); // [object Function]
```

### [Symbol.toStringTag](#symbol-tostringtag)

This section covers `Symbol.toStringTag` — how to set your own "type name" so `toString` prints exactly what you want.

The behavior of Object `toString` can be customized using a special object property `Symbol.toStringTag`.

For instance:

```
let user = {
  [Symbol.toStringTag]: "User"
};

alert( {}.toString.call(user) ); // [object User]
```

For most environment-specific objects, there is such a property. Here are some browser specific examples:

```
// toStringTag for the environment-specific object and class:
alert( window[Symbol.toStringTag]); // Window
alert( XMLHttpRequest.prototype[Symbol.toStringTag] ); // XMLHttpRequest

alert( {}.toString.call(window) ); // [object Window]
alert( {}.toString.call(new XMLHttpRequest()) ); // [object XMLHttpRequest]
```

As you can see, the result is exactly `Symbol.toStringTag` (if exists), wrapped into `[object ...]`.

At the end we have “typeof on steroids” that not only works for primitive data types, but also for built-in objects and even can be customized.

We can use `{}.toString.call` instead of `instanceof` for built-in objects when we want to get the type as a string rather than just to check.

> **One-line summary:** `{}.toString.call` is "typeof on steroids" — it prints the type name of anything, and you can even customize it via `Symbol.toStringTag`.

## [Summary](#summary)

Let’s summarize the type-checking methods that we know:

|  | works for | returns |
| --- | --- | --- |
| `typeof` | primitives | string |
| `{}.toString` | primitives, built-in objects, objects with `Symbol.toStringTag` | string |
| `instanceof` | objects | true/false |

> **How to read it:** Each row is one type-checking method; the "works for" column says what data it handles, and "returns" shows the output — pick the row that fits your need.

As we can see, `{}.toString` is technically a “more advanced” `typeof`.

And `instanceof` operator really shines when we are working with a class hierarchy and want to check for the class taking into account inheritance.

> **One-line summary:** `typeof` for primitives, `{}.toString` for anything with a type name, `instanceof` for class hierarchies — use the right tool for each job.

---

---

## Tasks

## [Tasks](#tasks)

### [Strange instanceof](#strange-instanceof)

importance: 5

In the code below, why does `instanceof` return `true`? We can easily see that `a` is not created by `B()`.

```
function A() {}
function B() {}

A.prototype = B.prototype = {};

let a = new A();

alert( a instanceof B ); // true
```

solution

Yeah, looks strange indeed.

But `instanceof` does not care about the function, but rather about its `prototype`, that it matches against the prototype chain. Think of it as checking a shared "family record book": anyone using the same book counts as the same family.

And here `a.__proto__ == B.prototype`, so `instanceof` returns `true`.

So, by the logic of `instanceof`, the `prototype` actually defines the type, not the constructor function.

> **One-line summary:** Because A and B share the same prototype, `a` passes B's check — the prototype, not the constructor, defines the type.