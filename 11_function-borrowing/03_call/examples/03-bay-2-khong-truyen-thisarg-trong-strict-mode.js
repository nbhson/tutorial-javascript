"use strict";
function fn() { return this; }
fn.call(); // undefined — không tự động thành window
