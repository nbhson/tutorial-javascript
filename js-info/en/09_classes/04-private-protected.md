# Private and protected properties and methods

> Source: [https://javascript.info/private-protected-properties-methods](https://javascript.info/private-protected-properties-methods)

<!-- fetched: 2026-09-14 -->

One of the most important principles of object oriented programming: delimiting internal interface from the external one.

This section explains that principle. It matters in anything more complex than a "hello world" app. Without it, code tangles up like wires behind an old TV.

To understand this, let's step away from the screen and look at the real world.

The devices we use every day are quite complex. But because the inside is separated from the outside, we use them without trouble.

## [A real-life example](#a-real-life-example)

This section uses a coffee machine as the example. You'll see why "hiding the insides" makes a device easy to use.

For instance, a coffee machine. Simple from outside: a button, a display, a few holes… And, surely, the result – great coffee! :)

![](/article/private-protected-properties-methods/coffee.jpg)

But inside… (a picture from the repair manual)

![](/article/private-protected-properties-methods/coffee-inside.jpg)

A lot of details. But we can use it without knowing anything.

Coffee machines are quite reliable, aren't they? We can use one for years. Only when something breaks do we bring it for repairs.

The secret of that reliability and simplicity: all details are well-tuned and *hidden* inside.

If we remove the protective cover, using the machine becomes much more complex (where to press?). And dangerous (it can electrocute).

In programming, objects are like coffee machines, as we'll see.

The difference: to hide inner details we use not a protective cover, but special syntax of the language and conventions.

> **One-line summary:** A device works well because its insides are sealed away — good code should seal its insides the same way.

## [Internal and external interface](#internal-and-external-interface)

This section defines the two key terms: internal interface and external interface. Grasp these two and everything after gets easy.

In object-oriented programming, properties and methods are split into two groups:

- *Internal interface* – methods and properties, accessible from other methods of the class, but not from the outside.
- *External interface* – methods and properties, accessible also from outside the class.

Think of a restaurant: the external interface is the front counter, the internal interface is the kitchen and storage in the back. Customers only get to the counter.

Continuing the coffee machine analogy – what's hidden inside: a boiler tube, heating element, and so on – is its internal interface.

The internal interface makes the object work; its details use each other. For instance, a boiler tube is attached to the heating element.

From the outside, the coffee machine is closed by the protective cover. No one can reach those parts. Details are hidden and inaccessible. We use its features via the external interface.

So, all we need to use an object is to know its external interface. We may be completely unaware how it works inside. That's great — like driving a car without knowing how the engine burns fuel.

That was a general introduction.

In JavaScript, there are two types of object fields (properties and methods):

- Public: accessible from anywhere. They comprise the external interface. So far we've only used public properties and methods.
- Private: accessible only from inside the class. These are for the internal interface.

Many other languages also have "protected" fields: accessible only from inside the class and from classes extending it. Like private, but with access granted to inheriting classes. They are also useful for the internal interface. They are, in a sense, more widespread than private ones, because we usually want inheriting classes to gain access.

Protected fields are not implemented in JavaScript on the language level. But they are very convenient in practice, so they are emulated.

Now we'll make a coffee machine in JavaScript with all these types of properties. A real coffee machine has a lot of details; we won't model them to stay simple (though we could).

> **One-line summary:** The internal interface is the "sealed inside", the external interface is the "usable outside" — and code should keep the two clearly apart.

## [Protecting “waterAmount”](#protecting-wateramount)

This section shows how to "seal the cover" on a property using the underscore `_` convention. The goal: nobody can set the water amount below zero.

Let's make a simple coffee machine class first:

```
class CoffeeMachine {
  waterAmount = 0; // the amount of water inside

  constructor(power) {
    this.power = power;
    alert( `Created a coffee-machine, power: ${power}` );
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

// add water
coffeeMachine.waterAmount = 200;
```

