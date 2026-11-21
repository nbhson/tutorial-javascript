const el = document.querySelector(".container");

// textContent — an toàn, nhanh
el.textContent = '<b>Safe</b>'; // hiển thị literal "<b>Safe</b>"

// innerHTML — parse HTML, cần escape user input
el.innerHTML = '<b>Bold</b>';   // in đậm "Bold"

// insertAdjacentHTML — giữ event listeners cũ (khác innerHTML replace)
el.insertAdjacentHTML("beforeend", '<span class="badge">New</span>');
