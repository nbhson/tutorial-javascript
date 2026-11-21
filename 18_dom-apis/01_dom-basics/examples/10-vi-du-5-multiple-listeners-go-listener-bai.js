function viec1() { console.log("Việc 1"); }
const btn = document.querySelector('button');
btn.addEventListener("click", viec1);
btn.addEventListener("click", () => console.log("Việc 2"));
// Bây giờ click vào btn → in "Việc 1" rồi "Việc 2"
setTimeout(() => btn.removeEventListener("click", viec1), 5000);
// Sau 5 giây → chỉ còn "Việc 2"
