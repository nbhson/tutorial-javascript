# Keyboard: keydown and keyup

> Source: [https://javascript.info/keyboard-events](https://javascript.info/keyboard-events)

<!-- fetched: 2026-09-14 -->

This chapter is about keyboard events. First, a quick warning. Modern devices let people "input something" in other ways too. Think of speech recognition on mobile, or copy/paste with the mouse.

So if you want to track anything typed into an `<input>` field, keyboard events alone are not enough. Use the `input` event instead. Think of it as a mailbox that collects every letter, no matter who delivered it. We'll cover it later in the chapter [Events: change, input, cut, copy, paste](/events-change-input).

Use keyboard events when you care about the keys themselves. A virtual keyboard counts too. Typical cases: reacting to the arrow keys `Up` and `Down`, or hotkeys (including key combinations).

> **One-line summary:** Keyboard events track physical key presses; use the `input` event to track what actually lands in a field.

## [Teststand](#keyboard-test-stand)

This playground shows what each event object contains. Press keys and watch the log grow.

Try different key combinations in the text field. Each press writes a line with the event name, `key`, `code`, and modifier flags.

Result

script.js

style.css

index.html

```
kinput.onkeydown = kinput.onkeyup = kinput.onkeypress = handle;

let lastTime = Date.now();

function handle(e) {
  if (form.elements[e.type + 'Ignore'].checked) return;

  area.scrollTop = 1e6;

  let text = e.type +
    ' key=' + e.key +
    ' code=' + e.code +
    (e.shiftKey ? ' shiftKey' : '') +
    (e.ctrlKey ? ' ctrlKey' : '') +
    (e.altKey ? ' altKey' : '') +
    (e.metaKey ? ' metaKey' : '') +
    (e.repeat ? ' (repeat)' : '') +
    "\n";

  if (area.value && Date.now() - lastTime > 250) {
    area.value += new Array(81).join('-') + '\n';
  }
  lastTime = Date.now();

  area.value += text;

  if (form.elements[e.type + 'Stop'].checked) {
    e.preventDefault();
  }
}
```

```
#kinput {
  font-size: 150%;
  box-sizing: border-box;
  width: 95%;
}

#area {
  width: 95%;
  box-sizing: border-box;
  height: 250px;
  border: 1px solid black;
  display: block;
}

form label {
  display: inline;
  white-space: nowrap;
}
```

```
<!DOCTYPE HTML>
<html>

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <form id="form" onsubmit="return false">

    Prevent default for:
    <label>
      <input type="checkbox" name="keydownStop" value="1"> keydown</label>   
    <label>
      <input type="checkbox" name="keyupStop" value="1"> keyup</label>

    <p>
      Ignore:
      <label>
        <input type="checkbox" name="keydownIgnore" value="1"> keydown</label>   
      <label>
        <input type="checkbox" name="keyupIgnore" value="1"> keyup</label>
    </p>

    <p>Focus on the input field and press a key.</p>

    <input type="text" placeholder="Press keys here" id="kinput">

    <textarea id="area" readonly></textarea>
    <input type="button" value="Clear" onclick="area.value = ''" />
  </form>
  <script src="script.js"></script>

</body>
</html>
```

> **One-line summary:** This teststand logs `keydown`, `keyup`, and `keypress` live, with every property of the event object.

## [Keydown and keyup](#keydown-and-keyup)

Here are the two core events. `keydown` fires when a key goes down — like pressing a doorbell button. `keyup` fires when it comes back up — like letting go.

> **One-line summary:** `keydown` = press down, `keyup` = release.

### [event.code and event.key](#event-code-and-event-key)

Two properties describe every press. `event.key` is the character produced — think of the letter printed on paper. `event.code` is the physical key — think of the fixed spot on the keyboard, no matter what is printed there.

For instance, the same key `Z` can be pressed with or without `Shift`. That gives two different characters: lowercase `z` and uppercase `Z`.

`event.key` is exactly the character, so it changes. But `event.code` stays the same:

| Key | `event.key` | `event.code` |
| --- | --- | --- |
| `Z` | `z` (lowercase) | `KeyZ` |
| `Shift+Z` | `Z` (uppercase) | `KeyZ` |

> **How to read it:** each row is one press of the `Z` key. The character (`event.key`) changes with `Shift`; the physical key (`event.code`) never does.

If a user works with different languages, switching the language gives a totally different character instead of `"Z"`. That character becomes `event.key`. But `event.code` is always the same: `"KeyZ"`.

“KeyZ” and other key codes

Every key has a code based on its position on the keyboard. The [UI Events code specification](https://www.w3.org/TR/uievents-code/) lists them all.

For instance:

- Letter keys have codes `"Key<letter>"`: `"KeyA"`, `"KeyB"` etc.
- Digit keys have codes: `"Digit<number>"`: `"Digit0"`, `"Digit1"` etc.
- Special keys are coded by their names: `"Enter"`, `"Backspace"`, `"Tab"` etc.

There are several widespread keyboard layouts. The specification gives key codes for each of them.

Read the [alphanumeric section of the spec](https://www.w3.org/TR/uievents-code/#key-alphanumeric-section) for more codes. Or just press a key in the [teststand](#keyboard-test-stand) above and read the result.

Case matters: `"KeyZ"`, not `"keyZ"`

Sounds obvious, but people still get it wrong.

Please avoid typos: it's `KeyZ`, not `keyZ`. A check like `event.code=="keyZ"` won't work. The first letter of `"Key"` must be uppercase.

What about keys that produce no character at all? Think of `Shift`, `F1`, and friends. For those, `event.key` is roughly the same as `event.code`:

| Key | `event.key` | `event.code` |
| --- | --- | --- |
| `F1` | `F1` | `F1` |
| `Backspace` | `Backspace` | `Backspace` |
| `Shift` | `Shift` | `ShiftRight` or `ShiftLeft` |

> **How to read it:** for special keys the two columns look alike. The only real difference is `Shift`: `event.code` also tells you left or right.

Note that `event.code` names the exact key. Most keyboards have two `Shift` keys: left and right. `event.code` tells you which one was pressed. `event.key` carries the "meaning" instead: what the key is (a "Shift").

Say we want a hotkey: `Ctrl+Z` (or `Cmd+Z` on Mac). Most text editors hook "Undo" onto it. We can listen on `keydown` and check which key was pressed.

Here comes a dilemma. In that listener, should we check `event.key` or `event.code`?

On one hand, `event.key` is a character, and characters depend on the language. A visitor with several OS languages gets different characters from the same key. So checking `event.code` makes sense — it never changes.

Like this:

```
document.addEventListener('keydown', function(event) {
  if (event.code == 'KeyZ' && (event.ctrlKey || event.metaKey)) {
    alert('Undo!')
  }
});
```

On the other hand, `event.code` has a catch. Different layouts can put different characters on the same physical key.

For example, here are the US layout ("QWERTY") and the German layout ("QWERTZ") under it (from Wikipedia):

![](/article/keyboard-events/us-layout.svg)

![](/article/keyboard-events/german-layout.svg)

For the same physical key, the US layout has "Z", while the German layout has "Y" (the letters are swapped).

Literally, `event.code` equals `KeyZ` for a German-layout user pressing `Y`.

So `event.code == 'KeyZ'` in our code also matches when a German-layout user presses `Y`. That sounds odd, but it is. The [specification](https://www.w3.org/TR/uievents-code/#table-key-code-alphanumeric-writing-system) mentions this behavior explicitly.

To sum up: `event.code` can point at a "wrong" character on an unexpected layout. Luckily, only a few codes behave like this, e.g. `keyA`, `keyQ`, `keyZ`. Special keys such as `Shift` are safe. The [specification](https://www.w3.org/TR/uievents-code/#table-key-code-alphanumeric-writing-system) lists the affected ones.

So which one should you pick? It depends on the job.

Want to handle layout-dependent characters? Then `event.key` is the way to go.

Want a hotkey that keeps working after a language switch? Then `event.code` may be better — it stays glued to the physical key.

> **One-line summary:** `event.key` = the character (layout-dependent), `event.code` = the physical key (stable, but may surprise you on other layouts).

## [Auto-repeat](#auto-repeat)

Hold a key down long enough and it starts to "auto-repeat": `keydown` fires again and again. Only when you finally release it do you get a single `keyup`. So many `keydown`s with one `keyup` is normal — like holding down a piano key that keeps sounding.

For auto-repeat events, the event object has `event.repeat` set to `true`.

> **One-line summary:** holding a key repeats `keydown` with `event.repeat == true`; `keyup` fires once at the end.

## [Default actions](#default-actions)

This section lists what a key press can trigger, and how to cancel it. You need this to build things like filtered inputs.

Default actions vary, because the keyboard can start many things.

For instance:

- A character appears on the screen (the most obvious outcome).
- A character is deleted (`Delete` key).
- The page is scrolled (`PageDown` key).
- The browser opens the "Save Page" dialog (`Ctrl+S`)
- …and so on.

Preventing the default action on `keydown` cancels most of them. OS-level special keys are the exception. For instance, on Windows `Alt+F4` closes the browser window. JavaScript cannot stop that, no matter what.

For instance, the `<input>` below expects a phone number. So it accepts only digits, `+`, `()` or `-`:

```
<script>
function checkPhoneKey(key) {
  return (key >= '0' && key <= '9') || ['+','(',')','-'].includes(key);
}
</script>
<input onkeydown="return checkPhoneKey(event.key)" placeholder="Phone, please" type="tel">
```

The `onkeydown` handler here calls `checkPhoneKey` on every press. The check returns `true` for valid keys (`0..9` or `+-()`), and `false` otherwise.

As we know, `false` returned from a handler assigned via a DOM property or attribute prevents the default action. So nothing appears in the `<input>` for keys that fail the test. (Returning `true` changes nothing; only `false` matters.)

Watch out: special keys like `Backspace`, `Left`, `Right` stop working too. That's a side effect of the strict filter. These keys also make it return `false`.

Let's relax the filter a bit. Allow the arrow keys `Left`, `Right`, plus `Delete` and `Backspace`:

```
<script>
function checkPhoneKey(key) {
  return (key >= '0' && key <= '9') ||
    ['+','(',')','-','ArrowLeft','ArrowRight','Delete','Backspace'].includes(key);
}
</script>
<input onkeydown="return checkPhoneKey(event.key)" placeholder="Phone, please" type="tel">
```

Now arrows and deletion work again.

One more catch. The key filter is not bulletproof. Anyone can still paste anything with a right-click + Paste. Mobile devices add even more input methods. So treat this filter as a helper, not a guard.

The alternative is to track the `oninput` event. It fires *after* any modification. There you can check the new `input.value`, fix it, or highlight the `<input>` when it's invalid. Or use both handlers together.

> **One-line summary:** `return false` on `keydown` cancels a key's default action; filter keys, but verify the final value with `oninput`.

## [Legacy](#legacy)

A bit of history, so old code doesn't surprise you.

In the past, there was a `keypress` event, plus `keyCode`, `charCode`, `which` properties on the event object.

Browsers disagreed on them so much that the spec authors gave up. They deprecated everything and created the modern events described above. Old code still runs, because browsers keep supporting it. But there's no reason to write it today.

> **One-line summary:** `keypress`/`keyCode`/`charCode`/`which` are deprecated history — use `keydown`/`keyup` with `key`/`code`.

## [Mobile Keyboards](#mobile-keyboards)

Mobile keyboards behave differently, and this section tells you why.

With virtual/mobile keyboards — formally called IME (Input-Method Editor) — the W3C standard says a KeyboardEvent's [`e.keyCode` should be `229`](https://www.w3.org/TR/uievents/#determine-keydown-keyup-keyCode) and [`e.key` should be `"Unidentified"`](https://www.w3.org/TR/uievents-key/#key-attr-values).

Some mobile keyboards still report correct values for `e.key`, `e.code`, `e.keyCode`… for keys like arrows or backspace. But there's no guarantee. So your keyboard logic may break on mobile devices.

> **One-line summary:** on mobile keyboards, key event values are unreliable (often `keyCode == 229`) — test your logic on real devices.

## [Summary](#summary)

Time to pack everything up.

Pressing a key always generates a keyboard event — symbol keys and special keys like `Shift` or `Ctrl` alike. The only exception is the `Fn` key on some laptops. It has no keyboard event, because it's often implemented below the OS level.

Keyboard events:

- `keydown` – on pressing the key (auto-repeats if the key is held),
- `keyup` – on releasing the key.

Main keyboard event properties:

- `code` – the "key code" (`"KeyA"`, `"ArrowLeft"` and so on), tied to the physical location of the key.
- `key` – the character (`"A"`, `"a"` and so on); for non-character keys like `Esc`, usually the same value as `code`.

In the past, keyboard events were sometimes used to track user input in form fields. That's unreliable: input can come from many sources. Use the `input` and `change` events to handle any input (covered later in [Events: change, input, cut, copy, paste](/events-change-input)). They trigger after any kind of input, including paste or speech recognition.

So the rule of thumb: use keyboard events only when you really want the keyboard. Hotkeys and special keys are the classic cases.

> **One-line summary:** `keydown`/`keyup` + `key`/`code` cover the keyboard; for text input in fields, prefer `input`/`change`.

---

---

## Tasks

## [Tasks](#tasks)

### [Extended hotkeys](#extended-hotkeys)

importance: 5

Your turn to practice hotkeys.

Create a function `runOnKeys(func, code1, code2, ... code_n)` that runs `func` when keys with codes `code1`, `code2`, …, `code_n` are all pressed at once.

For instance, the code below shows `alert` when `"Q"` and `"W"` are pressed together (in any language, with or without CapsLock)

```
runOnKeys(
  () => alert("Hello!"),
  "KeyQ",
  "KeyW"
);
```

[Demo in new window](https://en.js.cx/task/check-sync-keydown/solution/)

solution

Here's the idea, in plain words.

We should use two handlers: `document.onkeydown` and `document.onkeyup`.

Let's create a set `pressed = new Set()` to keep currently pressed keys — like a coat check: keys go in on `keydown` and come out on `keyup`. The first handler adds to it, the second one removes. On every `keydown` we check if enough keys are held, and run the function if so.

> **One-line summary:** track held keys in a `Set` via `keydown`/`keyup`; when all needed codes are present, run the function.

[Open the solution in a sandbox.](https://plnkr.co/edit/hEVU2vpjFxTqkowk?p=preview)