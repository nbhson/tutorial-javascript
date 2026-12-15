# JSON (Structured Data) — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này nói về JSON — định dạng dữ liệu mà gần như mọi API trên web đều "nói". Đọc mục này để hiểu JSON là gì, gồm những loại giá trị nào, và hai hàm nào bạn sẽ dùng suốt đời.

**JSON** (JavaScript Object Notation) là định dạng **dữ liệu dạng chuỗi** (text) dựa trên cú pháp object JavaScript. JSON là **"ngôn ngữ chung"** của web: API REST trả về JSON, `localStorage` lưu JSON string, hầu hết client-server communication đều dùng JSON.

Ví von cho dễ hình dung: object JavaScript là đồ đạc trong nhà bạn — dùng được ngay trong nhà; còn JSON là món đồ đã **đóng thùng, dán nhãn** để vận chuyển đi xa — chỉ là text thuần, ai mở (ngôn ngữ nào cũng được) cũng đọc hiểu được.

### 6 loại giá trị JSON hợp lệ

| Loại | Cú pháp | Ví dụ |
|------|---------|-------|
| **Object** | `{ "key": value }` | `{"name": "Sơn", "age": 23}` |
| **Array** | `[value1, value2]` | `[1, 2, 3]` |
| **String** | `"text"` | `"Hello, JavaScript!"` |
| **Number** | `123`, `-45.6` | `42`, `3.14` |
| **Boolean** | `true`, `false` | `true` |
| **Null** | `null` | `null` |

> **Cách đọc bảng này:** đây là "thực đơn" của JSON — mỗi dòng một món hợp lệ. Khi viết tay file JSON hay debug dữ liệu từ API, đối chiếu xem giá trị của bạn có nằm trong menu này không; dòng nào không có nghĩa là JSON sẽ từ chối hoặc "nấu nhầm".

> ❌ **KHÔNG hợp lệ trong JSON:** `undefined`, `function`, `Symbol`, `Date` object (chỉ serialize thành ISO string), `NaN`, `Infinity`.

### Hai hàm cốt lõi

Mục này giới thiệu cặp bài trùng `JSON.stringify` (đóng thùng) và `JSON.parse` (mở thùng) — cả đời làm việc với JSON xoay quanh hai hàm này.

> 📄 **Code ví dụ:** [`examples/01-hai-ham-cot-loi.js`](examples/01-hai-ham-cot-loi.js)

> **Tóm gọn 1 câu:** JSON là text đóng thùng để dữ liệu di chuyển — `stringify` đóng, `parse` mở.

## 📐 Cấu trúc nhóm

Mục này cho biết thư mục của bài gồm những file nào — mở `app.js` kèm `index.html` để chạy thử trên trình duyệt.

```
03_data-structures/04_json/
├── README.md         ← bài này
├── app.js            ← demo JSON.parse/stringify
└── index.html
```

## ✅ Điểm mạnh

Mục này kể ra lý do JSON thống trị web — đọc để hiểu vì sao hầu hết dự án đều chọn nó làm định dạng trao đổi.
- **Chuẩn universal** — mọi ngôn ngữ đều có JSON parser.
- **Human-readable** — dễ debug, dễ viết tay.
- **Native support** — browser và Node.js đều có `JSON` built-in.
- **Compact** — nhỏ hơn XML đáng kể, parse nhanh.
- **Type-safe với schema** — kết hợp JSON Schema validate structure.

## ⚠️ Bẫy thường gặp

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Mất `undefined`, `function`, `Symbol`** | `{a: undefined}` → `"{}"` | Chuyển về string/null trước stringify |
| 2 | **Date → ISO string** | `new Date()` → `"2024-01-01T..."` | Custom replacer khôi phục Date |
| 3 | **Circular reference → TypeError** | `a.self = a; JSON.stringify(a)` | Dùng replacer hoặc library (flatted) |
| 4 | **JSON.parse không validate type** | `JSON.parse("42")` → number 42 | Post-parse validation required |
| 5 | **`JSON.stringify` không gọi getter** | `{ get x() { return 1; } }` → `"{}"` | Copy values explicitly |

> **Cách đọc bảng này:** mỗi dòng là một "cú lừa" quen thuộc — JSON trông vô hại nhưng có những chỗ âm thầm làm mất dữ liệu của bạn (cột **Bẫy**) hoặc đổi shape (cột **Ví dụ**). Cột cuối cùng là bài thuốc chữa sẵn. Trước khi stringify dữ liệu quan trọng, quét nhanh bảng này.

