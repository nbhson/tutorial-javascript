# cờ và mô tả thuộc tính

> Source: [https://javascript.info/property-descriptors](https://javascript.info/property-descriptors)

<!-- fetched: 2026-09-14 -->

Object có thể lưu trữ các thuộc tính — bạn đã biết điều đó.

Đến giờ, một thuộc tính chỉ là cặp "key-value". Hãy hình dung nó như một hộc tủ: tên hộc là key, đồ bên trong là value. Thực ra, một thuộc tính còn chứa nhiều thông tin hơn thế.

Chương này nói về các công tắc cấu hình đi kèm thuộc tính. Biết chúng giúp bạn khoá giá trị, ẩn thuộc tính khỏi vòng lặp. Chương sau sẽ biến chúng thành hàm getter/setter vô hình.

## [cờ thuộc tính](#property-flags)

Mỗi thuộc tính của object, ngoài **`value`**, còn có ba thuộc tính đặc biệt (gọi là "cờ"). Cờ giống ba công tắc gắn trên hộc tủ: bật hay tắt sẽ quyết định bạn được làm gì với hộc đó.

- **`writable`** – nếu `true`, giá trị có thể thay đổi, nếu không thì chỉ đọc.
- **`enumerable`** – nếu `true`, thì được liệt kê trong các vòng lặp, nếu không thì không.
- **`configurable`** – nếu `true`, thuộc tính có thể bị xóa và các thuộc tính này có thể được sửa đổi, nếu không thì không.

Bạn chưa từng thấy chúng vì chúng thường ẩn đi. Giống như vali có khoá kéo mà bạn chưa từng bật. Khi tạo thuộc tính "theo cách thông thường", cả ba cờ đều là `true`. Bạn cũng có thể đổi chúng bất cứ lúc nào.

Trước tiên, hãy xem cách đọc các cờ đó.

Phương thức [Object.getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor) cho phép truy vấn *toàn bộ* thông tin về một thuộc tính. Nó giống soi bảng thông số sản phẩm: đưa tên thuộc tính vào, nó trả về mọi chi tiết.

Cú pháp là:

```
let descriptor = Object.getOwnPropertyDescriptor(obj, propertyName);
```

`obj`
:   Đối tượng để lấy thông tin từ đó.

`propertyName`
:   Tên của thuộc tính.

Giá trị trả về là một đối tượng gọi là "property descriptor" (bản mô tả thuộc tính). Bạn cứ hiểu nó như tờ khai chi tiết của hộc tủ: ghi đầy đủ giá trị và cả ba cờ.

Ví dụ:

```
let user = {
  name: "John"
};

let descriptor = Object.getOwnPropertyDescriptor(user, 'name');

alert( JSON.stringify(descriptor, null, 2 ) );
/* property descriptor:
{
  "value": "John",
  "writable": true,
  "enumerable": true,
  "configurable": true
}
*/
```

Để đổi các cờ, dùng [Object.defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty). Nó giống như người quản lý tủ: chìa khoá cài đặt từng công tắc cho thuộc tính.

Cú pháp là:

```
Object.defineProperty(obj, propertyName, descriptor)
```

`obj`, `propertyName`
:   Đối tượng và thuộc tính của nó để áp dụng mô tả.

`descriptor`
:   Đối tượng mô tả thuộc tính để áp dụng.

Nếu thuộc tính đã tồn tại, `defineProperty` cập nhật các cờ của nó. Nếu chưa có, nó tạo thuộc tính mới với giá trị và cờ đã cho. Lưu ý quan trọng: cờ nào không khai báo sẽ thành `false` — như quên bật công tắc, mặc định là tắt.

Ví dụ, đây là thuộc tính `name` được tạo với tất cả các cờ falsy:

```
let user = {};

Object.defineProperty(user, "name", {
  value: "John"
});

let descriptor = Object.getOwnPropertyDescriptor(user, 'name');

alert( JSON.stringify(descriptor, null, 2 ) );
/*
{
  "value": "John",
  "writable": false,
  "enumerable": false,
  "configurable": false
}
 */
```

So sánh với `user.name` được tạo "bình thường" ở trên: giờ đây tất cả các cờ đều là falsy. Nếu đó không phải điều bạn muốn, hãy đặt chúng thành `true` trong `descriptor`.

Giờ hãy xem hiệu ứng của từng cờ qua ví dụ.

> **Tóm gọn 1 câu:** Mỗi thuộc tính có ba cờ (writable, enumerable, configurable) điều khiển việc ghi, liệt kê và xóa — dùng `getOwnPropertyDescriptor` để đọc và `defineProperty` để đổi, nhưng cờ thiếu khi tạo mới sẽ là `false`.

## [Không thể ghi](#non-writable)

Mục này cho thấy cờ `writable` có tác dụng gì. Hãy khoá `user.name` lại — tức là không ai gán giá trị mới được:

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  writable: false
});

