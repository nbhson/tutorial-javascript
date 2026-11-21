// ✅ Industry standard — kiểm tra cả null lẫn undefined
if (config == null) {
  config = getDefaultConfig();
}

// ❌ Tránh — chỉ kiểm tra undefined, bỏ sót null
if (config === undefined) { ... }