Right now the properties `waterAmount` and `power` are public. We can easily get/set them from the outside to any value. Like a fridge with no lock: anyone opens it and puts anything in.

Let's change the `waterAmount` property to protected to have more control over it. For instance, we don't want anyone to set it below zero.

**Protected properties are usually prefixed with an underscore `_`.**

The language does not enforce this. But programmers share a well-known convention: such properties and methods should not be accessed from the outside. Think of a "do not open" sticker on the cover — it doesn't lock anything, but everyone understands.

So our property will be called `_waterAmount`:

```
class CoffeeMachine {
  _waterAmount = 0;

  set waterAmount(value) {
    if (value < 0) {
      value = 0;
    }
    this._waterAmount = value;
  }

  get waterAmount() {
    return this._waterAmount;
  }

  constructor(power) {
    this._power = power;
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

// add water
coffeeMachine.waterAmount = -10; // _waterAmount will become 0, not -10
```

Now the access is under control, so setting the water amount below zero becomes impossible.

> **One-line summary:** Prefix the property with `_` and expose a getter/setter — that's the protected way to "put the cover back on".

## [Read-only “power”](#read-only-power)

This section explains how to make a property read-only. Some values should be set once, at creation time, and never touched again.

For the `power` property, let's make it read-only. A coffee machine is a perfect case: power never changes, just like the value printed on a banknote.

To do so, we only need to make a getter, but not the setter:

```
class CoffeeMachine {
  // ...

  constructor(power) {
    this._power = power;
  }

  get power() {
    return this._power;
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

alert(`Power is: ${coffeeMachine.power}W`); // Power is: 100W

coffeeMachine.power = 25; // Error (no setter)
```

Getter/setter functions

Here we used getter/setter syntax.

But most of the time `get.../set...` functions are preferred, like this:

```
class CoffeeMachine {
  _waterAmount = 0;

  setWaterAmount(value) {
    if (value < 0) value = 0;
    this._waterAmount = value;
  }

  getWaterAmount() {
    return this._waterAmount;
  }
}

new CoffeeMachine().setWaterAmount(100);
```

