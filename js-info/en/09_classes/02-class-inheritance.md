# Class inheritance

> Source: [https://javascript.info/class-inheritance](https://javascript.info/class-inheritance)

<!-- fetched: 2026-09-14 -->

Class inheritance means one class borrows everything from another class. Think of a family recipe. The child dish keeps every ingredient of the parent dish, then adds its own twist.

Why do we care? Because you don’t rewrite code you already have. You build new functionality on top of the existing, like adding a new floor on a finished house.

> **One-line summary:** Inheritance lets a child class reuse all the parent class’s features, then add its own.

## [The “extends” keyword](#the-extends-keyword)

This section shows how `extends` works — the keyword that links a child class to a parent. Let’s say we have class `Animal`:

```
class Animal {
  constructor(name) {
    this.speed = 0;
    this.name = name;
  }
  run(speed) {
    this.speed = speed;
    alert(`${this.name} runs with speed ${this.speed}.`);
  }
  stop() {
    this.speed = 0;
    alert(`${this.name} stands still.`);
  }
}

let animal = new Animal("My animal");
```

Here’s how we can represent `animal` object and `Animal` class graphically:

![](/article/class-inheritance/rabbit-animal-independent-animal.svg)

…And we would like to create another `class Rabbit`.

Rabbits are animals. So `Rabbit` should reuse `Animal`: every rabbit must be able to run and stop, like any “generic” animal.

The keyword for this is `extends`. The line `class Child extends Parent` works like a birth certificate: it officially names the parent. The child gets the parent’s methods without copying them.

Let’s create `class Rabbit` that inherits from `Animal`:

```
class Rabbit extends Animal {
  hide() {
    alert(`${this.name} hides!`);
  }
}

let rabbit = new Rabbit("White Rabbit");

rabbit.run(5); // White Rabbit runs with speed 5.
rabbit.hide(); // White Rabbit hides!
```

A `Rabbit` object can use both kinds of methods: its own, like `rabbit.hide()`, and borrowed ones, like `rabbit.run()`.

How does that work under the hood? `extends` uses the good old prototype mechanics. It sets `Rabbit.prototype.[[Prototype]]` to `Animal.prototype`. Think of it as a chain of requests: if a method is not found in `Rabbit.prototype`, JavaScript asks `Animal.prototype`. Like asking mom for the scissors when they’re not in your room.

![](/article/class-inheritance/animal-rabbit-extends.svg)

For instance, to find `rabbit.run` method, the engine checks (bottom-up on the picture):

1. The `rabbit` object (has no `run`).
2. Its prototype, that is `Rabbit.prototype` (has `hide`, but not `run`).
3. Its prototype, that is (due to `extends`) `Animal.prototype`, that finally has the `run` method.

JavaScript itself uses this trick. As we can recall from the chapter [Native prototypes](/native-prototypes), `Date.prototype.[[Prototype]]` is `Object.prototype`. That’s why dates have access to generic object methods.

Any expression is allowed after `extends`

Here’s a small power-up: after `extends` you can put not just a class name, but any expression.

For instance, a function call that generates the parent class:

```
function f(phrase) {
  return class {
    sayHi() { alert(phrase); }
  };
}

class User extends f("Hello") {}

new User().sayHi(); // Hello
```

Here `class User` inherits from the result of `f("Hello")`.

Why would anyone do that? Some advanced patterns build classes on the fly, depending on conditions. `extends` accepts whatever those functions produce.

> **One-line summary:** `extends` wires the child to the parent through prototypes, so missing methods are found on the parent.

## [Overriding a method](#overriding-a-method)

This section is about replacing parent methods with your own — “overriding”. By default, methods missing from `class Rabbit` are taken “as is” from `class Animal`.

But if we write our own `stop()` in `Rabbit`, our version wins. The parent’s copy stays on the shelf:

```
class Rabbit extends Animal {
  stop() {
    // ...now this will be used for rabbit.stop()
    // instead of stop() from class Animal
  }
}
```

Often we don’t want to throw the parent method away. We want to tweak it: run our part, and run the parent’s part too. Like reheating mom’s soup, then adding your own spices.

For that, classes give us the `"super"` keyword.

- `super.method(...)` calls a parent method.
- `super(...)` calls a parent constructor (inside our constructor only).

For instance, let our rabbit autohide when stopped:

```
class Animal {

  constructor(name) {
    this.speed = 0;
    this.name = name;
  }

  run(speed) {
    this.speed = speed;
    alert(`${this.name} runs with speed ${this.speed}.`);
  }

  stop() {
    this.speed = 0;
    alert(`${this.name} stands still.`);
  }

}

class Rabbit extends Animal {
  hide() {
    alert(`${this.name} hides!`);
  }

  stop() {
    super.stop(); // call parent stop
    this.hide(); // and then hide
  }
}

let rabbit = new Rabbit("White Rabbit");

rabbit.run(5); // White Rabbit runs with speed 5.
rabbit.stop(); // White Rabbit stands still. White Rabbit hides!
```

Now `Rabbit` has the `stop` method that calls the parent `super.stop()` in the process.

Arrow functions have no `super`

Quick heads-up: as the chapter [Arrow functions revisited](/arrow-functions) mentioned, arrow functions have no `super` of their own.

If you write `super` inside one, it’s taken from the outer function. For instance:

```
class Rabbit extends Animal {
  stop() {
    setTimeout(() => super.stop(), 1000); // call parent stop after 1sec
  }
}
```

The `super` inside the arrow function is simply the `super` of `stop()`. So it works. A “regular” function here would fail with an error, because it has no `super` at all.

```
// Unexpected super
setTimeout(function() { super.stop() }, 1000);
```

## [Overriding constructor](#overriding-constructor)

Overriding a constructor is trickier. A constructor is the “setup crew” that runs when `new` creates an object.

Until now, `Rabbit` did not have its own `constructor`.

According to the [specification](https://tc39.github.io/ecma262/#sec-runtime-semantics-classdefinitionevaluation), if a class extends another class and has no `constructor`, then the following “empty” `constructor` is generated:

```
class Rabbit extends Animal {
  // generated for extending classes without own constructors
  constructor(...args) {
    super(...args);
  }
}
```

This generated constructor just passes all arguments to the parent constructor. JavaScript writes it for us when we don’t.

Now let’s add a custom constructor to `Rabbit`. It will set the `earLength` in addition to `name`:

```
class Animal {
  constructor(name) {
    this.speed = 0;
    this.name = name;
  }
  // ...
}

class Rabbit extends Animal {

  constructor(name, earLength) {
    this.speed = 0;
    this.name = name;
    this.earLength = earLength;
  }

  // ...
}

// Doesn't work!
let rabbit = new Rabbit("White Rabbit", 10); // Error: this is not defined.
```

Whoops! An error, and now we can’t create rabbits. What went wrong?

The short answer is:

- **Constructors in inheriting classes must call `super(...)`, and (!) do it before using `this`.**

Sounds strange? Here’s the plain-language version.

In JavaScript, a constructor of an inheriting class is special. It’s called a “derived constructor”, and it carries an internal label: `[[ConstructorKind]]:"derived"`.

That label changes what `new` does.

- With a regular function, `new` creates an empty object and assigns it to `this`.
- With a derived constructor, that step is skipped. The parent constructor is expected to do it.

So a derived constructor must call `super` to run the parent constructor. Otherwise no object is created for `this`, and we get an error. Like moving into a sublet flat: you can’t arrange furniture before the landlord hands over the keys.

For the `Rabbit` constructor to work, it needs to call `super()` before using `this`, like here:

```
class Animal {

  constructor(name) {
    this.speed = 0;
    this.name = name;
  }

  // ...
}

class Rabbit extends Animal {

  constructor(name, earLength) {
    super(name);
    this.earLength = earLength;
  }

  // ...
}

// now fine
let rabbit = new Rabbit("White Rabbit", 10);
alert(rabbit.name); // White Rabbit
alert(rabbit.earLength); // 10
```

### [Overriding class fields: a tricky note](#overriding-class-fields-a-tricky-note)

Advanced note

This note assumes some experience with classes, maybe from other programming languages.

It gives deeper insight, and explains a behavior that can cause rare bugs.

If it feels hard, just read on and come back later.

We can override not only methods, but also class fields.

But watch out: accessing an overridden field inside a parent constructor behaves in a surprising way, unlike most other languages.

Consider this example:

```
class Animal {
  name = 'animal';

  constructor() {
    alert(this.name); // (*)
  }
}

class Rabbit extends Animal {
  name = 'rabbit';
}

new Animal(); // animal
new Rabbit(); // animal
```

Here, class `Rabbit` extends `Animal` and overrides the `name` field with its own value.

`Rabbit` has no own constructor, so the `Animal` constructor runs.

Here’s the surprise: for both `new Animal()` and `new Rabbit()`, the `alert` at line `(*)` shows `animal`.

**In other words, the parent constructor always uses its own field value, not the overridden one.**

What’s odd about that?

Compare it with methods, and the difference clicks.

Here’s the same code, but instead of the `this.name` field we call a `this.showName()` method:

```
class Animal {
  showName() {  // instead of this.name = 'animal'
    alert('animal');
  }

  constructor() {
    this.showName(); // instead of alert(this.name);
  }
}

class Rabbit extends Animal {
  showName() {
    alert('rabbit');
  }
}

new Animal(); // animal
new Rabbit(); // rabbit
```

Note the output: it’s different now.

And that’s what we naturally expect. When the parent constructor runs inside the derived class, it uses the overridden method.

…But fields don’t work that way. As said, the parent constructor always uses the parent field.

Why the difference?

The reason is the field initialization order. A class field is initialized:

- Before the constructor, for a base class (one that extends nothing),
- Immediately after `super()`, for a derived class.

In our case, `Rabbit` is the derived class, and it has no `constructor()`. As said before, that’s the same as an empty constructor with only `super(...args)`.

So `new Rabbit()` first calls `super()`, which runs the parent constructor. Only after that are `Rabbit`’s fields initialized. At parent-constructor time, no `Rabbit` fields exist yet, so the `Animal` field is used.

This fields-vs-methods quirk is specific to JavaScript.

Luckily, it only bites when an overridden field is used in the parent constructor. Then the cause can be hard to spot, which is why we cover it here.

If it becomes a problem, use methods or getters/setters instead of fields.

> **One-line summary:** A derived constructor must call `super()` before touching `this`, because the parent constructor creates the object.

## [Super: internals, [[HomeObject]]](#super-internals-homeobject)

Advanced information

Reading the tutorial for the first time? You may skip this section.

It’s about the internal machinery behind inheritance and `super`.

Let’s peek under the hood of `super`. Some interesting things are waiting there.

First, a shocking claim: based on everything we know so far, `super` shouldn’t be able to work at all!

Really. Ask yourself: how should it technically work? When an object method runs, it gets the current object as `this`. If we call `super.method()`, the engine must take `method` from the prototype of the current object. But how?

Looks simple, but it isn’t. The engine knows `this`, so it could fetch the parent method as `this.__proto__.method`. Sadly, this “naive” solution breaks.

Let’s demonstrate the problem, using plain objects for simplicity.

Feel free to skip ahead to the `[[HomeObject]]` subsection. Skipping won’t hurt. Or stay and see things in depth.

In the example below, `rabbit.__proto__ = animal`. Now let’s try: in `rabbit.eat()` we’ll call `animal.eat()`, using `this.__proto__`:

```
let animal = {
  name: "Animal",
  eat() {
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  name: "Rabbit",
  eat() {
    // that's how super.eat() could presumably work
    this.__proto__.eat.call(this); // (*)
  }
};

rabbit.eat(); // Rabbit eats.
```

At line `(*)` we take `eat` from the prototype (`animal`) and call it with the current object as context. Note that `.call(this)` matters: a plain `this.__proto__.eat()` would run the parent `eat` with the prototype as `this`, not our object.

In the code above it works as intended: we get the correct `alert`.

Now let’s add one more object to the chain. Watch things break:

```
let animal = {
  name: "Animal",
  eat() {
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  eat() {
    // ...bounce around rabbit-style and call parent (animal) method
    this.__proto__.eat.call(this); // (*)
  }
};

let longEar = {
  __proto__: rabbit,
  eat() {
    // ...do something with long ears and call parent (rabbit) method
    this.__proto__.eat.call(this); // (**)
  }
};

longEar.eat(); // Error: Maximum call stack size exceeded
```

Broken! Calling `longEar.eat()` throws an error.

Trace the call and the cause appears. In both lines `(*)` and `(**)`, `this` is the current object (`longEar`). That’s the key rule: methods always get the current object as `this`, never a prototype.

So in both lines `this.__proto__` is exactly the same: `rabbit`. Both call `rabbit.eat`, never climbing higher. Endless loop.

Here’s the picture:

![](/article/class-inheritance/this-super-loop.svg)

1. Inside `longEar.eat()`, the line `(**)` calls `rabbit.eat` providing it with `this=longEar`.

   ```
   // inside longEar.eat() we have this = longEar
   this.__proto__.eat.call(this) // (**)
   // becomes
   longEar.__proto__.eat.call(this)
   // that is
   rabbit.eat.call(this);
   ```
2. Then in the line `(*)` of `rabbit.eat`, we’d like to pass the call even higher in the chain, but `this=longEar`, so `this.__proto__.eat` is again `rabbit.eat`!

   ```
   // inside rabbit.eat() we also have this = longEar
   this.__proto__.eat.call(this) // (*)
   // becomes
   longEar.__proto__.eat.call(this)
   // or (again)
   rabbit.eat.call(this);
   ```
3. …So `rabbit.eat` calls itself in the endless loop, because it can’t ascend any further.

`this` alone can’t solve this problem.

### [`[[HomeObject]]`](#homeobject)

Here’s the fix: JavaScript gives every method a hidden address tag, `[[HomeObject]]`.

When a function is written as a class or object method, its `[[HomeObject]]` becomes that object.

`super` reads this tag to find the parent prototype and its methods.

Let’s see it work, first with plain objects:

```
let animal = {
  name: "Animal",
  eat() {         // animal.eat.[[HomeObject]] == animal
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  name: "Rabbit",
  eat() {         // rabbit.eat.[[HomeObject]] == rabbit
    super.eat();
  }
};

let longEar = {
  __proto__: rabbit,
  name: "Long Ear",
  eat() {         // longEar.eat.[[HomeObject]] == longEar
    super.eat();
  }
};

// works correctly
longEar.eat();  // Long Ear eats.
```

It works, thanks to `[[HomeObject]]`. A method like `longEar.eat` knows its `[[HomeObject]]` and takes the parent method from that object’s prototype. No `this` involved.

> **One-line summary:** `[[HomeObject]]` is a method’s hidden “home address”; `super` uses it to find the parent method.

### [Methods are not “free”](#methods-are-not-free)

Remember: functions in JavaScript are usually “free agents”, not tied to any object. You can copy them between objects and call them with any `this`.

`[[HomeObject]]` breaks that freedom. Methods remember their home object, and the tag can’t be changed. The bond is forever.

But there’s a loophole: only `super` ever reads `[[HomeObject]]`. A method without `super` stays “free” and safe to copy. With `super`, copying causes trouble.

Here’s a demo of `super` going wrong after a copy:

```
let animal = {
  sayHi() {
    alert(`I'm an animal`);
  }
};

