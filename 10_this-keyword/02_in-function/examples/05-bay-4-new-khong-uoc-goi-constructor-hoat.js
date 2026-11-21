function Book(title) { this.title = title; }
const b = Book("JS"); // ❌ gán vào window
console.log(window.title); // "JS" — bug nguy hiểm!
