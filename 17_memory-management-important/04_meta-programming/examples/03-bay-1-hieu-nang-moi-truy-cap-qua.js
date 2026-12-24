const proxy = new Proxy(obj, handler);
// Mỗi proxy.prop = get trap call → Reflect.get → return
// Hot loop qua proxy chậm hơn 5-10x so với direct access
// ⚠️ Đừng bọc proxy vào "hot path" vô tội vạ
