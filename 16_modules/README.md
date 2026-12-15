# Module trong JavaScript — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này là "bản đồ" của toàn chương module: ba hệ module chính và luật chơi của từng hệ — đọc trước khi vào các bài con.

Vậy module là gì? Hãy hình dung mỗi file module là một **căn hộ trong chung cư**: có khóa riêng (scope), ai muốn đến phải bấm đúng số nhà (import path), và chủ nhà tự quyết định cửa nào mở cho khách (export). Không có module, cả project là một căn nhà không khóa — ai cũng vào được mọi phòng, ai đụng ai cũng vỡ đồ.

**Module** là đơn vị gói gọn code nhỏ nhất có thể tái sử dụng — mỗi module có **scope riêng**, không làm bẩn global namespace, chỉ export những gì muốn chia sẻ và import những gì cần dùng. Trong JavaScript có ba hệ module chính:

**ESM (ECMAScript Modules)** — chuẩn chính thức của ECMAScript 6 (2015), dùng cú pháp `import` / `export`. ESM có hai đặc tính quan trọng:
- **Tĩnh (static)**: tất cả `import`/`export` được phân tích lúc parse, trước khi code chạy. Điều này cho phép tooling biết trước toàn bộ đồ thị phụ thuộc, từ đó thực hiện **tree-shaking** — loại bỏ code không dùng đến khi build.
- **Bất đồng bộ**: module được tải song song, không chặn main thread.

**CommonJS (CJS)** — hệ module nguyên thủy của Node.js, dùng `require()` / `module.exports`. CJS nạp **đồng bộ** — khi `require` chạy tới đâu, module đó được đánh giá ngay lúc đó. Không hỗ trợ tree-shaking vì cấu trúc động.

**Dynamic `import()`** — cú pháp nạp module theo yêu cầu (lazy loading), trả về Promise. Dùng khi muốn tải module chỉ khi thực sự cần (routing chunk, feature flag, heavy UI).

Hai hệ **không tương thích trực tiếp**: file ESM không thể `require()`, file CJS không thể `import`. Trong Node.js, bạn phải khai báo `"type": "module"` trong `package.json` (hoặc dùng đuôi `.mjs`/`.cjs`) để engine biết dùng hệ nào.

> **Tóm gọn 1 câu:** Module là "căn hộ có khóa riêng" của code — ba hệ ESM/CJS/dynamic import không trộn trực tiếp, và Node cần `"type": "module"` để biết từng file thuộc hệ nào.

Trong repo này:
- `03_modules/app.js` — ví dụ ESM: import từ `logger/function.js`, `logger/const.js`, `logger/index.js`.
- `03_modules/01_commonjs-vs-esm/` — bảng so sánh chi tiết CommonJS vs ESM.
- `03_modules/logger/` — module logger ESM mẫu gồm 4 file: `const.js`, `function.js`, `logger.js`, `index.js`.

## 📐 Cấu trúc / Cú pháp

Mục này gồm bảng cú pháp ESM, code CommonJS, và sơ đồ thư mục của demo — đọc như "từ điển" cú pháp và bản đồ repo.

### ESM Syntax

> 📄 **Code ví dụ:** [`examples/01-esm-syntax.js`](examples/01-esm-syntax.js)

### Bảng cú pháp ESM

| Cú pháp | Mô tả |
|---|---|
| `export const/func/class Name = ...` | Named export — phải import đúng tên |
| `export default fn` | Default export — import đặt tên tùy ý |
| `import x from './mod.js'` | Import default |
| `import { x, y } from './mod.js'` | Import named |
| `import * as ns from './mod.js'` | Import all vào namespace |
| `export { x } from './mod.js'` | Re-export (thủy lôi barrel) |
| `export { default } from './mod.js'` | Re-export default |
| `import('./mod.js')` | Dynamic import → Promise |

> **Cách đọc bảng này:** so từng hàng giữa named và default để thấy cặp song sinh "cùng nguồn, khác cửa" — named phải đúng tên, default đặt tên tùy ý; hai dòng cuối là re-export và dynamic import.

### CommonJS Syntax

> 📄 **Code ví dụ:** [`examples/02-commonjs-syntax.js`](examples/02-commonjs-syntax.js)

### Cấu trúc thư mục module trong repo

```
16_modules/
├── README.md                          ← Tổng quan module
└── 03_modules/
    ├── README.md                      ← ESM chi tiết
    ├── app.js                         ← Entry point ESM demo
    ├── index.html                     ← Chạy app.js trong browser
    ├── logger/
    │   ├── README.md                  ← Module logger chi tiết
    │   ├── const.js                   ← export const TYPE_LOG/WARN/ERROR
    │   ├── function.js                ← export func_1/2/3
    │   ├── logger.js                  ← export default loggerFunction
    │   └── index.js                   ← barrel file: re-export default
    └── 01_commonjs-vs-esm/
        ├── README.md                  ← So sánh CJS vs ESM
        ├── app.js                     ← Demo ESM
        └── index.html                 ← Chạy demo
```

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích của module system — đọc để thấy "đóng hộp" code đổi lấy bao nhiêu thứ.

