const input = document.querySelector('input[type="checkbox"]');
console.log(input.getAttribute('checked')); // null (HTML source)
console.log(input.checked);                  // false (current state)

input.checked = true;
console.log(input.getAttribute('checked')); // null (attribute không tự đổi!)
console.log(input.checked);                  // true (property mới)

input.setAttribute('checked', '');
console.log(input.getAttribute('checked')); // "" (attribute now set)
console.log(input.checked);                  // true (property sync)
