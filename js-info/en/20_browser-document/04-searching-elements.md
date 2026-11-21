# Searching: getElement*, querySelector*

> Source: [https://javascript.info/searching-elements-dom](https://javascript.info/searching-elements-dom)

<!-- fetched: 2026-09-14 -->

Think of the DOM as a big family tree. Navigation properties are like walking from one room to the next. They work well only when elements are neighbors. What if the element you need is on the other side of the house? You need a way to call it by name and jump straight to it.

There are additional searching methods for that.

## [document.getElementById or just id](#document-getelementbyid-or-just-id)

The `id` attribute is like a personal name tag: each element can wear one. With `document.getElementById(id)` you call that name, and the browser hands you the element — no matter how deep it hides in the page.

For instance:

```
<div id="elem">
  <div id="elem-content">Element</div>
</div>

<script>
  // get the element
  let elem = document.getElementById('elem');

  // make its background red
  elem.style.background = 'red';
</script>
```

Here's a shortcut: the browser also creates a global variable named after each `id`. That variable points straight to the element:

```
<div id="elem">
  <div id="elem-content">Element</div>
</div>

<script>
  // elem is a reference to DOM-element with id="elem"
  elem.style.background = 'red';

  // id="elem-content" has a hyphen inside, so it can't be a variable name
  // ...but we can access it using square brackets: window['elem-content']
</script>
```

…Unless you declare your own JavaScript variable with the same name. Your variable wins, and the automatic one steps aside:

```
<div id="elem"></div>

<script>
  let elem = 5; // now elem is 5, not a reference to <div id="elem">

  alert(elem); // 5
</script>
```

Please don’t use id-named global variables to access elements

This behavior is described [in the specification](https://html.spec.whatwg.org/multipage/window-object.html#named-access-on-the-window-object), but browsers keep it mostly for compatibility with old code.

Think of it as a helpful neighbor who walks into your house uninvited. Nice gesture, risky habit. The browser mixes the namespaces of JS and DOM, so names can collide. And when someone reads `elem` in the code, with no HTML in view, it's a mystery where that variable came from.

Here in the tutorial we use `id` to reference an element directly, for brevity, when it's obvious where the element comes from.

In real life, `document.getElementById` is the preferred method.

The `id` must be unique

The `id` must be unique. Only one element in the document may carry a given `id`.

Two elements with the same `id` confuse the browser. It's like two houses on the same street sharing one address — the mail goes wherever it wants. Methods like `document.getElementById` may return any of those elements at random. So keep every `id` unique.

Only `document.getElementById`, not `anyElem.getElementById`

The method `getElementById` works only on the `document` object. It searches the whole document, not a subtree.

> **One-line summary:** `getElementById` fetches one element by its unique `id`, and the automatic id-named global is a handy but risky shortcut.

## [querySelectorAll](#querySelectorAll)

This is the most versatile tool: `elem.querySelectorAll(css)` accepts any CSS selector and returns all matching elements inside `elem` — like asking a librarian for every book with a red cover.

Here we look for all `<li>` elements that are last children:

```
<ul>
  <li>The</li>
  <li>test</li>
</ul>
<ul>
  <li>has</li>
  <li>passed</li>
</ul>
<script>
  let elements = document.querySelectorAll('ul > li:last-child');

  for (let elem of elements) {
    alert(elem.innerHTML); // "test", "passed"
  }
</script>
```

This method is powerful because any CSS selector works with it.

Can use pseudo-classes as well

Pseudo-classes are the selector extras like `:hover` and `:active`, and they work here too. For instance, `document.querySelectorAll(':hover')` returns the elements the pointer is over right now (in nesting order: from the outermost `<html>` to the most nested one).

> **One-line summary:** `querySelectorAll` collects every element matching any CSS selector you give it.

## [querySelector](#querySelector)

The call `elem.querySelector(css)` returns the first element matching the given CSS selector.

In other words, the result equals `elem.querySelectorAll(css)[0]`. The difference is effort: `querySelectorAll` gathers *all* matches and then you pick one, while `querySelector` stops at the first. It's faster, and shorter to write, too.

> **One-line summary:** `querySelector` grabs just the first matching element instead of collecting all of them.

## [matches](#matches)

The previous methods searched the DOM.

[elem.matches(css)](https://dom.spec.whatwg.org/#dom-element-matches) searches nothing. It only checks whether `elem` fits the given CSS selector — like trying a key in a lock. It answers `true` or `false`.

That's handy when you iterate over elements and want to filter out the ones you care about.

For instance:

```
<a href="http://example.com/file.zip">...</a>
<a href="http://ya.ru">...</a>

<script>
  // can be any collection instead of document.body.children
  for (let elem of document.body.children) {
    if (elem.matches('a[href$="zip"]')) {
      alert("The archive reference: " + elem.href );
    }
  }
</script>
```

> **One-line summary:** `matches` does not search — it just answers yes or no when you check one element against a selector.

## [closest](#closest)

Ancestors of an element are its parent, the parent's parent, and so on. Together they form the chain of parents from the element up to the top — like a family line of elders.

`elem.closest(css)` climbs this chain and returns the first ancestor that fits the CSS selector. It asks each elder in turn: "Is it you?" The element itself is checked too. Once a match is found, the search stops.

For instance:

```
<h1>Contents</h1>

<div class="contents">
  <ul class="book">
    <li class="chapter">Chapter 1</li>
    <li class="chapter">Chapter 2</li>
  </ul>
</div>

<script>
  let chapter = document.querySelector('.chapter'); // LI

  alert(chapter.closest('.book')); // UL
  alert(chapter.closest('.contents')); // DIV

  alert(chapter.closest('h1')); // null (because h1 is not an ancestor)
</script>
```

> **One-line summary:** `closest` climbs the ancestor chain and returns the first element (or the element itself) that fits the selector.

## [getElementsBy\*](#getelementsby)

There are also older methods that search by tag, class, or name.

Today they are mostly history, because `querySelector` is more powerful and shorter to write. Still, you'll meet them in old scripts, so here's a quick tour:

- `elem.getElementsByTagName(tag)` collects elements with the given tag. The `tag` can also be a star `"*"` meaning "any tags".
- `elem.getElementsByClassName(className)` collects elements that have the given CSS class.
- `document.getElementsByName(name)` collects elements with the given `name` attribute, document-wide. Very rarely used.

For instance:

```
// get all divs in the document
let divs = document.getElementsByTagName('div');
```

Let’s find all `input` tags inside the table:

```
<table id="table">
  <tr>
    <td>Your age:</td>

    <td>
      <label>
        <input type="radio" name="age" value="young" checked> less than 18
      </label>
      <label>
        <input type="radio" name="age" value="mature"> from 18 to 50
      </label>
      <label>
        <input type="radio" name="age" value="senior"> more than 60
      </label>
    </td>
  </tr>
</table>

<script>
  let inputs = table.getElementsByTagName('input');

  for (let input of inputs) {
    alert( input.value + ': ' + input.checked );
  }
</script>
```

Don’t forget the `"s"` letter!

Beginners sometimes drop the letter `"s"`: they call `getElementByTagName` instead of `getElementsByTagName`.

A simple way to remember: `getElementById` returns a single element, so there's no `"s"`. `getElementsByTagName` returns a whole crowd of elements, so the `"s"` is there.

It returns a collection, not an element!

Another widespread beginner mistake is writing:

```
// doesn't work
document.getElementsByTagName('input').value = 5;
```

That won't work, because it assigns the value to the *collection* itself rather than to the elements inside. Like trying to hand a glass of water to a crowd instead of to one person.

We should either iterate over the collection or pick an element by index first, then assign:

```
// should work (if there's an input)
document.getElementsByTagName('input')[0].value = 5;
```

Looking for `.article` elements:

```
<form name="my-form">
  <div class="article">Article</div>
  <div class="long article">Long article</div>
</form>

<script>
  // find by name attribute
  let form = document.getElementsByName('my-form')[0];

  // find by class inside the form
  let articles = form.getElementsByClassName('article');
  alert(articles.length); // 2, found two elements with class "article"
</script>
```

> **One-line summary:** the `getElementsBy*` family searches by tag, class, or name — remember the `"s"` and remember you get a collection, not one element.

## [Live collections](#live-collections)

All methods `"getElementsBy*"` return a *live* collection. It works like a mirror of the document: whenever the document changes, the collection updates itself.

In the example below, there are two scripts.

1. The first one stores a reference to the collection of `<div>`. At that moment, its length is `1`.
2. The second script runs after the browser meets one more `<div>`, so its length is `2`.

```
<div>First div</div>

<script>
  let divs = document.getElementsByTagName('div');
  alert(divs.length); // 1
</script>

<div>Second div</div>

<script>
  alert(divs.length); // 2
</script>
```

In contrast, `querySelectorAll` returns a *static* collection. It's like a photo: taken once, it never changes.

If we use it instead, then both scripts output `1`:

```
<div>First div</div>

<script>
  let divs = document.querySelectorAll('div');
  alert(divs.length); // 1
</script>

<div>Second div</div>

<script>
  alert(divs.length); // 1
</script>
```

Now the difference is easy to see. The static collection did not grow after the new `div` appeared in the document.

> **One-line summary:** live collections auto-update with the document; `querySelectorAll` returns a frozen snapshot instead.

## [Summary](#summary)

There are 6 main methods to search for nodes in DOM:

| Method | Searches by... | Can call on an element? | Live? |
| --- | --- | --- | --- |
| `querySelector` | CSS-selector | ✔ | - |
| `querySelectorAll` | CSS-selector | ✔ | - |
| `getElementById` | `id` | - | - |
| `getElementsByName` | `name` | - | ✔ |
| `getElementsByTagName` | tag or `'*'` | ✔ | ✔ |
| `getElementsByClassName` | class | ✔ | ✔ |

> **How to read it:** each row is one search method. The second column shows what it searches by, the third whether you can call it on any element (not just `document`), and the last whether the result auto-updates.

By far the most used are `querySelector` and `querySelectorAll`, but `getElement(s)By*` still helps now and then, and you'll meet them in old scripts.

Besides that:

- There is `elem.matches(css)` to check if `elem` fits the given CSS selector.
- There is `elem.closest(css)` to find the nearest ancestor fitting the given CSS selector. The `elem` itself is also checked.

One more method checks the parent-child relationship. It's sometimes useful:

- `elemA.contains(elemB)` returns true if `elemB` is inside `elemA` (a descendant of `elemA`) or when `elemA==elemB`.

> **One-line summary:** for daily work, `querySelector`/`querySelectorAll` cover most needs; `matches`, `closest`, and `contains` round out the toolbox.

---

---

## Tasks

## [Tasks](#tasks)

### [Search for elements](#search-for-elements)

importance: 4

Here’s the document with the table and form.

How to find?…

1. The table with `id="age-table"`.
2. All `label` elements inside that table (there should be 3 of them).
3. The first `td` in that table (with the word “Age”).
4. The `form` with `name="search"`.
5. The first `input` in that form.
6. The last `input` in that form.

Open the page [table.html](/task/find-elements/table.html) in a separate window and make use of browser tools for that.

solution

There are many ways to do it.

Here are some of them:

```
// 1. The table with `id="age-table"`.
let table = document.getElementById('age-table')

// 2. All label elements inside that table
table.getElementsByTagName('label')
// or
document.querySelectorAll('#age-table label')

// 3. The first td in that table (with the word "Age")
table.rows[0].cells[0]
// or
table.getElementsByTagName('td')[0]
// or
table.querySelector('td')

// 4. The form with the name "search"
// assuming there's only one element with name="search" in the document
let form = document.getElementsByName('search')[0]
// or, form specifically
document.querySelector('form[name="search"]')

// 5. The first input in that form.
form.getElementsByTagName('input')[0]
// or
form.querySelector('input')

// 6. The last input in that form
let inputs = form.querySelectorAll('input') // find all inputs
inputs[inputs.length-1] // take the last one
```

> **One-line summary:** any element can be reached with a mix of `getElementById`, `querySelector*`, and `getElementsBy*` — pick whichever reads best.