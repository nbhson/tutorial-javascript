// Text (an toàn, không parse HTML)
el.textContent = 'Hello <b>World</b>'; // hiển thị literal "<b>World</b>"

// HTML (parse và render tag)
el.innerHTML = '<b>Hello</b> World';   // in đậm "Hello"

// Read text
console.log(el.textContent);
console.log(el.innerText);  // theo CSS visibility (chậm hơn textContent)
