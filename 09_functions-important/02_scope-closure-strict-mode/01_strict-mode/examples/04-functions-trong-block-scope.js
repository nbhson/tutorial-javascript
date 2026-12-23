"use strict";
if (true) {
  function blockFn() { return 42; }
}
// blockFn() có thể throw TypeError trong strict mode
// vì function declaration trong block có behavior không xác định
