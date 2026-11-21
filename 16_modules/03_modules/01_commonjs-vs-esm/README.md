# CommonJS vs ESM — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này so sánh hai "trường phái" module đang song song tồn tại — đọc để biết khác biệt cốt lõi sync vs static và không lúng túng khi gặp cả hai trong một project.

Hãy hình dung CommonJS là **đi chợ từng món ngay khi nấu**: cần gì bèn chạy ra chợ lấy liền (require chạy tới đâu, nạp tới đó), linh hoạt nhưng không hoạch định trước được. ESM thì như **lên thực đơn trước cả tuần**: mọi thứ cần mua được khai báo sẵn ngay từ đầu (parse), nên người đi chợ (engine/bundler) nhìn bảng là biết rõ lộ trình, còn chặt bớt món thừa (tree-shaking).

JavaScript có **hai hệ module chính** đang tồn tại song song: **CommonJS (CJS)** và **ES Modules (ESM)**. Hiểu rõ sự khác biệt giữa chúng là yếu tố sống còn khi làm việc với cả Node.js và browser.

**CommonJS** — hệ module nguyên thủy của Node.js (trước khi ESM ra đời), dùng cú pháp `require()` và `module.exports`. Đặc điểm then chốt:
- **Đồng bộ (sync)**: khi `require()` chạy tới đâu, module đó được đánh giá ngay lúc đó. Thứ tự quan trọng.
- **Động (dynamic)**: `require()` có thể gọi trong hàm, điều kiện, vòng lặp — path là string runtime.
- **Không tree-shake**: bundler không biết export nào không dùng vì cấu trúc động.
- **File extension**: `.js` (mặc định) hoặc `.cjs` (bắt buộc chỉ định CJS trong ESM project).

**ESM (ES Modules)** — chuẩn chính thức ECMAScript 6 (2015), dùng `import`/`export`. Đặc điểm then chốt:
- **Tĩnh (static)**: tất cả `import`/`export` được phân tích lúc parse, trước khi code chạy. Engine biết trước toàn bộ dependency graph.
- **Bất đồng bộ (async)**: module được tải song song, không chặn main thread.
- **Top-level only**: `import`/`export` phải ở cấp cao nhất của file — không đặt trong hàm/điều kiện.
- **Tree-shakeable**: bundler có loại bỏ export không dùng vì cấu trúc tĩnh.
- **File extension**: `.js` (khi `package.json` có `"type": "module"`) hoặc `.mjs` (luôn ESM).

Điểm mấu chốt để nhớ: **sync vs async**, **dynamic (require có thể gọi trong hàm/theo điều kiện) vs static (import ở top-level)**.

> **Tóm gọn 1 câu:** CJS là "đi chợ từng món", ESM là "lên thực đơn trước" — một bên linh hoạt, một bên cho phép tooling tối ưu sâu.

Trong repo này, `app.js` của thư mục `01_commonjs-vs-esm/` chạy demo ESM, import từ `./logger/index.js` (thư mục cùng cấp). Phần CommonJS chỉ là minh họa comment — cả hai hệ đều tồn tại trong cùng project nhưng không trộn trực tiếp.

## 📐 Cấu trúc / Cú pháp

Mục này có hai bảng tra nhanh: đối chiếu cú pháp từng tính năng và bảng so sánh chi tiết — đọc như "từ điển song ngữ CJS ↔ ESM".

### So sánh syntax

| Tính năng | CommonJS | ESM |
|---|---|---|
| Import | `const mod = require('./mod.js')` | `import mod from './mod.js'` |
| Named import | `const { x } = require('./mod.js')` | `import { x } from './mod.js'` |
| Export | `module.exports = ...` | `export default ...` |
| Named export | `exports.x = ...` | `export const x = ...` |
| Dynamic import | `require('./mod.js')` (sync) | `import('./mod.js')` (async, Promise) |
| Side-effect | `require('./mod.js')` | `import './mod.js'` |
| File extension | `.js` hoặc `.cjs` | `.js` (với `"type": "module"`) hoặc `.mjs` |

> **Cách đọc bảng này:** bảng là "từ điển dịch" — cột giữa là cách nói của CJS, cột phải là cách nói tương đương của ESM; dùng khi chuyển code từ hệ này sang hệ kia.

### Bảng so sánh chi tiết

|  | CommonJS (Node.js) | ESM (ES6+) |
|---|---|---|
| **Syntax** | `require` / `module.exports` | `import` / `export` |
| **Load** | Synchronous | Asynchronous, static |
| **Top-level?** | Không bắt buộc (gọi trong hàm được) | Bắt buộc (trừ `import()`) |
| **File type** | `.js`/`.cjs` (Node mặc định) | `.mjs`/`"type": "module"` |
| **Tree-shaking** | Không | Có |
| **Module caching** |cache theo path string | cache theo module instance (singleton) |
| **Hoisting** | Không | Có — import names hoisted |
| **Dynamic path** | ✅ `require('./' + name + '.js')` | ❌ (trừ `import()`) |
| **Browser native** | ❌ Cần polyfill/bundler | ✅ `<script type="module">` |

