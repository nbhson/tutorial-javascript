"use strict";
function fn() { return this; }
fn.call(null);  // null (không tự động chuyển thành window)
