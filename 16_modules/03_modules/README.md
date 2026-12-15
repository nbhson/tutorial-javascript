# Module — ESM (ECMAScript Modules) — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu ESM — chuẩn module "chính thống" của JS — đọc để nắm bốn đặc tính then chốt và "quy tắc vàng" trước khi vào code.

Hãy hình dung ESM như một **kho hàng có bản kê khai điện tử**: trước khi xe chạy, cả hệ thống đã biết trong kho có gì, thứ gì cần, thứ gì thừa (tree-shaking), và mỗi mã hàng chỉ mở thùng một lần duy nhất (singleton). CJS thì là kho sổ tay: cần gì tra tay, lấy chậm hơn, và không ai biết trước khoản nào thừa.

Thư mục này tập trung vào **ES Modules (ESM)** — hệ module chuẩn ECMAScript 6, dùng cú pháp `import` / `export`. ESM là tương lai của JavaScript module system, được thiết kế để hoạt động tốt trên cả browser và Node.js.

Khác với CommonJS (CJS) của Node.js, ESM có những đặc tính then chốt:

- **Tĩnh (static)**: mọi `import` / `export` được phân tích ngay khi parse file — trước khi code chạy. Engine biết trước toàn bộ đồ thị phụ thuộc, cho phép **tree-shaking** (loại bỏ code không dùng) và tối ưu load song song.
- **Bất đồng bộ**: trình duyệt / Node tải module theo kiểu async — module con có thể tải trong khi parent vẫn đang parse.
- **Hoisted**: tên export "nhô lên" đầu scope, thứ tự khai báo `import`/`export` không quan trọng.
- **Singleton**: mỗi module được "đánh giá" (evaluate) **một lần duy nhất** trong suốt lifecycle. Các bên import đều thấy cùng một instance — kể cả khi import nhiều lần từ nhiều file.

> **Tóm gọn 1 câu:** ESM là "kho có kê khai": tĩnh, async, hoisted, evaluate một lần — bốn tính chất sinh ra cả quy tắc vàng bên trên.

Cấu trúc thư mục:
- `01_commonjs-vs-esm/` — bảng so sánh CommonJS vs ESM kèm demo chạy được.
- `logger/` — module logger thuần ESM gồm 4 file nhỏ: `const.js`, `function.js`, `logger.js`, `index.js`.

### Quy tắc vàng của ESM

Bốn điều dưới đây là "luật đất" — vi phạm dòng nào là gặp lỗi ngay ở dòng đó.

1. `import`/`export` **phải ở top-level** — không đặt trong `if`, `function`, hay vòng lặp (trừ dynamic `import()`).
2. Path phải **tương đối** (`./`, `../`) và có **đuôi `.js`** — browser không tự thêm extension.
3. Chỉ được **một `export default`** mỗi file — named export thì bao nhiêu cũng được.
4. Module được **evaluate một lần** — import nhiều lần cùng module vẫn chỉ chạy code một lần.

## 📐 Cấu trúc / Cú pháp

Mục này demo các dạng export/import, re-export (barrel) và dynamic import — đọc như "menu chọn món" cho cách bọc code thành module.

### Các dạng export

> 📄 **Code ví dụ:** [`examples/01-cac-dang-export.js`](examples/01-cac-dang-export.js)

### Các dạng import

> 📄 **Code ví dụ:** [`examples/02-cac-dang-import.js`](examples/02-cac-dang-import.js)

### Re-export (thủy lôi / barrel pattern)

> 📄 **Code ví dụ:** [`examples/03-re-export-thuy-loi-barrel-pattern.js`](examples/03-re-export-thuy-loi-barrel-pattern.js)

### Dynamic import

> 📄 **Code ví dụ:** [`examples/04-dynamic-import.js`](examples/04-dynamic-import.js)

## ✅ Điểm mạnh — Tại sao nên dùng

Mục này tổng hợp 10 lợi ích của ESM — đọc để thấy chuẩn này "ăn điểm" ở đâu so với các hệ cũ.

