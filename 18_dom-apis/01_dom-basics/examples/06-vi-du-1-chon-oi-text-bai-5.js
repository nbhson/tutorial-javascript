const heading = document.querySelector('h1');
console.log(heading.innerText);      // text hiển thị (theo CSS)
heading.innerText = '<i>Mới</i>';    // nhập literal text, không render tag
// So sánh: heading.innerHTML = '<i>Mới</i>' → in đậm "Mới"
