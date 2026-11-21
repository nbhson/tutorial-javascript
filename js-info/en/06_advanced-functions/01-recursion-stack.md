# Recursion and stack

> Source: [https://javascript.info/recursion](https://javascript.info/recursion)

<!-- fetched: 2026-09-14 -->

Let’s return to functions and study them more in-depth.

Our first topic will be *recursion*.

Never heard of recursion? No problem — we’ll build it up from everyday examples.

**What is recursion?** Think of Russian nesting dolls. You open a doll and find a smaller doll inside. You keep opening until you reach the tiny solid doll that cannot be opened. Recursion is the same idea: a task that contains a smaller copy of itself, until one copy is so simple you can answer it directly.

Recursion is a programming pattern for tasks that split naturally into smaller tasks of the same kind. Or into one easy action plus a simpler version of the same task. As we’ll see soon, it also helps with certain data structures.

When a function solves a task, it can call many other functions on the way. A special case: the function calls *itself*. That’s called *recursion*.

## [Two ways of thinking](#two-ways-of-thinking)

For something simple to start with – let’s write a function `pow(x, n)` that raises `x` to a natural power `n`. In other words, it multiplies `x` by itself `n` times. For instance:

```
pow(2, 2) = 4
pow(2, 3) = 8
pow(2, 4) = 16
```

There are two ways to implement it — a loop or recursion:

1. Iterative thinking: the `for` loop:

   ```
   function pow(x, n) {
     let result = 1;

     // multiply result by x n times in the loop
     for (let i = 0; i < n; i++) {
       result *= x;
     }

     return result;
   }

   alert( pow(2, 3) ); // 8
   ```
2. Recursive thinking: simplify the task and call self:

   ```
   function pow(x, n) {
     if (n == 1) {
       return x;
     } else {
       return x * pow(x, n - 1);
     }
   }

   alert( pow(2, 3) ); // 8
   ```

The recursive variant works differently. When `pow(x, n)` is called, it splits into two branches:

```
              if n==1  = x
             /
pow(x, n) =
             \
              else     = x * pow(x, n - 1)
```

1. If `n == 1`, everything is done — we return `x`. This is *the base* of recursion. It stops the chain.
2. Otherwise, we return `x * pow(x, n - 1)`. This is *a recursive step*: we do one multiplication and hand the smaller task (n−1) back to the same function. This keeps shrinking until `n` hits `1`.

We can say that `pow` *recursively calls itself* until `n == 1`.

![](/article/recursion/recursion-pow.svg)

For example, `pow(2, 4)` runs through these steps:

1. `pow(2, 4) = 2 * pow(2, 3)`
2. `pow(2, 3) = 2 * pow(2, 2)`
3. `pow(2, 2) = 2 * pow(2, 1)`
4. `pow(2, 1) = 2`

So recursion breaks a big call into a simpler call, then into an even simpler one, until the answer is obvious.

**Recursion is usually shorter.** A recursive solution is usually shorter than an iterative one.

The recursive `pow` can be written more concisely with the conditional operator `?`:

```
function pow(x, n) {
  return (n == 1) ? x : (x * pow(x, n - 1));
}
```

The maximal number of nested calls (including the first) is the *recursion depth*. In this case, it’s exactly `n`.

JavaScript limits recursion depth — roughly 10000 for most engines. Some allow more, but 100000 is usually too deep. There are optimizations for special cases (*tail call optimization*), but they are not widely supported yet.

That limit is manageable. Recursion is still very useful — it often gives simpler, easier-to-maintain code.

> **One-line summary:** Recursion means a function calls itself to solve a smaller version of the same task, stopping at a base case.

## [The execution context and stack](#the-execution-context-and-stack)

Now let’s examine how recursive calls work. We’ll look under the hood of functions.

**What is an execution context?** Think of it as a small notebook the engine keeps for each running function. The notebook records where the function is in its code, what its variables hold, the value of `this`, and a few internal details.

The [execution context](https://tc39.github.io/ecma262/#sec-execution-contexts) is an internal data structure that contains details about the execution of a function: where the control flow is now, the current variables, the value of `this` (we don’t use it here) and a few other internal details.

One function call has exactly one execution context.

**What happens on a nested call?** Picture a stack of notebooks. When a function pauses to make a nested call, its notebook goes onto the pile. The new call gets a fresh notebook on top. When that call finishes, the top notebook is taken off and the paused function continues right where it stopped:

- The current function is paused.
- Its execution context is remembered in a structure called the *execution context stack*.
- The nested call executes.
- After it ends, the old context is retrieved from the stack, and the outer function resumes where it stopped.

Let’s watch this happen during the call `pow(2, 3)`.

### [pow(2, 3)](#pow-2-3)

Here is the first call, step by step. At the start of `pow(2, 3)`, the context stores `x = 2, n = 3`, and the flow is at line `1` of the function.

We can sketch it as:

- Context: { x: 2, n: 3, at line 1 }
  pow(2, 3)

The function starts. The condition `n == 1` is falsy, so the flow goes into the second branch of `if`:

```
function pow(x, n) {
  if (n == 1) {
    return x;
  } else {
    return x * pow(x, n - 1);
  }
}

alert( pow(2, 3) );
```

The variables stay the same, but the line changes, so the context is now:

- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

To calculate `x * pow(x, n - 1)`, the engine must first run the subcall `pow(2, 2)`.

> **One-line summary:** The first call creates a context with `x=2, n=3`, then pauses to make the subcall `pow(2, 2)`.

### [pow(2, 2)](#pow-2-2)

This is where the stack comes in. To do a nested call, JavaScript remembers the current execution context in the *execution context stack*.

Here we call the same function `pow`, but that doesn’t matter. The process is the same for all functions:

1. The current context is “remembered” on top of the stack.
2. A new context is created for the subcall.
3. When the subcall finishes – the previous context is popped from the stack, and its execution continues.

Here’s the context stack when we enter the subcall `pow(2, 2)`:

- Context: { x: 2, n: 2, at line 1 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

The new current context is on top (and bold), and the remembered contexts are below.

When the subcall finishes, resuming is easy. The old context keeps both the variables and the exact place in the code where it stopped.

Please note:

Here in the picture we use the word “line”, as our example has only one subcall per line. Generally, a single line may contain multiple subcalls, like `pow(…) + pow(…) + somethingElse(…)`.

So it’s more precise to say that execution resumes “immediately after the subcall”.

> **One-line summary:** Each nested call pushes the paused context onto a stack; when the call ends, the previous context is popped and continues.

### [pow(2, 1)](#pow-2-1)

The same story again. A new subcall is made at line `5`, now with arguments `x=2`, `n=1`.

A new execution context is created, and the previous one is pushed on top of the stack:

- Context: { x: 2, n: 1, at line 1 }
  pow(2, 1)
- Context: { x: 2, n: 2, at line 5 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

There are 2 old contexts now and 1 currently running for `pow(2, 1)`.

> **One-line summary:** The stack grows to three contexts: one running for `pow(2, 1)` and two paused ones waiting.

### [The exit](#the-exit)

Now the base case fires. During the execution of `pow(2, 1)`, unlike before, the condition `n == 1` is truthy, so the first branch of `if` works:

```
function pow(x, n) {
  if (n == 1) {
    return x;
  } else {
    return x * pow(x, n - 1);
  }
}
```

There are no more nested calls, so the function finishes, returning `2`.

The context of `pow(2, 1)` is no longer needed, so it’s removed from memory. The previous one is restored off the top of the stack:

- Context: { x: 2, n: 2, at line 5 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

The execution of `pow(2, 2)` resumes. It already has the result of the subcall `pow(2, 1)`, so it can finish `x * pow(x, n - 1)` and return `4`.

Then the previous context is restored:

- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

When it finishes, we get `pow(2, 3) = 8`.

The recursion depth in this case was: **3**.

Recursion depth equals the maximal number of contexts in the stack.

Mind the memory. Every context takes memory. Raising to the power of `n` needs memory for `n` contexts, one for each lower value of `n`.

A loop-based algorithm is more memory-saving:

```
function pow(x, n) {
  let result = 1;

  for (let i = 0; i < n; i++) {
    result *= x;
  }

  return result;
}
```

The iterative `pow` uses a single context, changing `i` and `result` as it goes. Its memory needs are small and fixed — they don’t depend on `n`.

**Any recursion can be rewritten as a loop. The loop variant usually can be made more effective.**

…But the rewrite is sometimes non-trivial. Especially when a function makes different recursive subcalls depending on conditions and merges their results, or when the branching is intricate. And the optimization may simply not be worth the effort.

Recursion can give shorter code that is easier to understand and support. Optimizations are not needed in every place — good code matters more.

> **One-line summary:** Every nested call stacks a context; depth equals the stack’s peak size, and loops are leaner but not always simpler to write.

## [Recursive traversals](#recursive-traversals)

Another great application of recursion is a recursive traversal. It lets us walk through data that nests inside itself — like folders inside folders.

Imagine, we have a company. The staff structure can be presented as an object:

```
let company = {
  sales: [{
    name: 'John',
    salary: 1000
  }, {
    name: 'Alice',
    salary: 1600
  }],

  development: {
    sites: [{
      name: 'Peter',
      salary: 2000
    }, {
      name: 'Alex',
      salary: 1800
    }],

    internals: [{
      name: 'Jack',
      salary: 1300
    }]
  }
};
```

In other words, a company has departments.

- A department may have an array of staff. For instance, the `sales` department has 2 employees: John and Alice.
- Or a department may split into subdepartments, like `development` with two branches: `sites` and `internals`. Each has its own staff.
- A subdepartment can keep growing and split into subsubdepartments (or teams).

  For instance, the `sites` department may later split into teams for `siteA` and `siteB`. And they, potentially, can split even more. That’s not on the picture, just something to have in mind.

Now let’s say we want a function to get the sum of all salaries. How can we do that?

An iterative approach is not easy, because the structure is not simple. The first idea may be a `for` loop over `company` with a nested subloop over 1st-level departments. But then we need more nested subloops for the staff in 2nd-level departments like `sites`… And another subloop inside those for 3rd-level departments that might appear in the future? Three or four nested loops to traverse a single object turns the code ugly.

Let’s try recursion. The trick: treat every department the same way, and let the function call itself on smaller pieces.

As we can see, when our function gets a department to sum, there are two possible cases:

1. Either it’s a “simple” department with an *array* of people – then we sum the salaries in a simple loop.
2. Or it’s *an object* with `N` subdepartments – then we make `N` recursive calls, get the sum for each, and combine the results.

The 1st case is the base of recursion: the trivial case, when we get an array.

The 2nd case, when we get an object, is the recursive step. A complex task is split into subtasks for smaller departments. They may split again, but sooner or later the split finishes at (1).

The algorithm is probably even easier to read from the code:

```
let company = { // the same object, compressed for brevity
  sales: [{name: 'John', salary: 1000}, {name: 'Alice', salary: 1600 }],
  development: {
    sites: [{name: 'Peter', salary: 2000}, {name: 'Alex', salary: 1800 }],
    internals: [{name: 'Jack', salary: 1300}]
  }
};

// The function to do the job
function sumSalaries(department) {
  if (Array.isArray(department)) { // case (1)
    return department.reduce((prev, current) => prev + current.salary, 0); // sum the array
  } else { // case (2)
    let sum = 0;
    for (let subdep of Object.values(department)) {
      sum += sumSalaries(subdep); // recursively call for subdepartments, sum the results
    }
    return sum;
  }
}

alert(sumSalaries(company)); // 7700
```

The code is short and easy to understand (hopefully?). That’s the power of recursion. It also works for any level of subdepartment nesting.

Here’s the diagram of calls:

![](/article/recursion/recursive-salaries.svg)

The principle is easy to see: for an object `{...}` subcalls are made, while arrays `[...]` are the “leaves” of the recursion tree — they give an immediate result.

Note that the code uses smart features covered before:

- Method `arr.reduce` explained in the chapter [Array methods](/array-methods) to get the sum of the array.
- Loop `for(val of Object.values(obj))` to iterate over object values: `Object.values` returns an array of them.

> **One-line summary:** Recursion walks nested structures by calling itself on each subpart — arrays end the chain, objects trigger more calls.

## [Recursive structures](#recursive-structures)

A recursive (recursively-defined) data structure is a structure that replicates itself in parts. Think of a tree: every branch holds smaller branches of the same kind.

We’ve just seen it in the company structure above.

A company *department* is:

- Either an array of people.
- Or an object with *departments*.

For web-developers there are much better-known examples: HTML and XML documents.

In the HTML document, an *HTML-tag* may contain a list of:

- Text pieces.
- HTML-comments.
- Other *HTML-tags* (that in turn may contain text pieces/comments or other tags etc).

That’s once again a recursive definition.

For better understanding, we’ll cover one more recursive structure named “Linked list” — it can be a better alternative for arrays in some cases.

### [Linked list](#linked-list)

Imagine, we want to store an ordered list of objects.

The natural choice would be an array:

```
let arr = [obj1, obj2, obj3];
```

…But arrays have a weak spot: deleting and inserting elements in the middle is expensive. For instance, `arr.unshift(obj)` must renumber all elements to make room for a new `obj`. If the array is big, it takes time. Same with `arr.shift()`.

Think of a row of numbered seats: add one seat at the front and every seat number after it changes. Only operations at the end of the array (`arr.push/pop`) avoid this renumbering. So arrays can be quite slow for big queues, when we have to work with the beginning.

Alternatively, if we really need fast insertion/deletion, we can choose another data structure called a [linked list](https://en.wikipedia.org/wiki/Linked_list). It’s like a treasure hunt: each clue contains a value and a pointer to the next clue.

The *linked list element* is recursively defined as an object with:

- `value`.
- `next` property referencing the next *linked list element* or `null` if that’s the end.

For instance:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};
```

Graphical representation of the list:

![](/article/recursion/linked-list.svg)

An alternative code for creation:

```
let list = { value: 1 };
list.next = { value: 2 };
list.next.next = { value: 3 };
list.next.next.next = { value: 4 };
list.next.next.next.next = null;
```

Here we can even more clearly see that there are multiple objects, each with a `value` and a `next` pointing to its neighbour. The `list` variable is the first object in the chain, so following `next` pointers from it we can reach any element.

The list can be easily split into multiple parts and later joined back:

```
let secondList = list.next.next;
list.next.next = null;
```

![](/article/recursion/linked-list-split.svg)

To join:

```
list.next.next = secondList;
```

And surely we can insert or remove items in any place.

For instance, to prepend a new value, we need to update the head of the list:

```
let list = { value: 1 };
list.next = { value: 2 };
list.next.next = { value: 3 };
list.next.next.next = { value: 4 };

// prepend the new value to the list
list = { value: "new item", next: list };
```

![](/article/recursion/linked-list-0.svg)

To remove a value from the middle, change `next` of the previous one:

```
list.next = list.next.next;
```

![](/article/recursion/linked-list-remove-1.svg)

We made `list.next` jump over `1` to value `2`. The value `1` is now excluded from the chain. If it’s not stored anywhere else, it will be automatically removed from the memory.

Unlike arrays, there’s no mass-renumbering. Rearranging elements is easy.

Naturally, lists are not always better than arrays. Otherwise everyone would use only lists.

The main drawback: we can’t easily access an element by its number. In an array that’s easy — `arr[n]` is a direct reference. In the list we must start from the first item and follow `next` `N` times to reach the Nth element. Like a treasure hunt: to see clue #50, you must follow clues 1 through 49 first.

…But we don’t always need such operations. For instance, when we need a queue or even a [deque](https://en.wikipedia.org/wiki/Double-ended_queue) – the ordered structure that must allow very fast adding/removing elements from both ends, but access to its middle is not needed.

Lists can be enhanced:

- We can add property `prev` in addition to `next` to reference the previous element, to move back easily.
- We can also add a variable named `tail` referencing the last element of the list (and update it when adding/removing elements from the end).
- …The data structure may vary according to our needs.

> **One-line summary:** A linked list chains objects via `next` pointers — cheap inserts and removals anywhere, but no fast access by index.

## [Summary](#summary)

Terms:

- *Recursion* is a programming term that means calling a function from itself. It’s the nesting-dolls idea in code: the function hands a smaller version of the task to itself.

  When a function calls itself, that’s called a *recursion step*. The *basis* of recursion is function arguments that make the task so simple that the function does not make further calls — like the tiny doll that can’t be opened.
- A [recursively-defined](https://en.wikipedia.org/wiki/Recursive_data_type) data structure is a data structure that can be defined using itself.

  For instance, the linked list can be defined as a data structure consisting of an object referencing a list (or null).

  ```
  list = { value, next -> list }
  ```

  Trees like the HTML elements tree or the department tree from this chapter are also naturally recursive: they have branches and every branch can have other branches.

  Recursive functions can be used to walk them as we’ve seen in the `sumSalary` example.

Any recursive function can be rewritten into an iterative one. That’s sometimes required to optimize stuff. But for many tasks a recursive solution is fast enough and easier to write and support.

> **One-line summary:** Recursion = a function calling itself with a simpler input, stopping at a base case; recursive data structures are ones defined in terms of themselves.

---

---

## Tasks

## [Tasks](#tasks)

### [Sum all numbers till the given one](#sum-all-numbers-till-the-given-one)

importance: 5

Write a function `sumTo(n)` that calculates the sum of numbers `1 + 2 + ... + n`.

For instance:

```
sumTo(1) = 1
sumTo(2) = 2 + 1 = 3
sumTo(3) = 3 + 2 + 1 = 6
sumTo(4) = 4 + 3 + 2 + 1 = 10
...
sumTo(100) = 100 + 99 + ... + 2 + 1 = 5050
```

Make 3 solution variants:

1. Using a for loop.
2. Using a recursion, cause `sumTo(n) = n + sumTo(n-1)` for `n > 1`.
3. Using the [arithmetic progression](https://en.wikipedia.org/wiki/Arithmetic_progression) formula.

An example of the result:

```
function sumTo(n) { /*... your code ... */ }

alert( sumTo(100) ); // 5050
```

P.S. Which solution variant is the fastest? The slowest? Why?

P.P.S. Can we use recursion to count `sumTo(100000)`?

solution

The solution using a loop:

```
function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

alert( sumTo(100) );
```

The solution using recursion:

```
function sumTo(n) {
  if (n == 1) return 1;
  return n + sumTo(n - 1);
}

alert( sumTo(100) );
```

The solution using the formula: `sumTo(n) = n*(n+1)/2`:

```
function sumTo(n) {
  return n * (n + 1) / 2;
}

alert( sumTo(100) );
```

P.S. Naturally, the formula is the fastest solution. It uses only 3 operations for any number `n`. The math helps!

The loop variant is second in speed. Both the recursive and the loop variant sum the same numbers. But recursion involves nested calls and execution stack management. That takes resources too, so it’s slower.

P.P.S. Some engines support the “tail call” optimization: if a recursive call is the very last operation in the function, the outer function has nothing left to do after it, so the engine doesn’t need to remember its execution context. That removes the burden on memory. But most engines don’t support it — then `sumTo(100000)` fails with the error “maximum stack size exceeded”, because there’s usually a limitation on the total stack size.

> **One-line summary:** Three ways to sum 1..n — formula is fastest, loop next, recursion slowest and stack-limited.

### [Calculate factorial](#calculate-factorial)

importance: 4

The [factorial](https://en.wikipedia.org/wiki/Factorial) of a natural number is a number multiplied by `"number minus one"`, then by `"number minus two"`, and so on till `1`. The factorial of `n` is denoted as `n!`

For example, `4!` (say: “four factorial”) is just `4 * 3 * 2 * 1`.

We can write a definition of factorial like this:

```
n! = n * (n - 1) * (n - 2) * ...*1
```

Values of factorials for different `n`:

```
1! = 1
2! = 2 * 1 = 2
3! = 3 * 2 * 1 = 6
4! = 4 * 3 * 2 * 1 = 24
5! = 5 * 4 * 3 * 2 * 1 = 120
```

The task is to write a function `factorial(n)` that calculates `n!` using recursive calls.

```
alert( factorial(5) ); // 120
```

P.S. Hint: `n!` can be written as `n * (n-1)!` For instance: `3! = 3*2! = 3*2*1! = 6`

solution

By definition, a factorial `n!` can be written as `n * (n-1)!`.

In other words, `factorial(n)` is `n` multiplied by the result of `factorial(n-1)`. And the call for `n-1` can recursively descend lower and lower, till `1`.

```
function factorial(n) {
  return (n != 1) ? n * factorial(n - 1) : 1;
}

alert( factorial(5) ); // 120
```

The basis of recursion is the value `1`. We can also make `0` the basis here. Doesn’t matter much, but gives one more recursive step:

```
function factorial(n) {
  return n ? n * factorial(n - 1) : 1;
}

alert( factorial(5) ); // 120
```

> **One-line summary:** Factorial is `n * (n-1)!` — a textbook recursion with `1` as the base case.

### [Fibonacci numbers](#fibonacci-numbers)

importance: 5

The sequence of [Fibonacci numbers](https://en.wikipedia.org/wiki/Fibonacci_number) has the formula `Fn = Fn-1 + Fn-2`. In other words, the next number is a sum of the two preceding ones.

First two numbers are `1`, then `2(1+1)`, then `3(1+2)`, `5(2+3)` and so on: `1, 1, 2, 3, 5, 8, 13, 21...`.

Fibonacci numbers are related to the [Golden ratio](https://en.wikipedia.org/wiki/Golden_ratio) and many natural phenomena around us.

Write a function `fib(n)` that returns the `n-th` Fibonacci number.

An example of work:

```
function fib(n) { /* your code */ }

alert(fib(3)); // 2
alert(fib(7)); // 13
alert(fib(77)); // 5527939700884757
```

P.S. The function should be fast. The call to `fib(77)` should take no more than a fraction of a second.

solution

The first solution we could try is the recursive one.

Fibonacci numbers are recursive by definition:

```
function fib(n) {
  return n <= 1 ? n : fib(n - 1) + fib(n - 2);
}

alert( fib(3) ); // 2
alert( fib(7) ); // 13
// fib(77); // will be extremely slow!
```

…But for big values of `n` it’s very slow. For instance, `fib(77)` may hang the engine for some time, eating all CPU resources.

Why? The function makes too many subcalls. The same values are re-evaluated again and again — like solving the same homework exercise over and over instead of keeping the answer.

For instance, let’s see a piece of calculations for `fib(5)`:

```
...
fib(5) = fib(4) + fib(3)
fib(4) = fib(3) + fib(2)
...
```

Here we can see that `fib(3)` is needed for both `fib(5)` and `fib(4)`. So `fib(3)` will be called and evaluated two times, completely independently.

Here’s the full recursion tree:

![](/task/fibonacci-numbers/fibonacci-recursion-tree.svg)

Notice: `fib(3)` is evaluated two times, `fib(2)` three times. The total amount of computations grows much faster than `n` — enormous already for `n=77`.

Two fixes are possible. We can optimize by remembering already-evaluated values: if `fib(3)` was calculated once, just reuse it later.

Another variant: give up recursion and use a totally different loop-based algorithm.

Instead of going from `n` down to lower values, we can make a loop that starts from `1` and `2`, gets `fib(3)` as their sum, then `fib(4)` as the sum of two previous values, then `fib(5)` — and so on up to the needed value. On each step we only need to remember two previous values.

Here are the steps of the new algorithm in detail.

The start:

```
// a = fib(1), b = fib(2), these values are by definition 1
let a = 1, b = 1;

// get c = fib(3) as their sum
let c = a + b;

/* we now have fib(1), fib(2), fib(3)
a  b  c
1, 1, 2
*/
```

Now we want to get `fib(4) = fib(2) + fib(3)`.

Let’s shift the variables: `a,b` will get `fib(2),fib(3)`, and `c` will get their sum:

```
a = b; // now a = fib(2)
b = c; // now b = fib(3)
c = a + b; // c = fib(4)

/* now we have the sequence:
   a  b  c
1, 1, 2, 3
*/
```

The next step gives another sequence number:

```
a = b; // now a = fib(3)
b = c; // now b = fib(4)
c = a + b; // c = fib(5)

/* now the sequence is (one more number):
      a  b  c
1, 1, 2, 3, 5
*/
```

…And so on until we get the needed value. Much faster than recursion, with no duplicate computations.

The full code:

```
function fib(n) {
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) {
    let c = a + b;
    a = b;
    b = c;
  }
  return b;
}

alert( fib(3) ); // 2
alert( fib(7) ); // 13
alert( fib(77) ); // 5527939700884757
```

The loop starts with `i=3`, because the first and the second sequence values are hard-coded into variables `a=1`, `b=1`.

The approach is called [dynamic programming bottom-up](https://en.wikipedia.org/wiki/Dynamic_programming).

> **One-line summary:** Naive recursion recomputes the same Fibonacci values repeatedly; a bottom-up loop that remembers two values is far faster.

### [Output a single-linked list](#output-a-single-linked-list)

importance: 5

Let’s say we have a single-linked list (as described in the chapter [Recursion and stack](/recursion)):

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};
```

Write a function `printList(list)` that outputs list items one-by-one.

Make two variants of the solution: using a loop and using recursion.

What’s better: with recursion or without it?

solution

Loop-based solution

#### Loop-based solution

The loop-based variant of the solution:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printList(list) {
  let tmp = list;

  while (tmp) {
    alert(tmp.value);
    tmp = tmp.next;
  }

}

printList(list);
```

Please note that we use a temporary variable `tmp` to walk over the list. It’s like a finger sliding along the chain. Technically, we could reuse the function parameter `list` instead:

```
function printList(list) {

  while(list) {
    alert(list.value);
    list = list.next;
  }

}
```

…But that would be unwise. In the future we may need to extend the function and do something else with the list. If we change `list`, we lose that ability.

Talking about good variable names: `list` here is the list itself — its first element — and it should remain like that. That’s clear and reliable.

The role of `tmp` is purely a list traversal, like `i` in the `for` loop.

Recursive solution

#### Recursive solution

The recursive variant of `printList(list)` follows a simple logic: to output a list we should output the current element `list`, then do the same for `list.next`:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printList(list) {

  alert(list.value); // output the current item

  if (list.next) {
    printList(list.next); // do the same for the rest of the list
  }

}

printList(list);
```

Now what’s better?

Technically, the loop is more effective. The two variants do the same, but the loop doesn’t spend resources on nested function calls.

On the other hand, the recursive variant is shorter and sometimes easier to understand.

> **One-line summary:** Both a loop and recursion can print the list; the loop is faster, recursion is shorter.

### [Output a single-linked list in the reverse order](#output-a-single-linked-list-in-the-reverse-order)

importance: 5

Output a single-linked list from the previous task [Output a single-linked list](/task/output-single-linked-list) in the reverse order.

Make two solutions: using a loop and using a recursion.

solution

Using a recursion

#### Using a recursion

The recursive logic is a little bit tricky here.

We need to first output the rest of the list and *then* output the current one. Recursion handles the waiting for us: each nested call “holds” its own item until the deeper ones finish.

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printReverseList(list) {

  if (list.next) {
    printReverseList(list.next);
  }

  alert(list.value);
}

printReverseList(list);
```

Using a loop

#### Using a loop

The loop variant is a little bit more complicated than the direct output.

There is no way to get the last value in our `list`. We also can’t “go back” — a one-way street with no U-turns.

So what we can do is first go through the items in the direct order and remember them in an array, then output what we remembered in the reverse order:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printReverseList(list) {
  let arr = [];
  let tmp = list;

  while (tmp) {
    arr.push(tmp.value);
    tmp = tmp.next;
  }

  for (let i = arr.length - 1; i >= 0; i--) {
    alert( arr[i] );
  }
}

printReverseList(list);
```

Please note that the recursive solution actually does exactly the same: it follows the list, remembers the items in the chain of nested calls (in the execution context stack), and then outputs them.

> **One-line summary:** Reverse output needs to “reach the end first” — recursion does it with the call stack, a loop does it with an array.