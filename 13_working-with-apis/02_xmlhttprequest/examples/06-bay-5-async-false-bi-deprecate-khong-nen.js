// ❌ Sai — synchronous XHR chặn main thread
xhr.open("GET", url, false); // false = sync
xhr.send();
// Modern browsers warn/deprecated
