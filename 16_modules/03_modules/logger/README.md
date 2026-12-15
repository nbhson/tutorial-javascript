# Logger — Ví dụ Module ESM — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này mổ xẻ một module logger thật sự — đọc để xem cách tách một chức năng thành nhiều file ESM và hiểu barrel file hoạt động ra sao.

Hãy hình dung thư mục này như một **quầy lễ tân khách sạn nhỏ**: `const.js` là bảng quy ước (khuân loại nào), `function.js` là kho dụng cụ, `logger.js` là nhân viên chính trực nhật, còn `index.js` là **đúng một chiếc chuông đặt ở quầy** — khách (bên ngoài) chỉ cần rung chuông đó, không cần nhớ phòng nào ở tầng mấy.

Thư mục này là một **module logger** viết hoàn toàn bằng ESM, minh họa cách tách một chức năng (log) thành nhiều tệp nhỏ với `import` / `export`. Đây chính là "thư viện con" được `03_modules/app.js` sử dụng để demo các kiểu import khác nhau.

Cấu trúc 4 file và vai trò từng file:

| File | Vai trò | Export |
|---|---|---|
| `const.js` | **Hằng số** loại log | `TYPE_LOG`, `TYPE_WARN`, `TYPE_ERROR` |
| `function.js` | **Hàm tiện ích** | `func_1`, `func_2`, `func_3` |
| `logger.js` | **Core logic** — hàm log chính | `default` (loggerFunction) |
| `index.js` | **Barrel file** — cổng xuất duy nhất | Re-export `default` và alias `newLogger` |

> **Cách đọc bảng này:** đọc theo hàng từng file để thấy nguyên tắc "một file một vai" — bảng 4 dòng này chính là bản thiết kế rút gọn của cả module.

Cách hoạt động: `logger.js` import `TYPE_LOG` từ `const.js` để làm giá trị mặc định cho tham số `type`. `index.js` (barrel file) nhận default-export từ `logger.js` rồi "mở lại" cho bên ngoài qua cả default export lẫn named export có alias. Vì ESM mang tính **tĩnh**, bạn chỉ cần nhìn các dòng `import`/`export` là hiểu toàn bộ đồ thị phụ thuộc.

**Barrel file** (`index.js`) là pattern phổ biến trong các project lớn: thay vì consumer phải nhớ đúng đường dẫn `./logger/logger.js`, họ chỉ cần import từ `./logger/index.js` — một điểm vào duy nhất. Giống như khách sạn chỉ cần nhớ số tổng đài, không cần thuộc số máy phòng.

> **Tóm gọn 1 câu:** Logger module là bản mẫu "constants → utils → core → barrel": tách vai rõ ràng, một cổng xuất duy nhất — y hệt cách thư viện lớn tổ chức code.

## 📐 Cấu trúc / Cú pháp

Mục này đi qua từng file một kèm code — đọc theo thứ tự const → function → logger → index là thấy nguyên dòng dữ liệu chảy.

### File: `const.js`
> 📄 **Code ví dụ:** [`examples/01-file-const-js.js`](examples/01-file-const-js.js)
Export 3 hằng số string — dùng làm loại log cho `console[type]()`.

### File: `function.js`
> 📄 **Code ví dụ:** [`examples/02-file-function-js.js`](examples/02-file-function-js.js)
3 hàm tiện ích cùng pattern — example cho việc nhóm nhiều named export trong 1 file.

### File: `logger.js`
> 📄 **Code ví dụ:** [`examples/03-file-logger-js.js`](examples/03-file-logger-js.js)
Hàm chính: nhận message và type (mặc định `TYPE_LOG`), gọi `console[type](log)`.

### File: `index.js` (Barrel)
> 📄 **Code ví dụ:** [`examples/04-file-index-js-barrel.js`](examples/04-file-index-js-barrel.js)
Hai dòng re-export: một default, một có alias `newLogger`. Consumer có thể chọn cách import nào phù hợp.

### Đồ thị phụ thuộc
```
app.js
  ├── logger/index.js (barrel)
  │       └── logger.js (default)
  │             └── const.js (TYPE_LOG)
  ├── logger/function.js (func_1)
  └── logger/const.js (TYPE_ERROR namespace)
```

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích của cấu trúc module này — đọc để thấy mỗi nguyên tắc tổ chức đều đổi lấy một lợi ích thật.

