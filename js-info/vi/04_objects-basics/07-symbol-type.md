# Kiểu Symbol

> Nguồn: [https://javascript.info/symbol](https://javascript.info/symbol)

<!-- fetched: 2026-09-14 -->

Mục này trả lời câu hỏi: ngoài chuỗi (string), JavaScript còn cho dùng gì làm "tên khóa" của thuộc tính object?

Theo specification (bộ luật chính thức của JavaScript), chỉ có hai kiểu nguyên thủy (primitive) được dùng làm khóa thuộc tính của object:

- string (chuỗi), hoặc
- symbol.

Nếu bạn dùng kiểu khác, ví dụ số, JavaScript tự chuyển nó thành chuỗi. Vì vậy `obj[1]` giống hệt `obj["1"]`, và `obj[true]` giống hệt `obj["true"]`.

Cho đến giờ chúng ta chỉ dùng chuỗi.

Giờ hãy khám phá symbol và xem nó giúp được gì.

## [Symbols](#symbols)

Mục này giải thích symbol là gì và cách tạo ra nó.

Một "symbol" đại diện cho một định danh duy nhất. Hãy hình dung: mỗi lần bạn gọi `Symbol()` là bạn cắt một chiếc chìa khóa mới. Hai chiếc chìa khóa trông giống hệt nhau vẫn là hai chìa khác nhau — chỉ chiếc của bạn mới mở được ổ của bạn.

Giá trị symbol được tạo bằng `Symbol()`:

```
let id = Symbol();
```

Khi tạo, ta có thể gán cho symbol một description (còn gọi là symbol name), chủ yếu hữu ích khi debug — giống dán nhãn tên lên chìa khóa cho dễ nhớ:

```
// id là một symbol với description "id"
let id = Symbol("id");
```

Symbols được đảm bảo là duy nhất. Dù bạn tạo bao nhiêu symbol với description y hệt nhau, chúng vẫn là các giá trị khác nhau. Description chỉ là cái nhãn, không ảnh hưởng gì cả.

Ví dụ, đây là hai symbol cùng description – chúng không bằng nhau:

```
let id1 = Symbol("id");
let id2 = Symbol("id");

alert(id1 == id2); // false
```

Nếu bạn quen với Ruby hoặc một ngôn ngữ khác cũng có loại "symbols" – xin đừng nhầm. Symbol trong JavaScript là chuyện khác.

Tóm lại: symbol là một "giá trị nguyên thủy duy nhất" kèm description không bắt buộc. Xem tiếp ta dùng nó ở đâu.

**Symbols không tự chuyển sang string**

Phần này nói về một đặc tính gây bất ngờ của symbol: nó không chịu "biến hình" thành chuỗi như mọi giá trị khác.

Hầu hết các giá trị trong JavaScript đều tự ngầm chuyển sang chuỗi khi cần. Ví dụ, bạn có thể `alert` gần như giá trị nào cũng được. Symbol thì đặc biệt: nó không tự chuyển.

Ví dụ, `alert` này sẽ báo lỗi:

```
let id = Symbol("id");
alert(id); // TypeError: Cannot convert a Symbol value to a string
```

Đây là "hàng rào an toàn" của ngôn ngữ, vì chuỗi và symbol là hai thứ khác nhau căn bản và không nên vô tình biến cái này thành cái kia — như không nên gộp chìa khóa nhà với tờ giấy nhớ cùng túi.

Nếu thật sự muốn hiện một symbol, bạn phải gọi tường minh `.toString()`:

```
let id = Symbol("id");
alert(id.toString()); // Symbol(id), giờ nó hoạt động
```

Hoặc lấy thuộc tính `symbol.description` để chỉ hiện description:

```
let id = Symbol("id");
alert(id.description); // id
```

> **Tóm gọn 1 câu:** Symbol là "chìa khóa duy nhất" của JavaScript — tạo bằng `Symbol()`, không bao giờ trùng nhau, và không tự chuyển thành chuỗi.

## ["Hidden" properties](#hidden-properties)

Mục này cho thấy công dụng nổi bật nhất của symbol: giấu thuộc tính trong object mà code khác không đụng nhầm vào.

Symbols cho phép ta tạo thuộc tính "ẩn" trong một object, mà phần code khác không thể vô tình truy cập hay ghi đè.

Ví dụ, bạn đang làm việc với các object `user` thuộc về một thư viện của người khác. Bạn muốn gắn thêm định danh (identifier) cho chúng.

Hãy dùng symbol làm khóa:

```
let user = { // belongs to another code
  name: "John"
};

let id = Symbol("id");

user[id] = 1;

alert( user[id] ); // chúng ta có thể truy cập dữ liệu bằng symbol làm khóa
```

Vì sao dùng `Symbol("id")` tốt hơn chuỗi `"id"`?

Vì object `user` thuộc về một codebase khác, việc thêm field vào nó không an toàn — có thể phá hành vi có sẵn của code đó. Nhưng symbol thì không thể bị truy cập nhầm. Code của người khác không hề biết symbol mới của bạn, nên gắn symbol vào `user` là an toàn. Giống như bạn để một hòm riêng trong nhà thuê: chủ nhà vẫn sống bình thường, không biết và không đụng vào hòm của bạn.

Giả sử một script khác cũng muốn có định danh riêng của nó trong `user`, cho mục đích của nó.

Script đó có thể tự tạo `Symbol("id")` của riêng nó, như thế này:

```
// ...
let id = Symbol("id");

user[id] = "Their id value";
```

Sẽ không có xung đột giữa định danh của ta và của họ, vì các symbol luôn khác nhau, dù cùng tên.

…Nhưng nếu dùng chuỗi `"id"` thay vì symbol cho cùng mục đích, thì *sẽ* có xung đột:

```
let user = { name: "John" };

// Script của ta dùng thuộc tính "id"
user.id = "Our id value";

// ...Script khác cũng muốn "id" cho việc của nó...

user.id = "Their id value"
// Bùng! Bị script khác ghi đè mất rồi!
```

> **Tóm gọn 1 câu:** Symbol là khóa "hòm riêng" trong object người khác: không ai biết, không ai đụng vào, nên không bao giờ bị ghi đè nhầm.

### [Symbols trong một object literal](#symbols-in-an-object-literal)

Phần này chỉ ra cú pháp nhỏ nhưng dễ quên khi viết symbol ngay trong object literal.

Nếu muốn dùng symbol trong một object literal `{...}`, bạn cần bọc nó trong ngoặc vuông.

Như thế này:

```
let id = Symbol("id");

let user = {
  name: "John",
  [id]: 123 // không phải "id": 123
};
```

Vì ta cần giá trị của biến `id` làm khóa, chứ không phải chuỗi "id".

> **Tóm gọn 1 câu:** Dùng symbol làm khóa trong object literal thì phải bọc trong ngoặc vuông `[id]` — thiếu ngoặc là thành chuỗi "id".

### [Symbols được bỏ qua bởi for…in](#symbols-are-skipped-by-for-in)

Phần này giải thích vì sao thuộc tính symbol là "ẩn" với các vòng lặp và hàm liệt kê thông thường.

Các thuộc tính symbol không xuất hiện trong vòng lặp `for..in`.

Ví dụ:

```
let id = Symbol("id");
let user = {
  name: "John",
  age: 30,
  [id]: 123
};

for (let key in user) alert(key); // name, age (không có symbols)

// truy cập trực tiếp bằng symbol vẫn hoạt động
alert( "Direct: " + user[id] ); // Direct: 123
```

[Object.keys(user)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) cũng bỏ qua chúng. Đó là một phần của nguyên tắc chung "giấu các thuộc tính symbol". Nếu một script khác hoặc thư viện nào đó lặp qua object của ta, nó sẽ không vô tình đụng vào thuộc tính symbol.

Ngược lại, [Object.assign](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign) chép cả thuộc tính chuỗi lẫn symbol:

```
let id = Symbol("id");
let user = {
  [id]: 123
};

let clone = Object.assign({}, user);

alert( clone[id] ); // 123
```

Không có gì nghịch lý ở đây. Đó là chủ ý của thiết kế: khi clone hoặc gộp object, ta thường muốn *tất cả* thuộc tính được chép theo (bao gồm cả symbol như `id`).

> **Tóm gọn 1 câu:** `for..in` và `Object.keys` không thấy thuộc tính symbol, nhưng `Object.assign` vẫn chép đủ — một chỗ để ẩn, một chỗ để chép trọn.

## [Global symbols](#global-symbols)

Mục này trả lời: nếu ta *muốn* hai symbol cùng tên là một, phải làm sao?

Như đã thấy, thường thì mọi symbol đều khác nhau, dù cùng tên. Nhưng đôi khi ta muốn các symbol cùng tên là cùng một thực thể. Ví dụ, các phần khác nhau của ứng dụng đều muốn truy cập symbol `"id"` và hiểu rằng đó là đúng một thuộc tính duy nhất.

Để làm điều đó, có một *global symbol registry* — hãy tưởng tượng nó như sổ đăng ký chung của thành phố: ai đăng ký tên nào thì dùng chung một bản.

Ta có thể tạo symbol trong registry và truy cập về sau; nó đảm bảo các lần truy cập cùng tên luôn trả về đúng một symbol.

Để đọc (và tạo nếu chưa có) một symbol từ registry, dùng `Symbol.for(key)`.

Lời gọi này kiểm tra registry toàn cục: nếu đã có symbol với tên `key` thì trả về nó, ngược lại tạo symbol mới `Symbol(key)` và lưu vào registry dưới `key` đó.

Ví dụ:

```
// đọc từ global registry
let id = Symbol.for("id"); // nếu symbol chưa tồn tại, nó được tạo

// đọc lại (có thể từ một phần khác của code)
let idAgain = Symbol.for("id");

// cùng một symbol
alert( id === idAgain ); // true
```

Các symbol trong registry gọi là *global symbols*. Nếu bạn muốn một symbol dùng chung cho cả ứng dụng, truy cập được ở mọi nơi trong code – thì đây chính là thứ đó.

**Nghe giống Ruby**

Phần này dừng lại để tránh nhầm lẫn với ngôn ngữ khác.

Trong một số ngôn ngữ, như Ruby, mỗi tên chỉ có đúng một symbol.

Trong JavaScript, như ta thấy, điều đó chỉ đúng với global symbols.

> **Tóm gọn 1 câu:** Muốn symbol cùng tên là một, dùng `Symbol.for(key)` — nó tra và tạo trong sổ đăng ký chung, ai gọi cũng nhận về đúng một symbol.

### [Symbol.keyFor](#symbol-keyfor)

Phần này giới thiệu hàm làm việc ngược lại với `Symbol.for`.

Với global symbols, `Symbol.for(key)` trả về symbol theo tên. Muốn ngược lại – trả về tên theo symbol – dùng `Symbol.keyFor(sym)`:

Ví dụ:

```
// lấy symbol theo tên
let sym = Symbol.for("name");
let sym2 = Symbol.for("id");

// lấy tên theo symbol
alert( Symbol.keyFor(sym) ); // name
alert( Symbol.keyFor(sym2) ); // id
```

`Symbol.keyFor` tra trong global registry để tìm tên của symbol. Vì vậy nó không hoạt động với symbol thường (không global). Nếu symbol không phải global, nó sẽ không tìm thấy và trả về `undefined`.

Tuy nhiên, mọi symbol đều có thuộc tính `description`.

Ví dụ:

```
let globalSymbol = Symbol.for("name");
let localSymbol = Symbol("name");

alert( Symbol.keyFor(globalSymbol) ); // name, global symbol
alert( Symbol.keyFor(localSymbol) ); // undefined, not global

alert( localSymbol.description ); // name
```

> **Tóm gọn 1 câu:** `Symbol.for(key)` và `Symbol.keyFor(sym)` là cặp đôi hoàn hảo trong registry toàn cục — một bên lấy symbol theo tên, một bên lấy tên theo symbol.

## [System symbols](#system-symbols)

Mục này hé mở một "xưởng máy" bên trong JavaScript mà bạn có thể tinh chỉnh.

JavaScript dùng nội bộ nhiều "system" symbols, và ta có thể dùng chúng để tinh chỉnh nhiều mặt hành vi của object.

Chúng được liệt kê trong specification tại bảng [Well-known symbols](https://tc39.github.io/ecma262/#sec-well-known-symbols):

- `Symbol.hasInstance`
- `Symbol.isConcatSpreadable`
- `Symbol.iterator`
- `Symbol.toPrimitive`
- …vân vân.

Ví dụ, `Symbol.toPrimitive` cho phép ta mô tả cách object chuyển thành giá trị nguyên thủy. Ta sẽ gặp ngay phần sau.

Các symbol khác cũng sẽ trở nên thân quen dần khi ta học tới từng tính năng tương ứng của ngôn ngữ.

> **Tóm gọn 1 câu:** JavaScript có sẵn nhiều "ổ điều chỉnh" dạng `Symbol.*` — mỗi cái chỉnh một hành vi built-in, học tới đâu dùng tới đó.

## [Tổng kết](#summary)

Mục này gói lại toàn bộ những gì cần nhớ về Symbol.

`Symbol` là một kiểu nguyên thủy dùng cho các định danh duy nhất.

Symbols được tạo bằng lời gọi `Symbol()` kèm description (tên) không bắt buộc.

Symbols luôn là các giá trị khác nhau, dù cùng tên. Nếu muốn các symbol cùng tên bằng nhau, hãy dùng global registry: `Symbol.for(key)` trả về (và tạo nếu cần) một global symbol với `key` làm tên. Nhiều lần gọi `Symbol.for` với cùng `key` trả về đúng một symbol.

Symbols có hai mục đích dùng chính:

1. Thuộc tính object "ẩn".

   Khi muốn thêm một thuộc tính vào object "thuộc về" script khác hoặc thư viện, ta tạo một symbol và dùng nó làm khóa. Thuộc tính symbol không xuất hiện trong `for..in`, nên sẽ không bị xử lý nhầm cùng các thuộc tính khác. Nó cũng không bị truy cập trực tiếp, vì script khác không có symbol của ta. Nhờ vậy, thuộc tính được bảo vệ khỏi việc dùng nhầm hoặc ghi đè.

   Nói cách khác, ta có thể "lén" giấu thứ mình cần vào object mà người khác không nên nhìn thấy, bằng thuộc tính symbol.
2. Có nhiều system symbols do JavaScript sử dụng, truy cập được qua `Symbol.*`. Ta có thể dùng chúng để thay đổi một số hành vi built-in. Ví dụ, về sau ta sẽ dùng `Symbol.iterator` cho [iterables](/iterable), `Symbol.toPrimitive` để cài đặt [chuyển object thành giá trị nguyên thủy](/object-toprimitive), vân vân.

Về mặt kỹ thuật, symbol không phải ẩn 100%. Có một hàm built-in [Object.getOwnPropertySymbols(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols) cho phép lấy tất cả các symbol. Còn [Reflect.ownKeys(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys) trả về *tất cả* khóa của object, kể cả symbol. Nhưng hầu hết các thư viện, hàm built-in và cú pháp ngôn ngữ đều không dùng những hàm này.

> **Tóm gọn 1 câu:** Symbol là khóa duy nhất của object — dùng để giấu thuộc tính an toàn hoặc chỉnh hành vi built-in qua các `Symbol.*` có sẵn.