That looks a bit longer, but functions are more flexible. They can accept multiple arguments (even if we don't need them right now). Like ordering through a waiter: "less sugar, extra ice" is fine, while a vending machine only offers preset buttons.

On the other hand, get/set syntax is shorter. So ultimately there's no strict rule — it's up to you to decide.

Protected fields are inherited

If we inherit `class MegaMachine extends CoffeeMachine`, then nothing prevents us from accessing `this._waterAmount` or `this._power` from the methods of the new class.

So protected fields are naturally inheritable. Unlike private ones that we'll see below.

> **One-line summary:** A getter without a setter makes a property read-only, and protected fields stay accessible from inheriting classes.

## [Private “#waterLimit”](#private-waterlimit)

This section introduces real private fields with `#`. Think of them as a safe with a real lock, unlike `_`, which is just a sticker.

A recent addition

This is a recent addition to the language.
Not supported in JavaScript engines, or supported partially yet, requires [polyfilling](https://javascript.info/polyfills).

There's a finished JavaScript proposal, almost in the standard, that provides language-level support for private properties and methods.

Privates should start with `#`. They are only accessible from inside the class.

For instance, here's a private `#waterLimit` property and the water-checking private method `#fixWaterAmount`:

```
class CoffeeMachine {
  #waterLimit = 200;

  #fixWaterAmount(value) {
    if (value < 0) return 0;
    if (value > this.#waterLimit) return this.#waterLimit;
  }

  setWaterAmount(value) {
    this.#waterLimit = this.#fixWaterAmount(value);
  }

}

let coffeeMachine = new CoffeeMachine();

// can't access privates from outside of the class
coffeeMachine.#fixWaterAmount(123); // Error
coffeeMachine.#waterLimit = 1000; // Error
```

On the language level, `#` is a special sign that the field is private. We can't access it from outside or from inheriting classes.

Private fields do not conflict with public ones. We can have both private `#waterAmount` and public `waterAmount` fields at the same time. Like a house with a front door and a back door: two names, no clash.

For instance, let's make `waterAmount` an accessor for `#waterAmount`:

```
class CoffeeMachine {

  #waterAmount = 0;

  get waterAmount() {
    return this.#waterAmount;
  }

  set waterAmount(value) {
    if (value < 0) value = 0;
    this.#waterAmount = value;
  }
}

let machine = new CoffeeMachine();

machine.waterAmount = 100;
alert(machine.#waterAmount); // Error
```

Unlike protected ones, private fields are enforced by the language itself. That's a good thing. The "do not open" sticker has become a real lock.

But if we inherit from `CoffeeMachine`, then we'll have no direct access to `#waterAmount`. We'll need to rely on the `waterAmount` getter/setter — like a customer asking staff to fetch something from the storeroom instead of walking in:

```
class MegaCoffeeMachine extends CoffeeMachine {
  method() {
    alert( this.#waterAmount ); // Error: can only access from CoffeeMachine
  }
}
```

In many scenarios such limitation is too severe. If we extend a `CoffeeMachine`, we may have legitimate reasons to access its internals. That's why protected fields are used more often, even though they are not supported by the language syntax.

Private fields are not available as this[name]

Private fields are special.

As we know, usually we can access fields using `this[name]`:

```
class User {
  ...
  sayHi() {
    let fieldName = "name";
    alert(`Hello, ${this[fieldName]}`);
  }
}
```

With private fields that's impossible: `this['#name']` doesn't work. That's a deliberate syntax limitation to ensure privacy. Like a safe with no spare key at all.

> **One-line summary:** The `#` prefix creates truly private fields enforced by the language, but they're so strict that protected `_` fields remain the more popular choice.

## [Summary](#summary)

This section wraps up the whole idea of private and protected.

In terms of OOP, delimiting of the internal interface from the external one is called [encapsulation](https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)). In plain words: "put the cover on" so outsiders only touch the allowed parts.

It gives the following benefits:

Protection for users, so that they don’t shoot themselves in the foot
:   Imagine, there's a team of developers using a coffee machine. It was made by the "Best CoffeeMachine" company, and works fine, but a protective cover was removed. So the internal interface is exposed.

    All developers are civilized – they use the coffee machine as intended. But one of them, John, decided that he's the smartest one, and made some tweaks in the coffee machine internals. So the coffee machine failed two days later.

    That's surely not John's fault, but rather the person who removed the protective cover and let John do his manipulations.

    The same in programming. If a user of a class changes things not intended to be changed from the outside – the consequences are unpredictable.

Supportable
:   Programming is more complex than a real-life coffee machine in one way: we don't just buy the code once. The code constantly undergoes development and improvement.

    **If we strictly delimit the internal interface, then the developer of the class can freely change its internal properties and methods, even without informing the users.**

    If you're a developer of such a class, it's great to know that private methods can be safely renamed. Their parameters can be changed, and even removed, because no external code depends on them. Like rearranging your own storeroom: only you hold the key, so arrange it however you like.

    For users, when a new version comes out, it may be a total overhaul internally, but still simple to upgrade if the external interface is the same.

Hiding complexity
:   People adore using things that are simple. At least from outside. What's inside is a different thing.

    Programmers are not an exception.

    **It's always convenient when implementation details are hidden, and a simple, well-documented external interface is available.**

To hide an internal interface we use either protected or private properties:

- Protected fields start with `_`. That's a well-known convention, not enforced at the language level. Programmers should only access a field starting with `_` from its class and classes inheriting from it.
- Private fields start with `#`. JavaScript makes sure we can only access those from inside the class.

Right now, private fields are not well-supported among browsers, but can be polyfilled.

> **One-line summary:** Encapsulation protects users, keeps code maintainable, and hides complexity — use `_` for protected and `#` for private.