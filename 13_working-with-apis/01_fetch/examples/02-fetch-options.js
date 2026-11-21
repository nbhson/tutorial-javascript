fetch(url, {
  method: "GET",           // GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer <token>",
    "Custom-Header": "value"
  },
  body: JSON.stringify({ key: "value" }), // POST/PUT/PATCH only
  credentials: "omit",     // "omit" | "same-origin" | "include"
  mode: "cors",           // "cors" | "same-origin" | "no-cors"
  cache: "default",       // "default" | "no-store" | "reload" | "force-cache" | "only-if-cached"
  redirect: "follow",     // "follow" | "error" | "manual"
  referrer: "client",     // string hoặc ""
  integrity: "",          // subresource integrity hash
  signal: abortController.signal, // hủy request
  keepalive: false,       // cho background send
  window: null            // chỉ browser, thường là null
});
