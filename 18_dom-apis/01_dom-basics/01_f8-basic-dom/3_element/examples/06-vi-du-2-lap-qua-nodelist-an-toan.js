const items = document.querySelectorAll(".item");

// Cách 1: for...of (recommend)
for (const el of items) {
  el.style.color = "blue";
}

// Cách 2: Array.from
Array.from(items).forEach((el, i) => {
  el.textContent = `Item ${i + 1}`;
});

// Cách 3: Spread + forEach
[...items].forEach(el => el.classList.add('highlighted'));
