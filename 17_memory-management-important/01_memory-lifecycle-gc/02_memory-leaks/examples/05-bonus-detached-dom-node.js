const div = document.createElement('div');
document.body.appendChild(div);
div.remove(); // gỡ khỏi DOM
// div variable still holds reference → detached DOM leak
div = null; // ✅ fix
