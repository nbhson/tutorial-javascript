# WeakRef and FinalizationRegistry

> Source: [https://javascript.info/weakref-finalizationregistry](https://javascript.info/weakref-finalizationregistry)

<!-- fetched: 2026-09-14 -->

“Hidden” features of the language

This article is about a small corner of JavaScript. Most developers rarely meet it in daily work, and some never hear about it at all.

If you have just started learning JavaScript, skip this chapter for now. You can come back later, when the basics feel comfortable.

First, recall the *reachability principle* from the [Garbage collection](/garbage-collection) chapter. In plain words: the JavaScript engine keeps a value in memory as long as it is reachable or in use. Think of a guest at a party — as long as someone holds their hand, they cannot leave.

For example:

```
//  the user variable holds a strong reference to the object
let user = { name: "John" };

// let's overwrite the value of the user variable
user = null;

// the reference is lost and the object will be deleted from memory
```

Here is the same idea, but with two strong references:

```
//  the user variable holds a strong reference to the object
let user = { name: "John" };

// copied the strong reference to the object into the admin variable
let admin = user;

// let's overwrite the value of the user variable
user = null;

// the object is still reachable through the admin variable
```

The object `{ name: "John" }` is deleted from memory only when *no* strong reference points to it. So in the example above, we would also have to overwrite the value of the `admin` variable.

In JavaScript, there is a concept called `WeakRef`, which behaves slightly differently in this case.

Terms: “Strong reference”, “Weak reference”

**Strong reference** – is a reference to an object or value that protects it from the garbage collector. Think of holding a balloon by its string: while you grip it, the balloon stays with you. The object or value stays in memory as long as at least one strong reference points to it.

In JavaScript, ordinary references to objects are strong references. For example:

```
// the user variable holds a strong reference to this object
let user = { name: "John" };
```

**Weak reference** – is a reference that does *not* stop the garbage collector from deleting the object or value. Like writing down the balloon's location without holding the string. If only weak references remain, the object can be deleted at any time.

## [WeakRef](#weakref)

Note of caution

One warning before we start. Using the tools in this article correctly takes careful thought. It is best to avoid them when possible.

`WeakRef` – is an object that holds a weak reference to another object. That other object is called the `target`, or `referent`.

The special thing about `WeakRef`: it does not keep its referent alive. The garbage collector may delete the referent freely. Think of it as a note about a guest who is free to leave the party at any moment.

Now let's take the `user` variable as the "referent" and create a weak reference to it in the `admin` variable. To create a weak reference, use the `WeakRef` constructor. Pass in the target object — the object you want a weak reference to.

In our case — this is the `user` variable:

```
//  the user variable holds a strong reference to the object
let user = { name: "John" };

//  the admin variable holds a weak reference to the object
let admin = new WeakRef(user);
```

The diagram below depicts two types of references: a strong reference using the `user` variable and a weak reference using the `admin` variable:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-01.svg)

Then, at some point, we stop using the `user` variable. We might overwrite it, or it might go out of scope. The `WeakRef` instance stays in the `admin` variable:

```
// let's overwrite the value of the user variable
user = null;
```

A weak reference alone cannot keep an object "alive". If only weak references remain, the garbage collector may destroy the object and reuse its memory for something else.

