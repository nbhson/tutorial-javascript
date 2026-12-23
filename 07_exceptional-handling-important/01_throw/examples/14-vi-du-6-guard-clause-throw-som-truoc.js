function processOrder(order) {
  // Guard clauses — throw ngay khi phát hiện vấn đề
  if (!order) throw new Error("Order is required");
  if (!Array.isArray(order.items)) throw new TypeError("items must be an array");
  if (order.items.length === 0) throw new Error("Order must have at least one item");
  if (order.total < 0) throw new RangeError("Total cannot be negative");

  // Chỉ chạy khi tất cả guard pass
  return { ...order, processedAt: new Date() };
}