> **Cách đọc bảng này:** quét cột Tree-shaking và Browser native trước — hai hàng này quyết định xu thế hiện nay nghiêng về ESM; các hàng còn lại là chi tiết để đối chiếu khi đọc code cũ.

## ✅ Điểm mạnh

Mục này công bằng với cả hai hệ — mỗi bên có sân riêng, đọc để chọn đúng theo bối cảnh của bạn.

### CommonJS:
1. **Nạp đồng bộ đơn giản** — dễ hiểu, dễ debug, thứ tự execute rõ ràng.
2. **Gọi được `require` trong điều kiện/vòng lặp** — flexible, tiện cho lazy-load thủ công.
3. **Đã thống trị Node.js suốt nhiều năm** — hàng loạt thư viện cũ viết theo chuẩn này (Express, Sequelize, v.v.).
4. **Không cần config** — Node hiểu `.js` là CJS mặc định, không cần `package.json`.

### ESM:
1. **Tĩnh → tree-shaking** — bundle gọn hơn, ít code thừa hơn đáng kể.
2. **Chuẩn quốc tế** — chạy trên cả trình duyệt và Node.js mà không cần transform.
3. **Nạp bất đồng bộ** — không chặn rendering, load song song các module.
4. **Hỗ trợ `import()` lazy** — tải module theo yêu cầu runtime.
5. **Better tooling** — ESLint, TypeScript, IDE có thể static analysis chính xác.
6. **Dead code elimination** — compiler biết chắc export nào không dùng để bỏ hẳn.

> **Tóm gọn 1 câu:** CJS thắng ở "cũ nhưng ổn" và linh hoạt runtime; ESM thắng ở chuẩn hóa, tree-shaking và tooling hiện đại.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" khi hai hệ va nhau — hầu hết bẫy đều do trộn CJS/ESM trong cùng một file hoặc thiếu khai báo `"type"`.

### Bẫy 1: Không dán code CommonJS vào file ESM
> 📄 **Code ví dụ:** [`examples/01-bay-1-khong-dan-code-commonjs-vao-file.js`](examples/01-bay-1-khong-dan-code-commonjs-vao-file.js)

### Bẫy 2: `require` trong ESM báo lỗi `ERR_REQUIRE_ESM`
> 📄 **Code ví dụ:** [`examples/02-bay-2-require-trong-esm-bao-loi-err.js`](examples/02-bay-2-require-trong-esm-bao-loi-err.js)

### Bẫy 3: `import` không gọi được động trong điều kiện
> 📄 **Code ví dụ:** [`examples/03-bay-3-import-khong-goi-uoc-ong-trong.js`](examples/03-bay-3-import-khong-goi-uoc-ong-trong.js)

### Bẫy 4: Node dùng trường `"type"` trong `package.json` để phân biệt
> 📄 **Code ví dụ:** [`examples/04-bay-4-node-dung-truong-type-trong-package.json`](examples/04-bay-4-node-dung-truong-type-trong-package.json)
Nếu không có field này, `.js` được hiểu là **CommonJS** — `import`/`export` sẽ lỗi cú pháp.

### Bippy 5: Relative path trong ESM bắt buộc có đuôi `.js`
> 📄 **Code ví dụ:** [`examples/05-bippy-5-relative-path-trong-esm-bat-buoc.js`](examples/05-bippy-5-relative-path-trong-esm-bat-buoc.js)

### Bẫy 6: Circular dependency khác nhau giữa hai hệ
- CJS: module.exports là object, có thể gán sau — circular ít nghiêm trọng hơn.
- ESM: import là binding sống (live binding), circular có thể gây `undefined` tạm thời.

> **Tóm gọn 1 câu:** Hai hệ không trộn được trực tiếp — dán code CJS vào file ESM là báo lỗi ngay, còn `"type": "module"` là "giấy khai sinh" quyết định file `.js` thuộc hệ nào.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "kim chỉ nam" chọn hệ module theo từng tình huống — 8 dòng phủ từ project mới đến legacy.