1. **Tách biệt rõ ràng** — hằng số, hàm tiện ích, core logic và cổng xuất nằm riêng — dễ bảo trì, dễ test từng phần. Giống nhà bếp chia khu: khu sơ chế, khu nấu, khu phục vụ — mỗi khu lo việc mình.
2. **Barrel file** giúp bên ngoài chỉ import một đường dẫn duy nhất thay vì nhớ từng file con.
3. **Default + named export song song** minh họa đầy đủ cú pháp ESM — học được cả hai pattern.
4. **Nhiều mức log** (`log` / `warn` / `error`) chỉ bằng một tham số mặc định — code linh hoạt, mở rộng dễ.
5. **Có thể tái sử dụng** như mẫu chuẩn cho mọi module tự viết — constants → logic → barrel.
6. **Dependency graph rõ ràng** — mỗi file import những gì từ file nào, nhìn là hiểu.
7. **Testable** — mỗi file có thể test độc lập (mock const.js khi test logger.js).
8. **Scalable** — thêm hàm mới vào `function.js` không ảnh hưởng logger core.
9. **Pattern production-ready** — đây chính là cách các thư viện lớn (React, Lodash) tổ chức code.
10. **Giáo dục toàn diện** — bao phủ cả named export, default export, re-export, barrel pattern.

> **Tóm gọn 1 câu:** Mỗi file một vai, một cổng vào duy nhất — cấu trúc nhỏ mà dạy đủ cả named/default export, re-export và barrel pattern.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" quanh barrel file — bẫy 1 và bẫy 6 đều xoay quanh default export và circular dependency của barrel.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Barrel file re-export default nên import phải dùng default syntax** | Barrel re-export default — import sai syntax nhận được `undefined` | Import default `import newLogger from './logger/index.js'`, hoặc dùng named alias mà barrel re-export |
| 2 | **File ESM thuần — không dùng được bằng `require`** | `require` module ESM thuần ném `TypeError: require is not defined` | Chuyển project sang ESM, hoặc dùng `createRequire` |
| 3 | **Namespace import cần đúng key** | Namespace access sai key trả `undefined` — tên phải khớp chính xác | Đối chiếu tên export trong file nguồn; lỗi chính tả không báo lỗi mà trả `undefined` |
| 4 | **`console[type]` với type không hợp lệ → runtime error** | `newLogger("test", "nonexistent")` ném `TypeError: console.nonexistent is not a function` | Validate type theo whitelist trước khi gọi; fallback về `log` |
| 5 | **Circular dependency nguy hiểm** | const.js ← logger.js ← const.js — binding `undefined` theo load order | Chỉ import một chiều: logger.js → const.js, không ngược lại |
| 6 | **Barrel file có thể gây circular** | File con quay ra import index.js — tạo vòng qua barrel | Giữ dependency graph là DAG; barrel chỉ re-export, không import ngược |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/05-bay-1-barrel-file-re-export-default-nen.js) · [Bẫy 2](examples/06-bay-2-file-esm-thuan-khong-dung-uoc.js) · [Bẫy 3](examples/07-bay-3-namespace-import-can-ung-key.js) · [Bẫy 4](examples/08-bay-4-console-type-voi-type-khong-hop.js) · [Bẫy 5](examples/09-bay-5-circular-dependency-nguy-hiem.js) · [Bẫy 6](examples/10-bay-6-barrel-file-co-the-gay-circular.js)

> **Tóm gọn 1 câu:** Barrel tiện nhưng có "điểm mù": sai cú pháp import default và vòng phụ trợ circular là hai cú lừa kinh điển.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này chỉ chỗ nào mẫu logger này đáng "copy khuôn" — từ học tập đến dựng thư viện thật.

