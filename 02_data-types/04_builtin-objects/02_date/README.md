# Built-in: Date — [Level: Beginner]

## 🔑 Khái niệm cốt lõi

**`Date`** là built-in object biểu diễn **một khoảnh khắc thời gian** (timestamp — số mili giây từ 1970-01-01 UTC, gọi là **epoch**). Ví von: `Date` không "nhớ" ngày tháng như lịch treo tường — nó chỉ nhớ **một con số** đếm từ một mốc cố định, giống như đồng hồ bấm giây chỉ đếm từ lúc bạn nhấn nút. Tất cả logic thời gian đều nên nói bằng `Date`, vì JS engine xử lý múi giờ, leap year, DST... hộ bạn.

### Cách hoạt động nội bộ

Mục này "lật tấm vải" xem bên trong Date là gì — hiểu được một chi tiết duy nhất (Date chỉ là một con số) thì mọi hành vi kỳ lạ của Date đều hợp lý.

Bên trong, một Date object chỉ lưu **duy nhất một giá trị**: số nguyên `[[DateValue]]` đếm miliseconds từ epoch UTC. Mọi getter/setter (`getFullYear`, `setHours`...) chỉ là **phép biến đổi** giá trị này theo múi giờ local hoặc UTC. Đây là lý do:

- `new Date()` và `new Date(Date.now())` tương đương.
- So sánh thời gian chính xác nhất là so `getTime()` — pure integer comparison.
- Date vượt range ±8.64×10⁹ ms (≈ ±273 năm) sẽ thành `Invalid Date`.

> **Tóm gọn 1 câu:** Date chỉ là một con số mili giây tính từ epoch — mọi thứ khác (năm, tháng, giờ, múi giờ) đều là "lớp áo" biến đổi từ con số đó.

### Tạo Date — 4 cách chính

Mục này là 4 "cửa vào" cho cùng một đích: từ không tham số cho tới từng thành phần ngày giờ.

> 📄 **Code ví dụ:** [`examples/01-tao-date-4-cach-chinh.js`](examples/01-tao-date-4-cach-chinh.js)

### Các phương thức chính

Bảng dưới đây chia method của Date thành 7 nhóm theo công việc: format, lấy timestamp, đọc, ghi, parse — đọc theo nhóm sẽ nhớ nhanh hơn học thuộc từng method.

| Nhóm | Phương thức | Ý nghĩa |
|------|------------|---------|
| **Format** | `toISOString()` | chuỗi ISO 8601 UTC: `"2025-08-30T07:00:00.000Z"` |
| | `toLocaleDateString("vi-VN")` | hiển thị theo locale: `"30/8/2025"` |
| | `toLocaleString()`, `toLocaleTimeString()` | kết hợp ngày + giờ |
| **Timestamp** | `getTime()` / `Date.now()` | ms kể từ epoch |
| **Get (local)** | `getFullYear()`, `getMonth()`, `getDate()`, `getDay()`, `getHours()`, `getMinutes()`, `getSeconds()` | từng thành phần local |
| **Get (UTC)** | `getUTCMonth()`, `getUTCHours()`... | phiên bản UTC |
| **Set** | `setFullYear()`, `setMonth()`, `setDate()`, `setHours()`... | mutate trực tiếp object |
| **Parse** | `Date.parse(str)` | chuỗi → timestamp |

> **Cách đọc bảng này:** cột Nhóm là "ngăn tủ" — tìm theo nhu cầu (định dạng? so sánh? đọc thành phần?) rồi chọn method trong đúng ngăn; nhóm Get có 2 bản local/UTC — mặc định dùng local trừ khi làm API.

## 📐 Cấu trúc nhóm

```
02_data-types/04_builtin-objects/02_date/
├── README.md         ← bài này
├── app.js            ← demo toISOString, getTime
└── index.html
```

## ✅ Điểm mạnh — Tại sao dùng Date native

Mục này bênh vực Date (dù API có clunky): 6 lý do để dùng native trước khi nghĩ tới thư viện.