> 📄 **Code ví dụ:** [`examples/02-bay-thuong-gap.js`](examples/02-bay-thuong-gap.js)

> **Tóm gọn 1 câu:** JSON "trả thù" bằng cách âm thầm rơi `undefined`, function, Date — luôn nhớ kiểm tra trước và sau khi stringify.

## 💡 Khi nào dùng

Mục này là "la bàn" — liệt kê các tình huống JSON là lựa chọn tự nhiên, để bạn khỏi lăn tăn có nên dùng định dạng khác không.

- **Gửi/nhận dữ liệu với server API** — HTTP body JSON là standard.
- **Lưu dữ liệu vào `localStorage` / `sessionStorage`** — chỉ lưu được string.
- **Configuration files** — `package.json`, `tsconfig.json` đều là JSON.
- **Clipboard/data transfer** — paste JSON between apps.
- **Logging structured data** — log object dạng string readable.

## 🎯 Ví dụ minh họa

Mục này là "phòng tập" — 5 ví dụ đi từ cơ bản đến các tình huống đời thực (localStorage, circular reference, error handling). Mỗi ví dụ có file code kèm theo để chạy thử.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Basic parse and stringify | Nền tảng: chuyển object ↔ JSON string với `JSON.parse`/`stringify` | [📄 `03-...tify.js`](examples/03-vi-du-1-basic-parse-and-stringify.js) |
| 2 | Replacer và Reviver — transform data | Biến đổi dữ liệu khi stringify/parse bằng replacer & reviver | [📄 `04-...data.js`](examples/04-vi-du-2-replacer-va-reviver-transform-data.js) |
| 3 | localStorage với JSON — pattern hoàn chỉnh | Pattern lưu/đọc object vào `localStorage` qua JSON string | [📄 `05-...hoan.js`](examples/05-vi-du-3-localstorage-voi-json-pattern-hoan.js) |
| 4 | Circular reference — xử lý thế nào | Xử lý object tự tham chiếu khi stringify (replacer/flatted) | [📄 `06-...the.js`](examples/06-vi-du-4-circular-reference-xu-ly-the.js) |
| 5 | Error handling khi parse | Bọc `JSON.parse` trong try/catch để không sập với JSON lỗi | [📄 `07-...arse.js`](examples/07-vi-du-5-error-handling-khi-parse.js) |

## 🔬 So sánh với alternatives

| Định dạng | Ưu điểm | Nhược điểm |
|-----------|---------|------------|
| **JSON** | Universal, human-readable, native JS support | Không hỗ trợ Date, function, undefined |
| **XML** | Schema validation, namespaces | Verbose, heavy, hard to parse manually |
| **YAML** | Human-friendly, comments supported | Slower parse, security concerns with eval |
| **MessagePack** | Compact binary, supports Date/binary | Not human-readable, requires library |
| ** BSON** | MongoDB standard, supports all BSON types | MongoDB-specific, not universal |

> **Cách đọc bảng này:** đây là "bảng so đồ nghề vận chuyển" — đọc cột **Ưu điểm** để biết mỗi định dạng mạnh ở đâu, rồi đối chiếu với nhu cầu của bạn (đọc được bằng mắt? gọn? hỗ trợ Date?). JSON là lựa chọn an toàn mặc định; các dòng còn lại là cho nhu cầu đặc biệt.

## 📊 Performance & Best Practices

Mục này gom các mẹo "thợ lành nghề" — mỗi dòng một thói quen giúp JSON của bạn nhanh, an toàn và không thất thoát dữ liệu.

- **Cache parsed result** — `JSON.parse` expensive; gọi 1 lần lưu vào biến.
- **Prefer `JSON.parse(text)` not `eval(text)`** — eval execute code, JSON.parse chỉ parse data.
- **Use replacer/reviver for type preservation** — custom handling cho Date, BigInt.
- **Always wrap in try/catch** — malformed JSON throws `SyntaxError`.
- **Limit JSON depth** — deep nesting causes memory explosion on parse.
- **Use JSONSchema** for validation of API responses — catch structural errors early.
- **Compress large payloads** — gzip JSON before send over network (transfer encoding).
- **Avoid JSON.stringify for circular objects** — use `flatted` library or custom replacer.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan — khi cần đào sâu, đi theo các link dưới đây.

- Xem thêm: `02_data-types/04_builtin-objects/` — built-in objects overview
- Xem thêm: `03_data-structures/` — data structures group
- Xem thêm: `13_working-with-apis/01_fetch/` — fetch returns JSON from API
- Tài liệu: [MDN — JSON](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON)
