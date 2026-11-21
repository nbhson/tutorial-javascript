# Đối tượng (Objects)

> Source: [https://javascript.info/object](https://javascript.info/object)

<!-- fetched: 2026-09-14 -->

Như chúng ta đã biết từ chương [Data types](/types), JavaScript có tám data types. Bảy loại được gọi là "primitive". Tại sao? Vì mỗi giá trị chỉ chứa đúng một thứ: một string, một số, hoặc một thứ gì đó đơn giản tương tự.

Objects thì khác. Nó giống một chiếc tủ hồ sơ: một nơi chứa nhiều thứ cùng lúc. Mỗi ngăn có nhãn riêng, mỗi nhãn gắn với một món đồ. Trong JavaScript, objects hiện diện ở khắp mọi nơi. Nên chúng ta phải hiểu nó trước khi đi tiếp.

Một object được tạo bằng dấu ngoặc nhọn `{…}`. Bên trong là danh sách *properties*. Mỗi property là một cặp "key: value". `key` là một string (còn gọi là "tên property"), còn `value` thì có thể là bất cứ thứ gì.

Hãy hình dung một object như một tủ có các tập tin dán nhãn. Mỗi mẩu dữ liệu nằm trong tập tin của nó, đánh dấu theo key. Muốn tìm thì tra theo tên. Muốn thêm hay bỏ tập tin cũng dễ.

![](/article/object/object.svg)

Một object trống ("empty cabinet") có thể được tạo bằng một trong hai cú pháp:

```
let user = new Object(); // cú pháp "object constructor"
let user = {};  // cú pháp "object literal"
```

![](/article/object/object-user-empty.svg)

Thường thì người ta dùng dấu ngoặc nhọn `{...}`. Cách khai báo đó được gọi là *object literal*.

## [Literals và properties](#literals-and-properties)

Mục này cho bạn biết cách bỏ sẵn properties vào object ngay lúc tạo nó. Đây là cách viết phổ biến nhất hằng ngày.

Chúng ta có thể ngay lập tức đặt một số properties vào `{...}` như các cặp "key: value":

```
let user = {     // một object
  name: "John",  // theo key "name" lưu giá trị "John"
  age: 30        // theo key "age" lưu giá trị 30
};
```

Một property có một key (còn gọi là "tên" hoặc "identifier") đứng trước dấu hai chấm `":"`, và một value nằm bên phải nó.

Object `user` này có hai properties:

1. Property đầu tiên tên là `"name"`, value là `"John"`.
2. Property thứ hai tên là `"age"`, value là `30`.

Object `user` resulting có thể hình dung như một tủ với hai tập tin dán nhãn "name" và "age".

![](/article/object/object-user.svg)

Chúng ta có thể thêm, xóa và đọc các tập tin từ nó bất cứ lúc nào.

Muốn lấy giá trị của property, dùng dot notation. Giống như gọi tên nhãn trên tủ:

```
// lấy giá trị property của object:
alert( user.name ); // John
alert( user.age ); // 30
```

Giá trị có thể là bất kỳ loại nào. Hãy thêm một boolean:

```
user.isAdmin = true;
```

![](/article/object/object-user-isadmin.svg)

Muốn bỏ một property đi, dùng toán tử `delete`. Nó như vứt hẳn một tập tin ra khỏi tủ:

```
delete user.age;
```

![](/article/object/object-user-delete.svg)

Chúng ta cũng có thể dùng property names nhiều từ. Nhưng khi đó phải đặt trong quotes:

```
let user = {
  name: "John",
  age: 30,
  "likes birds": true  // tên property nhiều từ phải được quoted
};
```

![](/article/object/object-user-props.svg)

Property cuối cùng trong danh sách có thể kết thúc bằng dấu phẩy:

```
let user = {
  name: "John",
  age: 30,
}
```

Điều đó được gọi là "trailing" hoặc "hanging" comma. Dấu phẩy cuối này rất tiện. Nó làm mọi dòng trông giống nhau. Nên thêm/xóa/chuyển properties dễ hơn nhiều.

> **Tóm gọn 1 câu:** Object là tập hợp các cặp "key: value" bọc trong `{...}`, đọc bằng dấu chấm, xóa bằng `delete`, và có thể thêm dấu phẩy cuối danh sách cho tiện sửa code.

## [Square brackets](#square-brackets)

Mục này giải thích khi nào dấu chấm "hụt hơi" và phải dùng ngoặc vuông. Biết cách này, bạn làm việc với property names khó nhằn sẽ không bị kẹt.

Đối với các property nhiều từ, dot access không hoạt động:

```
// điều này sẽ cho syntax error
user.likes birds = true
```

JavaScript không hiểu dòng đó. Nó tưởng chúng ta đang address `user.likes`, rồi gặp từ `birds` bất ngờ ở sau nên văng syntax error.

Dot có một quy tắc cứng: key phải là một valid variable identifier. Tức là: không có khoảng trắng, không bắt đầu bằng số, không chứa ký tự đặc biệt (riêng `$` và `_` thì được).

Có một lựa chọn khác tên là "square bracket notation". Nó chấp nhận mọi string, không cần đúng quy tắc gì cả:

```
let user = {};

// set
user["likes birds"] = true;

// get
alert(user["likes birds"]); // true

// delete
delete user["likes birds"];
```

Giờ mọi thứ đều ổn. Lưu ý string bên trong brackets phải được quoted đúng cách. Loại quotes nào cũng được.

Square brackets còn một chiêu hay hơn nữa: lấy tên property từ kết quả của bất kỳ expression nào, chứ không phải chỉ một literal string. Ví dụ từ một variable như sau:

```
let key = "likes birds";

// same as user["likes birds"] = true;
user[key] = true;
```

Ở đây, biến `key` có thể được tính tại run-time, hoặc phụ thuộc vào input người dùng. Rồi ta dùng nó để truy cập property. Kiểu này cho ta sự linh hoạt rất lớn.

Ví dụ: imagine người dùng gõ vào ô hỏi đáp, ta đọc giá trị theo đúng tên họ muốn:

```
let user = {
  name: "John",
  age: 30
};

let key = prompt("What do you want to know about the user?", "name");

// access by variable
alert( user[key] ); // John (nếu nhập "name")
```

Dot notation không làm được trò tương tự:

```
let user = {
  name: "John",
  age: 30
};

let key = "name";
alert( user.key ) // undefined
```

> **Tóm gọn 1 câu:** Dùng ngoặc vuông `obj["key"]` khi tên property có khoảng trắng/ký tự đặc biệt, hoặc khi tên nằm trong một biến mà dot notation không xử lý được.

### [Computed properties](#computed-properties)

Mục này chỉ cho bạn một cách viết gọn: đặt tên property ngay trong ngoặc vuông lúc khai báo object. Tiện khi tên phụ thuộc biến lúc chạy.

Chúng ta có thể sử dụng square brackets trong một object literal, khi tạo một object. Điều đó được gọi là *computed properties*.

Ví dụ:

```
let fruit = prompt("Which fruit to buy?", "apple");

let bag = {
  [fruit]: 5, // tên của property được lấy từ biến fruit
};

alert( bag.apple ); // 5 nếu fruit="apple"
```

Ý nghĩa của computed property rất đơn giản. Hãy đọc `[fruit]` như: "tên property cứ lấy từ biến `fruit`". Giống như dán nhãn cho ngăn tủ bằng nội dung ghi trên tờ giấy trong tay bạn.

Vì vậy, nếu một visitor nhập `"apple"`, `bag` sẽ trở thành `{apple: 5}`.

Về cơ bản, điều đó hoạt động tương tự như:

```
let fruit = prompt("Which fruit to buy?", "apple");
let bag = {};

// take property name from the fruit variable
bag[fruit] = 5;
```

…Nhưng trông đẹp hơn.

Chúng ta có thể dùng expressions phức tạp hơn bên trong square brackets:

```
let fruit = 'apple';
let bag = {
  [fruit + 'Computers']: 5 // bag.appleComputers = 5
};
```

Square brackets mạnh hơn dot notation nhiều. Nó cho phép mọi property names và variables. Đổi lại, viết hơi cồng kềnh hơn.

Vì vậy, phần lớn thời gian, khi property names đã biết và đơn giản, người ta dùng dot. Còn khi cần thứ phức tạp hơn, ta chuyển sang square brackets.

> **Tóm gọn 1 câu:** Computed properties cho phép đặt tên property bằng `[biến]` ngay trong object literal, giúp tạo key động mà không cần viết thêm dòng gán.

## [Property value shorthand](#property-value-shorthand)

Mục này dạy một mẹo viết ngắn giúp code bớt lặp. Bạn sẽ gặp nó khắp nơi trong code thật.

Trong code thực tế, chúng ta thường dùng các biến hiện có làm values cho property names.

Ví dụ:

```
function makeUser(name, age) {
  return {
    name: name,
    age: age,
    // ...other properties
  };
}

let user = makeUser("John", 30);
alert(user.name); // John
```

Trong ví dụ trên, các properties có cùng tên với các biến. Trường hợp "tạo property từ một variable" quá phổ biến. Nên JavaScript cho sẵn một *property value shorthand* để viết ngắn hơn.

Thay vì `name:name` chúng ta chỉ cần viết `name`. Giống như khi điền form mà ô nào trùng tên giấy tờ thì chỉ cần gạch chân, khỏi chép lại:

```
function makeUser(name, age) {
  return {
    name, // same as name: name
    age,  // same as age: age
    // ...
  };
}
```

Chúng ta có thể dùng cả normal properties và shorthands trong cùng một object:

```
let user = {
  name,  // same as name:name
  age: 30
};
```

> **Tóm gọn 1 câu:** Khi tên biến trùng tên property, viết `name` thay cho `name: name` — code ngắn gọn hơn mà ý nghĩa không đổi.

## [Property names limitations](#property-names-limitations)

Mục này trả lời câu hỏi: property có bị giới hạn đặt tên như biến không? Câu trả lời sẽ khiến bạn hơi bất ngờ.

Như chúng ta đã biết, một variable không thể có tên trùng với các language-reserved words như "for", "let", "return" v.v.

Nhưng với object property thì không có restriction như vậy:

```
// these properties are all right
let obj = {
  for: 1,
  let: 2,
  return: 3
};

alert( obj.for + obj.let + obj.return );  // 6
```

Nói ngắn gọn: property names không có limitations. Chúng có thể là bất kỳ strings hoặc symbols nào (symbol là một type đặc biệt cho identifiers, sẽ được cover sau).

Các types khác sẽ tự động convert thành string.

Ví dụ, một number `0` sẽ trở thành string `"0"` khi được dùng làm property key:

```
let obj = {
  0: "test" // same as "0": "test"
};

// cả hai alerts đều access cùng một property (số 0 được convert thành string "0")
alert( obj["0"] ); // test
alert( obj[0] ); // test (cùng property)
```

Có một gotcha nhỏ với một property đặc biệt tên là `__proto__`. Chúng ta không thể set nó thành một non-object value:

```
let obj = {};
obj.__proto__ = 5; // assign a number
alert(obj.__proto__); // [object Object] - value là một object, không hoạt động như mong đợi
```

Như chúng ta thấy từ code, việc assign cho một primitive `5` bị bỏ qua. Số 5 cứ "trượt" vào object như đá ném vào mặt nước: chìm mất, không để lại gì.

Chúng ta sẽ cover bản chất đặc biệt của `__proto__` trong [các chương sau](/prototype-inheritance), và đề xuất các [cách để fix](/prototype-methods) behavior như vậy.

> **Tóm gọn 1 câu:** Property names gần như tự do — kể cả từ khóa dành riêng — và mọi key không phải string/symbol đều bị tự động đổi thành string; riêng `__proto__` có hành vi đặc biệt.

## [Property existence test, "in" operator](#property-existence-test-in-operator)

Mục này dạy cách hỏi object: "bạn có property này không?". Hữu ích vì JavaScript không báo lỗi khi bạn truy cập property không tồn tại.

Một feature đáng chú ý của objects trong JavaScript, so với nhiều ngôn ngữ khác: bạn có thể truy cập bất kỳ property nào. Property không tồn tại? Cũng không có lỗi gì!

Reading một non-existing property chỉ trả về `undefined`. Giống như tra từ điển mà không thấy từ — sách không chê, chỉ trả về "không có". Nhờ vậy ta có thể kiểm tra property có tồn tại không:

```
let user = {};

alert( user.noSuchProperty === undefined ); // true means "no such property"
```

Cũng có một operator đặc biệt `"in"` làm đúng việc đó. Nó như gõ cửa hỏi: "nhà có ai tên này không?".

Cú pháp là:

```
"key" in object
```

Ví dụ:

```
let user = { name: "John", age: 30 };

alert( "age" in user ); // true, user.age tồn tại
alert( "blabla" in user ); // false, user.blabla không tồn tại
```

Xin lưu ý: bên trái của `in` phải là *tên property*. Thường là một string được quoted.

Nếu bỏ quotes, JavaScript sẽ hiểu đó là tên một biến chứa tên property cần kiểm tra. Ví dụ:

```
let user = { age: 30 };

let key = "age";
alert( key in user ); // true, property "age" tồn tại
```

Tại sao operator `in` tồn tại? So sánh với `undefined` như trên chưa đủ sao?

Chà, phần lớn thời gian, comparison với `undefined` hoạt động tốt. Nhưng có một trường hợp đặc biệt mà nó fail, còn `"in"` thì đúng.

Đó là khi property tồn tại, nhưng lại lưu trữ `undefined`:

```
let obj = {
  test: undefined
};

alert( obj.test ); // nó là undefined, vậy - không có property như vậy?

alert( "test" in obj ); // true, property tồn tại!
```

Trong code ở trên, property `obj.test` về mặt kỹ thuật tồn tại. Vì vậy operator `in` trả lời đúng, còn phép so sánh `undefined` thì nhầm.

Các tình huống như vậy xảy ra rất hiếm, vì `undefined` không nên được assign một cách explicit. Chúng ta chủ yếu dùng `null` cho các giá trị "unknown" hoặc "empty". Nên `in` là một khách lạ hiếm gặp trong code.

> **Tóm gọn 1 câu:** Dùng `"key" in obj` để kiểm tra property có tồn tại không — chính xác cả khi property đó lưu giá trị `undefined`.

## [Vòng lặp "for..in"](#forin)

Mục này dạy cách đi qua từng property của object, một lượt mỗi property. Cần nó khi bạn muốn xử lý toàn bộ dữ liệu trong object, ví dụ cộng dồn hay in ra.

Để duyệt qua tất cả các keys của một object, có một dạng đặc biệt của vòng lặp: `for..in`. Đây là một thứ hoàn toàn khác từ construct `for(;;)` mà chúng ta đã học trước đó.

Cú pháp:

```
for (key in object) {
  // executes the body for each key among object properties
}
```

Ví dụ, hãy output tất cả các properties của `user`.

```
let user = {
  name: "John",
  age: 30,
  isAdmin: true
};

for (let key in user) {
  // keys
  alert( key );  // name, age, isAdmin
  // values cho các keys
  alert( user[key] ); // John, 30, true
}
```

Lưu ý: tất cả các construct "for" cho phép chúng ta khai báo looping variable bên trong loop, như `let key` ở đây.

Ngoài ra, tên biến có thể đổi tùy ý thay vì `key`. Ví dụ, `"for (let prop in obj)"` cũng được dùng rất rộng rãi.

> **Tóm gọn 1 câu:** `for (let key in object)` chạy qua từng key của object, cho phép bạn đọc hoặc xử lý mọi property chỉ với vài dòng code.

### [Ordered như một object](#ordered-like-an-object)

Mục này trả lời: khi loop qua object, properties có giữ đúng thứ tự ta thêm vào không? Biết câu trả lời giúp bạn tránh bug ngớ ngẩn với các key là số.

Các objects có ordered không? Nói cách khác, nếu chúng ta loop qua một object, chúng ta có nhận được tất cả các properties theo cùng thứ tự chúng được thêm không? Chúng ta có thể dựa vào điều này không?

Câu trả lời ngắn gọn là: "ordered theo một cách đặc biệt". Các integer properties được sort, còn các properties khác xuất hiện theo creation order. Chi tiết sẽ theo sau.

Làm ví dụ, hãy xem xét một object với các mã điện thoại:

```
let codes = {
  "49": "Germany",
  "41": "Switzerland",
  "44": "Great Britain",
  // ..,
  "1": "USA"
};

for (let code in codes) {
  alert(code); // 1, 41, 44, 49
}
```

Object có thể được dùng để đưa ra một danh sách options cho người dùng. Nếu site của bạn chủ yếu dành cho audience Đức thì chắc bạn muốn `49` đứng first.

Nhưng nếu chạy code, chúng ta thấy một bức tranh hoàn toàn khác:

- USA (1) đi trước
- sau đó Switzerland (41) và vân vân.

Các mã điện thoại đi theo ascending sorted order, vì chúng là integers. Vì vậy chúng ta thấy `1, 41, 44, 49`.

Integer properties? Đó là gì?

Thuật ngữ "integer property" ở đây nghĩa là: một string có thể được convert sang-and-from một integer mà không thay đổi. Hãy nghĩ như một tấm vé số in từ số nguyên — gập lại mở ra vẫn nguyên số đó.

Vì vậy, `"49"` là một integer property name. Vì khi nó được transform thành số nguyên rồi trở lại, nó vẫn giống nhau. Nhưng `"+49"` và `"1.2"` thì không:

```
// Number(...) explicitly converts to a number
// Math.trunc là một built-in function loại bỏ phần thập phân
alert( String(Math.trunc(Number("49"))) ); // "49", same, integer property
alert( String(Math.trunc(Number("+49"))) ); // "49", not same "+49" ⇒ not integer property
alert( String(Math.trunc(Number("1.2"))) ); // "1", not same "1.2" ⇒ not integer property
```

…Mặt khác, nếu các keys là non-integer, thì chúng được liệt kê theo creation order. Ví dụ:

```
let user = {
  name: "John",
  surname: "Smith"
};
user.age = 25; // thêm một cái nữa

// non-integer properties được liệt kê theo creation order
for (let prop in user) {
  alert( prop ); // name, surname, age
}
```

Vì vậy, để fix vấn đề với các mã điện thoại, chúng ta có thể "gian lận" một chút: làm cho các mã trở thành non-integer. Chỉ cần thêm dấu cộng `"+"` trước mỗi mã.

Như thế này:

```
let codes = {
  "+49": "Germany",
  "+41": "Switzerland",
  "+44": "Great Britain",
  // ..,
  "+1": "USA"
};

for (let code in codes) {
  alert( +code ); // 49, 41, 44, 1
}
```

Giờ nó hoạt động như mong đợi.

> **Tóm gọn 1 câu:** Key dạng số nguyên bị sắp xếp tăng dần, key còn lại giữ thứ tự thêm vào — muốn giữ nguyên thứ tự, thêm `"+"` trước mã số cho key thành non-integer.

## [Tổng kết](#summary)

Mục này gói lại toàn bộ những gì bạn vừa học về object, để bạn đối chiếu nhanh khi quên.

Objects là các associative arrays với một số feature đặc biệt. Nói đời thường: giống một cây từ điển, tra theo nhãn là ra đồ.

Chúng lưu trữ các properties (key-value pairs), trong đó:

- Property keys phải là strings hoặc symbols (thường là strings).
- Values có thể là bất kỳ loại nào.

Để truy cập một property, chúng ta có thể sử dụng:

- Dot notation: `obj.property`.
- Square brackets notation `obj["property"]`. Square brackets cho phép lấy key từ một variable, như `obj[varWithKey]`.

Các operators bổ sung:

- Để xóa một property: `delete obj.prop`.
- Để kiểm tra xem một property với key cho trước có tồn tại không: `"key" in obj`.
- Để iterate qua một object: vòng lặp `for (let key in obj)`.

Những gì chúng ta đã học trong chương này được gọi là "plain object", hoặc chỉ là `Object`. Nó là dạng object "sạch" nhất, chưa pha thêm tính năng gì.

Có nhiều kinds khác nhau của objects trong JavaScript:

- `Array` để lưu trữ các bộ sưu tập dữ liệu có thứ tự,
- `Date` để lưu trữ thông tin về date và time,
- `Error` để lưu trữ thông tin về lỗi.
- …Vân vân.

Chúng có các feature đặc biệt mà chúng ta sẽ học sau. Đôi khi người ta nói "Array type" hoặc "Date type". Nhưng chính thức, chúng không phải là các types riêng biệt. Tất cả đều thuộc về một single "object" data type, và chỉ extend nó theo nhiều cách khác nhau.

Objects trong JavaScript rất powerful. Ở đây chúng ta mới chỉ scratch the surface của một topic really huge. Hãy hình dung như mới đi được chặng đầu của một chuyến đường dài. Chúng ta sẽ làm việc chặt chẽ với objects và học thêm về chúng trong các parts sau của tutorial.

> **Tóm gọn 1 câu:** Object lưu cặp key-value với key là string/symbol, truy cập bằng dot hoặc ngoặc vuông, xóa bằng `delete`, kiểm tra bằng `in`, duyệt bằng `for..in` — đó là toàn bộ nền tảng cần nhớ.

---

---

## Tasks

## [Tasks](#tasks)

Phần này là bài tập để bạn tự tay luyện những gì vừa đọc. Làm trực tiếp trên sandbox, có tests kiểm tra sẵn.

### [Xin chào, object](#hello-object)

importance: 5

Viết code, một dòng cho mỗi action. Như viết checklist việc cần làm, mỗi việc một dòng:

1. Tạo một object trống `user`.
2. Thêm property `name` với value `John`.
3. Thêm property `surname` với value `Smith`.
4. Thay đổi giá trị của `name` thành `Pete`.
5. Xóa property `name` khỏi object.

solution

```
let user = {};
user.name = "John";
user.surname = "Smith";
user.name = "Pete";
delete user.name;
```

### [Check for emptiness](#check-for-emptiness)

importance: 5

Viết hàm `isEmpty(obj)` trả về `true` nếu object không có properties, `false` ngược lại. Kiểu như kiểm tra ngăn tủ còn trống hay đã có đồ.

Nó nên hoạt động như thế này:

```
let schedule = {};

alert( isEmpty(schedule) ); // true

schedule["8:30"] = "get up";

alert( isEmpty(schedule) ); // false
```

[Mở một sandbox với tests.](https://plnkr.co/edit/pUmzYUWsFLsINnYc?p=preview)

solution

Cách làm rất đời thường: cứ lục lọi qua object. Gặp ngay một property thì `return false` liền, khỏi cần xem tiếp.

```
function isEmpty(obj) {
  for (let key in obj) {
    // if the loop has started, there is a property
    return false;
  }
  return true;
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/T2UGamT15SRs5Zsd?p=preview)

### [Sum object properties](#sum-object-properties)

importance: 5

Chúng ta có một object lưu trữ salaries của team. Giống một bảng lương dán trên tủ: mỗi tên một số tiền.

```
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}
```

Viết code để sum tất cả salaries và lưu trong biến `sum`. Phải là `390` trong ví dụ trên.

Nếu `salaries` trống, thì kết quả phải là `0`. Giống cộng tiền lũy: không ai đóng thì tổng bằng không.

solution

```
let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
};

let sum = 0;
for (let key in salaries) {
  sum += salaries[key];
}

alert(sum); // 390
```

### [Multiply numeric property values by 2](#multiply-numeric-property-values-by-2)

importance: 3

Tạo một hàm `multiplyNumeric(obj)` nhân tất cả các numeric property values của `obj` với `2`. Chỉ nhân số thôi nhé, text thì để nguyên như cũ.

Ví dụ:

```
// before the call
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNumeric(menu);

// after the call
menu = {
  width: 400,
  height: 600,
  title: "My menu"
};
```

Xin lưu ý rằng `multiplyNumeric` không cần trả về gì. Nó nên modify object tại chỗ — giống sửa đồ ngay trong tủ, khỏi cần mang ra rồi đắp lại.

P.S. Sử dụng `typeof` để check cho một number ở đây.

[Mở một sandbox với tests.](https://plnkr.co/edit/Ug2Qh01TgHmOdIOL?p=preview)

solution

```
function multiplyNumeric(obj) {
  for (let key in obj) {
    if (typeof obj[key] == 'number') {
      obj[key] *= 2;
    }
  }
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/ktw3kzoedDNy1Lnq?p=preview)