However, until the object is actually destroyed, the weak reference may still return it, even if there are no more strong references to this object. That is, our object becomes a kind of “[Schrödinger’s cat](https://en.wikipedia.org/wiki/Schr%C3%B6dinger%27s_cat)” – we cannot know for sure whether it’s “alive” or “dead”:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-02.svg)

At this point, to get the object from the `WeakRef` instance, we will use its `deref()` method.

Think of `deref()` as peeking at the note: "is the guest still there?". The `deref()` method returns the referent-object that the `WeakRef` points to, if the object is still in memory. If the object has been deleted by the garbage collector, then the `deref()` method will return `undefined`:

```
let ref = admin.deref();

if (ref) {
  // the object is still accessible: we can perform any manipulations with it
} else {
  // the object has been collected by the garbage collector
}
```

> **One-line summary:** `WeakRef` wraps an object in a weak reference, and `deref()` tells you whether the object is still in memory or already collected.

## [WeakRef use cases](#weakref-use-cases)

Where does this help in real work? Mostly with caches, when we do not want to pin big objects in memory.

`WeakRef` is typically used to create caches or [associative arrays](https://en.wikipedia.org/wiki/Associative_array) that store resource-intensive objects. Because the cache holds only weak references, it does not stop these objects from being collected by the garbage collector.

One of the primary examples – a case where we have many binary image objects (for instance, represented as `ArrayBuffer` or `Blob`), and we want to associate a name or path with each image. Existing data structures are not quite suitable for these purposes:

- Using `Map` to create associations between names and images, or vice versa, will keep the image objects in memory. They sit in the `Map` as keys or values, like guests whose hands are held.
- `WeakMap` is ineligible for this goal either: objects used as `WeakMap` keys use weak references. But we need weak references in the *values*, not the keys.

But, in this situation, we need a data structure that would use weak references in its values.

For this purpose, we can use a `Map` collection, whose values are `WeakRef` instances referring to the large objects we need. As a result, we will not keep these large and unnecessary objects in memory longer than they should be.

Otherwise, this is a way to get the image object from the cache if it is still reachable. If it has been garbage collected, we will re-generate or re-download it again.

This way, less memory is used in some situations.

> **One-line summary:** use a `Map` whose values are `WeakRef` objects, so the cache holds images only while they are still alive in memory.

## [Example №1: using WeakRef for caching](#example-1-using-weakref-for-caching)

Below is a code snippet that demonstrates the technique of using `WeakRef`. Let's see it in action before diving into details.

In short, we use a `Map` with string keys and `WeakRef` objects as their values. If the `WeakRef` object has not been collected by the garbage collector, we get the image from the cache. Otherwise, we re-download it again and put it in the cache for further possible reuse:

```
function fetchImg() {
    // abstract function for downloading images...
}

function weakRefCache(fetchImg) { // (1)
    const imgCache = new Map(); // (2)

    return (imgName) => { // (3)
        const cachedImg = imgCache.get(imgName); // (4)

        if (cachedImg?.deref()) { // (5)
            return cachedImg?.deref();
        }

        const newImg = fetchImg(imgName); // (6)
        imgCache.set(imgName, new WeakRef(newImg)); // (7)

        return newImg;
    };
}

const getCachedImg = weakRefCache(fetchImg);
```

Let's walk through it step by step, like reading a recipe:

1. `weakRefCache` – is a higher-order function: a function that takes another function as an argument. Here it takes `fetchImg`. We can neglect a detailed description of the `fetchImg` function, since it can be any logic for downloading images.
2. `imgCache` – is the cache of images. It stores cached results of the `fetchImg` function: string keys (image name) and `WeakRef` objects as their values.
3. Return an anonymous function that takes the image name as an argument. This argument will be used as a key for the cached image.
4. Try to get the cached result from the cache, using the provided key (image name).
5. If the cache contains a value for the specified key, and the `WeakRef` object has not been deleted by the garbage collector, return the cached result.
6. If there is no entry in the cache with the requested key, or `deref()` method returns `undefined` (meaning that the `WeakRef` object has been garbage collected), the `fetchImg` function downloads the image again.
7. Put the downloaded image into the cache as a `WeakRef` object.

Now we have a `Map` collection, where the keys – are image names as strings, and values – are `WeakRef` objects containing the images themselves.

This technique helps to avoid allocating a large amount of memory for resource-intensive objects, that nobody uses anymore. It also saves memory and time in case of reusing cached objects.

Here is a visual representation of what this code looks like:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-03.svg)

But, this implementation has its drawbacks: over time, `Map` will be filled with strings as keys, that point to a `WeakRef`, whose referent-object has already been garbage collected. Like an address book full of phone numbers of people who have moved away:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-04.svg)

