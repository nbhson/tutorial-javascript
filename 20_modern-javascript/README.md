# Modern JavaScript (ES6+) — Elective

> Nhóm elective — các tính năng ES6+ được spread across nhiều roadmap topics, được gom lại đây để tham khảo tổng hợp.

Hãy hình dung nhóm này như "tủ đồ dùng chung": những tính năng ES6+ không thuộc về một phòng riêng nào trong roadmap, nên được xếp chung một tủ để bạn dễ tìm khi cần.

## Bản đồ kiến thức

Mục này là tấm bản đồ cho biết mỗi tính năng ES6+ "sống" ở group nào của roadmap — đọc để biết khi học group đó bạn sẽ gặp lại tính năng này ở đâu.

Các tính năng ES6+ không nằm riêng trong một ô roadmap, mà phân tán:

| Tính năng | Nằm ở group nào | Link |
|---|---|---|
| Template Literals | `02_data-types` (String) | `01_template-literals/` |
| Destructuring | `03_data-structures` (Arrays/Objects) | `02_destructuring-spread-rest/` |
| Spread/Rest | `09_functions` (Parameters) | `02_destructuring-spread-rest/` |
| Optional Chaining | `04_equality-comparisons` | `03_optional-chaining-nullish/` |
| Nullish Coalescing | `04_equality-comparisons` | `03_optional-chaining-nullish/` |
| Default Params | `09_functions/01_parameters` | `04_enhanced-literals-default-params/` |
| Enhanced Object Literals | `02_data-types` (Objects) | `04_enhanced-literals-default-params/` |
| Logical Operators | `08_expressions-and-operators` | `05_misc/` |

> **Cách đọc bảng này:** mỗi dòng là một tính năng; cột giữa cho biết nó được dạy trong group nào của roadmap, cột Link trỏ tới thư mục bài học trong nhóm này — dùng bảng như mục lục tra nhanh, không cần học thuộc.

> **Tóm gọn 1 câu:** ES6+ rải khắp roadmap — bảng này là bản đồ ghép chúng về một chỗ để tra nhanh.

## Cấu trúc nhóm

Mục này cho thấy "sơ đồ phòng" của thư mục — 5 thư mục con, mỗi thư mục một chủ đề, để bạn hình dung trước khi đi sâu.

```
20_modern-javascript/
+-- 01_template-literals/          # ``, ${}, tagged templates
|   +-- 01_template-string/
|   +-- 02_tagged-templates/
+-- 02_destructuring-spread-rest/  # {[a,b] = arr}, {...obj}
|   +-- 01_destructuring-rest/
|   +-- 02_spread/
+-- 03_optional-chaining-nullish/  # obj?.prop, a ?? b
|   +-- 01_optional-chaining/
|   +-- 02_nullish-coalescing/
+-- 04_enhanced-literals-default-params/
|   +-- 01_enhanced-object-literals/
|   +-- 02_default-params/
+-- 05_misc/                       # && || short-circuit
    +-- 01_logical-or/
```

## Lộ trình học đề xuất

Mục này gợi ý thứ tự học — từ nền tảng đến pattern, đọc để biết nên vào từ cửa nào.

1. **Nền tảng:** `01_template-literals` → `02_destructuring-spread-rest`
2. **Safety:** `03_optional-chaining-nullish`
3. **Syntax sugar:** `04_enhanced-literals-default-params`
4. **Pattern:** `05_misc` (logical operators)

Mỗi bài học có `README.md` chi tiết + `app.js` / `index.html` runnable.

> **Tóm gọn 1 câu:** Học theo thứ tự 1→4: nắm cú pháp nền trước, rồi tới cú pháp "an toàn", đường tắt, cuối cùng là pattern.

## Thời gian hoàn thành

Mục này ước lượng thời gian từng phần — đọc để xếp lịch học vừa sức, không cần khớp chính xác từng phút.

| Mục | Thời gian dự kiến |
|---|---|
| 01_template-literals | 30 phút |
| 02_destructuring-spread-rest | 45 phút |
| 03_optional-chaining-nullish | 20 phút |
| 04_enhanced-literals-default-params | 30 phút |
| 05_misc | 15 phút |
| **Tổng** | **~2 giờ** |

> **Cách đọc bảng này:** mỗi dòng là một thư mục con kèm thời gian gợi ý; dòng **Tổng** là tổng cả nhóm — dùng làm mốc để tự đánh giá tiến độ.

