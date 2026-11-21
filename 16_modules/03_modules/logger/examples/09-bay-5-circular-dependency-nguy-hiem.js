// Nếu const.js import từ logger.js → circular!
// const.js ← logger.js ← const.js
// Fix: chỉ import one-way: logger.js → const.js, không ngược lại
