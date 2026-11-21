function viec1() { console.log("Việc 1"); }
btn.addEventListener("click", viec1);
btn.addEventListener("click", () => console.log("Việc 2"));
// Sau 5s gỡ viec1:
setTimeout(() => btn.removeEventListener("click", viec1), 5000);
