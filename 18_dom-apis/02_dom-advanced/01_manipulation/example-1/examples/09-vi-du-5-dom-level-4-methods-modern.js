const el = document.querySelector(".container");

// prepend — thêm vào đầu
el.prepend("<span>First</span>", document.createTextNode(" Text"));

// append — thêm vào cuối
el.append("<span>Last</span>");

// before/after — sibling insertion
el.before("<div>Before</div>");
el.after("<div>After</div>");

// replaceWith — thay thế
el.replaceWith("<span>Replaced</span>");
