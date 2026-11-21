# JSON methods, toJSON

> Source: [https://javascript.info/json](https://javascript.info/json)

<!-- fetched: 2026-09-14 -->

Imagine you have a complex object. You want to turn it into a string. Maybe to send it over a network, or just to print it for logging.

Naturally, that string should keep all the important properties.

Here is one way we could do it by hand:

```
let user = {
  name: "John",
  age: 30,

  toString() {
    return `{name: "${this.name}", age: ${this.age}}`;
  }
};

alert(user); // {name: "John", age: 30}
```

…But real projects change all the time. New properties get added. Old ones get renamed or removed. Updating `toString` by hand every time is a pain. You could loop over properties instead. But what if the object is complex and has nested objects inside? Then you would have to convert those by hand too.

Good news: you don’t have to write any of that code. The problem has already been solved for you.

> **One-line summary:** Turning objects into strings by hand breaks easily; JSON does this job for you.

## [JSON.stringify](#json-stringify)

What is JSON? Think of it as a standard cardboard box for data. You pack your object in, and any language — Ruby, PHP, Java, whatever — can open the same box. The [JSON](https://en.wikipedia.org/wiki/JSON) (JavaScript Object Notation) is a general format to represent values and objects. It is described in the [RFC 4627](https://tools.ietf.org/html/rfc4627) standard. It started as a JavaScript thing. But now most languages have libraries for it. So it’s easy to exchange data when the client uses JavaScript and the server is written in Ruby/PHP/Java/Whatever.

JavaScript gives you two methods:

- `JSON.stringify` to convert objects into JSON.
- `JSON.parse` to convert JSON back into an object.

For instance, here we `JSON.stringify` a student:

```
let student = {
  name: 'John',
  age: 30,
  isAdmin: false,
  courses: ['html', 'css', 'js'],
  spouse: null
};

let json = JSON.stringify(student);

alert(typeof json); // we've got a string!

alert(json);
/* JSON-encoded object:
{
  "name": "John",
  "age": 30,
  "isAdmin": false,
  "courses": ["html", "css", "js"],
  "spouse": null
}
*/
```

The method `JSON.stringify(student)` takes the object and converts it into a string. Think of it as a snapshot of your object, flattened into plain text.

The resulting `json` string is called a *JSON-encoded* or *serialized* or *stringified* or *marshalled* object. Different words, same idea. It’s now ready to send over the wire or store as plain text.

A JSON-encoded object looks different from the object literal in code. Two important differences:

- Strings use double quotes. No single quotes or backticks in JSON. So `'John'` becomes `"John"`.
- Object property names are double-quoted too. That’s obligatory. So `age:30` becomes `"age":30`.

`JSON.stringify` works on primitives as well.

JSON supports following data types:

- Objects `{ ... }`
- Arrays `[ ... ]`
- Primitives:
  - strings,
  - numbers,
  - boolean values `true/false`,
  - `null`.

For instance:

```
// a number in JSON is just a number
alert( JSON.stringify(1) ) // 1

// a string in JSON is still a string, but double-quoted
alert( JSON.stringify('test') ) // "test"

alert( JSON.stringify(true) ); // true

alert( JSON.stringify([1, 2, 3]) ); // [1,2,3]
```

JSON only stores plain data. It’s a data-only, language-independent specification. So some JavaScript-specific object properties are skipped by `JSON.stringify`.

Namely:

- Function properties (methods).
- Symbolic keys and values.
- Properties that store `undefined`.

```
let user = {
  sayHi() { // ignored
    alert("Hello");
  },
  [Symbol("id")]: 123, // ignored
  something: undefined // ignored
};

alert( JSON.stringify(user) ); // {} (empty object)
```

Usually that’s fine — methods are not data anyway. If it’s not what we want, we’ll see soon how to customize the process.

Here’s a nice bonus: nested objects are supported and converted automatically. You don’t have to do anything extra.

For instance:

```
let meetup = {
  title: "Conference",
  room: {
    number: 23,
    participants: ["john", "ann"]
  }
};

alert( JSON.stringify(meetup) );
/* The whole structure is stringified:
{
  "title":"Conference",
  "room":{"number":23,"participants":["john","ann"]},
}
*/
```

One important limitation: there must be no circular references.

What is a circular reference? It’s like two people each saying “I’ll speak after you” — nobody ever starts. Here, one object points to a second one, and the second points back to the first.

For instance:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: ["john", "ann"]
};

meetup.place = room;       // meetup references room
room.occupiedBy = meetup; // room references meetup

JSON.stringify(meetup); // Error: Converting circular structure to JSON
```

Here, the conversion fails because of the circular reference: `room.occupiedBy` references `meetup`, and `meetup.place` references `room`. JSON would loop forever, so it just gives up with an error.

![](/article/json/json-meetup.svg)

> **One-line summary:** `JSON.stringify` packs objects (and nested ones) into a JSON string, but it skips methods, symbols, and `undefined`, and it fails on circular references.

## [Excluding and transforming: replacer](#excluding-and-transforming-replacer)

Sometimes plain stringify is not enough. This section shows how to filter or change values while converting, using the second argument called `replacer`.

The full syntax of `JSON.stringify` is:

```
let json = JSON.stringify(value[, replacer, space])
```

value
:   A value to encode.

replacer
:   Array of properties to encode or a mapping function `function(key, value)`.

space
:   Amount of space to use for formatting

Most of the time, `JSON.stringify` is used with the first argument only. But if we need to fine-tune the process — for example, to filter out circular references — we can use the second argument.

If we pass an array of property names, only those properties will be encoded. Everything else is dropped.

For instance:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, ['title', 'participants']) );
// {"title":"Conference","participants":[{},{}]}
```

Here we are probably too strict. The property list applies to the whole object structure, all the way down. The objects in `participants` come out empty, because `name` is not in the list.

Let’s include every property in the list, except `room.occupiedBy` — the one that would cause the circular reference:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']) );
/*
{
  "title":"Conference",
  "participants":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

Now everything except `occupiedBy` is serialized. But the list of properties is quite long.

Fortunately, we can use a function instead of an array as the `replacer`.

Think of the function as a guard at the door. It checks every `(key, value)` pair going through, and decides what happens:

- return the “replaced” value — it will be used instead of the original one;
- return `undefined` — the property is skipped.

In our case, we can return `value` “as is” for everything except `occupiedBy`. To ignore `occupiedBy`, the code below returns `undefined`:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, function replacer(key, value) {
  alert(`${key}: ${value}`);
  return (key == 'occupiedBy') ? undefined : value;
}));

/* key:value pairs that come to replacer:
:             [object Object]
title:        Conference
participants: [object Object],[object Object]
0:            [object Object]
name:         John
1:            [object Object]
name:         Alice
place:        [object Object]
number:       23
occupiedBy: [object Object]
*/
```

Please note that the `replacer` function gets every key/value pair, including nested objects and array items. It is applied recursively. Inside `replacer`, `this` is the object that contains the current property.

The first call is special. It is made using a special “wrapper object”: `{"": meetup}`. In other words, the first `(key, value)` pair has an empty key, and the value is the target object as a whole. That’s why the first line is `":[object Object]"` in the example above.

The idea is to give `replacer` as much power as possible: it can analyze and even replace or skip the whole object if needed.

> **One-line summary:** Pass an array or a function as `replacer` to decide exactly which values get encoded and how.

## [Formatting: space](#formatting-space)

By default, the JSON string comes out as one long line. Hard to read for humans. This section shows how to make it pretty, using the third argument.

The third argument of `JSON.stringify(value, replacer, space)` is the number of spaces to use for pretty formatting.

Previously, all stringified objects had no indents and no extra spaces. That’s fine when we send an object over a network. The `space` argument is used exclusively for nice output.

Here `space = 2` tells JavaScript to show nested objects on multiple lines, with indentation of 2 spaces inside an object:

```
let user = {
  name: "John",
  age: 25,
  roles: {
    isAdmin: false,
    isEditor: true
  }
};

alert(JSON.stringify(user, null, 2));
/* two-space indents:
{
  "name": "John",
  "age": 25,
  "roles": {
    "isAdmin": false,
    "isEditor": true
  }
}
*/

/* for JSON.stringify(user, null, 4) the result would be more indented:
{
    "name": "John",
    "age": 25,
    "roles": {
        "isAdmin": false,
        "isEditor": true
    }
}
*/
```

The third argument can also be a string. In that case, the string is used for indentation instead of a number of spaces.

Remember: the `space` parameter is used solely for logging and nice output. It doesn’t change the data itself.

> **One-line summary:** The third argument `space` only makes the JSON string prettier for humans to read.

## [Custom “toJSON”](#custom-tojson)

Some objects want to control their own JSON look. This section shows how, with a `toJSON` method.

Like `toString` for string conversion, an object may provide a `toJSON` method for to-JSON conversion. It’s like the object carrying its own business card: whenever `JSON.stringify` meets it, the card is used automatically.

For instance:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  date: new Date(Date.UTC(2017, 0, 1)),
  room
};

alert( JSON.stringify(meetup) );
/*
  {
    "title":"Conference",
    "date":"2017-01-01T00:00:00.000Z",  // (1)
    "room": {"number":23}               // (2)
  }
*/
```

Here we can see that `date` `(1)` became a string. That’s because all dates have a built-in `toJSON` method which returns such a string.

Now let’s add a custom `toJSON` for our object `room` `(2)`:

```
let room = {
  number: 23,
  toJSON() {
    return this.number;
  }
};

let meetup = {
  title: "Conference",
  room
};

alert( JSON.stringify(room) ); // 23

alert( JSON.stringify(meetup) );
/*
  {
    "title":"Conference",
    "room": 23
  }
*/
```

As we can see, `toJSON` is used both for the direct call `JSON.stringify(room)` and when `room` is nested inside another encoded object. One method, everywhere.

> **One-line summary:** If an object has `toJSON`, `JSON.stringify` calls it automatically, both at top level and when nested.

## [JSON.parse](#json-parse)

We can pack objects into JSON. Now we need the way back. This section covers decoding, with [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse).

The syntax:

```
let value = JSON.parse(str[, reviver]);
```

str
:   JSON-string to parse.

reviver
:   Optional function(key,value) that will be called for each `(key, value)` pair and can transform the value.

For instance:

```
// stringified array
let numbers = "[0, 1, 2, 3]";

numbers = JSON.parse(numbers);

alert( numbers[1] ); // 1
```

Or for nested objects:

```
let userData = '{ "name": "John", "age": 35, "isAdmin": false, "friends": [0,1,2,3] }';

let user = JSON.parse(userData);

alert( user.friends[1] ); // 1
```

The JSON may be as complex as necessary. Objects and arrays can include other objects and arrays. But everything must obey the same JSON format.

Here are typical mistakes in hand-written JSON (sometimes we have to write it for debugging purposes):

```
let json = `{
  name: "John",                     // mistake: property name without quotes
  "surname": 'Smith',               // mistake: single quotes in value (must be double)
  'isAdmin': false                  // mistake: single quotes in key (must be double)
  "birthday": new Date(2000, 2, 3), // mistake: no "new" is allowed, only bare values
  "friends": [0,1,2,3]              // here all fine
}`;
```

One more quirk: JSON does not support comments. Adding a comment to JSON makes it invalid. Strict, but fair.

There’s another format named [JSON5](https://json5.org/), which allows unquoted keys, comments etc. But this is a standalone library, not in the specification of the language.

The regular JSON is that strict for a reason. Not because its developers are lazy, but to allow easy, reliable and very fast implementations of the parsing algorithm.

> **One-line summary:** `JSON.parse` turns a JSON string back into a value, but the string must follow the strict JSON format — double quotes, no comments.

## [Using reviver](#using-reviver)

Here’s a real-world problem. Data comes back from the server as a JSON string. But some values — like dates — arrive as plain strings, not objects. This section fixes that with a “reviver” function.

Imagine, we got a stringified `meetup` object from the server.

It looks like this:

```
// title: (meetup title), date: (meetup date)
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';
```

…And now we need to *deserialize* it, to turn it back into a JavaScript object.

Let’s do it by calling `JSON.parse`:

```
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';

let meetup = JSON.parse(str);

alert( meetup.date.getDate() ); // Error!
```

Whoops! An error!

The value of `meetup.date` is a string, not a `Date` object. JSON has no memory of what the value used to be. How could `JSON.parse` know that it should transform that string into a `Date`? It can’t guess — unless we tell it.

Let’s pass to `JSON.parse` a reviving function as the second argument. It returns all values “as is”, but `date` becomes a `Date`:

```
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';

let meetup = JSON.parse(str, function(key, value) {
  if (key == 'date') return new Date(value);
  return value;
});

alert( meetup.date.getDate() ); // now works!
```

By the way, that works for nested objects as well. The reviver runs on every pair, at any depth:

```
let schedule = `{
  "meetups": [
    {"title":"Conference","date":"2017-11-30T12:00:00.000Z"},
    {"title":"Birthday","date":"2017-04-18T12:00:00.000Z"}
  ]
}`;

schedule = JSON.parse(schedule, function(key, value) {
  if (key == 'date') return new Date(value);
  return value;
});

alert( schedule.meetups[1].date.getDate() ); // works!
```

> **One-line summary:** Pass a reviver function as the second argument of `JSON.parse` to turn plain strings (like dates) back into real objects.

## [Summary](#summary)

- JSON is a data format with its own independent standard, plus libraries for most programming languages.
- JSON supports plain objects, arrays, strings, numbers, booleans, and `null`.
- JavaScript provides [JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) to serialize into JSON and [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) to read from JSON.
- Both methods support transformer functions for smart reading/writing.
- If an object has `toJSON`, then it is called by `JSON.stringify`.

> **One-line summary:** `JSON.stringify` and `JSON.parse` are the two-way bridge between JavaScript objects and the universal JSON data format.

---

---

## Tasks

## [Tasks](#tasks)

### [Turn the object into JSON and back](#turn-the-object-into-json-and-back)

importance: 5

Turn the `user` into a JSON string, and then read it back into another variable.

```
let user = {
  name: "John Smith",
  age: 35
};
```

solution

```
let user = {
  name: "John Smith",
  age: 35
};

let user2 = JSON.parse(JSON.stringify(user));
```

> **One-line summary:** `JSON.parse(JSON.stringify(user))` makes a copy of the object by round-tripping it through JSON.

### [Exclude backreferences](#exclude-backreferences)

importance: 5

In simple cases of circular references, we can drop an offending property from serialization by its name.

But sometimes we can’t just use the name, because it may point both to circular references and to normal properties. Then we should check the property by its value instead.

Write a `replacer` function that stringifies everything, but removes properties that reference `meetup`:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  occupiedBy: [{name: "John"}, {name: "Alice"}],
  place: room
};

// circular references
room.occupiedBy = meetup;
meetup.self = meetup;

alert( JSON.stringify(meetup, function replacer(key, value) {
  /* your code */
}));

/* result should be:
{
  "title":"Conference",
  "occupiedBy":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

solution

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  occupiedBy: [{name: "John"}, {name: "Alice"}],
  place: room
};

room.occupiedBy = meetup;
meetup.self = meetup;

alert( JSON.stringify(meetup, function replacer(key, value) {
  return (key != "" && value == meetup) ? undefined : value;
}));

/*
{
  "title":"Conference",
  "occupiedBy":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

Here we also need to test `key==""` to exclude the first call, where it is normal that `value` is `meetup`.

> **One-line summary:** In the replacer, return `undefined` for any value that equals `meetup` — that cuts off all circular references.