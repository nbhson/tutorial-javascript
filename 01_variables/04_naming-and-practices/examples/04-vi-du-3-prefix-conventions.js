// Boolean — prefix is/has/can
let isVisible = true;
let hasPermission = false;
let canEdit = true;

// DOM elements — suffix Ref hoặc prefix el
const submitBtn = document.getElementById("submit");
const formEl = document.querySelector("form");
const containerRef = useRef(null);  // React

// Private convention (pre-ES2022) — prefix _
let _internalCache = {};
function _helper() { /* private logic */ }

// ES2022+ private fields — # prefix (true private)
class Counter {
  #count = 0;                    // private field
  increment() { this.#count++; }
  get count() { return this.#count; }
}
