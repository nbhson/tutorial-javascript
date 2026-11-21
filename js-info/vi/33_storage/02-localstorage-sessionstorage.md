# LocalStorage và sessionStorage

> Source: [https://javascript.info/localstorage](https://javascript.info/localstorage)

<!-- fetched: 2026-09-14 -->

Hãy tưởng tượng trình duyệt của bạn có một cái tủ đồ riêng. Đó chính là web storage: `localStorage` và `sessionStorage`.

Hai "chiếc tủ" này lưu dữ liệu theo cặp key/value — giống danh bạ điện thoại: tên là key, số điện thoại là value.

Điểm hay nhất: dữ liệu không biến mất khi bạn F5 làm mới trang (với `sessionStorage`), thậm chí tắt hẳn trình duyệt rồi mở lại vẫn còn (với `localStorage`). Ta sẽ kiểm chứng ngay sau đây.

"Đã có cookies rồi, cần thêm cái này làm gì?" — Câu hỏi rất hợp lý. Đây là 3 lý do:

- Cookies bị gửi kèm theo *mỗi* request lên server, rất lãng phí. Storage thì không: dữ liệu nằm yên trong trình duyệt. Vì vậy bạn có thể lưu nhiều hơn — đa số trình duyệt cho ít nhất 5 MB (cài đặt được).
- Cookies còn bị server can thiệp qua HTTP header. Storage thì không: mọi thứ chỉ xoay quanh JavaScript, bạn toàn quyền làm chủ.
- Storage gắn với origin. Origin đơn giản là "địa chỉ nhà" của trang web: gồm domain + giao thức + cổng. Ví dụ `https://shop.com` và `http://shop.com` là hai căn nhà khác nhau — hai storage riêng biệt, không nhìn thấy dữ liệu của nhau.

Cả hai đối tượng storage dùng chung một bộ "đồ nghề", giống hai mẫu tủ khác nhau nhưng có cùng kiểu tay nắm:

- `setItem(key, value)` – dán một ghi chú mới lên tủ (lưu cặp key/value).
- `getItem(key)` – đọc ghi chú theo tên.
- `removeItem(key)` – bóc ghi chú đó ra và vứt đi.
- `clear()` – quét sạch cả tủ.
- `key(index)` – hỏi xem ghi chú ở vị trí số `index` tên gì.
- `length` – đếm xem tủ đang có bao nhiêu ghi chú.

Nhìn quen không? Nó giống `Map` ở phần `setItem/getItem/removeItem`, nhưng bonus thêm `key(index)` để truy cập theo vị trí, giống gọi món theo số thứ tự.

> **Tóm gọn 1 câu:** Web storage là tủ đồ của trình duyệt để lưu key/value, nhiều hơn và tiện hơn cookies vì không phiền server.

## [localStorage demo](#localstorage-demo)

Mục này cho bạn thấy `localStorage` "sống" bền thế nào. Biết được điều này, bạn sẽ hiểu vì sao dữ liệu vẫn còn sau khi tắt máy.

Hai tính năng chính của `localStorage`:

- Chia sẻ giữa tất cả các tab và cửa sổ cùng origin — như cả nhà dùng chung một cái tủ.
- Dữ liệu không hết hạn. Tắt trình duyệt, thậm chí khởi động lại hệ điều hành, nó vẫn nằm nguyên đó.

Thử chạy dòng này xem:

```
localStorage.setItem('test', 1);
```

…Rồi đóng/mở trình duyệt lại, hoặc chỉ mở trang đó ở một cửa sổ khác. Dữ liệu vẫn còn nguyên, lấy ra như sau:

```
alert( localStorage.getItem('test') ); // 1
```

Điều kiện duy nhất: phải cùng origin (domain/cổng/giao thức). Còn path của url khác cũng chẳng sao.

Vì `localStorage` là tủ chung của mọi cửa sổ cùng origin, bạn đặt đồ vào tủ ở cửa sổ này thì mở tủ ở cửa sổ khác vẫn thấy.

> **Tóm gọn 1 câu:** `localStorage` là tủ chung của mọi tab cùng origin, và dữ liệu tồn tại vĩnh viễn dù tắt máy.

## [Truy cập kiểu đối tượng](#object-like-access)

Mục này nói về một cách truy cập "tắt" mà bạn có thể gặp trong code cũ. Biết để không ngạc nhiên khi gặp, nhưng nên tránh dùng.

Ngoài `getItem/setItem`, ta còn có thể coi `localStorage` như một đối tượng thường: ghi và đọc key bằng dấu chấm:

```
// set key
localStorage.test = 2;

// get key
alert( localStorage.test ); // 2

// remove key
delete localStorage.test;
```

Cách này tồn tại vì lý do lịch sử. Đa số trường hợp vẫn chạy được, nhưng không nên dùng, vì:

1. Key do người dùng tạo thì có thể là bất cứ chữ gì, ví dụ `length` hoặc `toString` — trùng tên với những thứ có sẵn của `localStorage`. Lúc đó `getItem/setItem` vẫn chạy ngon, còn truy cập kiểu đối tượng thì toang:

   ```
   let key = 'length';
   localStorage[key] = 5; // Error, can't assign length
   ```
2. Có sự kiện `storage` kích hoạt mỗi khi dữ liệu bị sửa. Truy cập kiểu đối tượng thì sự kiện này… im lặng. Ta sẽ gặp sự kiện đó ở phần sau.

> **Tóm gọn 1 câu:** Truy cập `localStorage` như đối tượng thường vẫn chạy nhưng nên né, hãy dùng `getItem/setItem` cho an toàn.

## [Lặp qua các key](#looping-over-keys)

Mục này trả lời câu hỏi: đã biết lấy/đặt/xóa theo key, vậy làm sao lấy *tất cả* các key cùng lúc? Cần nó khi bạn muốn liệt kê hoặc xóa hàng loạt.

Tiếc là các đối tượng storage không cho lặp trực tiếp kiểu `for...of`.

Cách thứ nhất: coi nó như một mảng và lặp qua từng vị trí:

```
for(let i=0; i<localStorage.length; i++) {
  let key = localStorage.key(i);
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

Cách thứ hai: dùng vòng `for...in`, như với đối tượng thường.

Nhưng nó "lụm" luôn cả mấy trường có sẵn mà ta chẳng cần:

```
// bad try
for(let key in localStorage) {
  alert(key); // shows getItem, setItem and other built-in stuff
}
```

…Vì thế phải lọc bớt các trường thừa kế từ prototype bằng `hasOwnProperty`:

```
for(let key in localStorage) {
  if (!localStorage.hasOwnProperty(key)) {
    continue; // skip keys like "setItem", "getItem" etc
  }
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

…Hoặc gọn hơn: lấy danh sách key "riêng" bằng `Object.keys` rồi lặp qua nó:

```
let keys = Object.keys(localStorage);
for(let key of keys) {
  alert(`${key}: ${localStorage.getItem(key)}`);
}
```

Cách cuối chạy được vì `Object.keys` chỉ đếm đồ của chính đối tượng, bỏ qua đồ "mượn" từ prototype — giống như đếm quần áo bạn mua, không đếm đồ mượn của bạn.

> **Tóm gọn 1 câu:** Muốn lấy hết các key trong storage, dùng `Object.keys(localStorage)` là gọn và sạch nhất.

## [Chỉ chuỗi](#strings-only)

Mục này quan trọng lắm: storage chỉ nhét được *chữ* thôi. Biết điều này, bạn tránh được lỗi kiểu "sao lưu ra `[object Object]`".

Cả key lẫn value đều phải là chuỗi.

Nếu bạn thả vào số hay đối tượng, JavaScript tự ép chúng thành chuỗi — đôi khi cho kết quả dở khóc dở cười:

```
localStorage.user = {name: "John"};
alert(localStorage.user); // [object Object]
```

Muốn lưu đối tượng mà không bị "nát", hãy nhờ `JSON` — công cụ đóng gói dữ liệu thành chuỗi:

```
localStorage.user = JSON.stringify({name: "John"});

// sometime later
let user = JSON.parse( localStorage.user );
alert( user.name ); // John
```

Tiện thể, bạn cũng có thể "đóng gói" nguyên cái storage để xem nội dung khi debug:

```
// added formatting options to JSON.stringify to make the object look nicer
alert( JSON.stringify(localStorage, null, 2) );
```

> **Tóm gọn 1 câu:** Storage chỉ nhận chuỗi, nên muốn lưu đối tượng thì phải `JSON.stringify` trước và `JSON.parse` sau.

## [sessionStorage](#sessionstorage)

Mục này giới thiệu "người em út" `sessionStorage`. Dùng đúng chỗ, bạn tránh được bối rối vì dữ liệu "mất tiêu" khi đổi tab.

`sessionStorage` dùng ít hơn `localStorage`. API thì y hệt, nhưng bị kẹt nhiều giới hạn hơn:

- `sessionStorage` chỉ tồn tại trong tab hiện tại.
  - Mở tab khác cùng trang? Storage khác, không dùng chung.
  - Nhưng các iframe trong cùng tab thì chia sẻ với nhau (miễn cùng origin).
- Làm mới trang (F5) thì dữ liệu vẫn còn. Nhưng đóng tab là mất sạch — như tờ giấy nháp mà bạn vò bỏ lúc rời bàn.

Xem thực tế cho dễ hiểu.

Chạy dòng này…

```
sessionStorage.setItem('test', 1);
```

…rồi làm mới trang. Dữ liệu vẫn đó:

```
alert( sessionStorage.getItem('test') ); // after refresh: 1
```

…Nhưng mở cùng trang ở tab khác và chạy lại, kết quả là `null` — nghĩa là "chẳng tìm thấy gì cả".

Bởi vì `sessionStorage` không chỉ gắn với origin, mà còn gắn với cả tab. Đây là lý do nó ít được dùng.

> **Tóm gọn 1 câu:** `sessionStorage` chỉ sống trong một tab: F5 vẫn còn, đóng tab là mất.

## [Sự kiện storage](#storage-event)

Mục này thú vị nhất: hai tab có thể "nói chuyện" với nhau qua sự kiện `storage`. Cần nó khi bạn muốn các tab cập nhật đồng bộ theo thời gian thực.

Mỗi khi dữ liệu trong `localStorage` hoặc `sessionStorage` được cập nhật, sự kiện [storage](https://html.spec.whatwg.org/multipage/webstorage.html#the-storageevent-interface) sẽ kêu "chuông" kèm theo thông tin:

- `key` – key nào bị thay đổi (`null` nếu `.clear()` được gọi).
- `oldValue` – giá trị cũ (`null` nếu key mới thêm vào).
- `newValue` – giá trị mới (`null` nếu key bị xóa).
- `url` – url của trang nơi thay đổi xảy ra.
- `storageArea` – đối tượng `localStorage` hoặc `sessionStorage` bị sửa.

Điểm quan trọng nhất: sự kiện vang lên ở *mọi* `window` truy cập được storage đó, *trừ* chính window đã gây ra thay đổi.

Giải thích cho dễ hình dung:

Tưởng tượng bạn mở cùng một trang web ở hai cửa sổ. Tất nhiên `localStorage` được dùng chung.

Mở trang này ở hai cửa sổ để thử mã bên dưới là hợp lý nhất.

Cả hai cửa sổ cùng lắng nghe `window.onstorage`. Lúc đó, mỗi cửa sổ sẽ phản ứng với những thay đổi do cửa sổ kia tạo ra.

```
// triggers on updates made to the same storage from other documents
window.onstorage = event => { // can also use window.addEventListener('storage', event => {
  if (event.key != 'now') return;
  alert(event.key + ':' + event.newValue + " at " + event.url);
};

localStorage.setItem('now', Date.now());
```

Lưu ý nhỏ: sự kiện còn mang `event.url` — url của trang đã cập nhật dữ liệu.

Ngoài ra, `event.storageArea` chứa chính đối tượng storage bị sửa — chung cho cả `sessionStorage` lẫn `localStorage`. Ta hoàn toàn có thể ghi gì đó ngược lại vào nó, để "đáp lễ" thay đổi.

**Đây chính là cách các cửa sổ cùng origin gửi tin nhắn cho nhau.**

Trình duyệt hiện đại còn có [Broadcast channel API](https://developer.mozilla.org/en-US/docs/Web/api/Broadcast_Channel_API) — API riêng cho chuyện trò chuyện giữa các cửa sổ cùng origin. Đầy đủ tính năng hơn nhưng chưa được hỗ trợ rộng rãi. May thay, có các thư viện polyfill dựng API đó trên nền `localStorage`, giúp nó chạy được ở khắp nơi.

> **Tóm gọn 1 câu:** Sự kiện `storage` kêu ở mọi tab cùng origin *trừ tab gây ra thay đổi* — đó chính là kênh nhắn tin giữa các tab.

## [Tóm tắt](#summary)

Mục này gói lại mọi thứ về web storage để bạn tra nhanh khi cần.

Các đối tượng web storage `localStorage` và `sessionStorage` cho phép lưu trữ các cặp key/value trong trình duyệt.

- Cả `key` và `value` đều phải là chuỗi.
- Giới hạn là 5mb+, tùy trình duyệt.
- Dữ liệu không hết hạn.
- Dữ liệu gắn với origin (domain/cổng/giao thức).

So sánh hai "chiếc tủ":

| `localStorage` | `sessionStorage` |
| --- | --- |
| Chia sẻ giữa tất cả tab và cửa sổ cùng origin | Hiển thị trong một tab trình duyệt, bao gồm cả iframe từ cùng origin |
| Sống sót khi khởi động lại trình duyệt | Sống sót khi làm mới trang (nhưng không khi đóng tab) |

> **Cách đọc bảng này:** Mỗi hàng là một tính năng. Cột trái cho biết `localStorage` hành xử thế nào, cột phải cho biết `sessionStorage` hành xử thế nào với tính năng đó.

API:

- `setItem(key, value)` – lưu cặp key/value.
- `getItem(key)` – lấy giá trị theo key.
- `removeItem(key)` – xóa key cùng giá trị của nó.
- `clear()` – xóa mọi thứ.
- `key(index)` – lấy key số `index`.
- `length` – số lượng mục đã lưu.
- Dùng `Object.keys` để lấy tất cả các keys.
- Chúng ta truy cập keys như thuộc tính của đối tượng, trong trường hợp đó sự kiện `storage` không kích hoạt.

Sự kiện storage:

- Kích hoạt với các gọi `setItem`, `removeItem`, `clear`.
- Chứa tất cả dữ liệu về thao tác (`key/oldValue/newValue`), `url` của tài liệu và đối tượng storage `storageArea`.
- Kích hoạt trên tất cả các đối tượng `window` có quyền truy cập storage, trừ đối tượng đã tạo ra nó (trong tab với `sessionStorage`, toàn cục với `localStorage`).

> **Tóm gọn 1 câu:** Web storage lưu key/value dạng chuỗi gắn với origin; `localStorage` bền vĩnh viễn và dùng chung mọi tab, `sessionStorage` chỉ sống trong một tab.

---

---

## Bài tập

## [Bài tập](#tasks)

Mục này là bài tập thực hành — tự tay làm sẽ nhớ lâu hơn hẳn đọc lý thuyết.

> **Tóm gọn 1 câu:** Phần này là bài tập luyện dùng `localStorage` trong tình huống thực tế.

### [Tự động lưu trường form](#autosave-a-form-field)

Đề bài: tạo một ô `textarea` biết "tự lưu" mỗi khi bạn gõ chữ thay đổi.

Nhờ vậy, nếu người dùng lỡ tay đóng trang rồi mở lại, phần chữ đang viết dở vẫn nằm nguyên — như bản nháp bạn để sẵn trong ngăn kéo.

Như thế này:

[Mở sandbox cho bài tập.](https://plnkr.co/edit/Qib2uOppF9MWGXW5?p=preview)

solution

[Mở lời giải trong sandbox.](https://plnkr.co/edit/tJq9Clang0uVVLTH?p=preview)

> **Tóm gọn 1 câu:** Bài tập luyện cách dùng `localStorage` để tự động lưu dữ liệu form mỗi khi thay đổi.
