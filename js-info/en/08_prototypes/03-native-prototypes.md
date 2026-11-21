# Native prototypes

> Source: [https://javascript.info/native-prototypes](https://javascript.info/native-prototypes)

<!-- fetched: 2026-09-14 -->

The `"prototype"` property is widely used by the core of JavaScript itself. All built-in constructor functions use it.

Think of `prototype` like the shared ruleboard in an apartment lobby: every "building" built into JS ships with its own board that all residents (objects) can read.

First we’ll look at the details, and then how to use it for adding new capabilities to built-in objects.

## [Object.prototype](#object-prototype)

This section answers a simple puzzle: where does `toString` come from when the object is empty? Once you get this, you get prototypes.

Let’s say we output an empty object:

```
let obj = {};
alert( obj ); // "[object Object]" ?
```

Where’s the code that generates the string `"[object Object]"`? That’s a built-in `toString` method, but where is it? The `obj` is empty!

It’s like an empty wallet that still "knows" how to show a bank balance — the info lives at the bank, not in the wallet. Here, the method lives on `Object.prototype`.

…But the short notation `obj = {}` is the same as `obj = new Object()`, where `Object` is a built-in object constructor function, with its own `prototype` referencing a huge object with `toString` and other methods.

Here’s what’s going on:

![](/article/native-prototypes/object-prototype.svg)

When `new Object()` is called (or a literal object `{...}` is created), the `[[Prototype]]` of it is set to `Object.prototype` according to the rule that we discussed in the previous chapter:

![](/article/native-prototypes/object-prototype-1.svg)

So then when `obj.toString()` is called the method is taken from `Object.prototype`.

JavaScript looks for the method like you looking for scissors at home: not in your room? Check the shared drawer downstairs — that shared drawer is `Object.prototype`.

We can check it like this:

```
let obj = {};

alert(obj.__proto__ === Object.prototype); // true

alert(obj.toString === obj.__proto__.toString); //true
alert(obj.toString === Object.prototype.toString); //true
```

Please note that there is no more `[[Prototype]]` in the chain above `Object.prototype`:

```
alert(Object.prototype.__proto__); // null
```

> **One-line summary:** Every plain object gets methods from `Object.prototype` through the prototype chain, and that chain stops there.

## [Other built-in prototypes](#other-built-in-prototypes)

Signpost: arrays, dates, and functions also carry their own toolboxes. Knowing where each toolbox sits explains why `[1,2,3].map(...)` just works.

Other built-in objects such as `Array`, `Date`, `Function` and others also keep methods in prototypes.

For instance, when we create an array `[1, 2, 3]`, the default `new Array()` constructor is used internally. So `Array.prototype` becomes its prototype and provides methods. That’s very memory-efficient.

Why memory-efficient? Like a condo building with one shared gym instead of a gym in every unit: methods live once in the prototype, not copied into every array.

By specification, all of the built-in prototypes have `Object.prototype` on the top. That’s why some people say that “everything inherits from objects”.

Here’s the overall picture (for 3 built-ins to fit):

![](/article/native-prototypes/native-prototypes-classes.svg)

Let’s check the prototypes manually:

```
let arr = [1, 2, 3];

// it inherits from Array.prototype?
alert( arr.__proto__ === Array.prototype ); // true

// then from Object.prototype?
alert( arr.__proto__.__proto__ === Object.prototype ); // true

// and null on the top.
alert( arr.__proto__.__proto__.__proto__ ); // null
```

Some methods in prototypes may overlap, for instance, `Array.prototype` has its own `toString` that lists comma-delimited elements:

```
let arr = [1, 2, 3]
alert(arr); // 1,2,3 <-- the result of Array.prototype.toString
```

As we’ve seen before, `Object.prototype` has `toString` as well, but `Array.prototype` is closer in the chain, so the array variant is used.

Two kitchens serve the same dish; you eat at the nearer one. The chain lookup stops at the first match.

![](/article/native-prototypes/native-prototypes-array-tostring.svg)

In-browser tools like Chrome developer console also show inheritance (`console.dir` may need to be used for built-in objects):

![](/article/native-prototypes/console_dir_array.png)

Other built-in objects also work the same way. Even functions – they are objects of a built-in `Function` constructor, and their methods (`call`/`apply` and others) are taken from `Function.prototype`. Functions have their own `toString` too.

```
function f() {}

alert(f.__proto__ == Function.prototype); // true
alert(f.__proto__.__proto__ == Object.prototype); // true, inherit from objects
```

> **One-line summary:** Every built-in type (arrays, dates, even functions) stores its methods in a shared prototype, and all of them chain up to `Object.prototype`.

## [Primitives](#primitives)

Signpost: strings and numbers are not objects, yet `"str".toUpperCase()` works. This section explains the trick.

The most intricate thing happens with strings, numbers and booleans.

As we remember, they are not objects. But if we try to access their properties, temporary wrapper objects are created using built-in constructors `String`, `Number` and `Boolean`. They provide the methods and disappear.

It’s like renting a tux for one photo: the wrapper object is put on for the method call, then handed right back. These objects are created invisibly to us and most engines optimize them out, but the specification describes it exactly this way. Methods of these objects also reside in prototypes, available as `String.prototype`, `Number.prototype` and `Boolean.prototype`.

Values `null` and `undefined` have no object wrappers

Special values `null` and `undefined` stand apart. They have no object wrappers, so methods and properties are not available for them. And there are no corresponding prototypes either.

> **One-line summary:** Primitives borrow methods from temporary wrapper objects (`String.prototype`, `Number.prototype`, `Boolean.prototype`), while `null`/`undefined` get nothing.

## [Changing native prototypes](#native-prototype-change)

Signpost: can we add our own methods to these shared toolboxes? Yes — and this section shows when that’s smart and when it’s a footgun.

Native prototypes can be modified. For instance, if we add a method to `String.prototype`, it becomes available to all strings:

```
String.prototype.show = function() {
  alert(this);
};

"BOOM!".show(); // BOOM!
```

During the process of development, we may have ideas for new built-in methods we’d like to have, and we may be tempted to add them to native prototypes. But that is generally a bad idea.

Important:

Prototypes are global, so it’s easy to get a conflict. If two libraries add a method `String.prototype.show`, then one of them will be overwriting the method of the other.

It’s like two roommates both “improving” the shared fridge by sticking their own labels on it — one label rips off the other.

So, generally, modifying a native prototype is considered a bad idea.

**In modern programming, there is only one case where modifying native prototypes is approved. That’s polyfilling.**

Polyfilling is a term for making a substitute for a method that exists in the JavaScript specification, but is not yet supported by a particular JavaScript engine.

Think of it as a spare tire: the “real” wheel (native method) isn’t available in an old browser yet, so you bolt on a temporary stand-in that behaves the same way.

We may then implement it manually and populate the built-in prototype with it.

For instance:

```
if (!String.prototype.repeat) { // if there's no such method
  // add it to the prototype

  String.prototype.repeat = function(n) {
    // repeat the string n times

    // actually, the code should be a little bit more complex than that
    // (the full algorithm is in the specification)
    // but even an imperfect polyfill is often considered good enough
    return new Array(n + 1).join(this);
  };
}

alert( "La".repeat(3) ); // LaLaLa
```

> **One-line summary:** Changing native prototypes is risky because they’re global; the one accepted use is polyfilling missing standard methods.

## [Borrowing from prototypes](#borrowing-from-prototypes)

Signpost: this section shows how to lend a method from one type to an object of another — handy for array-like objects.

In the chapter [Decorators and forwarding, call/apply](/call-apply-decorators#method-borrowing) we talked about method borrowing.

That’s when we take a method from one object and copy it into another.

Some methods of native prototypes are often borrowed.

For instance, if we’re making an array-like object, we may want to copy some `Array` methods to it.

E.g.

```
let obj = {
  0: "Hello",
  1: "world!",
  length: 2,
};

obj.join = Array.prototype.join;

alert( obj.join(',') ); // Hello,world!
```

It works because the internal algorithm of the built-in `join` method only cares about the correct indexes and the `length` property. It doesn’t check if the object is indeed an array. Many built-in methods are like that.

The method is like a locksmith who only checks whether your key fits the lock — never asks whose door it is.

Another possibility is to inherit by setting `obj.__proto__` to `Array.prototype`, so all `Array` methods are automatically available in `obj`.

But that’s impossible if `obj` already inherits from another object. Remember, we only can inherit from one object at a time.

Borrowing methods is flexible, it allows to mix functionalities from different objects if needed.

> **One-line summary:** Method borrowing copies a built-in method onto any object that has matching indexes and `length`, without changing its inheritance.

## [Summary](#summary)

- All built-in objects follow the same pattern:
  - The methods are stored in the prototype (`Array.prototype`, `Object.prototype`, `Date.prototype`, etc.)
  - The object itself stores only the data (array items, object properties, the date)
- Primitives also store methods in prototypes of wrapper objects: `Number.prototype`, `String.prototype` and `Boolean.prototype`. Only `undefined` and `null` do not have wrapper objects
- Built-in prototypes can be modified or populated with new methods. But it’s not recommended to change them. The only allowable case is probably when we add-in a new standard, but it’s not yet supported by the JavaScript engine

> **One-line summary:** Methods live in prototypes (`Array.prototype` and friends), primitives borrow them via wrapper objects, and you can extend built-in prototypes but should rarely do it.

---

---

## Tasks

## [Tasks](#tasks)

### [Add method "f.defer(ms)" to functions](#add-method-f-defer-ms-to-functions)

importance: 5

Add to the prototype of all functions the method `defer(ms)`, that runs the function after `ms` milliseconds.

Picture it as an alarm clock for functions: you hand it a job and a delay, it rings later.

After you do it, such code should work:

```
function f() {
  alert("Hello!");
}

f.defer(1000); // shows "Hello!" after 1 second
```

solution

```
Function.prototype.defer = function(ms) {
  setTimeout(this, ms);
};

function f() {
  alert("Hello!");
}

f.defer(1000); // shows "Hello!" after 1 sec
```

> **One-line summary:** Inside `Function.prototype.defer`, `this` is the function itself, so `setTimeout(this, ms)` schedules it.

### [Add the decorating "defer()" to functions](#add-the-decorating-defer-to-functions)

importance: 4

Add to the prototype of all functions the method `defer(ms)`, that returns a wrapper, delaying the call by `ms` milliseconds.

Unlike the previous task, this one doesn’t ring the bell right away — it hands you a wrapped copy of the function that rings when called.

Here’s an example of how it should work:

```
function f(a, b) {
  alert( a + b );
}

f.defer(1000)(1, 2); // shows 3 after 1 second
```

Please note that the arguments should be passed to the original function.

solution

```
Function.prototype.defer = function(ms) {
  let f = this;
  return function(...args) {
    setTimeout(() => f.apply(this, args), ms);
  }
};

// check it
function f(a, b) {
  alert( a + b );
}

f.defer(1000)(1, 2); // shows 3 after 1 sec
```

Please note: we use `this` in `f.apply` to make our decoration work for object methods.

Here `this` is like a return address on an envelope — the wrapper forwards it so the original method still knows which object it belongs to.

So if the wrapper function is called as an object method, then `this` is passed to the original method `f`.

```
Function.prototype.defer = function(ms) {
  let f = this;
  return function(...args) {
    setTimeout(() => f.apply(this, args), ms);
  }
};

let user = {
  name: "John",
  sayHi() {
    alert(this.name);
  }
}

user.sayHi = user.sayHi.defer(1000);

user.sayHi();
```

> **One-line summary:** The decorating `defer(ms)` returns a wrapper that passes both the delay, the arguments, and `this` through to the original function.