const el = document.getElementById('check');
el.getAttribute('checked');  // "" (empty string) — attribute tồn tại trong HTML
el.checked;                  // true — property DOM (state hiện tại)

el.checked = false;          // bỏ tick
el.getAttribute('checked');  // vẫn "" — attribute HTML không đổi!
el.hasAttribute('checked');  // true — attribute vẫn có trong markup
