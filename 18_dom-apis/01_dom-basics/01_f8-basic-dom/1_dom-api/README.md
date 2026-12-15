# Bài 1 — DOM API: Einstieg Vào DOM — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

Mục này trả lời câu hỏi nền tảng nhất: "DOM là gì và chạm vào nó từ đâu?" — đọc để có tư duy cây DOM trước khi học các API cụ thể.

**DOM (Document Object Model)** là biểu diễn cây của một tài liệu HTML trong bộ nhớ trình duyệt. Ví von dễ hiểu: DOM như cây gia phả của trang web — mỗi thẻ HTML, mỗi đoạn text, mỗi comment đều là một **thành viên (node)** trong phả hệ. `document` là gateway chính để truy cập DOM từ JavaScript — cửa lớn duy nhất mà mọi truy vấn đều đi qua.

### Cấu trúc cây DOM

```
document                     ← Document Node (nodeType 9)
 └─ <html>                   ← Element Node (nodeType 1)
      ├─ <head>              ← Document.head
      │   └─ <title>...</title>
      └─ <body>              ← Document.body
          ├─ <h1 id="title">Hello</h1>
          └─ <div class="box">
               ├─ Text node: "Content"  (nodeType 3)
               └─ <span>Inline</span>
```

### Các thuộc tính quan trọng trên `document`

Mục này liệt kê những thuộc tính dùng nhiều nhất trên `document` — đọc để biết "cửa sổ" nào nhìn được vào đâu của trang.

| Thuộc tính | Trả về | Mô tả |
|---|---|---|
| `document.documentElement` | `<html>` element | Phần tử root của cây |
| `document.head` | `<head>` element | Đầu trang (meta, link, script) |
| `document.body` | `<body>` element | Thân trang (content hiển thị) |
| `document.title` | string | Tiêu đề trang (đọc/ghi được) |
| `document.URL` | string | URL đầy đủ của trang (encoded) |
| `document.domain` | string | Tên miền (không có path) |
| `document.location` | Location object | Đối tượng Location đầy đủ, gán được để navigate |
| `document.cookie` | string | Cookie của trang (read/write, không có HttpOnly) |
| `document.referrer` | string | URL trang người dùng đến trước đó |
| `document.lastModified` | string | Ngày sửa đổi cuối (UTC) |

> **Cách đọc bảng này:** mỗi dòng là một thuộc tính; cột "Trả về" cho biết bạn nhận được element, string hay object — cột "Mô tả" là phần giải nghĩa; cần tra nhanh thì quét cột trái là đủ.

### Node types trong DOM
| nodeType | Giá trị | Ý nghĩa |
|---|---|---|
| 1 | Element | Thẻ HTML `<div>`, `<p>`, v.v. |
| 3 | Text | Văn bản trong element |
| 8 | Comment | `<!-- comment -->` |
| 9 | Document | Gốc cây DOM |
| 11 | DocumentFragment | Container tạm thời |

> **Cách đọc bảng này:** mỗi dòng là một loại node với mã số riêng — nhớ dòng 1 (Element) và dòng 3 (Text) trước, vì hai loại này chiếm gần hết mọi tình huống thực tế.

## 📐 Cấu trúc / Cú pháp

Mục này đi kèm code ví dụ cho từng nhóm thao tác — đọc để thấy thuộc tính vừa học chạy ra sao trong thực tế.

### Truy cập document properties
> 📄 **Code ví dụ:** [`examples/01-truy-cap-document-properties.js`](examples/01-truy-cap-document-properties.js)

### Kiểm tra null — tránh lỗi phổ biến
> 📄 **Code ví dụ:** [`examples/02-kiem-tra-null-tranh-loi-pho-bien.js`](examples/02-kiem-tra-null-tranh-loi-pho-bien.js)

### Trang information object
> 📄 **Code ví dụ:** [`examples/03-trang-information-object.js`](examples/03-trang-information-object.js)

## ✅ Điểm mạnh

1. **Không cần thư viện** — native browser, hoạt động trên mọi trình duyệt hiện đại.
2. **`getElementById` chạy O(1)** — nhanh nhất trong mọi selector, dùng khi có id.
3. **Cấu trúc cây rõ ràng** — dễ debug qua DevTools (tab Elements), nhìn thấy hierarchy.
4. **Document properties phản ánh real-time** — `document.title`, `document.URL` luôn update theo trạng thái trang.
5. **`document.location` gán được** — redirect trang `location.href = "/new"` đơn giản.
6. **`document.cookie` read/write** — quản lý cookie từ JS (trừ HttpOnly).
7. **`document.referrer` hữu ích** — analytics, back button logic, know where user came from.