// rabbit inherits from animal
let rabbit = {
  __proto__: animal,
  sayHi() {
    super.sayHi();
  }
};

let plant = {
  sayHi() {
    alert("I'm a plant");
  }
};

// tree inherits from plant
let tree = {
  __proto__: plant,
  sayHi: rabbit.sayHi // (*)
};

tree.sayHi();  // I'm an animal (?!?)
```

A call to `tree.sayHi()` shows “I’m an animal”. Definitely wrong.

The reason is simple:

- In the line `(*)`, the method `tree.sayHi` was copied from `rabbit`. Maybe just to avoid duplication?
- Its `[[HomeObject]]` is still `rabbit`, because it was created there. There’s no way to change it.
- Inside, the code calls `super.sayHi()`. So it goes up from `rabbit` and takes the method from `animal`.

Like a letter dropped in the wrong mailbox: the method still delivers to its old home.

Here’s the diagram:

![](/article/class-inheritance/super-homeobject-wrong.svg)

> **One-line summary:** A method with `super` remembers its original object, so copying it to another object gives wrong results.

### [Methods, not function properties](#methods-not-function-properties)

One fine print: `[[HomeObject]]` is set for methods in classes and in plain objects. But for objects, the method must be written exactly as `method()`, not `"method: function()"`.

For us the difference looks tiny. For JavaScript it’s essential.

In the example below, the non-method syntax is used on purpose. No `[[HomeObject]]` is set, so the inheritance fails:

```
let animal = {
  eat: function() { // intentionally writing like this instead of eat() {...
    // ...
  }
};

