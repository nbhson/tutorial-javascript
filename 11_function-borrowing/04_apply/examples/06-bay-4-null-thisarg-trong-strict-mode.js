"use strict";
function fn() { return this; }
fn.apply(null); // null (không tự động thành window)