## ⚠️ Bẫy thường gặp & Hạn chế

| # | Bẫy | Hiện tượng | Cách tránh |
|---|-----|------------|------------|
| 1 | **`getElementById` trả null nếu không tìm thấy** | Gọi `.xxx` tiếp theo sẽ lỗi "Cannot read properties of null" | Luôn check null trước khi thao tác |
| 2 | **DOM manipulation đồng bộ** | Quá nhiều lần đổi DOM liên tiếp gây reflow/render lại → giật | Batch changes — gộp nhiều thay đổi rồi mới render |
| 3 | **`document` chỉ tồn tại trong browser** | Không có trong Node.js nên code test fail | Dùng `jsdom` thay thế khi test |
| 4 | **`document.URL` có encode `%20`** | URL hiển thị dạng encoded thay vì decode | Dùng `document.location.href` cho URL đã decode |
| 5 | **`document.cookie` không hiện HttpOnly cookies** | Browser chặn đọc cookie HttpOnly (security restriction) | Accept đây là giới hạn bảo mật; đọc cookie đó ở phía server |
| 6 | **`document.lastModified` có thể sai** | Nếu server cache không cập nhật timestamp thì giá trị cũ | Không tin `lastModified` làm nguồn dữ liệu thời gian thực |
| 7 | **DOMContentLoaded vs load** | `document` object tồn tại sớm, nhưng children có thể chưa fully parsed | Dùng `DOMContentLoaded` event để đảm bảo DOM đã sẵn sàng |

## 💡 Khi nào dùng — Tình huống thực tến

1. **Lấy phần tử duy nhất theo id** → dùng `getElementById` (nhanh nhất).
2. **Truy vấn meta info trang** → `document.title`, `document.URL`, `document.cookie`.
3. **Lấy `<body>`, `<head>`, `<html>`** để append/remove children động.
4. **Redirect động** → `document.location.href = "/new-page"`.
5. **Hiển thị "Bạn đang đến từ..."** → `document.referrer`.
6. **Đổi tiêu đề tab** dynamically → `document.title = "New Title"`.
7. **Debug metadata trang** → log `document.URL`, `document.domain`, `document.body.scrollHeight`.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Lấy và kiểm tra các phần tử root | Đọc `documentElement`, `head`, `body` và đổi `document.title` | [📄 `04-...cac.js`](examples/04-vi-du-1-lay-va-kiem-tra-cac.js) |
| 2 | Tránh lỗi null phổ biến | Check null sau `getElementById` trước khi thao tác, có fallback | [📄 `05-...bien.js`](examples/05-vi-du-2-tranh-loi-null-pho-bien.js) |
| 3 | Sử dụng trong thực tế — trang info dashboard | Log thông tin trang: URL, domain, title, kích thước, referrer | [📄 `06-...te.js`](examples/06-vi-du-3-su-dung-trong-thuc-te.js) |
| 4 | Redirect dựa trên điều kiện | Đổi `document.location.href` theo giờ trong ngày | [📄 `07-...kien.js`](examples/07-vi-du-4-redirect-dua-tren-ieu-kien.js) |
| 5 | Set cookie và đọc lại | Ghi cookie `theme` rồi parse lại từ `document.cookie` | [📄 `08-...lai.js`](examples/08-vi-du-5-set-cookie-va-oc-lai.js) |
| 6 | Kiểm tra DOM readiness | Đợi `DOMContentLoaded` và `load` trước khi thao tác DOM | [📄 `09-...ness.js`](examples/09-vi-du-6-kiem-tra-dom-readiness.js) |

> **Tóm gọn 1 câu:** `document` là cánh cửa duy nhất vào cây DOM — nhớ cấu trúc cây và luôn kiểm tra null trước khi dùng là bạn đã vượt qua 80% lỗi DOM của người mới.

## 🔗 Liên kết chéo

- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/2_dom-object/` — chi tiết document properties.
- Xem thêm: `18_dom-apis/01_dom-basics/01_f8-basic-dom/3_element/` — element selection methods.
- Xem thêm: `18_dom-apis/01_dom-basics/02_how-browser-reads-html/` — rendering pipeline.
- File tham khảo: `1.Html-Dom-Dom-Api.js` — mở bằng Live Server, xem Console.