One way to handle this problem – is to periodically scavenge the cache and clear out “dead” entries. Another way – is to use finalizers, which we will explore next.

> **One-line summary:** the weak cache saves memory, but dead keys pile up in the `Map` over time — that is what finalizers will fix.

## [Example №2: Using WeakRef to track DOM objects](#example-2-using-weakref-to-track-dom-objects)

Another use case for `WeakRef` – is tracking DOM objects.

Let's imagine a scenario where some third-party code or library interacts with elements on our page as long as they exist in the DOM. For example, it could be an external utility for monitoring and notifying about the system's state (commonly so-called "logger" – a program that sends informational messages called "logs").

Interactive example:

Result

index.js

index.css

index.html

```
const startMessagesBtn = document.querySelector('.start-messages'); // (1)
const closeWindowBtn = document.querySelector('.window__button'); // (2)
const windowElementRef = new WeakRef(document.querySelector(".window__body")); // (3)

startMessagesBtn.addEventListener('click', () => { // (4)
    startMessages(windowElementRef);
    startMessagesBtn.disabled = true;
});

closeWindowBtn.addEventListener('click', () =>  document.querySelector(".window__body").remove()); // (5)

const startMessages = (element) => {
    const timerId = setInterval(() => { // (6)
        if (element.deref()) { // (7)
            const payload = document.createElement("p");
            payload.textContent = `Message: System status OK: ${new Date().toLocaleTimeString()}`;
            element.deref().append(payload);
        } else { // (8)
            alert("The element has been deleted."); // (9)
            clearInterval(timerId);
        }
    }, 1000);
};
```

```
.app {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.start-messages {
    width: fit-content;
}

.window {
    width: 100%;
    border: 2px solid #464154;
    overflow: hidden;
}

.window__header {
    position: sticky;
    padding: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #736e7e;
}

.window__title {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    color: white;
    letter-spacing: 1px;
}

.window__button {
    padding: 4px;
    background: #4f495c;
    outline: none;
    border: 2px solid #464154;
    color: white;
    font-size: 16px;
    cursor: pointer;
}

.window__body {
    height: 250px;
    padding: 16px;
    overflow: scroll;
    background-color: #736e7e33;
}
```

```
<!DOCTYPE HTML>
<html lang="en">

<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="index.css">
  <title>WeakRef DOM Logger</title>
</head>

<body>

<div class="app">
  <button class="start-messages">Start sending messages</button>
  <div class="window">
    <div class="window__header">
      <p class="window__title">Messages:</p>
      <button class="window__button">Close</button>
    </div>
    <div class="window__body">
      No messages.
    </div>
  </div>
</div>

<script type="module" src="index.js"></script>
</body>
</html>
```

When the “Start sending messages” button is clicked, in the so-called “logs display window” (an element with the `.window__body` class), messages (logs) start to appear.

But, as soon as this element is deleted from the DOM, the logger should stop sending messages. To reproduce the removal of this element, just click the “Close” button in the top right corner.

In order not to complicate our work, we do not want to notify the third-party code every time our DOM-element appears or disappears. It is enough to create a weak reference to it using `WeakRef` — like leaving a note that gets thrown away when the guest leaves.

Once the element is removed from the DOM, the logger will notice it and stop sending messages.

Now let’s take a closer look at the source code (*tab `index.js`*):

