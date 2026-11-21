const app = {
  handleDelete(e) {
    // this = app (do bind), e.target = button thực sự
    const btn = e.target.closest(".delete");
    if (btn) this.delete(btn.dataset.index);
  },
  init() {
    document.getElementById("list").onclick = this.handleDelete.bind(this);
  }
};
