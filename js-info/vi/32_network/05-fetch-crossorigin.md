# Fetch: Cross-Origin Requests

> Source: [https://javascript.info/fetch-crossorigin](https://javascript.info/fetch-crossorigin)

<!-- fetched: 2026-09-14 -->

If we send a `fetch` request to another web-site, it will probably fail.

Think of it like calling a phone number in another country. Without the right country code, the call just does not go through. Let's try fetching `http://example.com`:

```
try {
  await fetch('http://example.com');
} catch(err) {
  alert(err); // Failed to fetch
}
```

Fetch fails, as expected.

Here is the core idea: *origin*. An origin is a "full address" of a site: domain + port + protocol. Like a home address needs street, city, and postal code, a site needs all three parts.

Cross-origin requests are requests sent to a different domain (even a subdomain), protocol, or port. These need special headers from the other side. It is like asking permission before entering a neighbor's yard.

This policy is called "CORS": Cross-Origin Resource Sharing.

> **One-line summary:** A fetch to a different origin (domain/protocol/port) fails unless the other site allows it via CORS headers.

## [Why is CORS needed? A brief history](#why-is-cors-needed-a-brief-history)

Why does CORS exist? To protect the internet from evil hackers. This section gives a quick bit of history, so the rules make sense later.

Seriously. Let's make a very brief historical digression.

**For many years a script from one site could not access the content of another site.**

That simple, yet powerful rule was a foundation of the internet security. E.g. an evil script from website `hacker.com` could not access the user's mailbox at website `gmail.com`. It is like a stranger's key never fits your front door. People felt safe.

JavaScript also did not have any special methods to perform network requests at that time. It was a toy language to decorate a web page.

But web developers demanded more power. A variety of tricks were invented to work around the limitation and make requests to other websites.

> **One-line summary:** For years, scripts could never read another site's content, which kept users safe from hackers.

### [Using forms](#using-forms)

One way to communicate with another server was to submit a `<form>` there. A form can send data to any address, like a letter you can mail anywhere. People submitted it into `<iframe>`, just to stay on the current page, like this:

```
<!-- form target -->
<iframe name="iframe"></iframe>

<!-- a form could be dynamically generated and submitted by JavaScript -->
<form target="iframe" method="POST" action="http://another.com/…">
  ...
</form>
```

So, it was possible to make a GET/POST request to another site, even without networking methods, as forms can send data anywhere. But there was a catch. It's forbidden to access the content of an `<iframe>` from another site. So you could send the letter but never read the reply.

To be precise, there were actually tricks for that, they required special scripts at both the iframe and the page. So the communication with the iframe was technically possible. Right now there's no point to go into details, let these dinosaurs rest in peace.

> **One-line summary:** Forms could send data to any site, but you could never read the response back.

### [Using scripts](#using-scripts)

Another trick was to use a `script` tag. A script could have any `src`, with any domain, like `<script src="http://another.com/…">`. It's possible to execute a script from any website. Think of it as a guest anyone can invite in, no questions asked.

If a website, e.g. `another.com` intended to expose data for this kind of access, then a so-called "JSONP (JSON with padding)" protocol was used.

Here's how it worked. It is like ordering food by phone: you leave your number first, then the restaurant calls you back with the order.

Let’s say we, at our site, need to get the data from `http://another.com`, such as the weather:

1. First, in advance, we declare a global function to accept the data, e.g. `gotWeather`.

   ```
   // 1. Declare the function to process the weather data
   function gotWeather({ temperature, humidity }) {
     alert(`temperature: ${temperature}, humidity: ${humidity}`);
   }
   ```
2. Then we make a `<script>` tag with `src="http://another.com/weather.json?callback=gotWeather"`, using the name of our function as the `callback` URL-parameter.

   ```
   let script = document.createElement('script');
   script.src = `http://another.com/weather.json?callback=gotWeather`;
   document.body.append(script);
   ```
3. The remote server `another.com` dynamically generates a script that calls `gotWeather(...)` with the data it wants us to receive.

   ```
   // The expected answer from the server looks like this:
   gotWeather({
     temperature: 25,
     humidity: 78
   });
   ```
4. When the remote script loads and executes, `gotWeather` runs, and, as it’s our function, we have the data.

That works, and doesn't violate security, because both sides agreed to pass the data this way. And, when both sides agree, it's definitely not a hack. There are still services that provide such access, as it works even for very old browsers.

After a while, networking methods appeared in browser JavaScript.

At first, cross-origin requests were forbidden. But as a result of long discussions, cross-origin requests were allowed, but with any new capabilities requiring an explicit allowance by the server, expressed in special headers.

> **One-line summary:** Old-school tricks like forms and script tags could cross origins, but only when both sides agreed to it.

## [Safe requests](#safe-requests)

This section sorts cross-origin requests into two groups. The group your request falls into decides what the browser does next.

There are two types of cross-origin requests:

1. Safe requests.
2. All the others.

Safe Requests are simpler to make, so let's start with them.

A request is safe if it satisfies two conditions. Think of it as a guest with a standard invitation: nothing unusual about it.

1. [Safe method](https://fetch.spec.whatwg.org/#cors-safelisted-method): GET, POST or HEAD
2. [Safe headers](https://fetch.spec.whatwg.org/#cors-safelisted-request-header) – the only allowed custom headers are:
   - `Accept`,
   - `Accept-Language`,
   - `Content-Language`,
   - `Content-Type` with the value `application/x-www-form-urlencoded`, `multipart/form-data` or `text/plain`.

Any other request is considered "unsafe". For instance, a request with `PUT` method or with an `API-Key` HTTP-header does not fit the limitations. It is like showing up with a weird costume: the host will want to check with the owner first.

**The essential difference is that a safe request can be made with a `<form>` or a `<script>`, without any special methods.**

So, even a very old server should be ready to accept a safe request.

Contrary to that, requests with non-standard headers or e.g. method `DELETE` can't be created this way. For a long time JavaScript was unable to do such requests. So an old server may assume that such requests come from a privileged source, "because a webpage is unable to send them".

When we try to make a unsafe request, the browser sends a special "preflight" request that asks the server – does it agree to accept such cross-origin requests, or not? "Preflight" is like a pilot calling the tower before takeoff.

And, unless the server explicitly confirms that with headers, an unsafe request is not sent.

Now we'll go into details.

> **One-line summary:** Safe requests (simple methods and headers) go out right away; anything else needs a "preflight" permission check first.

## [CORS for safe requests](#cors-for-safe-requests)

This section shows how a safe cross-origin request actually passes the check. It comes down to two headers: one sent, one returned.

If a request is cross-origin, the browser always adds the `Origin` header to it. It is like an envelope that always shows the sender's return address.

For instance, if we request `https://anywhere.com/request` from `https://javascript.info/page`, the headers will look like:

```
GET /request
Host: anywhere.com
Origin: https://javascript.info
...
```

As you can see, the `Origin` header contains exactly the origin (domain/protocol/port), without a path.

The server can inspect the `Origin` and, if it agrees to accept such a request, add a special header `Access-Control-Allow-Origin` to the response. That header should contain the allowed origin (in our case `https://javascript.info`), or a star `*`. Think of the star as "open for everyone". Then the response is successful, otherwise it's an error.

The browser plays the role of a trusted mediator here, like a strict doorman:

1. It ensures that the correct `Origin` is sent with a cross-origin request.
2. It checks for permitting `Access-Control-Allow-Origin` in the response, if it exists, then JavaScript is allowed to access the response, otherwise it fails with an error.

![](/article/fetch-crossorigin/xhr-another-domain.svg)

Here's an example of a permissive server response:

```
200 OK
Content-Type:text/html; charset=UTF-8
Access-Control-Allow-Origin: https://javascript.info
```

> **One-line summary:** The browser attaches `Origin` to every cross-origin request, and the response counts only if the server answers with `Access-Control-Allow-Origin`.

## [Response headers](#response-headers)

This section explains which parts of the response JavaScript may actually read. By default, the answer is: only a few.

For cross-origin request, by default JavaScript may only access so-called "safe" response headers. It is like receiving a package where only the label is visible:

- `Cache-Control`
- `Content-Language`
- `Content-Length`
- `Content-Type`
- `Expires`
- `Last-Modified`
- `Pragma`

Accessing any other response header causes an error.

To grant JavaScript access to any other response header, the server must send the `Access-Control-Expose-Headers` header. It contains a comma-separated list of unsafe header names that should be made accessible. The server decides to unwrap the package and show more.

For example:

```
200 OK
Content-Type:text/html; charset=UTF-8
Content-Length: 12345
Content-Encoding: gzip
API-Key: 2c9de507f2c54aa1
Access-Control-Allow-Origin: https://javascript.info
Access-Control-Expose-Headers: Content-Encoding,API-Key
```

With such an `Access-Control-Expose-Headers` header, the script is allowed to read the `Content-Encoding` and `API-Key` headers of the response.

> **One-line summary:** By default only "safe" response headers are readable; the server must list extra ones in `Access-Control-Expose-Headers`.

## [“Unsafe” requests](#unsafe-requests)

This section covers the other group: requests that need permission first. That permission process is called "preflight".

We can use any HTTP-method: not just `GET/POST`, but also `PATCH`, `DELETE` and others.

Some time ago no one could even imagine that a webpage could make such requests. So there may still exist webservices that treat a non-standard method as a signal: "That's not a browser". They can take it into account when checking access rights.

So, to avoid misunderstandings, any "unsafe" request – that couldn't be done in the old times, the browser does not make such requests right away. First, it sends a preliminary, so-called "preflight" request, to ask for permission. It is like calling ahead: "Hey, I'd like to bring in this odd package, is that OK?"

A preflight request uses the method `OPTIONS`, no body and three headers. It carries only questions, no cargo:

- `Access-Control-Request-Method` header has the method of the unsafe request.
- `Access-Control-Request-Headers` header provides a comma-separated list of its unsafe HTTP-headers.
- `Origin` header tells from where the request came. (such as `https://javascript.info`)

If the server agrees to serve the requests, then it should respond with empty body, status 200 and headers. This is its written permission slip:

- `Access-Control-Allow-Origin` must be either `*` or the requesting origin, such as `https://javascript.info`, to allow it.
- `Access-Control-Allow-Methods` must have the allowed method.
- `Access-Control-Allow-Headers` must have a list of allowed headers.
- Additionally, the header `Access-Control-Max-Age` may specify a number of seconds to cache the permissions. So the browser won't have to send a preflight for subsequent requests that satisfy given permissions. Like a day pass: show it once, walk in freely after that.

![](/article/fetch-crossorigin/xhr-preflight.svg)

Let's see how it works step-by-step on the example of a cross-origin `PATCH` request (this method is often used to update data). We'll watch all four steps of the handshake.

```
let response = await fetch('https://site.com/service.json', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'API-Key': 'secret'
  }
});
```

There are three reasons why the request is unsafe (one is enough):

- Method `PATCH`
- `Content-Type` is not one of: `application/x-www-form-urlencoded`, `multipart/form-data`, `text/plain`.
- "Unsafe" `API-Key` header.

### [Step 1 (preflight request)](#step-1-preflight-request)

This step shows the "asking permission" message the browser sends on its own.

Prior to sending such a request, the browser, on its own, sends a preflight request that looks like this:

```
OPTIONS /service.json
Host: site.com
Origin: https://javascript.info
Access-Control-Request-Method: PATCH
Access-Control-Request-Headers: Content-Type,API-Key
```

- Method: `OPTIONS`.
- The path – exactly the same as the main request: `/service.json`.
- Cross-origin special headers:
  - `Origin` – the source origin.
  - `Access-Control-Request-Method` – requested method.
  - `Access-Control-Request-Headers` – a comma-separated list of "unsafe" headers.

> **One-line summary:** Step 1 is the browser's `OPTIONS` message describing exactly what it wants to do later.

### [Step 2 (preflight response)](#step-2-preflight-response)

This step is the server's answer: yes or no, plus the rules.

The server should respond with status 200 and the headers:

- `Access-Control-Allow-Origin: https://javascript.info`
- `Access-Control-Allow-Methods: PATCH`
- `Access-Control-Allow-Headers: Content-Type,API-Key`.

That allows future communication, otherwise an error is triggered.

If the server expects other methods and headers in the future, it makes sense to allow them in advance by adding them to the list.

For example, this response also allows `PUT`, `DELETE` and additional headers:

```
200 OK
Access-Control-Allow-Origin: https://javascript.info
Access-Control-Allow-Methods: PUT,PATCH,DELETE
Access-Control-Allow-Headers: API-Key,Content-Type,If-Modified-Since,Cache-Control
Access-Control-Max-Age: 86400
```

Now the browser can see that `PATCH` is in `Access-Control-Allow-Methods` and `Content-Type,API-Key` are in the list `Access-Control-Allow-Headers`, so it sends out the main request.

If there's the header `Access-Control-Max-Age` with a number of seconds, then the preflight permissions are cached for the given time. The response above will be cached for 86400 seconds (one day). Within this timeframe, subsequent requests will not cause a preflight. Assuming that they fit the cached allowances, they will be sent directly.

> **One-line summary:** Step 2 is the server granting permission, optionally cached with `Access-Control-Max-Age` so later requests skip the preflight.

### [Step 3 (actual request)](#step-3-actual-request)

Permission granted. Now the real cargo ships.

When the preflight is successful, the browser now makes the main request. The process here is the same as for safe requests.

The main request has the `Origin` header (because it's cross-origin):

```
PATCH /service.json
Host: site.com
Content-Type: application/json
API-Key: secret
Origin: https://javascript.info
```

> **One-line summary:** Step 3 is the actual request, sent the same way as a safe one now that permission exists.

### [Step 4 (actual response)](#step-4-actual-response)

The last step checks the reply to the real request.

The server should not forget to add `Access-Control-Allow-Origin` to the main response. A successful preflight does not relieve from that:

```
Access-Control-Allow-Origin: https://javascript.info
```

Then JavaScript is able to read the main server response.

Please note:

Preflight request occurs "behind the scenes", it's invisible to JavaScript. Your code never sees the extra round trip.

JavaScript only gets the response to the main request or an error if there's no server permission.

> **One-line summary:** Step 4 needs its own `Access-Control-Allow-Origin`; the preflight itself stays invisible to your code.

## [Credentials](#credentials)

This section is about cookies and logins on cross-origin requests. Short version: they are not sent unless you ask for them.

A cross-origin request initiated by JavaScript code by default does not bring any credentials (cookies or HTTP authentication). "Credentials" here means your ID badge: cookies and login data.

That's uncommon for HTTP-requests. Usually, a request to `http://site.com` is accompanied by all cookies from that domain. Cross-origin requests made by JavaScript methods on the other hand are an exception.

For example, `fetch('http://another.com')` does not send any cookies, even those (!) that belong to `another.com` domain.

Why?

That's because a request with credentials is much more powerful than without them. If allowed, it grants JavaScript the full power to act on behalf of the user and access sensitive information using their credentials. It is like handing someone your ID card and PIN.

Does the server really trust the script that much? Then it must explicitly allow requests with credentials with an additional header.

To send credentials in `fetch`, we need to add the option `credentials: "include"`, like this:

```
fetch('http://another.com', {
  credentials: "include"
});
```

Now `fetch` sends cookies originating from `another.com` with request to that site.

If the server agrees to accept the request *with credentials*, it should add a header `Access-Control-Allow-Credentials: true` to the response, in addition to `Access-Control-Allow-Origin`.

For example:

```
200 OK
Access-Control-Allow-Origin: https://javascript.info
Access-Control-Allow-Credentials: true
```

Please note: `Access-Control-Allow-Origin` is prohibited from using a star `*` for requests with credentials. Like shown above, it must provide the exact origin there. That's an additional safety measure, to ensure that the server really knows who it trusts to make such requests. No "open for everyone" allowed when personal data is on the line.

> **One-line summary:** Cookies are not sent by default; opt in with `credentials: "include"`, and the server must name the exact origin, no `*`.

## [Summary](#summary)

This section packs everything above into a cheat sheet you can come back to.

From the browser point of view, there are two kinds of cross-origin requests: "safe" and all the others.

“Safe” requests must satisfy the following conditions:

- Method: GET, POST or HEAD.
- Headers – we can set only:
  - `Accept`
  - `Accept-Language`
  - `Content-Language`
  - `Content-Type` to the value `application/x-www-form-urlencoded`, `multipart/form-data` or `text/plain`.

The essential difference is that safe requests were doable since ancient times using `<form>` or `<script>` tags, while unsafe were impossible for browsers for a long time.

So, the practical difference is that safe requests are sent right away, with the `Origin` header, while for the other ones the browser makes a preliminary “preflight” request, asking for permission.

**For safe requests:**

- → The browser sends the `Origin` header with the origin.
- ← For requests without credentials (not sent by default), the server should set:
  - `Access-Control-Allow-Origin` to `*` or same value as `Origin`
- ← For requests with credentials, the server should set:
  - `Access-Control-Allow-Origin` to same value as `Origin`
  - `Access-Control-Allow-Credentials` to `true`

Additionally, to grant JavaScript access to any response headers except `Cache-Control`, `Content-Language`, `Content-Type`, `Expires`, `Last-Modified` or `Pragma`, the server should list the allowed ones in `Access-Control-Expose-Headers` header.

**For unsafe requests, a preliminary “preflight” request is issued before the requested one:**

- → The browser sends an `OPTIONS` request to the same URL, with the headers:
  - `Access-Control-Request-Method` has requested method.
  - `Access-Control-Request-Headers` lists unsafe requested headers.
- ← The server should respond with status 200 and the headers:
  - `Access-Control-Allow-Methods` with a list of allowed methods,
  - `Access-Control-Allow-Headers` with a list of allowed headers,
  - `Access-Control-Max-Age` with a number of seconds to cache the permissions.
- Then the actual request is sent, and the previous "safe" scheme is applied.

> **One-line summary:** Safe requests go straight out with `Origin`; unsafe ones add an `OPTIONS` preflight first, and the server must allow each method, header, and origin explicitly.

---

---

## Tasks

## [Tasks](#tasks)

### [Why do we need Origin?](#why-do-we-need-origin)

importance: 5

As you probably know, there's HTTP-header `Referer`, that usually contains an url of the page which initiated a network request. Think of it as "the page I came from".

For instance, when fetching `http://google.com` from `http://javascript.info/some/url`, the headers look like this:

```
Accept: */*
Accept-Charset: utf-8
Accept-Encoding: gzip,deflate,sdch
Connection: keep-alive
Host: google.com
Origin: http://javascript.info
Referer: http://javascript.info/some/url
```

As you can see, both `Referer` and `Origin` are present.

The questions:

1. Why `Origin` is needed, if `Referer` has even more information?
2. Is it possible that there’s no `Referer` or `Origin`, or is it incorrect?

solution

We need `Origin`, because sometimes `Referer` is absent. For instance, when we `fetch` HTTP-page from HTTPS (access less secure from more secure), then there's no `Referer`. So we cannot rely on it alone.

The [Content Security Policy](http://en.wikipedia.org/wiki/Content_Security_Policy) may forbid sending a `Referer`.

As we'll see, `fetch` has options that prevent sending the `Referer` and even allow to change it (within the same site).

By specification, `Referer` is an optional HTTP-header.

Exactly because `Referer` is unreliable, `Origin` was invented. The browser guarantees correct `Origin` for cross-origin requests.

> **One-line summary:** `Referer` can be missing or blocked, so the browser guarantees the shorter, more reliable `Origin` instead.