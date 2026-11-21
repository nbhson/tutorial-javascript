# Bài 2 — DOM Object: Thông Tin Document — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này giới thiệu các thuộc tính metadata của `document` — đọc để biết cách "đọc sống" trạng thái trang như tiêu đề, URL, cookie mà không cần query selector.

Ngoài việc lấy element, `document` còn cung cấp nhiều thuộc tính mô tả **trạng thái trang hiện tại**. Những thuộc tính này phản ánh metadata mà browser tự cập nhật — bạn chỉ cần đọc hoặc ghi. Hãy ví von như bảng điện tử trong sảnh tòa nhà: browser tự cập nhật số liệu, bạn chỉ đứng nhìn và ghi nhận (hoặc chỉnh một vài ô được phép). Đây là "cửa sổ" nhìn vào trạng thái hiện tại của trang.

### Bảng document properties

Mục này liệt kê các thuộc tính chính cùng quyền đọc/ghi — đọc để biết thuộc tính nào chỉnh được, thuộc tính nào chỉ xem.

| Thuộc tính | Kiểu | Mô tả | Đọc/ghi? |
|---|---|---|---|
| `document.title` | `string` | Tiêu đề `<title>`, đọc/ghi được | ✅ Both |
| `document.URL` | `string` | URL đầy đủ của trang (encoded) | ✅ Read-only |
| `document.domain` | `string` | Tên miền (không có path) | ✅ Both (restricted) |
| `document.location` | `Location` object | Đối tượng Location đầy đủ, gán được để navigate | ✅ Both |
| `document.cookie` | `string` | Cookie của trang (read/write, không có HttpOnly) | ✅ Both |
| `document.referrer` | `string` | URL trang người dùng đến trước đó | ✅ Read-only |
| `document.lastModified` | `string` | Ngày sửa đổi cuối (theo UTC) | ✅ Read-only |
| `document.doctype` | `DocumentType` | Khai báo DOCTYPE (`<!DOCTYPE html>`) | ✅ Read-only |
| `document.characterSet` | `string` | Character encoding (`UTF-8`) | ✅ Read-only |
| `document.compatMode` | `string` | Rendering mode (`CSS1Compat` = standards) | ✅ Read-only |

> **Cách đọc bảng này:** mỗi dòng là một thuộc tính metadata; cột "Đọc/ghi?" là điều kiện tiên quyết — ✅ Both nghĩa là chỉnh được ngay, ✅ Read-only nghĩa là chỉ xem không sửa; cột "Mô tả" giải thích thuộc tính chứa gì.

### Đối tượng `Location`
> 📄 **Code ví dụ:** [`examples/01-oi-tuong-location.js`](examples/01-oi-tuong-location.js)

## 📐 Cấu trúc / Cú pháp

### Thông tin trang
> 📄 **Code ví dụ:** [`examples/02-thong-tin-trang.js`](examples/02-thong-tin-trang.js)

### Redirect động
> 📄 **Code ví dụ:** [`examples/03-redirect-ong.js`](examples/03-redirect-ong.js)

### Đọc/ghi cookie
> 📄 **Code ví dụ:** [`examples/04-oc-ghi-cookie.js`](examples/04-oc-ghi-cookie.js)

### Kết hợp với DOM manipulation
> 📄 **Code ví dụ:** [`examples/05-ket-hop-voi-dom-manipulation.js`](examples/05-ket-hop-voi-dom-manipulation.js)

> **Tóm gọn 1 câu:** `document` không chỉ để chọn element — nó là bảng điều khiển metadata của trang: đọc URL, đổi tiêu đề, ghi cookie, redirect bằng một dòng.

## ✅ Điểm mạnh

