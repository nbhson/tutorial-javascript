const element = document.getElementById("btn");
element.addEventListener("click", handler);
// element không bị GC until removeEventListener