1. **Tree-shaking được** — bundler (Vite/Webpack/Rollup) loại bỏ export không dùng → bundle nhỏ hơn 30-70%.
2. **Chạy natively** trên browser hiện đại — chỉ cần `<script type="module" src="app.js">`, không cần bundler cho app đơn giản.
3. **Nạp bất đồng bộ và hoisted** — khởi động nhanh hơn so với chuỗi `require` đồng bộ của CJS.
4. **Lazy-load dễ dàng** — dynamic `import()` tải module khi runtime cần, giảm initial bundle size.
5. **Cú pháp gọn rõ** — `import {x} from ...` / `export default` tách bạch, dễ đọc.
6. **Static analysis** — tooling (ESLint, TypeScript, bundler) phân tích dependency graph chính xác.
7. **Cross-environment** — cùng code chạy được trên browser và Node.js (với cấu hình đúng).
8. **Module caching** — evaluate một lần, các import sau dùng cache → tiết kiệm CPU.
9. **Dead code elimination** — compiler biết chắc export nào không dùng để bỏ hẳn.
10. **Future-proof** — ESM là chuẩn chính thức của ECMAScript, được tất cả engine hiện đại support.

> **Tóm gọn 1 câu:** ESM mạnh nhất ở chỗ "engine nhìn được trước": tree-shake được, load song song, tooling phân tích chính xác.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của ESM — 6 bẫy đều quấn quanh tính tĩnh (static): không gọi được trong điều kiện, không require được, path phải có đuôi.

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **Phải khai báo môi trường ESM** | Node mặc định hiểu `.js` là CJS — chạy `node app.js` báo `SyntaxError: Cannot use import statement outside a module` | Thêm `"type": "module"` vào `package.json`, hoặc đổi tên file sang `.mjs` |
| 2 | **`import` không gọi được trong điều kiện** | `import` tĩnh đặt trong `if` gây SyntaxError | Dùng dynamic `import('./mod.js')` — trả về Promise, gọi được mọi nơi |
| 3 | **Không dùng `require` trong ESM** | `require` trong ESM ném `ReferenceError: require is not defined` | Dùng `import()`, hoặc `createRequire` từ module `node:module` |
| 4 | **Relative path thiếu đuôi `.js`** | Browser không tự thêm extension — `./logger` báo lỗi không resolve được | Luôn ghi đủ đuôi trong path: `./logger.js` |
| 5 | **Circular dependency** | a.js và b.js import nhau — binding có thể `undefined` tạm thời theo load order | Tách phần chung ra module thứ ba, giữ dependency graph một chiều |
| 6 | **Default export vs named export nhầm** | Import named kiểu default (hoặc ngược lại) nhận được `undefined` | Đối chiếu kiểu export của file nguồn và dùng đúng cú pháp `import` tương ứng |

> 📄 **Xem code từng bẫy:** [Bẫy 1](examples/05-bay-1-phai-khai-bao-moi-truong-esm.sh) · [Bẫy 2](examples/06-bay-2-import-khong-goi-uoc-trong-ieu.js) · [Bẫy 3](examples/07-bay-3-khong-dung-require-trong-esm.js) · [Bẫy 4](examples/08-bay-4-relative-path-thieu-uoi-js.js) · [Bẫy 5](examples/09-bay-5-circular-dependency.js) · [Bẫy 6](examples/10-bay-6-default-export-vs-named-export-nham.js)

> **Tóm gọn 1 câu:** Tính tĩnh của ESM vừa là sức mạnh vừa là xiềng xích — khai báo môi trường đúng, path đủ đuôi, import ở top-level là hết bẫy.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này là "kim chỉ nam" áp dụng ESM vào 8 tình huống — từ project Node mới đến micro-frontend.

1. **Project Node.js mới** — ESM là chuẩn khuyến khích, dùng `"type": "module"` trong `package.json`.
2. **Code browser thuần** — `<script type="module" src="app.js">`, không cần build step.
3. **Thư viện/npm package** — ESM làm chuẩn nguồn, build ra CJS nếu cần backward compatibility.
4. **Tree-shaking cần thiết** — project dùng Vite/Webpack/Rollup muốn bundle nhỏ nhất.
5. **Lazy-load chunk nặng** — dynamic `import()` cho route-based code splitting trong SPA.
6. **Micro-frontend** — mỗi submodule độc lập, load khi user navigate đến.
7. **Feature flags** — chỉ import module khi flag bật, tiết kiệm bandwidth.
8. **Shared utilities** — tách constants, helpers thành module riêng để tái sử dụng.

