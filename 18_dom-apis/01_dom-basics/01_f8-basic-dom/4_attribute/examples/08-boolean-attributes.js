const btn = document.querySelector("button");

// ❌ Không nên — attribute value luôn là string
btn.setAttribute("disabled", "disabled");
btn.getAttribute("disabled"); // "disabled" (string)

// ✅ Nên — dùng property
btn.disabled = true;
btn.disabled = false;

// Kiểm tra
if (btn.hasAttribute("disabled")) { /* attribute có trong HTML */ }
if (btn.disabled) { /* button thực sự disabled */ }
