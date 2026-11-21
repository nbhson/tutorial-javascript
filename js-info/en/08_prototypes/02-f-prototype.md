# F.prototype

> Source: [https://javascript.info/function-prototype](https://javascript.info/function-prototype)

<!-- fetched: 2026-09-14 -->

Remember, new objects can be created with a constructor function, like `new F()`.

If `F.prototype` is an object, then the `new` operator uses it to set `[[Prototype]]` for the new object. Think of `F.prototype` as a mold stamp: every item coming out of the mold carries the same pattern.

Please note:

JavaScript had prototypal inheritance from the beginning. It was one of the core features of the language.

But in the old times, there was no direct access to it. The only thing that worked reliably was a `"prototype"` property of the constructor function, described in this chapter. So there are many scripts that still use it.

Please note that `F.prototype` here means a regular property named `"prototype"` on `F`. It sounds like the famous "prototype" concept, but here we really mean a plain property with this name. Two different things that happen to share a word.

Here’s the example:

```
let animal = {
  eats: true
};

function Rabbit(name) {
  this.name = name;
}

Rabbit.prototype = animal;

let rabbit = new Rabbit("White Rabbit"); //  rabbit.__proto__ == animal

alert( rabbit.eats ); // true
```

Setting `Rabbit.prototype = animal` literally states the following: “When a `new Rabbit` is created, assign its `[[Prototype]]` to `animal`”. Like telling the factory: every toy you produce from now on gets this manual attached.

That’s the resulting picture:

![](/article/function-prototype/proto-constructor-animal-rabbit.svg)

On the picture, `"prototype"` is a horizontal arrow, meaning a regular property, and `[[Prototype]]` is vertical, meaning the inheritance of `rabbit` from `animal`.

`F.prototype` only used at `new F` time

The `F.prototype` property is only used when `new F` is called. At that moment, it assigns the `[[Prototype]]` of the new object.

If, after the creation, `F.prototype` property changes (`F.prototype = <another object>`), then new objects created by `new F` will have another object as `[[Prototype]]`. But already existing objects keep the old one. Like changing the mold: only future toys use the new one, toys already on the shelf stay as they are.

## [Default F.prototype, constructor property](#default-f-prototype-constructor-property)

This section explains the `constructor` property that every prototype has by default. You need it to understand where `object.constructor` comes from, and when it can mislead you.

Every function has the `"prototype"` property even if we don’t supply it.

The default `"prototype"` is an object with the only property `constructor` that points back to the function itself. Like a product tag sewn inside the toy, saying which factory made it.

Like this:

```
function Rabbit() {}

/* default prototype
Rabbit.prototype = { constructor: Rabbit };
*/
```

![](/article/function-prototype/function-prototype-constructor.svg)

We can check it:

```
function Rabbit() {}
// by default:
// Rabbit.prototype = { constructor: Rabbit }

alert( Rabbit.prototype.constructor == Rabbit ); // true
```

Naturally, if we do nothing, the `constructor` property is available to all rabbits through `[[Prototype]]`:

```
function Rabbit() {}
// by default:
// Rabbit.prototype = { constructor: Rabbit }

let rabbit = new Rabbit(); // inherits from {constructor: Rabbit}

alert(rabbit.constructor == Rabbit); // true (from prototype)
```

![](/article/function-prototype/rabbit-prototype-constructor.svg)

We can use the `constructor` property to create a new object using the same constructor as the existing one. Like borrowing the factory address from a toy's tag to order another one.

Like here:

```
function Rabbit(name) {
  this.name = name;
  alert(name);
}

let rabbit = new Rabbit("White Rabbit");

let rabbit2 = new rabbit.constructor("Black Rabbit");
```

That’s handy when we have an object, don’t know which constructor was used for it (e.g. it comes from a 3rd party library), and we need to create another one of the same kind.

But probably the most important thing about `"constructor"` is that…

**…JavaScript itself does not ensure the right `"constructor"` value.**

Yes, it exists in the default `"prototype"` for functions, but that’s all. What happens with it later is totally on us. The tag can be sewn wrong, and JavaScript won't complain.

In particular, if we replace the default prototype as a whole, then there will be no `"constructor"` in it. Like throwing away the whole toy body with the tag still inside.

For instance:

```
function Rabbit() {}
Rabbit.prototype = {
  jumps: true
};

let rabbit = new Rabbit();
alert(rabbit.constructor === Rabbit); // false
```

So, to keep the right `"constructor"` we can choose to add/remove properties to the default `"prototype"` instead of overwriting it as a whole. That is: change the tag's neighbors without cutting the tag out.

```
function Rabbit() {}

// Not overwrite Rabbit.prototype totally
// just add to it
Rabbit.prototype.jumps = true
// the default Rabbit.prototype.constructor is preserved
```

Or, alternatively, recreate the `constructor` property manually:

```
Rabbit.prototype = {
  jumps: true,
  constructor: Rabbit
};

// now constructor is also correct, because we added it
```

> **One-line summary:** `F.prototype` is a plain property that stamps `[[Prototype]]` onto objects made by `new F()`, and every function's default prototype carries a `constructor` back-reference that survives only if you don't overwrite the prototype wholesale.

## [Summary](#summary)

This recap pulls the whole chapter into three bullet points. Read it once more before moving to the tasks.

In this chapter we briefly described the way of setting a `[[Prototype]]` for objects created via a constructor function. Later we’ll see more advanced programming patterns that rely on it.

Everything is quite simple, just a few notes to make things clear:

- The `F.prototype` property (don’t mistake it for `[[Prototype]]`) sets `[[Prototype]]` of new objects when `new F()` is called.
- The value of `F.prototype` should be either an object or `null`: other values won’t work.
- The `"prototype"` property only has such a special effect when set on a constructor function, and invoked with `new`.

On regular objects the `prototype` is nothing special:

```
let user = {
  name: "John",
  prototype: "Bla-bla" // no magic at all
};
```

By default all functions have `F.prototype = { constructor: F }`, so we can get the constructor of an object by accessing its `"constructor"` property.

---

---

## Tasks

## [Tasks](#tasks)

### [Changing "prototype"](#changing-prototype)

importance: 5

In the code below we create `new Rabbit`, and then try to modify its prototype. Watch where each change lands: on the object itself, or on the shared mold behind it.

In the start, we have this code:

```
function Rabbit() {}
Rabbit.prototype = {
  eats: true
};

let rabbit = new Rabbit();

alert( rabbit.eats ); // true
```

1. We added one more string (emphasized). What will `alert` show now?

   ```
   function Rabbit() {}
   Rabbit.prototype = {
     eats: true
   };

   let rabbit = new Rabbit();

   Rabbit.prototype = {};

   alert( rabbit.eats ); // ?
   ```
2. …And if the code is like this (replaced one line)?

   ```
   function Rabbit() {}
   Rabbit.prototype = {
     eats: true
   };

   let rabbit = new Rabbit();

   Rabbit.prototype.eats = false;

   alert( rabbit.eats ); // ?
   ```
3. And like this (replaced one line)?

   ```
   function Rabbit() {}
   Rabbit.prototype = {
     eats: true
   };

   let rabbit = new Rabbit();

   delete rabbit.eats;

   alert( rabbit.eats ); // ?
   ```
4. The last variant:

   ```
   function Rabbit() {}
   Rabbit.prototype = {
     eats: true
   };

   let rabbit = new Rabbit();

   delete Rabbit.prototype.eats;

   alert( rabbit.eats ); // ?
   ```

solution

Answers:

1. `true`.

   Assigning to `Rabbit.prototype` sets up `[[Prototype]]` for new objects only. It does not affect the ones already created. The old toy keeps its original manual.
2. `false`.

   Objects are assigned by reference. The object from `Rabbit.prototype` is not duplicated; it’s a single object referenced both by `Rabbit.prototype` and by the `[[Prototype]]` of `rabbit`. Like two people holding the same bag: change the contents, both see it.

   So when we change its content through one reference, it is visible through the other one.
3. `true`.

   All `delete` operations apply directly to the object. Here `delete rabbit.eats` tries to remove `eats` from `rabbit` itself, but it doesn’t have that property. So nothing happens.
4. `undefined`.

   The property `eats` is deleted from the prototype, so it doesn’t exist any more. This time the mold itself lost the feature.

### [Create an object with the same constructor](#create-an-object-with-the-same-constructor)

importance: 5

Imagine we have an arbitrary object `obj`, created by some constructor function — we don’t know which one, but we’d like to create a new object using it.

Can we do it like that?

```
let obj2 = new obj.constructor();
```

Give an example of a constructor function for `obj` which lets such code work right. And an example that makes it work wrong.

solution

We can use this approach if we are sure the `"constructor"` property has the correct value. The tag inside the toy must still point to the right factory.

For instance, if we don’t touch the default `"prototype"`, then this code works for sure:

```
function User(name) {
  this.name = name;
}

let user = new User('John');
let user2 = new user.constructor('Pete');

alert( user2.name ); // Pete (worked!)
```

It worked, because `User.prototype.constructor == User`.

…But if someone overwrites `User.prototype` and forgets to recreate `constructor` to reference `User`, then it would fail. The tag got thrown out with the old mold.

For instance:

```
function User(name) {
  this.name = name;
}
User.prototype = {}; // (*)

let user = new User('John');
let user2 = new user.constructor('Pete');

alert( user2.name ); // undefined
```

Why `user2.name` is `undefined`?

Here’s how `new user.constructor('Pete')` works, step by step. JavaScript walks up the ladder one rung at a time:

1. First, it looks for `constructor` in `user`. Nothing there.
2. Then it follows the prototype chain. The prototype of `user` is `User.prototype`, and it also has no `constructor` (because we “forgot” to set it right!).
3. Going further up the chain, `User.prototype` is a plain object, its prototype is the built-in `Object.prototype`.
4. Finally, `Object.prototype` has a built-in `Object.prototype.constructor == Object`. So that one is used.

Finally, at the end, we have `let user2 = new Object('Pete')`.

Probably, that’s not what we want. We wanted `new User`, not `new Object`. That’s the outcome of the missing `constructor`.

(Just in case you’re curious, the `new Object(...)` call converts its argument to an object. That’s a theoretical thing. In practice no one calls `new Object` with a value, and generally we don’t use `new Object` to make objects at all.)

> **One-line summary:** `new obj.constructor()` works only while the prototype still carries a correct `constructor` reference — overwrite the prototype without restoring it and you silently get `new Object` instead.