1. Get the DOM-element of the “Start sending messages” button.
2. Get the DOM-element of the “Close” button.
3. Get the DOM-element of the logs display window using the `new WeakRef()` constructor. This way, the `windowElementRef` variable holds a weak reference to the DOM-element.
4. Add an event listener on the “Start sending messages” button, responsible for starting the logger when clicked.
5. Add an event listener on the “Close” button, responsible for closing the logs display window when clicked.
6. Use `setInterval` to start displaying a new message every second. Like an alarm clock that rings once per second.
7. If the DOM-element of the logs display window is still accessible and kept in memory, create and send a new message.
8. If the `deref()` method returns `undefined`, it means that the DOM-element has been deleted from memory. In this case, the logger stops displaying messages and clears the timer.
9. `alert`, which will be called, after the DOM-element of the logs display window is deleted from memory (i.e. after clicking the “Close” button). **Note, that deletion from memory may not happen immediately, as it depends only on the internal mechanisms of the garbage collector.**

   We cannot control this process directly from the code. However, despite this, we still have the option to force garbage collection from the browser.

   In Google Chrome, for example, to do this, you need to open the developer tools (`Ctrl` + `Shift` + `J` on Windows/Linux or `Option` + `⌘` + `J` on macOS), go to the “Performance” tab, and click on the bin icon button – “Collect garbage”:

   ![](/article/weakref-finalizationregistry/google-chrome-developer-tools.png)

      
   This functionality is supported in most modern browsers. After the actions are taken, the `alert` will trigger immediately.

> **One-line summary:** a `WeakRef` to a DOM element lets the logger detect on its own when the element is gone and stop working.

## [FinalizationRegistry](#finalizationregistry)

Now it is time to talk about finalizers. Think of them as "last words": a small message that runs when an object has finally left memory. Before we move on, let's clarify the terminology:

**Cleanup callback (finalizer)** – is a function that is executed, when an object, registered in the `FinalizationRegistry`, is deleted from memory by the garbage collector.

Its purpose – is to provide the ability to perform additional operations, related to the object, after it has been finally deleted from memory. Like turning off the lights and locking the door after a guest has left.

**Registry** (or `FinalizationRegistry`) – is a special object in JavaScript that manages the registration and unregistration of objects and their cleanup callbacks.

This mechanism allows registering an object to track and associate a cleanup callback with it. Essentially it is a structure that stores information about registered objects and their cleanup callbacks, and then automatically invokes those callbacks when the objects are deleted from memory.

To create an instance of the `FinalizationRegistry`, it needs to call its constructor, which takes a single argument – the cleanup callback (finalizer).

Syntax:

```
function cleanupCallback(heldValue) {
  // cleanup callback code
}

const registry = new FinalizationRegistry(cleanupCallback);
```

Here:

- `cleanupCallback` – a cleanup callback that will be automatically called when a registered object is deleted from memory.
- `heldValue` – the value that is passed as an argument to the cleanup callback. If `heldValue` is an object, the registry keeps a strong reference to it.
- `registry` – an instance of `FinalizationRegistry`.

`FinalizationRegistry` methods:

- `register(target, heldValue [, unregisterToken])` – used to register objects in the registry.

  `target` – the object being registered for tracking. If the `target` is garbage collected, the cleanup callback will be called with `heldValue` as its argument.

  Optional `unregisterToken` – an unregistration token. It can be passed to unregister an object before the garbage collector deletes it. Typically, the `target` object is used as `unregisterToken`, which is the standard practice.
- `unregister(unregisterToken)` – the `unregister` method is used to unregister an object from the registry. It takes one argument – `unregisterToken` (the unregister token that was obtained when registering the object).

Now let's move on to a simple example. Let's use the already-known `user` object and create an instance of `FinalizationRegistry`:

```
let user = { name: "John" };

const registry = new FinalizationRegistry((heldValue) => {
  console.log(`${heldValue} has been collected by the garbage collector.`);
});
```

Then, we will register the object, that requires a cleanup callback by calling the `register` method:

```
registry.register(user, user.name);
```

The registry does not keep a strong reference to the object being registered, as this would defeat its purpose. If the registry kept a strong reference, then the object would never be garbage collected. Like holding the guest's hand while waiting for them to leave — it would never happen.

If the object is deleted by the garbage collector, our cleanup callback may be called at some point in the future, with the `heldValue` passed to it:

```
// When the user object is deleted by the garbage collector, the following message will be printed in the console:
"John has been collected by the garbage collector."
```

There are also situations where, even in implementations that use a cleanup callback, there is a chance that it will not be called. Like an alarm that may simply not ring.

For example:

