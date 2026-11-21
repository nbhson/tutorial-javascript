# Constructor, operator "new"

> Source: [https://javascript.info/constructor-new](https://javascript.info/constructor-new)

<!-- fetched: 2026-09-14 -->

The regular `{...}` syntax allows us to create one object. But often we need to create many similar objects, like multiple users or menu items and so on. Copying an object literal by hand each time is as tiring as copying an address book page by page. This article shows how to build a "mold" that stamps out objects of the same shape.

That can be done using constructor functions and the `"new"` operator.

## [Constructor function](#constructor-function)

This section covers constructor functions — the "mold" for casting many objects with the same structure.

Constructor functions technically are regular functions. There are two conventions though:

1. They are named with capital letter first.
2. They should be executed only with `"new"` operator.

For instance:

```
function User(name) {
  this.name = name;
  this.isAdmin = false;
}

let user = new User("Jack");

alert(user.name); // Jack
alert(user.isAdmin); // false
```

When a function is executed with `new`, it does the following steps — like a bakery taking an order: get an empty box, put the goods in, hand the box over:

1. A new empty object is created and assigned to `this`.
2. The function body executes. Usually it modifies `this`, adds new properties to it.
3. The value of `this` is returned.

In other words, `new User(...)` does something like:

```
function User(name) {
  // this = {};  (implicitly)

  // add properties to this
  this.name = name;
  this.isAdmin = false;

  // return this;  (implicitly)
}
```

So `let user = new User("Jack")` gives the same result as:

```
let user = {
  name: "Jack",
  isAdmin: false
};
```

Now if we want to create other users, we can call `new User("Ann")`, `new User("Alice")` and so on. Much shorter than using literals every time, and also easy to read.

That's the main purpose of constructors – to implement reusable object creation code. One mold, many castings.

Let's note once again – technically, any function (except arrow functions, as they don't have `this`) can be used as a constructor. It can be run with `new`, and it will execute the algorithm above. The "capital letter first" is a common agreement, like always capitalizing proper names — it tells the reader "this function is meant to be run with `new`".

new function() { … }

If we have many lines of code all about creation of a single complex object, we can wrap them in an immediately called constructor function, like this:

```
// create a function and immediately call it with new
let user = new function() {
  this.name = "John";
  this.isAdmin = false;

  // ...other code for user creation
  // maybe complex logic and statements
  // local variables etc
};
```

This constructor can't be called again, because it is not saved anywhere, just created and called. Like casting something in a one-time mold and then discarding the mold: the object exists, the mold doesn't. So this trick aims to encapsulate the code that constructs the single object, without future reuse.

> **One-line summary:** `new User(...)` creates an empty object, fills it via `this`, and returns it — write the constructor once, reuse it for every object of that kind.

## [Constructor mode test: new.target](#constructor-mode-test-new-target)

This section covers `new.target`, a way for a function to know "was I called with `new` or not?" — rarely needed, but good to know.

Advanced stuff

The syntax from this section is rarely used, skip it unless you want to know everything.

Inside a function, we can check whether it was called with `new` or without it, using a special `new.target` property.

It is undefined for regular calls and equals the function if called with `new`:

```
function User() {
  alert(new.target);
}

// without "new":
User(); // undefined

// with "new":
new User(); // function User { ... }
```

That can be used inside the function to know whether it was called with `new`, “in constructor mode”, or without it, “in regular mode”.

We can also make both `new` and regular calls to do the same, like this:

```
function User(name) {
  if (!new.target) { // if you run me without new
    return new User(name); // ...I will add new for you
  }

  this.name = name;
}

let john = User("John"); // redirects call to new User
alert(john.name); // John
```

This approach is sometimes used in libraries to make the syntax more flexible. So that people may call the function with or without `new`, and it still works.

Probably not a good thing to use everywhere though, because omitting `new` makes it a bit less obvious what's going on. With `new` we all know that the new object is being created.

> **One-line summary:** `new.target` tells a function whether it was called with `new`, and can even auto-fix a caller who forgot it.

## [Return from constructors](#return-from-constructors)

This section covers what happens when a constructor has a `return` statement — a rare case, but worth understanding.

Usually, constructors do not have a `return` statement. Their task is to write all necessary stuff into `this`, and it automatically becomes the result — like the baker handing over the box that was already prepared.

But if there is a `return` statement, then the rule is simple:

- If `return` is called with an object, then the object is returned instead of `this` — like a customer bringing their own box and demanding that one gets delivered.
- If `return` is called with a primitive, it's ignored.

In other words, `return` with an object returns that object, in all other cases `this` is returned.

For instance, here `return` overrides `this` by returning an object:

```
function BigUser() {

  this.name = "John";

  return { name: "Godzilla" };  // <-- returns this object
}

alert( new BigUser().name );  // Godzilla, got that object
```

And here’s an example with an empty `return` (or we could place a primitive after it, doesn’t matter):

```
function SmallUser() {

  this.name = "John";

  return; // <-- returns this
}

alert( new SmallUser().name );  // John
```

Usually constructors don’t have a `return` statement. Here we mention the special behavior with returning objects mainly for the sake of completeness.

Omitting parentheses

By the way, we can omit parentheses after `new`:

```
let user = new User; // <-- no parentheses
// same as
let user = new User();
```