user.name = "Pete"; // Error: Cannot assign to read only property 'name'
```

Giờ không ai thay được tên của user, trừ khi họ dùng `defineProperty` của riêng mình để ghi đè.

Lỗi chỉ xuất hiện trong chế độ strict

Ở chế độ không strict, việc ghi vào thuộc tính không thể ghi không báo lỗi. Nhưng thao tác vẫn thất bại. Giống đẩy cửa đã khoá: không ai la, nhưng cửa chẳng mở. Hành vi vi phạm cờ bị bỏ qua im lặng trong chế độ không strict.

Đây là cùng một ví dụ, nhưng thuộc tính được tạo từ đầu:

```
let user = { };

Object.defineProperty(user, "name", {
  value: "John",
  // cho các thuộc tính mới, chúng ta cần liệt kê rõ ràng những gì là true
  enumerable: true,
  configurable: true
});

alert(user.name); // John
user.name = "Pete"; // Error
```

> **Tóm gọn 1 câu:** Đặt `writable: false` là khoá giá trị thuộc tính lại — gán mới báo lỗi trong strict mode và thất bại lặng lẽ ở chế độ thường.

## [Không liệt kê được](#non-enumerable)

Mục này nói về cờ `enumerable`: nó quyết định thuộc tính có bị "bắt gặp" khi chạy vòng lặp `for..in` hay không. Cần nó khi bạn muốn giữ một thuộc tính mà không cho nó lộn xộn danh sách key.

Giờ hãy thêm `toString` tùy chỉnh vào `user`.

Thông thường, `toString` tích hợp sẵn của object là không liệt kê được — nó không hiện trong `for..in`. Nhưng nếu bạn thêm `toString` của riêng mình, mặc định nó sẽ hiện ra trong `for..in`, như thế này:

```
let user = {
  name: "John",
  toString() {
    return this.name;
  }
};

// Theo mặc định, cả hai thuộc tính của chúng ta đều được liệt kê:
for (let key in user) alert(key); // name, toString
```

Nếu không thích điều đó, hãy đặt `enumerable:false`. Khi đó nó biến mất khỏi vòng lặp `for..in`, giống như bản tích hợp sẵn:

```
let user = {
  name: "John",
  toString() {
    return this.name;
  }
};

Object.defineProperty(user, "toString", {
  enumerable: false
});

// Giờ toString của chúng ta biến mất:
for (let key in user) alert(key); // name
```

Các thuộc tính không liệt kê được cũng bị loại trừ khỏi `Object.keys`:

```
alert(Object.keys(user)); // name
```

> **Tóm gọn 1 câu:** `enumerable: false` ẩn thuộc tính khỏi `for..in` và `Object.keys`, hữu ích khi bạn muốn thuộc tính "làm việc thầm lặng".

## [Không thể cấu hình](#non-configurable)

Mục này về cờ `configurable` — công tắc mạnh nhất, quyết định thuộc tính có bị xóa hay đổi cờ được không. Biết nó giúp bạn hiểu vì sao `Math.PI` không thể chỉnh.

Cờ không thể cấu hình (`configurable:false`) đôi khi được đặt sẵn cho các đối tượng và thuộc tính tích hợp sẵn.

Một thuộc tính không thể cấu hình không thể bị xóa, và các cờ của nó không thể bị sửa đổi. Hãy tưởng tượng nó như chữ ký đóng dấu son: một khi đóng rồi thì không tẩy được.

Ví dụ, `Math.PI` là không thể ghi, không liệt kê được và không thể cấu hình:

```
let descriptor = Object.getOwnPropertyDescriptor(Math, 'PI');

alert( JSON.stringify(descriptor, null, 2 ) );
/*
{
  "value": 3.141592653589793,
  "writable": false,
  "enumerable": false,
  "configurable": false
}
*/
```

Vì vậy, lập trình viên không thể thay đổi giá trị của `Math.PI` hay ghi đè lên nó.

```
Math.PI = 3; // Error, because it has writable: false

// delete Math.PI won't work either
```

Chúng ta cũng không thể thay đổi `Math.PI` thành `writable` nữa:

```
// Error, because of configurable: false
Object.defineProperty(Math, "PI", { writable: true });
```

Không còn gì làm được với `Math.PI` nữa.

Việc làm cho một thuộc tính không thể cấu hình là con đường một chiều. Giống như đỗ xe vào bãi không lối lùi: bạn không thể đổi lại bằng `defineProperty`.

**Xin lưu ý: `configurable: false` ngăn chặn việc thay đổi các cờ thuộc tính và xóa thuộc tính, trong khi cho phép thay đổi giá trị của nó.**

Ở đây `user.name` là không thể cấu hình, nhưng chúng ta vẫn có thể thay đổi nó (vì nó có thể ghi được):

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  configurable: false
});

user.name = "Pete"; // works fine
delete user.name; // Error
```

Và ở đây chúng ta biến `user.name` thành hằng số "niêm phong vĩnh viễn", giống hệt `Math.PI` tích hợp sẵn:

```
let user = {
  name: "John"
};

Object.defineProperty(user, "name", {
  writable: false,
  configurable: false
});

// won't be able to change user.name or its flags
// all this won't work:
user.name = "Pete";
delete user.name;
Object.defineProperty(user, "name", { value: "Pete" });
```

Chỉ có một thay đổi cờ duy nhất được phép: writable true → false

