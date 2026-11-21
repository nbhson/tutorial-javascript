// index.js import từ logger.js, logger.js import từ const.js
// Nếu const.js lại import từ index.js → circular dependency
// Fix: đảm bảo graph là DAG (Directed Acyclic Graph)
