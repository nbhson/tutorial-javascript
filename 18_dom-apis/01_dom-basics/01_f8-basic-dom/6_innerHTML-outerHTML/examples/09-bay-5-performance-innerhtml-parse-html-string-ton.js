// ❌ Trong loop — chậm vì parse HTML mỗi iteration
for (let i = 0; i < 1000; i++) {
  el.innerHTML += `<li>Item ${i}</li>`; // DOM parse + reflow mỗi lần
}

// ✅ Tốt hơn — DocumentFragment
const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li');
  li.textContent = `Item ${i}`;
  fragment.appendChild(li);
}
el.appendChild(fragment); // 1 reflow