let rabbit = {
  __proto__: animal,
  eat: function() {
    super.eat();
  }
};

rabbit.eat();  // Error calling super (because there's no [[HomeObject]])
```

> **One-line summary:** Write object methods as `method() {}`, never as `method: function()`, or `super` will fail.

## [Summary](#summary)

1. To extend a class: `class Child extends Parent`:
   - That means `Child.prototype.__proto__` will be `Parent.prototype`, so methods are inherited.
2. When overriding a constructor:
   - We must call parent constructor as `super()` in `Child` constructor before using `this`.
3. When overriding another method:
   - We can use `super.method()` in a `Child` method to call `Parent` method.
4. Internals:
   - Methods remember their class/object in the internal `[[HomeObject]]` property. That’s how `super` resolves parent methods.
   - So it’s not safe to copy a method with `super` from one object to another.

Also:

- Arrow functions don’t have their own `this` or `super`, so they transparently fit into the surrounding context.

> **One-line summary:** `extends` inherits, `super` delegates to the parent, and `[[HomeObject]]` quietly makes it all work.

---

---

## Tasks

Time to practice. These two tasks use the constructor rule from this chapter.

## [Tasks](#tasks)

### [Error creating an instance](#error-creating-an-instance)

importance: 5

Here’s the code with `Rabbit` extending `Animal`.

But `Rabbit` objects can’t be created. What’s wrong? Fix it.

```
class Animal {