Vẫn còn một ngoại lệ nhỏ khi đổi cờ.

Với thuộc tính không thể cấu hình, bạn chỉ có thể đổi `writable: true` thành `false`. Nói cách khác, chỉ được khoá thêm chứ không được mở khoá. Chiều ngược lại thì không.

> **Tóm gọn 1 câu:** `configurable: false` khoá việc xóa và đổi cờ vĩnh viễn, trừ nước đi duy nhất là hạ `writable` từ `true` xuống `false`.

## [Object.defineProperties](#object-defineproperties)

Mục này giới thiệu cách đặt cờ cho nhiều thuộc tính cùng lúc, giúp bạn đỡ phải gọi `defineProperty` lặp đi lặp lại.

Có phương thức [Object.defineProperties(obj, descriptors)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties) cho phép định nghĩa nhiều thuộc tính cùng một lúc. Nếu `defineProperty` là bấm từng công tắc một, thì đây là bật cả bảng công tắc một lượt.

Cú pháp là:

```
Object.defineProperties(obj, {
  prop1: descriptor1,
  prop2: descriptor2
  // ...
});
```

Ví dụ:

```
Object.defineProperties(user, {
  name: { value: "John", writable: false },
  surname: { value: "Smith", writable: false },
  // ...
});
```

Vậy là bạn có thể đặt nhiều thuộc tính cùng một lúc.

> **Tóm gọn 1 câu:** `Object.defineProperties` cho phép định nghĩa hàng loạt thuộc tính cùng lúc thay vì gọi `defineProperty` từng cái.

## [Object.getOwnPropertyDescriptors](#object-getownpropertydescriptors)

Mục này cho bạn cách lấy toàn bộ cờ của mọi thuộc tính chỉ với một lệnh gọi. Nó hữu ích nhất khi cần sao chép object mà không làm mất cờ.

Để lấy tất cả các mô tả thuộc tính cùng một lúc, chúng ta có thể sử dụng phương thức [Object.getOwnPropertyDescriptors(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptors).

Kết hợp với `Object.defineProperties`, nó trở thành cách sao chép object "có hiểu biết về cờ":

```
let clone = Object.defineProperties({}, Object.getOwnPropertyDescriptors(obj));
```

Thông thường khi sao chép object, ta dùng phép gán để chép từng thuộc tính, như thế này:

```
for (let key in user) {
  clone[key] = user[key]
}
```

…Nhưng cách đó không chép theo các cờ. Muốn bản sao "chất lượng cao hơn" thì `Object.defineProperties` là lựa chọn tốt hơn.

Một khác biệt nữa: `for..in` bỏ qua thuộc tính symbolic và không liệt kê được. Trong khi `Object.getOwnPropertyDescriptors` trả về *tất cả*, kể cả symbolic và không liệt kê được. Giống như chép nhà: một cách chỉ chép phòng khách, cách kia chép cả cả kho giấu.

> **Tóm gọn 1 câu:** `Object.getOwnPropertyDescriptors` lấy descriptor của mọi thuộc tính (kể cả symbolic/ẩn), và kết hợp với `defineProperties` cho ra bản sao giữ nguyên cờ.

## [Niêm phong một đối tượng trên toàn cầu](#sealing-an-object-globally)

Mục này chuyển từ mức "từng thuộc tính" lên mức "cả object". Cả ba phương thức dưới đây đều có liên hệ với cờ `configurable`/`writable` bạn vừa học.

Các mô tả thuộc tính hoạt động ở cấp độ từng thuộc tính riêng lẻ.

Cũng có các phương thức hạn chế truy cập vào *toàn bộ* đối tượng:

[Object.preventExtensions(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions)
:   Cấm thêm các thuộc tính mới vào đối tượng.

[Object.seal(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/seal)
:   Cấm thêm/xóa các thuộc tính. Đặt `configurable: false` cho tất cả các thuộc tính hiện có.

[Object.freeze(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)
:   Cấm thêm/xóa/thay đổi các thuộc tính. Đặt `configurable: false, writable: false` cho tất cả các thuộc tính hiện có.

Và cũng có các phương thức kiểm tra cho chúng:

[Object.isExtensible(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isExtensible)
:   Trả về `false` nếu cấm thêm thuộc tính, nếu không thì `true`.

[Object.isSealed(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isSealed)
:   Trả về `true` nếu cấm thêm/xóa thuộc tính, và tất cả các thuộc tính hiện có đều có `configurable: false`.

[Object.isFrozen(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isFrozen)
:   Trả về `true` nếu cấm thêm/xóa/thay đổi thuộc tính, và tất cả các thuộc tính hiện tại đều là `configurable: false, writable: false`.

Các phương thức này hiếm khi được dùng trong thực tế. Bạn cứ nhớ ba mức: `preventExtensions` là cấm thêm đồ mới vào vali, `seal` là khoá kéo vali, `freeze` là đóng băng nguyên cái vali.

> **Tóm gọn 1 câu:** `preventExtensions`, `seal`, `freeze` khoá dần cả object (cấm thêm → cấm thêm/xóa → cấm luôn ghi), và các phương thức `is*` để kiểm tra trạng thái.