1. **Làm khuôn mẫu tổ chức module nhỏ** trong ứng dụng — constants → logic → barrel.
2. **Xây dựng thư viện log / debug** tái sử dụng trong nhiều file của project.
3. **Tách hằng số cấu hình** (mức log, config flags) khỏi logic chính — dễ thay đổi không động chạm code.
4. **Làm quen với barrel file / re-export** trước khi gặp mô hình này ở thư viện lớn (React, Vue plugins).
5. **Prototype nhanh** một utility module có cấu trúc production-ready.
6. **Demonstration trong interview** — thể hiện hiểu biết về module system, tree-shaking, barrel pattern.
7. **Base cho design system** — component library thường có pattern tương tự (index.js barrel).
8. **Micro-frontend shared utilities** — logger module dùng chung nhiều submodule.

> **Tóm gọn 1 câu:** Khi bạn muốn module tự viết "trông như thư viện lớn" — constants, utils, core, barrel — logger này là khuôn mẫu có thể copy ngay.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ full import chain đến unit test pattern cho module.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Full import chain (file `app.js`) | Combined named, namespace và default import | [📄 `11-...app.js`](examples/11-vi-du-1-full-import-chain-file-app.js) |
| 2 | Barrel file re-export hai cách viết | Re-export default và alias — 2 kiểu import từ barrel | [📄 `12-...hai.js`](examples/12-vi-du-2-barrel-file-re-export-hai.js) |
| 3 | Thêm hàm mới vào module | Thêm `func_4` vào function.js rồi import dùng | [📄 `13-...module.js`](examples/13-vi-du-3-them-ham-moi-vao-module.js) |
| 4 | Validate type trước khi log | Whitelist type hợp lệ, fallback về `log` | [📄 `14-...log.js`](examples/14-vi-du-4-validate-type-truoc-khi-log.js) |
| 5 | Module với nhiều default export (pattern advanced) | Default + named config — barrel re-export cả hai | [📄 `15-...export.js`](examples/15-vi-du-5-module-voi-nhieu-default-export.js) |
| 6 | Dynamic type selection | Map mức severity sang loại log runtime | [📄 `16-...selection.js`](examples/16-vi-du-6-dynamic-type-selection.js) |
| 7 | Unit test pattern cho module | Mock `console.error` để test logger độc lập | [📄 `17-...module.js`](examples/17-vi-du-7-unit-test-pattern-cho-module.js) |

## 🔬 So sánh với alternatives

| Pattern | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Barrel file (index.js)** | Một điểm import, API rõ | Có thể gây circular | Project lớn, nhiều submodule |
| **Direct import** | Không có abstraction overhead | Path dài, dễ nhầm | Project nhỏ, module ít |
| **Single file module** | Đơn giản, không cần barrel | File dài, khó navigate | Utility function ít |
| **Namespace import** | Group related exports | Không tree-shake tốt | Export nhiều items từ 1 file |

> **Cách đọc bảng này:** bảng so 4 cách tổ chức — Barrel thắng ở "một điểm vào", Direct import thắng ở tree-shaking; nếu project nhỏ thì đừng chấp nhận rủi ro circular cho một barrel không cần thiết.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" vận hành barrel: overhead, tree-shaking, và quy tắc đặt tên file.

- **Barrel file overhead**: negligible (~1ms parse), nhưng có thể gây circular nếu không cẩn thận.
- **Tree-shaking**: direct named import tốt hơn namespace import — `import { func_1 }` vs `import * as ns`.
- **Keep barrel flat**: `index.js` chỉ re-export, không nên có logic phức tạp.
- **Validate exports**: dùng TypeScript `export type` để enforce API contract.
- **Naming convention**: `index.js` = barrel, `logger.js` = core, `const.js` = constants — pattern nhất quán.
- **Avoid deep barrel chains**: `index.js` → `sub/index.js` → `module.js` — tăng complexity vô nghĩa.

> **Tóm gọn 1 câu:** Barrel chỉ nên là "cổng không người gác" — flat, không logic, và ưu tiên named import để tree-shaking trọn vẹn.

## 🔗 Liên kết chéo

- Xem thêm: `16_modules/03_modules/` — Tổng quan ESM module system.
- Xem thêm: `16_modules/03_modules/01_commonjs-vs-esm/` — So sánh CJS vs ESM.
- Xem thêm: `15_iterators-and-generators/` — generator có thể export từ module.
- Xem thêm: `17_memory-management/` — module singleton behavior và memory implications.
