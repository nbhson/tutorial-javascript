# Typed Arrays — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

Mục này nói về Typed Array — "chiếc hộp" lưu dữ liệu nhị phân với kiểu cố định. Đọc để hiểu vì sao khi xử lý file, âm thanh hay đồ họa, người ta chọn nó thay vì array thường.

**Typed Array** là các array đặc biệt lưu trữ **dữ liệu nhị phân có kiểu cố định** (integer, float...) thay vì object thông thường. Chúng được xây dựng trên **ArrayBuffer** — vùng bộ nhớ nhị phân thuần túy — giúp thao tác với dữ liệu kích thước lớn (file, audio, image, WebGL) **hiệu quả hơn nhiều** so với array thông thường.

Hãy hình dung: array thường giống kệ hàng để đồ lung tung — mỗi ô chứa được bất cứ thứ gì, nên phải kiểm tra từng ô khi lấy ra. Typed Array thì như khay ice-cube: mọi ô đều cùng kích thước, cùng loại — lấy ô nào cũng biết chính xác bên trong là gì.

### Tại sao Typed Array nhanh hơn Array thông thường?

Array JS thông thường: mỗi phần tử là **object reference** trên heap — cần pointer indirection, GC tracking, boxing/unboxing khi access. Typed Array: **contiguous memory block** — giống C array, compiler JIT optimize thành SIMD instruction. Ví von: array thường là dãy nhà mỗi căn một chủ, phải gõ cửa từng nhà; Typed Array là dãy ghế rạp chiếu phim — xếp liền nhau, đếm số ghế là tới chỗ cần ngồi.

### 10 loại Typed Array phổ biến

| Typed Array | Kiểu dữ liệu | Kích thước (bytes) | Range |
|-------------|-------------|-------------------|-------|
| `Int8Array` | signed 8-bit integer | 1 | -128 đến 127 |
| `Uint8Array` | unsigned 8-bit integer | 1 | 0 đến 255 |
| `Uint8ClampedArray` | unsigned 8-bit, clamp | 1 | 0 đến 255 (clamp) |
| `Int16Array` | signed 16-bit integer | 2 | -32768 đến 32767 |
| `Uint16Array` | unsigned 16-bit integer | 2 | 0 đến 65535 |
| `Int32Array` | signed 32-bit integer | 4 | -2³¹ đến 2³¹-1 |
| `Uint32Array` | unsigned 32-bit integer | 4 | 0 đến 2³²-1 |
| `Float32Array` | IEEE 754 float | 4 | ~±3.4e38 |
| `Float64Array` | IEEE 754 double | 8 | ~±1.8e308 |
| `BigInt64Array` | signed 64-bit BigInt | 8 | -2⁶³ đến 2⁶³-1 |
| `BigUint64Array` | unsigned 64-bit BigInt | 8 | 0 đến 2⁶⁴-1 |

> **Cách đọc bảng này:** mỗi dòng là một "loại khay" — cột **Kiểu dữ liệu** cho biết ô chứa số âm được hay không (signed/unsigned), cột **Kích thước** là số byte mỗi phần tử chiếm, cột **Range** là giới hạn giá trị. Chọn dòng nào thì phần tử của bạn bị giới hạn trong range dòng đó — vượt là bị cắt cụt hoặc tràn số.

> **Tóm gọn 1 câu:** Typed Array là khay đá có định sẵn từng ô — bộ nhớ gọn, truy cập nhanh, đổi lại không co giãn kiểu như array thường.

### ArrayBuffer — nền tảng bộ nhớ nhị phân

Mục này nói về ArrayBuffer — "miếng đất trống" mà mọi Typed Array đều phải xây trên đó.

> 📄 **Code ví dụ:** [`examples/01-arraybuffer-nen-tang-bo-nho-nhi-phan.js`](examples/01-arraybuffer-nen-tang-bo-nho-nhi-phan.js)

> **Tóm gọn 1 câu:** ArrayBuffer là vùng nhớ thô không đọc ghi trực tiếp được — muốn dùng phải "xây" một Typed Array hoặc DataView lên trên.

### DataView — precise byte-level access

Mục này nói về DataView — công cụ cho phép "đọc từng byte một" với quyền kiểm soát đầy đủ, khi Typed Array thông thường quá cứng nhắc.

> 📄 **Code ví dụ:** [`examples/02-dataview-precise-byte-level-access.js`](examples/02-dataview-precise-byte-level-access.js)

## 📐 Cấu trúc nhóm

Mục này cho bạn biết thư mục của bài gồm những file nào, để bạn biết mở đâu chạy thử.

```
03_data-structures/03_typed-arrays/
├── README.md         ← bài này
└── app.js            ← demo ArrayBuffer/Uint8Array/DataView
    └── index.html
```

## ✅ Điểm mạnh

Mục này tóm tắt những tình huống Typed Array tỏa sáng — đọc để biết lúc nào nên nghĩ tới nó.

- **Hiệu suất cao** — trực tiếp truy cập bộ nhớ nhị phân, không qua object overhead.
- **Bộ nhớ nhỏ gọn** — 1 byte per element (Uint8) so với 16-32 bytes per element (Array).
- **WebGL/Canvas/Image** — API chuẩn yêu cầu TypedArray cho texture, vertex data.
- **File I/O** — `FileReader`, `Blob`, `fetch()` đều return/read TypedArray.
- **Interoperability** — chung bộ nhớ với C/C++ extensions (WebAssembly).
- **Endianness control** — DataView hỗ trợ big/little endian explicit.

## ⚠️ Bẫy thường gặp

