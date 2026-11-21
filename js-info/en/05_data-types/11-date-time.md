# Date and time

> Source: [https://javascript.info/date](https://javascript.info/date)

<!-- fetched: 2026-09-14 -->

In JavaScript, dates live inside a built-in object: [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date). Think of it as a watch and a calendar in one. It stores a moment in time, and it provides methods for date/time management.

Why care? We use dates all the time. We stamp when something was created or modified, we measure time, or we just print out the current date.

## [Creation](#creation)

This section shows the ways to build a `Date`. There are four “recipes”, depending on what you already have: nothing, a number, a string, or separate parts.

To create a new `Date` object call `new Date()` with one of the following arguments:

`new Date()`
:   No arguments – you get a `Date` set to right now, like glancing at your watch:

    ```
    let now = new Date();
    alert( now ); // shows current date/time
    ```

`new Date(milliseconds)`
:   One number – the `Date` is set that many milliseconds (1/1000 of a second) after Jan 1st of 1970 UTC+0. Think of 1970 as the “zero mark” on a giant time measuring tape.

    ```
    // 0 means 01.01.1970 UTC+0
    let Jan01_1970 = new Date(0);
    alert( Jan01_1970 );

    // now add 24 hours, get 02.01.1970 UTC+0
    let Jan02_1970 = new Date(24 * 3600 * 1000);
    alert( Jan02_1970 );
    ```

    That number – milliseconds passed since the beginning of 1970 – has a name: a *timestamp*.

    A timestamp is like one counter instead of a full calendar page. A single number stores the whole date. You can go both ways: `new Date(timestamp)` builds a date from a number, and `date.getTime()` turns a date back into a number (see below).

    Dates before 01.01.1970 simply get negative timestamps. The tape keeps counting backwards, e.g.:

    ```
    // 31 Dec 1969
    let Dec31_1969 = new Date(-24 * 3600 * 1000);
    alert( Dec31_1969 );
    ```

`new Date(datestring)`
:   One string – JavaScript reads the string and builds the date from it, like reading a date off an envelope. The parsing rules are the same as `Date.parse` uses; we’ll cover them later.

    ```
    let date = new Date("2017-01-26");
    alert(date);
    // The time is not set, so it's assumed to be midnight GMT and
    // is adjusted according to the timezone the code is run in
    // So the result could be
    // Thu Jan 26 2017 11:00:00 GMT+1100 (Australian Eastern Daylight Time)
    // or
    // Wed Jan 25 2017 16:00:00 GMT-0800 (Pacific Standard Time)
    ```

`new Date(year, month, date, hours, minutes, seconds, ms)`
:   Separate parts – you hand over the year, month, day and so on, and get a date in your local time zone. It’s like filling in a paper form: one box per field. Only the first two arguments are obligatory.

    - The `year` should have 4 digits. For compatibility, 2 digits also work and count as `19xx`, e.g. `98` is the same as `1998` here. But always write 4 digits to be safe.
    - The `month` counts from `0` (Jan) up to `11` (Dec). Yes, that’s odd – just remember it.
    - The `date` parameter is actually the day of month. Leave it out and `1` is assumed.
    - If `hours/minutes/seconds/ms` are absent, they are assumed to be equal `0`.

    For instance:

    ```
    new Date(2011, 0, 1, 0, 0, 0, 0); // 1 Jan 2011, 00:00:00
    new Date(2011, 0, 1); // the same, hours etc are 0 by default
    ```

    The maximal precision is 1 ms (1/1000 sec). You can’t set fractions of a millisecond here:

    ```
    let date = new Date(2011, 0, 1, 2, 3, 4, 567);
    alert( date ); // 1.01.2011, 02:03:04.567
    ```

    > **One-line summary:** You can build a `Date` from nothing (now), a number (timestamp), a string, or separate parts – with months counting from 0.

## [Access date components](#access-date-components)

This section is about reading a date apart: once you have a `Date`, you need its year, month, day and so on. Here are the getter methods for that.

There are methods to access the year, month and so on from the `Date` object:

[getFullYear()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear)
:   Get the year (4 digits)

[getMonth()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth)
:   Get the month, **from 0 to 11**.

[getDate()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDate)
:   Get the day of month, from 1 to 31. The name of the method does look a little bit strange – “date” here means “day”, not “the whole date”.

[getHours()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getHours), [getMinutes()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMinutes), [getSeconds()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getSeconds), [getMilliseconds()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMilliseconds)
:   Get the corresponding time components.

Not `getYear()`, but `getFullYear()`

Many JavaScript engines also implement a non-standard method `getYear()`. Don’t use it. It is deprecated and sometimes returns only a 2-digit year. For the year, there is `getFullYear()`.

Additionally, we can get a day of week:

[getDay()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay)
:   Get the day of week, from `0` (Sunday) to `6` (Saturday). The week always starts with Sunday here. In some countries that’s not so, but it can’t be changed.

**All the methods above return the components relative to the local time zone.** That is, your computer’s time zone.

There are also their UTC-counterparts, that return day, month, year and so on for the time zone UTC+0: [getUTCFullYear()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCFullYear), [getUTCMonth()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMonth), [getUTCDay()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDay). Just insert the `"UTC"` right after `"get"`. UTC+0 is like the “world clock” that everyone shares.

If your local time zone is shifted relative to UTC, then the code below shows different hours:

```
// current date
let date = new Date();

// the hour in your current time zone
alert( date.getHours() );

// the hour in UTC+0 time zone (London time without daylight savings)
alert( date.getUTCHours() );
```

Besides the given methods, there are two special ones that do not have a UTC-variant:

[getTime()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime)
:   Returns the timestamp for the date – a number of milliseconds passed from the January 1st of 1970 UTC+0. It’s the “zero mark” counter we met above.

[getTimezoneOffset()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
:   Returns the difference between UTC and the local time zone, in minutes. It answers: “how far is my clock from the world clock?”

    ```
    // if you are in timezone UTC-1, outputs 60
    // if you are in timezone UTC+3, outputs -180
    alert( new Date().getTimezoneOffset() );
    ```

    > **One-line summary:** Getters like `getFullYear()` read date parts in your local time zone, `getUTC*` read them in UTC+0, and `getTime()` gives the timestamp.

## [Setting date components](#setting-date-components)

Getters read a date; this section is about the opposite: changing an existing `Date` in place. The setter methods below do that.

The following methods allow to set date/time components:

- [`setFullYear(year, [month], [date])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setFullYear)
- [`setMonth(month, [date])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMonth)
- [`setDate(date)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setDate)
- [`setHours(hour, [min], [sec], [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setHours)
- [`setMinutes(min, [sec], [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMinutes)
- [`setSeconds(sec, [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setSeconds)
- [`setMilliseconds(ms)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMilliseconds)
- [`setTime(milliseconds)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime) (sets the whole date by milliseconds since 01.01.1970 UTC)

Every one of them except `setTime()` has a UTC-variant, for instance: `setUTCHours()`.

Note that some methods can set multiple components at once, like `setHours`. Anything you don’t mention stays untouched.

For instance:

```
let today = new Date();

today.setHours(0);
alert(today); // still today, but the hour is changed to 0

today.setHours(0, 0, 0, 0);
alert(today); // still today, now 00:00:00 sharp.
```

> **One-line summary:** Setters like `setHours()` change parts of a `Date` in place, and you can change several parts at once.

## [Autocorrection](#autocorrection)

Here’s a nice surprise: `Date` fixes mistakes for you. This feature is called the *autocorrection*. Set an out-of-range value, and the date auto-adjusts itself – like a car’s navigation rerouting when you take a wrong turn.

For instance:

```
let date = new Date(2013, 0, 32); // 32 Jan 2013 ?!?
alert(date); // ...is 1st Feb 2013!
```

Out-of-range date components are distributed automatically.

This shines when adding days. Say we need to add 2 days to “28 Feb 2016”. The result may be “2 Mar”, or “1 Mar” in a leap year. We don’t need to think about it. Just add 2 days. The `Date` object will do the rest:

```
let date = new Date(2016, 1, 28);
date.setDate(date.getDate() + 2);

alert( date ); // 1 Mar 2016
```

That feature is often used to get the date after a given period of time. For instance, let’s get the date for “70 seconds after now”:

```
let date = new Date();
date.setSeconds(date.getSeconds() + 70);

alert( date ); // shows the correct date
```

We can also set zero or even negative values. Zero means “one step before the 1st”, which lands on the last day of the previous month. For example:

```
let date = new Date(2016, 0, 2); // 2 Jan 2016

date.setDate(1); // set day 1 of month
alert( date );

date.setDate(0); // min day is 1, so the last day of the previous month is assumed
alert( date ); // 31 Dec 2015
```

> **One-line summary:** `Date` auto-corrects out-of-range values, so you can add or subtract days freely without worrying about month lengths.

## [Date to number, date diff](#date-to-number-date-diff)

This section answers: “how do I measure time between two dates?” The trick is to turn dates into numbers first.

When a `Date` object is converted to number, it becomes the timestamp same as `date.getTime()`:

```
let date = new Date();
alert(+date); // the number of milliseconds, same as date.getTime()
```

The important side effect: dates can be subtracted. The result is their difference in ms.

That can be used for time measurements. It’s like timing a race: note the start clock, note the finish clock, subtract:

```
let start = new Date(); // start measuring time

// do the job
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = new Date(); // end measuring time

alert( `The loop took ${end - start} ms` );
```

> **One-line summary:** A `Date` converts to its timestamp when used as a number, so subtracting dates gives the difference in milliseconds.

## [Date.now()](#date-now)

If we only want to measure time, we don’t need the `Date` object. Creating it is extra work.

There’s a special method `Date.now()` that returns the current timestamp. It reads the clock directly.

It is semantically equivalent to `new Date().getTime()`, but it doesn’t create an intermediate `Date` object. So it’s faster and doesn’t put pressure on garbage collection. Think of it as checking the clock yourself instead of buying a whole new watch first.

It is used mostly for convenience or when performance matters, like in games in JavaScript or other specialized applications.

So this is probably better:

```
let start = Date.now(); // milliseconds count from 1 Jan 1970

// do the job
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = Date.now(); // done

alert( `The loop took ${end - start} ms` ); // subtract numbers, not dates
```

> **One-line summary:** `Date.now()` returns the current timestamp as a plain number – same result as `new Date().getTime()`, but faster.

## [Benchmarking](#benchmarking)

Sometimes we want to know which of two code variants is faster. A measurement like that is called a *benchmark*. This section shows how to benchmark properly – and how easy it is to get a wrong result.

If we want a reliable benchmark of CPU-hungry function, we should be careful.

For instance, let’s measure two functions that calculate the difference between two dates: which one is faster?

Such performance measurements are often called “benchmarks”.

```
// we have date1 and date2, which function faster returns their difference in ms?
function diffSubtract(date1, date2) {
  return date2 - date1;
}

// or
function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}
```

These two do exactly the same thing. One uses an explicit `date.getTime()` to get the date in ms. The other relies on a date-to-number transform. Their result is always the same.

So, which one is faster?

The first idea may be to run them many times in a row and measure the time difference. Our functions are very simple, so we have to do it at least 100000 times.

Let’s measure:

```
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

alert( 'Time of diffSubtract: ' + bench(diffSubtract) + 'ms' );
alert( 'Time of diffGetTime: ' + bench(diffGetTime) + 'ms' );
```

Wow! Using `getTime()` is so much faster! That’s because there’s no type conversion. It is much easier for engines to optimize.

Okay, we have something. But that’s not a good benchmark yet.

Why not? Imagine that at the time of running `bench(diffSubtract)` the CPU was doing something else in parallel, and it was taking resources. And by the time of running `bench(diffGetTime)` that work has finished. It’s like timing two runners while one of them runs on a crowded street and the other on an empty one.

A pretty real scenario for a modern multi-process OS.

As a result, the first benchmark will have less CPU resources than the second. That may lead to wrong results.

**For more reliable benchmarking, the whole pack of benchmarks should be rerun multiple times.**

For example, like this:

```
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

let time1 = 0;
let time2 = 0;

// run bench(diffSubtract) and bench(diffGetTime) each 10 times alternating
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}

alert( 'Total time for diffSubtract: ' + time1 );
alert( 'Total time for diffGetTime: ' + time2 );
```

Modern JavaScript engines start applying advanced optimizations only to “hot code” that executes many times (no need to optimize rarely executed things). Like an athlete, the engine needs to warm up before it runs at full speed. So, in the example above, first executions are not well-optimized. We may want to add a heat-up run:

```
// added for "heating up" prior to the main loop
bench(diffSubtract);
bench(diffGetTime);

// now benchmark
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}
```

Be careful doing microbenchmarking

Modern JavaScript engines perform many optimizations. They may tweak results of “artificial tests” compared to “normal usage”. This matters most when we benchmark something very small, such as how an operator works, or a built-in function. So if you seriously want to understand performance, then please study how the JavaScript engine works. And then you probably won’t need microbenchmarks at all.

The great pack of articles about V8 can be found at <https://mrale.ph>.

> **One-line summary:** Benchmarks need many reruns and a heat-up run, because the engine optimizes “hot” code and shares the CPU with other work.

## [Date.parse from a string](#date-parse-from-a-string)

Strings can hold dates too, like `"2012-01-26"`. This section shows the standard method that turns such a string into a timestamp.

The method [Date.parse(str)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse) can read a date from a string.

The string format should be: `YYYY-MM-DDTHH:mm:ss.sssZ`, where:

- `YYYY-MM-DD` – is the date: year-month-day.
- The character `"T"` is used as the delimiter. It just separates the date from the time.
- `HH:mm:ss.sss` – is the time: hours, minutes, seconds and milliseconds.
- The optional `'Z'` part denotes the time zone in the format `+-hh:mm`. A single letter `Z` would mean UTC+0.

Shorter variants are also possible, like `YYYY-MM-DD` or `YYYY-MM` or even `YYYY`. Missing parts are simply skipped.

The call to `Date.parse(str)` parses the string in the given format and returns the timestamp (number of milliseconds from 1 Jan 1970 UTC+0). If the format is invalid, returns `NaN`. So a bad string doesn’t crash – it just gives `NaN`.

For instance:

```
let ms = Date.parse('2012-01-26T13:51:50.417-07:00');

alert(ms); // 1327611110417  (timestamp)
```

We can instantly create a `new Date` object from the timestamp:

```
let date = new Date( Date.parse('2012-01-26T13:51:50.417-07:00') );

alert(date);
```

> **One-line summary:** `Date.parse(str)` reads a string like `YYYY-MM-DDTHH:mm:ss.sssZ` and returns the timestamp, or `NaN` if the format is wrong.

## [Summary](#summary)

- Date and time in JavaScript are represented with the [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) object. We can’t create “only date” or “only time”: `Date` objects always carry both.
- Months are counted from zero (yes, January is a zero month).
- Days of week in `getDay()` are also counted from zero (that’s Sunday).
- `Date` auto-corrects itself when out-of-range components are set. Good for adding/subtracting days/months/hours.
- Dates can be subtracted, giving their difference in milliseconds. That’s because a `Date` becomes the timestamp when converted to a number.
- Use `Date.now()` to get the current timestamp fast.

Note that unlike many other systems, timestamps in JavaScript are in milliseconds, not in seconds. That’s a common source of off-by-1000 bugs.

Sometimes we need more precise time measurements. JavaScript itself does not have a way to measure time in microseconds (1 millionth of a second), but most environments provide it. For instance, browser has [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) that gives the number of milliseconds from the start of page loading with microsecond precision (3 digits after the point):

```
alert(`Loading started ${performance.now()}ms ago`);
// Something like: "Loading started 34731.26000000001ms ago"
// .26 is microseconds (260 microseconds)
// more than 3 digits after the decimal point are precision errors, only the first 3 are correct
```

Node.js has `microtime` module and other ways. Technically, almost any device and environment allows to get more precision, it’s just not in `Date`.

> **One-line summary:** `Date` stores date + time together, counts months and weekdays from zero, auto-corrects bad values, and subtracts as a millisecond timestamp.

---

---

## Tasks

## [Tasks](#tasks)

### [Create a date](#create-a-date)

importance: 5

Create a `Date` object for the date: Feb 20, 2012, 3:12am. The time zone is local.

Show it using `alert`.

solution

The `new Date` constructor uses the local time zone, so we don’t have to care about it. The only trap to remember is that months start from zero.

So February has number 1.

Here’s an example with numbers as date components:

```
//new Date(year, month, date, hour, minute, second, millisecond)
let d1 = new Date(2012, 1, 20, 3, 12);
alert( d1 );
```

We could also create a date from a string, like this:

```
//new Date(datastring)
let d2 = new Date("2012-02-20T03:12");
alert( d2 );
```

> **One-line summary:** Build the date as `new Date(2012, 1, 20, 3, 12)` – the only trap is that February is month `1`.

### [Show a weekday](#show-a-weekday)

importance: 5

Write a function `getWeekDay(date)` to show the weekday in short format: ‘MO’, ‘TU’, ‘WE’, ‘TH’, ‘FR’, ‘SA’, ‘SU’.

For instance:

```
let date = new Date(2012, 0, 3);  // 3 Jan 2012
alert( getWeekDay(date) );        // should output "TU"
```

[Open a sandbox with tests.](https://plnkr.co/edit/w5Wl0rZP07Svy7Y3?p=preview)

solution

The method `date.getDay()` returns the number of the weekday, starting from sunday.

The numbers are not readable for humans. So let’s make an array of weekday names, and pick the proper name by its number – like reading a name from a numbered list:

```
function getWeekDay(date) {
  let days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

  return days[date.getDay()];
}

let date = new Date(2014, 0, 3); // 3 Jan 2014
alert( getWeekDay(date) ); // FR
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/ZjPlwWmWqlM0z3Ny?p=preview)

> **One-line summary:** Map `date.getDay()` (0 = Sunday) through an array of short day names.

### [European weekday](#european-weekday)

importance: 5

European countries have days of week starting with Monday (number 1), then Tuesday (number 2) and till Sunday (number 7). Write a function `getLocalDay(date)` that returns the “European” day of week for `date`.

```
let date = new Date(2012, 0, 3);  // 3 Jan 2012
alert( getLocalDay(date) );       // tuesday, should show 2
```

[Open a sandbox with tests.](https://plnkr.co/edit/JhFthIjddi6EQNSb?p=preview)

solution

```
function getLocalDay(date) {

  let day = date.getDay();

  if (day == 0) { // weekday 0 (sunday) is 7 in european
    day = 7;
  }

  return day;
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/URgnxXZ63sXs43N0?p=preview)

> **One-line summary:** Take `getDay()` and turn Sunday’s `0` into `7` – that’s the whole trick.

### [Which day of month was many days ago?](#which-day-of-month-was-many-days-ago)

importance: 4

Create a function `getDateAgo(date, days)` to return the day of month `days` ago from the `date`.

For instance, if today is 20th, then `getDateAgo(new Date(), 1)` should be 19th and `getDateAgo(new Date(), 2)` should be 18th.

Should work reliably for `days=365` or more:

```
let date = new Date(2015, 0, 2);

alert( getDateAgo(date, 1) ); // 1, (1 Jan 2015)
alert( getDateAgo(date, 2) ); // 31, (31 Dec 2014)
alert( getDateAgo(date, 365) ); // 2, (2 Jan 2014)
```

P.S. The function should not modify the given `date`.

[Open a sandbox with tests.](https://plnkr.co/edit/Am6hZucZGGcYNCTv?p=preview)

solution

The idea is simple: to substract given number of days from `date`:

```
function getDateAgo(date, days) {
  date.setDate(date.getDate() - days);
  return date.getDate();
}
```

…But the function should not change `date`. That’s an important thing, because the outer code which gives us the date does not expect it to change. It’s like borrowing someone’s notebook: you shouldn’t scribble in it.

To implement it let’s clone the date, like this:

```
function getDateAgo(date, days) {
  let dateCopy = new Date(date);

  dateCopy.setDate(date.getDate() - days);
  return dateCopy.getDate();
}

let date = new Date(2015, 0, 2);

alert( getDateAgo(date, 1) ); // 1, (1 Jan 2015)
alert( getDateAgo(date, 2) ); // 31, (31 Dec 2014)
alert( getDateAgo(date, 365) ); // 2, (2 Jan 2014)
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/ak3n6AKGwa3nth59?p=preview)

> **One-line summary:** Subtract the days on a *copy* of the date (`new Date(date)`), so the original stays untouched.

### [Last day of month?](#last-day-of-month)

importance: 5

Write a function `getLastDayOfMonth(year, month)` that returns the last day of month. Sometimes it is 30th, 31st or even 28/29th for Feb.

Parameters:

- `year` – four-digits year, for instance 2012.
- `month` – month, from 0 to 11.

For instance, `getLastDayOfMonth(2012, 1) = 29` (leap year, Feb).

[Open a sandbox with tests.](https://plnkr.co/edit/mQ3ST6aen98dHxA0?p=preview)

solution

Let’s create a date using the next month, but pass zero as the day:

```
function getLastDayOfMonth(year, month) {
  let date = new Date(year, month + 1, 0);
  return date.getDate();
}

alert( getLastDayOfMonth(2012, 0) ); // 31
alert( getLastDayOfMonth(2012, 1) ); // 29
alert( getLastDayOfMonth(2013, 1) ); // 28
```

Normally, dates start from 1, but technically we can pass any number, the date will autoadjust itself. So when we pass 0, then it means “one day before 1st day of the month”, in other words: “the last day of the previous month”. The autocorrection from earlier does the job for us.

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/GJa2j6kDX97v1hoG?p=preview)

> **One-line summary:** Ask for day `0` of the next month; autocorrection lands you on the last day of the target month.

### [How many seconds have passed today?](#how-many-seconds-have-passed-today)

importance: 5

Write a function `getSecondsToday()` that returns the number of seconds from the beginning of today.

For instance, if now were `10:00 am`, and there was no daylight savings shift, then:

```
getSecondsToday() == 36000 // (3600 * 10)
```

The function should work in any day. That is, it should not have a hard-coded value of “today”.

solution

To get the number of seconds, we can generate a date using the current day and time 00:00:00, then substract it from “now”. It’s like measuring the distance between two marks on the same day.

The difference is the number of milliseconds from the beginning of the day, that we should divide by 1000 to get seconds:

```
function getSecondsToday() {
  let now = new Date();

  // create an object using the current day/month/year
  let today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let diff = now - today; // ms difference
  return Math.round(diff / 1000); // make seconds
}

alert( getSecondsToday() );
```

An alternative solution would be to get hours/minutes/seconds and convert them to seconds. No subtraction needed – just add the parts up:

```
function getSecondsToday() {
  let d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
}

alert( getSecondsToday() );
```

> **One-line summary:** Subtract “today at 00:00:00” from “now” and divide by 1000 – or just sum hours, minutes, seconds.

### [How many seconds till tomorrow?](#how-many-seconds-till-tomorrow)

importance: 5

Create a function `getSecondsToTomorrow()` that returns the number of seconds till tomorrow.

For instance, if now is `23:00`, then:

```
getSecondsToTomorrow() == 3600
```

P.S. The function should work at any day, the “today” is not hardcoded.

solution

To get the number of milliseconds till tomorrow, we can from “tomorrow 00:00:00” substract the current date. It’s the mirror of the previous task: this time the finish line is midnight.

First, we generate that “tomorrow”, and then do it:

```
function getSecondsToTomorrow() {
  let now = new Date();

  // tomorrow date
  let tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);

  let diff = tomorrow - now; // difference in ms
  return Math.round(diff / 1000); // convert to seconds
}
```

Alternative solution:

```
function getSecondsToTomorrow() {
  let now = new Date();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let totalSecondsToday = (hour * 60 + minutes) * 60 + seconds;
  let totalSecondsInADay = 86400;

  return totalSecondsInADay - totalSecondsToday;
}
```

Please note that many countries have Daylight Savings Time (DST). That’s when clocks are shifted by an hour in spring and autumn. So there may be days with 23 or 25 hours. We may want to treat such days separately.

> **One-line summary:** Subtract “now” from “tomorrow at 00:00:00”, divide by 1000 – and remember DST days can have 23 or 25 hours.

### [Format the relative date](#format-the-relative-date)

importance: 4

Write a function `formatDate(date)` that should format `date` as follows:

- If since `date` passed less than 1 second, then `"right now"`.
- Otherwise, if since `date` passed less than 1 minute, then `"n sec. ago"`.
- Otherwise, if less than an hour, then `"m min. ago"`.
- Otherwise, the full date in the format `"DD.MM.YY HH:mm"`. That is: `"day.month.year hours:minutes"`, all in 2-digit format, e.g. `31.12.16 10:00`.

For instance:

```
alert( formatDate(new Date(new Date - 1)) ); // "right now"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "30 sec. ago"

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "5 min. ago"

// yesterday's date like 31.12.16 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```

[Open a sandbox with tests.](https://plnkr.co/edit/ZWpjBPAr0KAXsjIC?p=preview)

solution

To get the time from `date` till now – let’s substract the dates. Everything after that is just picking the right branch: seconds, minutes, or the full date.

```
function formatDate(date) {
  let diff = new Date() - date; // the difference in milliseconds

  if (diff < 1000) { // less than 1 second
    return 'right now';
  }

  let sec = Math.floor(diff / 1000); // convert diff to seconds

  if (sec < 60) {
    return sec + ' sec. ago';
  }

  let min = Math.floor(diff / 60000); // convert diff to minutes
  if (min < 60) {
    return min + ' min. ago';
  }

  // format the date
  // add leading zeroes to single-digit day/month/hours/minutes
  let d = date;
  d = [
    '0' + d.getDate(),
    '0' + (d.getMonth() + 1),
    '' + d.getFullYear(),
    '0' + d.getHours(),
    '0' + d.getMinutes()
  ].map(component => component.slice(-2)); // take last 2 digits of every component

  // join the components into date
  return d.slice(0, 3).join('.') + ' ' + d.slice(3).join(':');
}

alert( formatDate(new Date(new Date - 1)) ); // "right now"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "30 sec. ago"

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "5 min. ago"

// yesterday's date like 31.12.2016 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```

Alternative solution:

```
function formatDate(date) {
  let dayOfMonth = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  let hour = date.getHours();
  let minutes = date.getMinutes();
  let diffMs = new Date() - date;
  let diffSec = Math.round(diffMs / 1000);
  let diffMin = diffSec / 60;
  let diffHour = diffMin / 60;

  // formatting
  year = year.toString().slice(-2);
  month = month < 10 ? '0' + month : month;
  dayOfMonth = dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth;
  hour = hour < 10 ? '0' + hour : hour;
  minutes = minutes < 10 ? '0' + minutes : minutes;

  if (diffSec < 1) {
    return 'right now';
  } else if (diffMin < 1) {
    return `${diffSec} sec. ago`
  } else if (diffHour < 1) {
    return `${diffMin} min. ago`
  } else {
    return `${dayOfMonth}.${month}.${year} ${hour}:${minutes}`
  }
}
```

[Open the solution with tests in a sandbox.](https://plnkr.co/edit/7ddZvBCnN68gruHs?p=preview)

> **One-line summary:** Subtract the dates to get the gap in ms, then format it as “right now”, seconds, minutes, or the full date.