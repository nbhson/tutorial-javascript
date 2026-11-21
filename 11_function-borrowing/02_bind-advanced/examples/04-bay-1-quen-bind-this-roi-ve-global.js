const $ = document.querySelector; // ❌ quên bind
$(".app"); // this = globalThis → TypeError: Cannot read properties of undefined
