const card = document.querySelector(".card");

// Trước element
card.insertAdjacentHTML("beforebegin", '<div class="before">Trước</div>');

// Bên trong, trước child đầu
card.insertAdjacentHTML("afterbegin", '<span class="inner-before">Trong-trước</span>');

// Bên trong, sau child cuối
card.insertAdjacentHTML("beforeend", '<span class="inner-after">Trong-sau</span>');

// Sau element
card.insertAdjacentHTML("afterend", '<div class="after">Sau</div>');
