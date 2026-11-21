# Prototypal inheritance

> Source: [https://javascript.info/prototype-inheritance](https://javascript.info/prototype-inheritance)

<!-- fetched: 2026-09-14 -->

In programming, a common wish is: take something that already exists and extend it.

For instance, we have a `user` object with its properties and methods, and we want `admin` and `guest` — same thing, small tweaks. Reuse what `user` has, don't copy its methods, just build a new object on top of it.

*Prototypal inheritance* is the language feature that does exactly this. Think of a child learning from parents: no need to rewrite the textbook, just "borrow" the parents' knowledge and add your own.

## [[[Prototype]]](#prototype)

This section explains what a prototype is and where JavaScript "borrows" properties from. It is the foundation for the whole chapter, so read it carefully.

In JavaScript, objects have a special hidden property `[[Prototype]]` (as named in the specification). Its value is `null` or a reference to another object. That object is called "a prototype". Think of it as the object's emergency contact list — when it lacks something, it calls up and asks to borrow:

![](/article/prototype-inheritance/object-prototype-empty.svg)

When we read a property from `object` and it's missing, JavaScript automatically takes it from the prototype. In programming, this is called "prototypal inheritance". Many examples of this are coming soon, plus cooler language features built on top of it.

The property `[[Prototype]]` is internal and hidden. But there are many ways to set it.

The most familiar one is the special name `__proto__`, like this:

```
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};

rabbit.__proto__ = animal; // sets rabbit.[[Prototype]] = animal
```

Now if we read a property from `rabbit` and it's missing, JavaScript automatically takes it from `animal`.

For instance:

```
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};

rabbit.__proto__ = animal; // (*)

// we can find both properties in rabbit now:
alert( rabbit.eats ); // true (**)
alert( rabbit.jumps ); // true
```

Here the line `(*)` sets `animal` as the prototype of `rabbit`.

Then `alert` tries to read `rabbit.eats` at line `(**)`. It's not in `rabbit`, so JavaScript follows the `[[Prototype]]` reference and finds it in `animal` (looking from the bottom up):

![](/article/prototype-inheritance/proto-animal-rabbit.svg)

Here we can say that "`animal` is the prototype of `rabbit`" or "`rabbit` prototypically inherits from `animal`".

So if `animal` has many useful properties and methods, `rabbit` can use them all right away. Such properties are called "inherited".

If `animal` has a method, `rabbit` can call it as if it were its own:

```
let animal = {
  eats: true,
  walk() {
    alert("Animal walk");
  }
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

// walk is taken from the prototype
rabbit.walk(); // Animal walk
```

The method is automatically taken from the prototype, like this:

![](/article/prototype-inheritance/proto-animal-rabbit-walk.svg)

The prototype chain can be longer. Picture a staircase with many floors: missing something? Climb one floor up and look:

```
let animal = {
  eats: true,
  walk() {
    alert("Animal walk");
  }
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

let longEar = {
  earLength: 10,
  __proto__: rabbit
};

// walk is taken from the prototype chain
longEar.walk(); // Animal walk
alert(longEar.jumps); // true (from rabbit)
```

![](/article/prototype-inheritance/proto-animal-rabbit-chain.svg)

Now if we read something from `longEar` and it's missing, JavaScript looks in `rabbit` first, then in `animal`.

There are only two limitations:

1. References can't go in circles. Assign `__proto__` in a circle and JavaScript throws an error.
2. `__proto__` accepts only an object or `null`. Other types are ignored.

This may be obvious, but still worth saying: there can be only one `[[Prototype]]`. An object may not inherit from two others — just like a child has one pair of biological parents to "borrow" from.

`__proto__` is a historical getter/setter for `[[Prototype]]`

A common mistake of novice developers: not knowing the difference between these two.

Please note that `__proto__` is *not the same* as the internal `[[Prototype]]` property. It's a getter/setter for `[[Prototype]]`. Think of a lock and a room: `__proto__` is the lock to open it, `[[Prototype]]` is the actual room. Later we'll see situations where this matters. For now, just keep it in mind.

The `__proto__` property is a bit outdated. It exists for historical reasons. Modern JavaScript suggests using `Object.getPrototypeOf/Object.setPrototypeOf` to get/set the prototype. We'll cover these functions later.

By the specification, only browsers must support `__proto__`. In fact, all environments including server-side support it, so we're quite safe using it.

As the `__proto__` notation is more intuitively obvious, we use it in the examples.

> **One-line summary:** every object has one hidden `[[Prototype]]` pointing to its "prototype"; when a property is missing, JavaScript automatically climbs up to look there.

## [Writing doesn’t use prototype](#writing-doesn-t-use-prototype)

This section answers a question that trips people up: do write and delete operations touch the prototype? They don't — and knowing this saves you from surprises later.

The prototype is only used for reading properties.

Write/delete operations work directly with the object.

In the example below, we assign its own `walk` method to `rabbit`:

```
let animal = {
  eats: true,
  walk() {
    /* this method won't be used by rabbit */
  }
};

let rabbit = {
  __proto__: animal
};

rabbit.walk = function() {
  alert("Rabbit! Bounce-bounce!");
};

rabbit.walk(); // Rabbit! Bounce-bounce!
```

From now on, `rabbit.walk()` finds the method right in the object and executes it, without using the prototype:

![](/article/prototype-inheritance/proto-animal-rabbit-walk-2.svg)

Accessor properties are an exception. Assignment is handled by a setter function. So writing to such a property is actually the same as calling a function.

For that reason `admin.fullName` works correctly in the code below:

```
let user = {
  name: "John",
  surname: "Smith",

  set fullName(value) {
    [this.name, this.surname] = value.split(" ");
  },

  get fullName() {
    return `${this.name} ${this.surname}`;
  }
};

let admin = {
  __proto__: user,
  isAdmin: true
};

alert(admin.fullName); // John Smith (*)

// setter triggers!
admin.fullName = "Alice Cooper"; // (**)

alert(admin.fullName); // Alice Cooper, state of admin modified
alert(user.fullName); // John Smith, state of user protected
```

Here in the line `(*)` the property `admin.fullName` has a getter in the prototype `user`, so the getter is called. And in the line `(**)` the property has a setter in the prototype, so the setter is called.

> **One-line summary:** write/delete always act on the object itself; only reading climbs up to the prototype (except properties with a setter).

## [The value of “this”](#the-value-of-this)

This section clears up the most confusing point of prototypal inheritance: when a method borrowed from the prototype runs, who is `this`?

An interesting question may arise in the example above: what's the value of `this` inside `set fullName(value)`? Are `this.name` and `this.surname` written into `user` or `admin`?

The answer is simple: `this` is not affected by prototypes at all.

**No matter where the method is found: in an object or its prototype. In a method call, `this` is always the object before the dot.**

So the setter call `admin.fullName=` uses `admin` as `this`, not `user`.

This is super-important. We may have a big object with many methods, and small objects inheriting from it. When the small objects run the inherited methods, they modify only their own state, never the big object's. Like several cooks sharing one cookbook: everyone cooks their own dish, and ingredients go into their own pot.

For instance, here `animal` acts as a "method storage", and `rabbit` borrows from it.

The call `rabbit.sleep()` sets `this.isSleeping` on the `rabbit` object:

```
// animal has methods
let animal = {
  walk() {
    if (!this.isSleeping) {
      alert(`I walk`);
    }
  },
  sleep() {
    this.isSleeping = true;
  }
};

let rabbit = {
  name: "White Rabbit",
  __proto__: animal
};

// modifies rabbit.isSleeping
rabbit.sleep();

alert(rabbit.isSleeping); // true
alert(animal.isSleeping); // undefined (no such property in the prototype)
```

The resulting picture looks like this:

![](/article/prototype-inheritance/proto-animal-rabbit-walk-3.svg)

If we had other objects, like `bird`, `snake`, etc., inheriting from `animal`, they would also get access to the methods of `animal`. But `this` in each method call would be the object before the dot at call-time, not `animal`. So data written into `this` lands in those objects.

As a result, methods are shared, but the object state is not.

> **One-line summary:** no matter where a method was borrowed from, `this` is still the object before the dot — so methods are shared while data stays separate.

## [for…in loop](#for-in-loop)

This section shows how far `for..in` reaches — with a small surprise waiting at the end.

The `for..in` loop iterates over inherited properties too.

For instance:

```
let animal = {
  eats: true
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

// Object.keys only returns own keys
alert(Object.keys(rabbit)); // jumps

// for..in loops over both own and inherited keys
for(let prop in rabbit) alert(prop); // jumps, then eats
```

If that's not what we want, and we'd like to exclude inherited properties, there's a built-in method [obj.hasOwnProperty(key)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty): it returns `true` if `obj` has its *own* (not inherited) property named `key`.

So we can filter out inherited properties (or do something else with them):

```
let animal = {
  eats: true
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

for(let prop in rabbit) {
  let isOwn = rabbit.hasOwnProperty(prop);

  if (isOwn) {
    alert(`Our: ${prop}`); // Our: jumps
  } else {
    alert(`Inherited: ${prop}`); // Inherited: eats
  }
}
```

Here is the inheritance chain: `rabbit` inherits from `animal`, `animal` inherits from `Object.prototype` (because `animal` is a literal object `{...}`, that's the default), and then `null` above it:

![](/article/prototype-inheritance/rabbit-animal-object.svg)

Note one funny thing. Where does the method `rabbit.hasOwnProperty` come from? We did not define it. Looking at the chain, it's provided by `Object.prototype.hasOwnProperty`. In other words, it's inherited too.

…But why doesn't `hasOwnProperty` show up in the `for..in` loop, while `eats` and `jumps` do, if `for..in` lists inherited properties?

The answer is simple: it's not enumerable. Just like all other properties of `Object.prototype`, it has the `enumerable:false` flag. And `for..in` only lists enumerable properties. That's why it and the rest of the `Object.prototype` properties slip through the net.

Almost all other key/value-getting methods ignore inherited properties

Other methods like `Object.keys`, `Object.values` and so on all ignore inherited properties.

They only operate on the object itself. Properties from the prototype are *not* taken into account.

> **One-line summary:** `for..in` lists both own and inherited properties (except hidden ones), while `Object.keys/values` count only own properties.

## [Summary](#summary)

- In JavaScript, all objects have a hidden `[[Prototype]]` property that's either another object or `null`.
- We can use `obj.__proto__` to access it (a historical getter/setter; other ways are coming soon).
- The object referenced by `[[Prototype]]` is called a "prototype".
- When a property or method is missing, JavaScript tries to find it in the prototype.
- Write/delete operations act directly on the object, they don't use the prototype (assuming it's a data property, not a setter).
- If we call `obj.method()` and the `method` is taken from the prototype, `this` still references `obj`. So methods always work with the current object, even when inherited.
- The `for..in` loop iterates over both own and inherited properties. All other key/value-getting methods only operate on the object itself.

> **One-line summary:** prototypal inheritance = when reading something that's missing, climb the prototype chain to find it; when writing, always write to the object itself.

---

---

## Tasks

## [Tasks](#tasks)

### [Working with prototype](#working-with-prototype)

importance: 5

This code creates a pair of objects, then modifies them.

Question: which values are shown in the process?

```
let animal = {
  jumps: null
};
let rabbit = {
  __proto__: animal,
  jumps: true
};

alert( rabbit.jumps ); // ? (1)

delete rabbit.jumps;

alert( rabbit.jumps ); // ? (2)

delete animal.jumps;

alert( rabbit.jumps ); // ? (3)
```

There should be 3 answers.

solution

1. `true`, taken from `rabbit`.
2. `null`, taken from `animal`.
3. `undefined`, there's no such property any more.

> **One-line summary:** a missing read climbs to the prototype; every delete shortens the path until nothing is left.

### [Searching algorithm](#searching-algorithm)

importance: 5

The task has two parts.

Given the following objects:

```
let head = {
  glasses: 1
};

let table = {
  pen: 3
};

let bed = {
  sheet: 1,
  pillow: 2
};

let pockets = {
  money: 2000
};
```

1. Use `__proto__` to assign prototypes so that any property lookup follows the path: `pockets` → `bed` → `table` → `head`. For instance, `pockets.pen` should be `3` (found in `table`), and `bed.glasses` should be `1` (found in `head`).
2. Answer: is it faster to get `glasses` as `pockets.glasses` or `head.glasses`? Benchmark if needed.

solution

1. Add `__proto__` like this:

   ```
   let head = {
     glasses: 1
   };

   let table = {
     pen: 3,
     __proto__: head
   };

   let bed = {
     sheet: 1,
     pillow: 2,
     __proto__: table
   };

   let pockets = {
     money: 2000,
     __proto__: bed
   };

   alert( pockets.pen ); // 3
   alert( bed.glasses ); // 1
   alert( table.money ); // undefined
   ```
2. In modern engines, performance-wise, there's no difference between taking a property from an object or from its prototype. Engines remember where the property was found and reuse it next time.

   For instance, for `pockets.glasses` they remember where they found `glasses` (in `head`), and next time they search right there. They are also smart enough to update internal caches if something changes, so the optimization is safe.

> **One-line summary:** link prototypes in any order with `__proto__`; lookup speed is already optimized by the engine, so it's nearly the same.

### [Where does it write?](#where-does-it-write)

importance: 5

We have `rabbit` inheriting from `animal`.

If we call `rabbit.eat()`, which object receives the `full` property: `animal` or `rabbit`?

```
let animal = {
  eat() {
    this.full = true;
  }
};

let rabbit = {
  __proto__: animal
};

rabbit.eat();
```

solution

**The answer: `rabbit`.**

Because `this` is the object before the dot, `rabbit.eat()` modifies `rabbit`.

Property lookup and execution are two different things.

The method `rabbit.eat` is first found in the prototype, then executed with `this=rabbit`.

> **One-line summary:** the method is looked up in the prototype, but `this` stays the object before the dot — so `rabbit` gets the data.

### [Why are both hamsters full?](#why-are-both-hamsters-full)

importance: 5

We have two hamsters: `speedy` and `lazy`, both inheriting from the shared `hamster` object.

Feed one, and the other is full too. Why? And how do we fix it?

```
let hamster = {
  stomach: [],

  eat(food) {
    this.stomach.push(food);
  }
};

let speedy = {
  __proto__: hamster
};

let lazy = {
  __proto__: hamster
};

// This one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// This one also has it, why? fix please.
alert( lazy.stomach ); // apple
```

solution

Let's look closely at what happens in the call `speedy.eat("apple")`.

1. The method `speedy.eat` is found in the prototype (`=hamster`), then executed with `this=speedy` (the object before the dot).
2. Then `this.stomach.push()` needs to find the `stomach` property and call `push` on it. It looks for `stomach` in `this` (`=speedy`) but finds nothing.
3. So it follows the prototype chain and finds `stomach` in `hamster`.
4. Then it calls `push` on it, adding the food into *the stomach of the prototype*.

In other words, the whole hamster family shares a single stomach!

Both for `lazy.stomach.push(...)` and `speedy.stomach.push()`, the property `stomach` is found in the prototype (it's not in the object itself), then the new data is pushed there.

Note that this doesn't happen with a simple assignment `this.stomach=`:

```
let hamster = {
  stomach: [],

  eat(food) {
    // assign to this.stomach instead of this.stomach.push
    this.stomach = [food];
  }
};

let speedy = {
   __proto__: hamster
};

let lazy = {
  __proto__: hamster
};

// Speedy one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// Lazy one's stomach is empty
alert( lazy.stomach ); // <nothing>
```

Now all works fine, because `this.stomach=` does not perform a lookup of `stomach`. The value is written directly into the `this` object.

We can also dodge the problem entirely by giving each hamster their own stomach:

```
let hamster = {
  stomach: [],

  eat(food) {
    this.stomach.push(food);
  }
};

let speedy = {
  __proto__: hamster,
  stomach: []
};

let lazy = {
  __proto__: hamster,
  stomach: []
};

// Speedy one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// Lazy one's stomach is empty
alert( lazy.stomach ); // <nothing>
```

And here's the general rule: any property describing the state of a specific object, like `stomach` above, should be written into that object. That prevents such problems.

> **One-line summary:** the shared stomach happens because `stomach` lives on the prototype; give each object its own state.