1. **Tổ chức code rõ ràng** — tách đúng nơi chức năng, dễ bảo trì, dễ tìm code.
2. **Tránh xung đột global** — mỗi file có scope riêng, không lo tên biến trùng nhau.
3. **Tree-shaking** — ESM tĩnh cho phép bundler loại bỏ code không dùng → bundle nhỏ hơn.
4. **Lazy loading** — `import()` tải module theo yêu cầu, giảm dung lượng tải ban đầu.
5. **Chuẩn hóa cross-platform** — ESM chạy gốc trên browser hiện đại và Node.js.
6. **Phụ thuộc rõ ràng** — nhìn phần `import` là biết module cần gì, không phải mò code.
7. **Singleton module** — mỗi module được evaluate một lần, các import đều thấy cùng instance.
8. **Hoisted imports** — tên export "nhô lên" đầu scope, thứ tự khai báo không quan trọng.
9. **Async loading** — ESM tải module bất đồng bộ, không chặn rendering.
10. **Tooling hiện đại** — Vite/Webpack/Rollup tối ưu mạnh với ESM.

> **Tóm gọn 1 câu:** Module hóa code = mỗi chức năng một "căn hộ": không đụng chạm global, phụ thuộc nhìn là thấy, và bundle nhẹ hơn nhờ tree-shaking.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" — 7 bẫy, đa số xoay quanh việc trộn hai hệ và thiếu khai báo môi trường.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Trộn ESM và CommonJS** | `require` trong ESM ném `TypeError: require is not defined` | Dùng `import`; nếu buộc phải `require` thì dùng `createRequire` từ `node:module` |
| 2 | **`import` không gọi được trong điều kiện** | `import` tĩnh đặt trong `if` gây SyntaxError | Dùng dynamic `import()` — trả về Promise, gọi được mọi nơi |
| 3 | **Quên `"type": "module"` trong Node.js** | `node app.js` báo `SyntaxError: Cannot use import statement outside a module` | Thêm `"type": "module"` vào `package.json`, hoặc đổi đuôi sang `.mjs` |
| 4 | **Default export vs named export nhầm lẫn** | Import sai kiểu so với export nguồn — nhận `undefined` | Đối chiếu export của file nguồn và dùng đúng cú pháp `import` tương ứng |
| 5 | **Circular dependency** | a.js và b.js import nhau — binding `undefined` tạm thời theo load order | Tách phần dùng chung ra module thứ ba để phá vòng |
| 6 | **Relative path phải có đuôi `.js`** | ESM bắt buộc đủ đuôi — `./logger` không resolve được | Luôn ghi đủ đuôi trong path: `./logger.js` |
| 7 | **`export default` chỉ được một cái mỗi file** | Dòng `export default` thứ hai gây SyntaxError | Các export còn lại chuyển sang named export |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/03-bay-1-tron-esm-va-commonjs.js) · [Bẫy 2](examples/04-bay-2-import-khong-goi-uoc-trong-ieu.js) · [Bẫy 3](examples/05-bay-3-quen-type-module-trong-node-js.sh) · [Bẫy 4](examples/06-bay-4-default-export-vs-named-export-nham.js) · [Bẫy 5](examples/07-bay-5-circular-dependency.js) · [Bẫy 6](examples/08-bay-6-relative-path-phai-co-uoi-js.js) · [Bẫy 7](examples/09-bay-7-export-default-chi-uoc-mot-cai.js)

> **Tóm gọn 1 câu:** Hai hệ không trộn, môi trường phải khai báo, path phải đủ đuôi — ba nguyên tắc này né được gần hết bẫy module.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "kim chỉ nam" 8 tình huống — đọc để chọn hệ module và kiểu import đúng chỗ.

1. **Project Node.js mới** — ESM là chuẩn được khuyến khích, dùng `"type": "module"`.
2. **Browser code trực tiếp** — `<script type="module" src="app.js">` không cần bundler.
3. **Thư viện phát hành npm** — ESM làm chuẩn nguồn, CJS làm fallback qua build.
4. **Lazy-load chunk lớn** — dynamic `import()` cho route-based code splitting.
5. **Tree-shaking cần thiết** — project Vite/Webpack/Rollup muốn bundle nhỏ nhất.
6. **Share code giữa nhiều file** — module logger, utils, constants tách riêng.
7. **Feature flag** — chỉ load module khi user bật tính năng đó.
8. **Micro-frontend** — mỗi submodule độc lập, load khi cần.

