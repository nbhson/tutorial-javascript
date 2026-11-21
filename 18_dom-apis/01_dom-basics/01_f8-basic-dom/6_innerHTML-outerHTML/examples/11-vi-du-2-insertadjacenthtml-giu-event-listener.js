const card = document.querySelector(".card");

// Thêm vào cuối children (giữ event listener cũ)
card.insertAdjacentHTML("beforeend", '<span class="badge">New</span>');

// Thêm trước element (không làm hỏng child)
card.insertAdjacentHTML("beforebegin", '<div class="before">Trước</div>');

// Sau element
card.insertAdjacentHTML("afterend", '<div class="after">Sau</div>');
