# JSON methods, toJSON

> Nguồn: [https://javascript.info/json](https://javascript.info/json)

<!-- fetched: 2026-09-14 -->

Hãy tưởng tượng chúng ta có một object phức tạp, và muốn biến nó thành một string. Mục đích là để gửi qua mạng, hoặc đơn giản là in ra xem log.

Một string như vậy cần chứa đầy đủ các thuộc tính quan trọng. Thiếu một cái là dữ liệu gửi đi sai sự thật.

Chúng ta có thể tự viết code chuyển đổi như thế này:

```
let user = {
  name: "John",
  age: 30,

  toString() {
    return `{name: "${this.name}", age: ${this.age}}`;
  }
};

alert(user); // {name: "John", age: 30}
```

…Nhưng đời không đơn giản vậy. Trong lúc phát triển, người ta liên tục thêm thuộc tính mới, đổi tên hay xóa thuộc tính cũ. Cứ mỗi lần vậy lại phải sửa `toString` một lần — dễ thành cơn ác mộng. Viết vòng lặp qua từng thuộc tính thì được, nhưng nếu object chứa object con bên trong thì sao? Ta phải xử lý chuyển đổi cho cả chúng nữa.

May mắn là chúng ta không cần tự tay viết code cho chuyện này. Bài toán này đã có người giải rồi — đó chính là JSON.

> **Tóm gọn 1 câu:** Muốn biến object thành string để gửi đi mà không phải tự viết code chuyển đổi, ta dùng JSON.

## [JSON.stringify](#json-stringify)

Mục này giới thiệu JSON — "ngôn ngữ chung" để đóng gói dữ liệu thành string. Hiểu được nó, bạn mới gửi được object giữa các nơi khác nhau.

[JSON](https://en.wikipedia.org/wiki/JSON) (JavaScript Object Notation) là một định dạng chung để diễn tả giá trị và object dưới dạng văn bản. Nó được mô tả trong chuẩn [RFC 4627](https://tools.ietf.org/html/rfc4627). Ban đầu JSON được tạo ra cho JavaScript, nhưng sau này nhiều ngôn ngữ khác cũng có sẵn thư viện để đọc ghi nó. Nhờ vậy, khi phía client dùng JavaScript còn server viết bằng Ruby/PHP/Java/ngôn ngữ gì cũng được, hai bên vẫn trao đổi dữ liệu với nhau dễ dàng — giống hai người nói khác tiếng mẹ đẻ nhưng cùng dùng tiếng Anh để giao tiếp.

JavaScript cung cấp hai methods:

- `JSON.stringify` để chuyển object thành JSON.
- `JSON.parse` để chuyển JSON trở lại thành object.

Nói đơn giản: `stringify` là "đóng gói hàng để gửi", `parse` là "mở gói hàng khi nhận".

Ví dụ, đây là cách `JSON.stringify` một student:

```
let student = {
  name: 'John',
  age: 30,
  isAdmin: false,
  courses: ['html', 'css', 'js'],
  spouse: null
};

let json = JSON.stringify(student);

alert(typeof json); // we've got một string!

alert(json);
/* JSON-encoded object:
{
  "name": "John",
  "age": 30,
  "isAdmin": false,
  "courses": ["html", "css", "js"],
  "spouse": null
}
*/
```

Method `JSON.stringify(student)` nhận vào object và biến nó thành một string.

String `json` thu được được gọi là object đã *JSON-encoded*, hay *serialized*, *stringified*, *marshalled* — gọi kiểu gì cũng vậy, nghĩa đều là "đã đóng gói thành chuỗi". Giờ ta có thể gửi nó qua mạng hoặc cất vào nơi lưu trữ dữ liệu đơn giản.

Lưu ý rằng object sau khi JSON-encoded khác object gốc ở vài điểm quan trọng:

- String dùng double quotes `"..."`. JSON không chấp nhận single quotes hay backticks. Vì vậy `'John'` thành `"John"`.
- Tên thuộc tính cũng bị bắt buộc bọc trong double quotes. Vì vậy `age:30` thành `"age":30`.

Hãy hình dung object literal như lời nói tự nhiên của JavaScript, còn JSON là mẫu đơn từ phải điền đúng chỗ — nghiêm ngặt hơn, nhưng ai đọc cũng hiểu.

`JSON.stringify` dùng được cho cả các giá trị nguyên thủy (primitive), không riêng gì object.

JSON hỗ trợ các kiểu dữ liệu sau:

- Objects `{ ... }`
- Arrays `[ ... ]`
- Primitives:
  - strings,
  - numbers,
  - boolean values `true/false`,
  - `null`.

Ví dụ:

```
// một number trong JSON là chỉ một number
alert( JSON.stringify(1) ) // 1

// một string trong JSON vẫn là một string, nhưng double-quoted
alert( JSON.stringify('test') ) // "test"

alert( JSON.stringify(true) ); // true

alert( JSON.stringify([1, 2, 3]) ); // [1,2,3]
```

JSON là một đặc tả chỉ chứa dữ liệu và không phụ thuộc ngôn ngữ nào. Vì vậy một số thuộc tính riêng của JavaScript sẽ bị `JSON.stringify` bỏ qua. Hãy tưởng tượng JSON như một vali chỉ nhận đồ vải — đồ trang sức (thứ riêng của JS) phải để lại ở nhà.

Cụ thể là những thứ sau bị bỏ quách:

- Function properties (các method).
- Symbolic keys và values.
- Properties mà lưu `undefined`.

```
let user = {
  sayHi() { // bị ignored
    alert("Hello");
  },
  [Symbol("id")]: 123, // bị ignored
  something: undefined // bị ignored
};

alert( JSON.stringify(user) ); // {} (empty object)
```

Thường thì hành vi đó là ổn. Nếu bạn không muốn vậy, cứ đọc tiếp — chúng ta sẽ sớm xem cách tùy chỉnh quá trình chuyển đổi.

Điểm hay là object lồng nhau (nested objects) được hỗ trợ và tự động chuyển đổi luôn.

Ví dụ:

```
let meetup = {
  title: "Conference",
  room: {
    number: 23,
    participants: ["john", "ann"]
  }
};

alert( JSON.stringify(meetup) );
/* Whole structure được stringified:
{
  "title":"Conference",
  "room":{"number":23,"participants":["john","ann"]},
}
*/
```

Giới hạn quan trọng: JSON không xử lý được circular references — tức là hai object trỏ ngược vào nhau. Ví dụ như hai người chìa điện thoại để chụp nhau, mãi mãi không xong.

Ví dụ:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: ["john", "ann"]
};

meetup.place = room;       // meetup references room
room.occupiedBy = meetup; // room references meetup

JSON.stringify(meetup); // Error: Converting circular structure đến JSON
```

Ở đây, quá trình chuyển đổi thất bại vì circular reference: `room.occupiedBy` trỏ tới `meetup`, mà `meetup.place` lại trỏ ngược về `room`:

![](/article/json/json-meetup.svg)

> **Tóm gọn 1 câu:** `JSON.stringify` biến object thành string JSON để gửi đi, nhưng bỏ qua function/symbol/undefined và báo lỗi nếu có circular reference.

## [Excluding và transforming: replacer](#excluding-and-transforming-replacer)

Mục này nói về tham số thứ hai của `JSON.stringify` — cách lọc hoặc sửa dữ liệu lúc đóng gói. Bạn cần nó khi muốn loại bỏ thuộc tính gây lỗi hoặc chỉ lấy một phần dữ liệu.

Cú pháp đầy đủ của `JSON.stringify` là:

```
let json = JSON.stringify(value[, replacer, space])
```

value
:   Một value để encode.

replacer
:   Array của properties để encode hoặc một mapping function `function(key, value)`.

space
:   Amount của space để sử dụng cho formatting

Phần lớn thời gian, `JSON.stringify` chỉ được dùng với tham số đầu tiên. Nhưng nếu bạn muốn chỉnh sửa tinh vi quá trình chuyển đổi, ví dụ như lọc bỏ circular references, hãy dùng tham số thứ hai.

Nếu bạn truyền vào một mảng tên các property, chỉ những property đó mới được encode. Còn lại bị bỏ qua hết — giống như khoanh sơ đồ chỉ những phòng được phép xem.

Ví dụ:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, ['title', 'participants']) );
// {"title":"Conference","participants":[{},{}]}
```

Ở đây chúng ta xử sự quá khắt khe. Danh sách property được áp dụng cho toàn bộ cấu trúc object. Vì vậy các object trong `participants` thành rỗng, vì `name` không có trong danh sách.

Hãy đưa vào danh sách mọi property, trừ `room.occupiedBy` — thứ sẽ gây ra circular reference:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']) );
/*
{
  "title":"Conference",
  "participants":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

Giờ thì mọi thứ trừ `occupiedBy` đều được serialized. Nhưng danh sách property nhìn khá là dài dòng.

May thay, chúng ta có thể dùng một function thay cho mảng làm `replacer`.

Function này sẽ được gọi cho từng cặp `(key, value)`, và nó cần trả về giá trị "thay thế". Giá trị trả về sẽ được dùng thay cho giá trị gốc. Nếu trả về `undefined` thì giá trị đó bị bỏ qua hẳn. Function giống người soát vé: khách nào có vé (return giá trị) thì đi tiếp, khách nào không (return `undefined`) thì đuổi ra khỏi kết quả.

Trong trường hợp của chúng ta, cứ trả về `value` nguyên bản cho mọi thứ, trừ `occupiedBy`. Để bỏ qua `occupiedBy`, đoạn code dưới đây trả về `undefined`:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

alert( JSON.stringify(meetup, function replacer(key, value) {
  alert(`${key}: ${value}`);
  return (key == 'occupiedBy') ? undefined : value;
}));

/* key:value pairs mà come đến replacer:
:             [object Object]
title:        Conference
participants: [object Object],[object Object]
0:            [object Object]
name:         John
1:            [object Object]
name:         Alice
place:        [object Object]
number:       23
occupiedBy: [object Object]
*/
```

Lưu ý rằng `replacer` function nhận mọi cặp key/value, bao gồm cả object lồng bên trong và phần tử trong mảng. Nó được áp dụng đệ quy. Giá trị của `this` bên trong `replacer` là object đang chứa property hiện tại.

Lần gọi đầu tiên là đặc biệt. Nó dùng một "wrapper object" đặc biệt: `{"": meetup}`. Nói cách khác, cặp `(key, value)` đầu tiên có key rỗng, và value là chính object đích. Đó là lý do dòng đầu tiên là `":[object Object]"` trong ví dụ trên.

Ý tưởng ở đây là trao cho `replacer` càng nhiều quyền càng tốt: nó có cơ hội phân tích và thay thế/bỏ qua ngay cả cả một object lớn nếu cần.

> **Tóm gọn 1 câu:** Tham số `replacer` giúp lọc dữ liệu lúc stringify — truyền mảng tên property để chọn lọc, hoặc truyền function `(key, value)` để quyết định linh hoạt từng giá trị (trả `undefined` để bỏ).

## [Formatting: space](#formatting-space)

Mục này nói về cách làm JSON in ra đẹp mắt, thụt dòng gọn gàng. Hữu ích khi bạn muốn đọc log hay lưu file cho người đọc.

Tham số thứ ba của `JSON.stringify(value, replacer, space)` là số khoảng trắng dùng để định dạng đẹp.

Trước đó, mọi object khi stringify đều nằm trên một dòng, không thụt dòng và nhiều khoảng trắng thừa. Điều đó ổn khi bạn muốn gửi object qua mạng. Còn tham số `space` chỉ phục vụ mục đích làm output đẹp mà thôi.

Ở đây `space = 2` bảo JavaScript hiển thị object lồng nhau trên nhiều dòng, thụt 2 khoảng trắng bên trong mỗi object:

```
let user = {
  name: "John",
  age: 25,
  roles: {
    isAdmin: false,
    isEditor: true
  }
};

alert(JSON.stringify(user, null, 2));
/* hai-space indents:
{
  "name": "John",
  "age": 25,
  "roles": {
    "isAdmin": false,
    "isEditor": true
  }
}
*/

/* cho JSON.stringify(user, null, 4) result sẽ là more indented:
{
    "name": "John",
    "age": 25,
    "roles": {
        "isAdmin": false,
        "isEditor": true
    }
}
*/
```

Tham số thứ ba cũng có thể là một string. Khi đó, string đó được dùng để thụt dòng thay cho số khoảng trắng. Ví dụ bạn có thể truyền `'\t'` để thụt bằng tab.

Nhớ nhé: `space` chỉ dùng để in đẹp cho dễ đọc, không ảnh hưởng gì tới dữ liệu bên trong.

> **Tóm gọn 1 câu:** Tham số `space` của `JSON.stringify` chỉ làm JSON in ra có thụt dòng đẹp mắt để đọc, còn khi gửi qua mạng thì cứ để mặc định cho gọn.

## [Custom "toJSON"](#custom-tojson)

Mục này giới thiệu `toJSON` — cách bạn tự quyết định object của mình sẽ thành gì khi bị stringify. Cần nó khi chuyển đổi mặc định cho kết quả không như ý.

Giống như `toString` cho việc chuyển thành string, một object có thể cung cấp method `toJSON` cho việc chuyển thành JSON. `JSON.stringify` sẽ tự động gọi nó nếu method này có mặt. Nó giống như bạn để sẵn sẵn một "hướng dẫn đóng gói" — ai đóng gói chỉ cần đọc theo, không phải tự mò.

Ví dụ:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  date: new Date(Date.UTC(2017, 0, 1)),
  room
};

alert( JSON.stringify(meetup) );
/*
  {
    "title":"Conference",
    "date":"2017-01-01T00:00:00.000Z",  // (1)
    "room": {"number":23}               // (2)
  }
*/
```

Ở đây ta thấy `date` `(1)` đã biến thành một string. Đó là vì tất cả các object `Date` đều có sẵn một method `toJSON` trả về string theo dạng như vậy.

Giờ hãy thêm một `toJSON` tự viết cho object `room` `(2)` của chúng ta:

```
let room = {
  number: 23,
  toJSON() {
    return this.number;
  }
};

let meetup = {
  title: "Conference",
  room
};

alert( JSON.stringify(room) ); // 23

alert( JSON.stringify(meetup) );
/*
  {
    "title":"Conference",
    "room": 23
  }
*/
```

Như bạn thấy, `toJSON` được dùng cho cả khi gọi trực tiếp `JSON.stringify(room)` lẫn khi `room` nằm lồng bên trong một object khác đang được encode.

> **Tóm gọn 1 câu:** Method `toJSON` của object cho phép bạn tự định nghĩa object sẽ được chuyển thành gì khi `JSON.stringify` chạy, và nó được tự động áp dụng ở mọi mức lồng nhau.

## [JSON.parse](#json-parse)

Mục này nói về chiều ngược lại: đọc JSON thành object. Bạn cần nó mỗi khi nhận dữ liệu JSON từ server hoặc từ file.

Để decode một JSON-string, chúng ta cần một method khác tên là [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse). Nếu `stringify` là đóng gói hàng, thì `parse` là mở gói và sắp hàng lại lên kệ.

Syntax:

```
let value = JSON.parse(str[, reviver]);
```

str
:   JSON-string để parse.

reviver
:   Optional function(key,value) sẽ được called cho mỗi `(key, value)` pair và có thể transform value.

Ví dụ:

```
// stringified array
let numbers = "[0, 1, 2, 3]";

numbers = JSON.parse(numbers);

alert( numbers[1] ); // 1
```

Hoặc cho nested objects:

```
let userData = '{ "name": "John", "age": 35, "isAdmin": false, "friends": [0,1,2,3] }';

let user = JSON.parse(userData);

alert( user.friends[1] ); // 1
```

JSON có thể phức tạp tùy ý: object và array đều chứa được các object và array khác bên trong. Nhưng tất cả phải tuân theo đúng định dạng JSON.

Đây là những lỗi hay gặp khi tự tay viết JSON (thỉnh thoảng ta buộc phải viết nó khi debug):

```
let json = `{
  name: "John",                     // mistake: property name không có quotes
  "surname": 'Smith',               // mistake: single quotes trong value (phải là double)
  'isAdmin': false                  // mistake: single quotes trong key (phải là double)
  "birthday": new Date(2000, 2, 3), // mistake: không có "new" được allowed, chỉ bare values
  "friends": [0,1,2,3]              // tại đây tất cả fine
}`;
```

Ngoài ra, JSON không hỗ trợ comment. Thêm một comment vào JSON là biến nó thành dữ liệu hỏng ngay.

Có một định dạng khác tên là [JSON5](https://json5.org/), cho phép key không cần quotes, cho viết comment v.v. Nhưng đây là một thư viện riêng, không nằm trong chuẩn của ngôn ngữ.

JSON thường nghiêm ngặt như vậy không phải vì các tác giả lười, mà để ai triển khai trình đọc JSON cũng làm được dễ dàng, đáng tin và cực nhanh.

> **Tóm gọn 1 câu:** `JSON.parse` biến string JSON trở lại thành object, nhưng chuỗi JSON phải đúng chuẩn nghiêm ngặt — đủ double quotes, không comment, không giá trị đặc biệt.

## [Sử dụng reviver](#using-reviver)

Mục này giới thiệu `reviver` — hàm "hồi sinh" dữ liệu lúc parse. Cần nó khi JSON trả về string ngày tháng, mà bạn muốn nó thành object `Date` đúng nghĩa.

Hãy tưởng tượng, chúng ta nhận được một `meetup` object đã stringified từ server.

Nó trông như thế này:

```
// title: (meetup title), date: (meetup date)
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';
```

…Và giờ chúng ta cần *deserialize* nó, tức là biến ngược trở lại thành JavaScript object.

Hãy làm điều đó bằng cách gọi `JSON.parse`:

```
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';

let meetup = JSON.parse(str);

alert( meetup.date.getDate() ); // Error!
```

À phe! Một error!

Value của `meetup.date` là một string, không phải một object `Date`. Làm sao `JSON.parse` biết được rằng nó nên biến string đó thành `Date`? Nó đâu có biết — JSON chỉ chứa văn bản thuần, nên mọi nhãn mác đều phải do ta tự gắn lại.

Hãy truyền vào `JSON.parse` một hàm hồi sinh (reviving function) làm tham số thứ hai. Hàm này trả về mọi giá trị nguyên bản, riêng `date` thì biến thành `Date`:

```
let str = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';

let meetup = JSON.parse(str, function(key, value) {
  if (key == 'date') return new Date(value);
  return value;
});

alert( meetup.date.getDate() ); // work giờ!
```

Nhân tiện, cách này dùng được cho object lồng nhau cả:

```
let schedule = `{
  "meetups": [
    {"title":"Conference","date":"2017-11-30T12:00:00.000Z"},
    {"title":"Birthday","date":"2017-04-18T12:00:00.000Z"}
  ]
}`;

schedule = JSON.parse(schedule, function(key, value) {
  if (key == 'date') return new Date(value);
  return value;
});

alert( schedule.meetups[1].date.getDate() ); // work!
```

> **Tóm gọn 1 câu:** Truyền hàm `reviver` làm tham số thứ hai của `JSON.parse` để biến các giá trị "trơ" như string ngày tháng thành object đúng loại khi đọc JSON.

## [Tổng kết](#summary)

- JSON là một định dạng dữ liệu có chuẩn riêng, độc lập, và có thư viện cho gần như mọi ngôn ngữ lập trình.
- JSON hỗ trợ plain objects, arrays, strings, numbers, booleans, và `null`.
- JavaScript cung cấp methods [JSON.stringify](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) để serialize thành JSON và [JSON.parse](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse) để đọc từ JSON.
- Cả hai methods đều hỗ trợ transformer functions cho việc đọc/ghi thông minh.
- Nếu một object có `toJSON`, method đó sẽ được `JSON.stringify` gọi đến.

> **Tóm gọn 1 câu:** JSON đóng gói và mở gói dữ liệu bằng `JSON.stringify` / `JSON.parse`, hỗ trợ tùy biến qua `replacer`, `reviver` và `toJSON`.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Turn object vào JSON và back](#turn-the-object-into-json-and-back)

mức độ quan trọng: 5

Turn `user` thành JSON rồi đọc nó trở lại thành một biến khác.

```
let user = {
  name: "John Smith",
  age: 35
};
```

lời giải

```
let user = {
  name: "John Smith",
  age: 35
};

let user2 = JSON.parse(JSON.stringify(user));
```

### [Exclude backreferences](#exclude-backreferences)

mức độ quan trọng: 5

Trong các trường hợp đơn giản của circular references, ta có thể loại một property gây lỗi khỏi quá trình serialization bằng cách nêu tên nó.

Nhưng đôi khi không thể chỉ dùng tên, vì tên đó có thể vừa xuất hiện trong circular references vừa là property bình thường. Khi đó ta phải kiểm tra property bằng giá trị của nó.

Viết `replacer` function để stringify everything, nhưng remove properties mà references `meetup`:

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  occupiedBy: [{name: "John"}, {name: "Alice"}],
  place: room
};

// circular references
room.occupiedBy = meetup;
meetup.self = meetup;

alert( JSON.stringify(meetup, function replacer(key, value) {
  /* your code */
}));

/* result nên là:
{
  "title":"Conference",
  "occupiedBy":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

lời giải

```
let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  occupiedBy: [{name: "John"}, {name: "Alice"}],
  place: room
};

room.occupiedBy = meetup;
meetup.self = meetup;

alert( JSON.stringify(meetup, function replacer(key, value) {
  return (key != "" && value == meetup) ? undefined : value;
}));

/*
{
  "title":"Conference",
  "occupiedBy":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
```

Ở đây chúng ta cũng cần kiểm tra thêm `key==""` để loại lần gọi đầu tiên — nơi mà `value` là `meetup` là chuyện hoàn toàn bình thường.
