# Export and Import

> Source: [https://javascript.info/import-export](https://javascript.info/import-export)

<!-- fetched: 2026-09-14 -->

Export and import directives have several syntax variants.

Think of a module like a lunchbox. `export` is you putting food into the box. `import` is someone opening the box and taking food out. There are many ways to pack and unpack — this article walks through them all.

In the previous article we saw a simple use, now let’s explore more examples.

## [Export before declarations](#export-before-declarations)

This section shows the simplest packing style: label a declaration as exported right where you write it.

We can label any declaration as exported by placing `export` before it, be it a variable, function or a class.

How? Stick the word `export` right in front of the thing. Variable, function, class — all work. It’s like taping a “for sale” sticker on an item the moment you buy it.

For instance, here all exports are valid:

```
// export an array
export let months = ['Jan', 'Feb', 'Mar','Apr', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// export a constant
export const MODULES_BECAME_STANDARD_YEAR = 2015;

// export a class
export class User {
  constructor(name) {
    this.name = name;
  }
}
```

No semicolons after export class/function

> **One-line summary:** Putting `export` before a declaration is the quickest way to share it with other files.

Please note that `export` before a class or a function does not make it a [function expression](/function-expressions). It’s still a function declaration, albeit exported.

Most JavaScript style guides don’t recommend semicolons after function and class declarations.

That’s why there’s no need for a semicolon at the end of `export class` and `export function`:

```
export function sayHi(user) {
  alert(`Hello, ${user}!`);
}  // no ; at the end
```

> **One-line summary:** `export class`/`export function` keep their original form, so no semicolon is needed at the end.

## [Export apart from declarations](#export-apart-from-declarations)

Next: you don’t have to export at the moment of writing. You can declare first and pack later.

Also, we can put `export` separately.

Here we first declare, and then export:

```
// 📁 say.js
function sayHi(user) {
  alert(`Hello, ${user}!`);
}

function sayBye(user) {
  alert(`Bye, ${user}!`);
}

export {sayHi, sayBye}; // a list of exported variables
```

…Or, technically we could put `export` above functions as well.

> **One-line summary:** You can declare everything first, then pack selected items with `export {…}` in one line.

## [Import \*](#import)

This section is about unpacking: how to bring exports from another file into yours.

Usually, we put a list of what to import in curly braces `import {...}`, like this:

```
// 📁 main.js
import {sayHi, sayBye} from './say.js';

sayHi('John'); // Hello, John!
sayBye('John'); // Bye, John!
```

But if there’s a lot to import, we can import everything as an object using `import * as <obj>`, for instance:

It’s like grabbing the whole lunchbox instead of picking items one by one. Everything lands inside one named bag, say `say`, and you reach in as `say.sayHi`.

```
// 📁 main.js
import * as say from './say.js';

say.sayHi('John');
say.sayBye('John');
```

At first sight, “import everything” seems such a cool thing, short to write, why should we ever explicitly list what we need to import?

Well, there are few reasons.

1. Explicitly listing what to import gives shorter names: `sayHi()` instead of `say.sayHi()`.
2. Explicit list of imports gives better overview of the code structure: what is used and where. It makes code support and refactoring easier.

Don’t be afraid to import too much

Modern build tools, such as [webpack](https://webpack.js.org/) and others, bundle modules together and optimize them to speedup loading. They also remove unused imports.

For instance, if you `import * as library` from a huge code library, and then use only few methods, then unused ones [will not be included](https://github.com/webpack/webpack/tree/main/examples/harmony-unused#examplejs) into the optimized bundle.

> **One-line summary:** `import * as obj` grabs everything at once, but listing imports explicitly gives shorter names and a clearer code structure.

## [Import “as”](#import-as)

Sometimes the original name is long or clashes with another name. `as` lets you rename on arrival.

We can also use `as` to import under different names.

For instance, let’s import `sayHi` into the local variable `hi` for brevity, and import `sayBye` as `bye`:

```
// 📁 main.js
import {sayHi as hi, sayBye as bye} from './say.js';

hi('John'); // Hello, John!
bye('John'); // Bye, John!
```

> **One-line summary:** `import {sayHi as hi}` renames an import on the fly, like giving a nickname.

## [Export “as”](#export-as)

The same renaming trick works on the packing side too.

The similar syntax exists for `export`.

Let’s export functions as `hi` and `bye`:

```
// 📁 say.js
...
export {sayHi as hi, sayBye as bye};
```

Now `hi` and `bye` are official names for outsiders, to be used in imports:

```
// 📁 main.js
import * as say from './say.js';

say.hi('John'); // Hello, John!
say.bye('John'); // Bye, John!
```

> **One-line summary:** `export {sayHi as hi}` gives the exported item a public name, like a product label.

## [Export default](#export-default)

This section covers the second packing style: one module, one main item. Think of a gift box built around a single present.

In practice, there are mainly two kinds of modules.

1. Modules that contain a library, pack of functions, like `say.js` above.
2. Modules that declare a single entity, e.g. a module `user.js` exports only `class User`.

Mostly, the second approach is preferred, so that every “thing” resides in its own module.

Naturally, that requires a lot of files, as everything wants its own module, but that’s not a problem at all. Actually, code navigation becomes easier if files are well-named and structured into folders.

Modules provide a special `export default` (“the default export”) syntax to make the “one thing per module” way look better.

Put `export default` before the entity to export:

```
// 📁 user.js
export default class User { // just add "default"
  constructor(name) {
    this.name = name;
  }
}
```

There may be only one `export default` per file.

…And then import it without curly braces:

Think of it like this: named exports are parcels in a shelf, so you point at which one you want (`{User}`). A default export is the single item in the box, so the name is obvious — no pointing needed.

```
// 📁 main.js
import User from './user.js'; // not {User}, just User

new User('John');
```

Imports without curly braces look nicer. A common mistake when starting to use modules is to forget curly braces at all. So, remember, `import` needs curly braces for named exports and doesn’t need them for the default one.

| Named export | Default export |
| --- | --- |
| `export class User {...}` | `export default class User {...}` |
| `import {User} from ...` | `import User from ...` |

> **How to read it:** each column shows one style side by side. The top row is how you export, the bottom row is how you import that same export.

Technically, we may have both default and named exports in a single module, but in practice people usually don’t mix them. A module has either named exports or the default one.

As there may be at most one default export per file, the exported entity may have no name.

For instance, these are all perfectly valid default exports:

```
export default class { // no class name
  constructor() { ... }
}
```

```
export default function(user) { // no function name
  alert(`Hello, ${user}!`);
}
```

```
// export a single value, without making a variable
export default ['Jan', 'Feb', 'Mar','Apr', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
```

Not giving a name is fine, because there is only one `export default` per file, so `import` without curly braces knows what to import.

Without `default`, such an export would give an error:

```
export class { // Error! (non-default export needs a name)
  constructor() {}
}
```

> **One-line summary:** A default export may skip its name entirely — the file has only one, so imports always know what they get.

### [The “default” name](#the-default-name)

This short section explains when the word `default` itself appears in code.

In some situations the `default` keyword is used to reference the default export.

For example, to export a function separately from its definition:

```
function sayHi(user) {
  alert(`Hello, ${user}!`);
}

// same as if we added "export default" before the function
export {sayHi as default};
```

Or, another situation, let’s say a module `user.js` exports one main “default” thing, and a few named ones (rarely the case, but it happens):

```
// 📁 user.js
export default class User {
  constructor(name) {
    this.name = name;
  }
}

export function sayHi(user) {
  alert(`Hello, ${user}!`);
}
```

Here’s how to import the default export along with a named one:

```
// 📁 main.js
import {default as User, sayHi} from './user.js';

new User('John');
```

And, finally, if importing everything `*` as an object, then the `default` property is exactly the default export:

```
// 📁 main.js
import * as user from './user.js';

let User = user.default; // the default export
new User('John');
```

> **One-line summary:** `default` is just the reserved name for “the one main item” of a module.

### [A word against default exports](#a-word-against-default-exports)

Now a caveat: default exports have one real downside. This section explains why some teams avoid them.

Named exports are explicit. They exactly name what they import, so we have that information from them; that’s a good thing.

Named exports force us to use exactly the right name to import:

```
import {User} from './user.js';
// import {MyUser} won't work, the name must be {User}
```

…While for a default export, we always choose the name when importing:

```
import User from './user.js'; // works
import MyUser from './user.js'; // works too
// could be import Anything... and it'll still work
```

So team members may use different names to import the same thing, and that’s not good.

Usually, to avoid that and keep the code consistent, there’s a rule that imported variables should correspond to file names, e.g:

```
import User from './user.js';
import LoginForm from './loginForm.js';
import func from '/path/to/func.js';
...
```

Still, some teams consider it a serious drawback of default exports. So they prefer to always use named exports. Even if only a single thing is exported, it’s still exported under a name, without `default`.

That also makes re-export (see below) a little bit easier.

> **One-line summary:** Default exports let each person pick their own name, which can split a codebase — that’s why some teams use only named exports.

## [Re-export](#re-export)

This section is about being a middleman: take goods from one module and pass them on, without using them yourself.

“Re-export” syntax `export ... from ...` allows to import things and immediately export them (possibly under another name), like this:

```
export {sayHi} from './say.js'; // re-export sayHi

export {default as User} from './user.js'; // re-export default
```

Why would that be needed? Let’s see a practical use case.

Imagine, we’re writing a “package”: a folder with a lot of modules, with some of the functionality exported outside (tools like NPM allow us to publish and distribute such packages, but we don’t have to use them), and many modules are just “helpers”, for internal use in other package modules.

The file structure could be like this:

```
auth/
    index.js
    user.js
    helpers.js
    tests/
        login.js
    providers/
        github.js
        facebook.js
        ...
```

We’d like to expose the package functionality via a single entry point.

In other words, a person who would like to use our package, should import only from the “main file” `auth/index.js`.

Like this:

```
import {login, logout} from 'auth/index.js'
```

The “main file”, `auth/index.js` exports all the functionality that we’d like to provide in our package.

The idea is that outsiders, other programmers who use our package, should not meddle with its internal structure, search for files inside our package folder. We export only what’s necessary in `auth/index.js` and keep the rest hidden from prying eyes.

It’s like a shop with one checkout counter. Customers don’t wander into the storeroom; they just come to the counter.

As the actual exported functionality is scattered among the package, we can import it into `auth/index.js` and export from it:

```
// 📁 auth/index.js

// import login/logout and immediately export them
import {login, logout} from './helpers.js';
export {login, logout};

// import default as User and export it
import User from './user.js';
export {User};
...
```

Now users of our package can `import {login} from "auth/index.js"`.

The syntax `export ... from ...` is just a shorter notation for such import-export:

```
// 📁 auth/index.js
// re-export login/logout
export {login, logout} from './helpers.js';

// re-export the default export as User
export {default as User} from './user.js';
...
```

The notable difference of `export ... from` compared to `import/export` is that re-exported modules aren’t available in the current file. So inside the above example of `auth/index.js` we can’t use re-exported `login/logout` functions.

> **One-line summary:** Re-export is a pass-through counter: goods flow through your module to others, but your own file can’t touch them.

### [Re-exporting the default export](#re-exporting-the-default-export)

Default exports need special care when re-exported. This section shows the two traps.

The default export needs separate handling when re-exporting.

Let’s say we have `user.js` with the `export default class User` and would like to re-export it:

```
// 📁 user.js
export default class User {
  // ...
}
```

We can come across two problems with it:

1. `export User from './user.js'` won’t work. That would lead to a syntax error.

   To re-export the default export, we have to write `export {default as User}`, as in the example above.
2. `export * from './user.js'` re-exports only named exports, but ignores the default one.

   If we’d like to re-export both named and default exports, then two statements are needed:

   ```
   export * from './user.js'; // to re-export named exports
   export {default} from './user.js'; // to re-export the default export
   ```

Such oddities of re-exporting a default export are one of the reasons why some developers don’t like default exports and prefer named ones.

> **One-line summary:** Re-exporting a default needs the wordy `export {default as User}` form, and `export *` silently skips it.

## [Summary](#summary)

This final section is a cheat sheet of every `export`/`import` form from the two articles.

Here are all types of `export` that we covered in this and previous articles.

You can check yourself by reading them and recalling what they mean:

- Before declaration of a class/function/…:
  - `export [default] class/function/variable ...`
- Standalone export:
  - `export {x [as y], ...}`.
- Re-export:
  - `export {x [as y], ...} from "module"`
  - `export * from "module"` (doesn’t re-export default).
  - `export {default [as y]} from "module"` (re-export default).

Import:

- Importing named exports:
  - `import {x [as y], ...} from "module"`
- Importing the default export:
  - `import x from "module"`
  - `import {default as x} from "module"`
- Import all:
  - `import * as obj from "module"`
- Import the module (its code runs), but do not assign any of its exports to variables:
  - `import "module"`

We can put `import/export` statements at the top or at the bottom of a script, that doesn’t matter.

So, technically this code is fine:

```
sayHi();

// ...

import {sayHi} from './say.js'; // import at the end of the file
```

In practice imports are usually at the start of the file, but that’s only for more convenience.

**Please note that import/export statements don’t work if inside `{...}`.**

A conditional import, like this, won’t work:

```
if (something) {
  import {sayHi} from "./say.js"; // Error: import must be at top level
}
```

…But what if we really need to import something conditionally? Or at the right time? Like, load a module upon request, when it’s really needed?

We’ll see dynamic imports in the next article.

> **One-line summary:** `import`/`export` are top-level only — they can sit anywhere in the file, but never inside a block like `if {…}`.