Omitting parentheses here is not considered a "good style", but the syntax is permitted by specification. It's allowed — still, write the parentheses for clarity.

> **One-line summary:** Whatever object a constructor `return`s replaces `this`; otherwise `this` is always returned — and it's safest not to `return` at all.

## [Methods in constructor](#methods-in-constructor)

This section shows that a constructor can attach not only data but also actions to an object.

Using constructor functions to create objects gives a great deal of flexibility. The constructor function may have parameters that define how to construct the object, and what to put in it.

Of course, we can add to `this` not only properties, but methods as well — giving the object both "information" and "abilities", like a new hire getting both a file and permissions.

For instance, `new User(name)` below creates an object with the given `name` and the method `sayHi`:

```
function User(name) {
  this.name = name;

  this.sayHi = function() {
    alert( "My name is: " + this.name );
  };
}

let john = new User("John");

john.sayHi(); // My name is: John

/*
john = {
   name: "John",
   sayHi: function() { ... }
}
*/
```

To create complex objects, there's a more advanced syntax, [classes](/classes), that we'll cover later.

> **One-line summary:** A constructor attaches both properties and methods to the object via `this`, producing an object that holds data and knows how to act on it.

## [Summary](#summary)

- Constructor functions or, briefly, constructors, are regular functions, but there's a common agreement to name them with capital letter first.
- Constructor functions should only be called using `new`. Such a call implies a creation of empty `this` at the start and returning the populated one at the end.

We can use constructor functions to make multiple similar objects.

JavaScript provides constructor functions for many built-in language objects: like `Date` for dates, `Set` for sets and others that we plan to study.

> **One-line summary:** Constructor functions start with a capital letter, are always called with `new`, and are the standard way to create many objects of the same kind.

Objects, we'll be back!

In this chapter we only cover the basics about objects and constructors. They are essential for learning more about data types and functions in the next chapters.

After we learn that, we return to objects and cover them in-depth in the chapters [Prototypes, inheritance](/prototypes) and [Classes](/classes).

---

---

## Tasks

## [Tasks](#tasks)

### [Two functions – one object](#two-functions--one-object)

importance: 2

Is it possible to create functions `A` and `B` so that `new A() == new B()`?

```
function A() { ... }
function B() { ... }

let a = new A();
let b = new B();

alert( a == b ); // true
```

If it is, then provide an example of their code.

solution

Yes, it's possible.

Recall the return rule: if a function returns an object, `new` returns that object instead of `this`.

So `A` and `B` can both return the same externally defined object `obj`:

```
let obj = {};

function A() { return obj; }
function B() { return obj; }

alert( new A() == new B() ); // true
```

> **One-line summary:** Yes — when a constructor returns an object, `new` returns that object instead of `this`, so both can return the same object.

### [Create new Calculator](#create-new-calculator)

importance: 5

Create a constructor function `Calculator` that creates objects with 3 methods:

- `read()` prompts for two values and saves them as object properties with names `a` and `b` respectively.
- `sum()` returns the sum of these properties.
- `mul()` returns the multiplication product of these properties.

For instance:

```
let calculator = new Calculator();
calculator.read();

alert( "Sum=" + calculator.sum() );
alert( "Mul=" + calculator.mul() );
```

[Run the demo](#)

[Open a sandbox with tests.](https://plnkr.co/edit/JFVXYYeK4cf3cbyC?p=preview)

solution

```
function Calculator() {

  this.read = function() {
    this.a = +prompt('a?', 0);
    this.b = +prompt('b?', 0);
  };

  this.sum = function() {
    return this.a + this.b;
  };

  this.mul = function() {
    return this.a * this.b;
  };
}

let calculator = new Calculator();
calculator.read();

alert( "Sum=" + calculator.sum() );
alert( "Mul=" + calculator.mul() );
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/7mXTSwXLzswVByuQ?p=preview)

> **One-line summary:** The `Calculator` constructor attaches 3 methods to `this`; each works with `this.a` and `this.b` of its own object.

### [Create new Accumulator](#create-new-accumulator)

importance: 5

Create a constructor function `Accumulator(startingValue)`.

Object that it creates should:

- Store the "current value" in the property `value`. The starting value is set to the argument of the constructor `startingValue`.
- The `read()` method should use `prompt` to read a new number and add it to `value`.

In other words, the `value` property is the sum of all user-entered values with the initial value `startingValue`. Think of a piggy bank: it starts with some coins, and every deposit grows the total.

Here’s the demo of the code:

```
let accumulator = new Accumulator(1); // initial value 1

accumulator.read(); // adds the user-entered value
accumulator.read(); // adds the user-entered value

alert(accumulator.value); // shows the sum of these values
```

[Run the demo](#)

[Open a sandbox with tests.](https://plnkr.co/edit/7Iu20TXrAepw7V5J?p=preview)

solution

```
function Accumulator(startingValue) {
  this.value = startingValue;

  this.read = function() {
    this.value += +prompt('How much to add?', 0);
  };

}

let accumulator = new Accumulator(1);
accumulator.read();
accumulator.read();
alert(accumulator.value);
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/QpnKj8aVbW4EOnpR?p=preview)

> **One-line summary:** `Accumulator` initializes `this.value` from the argument, and `read()` keeps adding the user-entered number to that property.