- When the program fully terminates its operation (for example, when closing a tab in a browser).
- When the `FinalizationRegistry` instance itself is no longer reachable to JavaScript code.
  If the object that creates the `FinalizationRegistry` instance goes out of scope or is deleted, the cleanup callbacks registered in that registry might also not be invoked.

> **One-line summary:** `FinalizationRegistry` runs a cleanup callback when a registered object is collected — but the call is not guaranteed.

## [Caching with FinalizationRegistry](#caching-with-finalizationregistry)

Returning to our *weak* cache example, we can notice the following:

- Even though the values wrapped in the `WeakRef` have been collected by the garbage collector, there is still an issue of “memory leakage” in the form of the remaining keys, whose values have been collected by the garbage collector.

Here is an improved caching example using `FinalizationRegistry`:

```
function fetchImg() {
  // abstract function for downloading images...
}

function weakRefCache(fetchImg) {
  const imgCache = new Map();

  const registry = new FinalizationRegistry((imgName) => { // (1)
    const cachedImg = imgCache.get(imgName);
    if (cachedImg && !cachedImg.deref()) imgCache.delete(imgName);
  });

  return (imgName) => {
    const cachedImg = imgCache.get(imgName);

    if (cachedImg?.deref()) {
      return cachedImg?.deref();
    }

    const newImg = fetchImg(imgName);
    imgCache.set(imgName, new WeakRef(newImg));
    registry.register(newImg, imgName); // (2)

    return newImg;
  };
}

const getCachedImg = weakRefCache(fetchImg);
```

1. To manage the cleanup of “dead” cache entries, when the associated `WeakRef` objects are collected by the garbage collector, we create a `FinalizationRegistry` cleanup registry.

   The important point here is, that in the cleanup callback, it should be checked, if the entry was deleted by the garbage collector and not re-added, in order not to delete a “live” entry.
2. Once the new value (image) is downloaded and put into the cache, we register it in the finalizer registry to track the `WeakRef` object.

This implementation contains only actual or “live” key/value pairs.
In this case, each `WeakRef` object is registered in the `FinalizationRegistry`.
And after the objects are cleaned up by the garbage collector, the cleanup callback will delete all `undefined` values.

Here is a visual representation of the updated code:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-05.svg)

A key aspect of the updated implementation is that finalizers allow parallel processes to be created between the “main” program and cleanup callbacks. In the context of JavaScript, the “main” program – is our JavaScript-code, that runs and executes in our application or web page. Imagine two workers in one kitchen: the cook keeps cooking, while the dishwasher cleans up in the background.

Hence, from the moment an object is marked for deletion by the garbage collector, and to the actual execution of the cleanup callback, there may be a certain time gap. It is important to understand that during this time gap, the main program can make any changes to the object or even bring it back to memory.

That's why, in the cleanup callback, we must check to see if an entry has been added back to the cache by the main program to avoid deleting “live” entries. Similarly, when searching for a key in the cache, there is a chance that the value has been deleted by the garbage collector, but the cleanup callback has not been executed yet.

Such situations require special attention if you are working with `FinalizationRegistry`.

> **One-line summary:** a finalizer auto-deletes dead cache entries, but because it runs late and in parallel, always double-check that the entry is truly dead.

## [Using WeakRef and FinalizationRegistry in practice](#using-weakref-and-finalizationregistry-in-practice)

Time to leave theory behind. Let's walk through a real-life scenario and see both tools working together.

