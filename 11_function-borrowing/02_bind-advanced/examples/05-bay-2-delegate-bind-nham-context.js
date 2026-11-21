root.onclick = this.handleDelete; // ❌ this = root element (event binding), không phải app
root.onclick = this.handleDelete.bind(this); // ✅
