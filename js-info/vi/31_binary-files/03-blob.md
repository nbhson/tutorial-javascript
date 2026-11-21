# Blob

> Source: [https://javascript.info/blob](https://javascript.info/blob)

<!-- fetched: 2026-09-14 -->

Mục này giới thiệu `Blob` — công cụ bạn cần khi làm việc với file trong trình duyệt: tải lên, tải xuống, hiển thị ảnh.

`ArrayBuffer` và các view là phần của tiêu chuẩn ECMA, tức là thuộc "lõi" JavaScript.

Còn trong trình duyệt, có những đối tượng bậc cao hơn, mô tả trong [File API](https://www.w3.org/TR/FileAPI/), nổi bật nhất là `Blob`.

`Blob` là gì? Hãy hình dung nó như một cái hộp đựng đồ nhị phân, kèm nhãn mác: bên trong có chuỗi `type` tùy chọn (thường là MIME-type — kiểu "hàng gì đây", ví dụ `image/png`), cộng với `blobParts` – dãy các `Blob` khác, chuỗi và `BufferSource`.

![](/article/blob/blob.svg)

Cú pháp constructor như sau:

```
new Blob(blobParts, options);
```

- **`blobParts`** là mảng các giá trị `Blob`/`BufferSource`/`String`.
- **`options`** đối tượng tùy chọn:
  - **`type`** – kiểu `Blob`, thường là MIME-type, ví dụ `image/png`,
  - **`endings`** – có chuyển dấu xuống dòng cho khớp chuẩn của hệ điều hành (`\r\n` hoặc `\n`) không. Mặc định là `"transparent"` (thôi khỏi), hoặc `"native"` (làm giúp tôi).

Ví dụ cụ thể:

```
// tạo Blob từ một chuỗi
let blob = new Blob(["<html>…</html>"], {type: 'text/html'});
// xin lưu ý: đối số đầu tiên phải là mảng [...]
```

```
// tạo Blob từ mảng kiểu và chuỗi
let hello = new Uint8Array([72, 101, 108, 108, 111]); // "Hello" ở dạng nhị phân

let blob = new Blob([hello, ' ', 'world'], {type: 'text/plain'});
```

Cần một "miếng" của Blob? Dùng slice để cắt:

```
blob.slice([byteStart], [byteEnd], [contentType]);
```

- **`byteStart`** – byte bắt đầu, mặc định là 0.
- **`byteEnd`** – byte cuối (không bao gồm, mặc định tới cuối).
- **`contentType`** – `type` của blob mới, mặc định giống blob gốc.

Các đối số hoạt động như `array.slice`, số âm cũng nhận luôn.

Một điểm hay ho: `Blob` không thể thay đổi.

Ta không thể sửa dữ liệu ngay trong một `Blob`, nhưng có thể cắt miếng này, ghép miếng kia thành `Blob` mới, rồi cứ thế mà trộn.

Hành vi này y hệt chuỗi JavaScript: không sửa được từng ký tự, nhưng tạo được chuỗi mới đã "vá lỗi".

> **Tóm gọn 1 câu:** `Blob` là hộp đựng dữ liệu nhị phân kèm nhãn type, không sửa được trực tiếp nhưng cắt ghép thoải mái.

## [Blob dưới dạng URL](#blob-as-url)

Mục này dạy cách biến Blob thành link tải xuống hoặc ảnh hiển thị — thủ tục kinh điển khi xuất file cho người dùng.

Một Blob có thể dùng luôn làm URL cho `<a>`, `<img>` hay các thẻ khác, để trình duyệt hiển thị nội dung của nó.

Nhờ có `type`, ta còn có thể tải lên/tải xuống Blob, và `type` tự động thành `Content-Type` trong các request mạng.

Bắt đầu với ví dụ đơn giản. Nhấp vào liên kết, bạn sẽ tải về một `Blob` tạo động với nội dung `hello world` dạng file:

```
<!-- thuộc tính download buộc trình duyệt tải xuống thay vì điều hướng -->
<a download="hello.txt" href='#' id="link">Tải xuống</a>

<script>
let blob = new Blob(["Hello, world!"], {type: 'text/plain'});

link.href = URL.createObjectURL(blob);
</script>
```

Ta cũng có thể tạo link hoàn toàn bằng JavaScript rồi "giả vờ nhấp chuột" bằng `link.click()` — thế là download tự chạy.

Đây là mã tương tự, cho người dùng tải về `Blob` tạo động mà chẳng cần HTML nào:

```
let link = document.createElement('a');
link.download = 'hello.txt';

let blob = new Blob(['Hello, world!'], {type: 'text/plain'});

link.href = URL.createObjectURL(blob);

link.click();

URL.revokeObjectURL(link.href);
```

`URL.createObjectURL` nhận một `Blob` và cấp cho nó một URL riêng, dạng `blob:<origin>/<uuid>`.

Giá trị `link.href` trông như thế này:

```
blob:https://javascript.info/1e67e00e-860d-40a5-89ae-6ab0cbee6273
```

Với mỗi URL do `URL.createObjectURL` tạo ra, trình duyệt lưu một cuốn "sổ tra" nội bộ: URL → `Blob`. URL ngắn gọn nhưng vẫn truy cập được Blob.

URL đó (và mọi thứ gắn với nó) chỉ có giá trị trong tài liệu hiện tại, khi nó còn mở. Nó dùng được cho `<img>`, `<a>`, về cơ bản là bất cứ thứ gì cần một URL.

Nhưng có một tác dụng phụ cần biết. Chừng nào sổ tra còn ghi tên Blob, Blob vẫn "ngồi" trong bộ nhớ. Trình duyệt không dám dọn nó đi.

Sổ tra được xóa tự động khi document unload, lúc đó Blob mới được giải phóng. Nhưng nếu app chạy dai dẳng, chuyện đó xảy ra muộn lắm.

**Nên nhớ: tạo một URL là Blob sẽ treo trong bộ nhớ, dù chẳng còn ai cần nó.**

`URL.revokeObjectURL(url)` xóa dòng trong sổ tra nội bộ. Blob được phép dọn đi (nếu không còn tham chiếu nào khác), bộ nhớ được trả về.

Trong ví dụ cuối, ta chỉ dùng Blob một lần để tải xuống tức thì, nên gọi `URL.revokeObjectURL(link.href)` ngay.

Còn ví dụ trước với link HTML để người dùng tự bấm, ta *không* gọi revoke, vì thế sẽ làm hỏng URL. Sau khi revoke, sổ tra xóa mất, URL chết luôn.

> **Tóm gọn 1 câu:** Dùng `URL.createObjectURL` để biến Blob thành link tải xuống, và đừng quên `revokeObjectURL` để trả bộ nhớ.

## [Blob sang base64](#blob-to-base64)

Mục này giới thiệu cách thứ hai để "cài" Blob vào trang: mã hóa base64. Biết cả hai cách, bạn chọn được phương án hợp tình huống.

Thay vì `URL.createObjectURL`, ta có thể đổi một `Blob` thành chuỗi mã hóa base64.

Base64 là gì? Nó là cách gói dữ liệu nhị phân thành chuỗi ký tự "đọc được", an toàn với mã ASCII từ 0 đến 64 — giống gói hàng dễ vỡ vào thùng carton in chữ rõ ràng. Quan trọng hơn: mã hóa này dùng được trong "data-urls".

Một [data url](https://developer.mozilla.org/en-US/docs/Web/http/Data_URIs) có dạng `data:[<mediatype>][;base64],<data>`. Loại url này dùng được ở mọi nơi, ngang hàng với url "thường".

Ví dụ, đây là một hình smiley:

```
<img src="data:image/png;base64,R0lGODlhDAAMAKIFAF5LAP/zxAAAANyuAP/gaP///wAAAAAAACH5BAEAAAUALAAAAAAMAAwAAAMlWLPcGjDKFYi9lxKBOaGcF35DhWHamZUW0K4mAbiwWtuf0uxFAgA7">
```

Trình duyệt giải mã chuỗi và hiển thị hình ảnh: ![](data:image/png;base64,R0lGODlhDAAMAKIFAF5LAP/zxAAAANyuAP/gaP///wAAAAAAACH5BAEAAAUALAAAAAAMAAwAAAMlWLPcGjDKFYi9lxKBOaGcF35DhWHamZUW0K4mAbiwWtuf0uxFAgA7)

Để biến một `Blob` thành base64, ta dùng đối tượng có sẵn `FileReader`. Nó đọc dữ liệu từ Blob ở nhiều định dạng. [Chương tiếp theo](/file) sẽ đào sâu về nó.

Đây là demo tải xuống blob, lần này qua base-64:

```
let link = document.createElement('a');
link.download = 'hello.txt';

let blob = new Blob(['Hello, world!'], {type: 'text/plain'});

let reader = new FileReader();
reader.readAsDataURL(blob); // chuyển đổi blob thành base64 và gọi onload

reader.onload = function() {
  link.href = reader.result; // data url
  link.click();
};
```

Cả hai cách tạo URL cho `Blob` đều dùng tốt. Nhưng thường thì `URL.createObjectURL(blob)` đơn giản và nhanh hơn.

URL.createObjectURL(blob)

- Chúng ta cần revoke chúng nếu quan tâm đến bộ nhớ.
- Truy cập trực tiếp vào blob, không có "encoding/decoding"

Blob sang data url

- Không cần revoke bất cứ thứ gì.
- Hiệu suất và tổn thất bộ nhớ trên các đối tượng `Blob` lớn cho việc encoding.

> **Tóm gọn 1 câu:** Base64 biến Blob thành chuỗi nhét thẳng vào URL, tiện nhưng tốn hiệu năng hơn `createObjectURL`.

## [Hình ảnh sang blob](#image-to-blob)

Mục này dạy cách "chụp" hình ảnh thành Blob. Hữu ích khi bạn cần tải ảnh lên server hoặc cho người dùng tải về.

Ta có thể tạo một `Blob` của hình ảnh, một phần hình ảnh, hay thậm chí ảnh chụp màn hình cả trang.

Mọi thao tác hình ảnh đều đi qua phần tử `<canvas>` — tưởng tượng nó như một tờ giấy vẽ:

1. Vẽ hình ảnh (hoặc một phần của nó) lên canvas bằng [canvas.drawImage](https://developer.mozilla.org/en-US/docs/Web/api/CanvasRenderingContext2D/drawImage).
2. Gọi phương thức canvas [.toBlob(callback, format, quality)](https://developer.mozilla.org/en-US/docs/Web/api/HTMLCanvasElement/toBlob) — nó tạo một `Blob` rồi chạy `callback` khi xong việc.

Trong ví dụ dưới đây, hình ảnh chỉ được sao chép nguyên vẹn, nhưng ta hoàn toàn có thể cắt gọt hoặc biến dạng nó trên canvas trước khi đóng gói thành blob:

```
// lấy bất kỳ hình ảnh nào
let img = document.querySelector('img');

// tạo <canvas> cùng kích thước
let canvas = document.createElement('canvas');
canvas.width = img.clientWidth;
canvas.height = img.clientHeight;

let context = canvas.getContext('2d');

// sao chép hình ảnh vào nó (phương pháp này cho phép cắt hình ảnh)
context.drawImage(img, 0, 0);
// chúng ta có thể context.rotate(), và làm nhiều thứ khác trên canvas

// toBlob là thao tác bất đồng bộ, callback được gọi khi hoàn tất
canvas.toBlob(function(blob) {
  // blob sẵn sàng, tải xuống nó
  let link = document.createElement('a');
  link.download = 'example.png';

  link.href = URL.createObjectURL(blob);
  link.click();

  // xóa tham chiếu blob nội bộ, để trình duyệt giải phóng bộ nhớ từ nó
  URL.revokeObjectURL(link.href);
}, 'image/png');
```

Nếu bạn thích `async/await` hơn là callbacks:

```
let blob = await new Promise(resolve => canvasElem.toBlob(resolve, 'image/png'));
```

Còn muốn chụp màn hình cả trang? Dùng thư viện như <https://github.com/niklasvh/html2canvas>. Nó duyệt trang và vẽ lại lên `<canvas>`. Sau đó lấy `Blob` từ canvas y như trên.

> **Tóm gọn 1 câu:** Vẽ ảnh lên `<canvas>` rồi gọi `toBlob` là cách chuẩn để biến hình ảnh thành Blob tải về.

## [Từ Blob sang ArrayBuffer](#from-blob-to-arraybuffer)

Mục này chỉ cho lối đi ngược: từ Blob về `ArrayBuffer` để "bới" từng byte. Cần nó khi bạn xử lý dữ liệu nhị phân mức thấp.

Constructor `Blob` cho phép tạo blob từ gần như mọi thứ, gồm cả `BufferSource`.

Nhưng nếu cần xử lý cấp thấp, ta lấy `ArrayBuffer` "thô" từ `blob.arrayBuffer()`:

```
// lấy arrayBuffer từ blob
const bufferPromise = await blob.arrayBuffer();

// hoặc
blob.arrayBuffer().then(buffer => /* xử lý ArrayBuffer */);
```

> **Tóm gọn 1 câu:** Gọi `blob.arrayBuffer()` khi cần bóc Blob ra thành ArrayBuffer thô để xử lý từng byte.

## [Từ Blob sang stream](#from-blob-to-stream)

Mục này giải quyết bài toán blob siêu lớn (trên 2 GB). Biết về stream, bạn tránh chết chìm vì hết bộ nhớ.

Khi đọc/ghi một blob lớn hơn `2 GB`, dùng `arrayBuffer` là "đổ cả cái hồn vào chén" — cực tốn bộ nhớ. Lúc này, hãy chuyển blob thành stream.

Stream là gì? Tưởng tượng vòi nước: nước chảy từng phần một, không cần chờ cả bể đầy. Stream cho phép đọc (hoặc ghi) dữ liệu từng mảnh. Nó nằm ngoài phạm vi bài này, nhưng bạn đọc thêm tại <https://developer.mozilla.org/en-US/docs/Web/API/Streams_API>. Streams hợp với dữ liệu phù hợp xử lý từng mảnh.

Phương thức `stream()` của interface `Blob` trả về một `ReadableStream`, đọc vào sẽ ra dữ liệu chứa trong `Blob`.

Sau đó ta đọc từ nó như sau:

```
// lấy readableStream từ blob
const readableStream = blob.stream();
const stream = readableStream.getReader();

while (true) {
  // cho mỗi vòng lặp: value là fragment blob tiếp theo
  let { done, value } = await stream.read();
  if (done) {
    // không còn dữ liệu nào trong stream
    console.log('đã xử lý tất cả blob.');
    break;
  }

   // làm gì đó với phần dữ liệu chúng ta vừa đọc từ blob
  console.log(value);
}
```

> **Tóm gọn 1 câu:** Blob quá to thì dùng `blob.stream()` để đọc từng mảnh, đỡ nuốt trôi bộ nhớ.

## [Tóm tắt](#summary)

Mục này tổng kết toàn bộ: Blob là gì, và nó "kết nối" thế nào với các kiểu dữ liệu nhị phân khác.

Trong khi `ArrayBuffer`, `Uint8Array` và các `BufferSource` khác là "dữ liệu nhị phân" thuần, [Blob](https://www.w3.org/TR/FileAPI/#dfn-Blob) là "dữ liệu nhị phân có dán nhãn type".

Nhờ nhãn mác đó, Blob trở nên cực tiện cho các thao tác tải lên/tải xuống — việc lặp đi lặp lại thường xuyên trong trình duyệt.

Các phương thức gửi request web như [XMLHttpRequest](/xmlhttprequest), [fetch](/fetch) đều làm việc tốt với `Blob` native, cũng như các kiểu nhị phân khác.

Ta còn có thể qua lại giữa `Blob` và các kiểu dữ liệu nhị phân cấp thấp dễ dàng:

- Tạo một `Blob` từ mảng kiểu bằng constructor `new Blob(...)`.
- Lấy lại `ArrayBuffer` từ Blob bằng `blob.arrayBuffer()`, rồi tạo view trên nó để xử lý nhị phân cấp thấp.

Các stream chuyển đổi rất hữu ích khi cần xử lý blob lớn. Bạn có thể dễ dàng tạo một `ReadableStream` từ một blob. Phương thức `stream()` của interface `Blob` trả về một `ReadableStream` mà khi đọc sẽ trả về dữ liệu chứa trong blob.

> **Tóm gọn 1 câu:** Blob là dữ liệu nhị phân có nhãn type, là "cầu nối" thân thiện giữa file trong trình duyệt và các kiểu nhị phân cấp thấp.
