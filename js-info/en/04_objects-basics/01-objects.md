# Objects

> Source: [https://javascript.info/object](https://javascript.info/object)

<!-- fetched: 2026-09-14 -->

From the chapter [Data types](/types) you already know: JavaScript has eight data types. Seven of them are “primitive”. Think of a primitive as a single item — one number, one string. Like one coin in your pocket.

Objects are different. An object is like a drawer with many labeled compartments. Each compartment holds something: a name, a number, even another drawer. In JavaScript, objects are everywhere. That’s why we must understand them before anything else.

You create an object with curly braces `{…}`. Inside, you can list *properties*. A property is a “key: value” pair. The `key` is a string (also called a “property name”). The `value` can be anything — like the label on a folder and what’s inside the folder.

A good mental picture: an object is a cabinet with signed files. Each file has a name tag. Need a file? Look it up by name. Want to add or remove one? Easy.

![](/article/object/object.svg)

An empty object (an “empty cabinet”) has two possible syntaxes:

```
let user = new Object(); // "object constructor" syntax
let user = {};  // "object literal" syntax
```

![](/article/object/object-user-empty.svg)

In practice, people use the curly braces `{...}`. This form is called an *object literal*.

## [Literals and properties](#literals-and-properties)

This section shows how to put data into an object right away and how to read, add, or remove it later.

You can fill `{...}` with “key: value” pairs from the start:

```
let user = {     // an object
  name: "John",  // by key "name" store value "John"
  age: 30        // by key "age" store value 30
};
```

A property has a key (also called “name” or “identifier”) before the colon `":"`. The value sits to the right of it.

Our `user` object now holds two properties:

1. The first is named `"name"` and holds the value `"John"`.
2. The second is named `"age"` and holds the value `30`.

Picture `user` as a cabinet with two signed files: “name” and “age”.

![](/article/object/object-user.svg)

You can add, remove, and read files from this cabinet at any time.

To read a value, use the dot notation:

```
// get property values of the object:
alert( user.name ); // John
alert( user.age ); // 30
```

A value can be of any type. Let’s add a boolean:

```
user.isAdmin = true;
```

![](/article/object/object-user-isadmin.svg)

To remove a property, use the `delete` operator — like pulling a file out of the cabinet:

```
delete user.age;
```

![](/article/object/object-user-delete.svg)

Multiword property names also work, but they must be quoted:

```
let user = {
  name: "John",
  age: 30,
  "likes birds": true  // multiword property name must be quoted
};
```

![](/article/object/object-user-props.svg)

The last property may end with a comma:

```
let user = {
  name: "John",
  age: 30,
}
```

That’s a “trailing” or “hanging” comma. It makes lines look identical. So adding, removing, or moving properties is easier.

> **One-line summary:** An object is a set of “key: value” pairs — you can add, read, change, and delete them anytime with dot notation and `delete`.

## [Square brackets](#square-brackets)

Some property names break the dot. This section shows the fix: square brackets.

For multiword properties, dot access fails:

```
// this would give a syntax error
user.likes birds = true
```

JavaScript can’t parse that. It reads `user.likes` first, then trips over the unexpected `birds` and throws a syntax error.

Why? The dot demands a valid variable identifier as the key. That means: no spaces, no leading digit, no special characters (only `$` and `_` are allowed).

Square bracket notation lifts that limit. It accepts any string:

```
let user = {};

// set
user["likes birds"] = true;

// get
alert(user["likes birds"]); // true

// delete
delete user["likes birds"];
```

Now everything works. Note that the string inside the brackets must be quoted (any quote type is fine).

Square brackets can do something the dot cannot: take the property name from an expression — for example, from a variable:

```
let key = "likes birds";

// same as user["likes birds"] = true;
user[key] = true;
```

Here, `key` may be computed at run-time or come from user input. Then we use it to fetch the property. That’s real flexibility.

For instance:

```
let user = {
  name: "John",
  age: 30
};

let key = prompt("What do you want to know about the user?", "name");

// access by variable
alert( user[key] ); // John (if enter "name")
```

The dot notation cannot do this:

```
let user = {
  name: "John",
  age: 30
};

let key = "name";
alert( user.key ) // undefined
```

### [Computed properties](#computed-properties)

This section introduces a shortcut: computing the key while writing the object itself.

You can use square brackets inside an object literal, right at creation time. That’s called *computed properties*.

For instance:

```
let fruit = prompt("Which fruit to buy?", "apple");

let bag = {
  [fruit]: 5, // the name of the property is taken from the variable fruit
};

alert( bag.apple ); // 5 if fruit="apple"
```

The idea is simple: `[fruit]` means “take the property name from `fruit`”.

So if a visitor types `"apple"`, `bag` becomes `{apple: 5}`.

It works exactly like this:

```
let fruit = prompt("Which fruit to buy?", "apple");
let bag = {};

// take property name from the fruit variable
bag[fruit] = 5;
```

…But the bracket version reads nicer.

Complex expressions work inside the brackets too:

```
let fruit = 'apple';
let bag = {
  [fruit + 'Computers']: 5 // bag.appleComputers = 5
};
```

Square brackets are more powerful than the dot. They accept any names and any variables. The trade-off: they’re longer to type.

So the rule of thumb is simple. Known, simple names → use the dot. Anything dynamic or unusual → use square brackets.

> **One-line summary:** Use square brackets for multiword keys or when the key comes from a variable — the dot only works for simple, fixed names.

## [Property value shorthand](#property-value-shorthand)

This section teaches a typing shortcut you’ll see in almost every real codebase.

In real code, we often reuse existing variables as property values.

For instance:

```
function makeUser(name, age) {
  return {
    name: name,
    age: age,
    // ...other properties
  };
}

let user = makeUser("John", 30);
alert(user.name); // John
```

In the example above, each property shares its name with a variable. This pattern is so common that JavaScript got a special *property value shorthand*.

Instead of `name:name`, just write `name`:

```
function makeUser(name, age) {
  return {
    name, // same as name: name
    age,  // same as age: age
    // ...
  };
}
```

Normal properties and shorthands mix freely in one object:

```
let user = {
  name,  // same as name:name
  age: 30
};
```

> **One-line summary:** When the variable name matches the key, `{ name }` is a shorter way to write `{ name: name }`.

## [Property names limitations](#property-names-limitations)

This section answers: what names can a property have? The short answer — almost anything.

Variables can’t be named with reserved words like “for”, “let”, “return”, and so on.

Object properties ignore that rule completely:

```
// these properties are all right
let obj = {
  for: 1,
  let: 2,
  return: 3
};

alert( obj.for + obj.let + obj.return );  // 6
```

In short: no limits on property names. They can be any strings or symbols (a special identifier type, covered later).

Other types are auto-converted to strings. It’s like writing a number on a name tag — the tag itself is still text.

For example, the number `0` becomes the string `"0"` when used as a key:

```
let obj = {
  0: "test" // same as "0": "test"
};

// both alerts access the same property (the number 0 is converted to string "0")
alert( obj["0"] ); // test
alert( obj[0] ); // test (same property)
```

One gotcha: a special property named `__proto__`. You can’t set it to a non-object value:

```
let obj = {};
obj.__proto__ = 5; // assign a number
alert(obj.__proto__); // [object Object] - the value is an object, didn't work as intended
```

The code shows it: assigning the primitive `5` is silently ignored.

We’ll explain the special nature of `__proto__` in [subsequent chapters](/prototype-inheritance), and show [ways to fix](/prototype-methods) this behavior.

> **One-line summary:** Property names are almost unrestricted — any string works, numbers become strings, only `__proto__` behaves specially.

## [Property existence test, “in” operator](#property-existence-test-in-operator)

This section shows how to check whether a property exists — a question JavaScript answers very forgivingly.

A notable JavaScript trait: you can read *any* property of an object. If it doesn’t exist, there’s no error!

Reading a missing property just returns `undefined`. So that’s one way to test existence:

```
let user = {};

alert( user.noSuchProperty === undefined ); // true means "no such property"
```

There’s also a dedicated operator for this: `"in"`. Think of it as asking the cabinet: “is there a file with this label?”

The syntax is:

```
"key" in object
```

For instance:

```
let user = { name: "John", age: 30 };

alert( "age" in user ); // true, user.age exists
alert( "blabla" in user ); // false, user.blabla doesn't exist
```

Note the left side of `in`: it must be a *property name*. Usually a quoted string.

Without quotes, JavaScript treats the left side as a variable holding the name:

```
let user = { age: 30 };

let key = "age";
alert( key in user ); // true, property "age" exists
```

Why does `in` exist? Isn’t comparing with `undefined` enough?

Most of the time, yes — the comparison works fine. But there’s one case where it fails, while `"in"` stays correct.

The case: a property exists but stores `undefined`:

```
let obj = {
  test: undefined
};

alert( obj.test ); // it's undefined, so - no such property?

alert( "test" in obj ); // true, the property does exist!
```

In the code above, `obj.test` technically exists. So `in` gives the right answer.

This situation is rare, though. Assigning `undefined` explicitly is discouraged — we use `null` for “unknown” or “empty” values instead. So `in` is an exotic guest in real code.

> **One-line summary:** Use `"key" in obj` to check for existence — unlike `=== undefined`, it stays correct even when a property holds `undefined`.

## [The "for..in" loop](#forin)

This section shows how to visit every key of an object, one by one.

To walk over all keys of an object, JavaScript has a special loop form: `for..in`. It’s a completely different thing from the `for(;;)` construct we studied before.

The syntax:

```
for (key in object) {
  // executes the body for each key among object properties
}
```

For instance, let’s print all properties of `user`:

```
let user = {
  name: "John",
  age: 30,
  isAdmin: true
};

for (let key in user) {
  // keys
  alert( key );  // name, age, isAdmin
  // values for the keys
  alert( user[key] ); // John, 30, true
}
```

Note that all “for” constructs let you declare the looping variable inside the loop, like `let key` here.

The name `key` isn’t required either. For instance, `"for (let prop in obj)"` is also widely used.

### [Ordered like an object](#ordered-like-an-object)

This section answers a practical question: in which order does `for..in` visit the keys?

Are objects ordered? If we loop over an object, do properties come out in the order they were added? Can we rely on that?

The short answer: “ordered in a special fashion”. Integer properties get sorted; the rest keep creation order. Details follow.

Let’s look at an object with phone codes:

```
let codes = {
  "49": "Germany",
  "41": "Switzerland",
  "44": "Great Britain",
  // ..,
  "1": "USA"
};

for (let code in codes) {
  alert(code); // 1, 41, 44, 49
}
```

We might use this object to offer a list of options to the user. For a German audience, we’d probably want `49` first.

But running the code shows a different picture:

- USA (1) goes first
- then Switzerland (41) and so on.

The phone codes come out sorted ascending, because they are integers: `1, 41, 44, 49`.

Integer properties? What does that mean?

Here, “integer property” means a string that converts to an integer and back without changing. Like a round trip: leave home as `"49"`, come back still `"49"`.

So `"49"` qualifies. But `"+49"` and `"1.2"` do not:

```
// Number(...) explicitly converts to a number
// Math.trunc is a built-in function that removes the decimal part
alert( String(Math.trunc(Number("49"))) ); // "49", same, integer property
alert( String(Math.trunc(Number("+49"))) ); // "49", not same "+49" ⇒ not integer property
alert( String(Math.trunc(Number("1.2"))) ); // "1", not same "1.2" ⇒ not integer property
```

…For non-integer keys, the opposite holds: they stay in creation order. For instance:

```
let user = {
  name: "John",
  surname: "Smith"
};
user.age = 25; // add one more

// non-integer properties are listed in the creation order
for (let prop in user) {
  alert( prop ); // name, surname, age
}
```

So, to fix the phone codes, we can “cheat”: make the keys non-integer. A plus `"+"` sign before each code is enough.

Like this:

```
let codes = {
  "+49": "Germany",
  "+41": "Switzerland",
  "+44": "Great Britain",
  // ..,
  "+1": "USA"
};

for (let code in codes) {
  alert( +code ); // 49, 41, 44, 1
}
```

Now it works as intended.

> **One-line summary:** `for..in` sorts integer-like keys numerically but keeps other keys in creation order — add `"+"` to keys if you need creation order.

## [Summary](#summary)

Objects are associative arrays with several special features. Picture them as cabinets with labeled files: each label is a key, each file is a value.

They store properties (key-value pairs), where:

- Property keys must be strings or symbols (usually strings).
- Values can be of any type.

To access a property, we can use:

- The dot notation: `obj.property`.
- Square brackets notation `obj["property"]`. Square brackets allow taking the key from a variable, like `obj[varWithKey]`.

Additional operators:

- To delete a property: `delete obj.prop`.
- To check if a property with the given key exists: `"key" in obj`.
- To iterate over an object: `for (let key in obj)` loop.

Everything here describes a “plain object”, or just `Object`.

JavaScript has many other kinds of objects:

- `Array` to store ordered data collections,
- `Date` to store the information about the date and time,
- `Error` to store the information about an error.
- …And so on.

Each has special features we’ll study later. People sometimes say “Array type” or “Date type”. Formally, though, they all belong to one “object” data type — they just extend it in various ways.

Objects are very powerful. Here we’ve only scratched the surface of a huge topic. We’ll keep working with objects throughout the tutorial.

> **One-line summary:** An object stores “key: value” pairs; you can read with `.` or `[]`, and manage keys with `delete`, `in`, and `for..in`.

---

---

## Tasks

## [Tasks](#tasks)

### [Hello, object](#hello-object)

importance: 5

Write code, one line per action:

1. Create an empty object `user`.
2. Add the property `name` with the value `John`.
3. Add the property `surname` with the value `Smith`.
4. Change the value of the `name` to `Pete`.
5. Remove the property `name` from the object.

solution

```
let user = {};
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
delete user.name;
```

> **One-line summary:** Practice the full property lifecycle: create, add, update, delete.

### [Check for emptiness](#check-for-emptiness)

importance: 5

Write the function `isEmpty(obj)` which returns `true` if the object has no properties, `false` otherwise.

It should work like this:

```
let schedule = {};

alert( isEmpty(schedule) ); // true

schedule["8:30"] = "get up";

alert( isEmpty(schedule) ); // false
```

[Open a sandbox with tests.](https://plnkr.co/edit/pUmzYUWsFLsINnYc?p=preview)

solution

Just loop over the object. If even one property shows up, `return false` right away.

```
function isEmpty(obj) {
  for (let key in obj) {
    // if the loop has started, there is a property
    return false;
  }
  return true;
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/T2UGamT15SRs5Zsd?p=preview)

> **One-line summary:** An empty object is one where `for..in` never runs even once.

### [Sum object properties](#sum-object-properties)

importance: 5

We have an object storing our team’s salaries:

```
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
```

Write the code to sum all salaries and store the result in `sum`. It should be `390` in the example above.

If `salaries` is empty, the result must be `0`.

solution

```
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
};

let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
}

alert(sum); // 390
```

> **One-line summary:** Start a counter at `0`, then loop with `for..in` and add up every value.

### [Multiply numeric property values by 2](#multiply-numeric-property-values-by-2)

importance: 3

Create a function `multiplyNumeric(obj)` that multiplies every numeric property value of `obj` by `2`.

For instance:

```
// before the call
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNumeric(menu);

// after the call
menu = {
  width: 400,
  height: 600,
  title: "My menu"
};
```

Note that `multiplyNumeric` doesn’t need to return anything. It should modify the object in-place.

P.S. Use `typeof` to check for a number here.

[Open a sandbox with tests.](https://plnkr.co/edit/Ug2Qh01TgHmOdIOL?p=preview)

solution

```
function multiplyNumeric(obj) {
  for (let key in obj) {
    if (typeof obj[key] == 'number') {
      obj[key] *= 2;
    }
  }
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/ktw3kzoedDNy1Lnq?p=preview)

> **One-line summary:** Loop over all keys, use `typeof` to spot numbers, and double them right inside the object.