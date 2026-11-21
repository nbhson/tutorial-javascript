# Object to primitive conversion

> Source: [https://javascript.info/object-toprimitive](https://javascript.info/object-toprimitive)

<!-- fetched: 2026-09-14 -->

What happens when objects are added `obj1 + obj2`, subtracted `obj1 - obj2` or printed using `alert(obj)`?

Here is the plain answer. JavaScript does not let you teach operators how to treat objects. In languages like Ruby or C++, you can write a special method that runs when you add objects. JavaScript has no such hook.

So what does JavaScript do instead? It auto-converts objects to primitives. Think of a cashier refusing your custom item and ringing up a standard one instead. Then the operation runs on those primitives.

That gives us an important limitation. The result of `obj1 + obj2` (or any math operation) can never be another object!

Say you build objects for vectors or matrices. You might hope `v1 + v2` returns a new "summed" vector object. That trick is off the table — JavaScript will not allow it.

Because of this, real projects avoid math on objects. When you see it, it is almost always a coding mistake.

This chapter explains how an object converts to a primitive, and how you can customize that conversion. Why learn it? Two reasons:

1. It helps you understand strange bugs, when such an operation happens by accident.
2. There are useful exceptions, like subtracting or comparing dates (`Date` objects). We will meet them later.

## [Conversion rules](#conversion-rules)

In the chapter [Type Conversions](/type-conversions) we saw how primitives convert to numeric, string and boolean values. Objects were left as a gap. Now that we know methods and symbols, we can fill that gap.

The rules are short:

1. There is no conversion to boolean. All objects are `true` in a boolean context. Simple as that — an empty box is still a box, so it counts as "something exists". Only numeric and string conversions exist.
2. The numeric conversion happens when we subtract objects or apply math functions. For instance, `Date` objects (covered in the chapter [Date and time](/date)) can be subtracted. The result of `date1 - date2` is the time difference between two dates.
3. The string conversion usually happens when we output an object with `alert(obj)` and in similar contexts.

We can implement string and numeric conversion ourselves, using special object methods.

Now let's get into technical details. It's the only way to cover the topic in depth.

> **One-line summary:** Objects never convert to boolean; only number and string conversions exist, and you can customize both.

## [Hints](#hints)

How does JavaScript decide which conversion to apply?

There are three variants of type conversion, used in different situations. They're called "hints", as described in the [specification](https://tc39.github.io/ecma262/#sec-toprimitive). A hint is like the label on a delivery box: it tells JavaScript what the receiver expects.

`"string"`
:   For an object-to-string conversion, when the operation expects a string, like `alert`:

    ```
    // output
    alert(obj);

    // using object as a property key
    anotherObj[obj] = 123;
    ```

`"number"`
:   For an object-to-number conversion, like when we're doing maths:

    ```
    // explicit conversion
    let num = Number(obj);

    // maths (except binary plus)
    let n = +obj; // unary plus
    let delta = date1 - date2;

    // less/greater comparison
    let greater = user1 > user2;
    ```

    Most built-in math functions also use this conversion.

`"default"`
:   Occurs in rare cases when the operator is "not sure" what type to expect.

    For instance, binary plus `+` can work with strings (it concatenates them) and with numbers (it adds them). So if a binary plus gets an object, it uses the `"default"` hint to convert it.

    Also, if an object is compared using `==` with a string, number or a symbol, it's unclear which conversion fits. So the `"default"` hint is used.

    ```
    // binary plus uses the "default" hint
    let total = obj1 + obj2;

    // obj == number uses the "default" hint
    if (user == 1) { ... };
    ```

    The greater/less comparison operators, such as `<` `>`, can work with strings and numbers too. Still, they use the `"number"` hint, not `"default"`. That's for historical reasons.

In practice, things are simpler.

All built-in objects — except one case (`Date`, we'll learn it later) — implement `"default"` conversion the same way as `"number"`. We should probably do the same.

Still, it's important to know all 3 hints. Soon we'll see why.

**To do the conversion, JavaScript tries to find and call three object methods:**

1. Call `obj[Symbol.toPrimitive](hint)` – the method with the symbolic key `Symbol.toPrimitive` (system symbol), if such method exists,
2. Otherwise if hint is `"string"`
   - try calling `obj.toString()` or `obj.valueOf()`, whatever exists.
3. Otherwise if hint is `"number"` or `"default"`
   - try calling `obj.valueOf()` or `obj.toString()`, whatever exists.

> **One-line summary:** Three hints — `"string"`, `"number"`, `"default"` — tell JavaScript what kind of primitive to request from an object.

## [Symbol.toPrimitive](#symbol-toprimitive)

Let's start from the first method. There's a built-in symbol named `Symbol.toPrimitive`. Use it to name the conversion method, like this:

```
obj[Symbol.toPrimitive] = function(hint) {
  // here goes the code to convert this object to a primitive
  // it must return a primitive value
  // hint = one of "string", "number", "default"
};
```

Think of it as a dedicated front desk. Whatever the visitor asks for — a string or a number — the same desk hands it over.

If the method `Symbol.toPrimitive` exists, it's used for all hints, and no more methods are needed.

For instance, here `user` implements it:

```
let user = {
  name: "John",
  money: 1000,

  [Symbol.toPrimitive](hint) {
    alert(`hint: ${hint}`);
    return hint == "string" ? `{name: "${this.name}"}` : this.money;
  }
};

// conversions demo:
alert(user); // hint: string -> {name: "John"}
alert(+user); // hint: number -> 1000
alert(user + 500); // hint: default -> 1500
```

As the code shows, `user` becomes a self-descriptive string or a money amount, depending on the conversion. The single method `user[Symbol.toPrimitive]` handles all conversion cases.

> **One-line summary:** `Symbol.toPrimitive` is one method that handles every hint — it gets the hint as an argument and returns a primitive.

## [toString/valueOf](#tostring-valueof)

If there's no `Symbol.toPrimitive`, JavaScript tries two older methods: `toString` and `valueOf`. Picture a name tag (`toString`) and a price tag (`valueOf`).

- For the `"string"` hint: call `toString` first. If it doesn't exist, or it returns an object instead of a primitive, then call `valueOf` (so `toString` has priority for string conversions).
- For other hints: call `valueOf` first. If it doesn't exist, or it returns an object instead of a primitive, then call `toString` (so `valueOf` has priority for maths).

Methods `toString` and `valueOf` come from ancient times. They are not symbols (symbols did not exist back then), but "regular" string-named methods. They provide an alternative "old-style" way to implement the conversion.

These methods must return a primitive value. If `toString` or `valueOf` returns an object, that result is ignored (same as if there were no method).

By default, a plain object has these `toString` and `valueOf` methods:

- The `toString` method returns a string `"[object Object]"` — like a blank name tag.
- The `valueOf` method returns the object itself.

Here's the demo:

```
let user = {name: "John"};

alert(user); // [object Object]
alert(user.valueOf() === user); // true
```

So if we use an object as a string, like in an `alert`, we see `[object Object]` by default.

The default `valueOf` is mentioned here only for completeness. As you can see, it returns the object itself, so it gets ignored. Don't ask why — historical reasons. We can assume it doesn't exist.

Let's implement these methods to customize the conversion.

For instance, here `user` does the same as above using `toString` and `valueOf` instead of `Symbol.toPrimitive`:

```
let user = {
  name: "John",
  money: 1000,

  // for hint="string"
  toString() {
    return `{name: "${this.name}"}`;
  },

  // for hint="number" or "default"
  valueOf() {
    return this.money;
  }

};

alert(user); // toString -> {name: "John"}
alert(+user); // valueOf -> 1000
alert(user + 500); // valueOf -> 1500
```

As we can see, the behavior matches the previous example with `Symbol.toPrimitive`.

Often we want one "catch-all" place for all primitive conversions. In that case, we can implement `toString` only, like this:

```
let user = {
  name: "John",

  toString() {
    return this.name;
  }
};

alert(user); // toString -> John
alert(user + 500); // toString -> John500
```

Without `Symbol.toPrimitive` and `valueOf`, `toString` handles all primitive conversions.

> **One-line summary:** No `Symbol.toPrimitive`? Then `toString` serves the string hint, `valueOf` serves the rest — and both must return primitives.

### [A conversion can return any primitive type](#a-conversion-can-return-any-primitive-type)

Here's the important thing about all primitive-conversion methods: they do not necessarily return the "hinted" primitive.

There is no control over whether `toString` returns exactly a string. Nor over whether `Symbol.toPrimitive` returns a number for the hint `"number"`.

The only mandatory thing: these methods must return a primitive, not an object.

Historical notes

For historical reasons, if `toString` or `valueOf` returns an object, there's no error. The value is just ignored (like if the method didn't exist). In ancient times JavaScript had no good "error" concept.

In contrast, `Symbol.toPrimitive` is stricter. It *must* return a primitive, otherwise there will be an error.

> **One-line summary:** Conversion methods may return any primitive type — the only strict rule is "primitive, not object".

## [Further conversions](#further-conversions)

As we know, many operators and functions perform type conversions. For example, multiplication `*` converts operands to numbers.

If we pass an object, the calculation happens in two stages:

1. The object is converted to a primitive (using the rules above).
2. If the operation needs it, the resulting primitive is converted again.

For instance:

```
let obj = {
  // toString handles all conversions in the absence of other methods
  toString() {
    return "2";
  }
};

alert(obj * 2); // 4, object converted to primitive "2", then multiplication made it a number
```

Step by step:

1. The multiplication `obj * 2` first converts the object to a primitive (the string `"2"`).
2. Then `"2" * 2` becomes `2 * 2` (the string converts to a number).

Binary plus behaves differently here. It gladly accepts a string, so it concatenates:

```
let obj = {
  toString() {
    return "2";
  }
};

alert(obj + 2); // "22" ("2" + 2), conversion to primitive returned a string => concatenation
```

> **One-line summary:** Objects convert to primitives first, then the primitive converts further — multiplication yields `4`, but plus yields `"22"`.

## [Summary](#summary)

The object-to-primitive conversion runs automatically. Many built-in functions and operators call it when they expect a primitive.

There are 3 types (hints) of it:

- `"string"` (for `alert` and other operations that need a string)
- `"number"` (for maths)
- `"default"` (few operators; usually objects implement it the same way as `"number"`)

The specification describes explicitly which operator uses which hint.

The conversion algorithm is:

1. Call `obj[Symbol.toPrimitive](hint)` if the method exists,
2. Otherwise if hint is `"string"`
   - try calling `obj.toString()` or `obj.valueOf()`, whatever exists.
3. Otherwise if hint is `"number"` or `"default"`
   - try calling `obj.valueOf()` or `obj.toString()`, whatever exists.

All these methods must return a primitive to work (if defined).

In practice, it's often enough to implement only `obj.toString()` as a "catch-all" method. It should return a "human-readable" representation of the object, for logging or debugging purposes.

> **One-line summary:** Conversion picks a hint, calls `Symbol.toPrimitive` or `toString`/`valueOf`, and needs a primitive back — often `toString` alone is enough.