Imagine a user synchronizes their photos on a mobile device with some cloud service (such as [iCloud](https://en.wikipedia.org/wiki/ICloud) or [Google Photos](https://en.wikipedia.org/wiki/Google_Photos)), and wants to view them from other devices. In addition to the basic functionality of viewing photos, such services offer a lot of additional features, for example:

- Photo editing and video effects.
- Creating “memories” and albums.
- Video montage from a series of photos.
- …and much more.

Here, as an example, we will use a fairly primitive implementation of such a service. The main point – is to show a possible scenario of using `WeakRef` and `FinalizationRegistry` together in real life.

Here is what it looks like:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-01.png)

  
On the left side, there is a cloud library of photos (they are displayed as thumbnails).
We can select the images we need and create a collage, by clicking the "Create collage" button on the right side of the page.
Then, the resulting collage can be downloaded as an image.
  

To increase page loading speed, it would be reasonable to download and display photo thumbnails in *compressed* quality. But, to create a collage from selected photos, download and use them in *full-size* quality. Small previews load fast; the final collage needs the sharp originals.

Below, we can see, that the intrinsic size of the thumbnails is 240x240 pixels. The size was chosen on purpose to increase loading speed. Moreover, we do not need full-size photos in preview mode.

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-02.png)

  
Let's assume, that we need to create a collage of 4 photos: we select them, and then click the "Create collage" button. At this stage, the already known to us `weakRefCache` function checks whether the required image is in the cache. If not, it downloads it from the cloud and puts it in the cache for further use. This happens for each selected image:
  

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-03.gif)

Paying attention to the output in the console, you can see, which of the photos were downloaded from the cloud – this is indicated by FETCHED\_IMAGE. Since this is the first attempt to create a collage, this means, that at this stage the “weak cache” was still empty, and all the photos were downloaded from the cloud and put in it.

But, along with the process of downloading images, there is also a process of memory cleanup by the garbage collector. This means, that the object stored in the cache, which we refer to, using a weak reference, is deleted by the garbage collector. And our finalizer executes successfully, thereby deleting the key, by which the image was stored in the cache. CLEANED\_IMAGE notifies us about it:

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-04.jpg)

  
Next, we realize that we do not like the resulting collage, and decide to change one of the images and create a new one. To do this, just deselect the unnecessary image, select another one, and click the "Create collage" button again:
  

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-05.gif)

  
But this time not all images were downloaded from the network, and one of them was taken from the weak cache: the CACHED\_IMAGE message tells us about it. This means that at the time of collage creation, the garbage collector had not yet deleted our image, and we boldly took it from the cache, thereby reducing the number of network requests and speeding up the overall time of the collage creation process:
  

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-06.jpg)

  
Let's "play around" a little more, by replacing one of the images again and creating a new collage:
  

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-07.gif)

  
This time the result is even more impressive. Of the 4 images selected, 3 of them were taken from the weak cache, and only one had to be downloaded from the network. The reduction in network load was about 75%. Impressive, isn't it?
  

![](/article/weakref-finalizationregistry/weakref-finalizationregistry-demo-08.jpg)

Of course, it is important to remember, that such behavior is not guaranteed, and depends on the specific implementation and operation of the garbage collector.

Based on this, a completely logical question immediately arises: why do not we use an ordinary cache, where we can manage its entities ourselves, instead of relying on the garbage collector?
That’s right, in the vast majority of cases there is no need to use `WeakRef` and `FinalizationRegistry`.

Here, we simply demonstrated an alternative implementation of similar functionality, using a non-trivial approach with interesting language features.
Still, we cannot rely on this example, if we need a constant and predictable result.

You can [open this example in the sandbox](https://plnkr.co/edit/tFgkfPkNPQhGOTYu?p=preview).

> **One-line summary:** the photo-collage demo shows `WeakRef` + `FinalizationRegistry` saving real network requests — but results depend on the garbage collector, so don't rely on it for predictable behavior.

## [Summary](#summary)

`WeakRef` – designed to create weak references to objects, allowing them to be deleted from memory by the garbage collector if there are no longer strong references to them.
This is beneficial for addressing excessive memory usage and optimizing the utilization of system resources in applications.

`FinalizationRegistry` – is a tool for registering callbacks, that are executed when objects that are no longer strongly referenced, are destroyed.
This allows releasing resources associated with the object or performing other necessary operations before deleting the object from memory.

> **One-line summary:** `WeakRef` lets objects be collected while still referenced weakly, and `FinalizationRegistry` runs a cleanup callback when they are.