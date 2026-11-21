// ❌ BAD — innerHTML trong loop
const ul = document.querySelector('ul');
for (let i = 0; i < 1000; i++) {
  ul.innerHTML += `<li>Item ${i}</li>`; // 1000 lần parse + reflow
}

// ✅ GOOD — DocumentFragment
const ul = document.querySelector('ul');
const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li');
  li.textContent = `Item ${i}`;
  fragment.appendChild(li);
}
ul.appendChild(fragment); // 1 lần reflow
