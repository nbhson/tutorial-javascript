// 1. Tìm phần tử chung giữa 2 danh sách (khách hàng mua cả 2 sản phẩm)
const buyersA = new Set(orderA.map((o) => o.userId));
const both = [...buyersA].filter((id) => buyerBSet.has(id));

// 2. Theo dõi các tab/category user đã xem (tránh đẩy lại gợi ý)
const viewedIds = new Set();
productList.forEach((p) => {
  if (!viewedIds.has(p.id)) {
    showNew(p);
    viewedIds.add(p.id);
  }
});

// 3. Kiểm tra quyền nhanh — O(1) thay vì includes O(n)
const adminPermissions = new Set(["read", "write", "delete", "manage"]);
function can(user, action) {
  return adminPermissions.has(action);
}

// 4. So sánh 2 mảng có cùng phần tử (không quan tâm thứ tự/lặp)
function sameContents(x, y) {
  return x.length === y.length && new Set(x).size === new Set(y).size
    && [...new Set(x)].every((v) => y.includes(v));
}
