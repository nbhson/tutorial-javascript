# Class basic syntax

> Source: [https://javascript.info/class](https://javascript.info/class)

<!-- fetched: 2026-09-14 -->

> In object-oriented programming, a *class* is an extensible program-code-template for creating objects, providing initial values for state (member variables) and implementations of behavior (member functions or methods).
>
> Wikipedia

In real projects, we often need many objects of the same kind: users, products, and so on.

Think of a class like a cookie cutter. One cutter, many identical cookies.

As we already know from the chapter [Constructor, operator "new"](/constructor-new), `new function` can help with that.

But modern JavaScript gives us a better tool: the “class” construct. It packs extra features for object-oriented programming.

## [The “class” syntax](#the-class-syntax)

This section shows the basic way to write a class. You need it to create objects that share the same methods.

The basic syntax is:

```
class MyClass {
  // class methods
  constructor() { ... }
  method1() { ... }
  method2() { ... }
  method3() { ... }
  ...
}
```

Then use `new MyClass()` to create a new object with all the listed methods.

The `constructor()` method is called automatically by `new`, so we can initialize the object there.

Think of `constructor` as the setup counter in a phone shop. Every new phone gets its SIM card inserted there, automatically.

For example:

```
class User {

  constructor(name) {
    this.name = name;
  }

  sayHi() {
    alert(this.name);
  }

}

// Usage:
let user = new User("John");
user.sayHi();
```

When `new User("John")` is called:

1. A new object is created.
2. The `constructor` runs with the given argument and assigns it to `this.name`.

…Then we can call object methods, such as `user.sayHi()`.

No comma between class methods

A common beginner mistake: putting a comma between class methods. That causes a syntax error.

Don’t confuse this with object literals. Inside a class, no commas are needed.

> **One-line summary:** A class is a template for making objects, and `constructor` is its automatic setup step.

## [What is a class?](#what-is-a-class)

Here we peek under the hood of `class`. Knowing what it really is makes the harder topics later much easier to grasp.

So, what exactly is a `class`? That’s not an entirely new language-level entity, as one might think.

Let’s unveil any magic and see what a class really is. That’ll help in understanding many complex aspects.

In JavaScript, a class is a kind of function.

Here, take a look:

```
class User {
  constructor(name) { this.name = name; }
  sayHi() { alert(this.name); }
}

// proof: User is a function
alert(typeof User); // function
```

What `class User {...}` construct really does is:

1. Creates a function named `User`, that becomes the result of the class declaration. The function code is taken from the `constructor` method (assumed empty if we don’t write such method).
2. Stores class methods, such as `sayHi`, in `User.prototype`.

In plain words: the class builds a function for you. Then it hangs your methods on that function’s `prototype`.

After `new User` object is created, when we call its method, it’s taken from the prototype, just as described in the chapter [F.prototype](/function-prototype). So the object has access to class methods.

We can illustrate the result of `class User` declaration as:

![](/article/class/class-user.svg)

Here’s the code to introspect it:

```
class User {
  constructor(name) { this.name = name; }
  sayHi() { alert(this.name); }
}

// class is a function
alert(typeof User); // function

// ...or, more precisely, the constructor method
alert(User === User.prototype.constructor); // true

// The methods are in User.prototype, e.g:
alert(User.prototype.sayHi); // the code of the sayHi method

// there are exactly two methods in the prototype
alert(Object.getOwnPropertyNames(User.prototype)); // constructor, sayHi
```

> **One-line summary:** A class is not new magic — it is a function whose methods live on its `prototype`.

## [Not just a syntactic sugar](#not-just-a-syntactic-sugar)

This section asks a fair question: is `class` just a prettier way to write old code? The answer matters when you debug tricky behavior.

Sometimes people say that `class` is a “syntactic sugar” (syntax that is designed to make things easier to read, but doesn’t introduce anything new), because we could actually declare the same thing without using the `class` keyword at all:

“Syntactic sugar” is like pre-sweetened tea. The sugar was already in the pantry; now it is just mixed in for you.

```
// rewriting class User in pure functions

// 1. Create constructor function
function User(name) {
  this.name = name;
}
// a function prototype has "constructor" property by default,
// so we don't need to create it

// 2. Add the method to prototype
User.prototype.sayHi = function() {
  alert(this.name);
};

// Usage:
let user = new User("John");
user.sayHi();
```

The result of this definition is about the same. So, there are indeed reasons why `class` can be considered a syntactic sugar to define a constructor together with its prototype methods.

Still, there are important differences.

1. First, a function created by `class` is labelled by a special internal property `[[IsClassConstructor]]: true`. So it’s not entirely the same as creating it manually.

   Think of it as a special badge sewn into the function’s jacket. The language sees the badge and treats the function differently.

   The language checks for that property in a variety of places. For example, unlike a regular function, it must be called with `new`:

   ```
   class User {
     constructor() {}
   }

   alert(typeof User); // function
   User(); // Error: Class constructor User cannot be invoked without 'new'
   ```

   Also, a string representation of a class constructor in most JavaScript engines starts with the “class…”

   ```
   class User {
     constructor() {}
   }

   alert(User); // class User { ... }
   ```

   There are other differences, we’ll see them soon.
2. Class methods are non-enumerable.
   A class definition sets `enumerable` flag to `false` for all methods in the `"prototype"`.

   In everyday terms: `for..in` walks through an object’s pockets. Class methods stay hidden from that walk.

   That’s good, because if we `for..in` over an object, we usually don’t want its class methods.
3. Classes always `use strict`.
   All code inside the class construct is automatically in strict mode.

Besides, `class` syntax brings many other features that we’ll explore later.

> **One-line summary:** `class` looks like sugar, but it adds real rules: `new` is required, methods hide from `for..in`, and strict mode is always on.

## [Class Expression](#class-expression)

This section shows that a class is a value too. You can pass it around like a number or a string, which is handy for flexible code.

Just like functions, classes can be defined inside another expression, passed around, returned, assigned, etc.

Here’s an example of a class expression:

```
let User = class {
  sayHi() {
    alert("Hello");
  }
};
```

Similar to Named Function Expressions, class expressions may have a name.

If a class expression has a name, it’s visible inside the class only:

Think of the name as a house nickname. Family members inside know it; strangers outside have never heard of it.

```
// "Named Class Expression"
// (no such term in the spec, but that's similar to Named Function Expression)
let User = class MyClass {
  sayHi() {
    alert(MyClass); // MyClass name is visible only inside the class
  }
};

new User().sayHi(); // works, shows MyClass definition

alert(MyClass); // error, MyClass name isn't visible outside of the class
```

We can even make classes dynamically “on-demand”, like this:

```
function makeClass(phrase) {
  // declare a class and return it
  return class {
    sayHi() {
      alert(phrase);
    }
  };
}

// Create a new class
let User = makeClass("Hello");

new User().sayHi(); // Hello
```

> **One-line summary:** A class is a value like any other, and its optional name is only visible inside the class body.

## [Getters/setters](#getters-setters)

This section adds smart properties to classes. Use getters and setters when reading or writing a value should run extra checks.

Just like literal objects, classes may include getters/setters, computed properties etc.

Here’s an example for `user.name` implemented using `get/set`:

```
class User {

  constructor(name) {
    // invokes the setter
    this.name = name;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (value.length < 4) {
      alert("Name is too short.");
      return;
    }
    this._name = value;
  }

}

let user = new User("John");
alert(user.name); // John

user = new User(""); // Name is too short.
```

A setter works like a careful receptionist. She accepts the package, checks it, and only then files it away.

Technically, such class declaration works by creating getters and setters in `User.prototype`.

> **One-line summary:** Getters and setters let a property run checking code every time it is read or written.

## [Computed names […]](#computed-names)

This section covers method names built on the fly. You need it when a method name must come from a variable or an expression.

Here’s an example with a computed method name using brackets `[...]`:

```
class User {

  ['say' + 'Hi']() {
    alert("Hello");
  }

}

new User().sayHi();
```

The brackets glue the name together before the class is created. It is the same trick as in literal objects.

Such features are easy to remember, as they resemble that of literal objects.

> **One-line summary:** Brackets `[...]` let you build a method name from any expression.

## [Class fields](#class-fields)

Class fields are a recent addition to the language.

Old browsers may need a polyfill

Previously, our classes only had methods.

“Class fields” is a syntax that allows to add any properties.

For instance, let’s add `name` property to `class User`:

```
class User {
  name = "John";

  sayHi() {
    alert(`Hello, ${this.name}!`);
  }
}

new User().sayHi(); // Hello, John!
```

So, we just write “ = ” in the declaration, and that’s it.

The important difference of class fields is that they are set on individual objects, not `User.prototype`:

Each object gets its own copy of the field. Imagine each guest receiving a personal name tag, not one shared board at the door.

```
class User {
  name = "John";
}

let user = new User();
alert(user.name); // John
alert(User.prototype.name); // undefined
```

We can also assign values using more complex expressions and function calls:

```
class User {
  name = prompt("Name, please?", "John");
}

let user = new User();
alert(user.name); // John
```

> **One-line summary:** Class fields store data directly on each object, and each object gets its own copy.

### [Making bound methods with class fields](#making-bound-methods-with-class-fields)

This section solves a classic bug: a method that forgets which object it belongs to. You will hit this with timers and event listeners.

As demonstrated in the chapter [Function binding](/bind) functions in JavaScript have a dynamic `this`. It depends on the context of the call.

So if an object method is passed around and called in another context, `this` won’t be a reference to its object any more.

For instance, this code will show `undefined`:

```
class Button {
  constructor(value) {
    this.value = value;
  }

  click() {
    alert(this.value);
  }
}

let button = new Button("hello");

setTimeout(button.click, 1000); // undefined
```

The problem is called “losing `this`”.

It is like handing your work badge to a friend. When the guard checks it, the photo is not yours anymore.

There are two approaches to fixing it, as discussed in the chapter [Function binding](/bind):

1. Pass a wrapper-function, such as `setTimeout(() => button.click(), 1000)`.
2. Bind the method to object, e.g. in the constructor.

Class fields provide another, quite elegant syntax:

```
class Button {
  constructor(value) {
    this.value = value;
  }
  click = () => {
    alert(this.value);
  }
}

let button = new Button("hello");

setTimeout(button.click, 1000); // hello
```

The class field `click = () => {...}` is created on a per-object basis, there’s a separate function for each `Button` object, with `this` inside it referencing that object. We can pass `button.click` around anywhere, and the value of `this` will always be correct.

Each object carries its own copy of the function. So `this` stays glued to its owner, wherever the function travels.

That’s especially useful in browser environment, for event listeners.

> **One-line summary:** An arrow-function class field gives each object its own copy of the method, so `this` never gets lost.

## [Summary](#summary)

Here is everything from this chapter in one place. Skim it before moving on to inheritance.

The basic class syntax looks like this:

```
class MyClass {
  prop = value; // property

  constructor(...) { // constructor
    // ...
  }

  method(...) {} // method

  get something(...) {} // getter method
  set something(...) {} // setter method

  [Symbol.iterator]() {} // method with computed name (symbol here)
  // ...
}
```

`MyClass` is technically a function (the one that we provide as `constructor`), while methods, getters and setters are written to `MyClass.prototype`.

In the next chapters we’ll learn more about classes, including inheritance and other features.

> **One-line summary:** A class is a function plus a prototype holding its methods, fields, and getters/setters.

---

---

## Tasks

## [Tasks](#tasks)

### [Rewrite to class](#rewrite-to-class)

importance: 5

The `Clock` class (see the sandbox) is written in functional style. Rewrite it in the “class” syntax.

P.S. The clock ticks in the console, open it to see.

[Open a sandbox for the task.](https://plnkr.co/edit/zFpaXjL5VCqQhCsJ?p=preview)

solution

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

let clock = new Clock({template: 'h:m:s'});
clock.start();
```

[Open the solution in a sandbox.](https://plnkr.co/edit/p49wtIpkvjhJgM5i?p=preview)

> **One-line summary:** The task turns a plain constructor function into the class syntax shown above.
