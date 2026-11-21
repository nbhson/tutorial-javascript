document.documentElement; // <html> — element gốc
document.body;             // <body>
document.head;             // <head>
document.doctype;          // <!DOCTYPE html> — nodeType 10

// Ba cách "nhập môn" phổ biến:
document.getElementById("para");
document.querySelector(".item");
document.querySelectorAll("li"); // NodeList (tĩnh) — khác getElementsByTagName trả HTMLCollection (live)
