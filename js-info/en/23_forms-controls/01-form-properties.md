# Form properties and methods

> Source: [https://javascript.info/form-elements](https://javascript.info/form-elements)

<!-- fetched: 2026-09-14 -->

Forms and control elements, such as `<input>` have a lot of special properties and events.

Think of a form as a cabinet with many labeled drawers. This chapter is the drawer map: it shows how to reach any control directly instead of searching the whole page.

Working with forms will be much more convenient when we learn them.

## [Navigation: form and elements](#navigation-form-and-elements)

This section is your map for moving around a form: from the document to a form, then from the form to any control inside it.

Document forms are members of the special collection `document.forms`.

That’s a so-called *“named collection”*: it’s both named and ordered — like a phone book you can search by name or by position. We can use both the name or the number in the document to get the form.

```
document.forms.my; // the form with name="my"
document.forms[0]; // the first form in the document
```

When we have a form, then any element is available in the named collection `form.elements`. Treat it as the form's drawer: pull out any control by its name.

For instance:

```
<form name="my">
  <input name="one" value="1">
  <input name="two" value="2">
</form>

<script>
  // get the form
  let form = document.forms.my; // <form name="my"> element

  // get the element
  let elem = form.elements.one; // <input name="one"> element

  alert(elem.value); // 1
</script>
```

There may be multiple elements with the same name. This is typical with radio buttons and checkboxes — like siblings sharing one family name: call the name, you get the whole group.

In that case, `form.elements[name]` is a *collection*. For instance:

```
<form>
  <input type="radio" name="age" value="10">
  <input type="radio" name="age" value="20">
</form>

<script>
let form = document.forms[0];

let ageElems = form.elements.age;

alert(ageElems[0]); // [object HTMLInputElement]
</script>
```

These navigation properties do not depend on the tag structure. All control elements, no matter how deep they are in the form, are available in `form.elements`.

Fieldsets as “subforms”

A form may have one or many `<fieldset>` elements inside it. They also have `elements` property that lists form controls inside them.

For instance:

```
<body>
  <form id="form">
    <fieldset name="userFields">
      <legend>info</legend>
      <input name="login" type="text">
    </fieldset>
  </form>

  <script>
    alert(form.elements.login); // <input name="login">

    let fieldset = form.elements.userFields;
    alert(fieldset); // HTMLFieldSetElement

    // we can get the input by name both from the form and from the fieldset
    alert(fieldset.elements.login == form.elements.login); // true
  </script>
</body>
```

Shorter notation: `form.name`

There’s a shorter notation: we can access the element as `form[index/name]`.

In other words, instead of `form.elements.login` we can write `form.login`.

That also works, but there’s a minor issue: if we access an element, and then change its `name`, then it is still available under the old name (as well as under the new one).

That’s easy to see in an example:

```
<form id="form">
  <input name="login">
</form>

<script>
  alert(form.elements.login == form.login); // true, the same <input>

  form.login.name = "username"; // change the name of the input

  // form.elements updated the name:
  alert(form.elements.login); // undefined
  alert(form.elements.username); // input

  // form allows both names: the new one and the old one
  alert(form.username == form.login); // true
</script>
```

That’s usually not a problem, however, because we rarely change names of form elements.

> **One-line summary:** Get a form via `document.forms[name/index]` and any control via `form.elements[name]` — no matter how deeply it's nested.

## [Backreference: element.form](#backreference-element-form)

Now the road back: from any control up to its parent form.

For any element, the form is available as `element.form`. So a form references all elements, and elements reference the form — like children remembering their parent's address.

Here’s the picture:

![](/article/form-elements/form-navigation.svg)

For instance:

```
<form id="form">
  <input type="text" name="login">
</form>

<script>
  // form -> element
  let login = form.login;

  // element -> form
  alert(login.form); // HTMLFormElement
</script>
```

> **One-line summary:** It's a two-way street: `form.elements` goes down to controls, `element.form` comes back up.

## [Form elements](#form-elements)

Let’s talk about form controls.

> **One-line summary:** The main characters are `input`/`textarea`, `select`/`option`, and the quick `new Option` constructor.

### [input and textarea](#input-and-textarea)

This is about reading and writing the value of a field — the thing you'll do most with forms.

We can access their value as `input.value` (string) or `input.checked` (boolean) for checkboxes and radio buttons. In plain words: `.value` is "what's typed in the box", `.checked` is "is the box ticked".

Like this:

```
input.value = "New value";
textarea.value = "New text";

input.checked = true; // for a checkbox or radio button
```

Use `textarea.value`, not `textarea.innerHTML`

Please note that even though `<textarea>...</textarea>` holds its value as nested HTML, we should never use `textarea.innerHTML` to access it.

It stores only the HTML that was initially on the page, not the current value.

> **One-line summary:** Always use `.value` on a textarea — `.innerHTML` remembers only the page's initial HTML.

### [select and option](#select-and-option)

This section covers the dropdown menu: reading the current choice and three ways to set a new one.

A `<select>` element has 3 important properties:

1. `select.options` – the collection of `<option>` subelements,
2. `select.value` – the *value* of the currently selected `<option>`,
3. `select.selectedIndex` – the *number* of the currently selected `<option>`.

They provide three different ways of setting a value for a `<select>`:

1. Find the corresponding `<option>` element (e.g. among `select.options`) and set its `option.selected` to `true`.
2. If we know a new value: set `select.value` to the new value.
3. If we know the new option number: set `select.selectedIndex` to that number.

Here is an example of all three methods:

```
<select id="select">
  <option value="apple">Apple</option>
  <option value="pear">Pear</option>
  <option value="banana">Banana</option>
</select>

<script>
  // all three lines do the same thing
  select.options[2].selected = true;
  select.selectedIndex = 2;
  select.value = 'banana';
  // please note: options start from zero, so index 2 means the 3rd option.
</script>
```

Unlike most other controls, `<select>` allows to select multiple options at once if it has `multiple` attribute. This attribute is rarely used, though.

For multiple selected values, use the first way of setting values: add/remove the `selected` property from `<option>` subelements.

Here’s an example of how to get selected values from a multi-select:

```
<select id="select" multiple>
  <option value="blues" selected>Blues</option>
  <option value="rock" selected>Rock</option>
  <option value="classic">Classic</option>
</select>

<script>
  // get all selected values from multi-select
  let selected = Array.from(select.options)
    .filter(option => option.selected)
    .map(option => option.value);

  alert(selected); // blues,rock
</script>
```

The full specification of the `<select>` element is available in the specification <https://html.spec.whatwg.org/multipage/forms.html#the-select-element>.

> **One-line summary:** Set a select by `select.value` when you can; for multi-selects, toggle `option.selected` and filter the chosen ones out.

### [new Option](#new-option)

Here's a shortcut for creating a new choice in one line instead of `createElement` step by step.

In the [specification](https://html.spec.whatwg.org/multipage/forms.html#the-option-element) there’s a nice short syntax to create an `<option>` element:

```
option = new Option(text, value, defaultSelected, selected);
```

This syntax is optional. We can use `document.createElement('option')` and set attributes manually. Still, it may be shorter, so here are the parameters:

- `text` – the text inside the option,
- `value` – the option value,
- `defaultSelected` – if `true`, then `selected` HTML-attribute is created,
- `selected` – if `true`, then the option is selected.

The difference between `defaultSelected` and `selected` is that `defaultSelected` sets the HTML-attribute (that we can get using `option.getAttribute('selected')`), while `selected` sets whether the option is selected or not.

In practice, one should usually set *both* values to `true` or `false`. (Or, simply omit them; both default to `false`.)

For instance, here’s a new “unselected” option:

```
let option = new Option("Text", "value");
// creates <option value="value">Text</option>
```

The same option, but selected:

```
let option = new Option("Text", "value", true, true);
```

Option elements have properties:

`option.selected`
:   Is the option selected.

`option.index`
:   The number of the option among the others in its `<select>`.

`option.text`
:   Text content of the option (seen by the visitor).

> **One-line summary:** `new Option(text, value)` builds an option in one line — pass two `true`s when it must be preselected.

## [References](#references)

- Specification: <https://html.spec.whatwg.org/multipage/forms.html>.

> **One-line summary:** The full form spec lives in the HTML standard — look there for rare edge cases.

## [Summary](#summary)

Here's everything worth remembering, packed for daily use.

Form navigation:

`document.forms`
:   A form is available as `document.forms[name/index]` — by name or by number, like a phone book.

`form.elements`
:   Form elements are available as `form.elements[name/index]`, or can use just `form[name/index]`. The `elements` property also works for `<fieldset>`.

`element.form`
:   Elements reference their form in the `form` property.

Value is available as `input.value`, `textarea.value`, `select.value`, etc. (For checkboxes and radio buttons, use `input.checked` to determine whether a value is selected.)

For `<select>`, one can also get the value by the index `select.selectedIndex` or through the options collection `select.options`.

These are the basics to start working with forms. We’ll meet many examples further in the tutorial.

In the next chapter we’ll cover `focus` and `blur` events that may occur on any element, but are mostly handled on forms.

> **One-line summary:** Remember three roads: `document.forms` → `form.elements` → `element.form`, and values live in `.value` / `.checked`.

---

---

## Tasks

## [Tasks](#tasks)

### [Add an option to select](#add-an-option-to-select)

importance: 5

A small hands-on task: add a new choice to an existing dropdown using JavaScript.

There’s a `<select>`:

```
<select id="genres">
  <option value="rock">Rock</option>
  <option value="blues" selected>Blues</option>
</select>
```

Use JavaScript to:

1. Show the value and the text of the selected option.
2. Add an option: `<option value="classic">Classic</option>`.
3. Make it selected.

Note, if you’ve done everything right, your alert should show `blues`.

solution

The solution, step by step:

```
<select id="genres">
  <option value="rock">Rock</option>
  <option value="blues" selected>Blues</option>
</select>

<script>
  // 1)
  let selectedOption = genres.options[genres.selectedIndex];
  alert( selectedOption.value );

  // 2)
  let newOption = new Option("Classic", "classic");
  genres.append(newOption);

  // 3)
  newOption.selected = true;
</script>
```

> **One-line summary:** Read the current option via `selectedIndex`, append with `new Option`, then set `selected = true`.