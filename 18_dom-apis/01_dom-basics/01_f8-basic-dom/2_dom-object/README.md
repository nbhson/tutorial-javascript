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

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`document.URL` có encode `%20` etc** | URL hiển thị dạng encoded thay vì decode | Dùng `document.location.href` cho URL đã decode (readable) |
| 2 | **`document.cookie` chỉ đọc được cookie không có flag `HttpOnly`** | Security restriction — không thể đọc/ghi secure cookies từ JS | Accept giới hạn này; xử lý cookie HttpOnly ở phía server |
| 3 | **`document.lastModified` có thể sai** | Server cache không cập nhật timestamp, hoặc dùng CDN → giá trị cũ | Không tin `lastModified` làm nguồn dữ liệu thời gian thực |
| 4 | **`document.domain` write restricted** | Chỉ được set về domain cấp cao hơn (same origin policy) | Chỉ set `document.domain` trong phạm vi same-origin được phép |
| 5 | **Setting `document.cookie` ghi đè** | Mỗi lần set cookie mới sẽ thêm vào, không merge | Parse old cookies trước nếu muốn update |
| 6 | **`referrer` có thể empty** | Do direct visit, privacy settings, hoặc HTTPS→HTTP downgrade | Xử lý trường hợp referrer rỗng; không phụ thuộc hoàn toàn vào nó |
| 7 | **Cookie size limit ~4KB per cookie, ~20 cookies per domain** | Lưu dữ liệu lớn sẽ bị từ chối/trượt | Chỉ lưu metadata nhỏ trong cookie; dữ liệu lớn để localStorage/server |

## 💡 Khi nào dùng — Tình huống thực tế

1. **Debugging** — log metadata trang khi test (URL, title, referrer, cookie count).
2. **Redirect động** dựa trên điều kiện (user agent, time of day, auth status).
3. **Lấy referrer** để hiển thị "Bạn đang đến từ Google/Facebook...".
4. **Theme/language persistence** — lưu qua cookie, đọc khi load trang.
5. **Dynamic title** — hiển thị notification count: `document.title = \`(${unread}) New Messages\``.
6. **Cache busting** — so sánh `lastModified` với cached version.
7. **SPA route tracking** — log `location.href` changes cho analytics.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Thông tin trang hoàn chỉnh | Thu thập metadata của trang bằng `console.table` | [📄 `06-...chinh.js`](examples/06-vi-du-1-thong-tin-trang-hoan-chinh.js) |
| 2 | Redirect bằng location | Chuyển hướng sau 3s hoặc `location.replace` theo điều kiện | [📄 `07-...location.js`](examples/07-vi-du-2-redirect-bang-location.js) |
| 3 | Đọc/ghi cookie đầy đủ | Helper `setCookie`/`getCookie`/`deleteCookie` với options | [📄 `08-...u.js`](examples/08-vi-du-3-oc-ghi-cookie-ay-u.js) |
| 4 | Dynamic page title với notification count | Hiện số tin chưa đọc trên title, revert khi đọc hết | [📄 `09-...notification.js`](examples/09-vi-du-4-dynamic-page-title-voi-notification.js) |
| 5 | Referrer-based content | Hiển thị nội dung khác nhau theo nguồn referrer | [📄 `10-...content.js`](examples/10-vi-du-5-referrer-based-content.js) |
| 6 | Check page state on unload | Cảnh báo khi rời trang nếu còn thay đổi chưa lưu (`beforeunload`) | [📄 `11-...unload.js`](examples/11-vi-du-6-check-page-state-on-unload.js) |

> **Tóm gọn 1 câu:** Metadata của `document` là "hồ sơ cá nhân" của trang — đọc để biết nó là ai, ghi (nơi cho phép) để đổi hành vi tức thì.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/1_dom-api/` — Document basics and root elements.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/3_element/` — element selection after knowing document.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/12_EventListener/` — `beforeunload` event usage.
- File tham khảo: `2.Dom-object.js` — chạy trực tiếp trong Console.