> **Tóm gọn 1 câu:** Trọn nhóm này chỉ cần ~2 giờ — đủ ngắn để học gọn trong một buổi.

## Liên kết chéo

- Template literals → `02_data-types/01_primitive-types/01_string`
- Destructuring → `03_data-structures/01_arrays`
- Optional chaining → `04_equality-comparisons/01_loose-strict`
- Default params → `09_functions/01_parameters-and-arrow/06_function-parameters`

## 🆕 ES2023–ES2025 Features — Bảng tổng hợp

Mục này là "bản tin thời sự" của JavaScript: các tính năng mới nhất sau ES6 — đọc để biết công cụ nào vừa tới tay, hỗ trợ browser nào và dùng làm gì.

Bảng bổ sung các tính năng mới nhất (chi tiết đầy đủ: `22_es2025-features/README.md`):

| Tính năng | Phiên bản | Browser support | Mô tả |
|---|---|---|---|
| `toSorted` / `toReversed` / `toSpliced` / `with` | ES2023 | Chrome 110+, Firefox 115+, Safari 16.4+ | Copy-on-write array methods (immutable) |
| `Object.groupBy` / `Map.groupBy` | ES2024 | Chrome 117+, Firefox 119+, Safari 17.4+ | Nhóm mảng theo key |
| `Promise.withResolvers()` | ES2024 | Chrome 119+, Firefox 121+, Safari 17.4+ | Tạo promise + resolve/reject tách riêng |
| `ArrayBuffer.prototype.transfer()` | ES2024 | Chrome 114+, Firefox 127+, Safari 17+ | Transfer ownership buffer, zero-copy |
| **Iterator Helpers** | ES2025 | Chrome 122+, Firefox 131+, Safari 18.4+ | `map/filter/take/drop...` lazy trên `Iterator.prototype` |
| **Set Methods** (`union`, `intersection`...) | ES2025 | Chrome 122+, Firefox 127+, Safari 17+ | Phép toán tập hợp chuẩn toán học |
| **`Promise.try()`** | ES2025 | Chrome 122+, Firefox 128+, Safari 17.5+ | Function → promise, bắt cả lỗi sync |
| **`RegExp.escape()`** | ES2025 | Chrome 123+, Firefox 127+, Safari 17.4+ | Escape chuỗi an toàn cho regex |
| **Import Attributes** (`with { type: "json" }`) | ES2025 | Chrome 123+, Firefox 123+, Safari 17.2+ | Import JSON module với type rõ ràng |
| **JSON Modules** | ES2025 | Chrome 123+, Firefox 123+, Safari 17.2+ | Import file .json như ES module |
| `Float16Array` | ES2025 | Chrome 135+, Firefox 129+, Safari 18.2+ | TypedArray 16-bit float (AI/ML, GPU) |
| JSON.parse source text access | ES2026 | Chrome 114+, Firefox 128+, Safari 17.4+ | Giữ text gốc của số — BigInt-safe parsing (đã ship sớm dù thuộc ES2026) |
| Temporal API | ES2027 | — (Stage 3 → dự kiến Stage 4/2026) | Thay thế Date — dự kiến thuộc ES2027, chưa vào ES2026 |

> **Cách đọc bảng này:** mỗi dòng là một tính năng mới; cột Phiên bản cho biết thuộc chuẩn nào, cột Browser support là "hộ chiếu" — tính năng chỉ dùng được khi browser của người dùng nằm trong danh sách; cột Mô tả trả lời câu hỏi "nó để làm gì". Đọc từ trên xuống theo thứ tự thời gian.

### Lộ trình học thêm

Sau khi hoàn thành các mục ES6 ở trên, tiếp tục với:

1. **ES2023–2024:** `toSorted/toReversed/toSpliced/with`, `Object/Map.groupBy`, `Promise.withResolvers`
2. **ES2025:** Iterator Helpers → Set Methods → `Promise.try` / `RegExp.escape` → Import Attributes
3. **ES2026:** Xem `23_es2026-features/README.md`
4. **Chi tiết đầy đủ:** `22_es2025-features/README.md` (~580 dòng, kèm ví dụ + browser support + bẫy)

> **Tóm gọn 1 câu:** ES6 là nền, ES2023+ là "phần lãi" — nắm bảng tổng hợp này để biết công cụ nào đã sẵn sàng trong browser.