| # | Điểm mạnh | Lý do |
|---|-----------|-------|
| 1 | **Timestamp chuẩn hóa toàn cầu** | Số ms từ epoch — so sánh/trừ thời gian là integer math, không bug |
| 2 | **`toISOString()` máy đọc được** | Chuẩn ISO 8601 UTC — format lý tưởng cho API, database |
| 3 | **Locale-aware formatting built-in** | `toLocaleDateString("vi-VN")` — không cần thư viện |
| 4 | **`Date.now()` không allocate object** | Fast path cho measurement, cache-busting |
| 5 | **JSON integration** | `JSON.stringify` tự gọi `toJSON()` → ISO string |
| 6 | **DST/leap year handled** | Engine tính ngày 29/2, giờ tiết kiệm ánh sáng đúng chuẩn |

> **Cách đọc bảng này:** 6 dòng đều xoay quanh 2 trụ cột — "con số chuẩn" (timestamp) và "chuỗi chuẩn" (ISO/locale); dòng 6 là lợi ích vô hình nhưng quý nhất: engine lo DST/leap year thay bạn.

> **Tóm gọn 1 câu:** Date native xử lý múi giờ và lịch âm dương kiểu DST hộ bạn miễn phí — mặc định dùng nó, chỉ rước thư viện khi CRUD thời gian phức tạp.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "vùng quất" của Date: 7 bẫy khiến hàng triệu lập trình viên trầy trật — nặng nhất là tháng bắt đầu từ 0 và sự mutability.

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Tháng bắt đầu từ `0`** | `new Date(2024, 1, 1)` là **1 tháng 2**, không phải tháng 1! | Luôn `month - 1` khi dùng numeric constructor |
| 2 | **Date mutable** | `d.setDate(1)` sửa thẳng object gốc | Clone: `new Date(d.getTime())` |
| 3 | **`==`/`===` so sánh reference, không so thời điểm** | `new Date(0) === new Date(0)` → `false` | So `getTime()`: `a.getTime() === b.getTime()` |
| 4 | **Parse chuỗi không chuẩn khác nhau giữa browsers** | `new Date("12/11/2024")` — browser khác có thể khác kết quả | Chỉ dùng ISO format hoặc thư viện |
| 5 | **Chuỗi không có `Z` được hiểu là UTC, không phải local** | `new Date("2024-01-01")` = nửa đêm UTC ≠ nửa đêm VN | Dùng `new Date(2024, 0, 1)` cho local midnight |
| 6 | **`Invalid Date` không throw** | `new Date("abc").getTime()` → `NaN`, im lặng | Check `Number.isNaN(d.getTime())` |
| 7 | **`getDay()` là thứ trong tuần (0=CN), không phải ngày** | `d.getDay()` → 0-6; `d.getDate()` → 1-31 | Nhớ bảng getter |

> **Cách đọc bảng này:** bẫy 1 (tháng = 0) là bẫy "quốc dân" — đọc ngay dòng này trước; bẫy 3–5 liên quan tới so sánh và parse; cột Cách tránh đều là "công thức hộp sẵn".

> 📄 **Code ví dụ:** [`examples/02-bay-thuong-gap-han-che.js`](examples/02-bay-thuong-gap-han-che.js)

> **Tóm gọn 1 câu:** Ba từ khóa để sống sót với Date: **tháng từ 0**, **mutable**, và **so bằng getTime()** — nắm được ba cái này là tránh được 90% bug thời gian.

## 💡 Khi nào dùng — Tình huống thực tế

Mục này liệt kê 7 tình huống thời gian đời thường — hiển thị bài đăng, countdown, đo hiệu năng đều ở đây.

1. **Hiển thị "đăng lúc: ..."** — `new Date(post.createdAt).toLocaleString("vi-VN")`.
2. **Tính tuổi / thời gian trước** — `(Date.now() - createdAt) / 86400000` ra số ngày.
3. **Countdown timer** — `deadline.getTime() - Date.now()` trong `setInterval`.
4. **Cache-busting URL** — `?t=${Date.now()}` chặn browser cache.
5. **Đo hiệu năng** — `const t0 = Date.now(); ...; console.log(Date.now() - t0)`.
6. **Date range picker** — validate `start <= end` bằng timestamp comparison.
7. **Scheduling/cron logic** — so `getHours()`, `getDay()` với điều kiện.

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

