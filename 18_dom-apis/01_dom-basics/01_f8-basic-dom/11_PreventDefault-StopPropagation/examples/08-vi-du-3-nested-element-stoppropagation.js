const parent = document.querySelector('.parent');
const child = document.querySelector('.child');

parent.addEventListener("click", () => console.log("parent clicked"));
child.addEventListener("click", (e) => {
  e.stopPropagation(); // ⭐ ngăn bubble lên parent
  console.log("child clicked");
});
// click child → chỉ "child clicked"
// click parent area (không phải child) → chỉ "parent clicked"