> **Tóm gọn 1 câu:** Project mới, browser thuần, thư viện npm — đều nên mặc định ESM; lazy-load và tree-shaking là hai "quà kèm".

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này là "phòng tập" 7 ví dụ — từ cấu trúc logger đến tree-shaking và module evaluation một lần.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Logger module structure (file `logger/`) | Cấu trúc barrel: const, function, logger, index re-export | [📄 `11-...logger.js`](examples/11-vi-du-1-logger-module-structure-file-logger.js) |
| 2 | App importing multiple styles (file `03_modules/app.js`) | Combined named, namespace và default import | [📄 `12-...file.js`](examples/12-vi-du-2-app-importing-multiple-styles-file.js) |
| 3 | HTML entry point (file `03_modules/index.html`) | `<script type="module">` — entry point ESM cho browser | [📄 `13-...03.html`](examples/13-vi-du-3-html-entry-point-file-03.html) |
| 4 | Re-export với nhiều alias | Re-export default + alias — 2 cách import từ cùng file | [📄 `14-...alias.js`](examples/14-vi-du-4-re-export-voi-nhieu-alias.js) |
| 5 | Dynamic import — lazy load chart library | `await import()` — chỉ load khi click button | [📄 `15-...chart.js`](examples/15-vi-du-5-dynamic-import-lazy-load-chart.js) |
| 6 | Tree-shaking trong thực tế | Bundler loại export không dùng khỏi bundle | [📄 `16-...te.js`](examples/16-vi-du-6-tree-shaking-trong-thuc-te.js) |
| 7 | Module evaluation chỉ một lần | Module chỉ evaluate một lần — mọi import thấy cùng instance | [📄 `17-...lan.js`](examples/17-vi-du-7-module-evaluation-chi-mot-lan.js) |

## 🔬 So sánh với alternatives

| Tiêu chí | ESM | CommonJS | AMD | UMD |
|---|---|---|---|---|
| Syntax | `import`/`export` | `require`/`module.exports` | `define`/`require` | Wrapper nhiều hệ |
| Load | Async, static | Sync, dynamic | Async | Tùy implementation |
| Tree-shake | ✅ Hỗ trợ | ❌ Không | ❌ Khó | ❌ |
| Browser native | ✅ `type="module"` | ❌ Cần polyfill | ✅ RequireJS | ✅ SystemJS |
| Node native | ✅ `"type": "module"` | ✅ Mặc định | ❌ | ✅ |
| Learning curve | Trung bình | Thấp | Cao | Cao |

> **Cách đọc bảng này:** đi theo cột Tree-shake — chỉ ESM và SystemJS trụ được; kết hợp cột Node native để thấy ESM là lựa chọn duy nhất "hai sân đều ngon".

## 📊 Performance & Best Practices

Mục này là "tắc kíp" tối ưu module: hiệu năng load, bundle size, và cách tổ chức file.

- **Tree-shaking effectiveness**: phụ thuộc vào static structure — đừng dùng `eval()` hay dynamic string trong import path.
- **Bundle size**: ESM module overhead ~1-2KB/một file, nhưng tree-shaking có thể giảm bundle 30-70%.
- **Load parallelism**: browser tải nhiều ESM song song — tận dụng bằng cách chia module nhỏ, độc lập.
- **Avoid deep nesting**: dependency chain quá sâu làm tăng thời gian resolve — giữ flat structure.
- **Use bare imports for packages**: `import lodash from 'lodash'` — bundler resolve từ `node_modules`.
- **Prefer named exports over default**: named export clear hơn, tree-shaking chính xác hơn, refactor dễ hơn.
- **Barrel files trade-off**: dễ dùng nhưng có thể gây circular dependency — cân nhắc dùng direct import thay vì barrel.
- **TypeScript integration**: ESM + TypeScript là combo chuẩn — type-checking tại compile time, tree-shaking tại build.

> **Tóm gọn 1 câu:** Chia module nhỏ để load song song, giữ cấu trúc tĩnh để tree-shake ngon, ưu tiên named export — đó là cả bộ tối ưu ESM.

## 🔗 Liên kết chéo

- Xem thêm: `16_modules/03_modules/01_commonjs-vs-esm/` — so sánh chi tiết CommonJS vs ESM.
- Xem thêm: `16_modules/03_modules/logger/` — module logger mẫu hoàn chỉnh.
- Xem thêm: `15_iterators-and-generators/` — generator có thể export từ module.
- Xem thêm: `17_memory-management/` — module singleton và GC behavior.
- Xem thêm: `18_dom-apis/` — DOM API có thể import thành module riêng.