6 ví dụ đi từ "tạo và đọc" tới "pattern hoàn chỉnh" — ví dụ 6 (countdown timer) là đích đến của bài này.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | Tạo và đọc Date | Khởi tạo Date và đọc các thành phần ngày/giờ | [📄 `03-...date.js`](examples/03-vi-du-1-tao-va-oc-date.js) |
| 2 | Date từ các nguồn khác nhau | Tạo Date từ timestamp, chuỗi ISO, các tham số rời | [📄 `04-...khac.js`](examples/04-vi-du-2-date-tu-cac-nguon-khac.js) |
| 3 | Tính chênh lệch — đúng cách | Tính khoảng cách giữa 2 Date bằng timestamp | [📄 `05-...cach.js`](examples/05-vi-du-3-tinh-chenh-lech-ung-cach.js) |
| 4 | Clone và add ngày — tránh mutate | Clone Date trước khi cộng/trừ ngày để không sửa object gốc | [📄 `06-...ranh.js`](examples/06-vi-du-4-clone-va-add-ngay-tranh.js) |
| 5 | So sánh và sorting dates | So sánh và sắp xếp mảng Date đúng cách | [📄 `07-...ates.js`](examples/07-vi-du-5-so-sanh-va-sorting-dates.js) |
| 6 | Countdown timer — pattern hoàn chỉnh | Pattern countdown timer đầy đủ với setInterval | [📄 `08-...hinh.js`](examples/08-vi-du-6-countdown-timer-pattern-hoan-chinh.js) |

## 🔬 So sánh với alternatives

Mục này cho thấy Date không cô đơn: 5 lựa chọn thay thế xếp từ native cho tới Temporal — tương lai của thời gian trong JS.

| Thư viện | Ưu điểm | Nhược điểm | Phù hợp khi |
|----------|---------|------------|-------------|
| **Native Date** | Zero dependency, có mọi nơi | API clunky, mutable, month 0-indexed | Timestamps, format đơn giản |
| **date-fns** | Immutable, tree-shakeable, hàm thuần | Nhiều import lẻ | Dự án vừa/lớn, timezone VN |
| **Day.js** | 2KB, API kiểu moment | Plugin cho timezone/customParse | Thay thế moment.js legacy |
| **Luxon** | Intl-first, timezone robust | Bundle ~70KB | Ứng dụng đa timezone |
| **Temporal** (proposal) | Immutable, đúng design, calendar-aware | Chưa có mọi môi trường (Stage 3) | Tương lai thay thế Date |

> **Cách đọc bảng này:** cột "Phù hợp khi" là cột quyết định — native cho việc đơn giản, date-fns/Luxon cho dự án nghiêm túc với timezone; cột Nhược điểm của native Date chính là bản tóm tắt phần Bẫy phía trên.

> **Tóm gọn 1 câu:** Native Date cho việc nhẹ, date-fns cho dự án VN, Temporal là tương lai — chọn theo độ nghiêm túc của bài toán thời gian.

## 📊 Performance & Best Practices

Mục này là 6 quy tắc "làm việc với thời gian như người đi làm" — serialize chuẩn, đo hiệu năng chuẩn, cache formatter.

- **Dùng `Date.now()`** thay `new Date().getTime()` — không allocate object, nhanh hơn trong loop.
- **Luôn serialize bằng `toISOString()`** — API/database nhận UTC, hiển thị convert local ở client.
- **Không parse chuỗi custom bằng `new Date(str)`** — không chuẩn hóa; dùng regex hoặc thư viện.
- **Cache format function** — `new Intl.DateTimeFormat("vi-VN")` reuse thay vì gọi `toLocaleDateString` lặp lại (mỗi lần gọi tạo formatter mới, chậm ~10x).
- **So sánh bằng timestamp** — `a.getTime() === b.getTime()` hoặc `<`, `>` trực tiếp (tự gọi `valueOf`).
- **Đo hiệu năng chính xác hơn** — dùng `performance.now()` (monotonic, sub-ms) thay `Date.now()`.

## 🔗 Liên kết chéo

- Xem thêm: `02_data-types/04_builtin-objects/` — tổng quan built-in objects
- Xem thêm: `02_data-types/04_builtin-objects/01_math/` — Math cho tính toán ngày/giờ
- Xem thêm: `03_data-structures/04_json/` — Date serialize thành ISO string trong JSON
- Xem thêm: `12_asynchronous-javascript/01_event-loop/03_settimeout-setinterval/` — timer cho countdown
- Tài liệu: [MDN — Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