1. **Node project mới / thư viện phát hành npm** → ưu tiên ESM, thêm `"type": "module"` vào `package.json`.
2. **Code trình duyệt thuần (không bundle)** → ESM với `<script type="module" src="app.js">`.
3. **Tooling/script cũ của Node** vẫn dùng CommonJS tốt — không bắt buộc đổi nếu chưa cần.
4. **Cần tree-shaking** → ESM (Vite/Webpack/Rollup đều tối ưu với ESM).
5. **Cần module-load theo yêu cầu** → dynamic `import()` trong ESM.
6. **Legacy codebase CJS** → tiếp tục dùng CJS, chỉ chuyển sang ESM khi rewrite hoặc migrate.
7. **Mixed project** → dùng `.mjs` cho ESM, `.cjs` cho CJS, `package.json` không set `"type"`.
8. **Browser polyfill cho old IE** → CJS qua bundler (Webpack) vẫn là lựa chọn thực tế.

> **Tóm gọn 1 câu:** Project mới chọn ESM, legacy giữ CJS, project hỗn hợp dùng đuôi `.mjs`/`.cjs` để phân biệt — đơn giản vậy thôi.

## 🎯 Ví dụ minh họa

Mục này là "phòng tập" 6 ví dụ — từ demo ESM/CJS đến dynamic import và workaround tạo require trong ESM.

### Ví dụ 1: ESM demo (file `app.js`)
> 📄 **Code ví dụ:** [`examples/06-vi-du-1-esm-demo-file-app-js.js`](examples/06-vi-du-1-esm-demo-file-app-js.js)

### Ví dụ 2: CommonJS demo (file `app.cjs`)
> 📄 **Code ví dụ:** [`examples/07-vi-du-2-commonjs-demo-file-app-cjs.js`](examples/07-vi-du-2-commonjs-demo-file-app-cjs.js)

### Ví dụ 3: Dynamic import trong ESM (lazy load)
> 📄 **Code ví dụ:** [`examples/08-vi-du-3-dynamic-import-trong-esm-lazy.js`](examples/08-vi-du-3-dynamic-import-trong-esm-lazy.js)

### Ví dụ 4: Mixed project (`.mjs` + `.cjs`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-4-mixed-project-mjs-cjs.js`](examples/09-vi-du-4-mixed-project-mjs-cjs.js)

### Ví dụ 5: Tạo require trong ESM (workaround)
> 📄 **Code ví dụ:** [`examples/10-vi-du-5-tao-require-trong-esm-workaround.js`](examples/10-vi-du-5-tao-require-trong-esm-workaround.js)

### Ví dụ 6: Package.json config
> 📄 **Code ví dụ:** [`examples/11-vi-du-6-package-json-config.json`](examples/11-vi-du-6-package-json-config.json)

## 🔬 So sánh với alternatives

| Tiêu chí | CommonJS | ESM | AMD (RequireJS) | UMD |
|---|---|---|---|---|
| Syntax | `require`/`module.exports` | `import`/`export` | `define`/`require` | Wrapper |
| Load | Sync | Async | Async | Tùy |
| Tree-shake | ❌ | ✅ | ❌ | ❌ |
| Browser native | ❌ | ✅ | ✅ | ✅ |
| Node native | ✅ | ✅ (config) | ❌ | ✅ |
| Learning curve | Thấp | Trung bình | Cao | Cao |
| Current trend | Legacy | **Standard** | Deprecated | Niche |

> **Cách đọc bảng này:** cột Current trend là tóm tắt cả bảng — ESM là chuẩn hiện tại, AMD đã xuống dàn; dùng bảng này để thuyết phục đồng đội chuyển ESM nếu còn lưỡng lự.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" làm việc với module: hiệu năng, bundle size, và cách migrate an toàn.

- **Performance ESM**: async load cho phép song song download — nhanh hơn CJS sequential require.
- **Bundle size**: ESM + tree-shaking giảm bundle đáng kể so với CJS (đôi khi 40-60% nhỏ hơn).
- **Migration tip**: đổi `package.json` → `"type": "module"`, đổi `.js` → `.cjs` cho file CJS cũ.
- **Tooling**: dùng `--input-type=module` với Node cho file `.js` chạy ESM mà không cần `"type"`.
- **Avoid mixed system**: không mix `require` và `import` trong cùng file — gây lỗi.
- **Use `.mjs`/`.cjs` explicit**: khi project có cả hai hệ, dùng đuôi rõ ràng thay vì `"type"` flag.
- **Test both**: kiểm tra code chạy được trên cả browser và Node trước khi deploy.

> **Tóm gọn 1 câu:** ESM + tree-shaking có thể làm bundle nhỏ đi 40-60% — đổi hệ module là tối ưu "không cần viết code".

## 🔗 Liên kết chéo

- Xem thêm: `16_modules/03_modules/` — Tổng quan ESM module system.
- Xem thêm: `16_modules/03_modules/logger/` — Module logger ESM mẫu.
- Xem thêm: `15_iterators-and-generators/` — generator export từ module.
- Xem thêm: `17_memory-management/` — module singleton và memory.
- Xem thêm: MDN Web Docs — JavaScript modules: import and export.