1. **Đọc/giữ được cả metadata trang** mà không cần query selector — trực tiếp từ `document`.
2. **`document.location` gán giá trị = redirect trang** — `location.href = "/new"` đơn giản, hiệu quả.
3. **`document.referrer` hữu ích** cho analytics, back button logic, "Bạn đang đến từ..." display.
4. **`document.cookie` read/write** — quản lý user preference (theme, language) mà không cần server.
5. **`document.title` read/write** — đổi tiêu đề tab động theo state (ví dụ: hiển thị notification count).
6. **`document.lastModified`** — kiểm tra trang có update không, cache invalidation logic.
7. **Không cần library** — tất cả đều là native browser API.

## ⚠️ Bẫy thường gặp & Hạn chế

1. **`document.URL` có encode `%20` etc** — dùng `document.location.href` cho URL đã decode (readable).
2. **`document.cookie` chỉ đọc được cookie không có flag `HttpOnly`** — security restriction, không thể đọc/ghi secure cookies từ JS.
3. **`document.lastModified` có thể sai** — nếu server cache không cập nhật timestamp, hoặc dùng CDN.
4. **`document.domain` write restricted** — chỉ có thể set về domain cấp cao hơn (same origin policy).
5. **Setting `document.cookie` ghi đè** — mỗi lần set cookie mới sẽ thêm vào, không merge — cần parse old cookies nếu muốn update.
6. **`referrer` có thể empty** — direct visit, privacy settings, hoặc HTTPS→HTTP downgrade.
7. **Cookie size limit ~4KB per cookie, ~20 cookies per domain** — không lưu dữ liệu lớn.

## 💡 Khi nào dùng — Tình huống thực tế

1. **Debugging** — log metadata trang khi test (URL, title, referrer, cookie count).
2. **Redirect động** dựa trên điều kiện (user agent, time of day, auth status).
3. **Lấy referrer** để hiển thị "Bạn đang đến từ Google/Facebook...".
4. **Theme/language persistence** — lưu qua cookie, đọc khi load trang.
5. **Dynamic title** — hiển thị notification count: `document.title = \`(${unread}) New Messages\``.
6. **Cache busting** — so sánh `lastModified` với cached version.
7. **SPA route tracking** — log `location.href` changes cho analytics.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

### Ví dụ 1: Thông tin trang hoàn chỉnh
> 📄 **Code ví dụ:** [`examples/06-vi-du-1-thong-tin-trang-hoan-chinh.js`](examples/06-vi-du-1-thong-tin-trang-hoan-chinh.js)

### Ví dụ 2: Redirect bằng location
> 📄 **Code ví dụ:** [`examples/07-vi-du-2-redirect-bang-location.js`](examples/07-vi-du-2-redirect-bang-location.js)

### Ví dụ 3: Đọc/ghi cookie đầy đủ
> 📄 **Code ví dụ:** [`examples/08-vi-du-3-oc-ghi-cookie-ay-u.js`](examples/08-vi-du-3-oc-ghi-cookie-ay-u.js)

### Ví dụ 4: Dynamic page title với notification count
> 📄 **Code ví dụ:** [`examples/09-vi-du-4-dynamic-page-title-voi-notification.js`](examples/09-vi-du-4-dynamic-page-title-voi-notification.js)

### Ví dụ 5: Referrer-based content
> 📄 **Code ví dụ:** [`examples/10-vi-du-5-referrer-based-content.js`](examples/10-vi-du-5-referrer-based-content.js)

### Ví dụ 6: Check page state on unload
> 📄 **Code ví dụ:** [`examples/11-vi-du-6-check-page-state-on-unload.js`](examples/11-vi-du-6-check-page-state-on-unload.js)

> **Tóm gọn 1 câu:** Metadata của `document` là "hồ sơ cá nhân" của trang — đọc để biết nó là ai, ghi (nơi cho phép) để đổi hành vi tức thì.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/1_dom-api/` — Document basics and root elements.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/3_element/` — element selection after knowing document.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — `beforeunload` event usage.
- File tham khảo: `2.Dom-object.js` — chạy trực tiếp trong Console.