| # | Bẫy | Ví dụ | Cách tránh |
|---|-----|-------|-----------|
| 1 | **Length cố định sau khi tạo** | `arr.push(6)` → TypeError | Dùng `slice` hoặc tạo array mới |
| 2 | **`slice` khác `subarray`** | `slice` copy, `subarray` view shared buffer | Hiểu rõ: slice = independent, subarray = view |
| 3 | **Endianness với DataView** | `setInt16(0, 256, true)` vs `false` cho kết quả khác | Always specify endianness explicitly |
| 4 | **Shared buffer giữa views** | Sửa `u8` ảnh hưởng `f32` cùng buffer | Dùng buffer riêng hoặc clone |
| 5 | **`byteOffset` phải aligned với element size** | `new Int16Array(buf, 1)` → TypeError | Offset phải là bội của element size |
| 6 | **TypedArray không JSON-serializable** | `JSON.stringify(u8)` → `{}` | `Array.from(u8)` trước stringify |

> **Cách đọc bảng này:** mỗi dòng là một "cái bẫy" đã ngáng chân người đi trước — đọc cột **Ví dụ** để nhận diện tình huống, cột **Cách tránh** chính là liều thuốc. Khi debug lỗi lạ với dữ liệu nhị phân, quét nhanh bảng này trước.

> **Tóm gọn 1 câu:** Bảng bẫy này giúp bạn đỡ học bằng cách "va đầu": lỗi cố định, tràn số, endian lộn — đều có cách phòng sẵn.

## 💡 Khi nào dùng

Mục này là "la bàn" chọn Typed Array — nếu dự án của bạn nằm trong các trường hợp dưới đây thì nên cân nhắc nó.

- **WebGL rendering** — vertex buffers, texture data.
- **Audio processing** — Web Audio API raw PCM data.
- **Image manipulation** — `ImageData.data` là Uint8ClampedArray.
- **Network binary protocols** — custom binary packet parsing.
- **Large numeric arrays** — scientific computing, simulations.
- **File read/write** — `FileReader.readAsArrayBuffer()`, `Blob`.

## 🎯 Ví dụ minh họa

Mục này là "phòng thí nghiệm" — mỗi ví dụ demo một tình huống thực tế, mở file code kèm theo để chạy thử và tự tay sửa.

| # | Ví dụ | Nội dung | Code |
|---|-------|----------|------|
| 1 | ArrayBuffer + TypedArray basic | Tạo ArrayBuffer và view TypedArray cơ bản trên cùng bộ nhớ | [📄 `03-...asic.js`](examples/03-vi-du-1-arraybuffer-typedarray-basic.js) |
| 2 | DataView — precise byte access | Đọc/ghi từng byte với endianness kiểm soát đầy đủ qua DataView | [📄 `04-...cess.js`](examples/04-vi-du-2-dataview-precise-byte-access.js) |
| 3 | Real use case — image pixel manipulation | Thao tác pixel ảnh thực tế qua Uint8ClampedArray | [📄 `05-...ixel.js`](examples/05-vi-du-3-real-use-case-image-pixel.js) |
| 4 | File read as TypedArray | Đọc file thành ArrayBuffer rồi dùng TypedArray xử lý | [📄 `06-...ray.js`](examples/06-vi-du-4-file-read-as-typedarray.js) |

## 🔬 So sánh với alternatives

Mục này đặt Typed Array cạnh các phương án khác để bạn chọn đúng "đồ nghề" cho từng việc, khỏi lấy búa để mở nắp chai.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|-----------|---------|------------|-------------|
| **TypedArray** | Zero-copy, native binary | Fixed type/length, no JSON | WebGL, audio, file I/O |
| **Plain Array** | Flexible, JSON-serializable | High memory overhead | General purpose |
| **ArrayBuffer + DataView** | Most flexible binary access | Verbose API | Custom binary protocol parsing |
| **Base64 string** | Human-readable, JSON-safe | 33% size overhead | Transmission, storage |

> **Cách đọc bảng này:** đọc theo cột **Phù hợp khi** trước — đó là câu trả lời trực tiếp nhất. Nếu tình huống của bạn khớp một dòng, hãy xem thêm cột **Nhược điểm** của dòng đó để biết cái giá phải trả.

## 📊 Performance & Best Practices

Mục này là danh sách "mẹo vặt của thợ lành nghề" — mỗi dòng một thói quen tốt giúp code chạy nhanh và ít lỗi.

- **Pre-allocate buffer size** — `new ArrayBuffer(expectedBytes)` tránh resize overhead.
- **Use TypedArray constructors** `new Uint8Array(buf, offset, length)` cho view slice — zero-copy.
- **Avoid `slice` on TypedArray** — it copies; use `subarray` cho shared view.
- **Always specify endianness in DataView** — `true` = little-endian, `false` = big-endian.
- **Cache `byteLength`** — không gọi `buffer.byteLength` lặp lại trong hot loop.
- **Don't mix views on same buffer carelessly** — `u8` view and `f32` view share same bytes.
- **TypedArray from existing array** — `new Uint8Array([1,2,3])` auto-copies bytes.

## 🔗 Liên kết chéo

Mục này là "bản chỉ đường" sang các bài liên quan — khi cần đào sâu hơn, đi theo các mũi tên dưới đây.

- Xem thêm: `03_data-structures/01_arrays/` — Array basics
- Xem thêm: `13_working-with-apis/01_fetch/` — fetch returns ArrayBuffer/Blob
- Xem thêm: `21_graphics/04_canvas/` — Canvas ImageData là Uint8ClampedArray
- Tài liệu: [MDN — TypedArray](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray), [MDN — ArrayBuffer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer)
