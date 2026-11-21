el.innerHTML = "<b> Bold </b>";           // parse HTML
el.outerHTML = "<span> replaced </span>"; // thay thế chính element
el.insertAdjacentHTML("beforeend", "<li>new</li>"); // giữ event listeners cũ