> **Tóm gọn 1 câu:** Mặc định ESM cho code mới, `import()` khi cần tải muộn, tách module cho mọi thứ dùng chung từ hai file trở lên.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 8 ví dụ — từ cấu trúc logger đến module graph của bundler.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Cấu trúc module logger (file `logger/`) | 4 file: constants, utils, core logic, barrel re-export | [📄 `10-...file.js`](examples/10-vi-du-1-cau-truc-module-logger-file.js) |
| 2 | Import trong app.js (file `03_modules/app.js`) | Named, namespace và default import cùng lúc | [📄 `11-...file.js`](examples/11-vi-du-2-import-trong-app-js-file.js) |
| 3 | Dynamic import (lazy loading) | `await import()` — chỉ load khi user click | [📄 `12-...loading.js`](examples/12-vi-du-3-dynamic-import-lazy-loading.js) |
| 4 | Barrel file pattern (tập trung export) | `index.js` re-export mọi export về một điểm | [📄 `13-...trung.js`](examples/13-vi-du-4-barrel-file-pattern-tap-trung.js) |
| 5 | ESM trong browser (index.html) | `<script type="module">` — entry ESM cho browser | [📄 `14-...html.html`](examples/14-vi-du-5-esm-trong-browser-index-html.html) |
| 6 | Re-export với alias | Re-export default + named alias từ cùng file | [📄 `15-...alias.js`](examples/15-vi-du-6-re-export-voi-alias.js) |
| 7 | So sánh import/default vs import/named | Default, named và namespace import đối chiếu | [📄 `16-...vs.js`](examples/16-vi-du-7-so-sanh-import-default-vs.js) |
| 8 | Module graph — đồ thị phụ thuộc | ESM tĩnh cho bundler vẽ đồ thị và tree-shake | — |

## 🔬 So sánh với alternatives

| Hệ module | Syntax | Load | Tree-shake | Browser native | Node native |
|---|---|---|---|---|---|
| **ESM** | `import`/`export` | Async, static | ✅ Có | ✅ `type="module"` | ✅ `"type": "module"` |
| **CommonJS** | `require`/`module.exports` | Sync, dynamic | ❌ Không | ❌ (cần polyfill) | ✅ Mặc định |
| **AMD** | `define`/`require` | Async | ❌ Khó | ✅ RequireJS | ❌ |
| **UMD** | Wrapper nhiều hệ | Tùy implementation | ❌ | ✅ | ✅ |
| **SystemJS** | `System.import` | Async | ✅ | ✅ | ✅ |

> **Cách đọc bảng này:** so theo cột Tree-shake và hai cột native (browser/Node) — ESM là hàng duy nhất "đủ bài" cả 3 cột; các hệ còn lại là câu chuyện lịch sử hoặc trường hợp đặc biệt.

## 📊 Performance & Best Practices

Mục này là "tắc kíp" tổ chức module hiệu quả — load order, kích thước, và cách tránh circular.

- **Tree-shaking**: chỉ hoạt động với ESM cấu trúc tĩnh — đừng dùng `export default` +ghép động tên.
- **Module size**: ESM có overhead nhỏ (~1-2KB) so với IIFE, nhưng bù lại bằng tree-shaking.
- **Load order**: ESM hoisted, nên `import` ở đầu file giúp tooling phân tích dễ hơn.
- **Relative paths**: luôn dùng đuôi `.js` trong ESM — browser không tự thêm.
- **Avoid deep dependency chains**: mỗi module tăng thời gian parse; chia nhỏ hợp lý.
- **Barrel files**: hữu ích cho API public, nhưng có thể gây circular dependency nếu không cẩn thận.
- **Dynamic import**: giảm initial load time — chỉ load khi cần, phù hợp route-based splitting.
- **Node.js**: dùng `"type": "module"` trong `package.json` cho project mới; `.mjs`/`.cjs` cho mixed projects.

> **Tóm gọn 1 câu:** Cấu trúc flat, import có đuôi `.js`, barrel dùng có chừng — tổ chức module gọn là tối ưu hiệu năng "không tốn một dòng code xử lý".

## 🔗 Liên kết chéo

- Xem thêm: `16_modules/03_modules/01_commonjs-vs-esm/` — so sánh chi tiết CJS vs ESM.
- Xem thêm: `16_modules/03_modules/logger/` — module logger mẫu hoàn chỉnh.
- Xem thêm: `15_iterators-and-generators/` — generator có thể export từ module.
- Xem thêm: `17_memory-management/` — module singleton behavior và memory.
- Xem thêm: `18_dom-apis/` — DOM API có thể import thành module riêng.