  constructor(name) {
    this.name = name;
  }

}

class Rabbit extends Animal {
  constructor(name) {
    this.name = name;
    this.created = Date.now();
  }
}

let rabbit = new Rabbit("White Rabbit"); // Error: this is not defined
alert(rabbit.name);
```

solution

Because the child constructor must call `super()` — before using `this`.

Here’s the corrected code:

```
class Animal {

  constructor(name) {
    this.name = name;
  }

}

class Rabbit extends Animal {
  constructor(name) {
    super(name);
    this.created = Date.now();
  }
}

let rabbit = new Rabbit("White Rabbit"); // ok now
alert(rabbit.name); // White Rabbit
```

> **One-line summary:** The fix is one line: call `super(name)` first in the child constructor.

### [Extended clock](#extended-clock)

importance: 5

We’ve got a `Clock` class. For now, it prints the time every second.

```
class Clock {
  constructor({ template }) {
    this.template = template;
  }

  render() {
    let date = new Date();

    let hours = date.getHours();
    if (hours < 10) hours = '0' + hours;

    let mins = date.getMinutes();
    if (mins < 10) mins = '0' + mins;

    let secs = date.getSeconds();
    if (secs < 10) secs = '0' + secs;

    let output = this.template
      .replace('h', hours)
      .replace('m', mins)
      .replace('s', secs);

    console.log(output);
  }

  stop() {
    clearInterval(this.timer);
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), 1000);
  }
}
```

Now create a new class `ExtendedClock` that inherits from `Clock`. It adds a `precision` parameter — the number of `ms` between “ticks”. Default: `1000` (1 second).

- Your code should be in the file `extended-clock.js`
- Don’t modify the original `clock.js`. Extend it.

[Open a sandbox for the task.](https://plnkr.co/edit/wJs6KuZH7TGABRGy?p=preview)

solution

```
class ExtendedClock extends Clock {
  constructor(options) {
    super(options);
    let { precision = 1000 } = options;
    this.precision = precision;
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), this.precision);
  }
};
```

> **One-line summary:** Call `super(options)` first, then store `precision` and use it in the overridden `start()`.

[Open the solution in a sandbox.](https://plnkr.co/edit/jFyrQiEw32ZfFYqN?p=preview)