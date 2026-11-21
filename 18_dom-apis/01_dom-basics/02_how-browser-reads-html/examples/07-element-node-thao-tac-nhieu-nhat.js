const el = document.querySelector("#para");

el.tagName;                  // "P" — tên thẻ
el.id, el.className;         // thuộc tính cơ bản
el.textContent;              // text bên trong (gồm cả text node con)
el.innerHTML;                // HTML bên trong
el.children;                 // các element con
el.classList.add("active");  // quản lý class
el.setAttribute("lang", "vi");
el.appendChild(node);        // thêm node con
el.remove();                 // tự remove khỏi DOM
