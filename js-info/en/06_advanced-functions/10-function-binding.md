# Function binding

> Source: [https://javascript.info/bind](https://javascript.info/bind)

<!-- fetched: 2026-09-14 -->

When you pass an object's method as a callback — say to `setTimeout` — you hit a famous problem: "losing `this`".

In this chapter, we'll look at the ways to fix it.

## [Losing “this”](#losing-this)

This section shows *why* `this` disappears — you need to see the problem before the fixes make sense.

We've seen this before. Once a method travels away from its object, `this` is lost.

Think of it like this: a method is a recipe card that lives in a kitchen. Copy the card and cook in another house — the card no longer knows which kitchen's stove to use.

Here is how it happens with `setTimeout`:

```
let user = {
  firstName: "John",
  sayHi() {
    alert(`Hello, ${this.firstName}!`);
  }
};

setTimeout(user.sayHi, 1000); // Hello, undefined!
```

As you can see, the output is `undefined`, not “John”.

Why? `setTimeout` received the function `user.sayHi` alone, without the object. The last line works exactly like this:

```
let f = user.sayHi;
setTimeout(f, 1000); // lost user context
```

In a browser, `setTimeout` is a bit special: it calls the function with `this=window` (in Node.js, `this` becomes the timer object — not important here). So `this.firstName` looks for `window.firstName`, which does not exist. In most other cases, `this` simply becomes `undefined`.

The task is common: you pass an object method somewhere else (here — to the scheduler), and it gets called there. How do we keep it attached to the right object?

> **One-line summary:** A method sent away from its object forgets what `this` was, so it reads the wrong (or no) name.

## [Solution 1: a wrapper](#solution-1-a-wrapper)

Here we try the simplest fix first: wrap the call in another function. It works, but it has a hidden trap.

The simplest solution is a wrapping function:

```
let user = {
  firstName: "John",
  sayHi() {
    alert(`Hello, ${this.firstName}!`);
  }
};

setTimeout(function() {
  user.sayHi(); // Hello, John!
}, 1000);
```

Now it works, because the wrapper reads `user` from the outer environment and calls the method in the normal way.

The same, but shorter:

```
setTimeout(() => user.sayHi(), 1000); // Hello, John!
```

Looks fine, but there's a small hole in this design.

What if `user` changes value before `setTimeout` fires (there's a one-second delay)? Then the wrapper suddenly calls the wrong object.

```
let user = {
  firstName: "John",
  sayHi() {
    alert(`Hello, ${this.firstName}!`);
  }
};

setTimeout(() => user.sayHi(), 1000);

// ...the value of user changes within 1 second
user = {
  sayHi() { alert("Another user in setTimeout!"); }
};

// Another user in setTimeout!
```

The next solution guarantees this can't happen.

> **One-line summary:** A wrapper calls the method through the variable, which works — but the call follows whatever the variable holds later.

## [Solution 2: bind](#solution-2-bind)

This section introduces `bind` — the built-in tool that glues a function to its object permanently.

Functions provide a built-in method, [bind](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind), that lets you fix `this` once and for all. Think of it like stamping a delivery address on a package: no matter who carries it, it always goes to the same place.

The basic syntax is:

```
// more complex syntax will come a little later
let boundFunc = func.bind(context);
```

The result of `func.bind(context)` is a special function-like “exotic object”: you can call it like a function, and it silently forwards every call to `func` with `this=context`.

In other words, calling `boundFunc` works like calling `func`, but with `this` locked in.

For instance, here `funcUser` passes a call to `func` with `this=user`:

```
let user = {
  firstName: "John"
};

function func() {
  alert(this.firstName);
}

let funcUser = func.bind(user);
funcUser(); // John
```

Here `func.bind(user)` is a “bound variant” of `func`, with `this=user` fixed.

All arguments are passed to the original `func` “as is”, for instance:

```
let user = {
  firstName: "John"
};

function func(phrase) {
  alert(phrase + ', ' + this.firstName);
}

// bind this to user
let funcUser = func.bind(user);

funcUser("Hello"); // Hello, John (argument "Hello" is passed, and this=user)
```

Now let’s try with an object method:

```
let user = {
  firstName: "John",
  sayHi() {
    alert(`Hello, ${this.firstName}!`);
  }
};

let sayHi = user.sayHi.bind(user); // (*)

// can run it without an object
sayHi(); // Hello, John!

setTimeout(sayHi, 1000); // Hello, John!

// even if the value of user changes within 1 second
// sayHi uses the pre-bound value which is reference to the old user object
user = {
  sayHi() { alert("Another user in setTimeout!"); }
};
```

In the line `(*)` we take the method `user.sayHi` and bind it to `user`. The result, `sayHi`, is a “bound” function: call it alone or pass it to `setTimeout` — either way, the context stays right.

Here we can see that arguments pass through “as is”; only `this` is fixed by `bind`:

```
let user = {
  firstName: "John",
  say(phrase) {
    alert(`${phrase}, ${this.firstName}!`);
  }
};

let say = user.say.bind(user);

say("Hello"); // Hello, John! ("Hello" argument is passed to say)
say("Bye"); // Bye, John! ("Bye" is passed to say)
```

Convenience method: `bindAll`

What if an object has many methods? Binding them one by one is boring. This trick binds every method in a loop:

```
for (let key in user) {
  if (typeof user[key] == 'function') {
    user[key] = user[key].bind(user);
  }
}
```

JavaScript libraries also provide functions for convenient mass binding, e.g. [\_.bindAll(object, methodNames)](https://lodash.com/docs#bindAll) in lodash.

> **One-line summary:** `bind` returns a copy of the function with `this` permanently attached to the object you choose.

## [Partial functions](#partial-functions)

This section goes one step further: `bind` can fix not only `this`, but also the first arguments.

We can bind not only `this`, but also arguments. It's rarely done, but sometimes handy.

The full syntax of `bind`:

```
let bound = func.bind(context, [arg1], [arg2], ...);
```

It allows you to fix the context as `this` plus the first arguments of the function.

For instance, we have a multiplication function `mul(a, b)`:

```
function mul(a, b) {
  return a * b;
}
```

Let’s use `bind` to create a function `double` on its base:

```
function mul(a, b) {
  return a * b;
}

let double = mul.bind(null, 2);

alert( double(3) ); // = mul(2, 3) = 6
alert( double(4) ); // = mul(2, 4) = 8
alert( double(5) ); // = mul(2, 5) = 10
```

The call `mul.bind(null, 2)` creates a new function `double`. It forwards calls to `mul`, fixing `null` as the context and `2` as the first argument. Further arguments pass through “as is”.

That's called [partial function application](https://en.wikipedia.org/wiki/Partial_application) — you create a new function by locking in some parameters of an existing one. Like ordering a coffee and saying “always with milk”: the barista only asks about the remaining options.

Note that we don't actually use `this` here. But `bind` requires a context, so we must put something in, like `null`.

The function `triple` in the code below triples the value:

```
function mul(a, b) {
  return a * b;
}

let triple = mul.bind(null, 3);

alert( triple(3) ); // = mul(3, 3) = 9
alert( triple(4) ); // = mul(3, 4) = 12
alert( triple(5) ); // = mul(3, 5) = 15
```

Why make a partial function at all?

The benefit: you get an independent function with a readable name (`double`, `triple`). You use it without repeating the first argument, because `bind` fixed it already.

In other cases, partial application helps when you have a very generic function and want a narrower, more convenient variant.

For instance, you have a function `send(from, to, text)`. Inside a `user` object, you may want a partial variant: `sendTo(to, text)`, which always sends from the current user.

> **One-line summary:** Partial application uses `bind` to lock in some arguments, giving you a smaller, ready-made function.

## [Going partial without context](#going-partial-without-context)

This section answers a follow-up question: what if you want to fix arguments but *not* `this`?

What if you'd like to fix some arguments, but not the context `this`? For example, for an object method.

The native `bind` does not allow that. You can't just skip the context and jump to arguments.

Fortunately, a `partial` function that binds only arguments is easy to build.

Like this:

```
function partial(func, ...argsBound) {
  return function(...args) { // (*)
    return func.call(this, ...argsBound, ...args);
  }
}

// Usage:
let user = {
  firstName: "John",
  say(time, phrase) {
    alert(`[${time}] ${this.firstName}: ${phrase}!`);
  }
};

// add a partial method with fixed time
user.sayNow = partial(user.say, new Date().getHours() + ':' + new Date().getMinutes());

user.sayNow("Hello");
// Something like:
// [10:00] John: Hello!
```

The call `partial(func[, arg1, arg2...])` returns the wrapper `(*)`, which calls `func` with:

- Same `this` as it received (for the `user.sayNow` call, that's `user`)
- Then `...argsBound` — the arguments from the `partial` call (`"10:00"`)
- Then `...args` — the arguments given to the wrapper (`"Hello"`)

Pretty easy with the spread syntax, right?

There's also a ready-made [\_.partial](https://lodash.com/docs#partial) from the lodash library.

> **One-line summary:** `partial` is a small hand-written wrapper that fixes only the arguments and leaves `this` alone.

## [Summary](#summary)

Method `func.bind(context, ...args)` returns a “bound variant” of `func` that fixes the context `this` — and the first arguments, if given.

Usually, we apply `bind` to fix `this` for an object method, so we can pass it somewhere. For example, to `setTimeout`.

When we fix some arguments of an existing function, the resulting (less universal) function is called *partially applied* or *partial*.

Partials are convenient when you don't want to repeat the same argument over and over. For example, with a `send(from, to)` function where `from` is always the same for your task, make a partial and move on.

> **One-line summary:** `bind` fixes `this` (and optionally the first arguments), making methods safe to pass around.

---

---

## Tasks

## [Tasks](#tasks)

### [Bound function as a method](#bound-function-as-a-method)

importance: 5

What will be the output?

```
function f() {
  alert( this ); // ?
}

let user = {
  g: f.bind(null)
};

user.g();
```

solution

The answer: `null`.

```
function f() {
  alert( this ); // null
}

let user = {
  g: f.bind(null)
};

user.g();
```

The context of a bound function is hard-fixed. There's just no way to change it later.

So even though we run `user.g()`, the original function is called with `this=null`.

> **One-line summary:** Calling a bound function through an object changes nothing — its `this` is locked at creation.

### [Second bind](#second-bind)

importance: 5

Can we change `this` by additional binding?

What will be the output?

```
function f() {
  alert(this.name);
}

f = f.bind( {name: "John"} ).bind( {name: "Ann" } );

f();
```

solution

The answer: **John**.

```
function f() {
  alert(this.name);
}

f = f.bind( {name: "John"} ).bind( {name: "Pete"} );

f(); // John
```

The exotic [bound function](https://tc39.github.io/ecma262/#sec-bound-function-exotic-objects) object returned by `f.bind(...)` remembers the context (and arguments, if provided) only at creation time.

A function cannot be re-bound. It's like a stamped envelope: a second stamp doesn't change the address.

> **One-line summary:** Binding twice keeps the first context; the second `bind` is ignored.

### [Function property after bind](#function-property-after-bind)

importance: 5

There’s a value in the property of a function. Will it change after `bind`? Why, or why not?

```
function sayHi() {
  alert( this.name );
}
sayHi.test = 5;

let bound = sayHi.bind({
  name: "John"
});

alert( bound.test ); // what will be the output? why?
```

solution

The answer: `undefined`.

The result of `bind` is another object. It does not have the `test` property.

> **One-line summary:** `bind` returns a brand-new function object, so custom properties of the original don't carry over.

### [Fix a function that loses "this"](#fix-a-function-that-loses-this)

importance: 5

The call to `askPassword()` in the code below should check the password and then call `user.loginOk/loginFail` depending on the answer.

But it leads to an error. Why?

Fix the highlighted line for everything to start working right (other lines are not to be changed).

```
function askPassword(ok, fail) {
  let password = prompt("Password?", '');
  if (password == "rockstar") ok();
  else fail();
}

let user = {
  name: 'John',

  loginOk() {
    alert(`${this.name} logged in`);
  },

  loginFail() {
    alert(`${this.name} failed to log in`);
  },

};

askPassword(user.loginOk, user.loginFail);
```

solution

The error occurs because `askPassword` gets the functions `loginOk/loginFail` without the object.

When it calls them, they naturally assume `this=undefined`.

Let's `bind` the context:

```
function askPassword(ok, fail) {
  let password = prompt("Password?", '');
  if (password == "rockstar") ok();
  else fail();
}

let user = {
  name: 'John',

  loginOk() {
    alert(`${this.name} logged in`);
  },

  loginFail() {
    alert(`${this.name} failed to log in`);
  },

};

askPassword(user.loginOk.bind(user), user.loginFail.bind(user));
```

Now it works.

An alternative solution could be:

```
//...
askPassword(() => user.loginOk(), () => user.loginFail());
```

Usually that also works and looks good.

It's a bit less reliable, though, in complex situations where the `user` variable might change *after* `askPassword` is called, but *before* the visitor answers and `() => user.loginOk()` runs.

> **One-line summary:** The fix is to `bind` (or wrap) the methods so they keep the right `this` when called later.

### [Partial application for login](#partial-application-for-login)

importance: 5

The task is a little more complex variant of [Fix a function that loses "this"](/task/question-use-bind).

The `user` object was modified. Now instead of two functions `loginOk/loginFail`, it has a single function `user.login(true/false)`.

What should we pass `askPassword` in the code below, so that it calls `user.login(true)` as `ok` and `user.login(false)` as `fail`?

```
function askPassword(ok, fail) {
  let password = prompt("Password?", '');
  if (password == "rockstar") ok();
  else fail();
}

let user = {
  name: 'John',

  login(result) {
    alert( this.name + (result ? ' logged in' : ' failed to log in') );
  }
};

askPassword(?, ?); // ?
```

Your changes should only modify the highlighted fragment.

solution

1. Either use a wrapper function, an arrow to be concise:

   ```
   askPassword(() => user.login(true), () => user.login(false));
   ```

   Now it gets `user` from outer variables and runs it the normal way.
2. Or create a partial function from `user.login`, using `user` as the context with the correct first argument:

   ```
   askPassword(user.login.bind(user, true), user.login.bind(user, false));
   ```

> **One-line summary:** Either wrap the call in arrows or build partials with `bind(user, true/false)`.