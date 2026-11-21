# IndexedDB

> Source: [https://javascript.info/indexeddb](https://javascript.info/indexeddb)

<!-- fetched: 2026-09-14 -->

IndexedDB là cơ sở dữ liệu tích hợp sẵn trong trình duyệt, mạnh hơn nhiều so với `localStorage`. Nếu `localStorage` giống chiếc hộp nhỏ đựng vài món đồ dưới gầm giường, thì IndexedDB là cả một cái tủ hồ sơ thật thụ.

Nó mạnh ở những điểm sau:

- Lưu được gần như mọi loại giá trị theo keys, hỗ trợ nhiều loại key khác nhau.
- Có transaction để đảm bảo độ tin cậy — cứ nghĩ đến "biên lai" khi đi mua hàng.
- Truy vấn được theo khoảng key và index.
- Chứa được lượng dữ liệu lớn hơn `localStorage` rất nhiều.

Sức mạnh đó thường là quá mức cần thiết cho các ứng dụng client-server truyền thống. IndexedDB được dành cho các ứng dụng offline, kết hợp với ServiceWorkers và các công nghệ khác.

Giao diện native của IndexedDB, được mô tả trong đặc tả <https://www.w3.org/TR/IndexedDB>, dựa trên sự kiện. Nghĩa là bạn ra lệnh xong rồi chờ "tiếng chuông" (`success`/`error`) reo lên.

Chúng ta cũng có thể dùng `async/await` với sự trợ giúp của wrapper dựa trên Promise, như <https://github.com/jakearchibald/idb>. Nếu sự kiện giống như đứng canh nồi cơm và thỉnh thoảng xốc nắp, thì `await` giống như đặt đồ ăn giao tận nhà rồi đợi chuông reo. Wrapper khá tiện, nhưng không hoàn hảo, không thể thay thế sự kiện trong mọi trường hợp. Vì vậy chúng ta học sự kiện trước, rồi khi đã hiểu rõ IndexedDB mới dùng wrapper.

Dữ liệu ở đâu?

Về mặt kỹ thuật, dữ liệu thường được lưu trong thư mục home của khách truy cập, cùng với cài đặt trình duyệt, extension, v.v. Cứ coi nó như một ngăn hồ sơ riêng trong "tủ" của trình duyệt.

Các trình duyệt khác nhau và người dùng ở cấp hệ điều hành khác nhau có mỗi storage độc lập của riêng họ. Kho của Chrome không nhìn thấy kho của Firefox.

> **Tóm gọn 1 câu:** IndexedDB là "tủ hồ sơ" mạnh mẽ ngay trong trình duyệt, dữ liệu nằm riêng cho từng trình duyệt và từng người dùng.

## [Mở cơ sở dữ liệu](#open-database)

Mục này nói về bước đầu tiên để làm việc với IndexedDB: `open`, tức là kết nối với cơ sở dữ liệu. Giống như khai với bảo vệ: "Tôi cần vào kho tên X, phiên bản Y."

Cú pháp:

```
let openRequest = indexedDB.open(name, version);
```

- `name` – một chuỗi, tên cơ sở dữ liệu.
- `version` – phiên bản số nguyên dương, mặc định là `1` (giải thích bên dưới).

Chúng ta có thể tạo nhiều cơ sở dữ liệu với các tên khác nhau. Nhưng tất cả đều nằm trong origin hiện tại (domain/giao thức/cổng). Các trang web khác nhau không thể đụng vào kho của nhau, giống như mỗi nhà có chìa khóa riêng.

Lời gọi trả về đối tượng `openRequest`, chúng ta nên lắng nghe các sự kiện trên nó:

- `success`: cơ sở dữ liệu sẵn sàng, đối tượng "database" nằm trong `openRequest.result`, dùng nó cho các lời gọi tiếp theo.
- `error`: mở thất bại.
- `upgradeneeded`: cơ sở dữ liệu sẵn sàng, nhưng phiên bản của nó đã lỗi thời (xem bên dưới).

**IndexedDB có cơ chế "phiên bản hóa schema" tích hợp sẵn, không có trong các cơ sở dữ liệu phía server.**

Khác với cơ sở dữ liệu phía server, IndexedDB nằm ở phía client, dữ liệu được lưu trong trình duyệt của người dùng. Vì vậy chúng ta, là lập trình viên, không thể "ghé nhà sửa đồ" bất cứ lúc nào. Khi phát hành phiên bản mới của ứng dụng mà người dùng truy cập lại trang web, chúng ta có thể cần cập nhật cơ sở dữ liệu của họ.

Hãy nghĩ như thế này: phiên bản mới của app giống đợt cải tạo nhà. Cần một giấy phép nâng cấp trước khi đập tường.

Nếu phiên bản cơ sở dữ liệu cục bộ nhỏ hơn phiên bản được chỉ định trong `open`, sự kiện đặc biệt `upgradeneeded` được kích hoạt. Trong đó, chúng ta so sánh phiên bản và nâng cấp cấu trúc dữ liệu theo nhu cầu.

Sự kiện `upgradeneeded` cũng kích hoạt khi cơ sở dữ liệu chưa tồn tại (về mặt kỹ thuật, phiên bản của nó là `0`). Đó là lúc để thực hiện khởi tạo.

Giả sử chúng ta đã phát hành phiên bản đầu tiên của ứng dụng.

Sau đó chúng ta có thể mở cơ sở dữ liệu với phiên bản `1` và thực hiện khởi tạo trong handler `upgradeneeded` như sau:

```
let openRequest = indexedDB.open("store", 1);

openRequest.onupgradeneeded = function() {
  // triggers if the client had no database
  // ...perform initialization...
};

openRequest.onerror = function() {
  console.error("Error", openRequest.error);
};

openRequest.onsuccess = function() {
  let db = openRequest.result;
  // continue working with database using db object
};
```

Rồi, sau đó, chúng ta phát hành phiên bản thứ 2.

Chúng ta mở nó với phiên bản `2` và thực hiện nâng cấp như sau:

```
let openRequest = indexedDB.open("store", 2);

openRequest.onupgradeneeded = function(event) {
  // the existing database version is less than 2 (or it doesn't exist)
  let db = openRequest.result;
  switch(event.oldVersion) { // existing db version
    case 0:
      // version 0 means that the client had no database
      // perform initialization
    case 1:
      // client had version 1
      // update
  }
};
```

Vui lòng lưu ý: phiên bản hiện tại của chúng ta là `2`, nên handler `onupgradeneeded` có nhánh mã cho phiên bản `0` (người dùng truy cập lần đầu, chưa có cơ sở dữ liệu) và cho phiên bản `1` (nâng cấp từ bản cũ).

Và chỉ khi handler `onupgradeneeded` kết thúc không có lỗi, `openRequest.onsuccess` mới kích hoạt. Khi đó cơ sở dữ liệu được coi là đã mở thành công.

Để xóa cơ sở dữ liệu:

```
let deleteRequest = indexedDB.deleteDatabase(name)
// deleteRequest.onsuccess/onerror tracks the result
```

Không thể mở cơ sở dữ liệu bằng phiên bản cũ hơn của lời gọi open

Nếu cơ sở dữ liệu của người dùng hiện có phiên bản cao hơn so với trong lời gọi `open`, đó là lỗi. Ví dụ: phiên bản DB hiện có là `3`, mà chúng ta cố `open(...2)`, thì `openRequest.onerror` kích hoạt.

Trường hợp này hiếm gặp nhưng vẫn có thể xảy ra. Ví dụ: khách truy cập tải mã JavaScript cũ từ bộ đệm proxy. Mã cũ nhưng cơ sở dữ liệu của anh ta lại mới, giống như mang bản đồ khu phố cũ đến một khu phố đã xây lại.

Để bảo vệ khỏi lỗi, chúng ta nên kiểm tra `db.version` và đề xuất tải lại trang. Đồng thời dùng HTTP caching headers phù hợp để tránh tải mã cũ, thì sẽ không bao giờ gặp những vấn đề như vậy.

> **Tóm gọn 1 câu:** Không thể mở DB với phiên bản thấp hơn bản hiện có — sẽ báo lỗi; kiểm tra `db.version` và tải lại trang nếu cần.

### [Vấn đề cập nhật song song](#parallel-update-problem)

Mục này nói về một rắc rối nhỏ liên quan đến phiên bản hóa: hai tab cùng mở một cơ sở dữ liệu.

Giả sử:

1. Khách truy cập mở trang web của chúng ta trong tab trình duyệt, với phiên bản cơ sở dữ liệu `1`.
2. Sau đó chúng ta triển khai bản cập nhật, mã của chúng ta mới hơn.
3. Và rồi cùng khách truy cập đó mở trang web trong một tab khác.

Giờ đây có một tab đang giữ kết nối tới DB phiên bản `1`, trong khi tab thứ hai cố nâng cấp nó lên phiên bản `2` trong handler `upgradeneeded` của mình.

Vấn đề: cơ sở dữ liệu được chia sẻ giữa hai tab, vì chúng cùng trang web, cùng origin. Nó không thể vừa là phiên bản `1` vừa là phiên bản `2`. Giống như một căn phòng không thể vừa sơn màu xanh vừa sơn màu đỏ. Để nâng cấp lên phiên bản `2`, tất cả các kết nối tới phiên bản 1 phải được đóng, kể cả kết nối trong tab đầu tiên.

Để tổ chức điều đó, sự kiện `versionchange` kích hoạt trên đối tượng cơ sở dữ liệu "lỗi thời". Nó giống chuông báo: "Nhà sắp được sửa, mời bạn ra ngoài". Chúng ta nên lắng nghe nó và đóng kết nối cơ sở dữ liệu cũ (và có thể đề xuất tải lại trang, để tải mã đã cập nhật).

Nếu chúng ta không lắng nghe sự kiện `versionchange` và không đóng kết nối cũ, kết nối mới thứ hai sẽ không được tạo. Đối tượng `openRequest` sẽ phát sự kiện `blocked` thay vì `success`. Tab thứ hai sẽ không hoạt động.

Dưới đây là mã xử lý đúng việc nâng cấp song song. Nó cài đặt handler `onversionchange`, kích hoạt nếu kết nối cơ sở dữ liệu hiện tại trở nên lỗi thời (phiên bản db được cập nhật ở nơi khác) và đóng kết nối.

```
let openRequest = indexedDB.open("store", 2);

openRequest.onupgradeneeded = ...;
openRequest.onerror = ...;

openRequest.onsuccess = function() {
  let db = openRequest.result;

  db.onversionchange = function() {
    db.close();
    alert("Database is outdated, please reload the page.")
  };

  // ...the db is ready, use it...
};

openRequest.onblocked = function() {
  // this event shouldn't trigger if we handle onversionchange correctly

  // it means that there's another open connection to the same database
  // and it wasn't closed after db.onversionchange triggered for it
};
```

…Nói cách khác, ở đây chúng ta làm hai điều:

1. Lắng nghe `db.onversionchange` — nó thông báo về nỗ lực cập nhật song song, khi phiên bản cơ sở dữ liệu hiện tại trở nên lỗi thời.
2. Lắng nghe `openRequest.onblocked` — nó thông báo về tình huống ngược lại: có một kết nối tới phiên bản lỗi thời ở nơi khác mà không chịu đóng, nên kết nối mới hơn không thể được tạo.

Chúng ta có thể xử lý mượt mà hơn trong `db.onversionchange`: nhắc khách truy cập lưu dữ liệu trước khi kết nối được đóng, vân vân.

Hoặc, một cách tiếp cận khác: không đóng cơ sở dữ liệu trong `db.onversionchange`. Thay vào đó, dùng handler `onblocked` (trong tab mới) để cảnh báo khách truy cập rằng phiên bản mới hơn không thể được tải cho đến khi họ đóng các tab khác.

Những xung đột cập nhật này hiếm khi xảy ra. Nhưng chúng ta nên ít nhất có một handler `onblocked`, để script của mình không chết một cách lặng lẽ.

> **Tóm gọn 1 câu:** Khi mở cơ sở dữ liệu, hãy lắng nghe `upgradeneeded` để tạo/nâng cấp cấu trúc, và xử lý `versionchange`/`blocked` để hai tab không giành giật phiên bản với nhau.

## [Object store](#object-store)

Mục này giới thiệu nơi dữ liệu thực sự nằm trong IndexedDB. Hiểu được nó, bạn mới biết đặt đồ vào đâu và lấy đồ từ đâu.

Để lưu thứ gì đó trong IndexedDB, chúng ta cần một *object store*.

Object store là khái niệm cốt lõi của IndexedDB. Hãy hình dung nó như một ngăn kéo tủ hồ sơ: dữ liệu nằm ở đó, sắp theo nhãn (key). Đối ứng trong các cơ sở dữ liệu khác được gọi là "tables" hoặc "collections". Một cơ sở dữ liệu có thể có nhiều store: một cho người dùng, một khác cho hàng hóa, v.v.

Mặc dù được đặt tên là "object store", các primitive cũng có thể được lưu trữ.

**Chúng ta có thể lưu hầu như bất kỳ giá trị nào, bao gồm cả các đối tượng phức tạp.**

IndexedDB sử dụng [thuật toán serialize chuẩn](https://www.w3.org/TR/html53/infrastructure.html#section-structuredserializeforstorage) để clone-và-lưu đối tượng. Nó giống việc đóng gói đồ cẩn thận trước khi gửi bưu điện: gói lại, rồi đặt vào kho. Nó giống `JSON.stringify`, nhưng mạnh hơn, có khả năng lưu trữ nhiều kiểu dữ liệu hơn.

Một ví dụ về đối tượng không thể lưu: đối tượng có tham chiếu vòng tròn. Những đối tượng như vậy không thể serialize được, giống như một hộp quà mà mình lại nằm bên trong chính nó. `JSON.stringify` cũng thất bại với những đối tượng như vậy.

**Mọi giá trị trong store phải có `key` duy nhất.**

Key phải thuộc một trong các kiểu sau – số, ngày, chuỗi, nhị phân, hoặc mảng. Key giống số căn cước của mỗi món đồ: nhờ nó mà chúng ta tìm/xóa/cập nhật đúng thứ mình cần.

![](/article/indexeddb/indexeddb-structure.svg)

Như chúng ta sẽ thấy ngay, chúng ta có thể cung cấp key khi thêm giá trị vào store, tương tự `localStorage`. Nhưng khi lưu các đối tượng, IndexedDB cho phép đặt một thuộc tính của đối tượng làm key, tiện lợi hơn nhiều. Hoặc chúng ta có thể tự động sinh keys.

Nhưng chúng ta cần tạo object store trước.

Cú pháp để tạo object store:

```
db.createObjectStore(name[, keyOptions]);
```

Vui lòng lưu ý, thao tác này đồng bộ, không cần `await`.

- `name` là tên store, ví dụ `"books"` cho sách,
- `keyOptions` là đối tượng tùy chọn với một trong hai thuộc tính:
  - `keyPath` – đường dẫn đến thuộc tính đối tượng mà IndexedDB sẽ dùng làm key, ví dụ `id`.
  - `autoIncrement` – nếu `true`, key cho đối tượng mới lưu được sinh tự động, như một số thứ tự tăng liên tục. Giống nhân viên kho tự đánh số từng kiện hàng mới.

Nếu chúng ta không cung cấp `keyOptions`, chúng ta sẽ cần cung cấp key rõ ràng sau đó, khi lưu đối tượng. Giống như tự dán nhãn từng món đồ.

Ví dụ, object store này sử dụng thuộc tính `id` làm key:

```
db.createObjectStore('books', {keyPath: 'id'});
```

**Object store chỉ có thể được tạo/sửa đổi khi cập nhật phiên bản DB, trong handler `upgradeneeded`.**

Đó là một hạn chế kỹ thuật. Bên ngoài handler, chúng ta có thể thêm/xóa/cập nhật dữ liệu thoải mái. Nhưng object stores chỉ có thể được tạo/xóa/đổi khi cập nhật phiên bản, giống như chỉ được sắp xếp lại tủ hồ sơ trong đợt cải tạo nhà.

Để thực hiện nâng cấp phiên bản cơ sở dữ liệu, có hai cách tiếp cận chính:

1. Cài đặt các hàm nâng cấp theo từng phiên bản: từ 1 lên 2, từ 2 lên 3, từ 3 lên 4 v.v. Trong `upgradeneeded`, chúng ta so sánh phiên bản (ví dụ: cũ 2, hiện 4) và chạy các nâng cấp từng bước, cho mọi phiên bản trung gian (từ 2 lên 3, rồi từ 3 lên 4).
2. Hoặc chỉ cần xem xét cơ sở dữ liệu: lấy danh sách các object store hiện có như `db.objectStoreNames`. Đối tượng đó là [DOMStringList](https://html.spec.whatwg.org/multipage/common-dom-interfaces.html#domstringlist) cung cấp phương thức `contains(name)` để kiểm tra sự tồn tại. Sau đó chúng ta cập nhật tùy theo thứ gì tồn tại và thứ gì không.

Với các cơ sở dữ liệu nhỏ, phương án thứ hai có thể đơn giản hơn. Giống việc đếm ngăn kéo có sẵn rồi quyết định cần thêm ngăn nào.

Dưới đây là demo của phương pháp thứ hai:

```
let openRequest = indexedDB.open("db", 2);

// create/upgrade the database without version checks
openRequest.onupgradeneeded = function() {
  let db = openRequest.result;
  if (!db.objectStoreNames.contains('books')) { // if there's no "books" store
    db.createObjectStore('books', {keyPath: 'id'}); // create it
  }
};
```

Để xóa một object store:

```
db.deleteObjectStore('books')
```

> **Tóm gọn 1 câu:** Object store là "ngăn kéo" chứa dữ liệu, mỗi giá trị có một key duy nhất, và chỉ được tạo/sửa trong handler `upgradeneeded`.

## [Transactions](#transactions)

Mục này nói về quy tắc vàng khi làm việc với dữ liệu trong IndexedDB: mọi thao tác phải đi qua transaction.

Thuật ngữ "transaction" là thuật ngữ chung, được dùng trong nhiều loại cơ sở dữ liệu.

Transaction là một nhóm các thao tác, phải hoặc tất cả thành công hoặc tất cả thất bại. Giống như đi siêu thị với một đơn hàng: hoặc hoàn tất cả đơn, hoặc bỏ cả giỏ — không có chuyện trả tiền nửa đơn.

Ví dụ, khi một người mua thứ gì đó, chúng ta cần:

1. Trừ tiền khỏi tài khoản của họ.
2. Thêm vật phẩm vào kho của họ.

Sẽ rất tệ nếu chúng ta xong thao tác 1, rồi có sự cố, ví dụ mất điện, và không thể thực hiện thao tác 2. Cả hai nên hoặc thành công (mua hàng hoàn tất, tốt!) hoặc cả hai thất bại (ít nhất người đó giữ được tiền, để họ có thể thử lại).

Transactions có thể đảm bảo điều đó.

**Mọi thao tác dữ liệu trong IndexedDB phải được thực hiện trong một transaction.**

Để bắt đầu một transaction:

```
db.transaction(store[, type]);
```

- `store` là tên store mà transaction sắp truy cập, ví dụ `"books"`. Có thể là mảng tên store nếu chúng ta sắp truy cập nhiều store.
- `type` – loại transaction, một trong:
  - `readonly` – chỉ đọc, mặc định.
  - `readwrite` – được đọc và ghi dữ liệu, nhưng không tạo/xóa/đổi object stores.

Cũng có loại transaction `versionchange`: các transaction như vậy có thể làm mọi thứ, nhưng chúng ta không thể tạo chúng thủ công. IndexedDB tự động tạo transaction `versionchange` khi mở cơ sở dữ liệu, cho handler `upgradeneeded`. Đó là lý do tại sao đó là nơi duy nhất chúng ta có thể cập nhật cấu trúc cơ sở dữ liệu, tạo/xóa object stores.

Tại sao lại có các loại transaction khác nhau?

Hiệu năng là lý do mà transactions cần được gán nhãn `readonly` và `readwrite`.

Nhiều transaction `readonly` có thể truy cập cùng một store song song, như nhiều khách cùng xem hàng trong siêu thị. Transaction `readwrite` thì không được: nó "khóa" store để ghi, như một nhân viên đang kiểm kê thì ai cũng phải đứng chờ. Transaction tiếp theo phải chờ transaction trước hoàn tất trước khi truy cập cùng store.

Sau khi transaction được tạo, chúng ta có thể thêm một mục vào store, như thế này:

```
let transaction = db.transaction("books", "readwrite"); // (1)

// get an object store to operate on it
let books = transaction.objectStore("books"); // (2)

let book = {
  id: 'js',
  price: 10,
  created: new Date()
};

let request = books.add(book); // (3)

request.onsuccess = function() { // (4)
  console.log("Book added to the store", request.result);
};

request.onerror = function() {
  console.log("Error", request.error);
};
```

Về cơ bản có bốn bước:

1. Tạo transaction, nêu rõ tất cả các store mà nó sẽ truy cập, tại `(1)`.
2. Lấy đối tượng store bằng `transaction.objectStore(name)`, tại `(2)`.
3. Thực hiện request tới object store `books.add(book)`, tại `(3)`.
4. …Xử lý request thành công/lỗi `(4)`, sau đó có thể thực hiện các request khác nếu cần, v.v.

Object stores hỗ trợ hai phương thức để lưu giá trị:

- **put(value, [key])**
  Thêm `value` vào store. `key` chỉ được cung cấp nếu object store không có tùy chọn `keyPath` hoặc `autoIncrement`. Nếu đã có giá trị với cùng key, nó sẽ bị thay thế. Hãy nghĩ đến `put` như "đặt đè" lên ô cũ.
- **add(value, [key])**
  Tương tự `put`, nhưng nếu đã có giá trị với cùng key, request thất bại và một lỗi với tên `"ConstraintError"` được tạo ra. `add` "kén chọn": ô đã có đồ là từ chối.

Tương tự việc mở cơ sở dữ liệu, chúng ta có thể gửi một request: `books.add(book)`, rồi chờ các sự kiện `success/error`.

- `request.result` của `add` là key của đối tượng mới.
- Lỗi nằm trong `request.error` (nếu có).

> **Tóm gọn 1 câu:** Mọi thao tác dữ liệu phải nằm trong transaction ("hoặc xong hết, hoặc không"), được tạo bằng `db.transaction`, rồi gửi request lên object store và chờ sự kiện.

## [Tự động commit của transactions](#transactions-autocommit)

Mục này giải thích một điều khiến nhiều người ngạc nhiên: transaction nào cũng tự đóng khi "hết việc", và bạn không có nút bấm để đóng thủ công.

Trong ví dụ trên chúng ta đã bắt đầu transaction và thực hiện request `add`. Nhưng như đã nêu ở trên, một transaction có thể có nhiều request liên kết, tất cả phải hoặc thành công hoặc thất bại. Làm thế nào để đánh dấu transaction hoàn tất, không còn request nào nữa?

Câu trả lời ngắn là: chúng ta không làm vậy.

Trong phiên bản 3.0 tiếp theo của đặc tả, có thể sẽ có cách thủ công để kết thúc transaction, nhưng hiện tại ở phiên bản 2.0 thì chưa có.

**Khi tất cả các request của transaction hoàn tất, và [hàng đợi microtask](/microtask-queue) trống, nó được commit tự động.**

Thường thì, chúng ta có thể giả định rằng transaction được commit khi tất cả request của nó hoàn tất, và mã hiện tại kết thúc. Giống nhân viên quầy đóng sổ ngay khi bạn ngừng đưa yêu cầu.

Vậy, trong ví dụ trên không cần gọi gì đặc biệt để kết thúc transaction.

Nguyên tắc tự động commit có một tác dụng phụ quan trọng. Chúng ta không thể chèn một thao tác bất đồng bộ như `fetch`, `setTimeout` ở giữa một transaction. IndexedDB sẽ không giữ transaction chờ cho đến khi chúng hoàn tất, giống như nhân viên quầy không chịu dừng việc để nghe bạn gọi điện thoại.

Trong mã bên dưới, `request2` ở dòng `(*)` thất bại, vì transaction đã được commit, và không thể thực hiện request nào trong đó nữa:

```
let request1 = books.add(book);

request1.onsuccess = function() {
  fetch('/').then(response => {
    let request2 = books.add(anotherBook); // (*)
    request2.onerror = function() {
      console.log(request2.error.name); // TransactionInactiveError
    };
  });
};
```

Điều đó là vì `fetch` là thao tác bất đồng bộ, một macrotask. Transactions đóng trước khi trình duyệt bắt đầu thực hiện các macrotask.

Những tác giả của đặc tả IndexedDB tin rằng transactions nên tồn tại ngắn. Phần lớn vì lý do hiệu năng.

Cụ thể, các transaction `readwrite` "khóa" các store để ghi. Nếu một phần của ứng dụng khởi tạo `readwrite` trên object store `books`, một phần khác muốn làm tương tự phải chờ: transaction mới "treo" cho đến khi cái đầu tiên hoàn tất. Nếu các transaction mất thời gian dài, cả ứng dụng sẽ ùn tắc như đường một làn bị xe đỗ.

Vậy, làm gì bây giờ?

Trong ví dụ trên chúng ta có thể tạo `db.transaction` mới ngay trước request mới `(*)`.

Nhưng sẽ tốt hơn nữa (nếu muốn giữ các thao tác cùng nhau trong một transaction) là tách biệt các transaction IndexedDB và các thứ bất đồng bộ "khác".

Trước tiên, thực hiện `fetch`, chuẩn bị dữ liệu nếu cần. Sau đó tạo transaction và thực hiện tất cả các request cơ sở dữ liệu, khi đó sẽ hoạt động. Nói đơn giản: đi chợ về hết rồi mới mở kho cất đồ.

Để phát hiện thời điểm hoàn tất thành công, chúng ta có thể lắng nghe sự kiện `transaction.oncomplete`:

```
let transaction = db.transaction("books", "readwrite");

// ...perform operations...

transaction.oncomplete = function() {
  console.log("Transaction is complete");
};
```

Chỉ `complete` đảm bảo rằng transaction được lưu như một thể thống nhất. Các request riêng lẻ có thể thành công, nhưng thao tác ghi cuối cùng vẫn có thể gặp sự cố (ví dụ: lỗi I/O hoặc gì đó).

Để hủy bỏ thủ công transaction, gọi:

```
transaction.abort();
```

Điều đó hủy bỏ tất cả các thay đổi do các request trong đó thực hiện, như xé đơn hàng, và kích hoạt sự kiện `transaction.onabort`.

> **Tóm gọn 1 câu:** Transaction tự commit khi hết request và mã hiện tại — đừng chèn `fetch`/`setTimeout` vào giữa, và chỉ tin vào sự kiện `complete`.

## [Xử lý lỗi](#error-handling)

Mục này trả lời câu hỏi: request thất bại thì chuyện gì xảy ra với transaction, và làm sao "cứu" nó.

Các request ghi có thể thất bại.

Điều đó dễ hiểu, không chỉ vì lỗi có thể đến từ phía chúng ta, mà còn vì những lý do ngoài lề. Ví dụ, hạn mức storage có thể bị vượt quá, giống như kho đã đầy thì không nhận thêm hàng. Vì vậy chúng ta phải sẵn sàng xử lý trường hợp đó.

**Request thất bại sẽ tự động hủy bỏ transaction, hủy bỏ tất cả các thay đổi của nó.**

Trong một số tình huống, chúng ta có thể muốn xử lý sự cố (ví dụ: thử request khác) mà không hủy bỏ các thay đổi hiện có, rồi tiếp tục transaction. Điều đó hoàn toàn có thể. Handler `request.onerror` có thể ngăn transaction hủy bỏ bằng cách gọi `event.preventDefault()`.

Trong ví dụ bên dưới, một cuốn sách mới được thêm với cùng key (`id`) như cuốn hiện có. Phương thức `store.add` tạo ra `"ConstraintError"` trong trường hợp đó. Chúng ta xử lý nó mà không hủy bỏ transaction:

```
let transaction = db.transaction("books", "readwrite");

let book = { id: 'js', price: 10 };

let request = transaction.objectStore("books").add(book);

request.onerror = function(event) {
  // ConstraintError occurs when an object with the same id already exists
  if (request.error.name == "ConstraintError") {
    console.log("Book with such id already exists"); // handle the error
    event.preventDefault(); // don't abort the transaction
    // use another key for the book?
  } else {
    // unexpected error, can't handle it
    // the transaction will abort
  }
};

transaction.onabort = function() {
  console.log("Error", transaction.error);
};
```

> **Tóm gọn 1 câu:** Request lỗi tự hủy cả transaction; gọi `event.preventDefault()` trong `request.onerror` nếu muốn giữ transaction và tự xử lý.

### [ủy quyền sự kiện](#event-delegation)

Mục này cho biết cách bắt lỗi ở một chỗ duy nhất, thay vì gắn onerror cho từng request.

Liệu chúng ta có cần onerror/onsuccess cho mỗi request? Không phải lúc nào cũng vậy. Chúng ta có thể dùng sự ủy quyền sự kiện thay thế — giống như một tổng đài tiếp nhận khiếu nại duy nhất, thay vì mỗi quầy một đường dây nóng.

**Các sự kiện IndexedDB lan truyền: `request` → `transaction` → `database`.**

Tất cả sự kiện đều là DOM event, có capturing và bubbling. Giống như khiếu nại đi từ nhân viên quầy → quản lý → giám đốc. Thường chỉ dùng giai đoạn bubbling.

Vì vậy chúng ta có thể bắt tất cả các lỗi bằng handler `db.onerror`, để báo cáo hoặc cho các mục đích khác:

```
db.onerror = function(event) {
  let request = event.target; // the request that caused the error

  console.log("Error", request.error);
};
```

…Nhưng nếu lỗi đã được xử lý hoàn toàn thì sao? Trong trường hợp đó chúng ta không muốn báo cáo nó.

Chúng ta có thể dừng sự lan truyền và do đó `db.onerror` bằng cách dùng `event.stopPropagation()` trong `request.onerror`. Giống như quản lý xử lý xong khiếu nại thì không cần chuyển lên tận giám đốc.

```
request.onerror = function(event) {
  if (request.error.name == "ConstraintError") {
    console.log("Book with such id already exists"); // handle the error
    event.preventDefault(); // don't abort the transaction
    event.stopPropagation(); // don't bubble error up, "chew" it
  } else {
    // do nothing
    // transaction will be aborted
    // we can take care of error in transaction.onabort
  }
};
```

> **Tóm gọn 1 câu:** Lỗi request mặc định hủy cả transaction; dùng `event.preventDefault()` để giữ nó, và `stopPropagation()`/`db.onerror` để bắt lỗi tập trung ở một nơi.

## [Tìm kiếm](#searching)

Mục này nói về cách lấy dữ liệu từ store ra. Có hai cách tìm, chọn cách nào tùy thuộc bạn cần tìm theo cái gì.

Có hai loại tìm kiếm chính trong object store:

1. Theo giá trị key hoặc khoảng key. Trong storage "sách" của chúng ta, đó sẽ là giá trị hoặc khoảng giá trị của `book.id`.
2. Theo trường đối tượng khác, ví dụ `book.price`. Điều này yêu cầu một cấu trúc dữ liệu bổ sung, gọi là "index".

> **Tóm gọn 1 câu:** Có hai cách tìm: theo key/khoảng key (trực tiếp trên store) và theo trường khác (cần index).

### [Theo key](#by-key)

Mục đầu tiên: tìm theo key. Đây là cách nhanh nhất, vì store vốn sắp sẵn theo key.

Các phương thức tìm kiếm hỗ trợ cả giá trị key chính xác và các "khoảng giá trị" – các đối tượng [IDBKeyRange](https://www.w3.org/TR/IndexedDB/#keyrange) chỉ định "khoảng key" chấp nhận được. Giống như khi lọc hàng trên trang bán đồ: "giá từ 100k đến 500k".

Các đối tượng `IDBKeyRange` được tạo bằng các lời gọi sau:

- `IDBKeyRange.lowerBound(lower, [open])` nghĩa là: `≥lower` (hoặc `>lower` nếu `open` là true)
- `IDBKeyRange.upperBound(upper, [open])` nghĩa là: `≤upper` (hoặc `<upper` nếu `open` là true)
- `IDBKeyRange.bound(lower, upper, [lowerOpen], [upperOpen])` nghĩa là: giữa `lower` và `upper`. Nếu cờ open là true, key tương ứng không được bao gồm trong khoảng.
- `IDBKeyRange.only(key)` – khoảng chỉ gồm một `key`, ít được dùng.

Chúng ta sẽ thấy các ví dụ thực tế sử dụng chúng ngay sau đây.

Để thực hiện tìm kiếm thực sự, có các phương thức sau. Chúng nhận đối số `query` có thể là key chính xác hoặc key range:

- `store.get(query)` – tìm giá trị đầu tiên theo key hoặc khoảng.
- `store.getAll([query], [count])` – tìm tất cả các giá trị, giới hạn bằng `count` nếu được chỉ định.
- `store.getKey(query)` – tìm key đầu tiên thỏa mãn truy vấn, thường là khoảng.
- `store.getAllKeys([query], [count])` – tìm tất cả các key thỏa mãn truy vấn, thường là khoảng, tối đa `count` nếu được chỉ định.
- `store.count([query])` – lấy tổng số key thỏa mãn truy vấn, thường là khoảng.

Ví dụ, chúng ta có rất nhiều sách trong store. Nhớ rằng trường `id` là key, vì vậy tất cả các phương thức này có thể tìm kiếm theo `id`.

Ví dụ request:

```
// get one book
books.get('js')

// get books with 'css' <= id <= 'html'
books.getAll(IDBKeyRange.bound('css', 'html'))

// get books with id < 'html'
books.getAll(IDBKeyRange.upperBound('html', true))

// get all books
books.getAll()

// get all keys, where id > 'js'
books.getAllKeys(IDBKeyRange.lowerBound('js', true))
```

Object store luôn được sắp xếp

Object store sắp xếp giá trị theo key bên trong, như một kệ sách được xếp ngay ngắn sẵn.

Vì vậy các request trả về nhiều giá trị luôn trả về chúng theo thứ tự key đã sắp xếp.

> **Tóm gọn 1 câu:** Tìm theo key bằng `get/getAll/getKey/getAllKeys/count`, truyền key chính xác hoặc khoảng `IDBKeyRange`; kết quả luôn sắp theo key.

### [Theo trường bằng index](#by-a-field-using-an-index)

Mục này giải quyết nhu cầu ngược lại: tìm theo giá, tên, hay bất kỳ trường nào khác — chứ không phải theo key.

Để tìm kiếm theo các trường đối tượng khác, chúng ta cần tạo một cấu trúc dữ liệu bổ sung gọi là "index".

Index là "phụ kiện" của store theo dõi một trường đối tượng cho trước. Nó giống trang "Mục lục" cuối sách: muốn tìm chủ đề "mèo", nhìn vào mục lục là biết ngay ở trang nào, khỏi lật từng trang. Với mỗi giá trị của trường đó, nó lưu danh sách các key của các đối tượng có giá trị đó. Sẽ có hình ảnh chi tiết hơn bên dưới.

Cú pháp:

```
objectStore.createIndex(name, keyPath, [options]);
```

- **`name`** – tên index,
- **`keyPath`** – đường dẫn đến trường đối tượng mà index nên theo dõi (chúng ta sắp tìm kiếm theo trường đó),
- **`option`** – đối tượng tùy chọn với các thuộc tính:
  - **`unique`** – nếu true, thì chỉ có thể có một đối tượng trong store với giá trị cho trước tại `keyPath`. Index sẽ thực thi điều đó bằng cách tạo lỗi nếu chúng ta cố thêm trùng lặp, như mỗi số điện thoại chỉ được đăng ký một người.
  - **`multiEntry`** – chỉ dùng nếu giá trị tại `keyPath` là mảng. Mặc định, index sẽ coi toàn bộ mảng là key. Nhưng nếu `multiEntry` là true, index sẽ giữ danh sách các đối tượng store cho mỗi giá trị trong mảng đó. Vậy các thành viên mảng trở thành keys của index — như một quyển sách thuộc nhiều thể loại, thì mục lục ghi nó ở cả ba thể loại.

Trong ví dụ của chúng ta, chúng ta lưu các cuốn sách theo key `id`.

Giả sử chúng ta muốn tìm kiếm theo `price`.

Trước tiên, chúng ta cần tạo index. Nó phải được thực hiện trong `upgradeneeded`, giống như object store:

```
openRequest.onupgradeneeded = function() {
  // we must create the index here, in versionchange transaction
  let books = db.createObjectStore('books', {keyPath: 'id'});
  let index = books.createIndex('price_idx', 'price');
};
```

- Index sẽ theo dõi trường `price`.
- Giá không duy nhất, có thể có nhiều cuốn sách cùng giá, vì vậy chúng ta không đặt tùy chọn `unique`.
- Giá không phải là mảng, vì vậy cờ `multiEntry` không áp dụng.

Hãy tưởng tượng kho của chúng ta có 4 cuốn sách. Đây là hình ảnh cho thấy chính xác index là gì:

![](/article/indexeddb/indexeddb-index.svg)

Như đã nói, index với mỗi giá trị của `price` (tham số thứ hai) giữ danh sách các key có giá đó.

Index tự động giữ cho nó luôn cập nhật, chúng ta không cần bận tâm về điều đó. Giống trang mục lục được cập nhật mỗi khi thêm trang mới.

Giờ đây, khi chúng ta muốn tìm kiếm theo một giá cho trước, chúng ta chỉ cần áp dụng cùng các phương thức tìm kiếm vào index:

```
let transaction = db.transaction("books"); // readonly
let books = transaction.objectStore("books");
let priceIndex = books.index("price_idx");

let request = priceIndex.getAll(10);

request.onsuccess = function() {
  if (request.result !== undefined) {
    console.log("Books", request.result); // array of books with price=10
  } else {
    console.log("No such books");
  }
};
```

Chúng ta cũng có thể dùng `IDBKeyRange` để tạo khoảng và tìm kiếm sách rẻ/đắt:

```
// find books where price <= 5
let request = priceIndex.getAll(IDBKeyRange.upperBound(5));
```

Các index bên trong được sắp xếp theo trường đối tượng được theo dõi, trong trường hợp của chúng ta là `price`. Vì vậy khi chúng ta tìm kiếm, kết quả cũng được sắp xếp theo `price`.

> **Tóm gọn 1 câu:** Tìm theo key thì dùng `get/getAll` với key hoặc `IDBKeyRange`; tìm theo trường khác thì tạo index như "mục lục" rồi truy vấn trên index đó.

## [Xóa khỏi store](#deleting-from-store)

Mục này ngắn gọn: cách dọn dẹp dữ liệu trong store.

Phương thức `delete` tìm các giá trị để xóa bằng truy vấn, định dạng gọi tương tự `getAll`:

- **`delete(query)`** – xóa các giá trị khớp theo truy vấn.

Ví dụ:

```
// delete the book with id='js'
books.delete('js');
```

Nếu chúng ta muốn xóa sách dựa trên giá hoặc một trường đối tượng khác, hãy làm hai bước: trước tiên tìm key trong index, rồi gọi `delete`. Cứ nghĩ như việc tra mục lục ra số trang, rồi mới gỡ trang đó ra.

```
// find the key where price = 5
let request = priceIndex.getKey(5);

request.onsuccess = function() {
  let id = request.result;
  let deleteRequest = books.delete(id);
};
```

Để xóa mọi thứ:

```
books.clear(); // clear the storage.
```

> **Tóm gọn 1 câu:** Xóa theo key bằng `delete(query)`, xóa theo trường khác thì tra key qua index trước, và `clear()` dọn sạch cả store.

## [Cursors](#cursors)

Mục này nói về cách đọc kho dữ liệu lớn mà không làm "nổ" bộ nhớ.

Các phương thức như `getAll/getAllKeys` trả về một mảng các keys/giá trị.

Nhưng object storage có thể rất lớn, lớn hơn bộ nhớ khả dụng. Khi đó `getAll` sẽ thất bại trong việc lấy tất cả các bản ghi thành mảng — giống muốn bê cả kho hàng về nhà trong một chuyến.

Xử lý thế nào?

Cursors cung cấp cách khắc phục điều đó. Hãy tưởng tượng cursor như người giao hàng: mỗi lần chỉ mang một món, rồi quay lại lấy món tiếp theo.

***Cursor* là một đối tượng đặc biệt duyệt qua object storage, với một truy vấn cho trước, và trả về một key/value tại mỗi thời điểm, từ đó tiết kiệm bộ nhớ.**

Vì object store được sắp xếp bên trong theo key, cursor đi qua store theo thứ tự key (tăng dần mặc định).

Cú pháp:

```
// like getAll, but with a cursor:
let request = store.openCursor(query, [direction]);

// to get keys, not values (like getAllKeys): store.openKeyCursor
```

- **`query`** là key hoặc key range, giống như đối với `getAll`.
- **`direction`** là tham số tùy chọn, thứ tự nào để dùng:
  - `"next"` – mặc định, cursor đi lên từ bản ghi có key nhỏ nhất.
  - `"prev"` – thứ tự ngược lại: đi xuống từ bản ghi có key lớn nhất.
  - `"nextunique"`, `"prevunique"` – giống như trên, nhưng bỏ qua các bản ghi có cùng key (chỉ cho cursors trên index, ví dụ với nhiều cuốn sách có price=5 chỉ bản ghi đầu tiên được trả về).

**Sự khác biệt chính của cursor là `request.onsuccess` kích hoạt nhiều lần: một lần cho mỗi kết quả.** Như người giao hàng gõ cửa mỗi lần mang một món đến.

Dưới đây là ví dụ cách sử dụng cursor:

```
let transaction = db.transaction("books");
let books = transaction.objectStore("books");

let request = books.openCursor();

// called for each book found by the cursor
request.onsuccess = function() {
  let cursor = request.result;
  if (cursor) {
    let key = cursor.key; // book key (id field)
    let value = cursor.value; // book object
    console.log(key, value);
    cursor.continue();
  } else {
    console.log("No more books");
  }
};
```

Các phương thức chính của cursor là:

- `advance(count)` – tiến cursor `count` lần, bỏ qua các giá trị.
- `continue([key])` – tiến cursor đến giá trị tiếp theo trong khoảng khớp (hoặc ngay sau `key` nếu được chỉ định).

Dù có thêm các giá trị khớp với cursor hay không – `onsuccess` vẫn được gọi. Trong `result` chúng ta lấy cursor trỏ đến bản ghi tiếp theo, hoặc `undefined` nếu đã hết.

Trong ví dụ trên cursor được tạo cho object store.

Nhưng chúng ta cũng có thể tạo cursor trên index. Như chúng ta nhớ, index cho phép tìm kiếm theo trường đối tượng. Cursors trên index thực hiện đúng hệt như trên object stores – chúng tiết kiệm bộ nhớ bằng cách trả về một giá trị tại mỗi thời điểm.

Với cursors trên index, `cursor.key` là key của index (ví dụ: price), và chúng ta nên dùng thuộc tính `cursor.primaryKey` cho key của đối tượng:

```
let request = priceIdx.openCursor(IDBKeyRange.upperBound(5));

// called for each record
request.onsuccess = function() {
  let cursor = request.result;
  if (cursor) {
    let primaryKey = cursor.primaryKey; // next object store key (id field)
    let value = cursor.value; // next object store object (book object)
    let key = cursor.key; // next index key (price)
    console.log(key, value);
    cursor.continue();
  } else {
    console.log("No more books");
  }
};
```

> **Tóm gọn 1 câu:** Cursor duyệt store/index từng bản ghi một thay vì bê cả mảng về, nên an toàn với kho dữ liệu lớn hơn bộ nhớ.

## [Promise wrapper](#promise-wrapper)

Mục này giới thiệu cách làm cho IndexedDB dễ chịu hơn: bọc hệ thống sự kiện rườm rà trong `async/await`.

Thêm `onsuccess/onerror` cho mỗi request là khá phiền phức. Đôi khi chúng ta có thể dễ dàng hơn bằng cách dùng sự ủy quyền sự kiện, ví dụ đặt handlers cho toàn bộ transactions. Nhưng `async/await` thì tiện lợi hơn nhiều.

Hãy dùng một promise wrapper mỏng <https://github.com/jakearchibald/idb> trong phần còn lại của chương này. Nó tạo ra một đối tượng toàn cục `idb` với các phương thức IndexedDB [promisify](/promisify). Wrapper giống một phiên dịch: vẫn làm việc với IndexedDB, nhưng nói với chúng ta bằng ngôn ngữ promise.

Rồi, thay vì `onsuccess/onerror` chúng ta có thể viết như thế này:

```
let db = await idb.openDB('store', 1, db => {
  if (db.oldVersion == 0) {
    // perform the initialization
    db.createObjectStore('books', {keyPath: 'id'});
  }
});

let transaction = db.transaction('books', 'readwrite');
let books = transaction.objectStore('books');

try {
  await books.add(...);
  await books.add(...);

  await transaction.complete;

  console.log('jsbook saved');
} catch(err) {
  console.log('error', err.message);
}
```

Vậy chúng ta có toàn bộ các thứ "mã async thuần" ngọt ngào và "try…catch".

> **Tóm gọn 1 câu:** Promise wrapper như thư viện `idb` biến hệ thống onsuccess/onerror thành `await` gọn gàng với `try…catch`.

### [Xử lý lỗi](#error-handling-2)

Mục này nói về việc lỗi "rò rỉ" từ promise sẽ đi đâu và bắt nó ở đâu.

Nếu chúng ta không catch một lỗi, thì nó rơi xuyên qua, cho đến `try..catch` gần nhất bên ngoài. Giống nước rò từ tầng thượng, luôn chảy xuống tầng thấp nhất nó gặp.

Một lỗi không được catch trở thành sự kiện "unhandled promise rejection" trên đối tượng `window`.

Chúng ta có thể xử lý các lỗi như vậy như sau:

```
window.addEventListener('unhandledrejection', event => {
  let request = event.target; // IndexedDB native request object
  let error = event.reason; //  Unhandled error object, same as request.error
  ...report about the error...
});
```

> **Tóm gọn 1 câu:** Lỗi không được catch sẽ thành "unhandled promise rejection" trên `window` — hãy gắn một listener để bắt và báo cáo.

### [Bẫy "transaction không hoạt động"](#inactive-transaction-pitfall)

Mục này nhắc lại một cái bẫy kinh điển, lần này trong bối cảnh `async/await`.

Như chúng ta đã biết, transaction tự động commit ngay khi trình duyệt hoàn tất mã hiện tại và microtasks. Vì vậy nếu chúng ta đặt một *macrotask* như `fetch` ở giữa transaction, transaction sẽ không chờ nó hoàn tất. Nó chỉ tự động commit. Request tiếp theo trong đó sẽ thất bại.

Với promise wrapper và `async/await`, tình huống cũng giống vậy. Wrapper không có phép màu để giữ transaction sống lâu hơn quy định.

Dưới đây là ví dụ `fetch` ở giữa transaction:

```
let transaction = db.transaction("inventory", "readwrite");
let inventory = transaction.objectStore("inventory");

await inventory.add({ id: 'js', price: 10, created: new Date() });

await fetch(...); // (*)

await inventory.add({ id: 'js', price: 10, created: new Date() }); // Error
```

`inventory.add` tiếp theo sau `fetch` `(*)` thất bại với lỗi "inactive transaction", vì transaction đã được commit và đóng vào thời điểm đó.

Cách khắc phục giống như khi làm việc với IndexedDB native: hoặc tạo transaction mới hoặc đơn giản tách các thứ ra.

1. Chuẩn bị dữ liệu và fetch tất cả những gì cần trước.
2. Rồi lưu vào cơ sở dữ liệu. Mở kho cất đồ sau khi đi chợ về, không làm lẫn.

> **Tóm gọn 1 câu:** Đừng đặt `fetch`/macrotask giữa chừng một transaction — nó sẽ tự commit, gây lỗi "inactive transaction"; hãy fetch trước, ghi DB sau.

### [Lấy các đối tượng native](#getting-native-objects)

Mục này cho biết lối thoát khi cần dùng lại các đối tượng gốc của IndexedDB.

Bên trong, wrapper thực hiện một request IndexedDB native, thêm `onerror/onsuccess` vào nó, và trả về promise reject/resolve với kết quả.

Điều đó hoạt động tốt phần lớn thời gian. Các ví dụ nằm ở trang thư viện <https://github.com/jakearchibald/idb>.

Trong một vài trường hợp hiếm, khi chúng ta cần đối tượng `request` gốc, chúng ta có thể truy cập nó như thuộc tính `promise.request` của promise. Giống như mua qua môi giới nhưng vẫn giữ được hóa đơn gốc:

```
let promise = books.add(book); // get a promise (don't await for its result)

let request = promise.request; // native request object
let transaction = request.transaction; // native transaction object

// ...do some native IndexedDB voodoo...

let result = await promise; // if still needed
```

> **Tóm gọn 1 câu:** Wrapper bọc request native trong promise, nhưng khi cần "voodoo" với request/transaction gốc, lấy qua thuộc tính `promise.request`.

## [Tóm tắt](#summary)

Mục này gộp lại toàn bộ quy trình dùng IndexedDB thành vài bước ngắn.

Có thể coi IndexedDB là "localStorage tăng cường". Đó là cơ sở dữ liệu key-value đơn giản, đủ mạnh cho các ứng dụng offline, nhưng vẫn dễ sử dụng. Cứ nghĩ: localStorage là hộp đồ nhỏ, còn IndexedDB là cả kho có sổ sách, biên lai và mục lục.

Cuốn sách hướng dẫn tốt nhất là đặc tả, [phiên bản hiện tại](https://www.w3.org/TR/IndexedDB-2/) là 2.0, nhưng một vài phương thức từ [3.0](https://w3c.github.io/IndexedDB/) (không khác biệt nhiều) được hỗ trợ một phần.

Cách sử dụng cơ bản có thể được mô tả bằng vài câu:

1. Lấy một promise wrapper như [idb](https://github.com/jakearchibald/idb).
2. Mở cơ sở dữ liệu: `idb.openDb(name, version, onupgradeneeded)`
   - Tạo object storages và indexes trong handler `onupgradeneeded` hoặc thực hiện cập nhật phiên bản nếu cần.
3. Đối với các request:
   - Tạo transaction `db.transaction('books')` (readwrite nếu cần).
   - Lấy object store `transaction.objectStore('books')`.
4. Sau đó, để tìm kiếm theo key, gọi các phương thức trực tiếp trên object store.
   - Để tìm kiếm theo trường đối tượng, tạo một index.
5. Nếu dữ liệu không vừa trong bộ nhớ, dùng cursor.

Dưới đây là một ứng dụng demo nhỏ:

Result

index.html

```
<!doctype html>
<script src="https://cdn.jsdelivr.net/npm/idb@3.0.2/build/idb.min.js"></script>

<button onclick="addBook()">Add a book</button>
<button onclick="clearBooks()">Clear books</button>

<p>Books list:</p>

<ul id="listElem"></ul>

<script>
let db;

init();

async function init() {
  db = await idb.openDb('booksDb', 1, db => {
    db.createObjectStore('books', {keyPath: 'name'});
  });

  list();
}

async function list() {
  let tx = db.transaction('books');
  let bookStore = tx.objectStore('books');

  let books = await bookStore.getAll();

  if (books.length) {
    listElem.innerHTML = books.map(book => `<li>
        name: ${book.name}, price: ${book.price}
      </li>`).join('');
  } else {
    listElem.innerHTML = '<li>No books yet. Please add books.</li>'
  }

}

async function clearBooks() {
  let tx = db.transaction('books', 'readwrite');
  await tx.objectStore('books').clear();
  await list();
}

async function addBook() {
  let name = prompt("Book name?");
  let price = +prompt("Book price?");

  let tx = db.transaction('books', 'readwrite');

  try {
    await tx.objectStore('books').add({name, price});
    await list();
  } catch(err) {
    if (err.name == 'ConstraintError') {
      alert("Such book exists already");
      await addBook();
    } else {
      throw err;
    }
  }
}

window.addEventListener('unhandledrejection', event => {
  alert("Error: " + event.reason.message);
});

</script>
```

> **Tóm gọn 1 câu:** IndexedDB = "localStorage tăng cường": mở DB (có `upgradeneeded`), tạo transaction, thao tác qua store, tìm theo key hoặc index, dùng cursor khi dữ liệu quá lớn.
