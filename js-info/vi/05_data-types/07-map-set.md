# Map và Set

> Nguồn: [https://javascript.info/map-set](https://javascript.info/map-set)

<!-- fetched: 2026-09-14 -->

Phần này giới thiệu hai cấu trúc dữ liệu mới: `Map` và `Set`. Bạn cần chúng vì object và array không gánh hết được mọi bài toán lưu trữ.

Cho đến giờ, chúng ta đã học về hai cấu trúc dữ liệu phức tạp:

- Object dùng để lưu tập hợp theo key, như sổ liên lạc: mỗi tên ghi kèm một thông tin.
- Array dùng để lưu tập hợp có thứ tự, như dãy tủ đánh số thứ tự.

Nhưng đời thực phức tạp hơn vậy. Đó là lý do `Map` và `Set` ra đời.

## [Map](#map)

[Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) là một tập hợp các cặp key–value, giống object. Điểm khác lớn nhất: `Map` cho phép key thuộc kiểu nào cũng được.

Hãy hình dung `Map` như tủ gửi đồ ở siêu thị. Vé gửi đồ có thể là tờ giấy, thẻ nhựa hay mã QR — tủ vẫn nhận. Còn object thì chỉ nhận "vé dạng chữ" (string/symbol).

Các methods và properties:

- [`new Map()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map) – tạo một map mới.
- [`map.set(key, value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set) – lưu `value` theo `key`.
- [`map.get(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get) – lấy `value` theo `key`; trả về `undefined` nếu `key` không có trong map.
- [`map.has(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has) – trả về `true` nếu `key` tồn tại, `false` nếu ngược lại.
- [`map.delete(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/delete) – xóa phần tử (cặp key/value) theo `key`.
- [`map.clear()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/clear) – xóa sạch mọi thứ trong map.
- [`map.size`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size) – trả về số phần tử hiện có.

Ví dụ:

```
let map = new Map();

map.set('1', 'str1');   // một string key
map.set(1, 'num1');     // một numeric key
map.set(true, 'bool1'); // một boolean key

// remember regular Object? nó sẽ convert keys đến string
// Map giữ type, vì vậy hai cái này là different:
alert( map.get(1)   ); // 'num1'
alert( map.get('1') ); // 'str1'

alert( map.size ); // 3
```

Như bạn thấy, khác với object, key không bị đổi thành string. Key kiểu gì cũng dùng được.

`map[key]` không phải cách đúng để dùng `Map`

Dù `map[key]` cũng chạy được — ví dụ `map[key] = 2` — thì nó lại coi `map` như một object thường. Tức là chịu mọi giới hạn của object: key chỉ là string/symbol.

Vì vậy, hãy dùng các method của map: `set`, `get` và các method khác.

**Map cũng có thể dùng object làm key.**

Ví dụ:

```
let john = { name: "John" };

// cho mỗi user, hãy store visits count của họ
let visitsCountMap = new Map();

// john là key cho map
visitsCountMap.set(john, 123);

alert( visitsCountMap.get(john) ); // 123
```

Dùng object làm key là một tính năng nổi bật và quan trọng nhất của `Map`. `Object` thì không làm được. Object có thể dùng string làm key, nhưng không thể dùng một object khác làm key.

Hãy thử:

```
let john = { name: "John" };
let ben = { name: "Ben" };

let visitsCountObj = {}; // try để sử dụng một object

visitsCountObj[ben] = 234; // try để sử dụng ben object như key
visitsCountObj[john] = 123; // try để sử dụng john object như key, ben object sẽ bị replaced

// Đó là những gì got written!
alert( visitsCountObj["[object Object]"] ); // 123
```

Vì `visitsCountObj` là object, nó đổi mọi object key như `john` và `ben` thành cùng một string `"[object Object]"`. Chắc chắn không phải điều ta muốn. Kiểu này giống như gửi hai bức thư khác nhau mà bưu điện gắn chung một nhãn, thế là thư sau đè thư trước.

How `Map` compares keys

Để so keys có bằng nhau hay không, `Map` dùng thuật toán [SameValueZero](https://tc39.github.io/ecma262/#sec-samevaluezero). Nó gần giống so sánh chặt `===`. Khác biệt duy nhất: `NaN` được coi là bằng `NaN`. Nên `NaN` cũng dùng làm key được.

Thuật toán này không thể thay đổi hay tùy chỉnh.

Chaining

Mỗi lần gọi `map.set` trả về chính map đó. Nên ta có thể "xích" các lời gọi liên tiếp:

```
map.set('1', 'str1')
  .set(1, 'num1')
  .set(true, 'bool1');
```

> **Tóm gọn 1 câu:** Map là "object nâng cấp" — key kiểu gì cũng nhận, từ số, boolean đến cả object.

## [Iteration qua Map](#iteration-over-map)

Mục này nói về ba cách duyệt qua một map: keys, values và entries. Biết cách duyệt giúp bạn lấy dữ liệu ra để xử lý hoặc hiển thị.

Để lặp qua một `map`, có 3 methods:

- [`map.keys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/keys) – trả về một iterable cho keys,
- [`map.values()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/values) – trả về một iterable cho values,
- [`map.entries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/entries) – trả về một iterable cho các cặp `[key, value]`, được dùng mặc định trong `for..of`.

Ví dụ:

```
let recipeMap = new Map([
  ['cucumber', 500],
  ['tomatoes', 350],
  ['onion',    50]
]);

// iterate qua keys (vegetables)
for (let vegetable of recipeMap.keys()) {
  alert(vegetable); // cucumber, tomatoes, onion
}

// iterate qua values (amounts)
for (let amount of recipeMap.values()) {
  alert(amount); // 500, 350, 50
}

// iterate qua [key, value] entries
for (let entry of recipeMap) { // same như of recipeMap.entries()
  alert(entry); // cucumber,500 (và vân vân)
}
```

Insertion order được used

Duyệt theo đúng thứ tự bạn đã thêm dữ liệu vào. `Map` giữ nguyên thứ tự đó — khác với object thường. Hãy nghĩ như xếp hàng: ai đến trước được phục vụ trước.

Bên cạnh đó, `Map` có sẵn method `forEach`, giống hệt `Array`:

```
// runs function cho mỗi (key, value) pair
recipeMap.forEach( (value, key, map) => {
  alert(`${key}: ${value}`); // cucumber: 500 v.v.
});
```

> **Tóm gọn 1 câu:** Map có ba cách duyệt — `keys()`, `values()`, `entries()` — và luôn đi theo đúng thứ tự thêm vào.

## [Object.entries: Map từ Object](#object-entries-map-from-object)

Phần này chỉ cách biến một object thường thành `Map`. Bạn cần nó khi muốn nâng dữ liệu object lên để dùng key kiểu bất kỳ.

Khi tạo một `Map`, ta có thể truyền vào một array (hoặc iterable khác) chứa các cặp key/value để khởi tạo, như thế này:

```
// array của [key, value] pairs
let map = new Map([
  ['1',  'str1'],
  [1,    'num1'],
  [true, 'bool1']
]);

alert( map.get('1') ); // str1
```

Nếu có sẵn một object thường và muốn tạo `Map` từ nó, hãy dùng method có sẵn [Object.entries(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries). Nó trả về một array các cặp key/value, đúng format mà `Map` cần.

Vậy ta tạo map từ object như sau:

```
let obj = {
  name: "John",
  age: 30
};

let map = new Map(Object.entries(obj));

alert( map.get('name') ); // John
```

Ở đây, `Object.entries` trả về array các cặp key/value: `[ ["name","John"], ["age", 30] ]`. Đúng thứ `Map` cần.

> **Tóm gọn 1 câu:** `Object.entries(obj)` bọc object thành array các cặp `[key, value]`, sẵn sàng nạp vào `new Map()`.

## [Object.fromEntries: Object từ Map](#object-fromentries-object-from-map)

Phần này làm ngược lại: biến `Map` (hoặc array cặp key/value) thành object thường. Cần nó khi code bên ngoài chỉ nhận object.

Vừa rồi ta đã tạo `Map` từ object thường bằng `Object.entries(obj)`.

Method `Object.fromEntries` làm chiều ngược lại: cho một array các cặp `[key, value]`, nó tạo ra object:

```
let prices = Object.fromEntries([
  ['banana', 1],
  ['orange', 2],
  ['meat', 4]
]);

// giờ prices = { banana: 1, orange: 2, meat: 4 }

alert(prices.orange); // 2
```

Ta có thể dùng `Object.fromEntries` để lấy object thường từ `Map`.

Ví dụ: dữ liệu nằm trong `Map`, nhưng code bên thứ ba lại muốn nhận một object thường.

Đây là cách làm:

```
let map = new Map();
map.set('banana', 1);
map.set('orange', 2);
map.set('meat', 4);

let obj = Object.fromEntries(map.entries()); // make một plain object (*)

// done!
// obj = { banana: 1, orange: 2, meat: 4 }

alert(obj.orange); // 2
```

Một lời gọi `map.entries()` trả về iterable các cặp key/value, đúng format cho `Object.fromEntries`.

Có thể viết gọn dòng `(*)` hơn:

```
let obj = Object.fromEntries(map); // omit .entries()
```

Kết quả giống nhau. Vì `Object.fromEntries` nhận một iterable object làm đối số, không nhất thiết là array. Mà duyệt map mặc định cũng trả về đúng các cặp key/value như `map.entries()`. Nên ta thu được object với cùng key/value như map.

> **Tóm gọn 1 câu:** `Object.fromEntries(map)` đổi Map thành object thường — thậm chí không cần gọi `.entries()`.

## [Set](#set)

Mục này giới thiệu `Set` — nơi lưu giá trị không trùng lặp. Bạn cần nó mỗi khi phải loại bỏ phần tử lặp.

Một [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) là một dạng tập hợp đặc biệt — "tập các giá trị" (không có key), nơi mỗi giá trị chỉ xuất hiện một lần.

Các methods chính:

- [`new Set([iterable])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) – tạo set; nếu có `iterable` (thường là array) được truyền vào, copies values từ nó vào set.
- [`set.add(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) – thêm một value, trả về chính set đó.
- [`set.delete(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete) – xóa value, trả về `true` nếu value có tồn tại lúc gọi, ngược lại `false`.
- [`set.has(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) – trả về `true` nếu value có trong set, ngược lại `false`.
- [`set.clear()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear) – xóa sạch mọi thứ trong set.
- [`set.size`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size) – là số phần tử.

Tính năng chính: gọi `set.add(value)` nhiều lần với cùng value cũng chẳng có gì thay đổi. Đó là lý do mỗi value chỉ xuất hiện một lần trong `Set`. Giống như danh sách khách mời: tên ai có rồi thì không ghi thêm lần nữa.

Ví dụ: khách đến thăm, ta muốn nhớ hết mọi người. Nhưng khách quay lại nhiều lần thì không được tính trùng. Mỗi khách chỉ được "đếm" một lần.

`Set` đúng là thứ cần cho việc đó:

```
let set = new Set();

let john = { name: "John" };
let pete = { name: "Pete" };
let mary = { name: "Mary" };

// visits, một số users đến nhiều lần
set.add(john);
set.add(pete);
set.add(mary);
set.add(john);
set.add(mary);

// set keeps only unique values
alert( set.size ); // 3

for (let user of set) {
  alert(user.name); // John (sau đó Pete và Mary)
}
```

Cách thay thế cho `Set` là dùng array các user, kèm code kiểm tra trùng lặp mỗi lần thêm bằng [arr.find](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find). Nhưng hiệu năng sẽ tệ hơn nhiều, vì method này phải đi qua toàn bộ array để kiểm tra từng phần tử. `Set` được tối ưu sẵn bên trong cho việc kiểm tra tính duy nhất.

> **Tóm gọn 1 câu:** Set là "danh sách khách mời" — giá trị trùng vào được lần nào, nên mỗi giá trị chỉ giữ một bản.

## [Iteration qua Set](#iteration-over-set)

Phần này cho biết cách duyệt qua một set. Rất giống array: dùng `for..of` hoặc `forEach`.

Ta có thể lặp qua set bằng `for..of` hoặc dùng `forEach`:

```
let set = new Set(["oranges", "apples", "bananas"]);

for (let value of set) alert(value);

// same với forEach:
set.forEach((value, valueAgain, set) => {
  alert(value);
});
```

Chú ý một điều vui. Callback truyền vào `forEach` có 3 đối số: một `value`, rồi *chính value đó* `valueAgain`, rồi target object. Nghĩa là cùng một giá trị xuất hiện hai lần trong đối số.

Vì sao vậy? Để tương thích với `Map`, nơi callback của `forEach` nhận ba đối số. Trông hơi lạ, đúng vậy. Nhưng nó giúp thay `Map` bằng `Set` dễ dàng khi cần, và ngược lại.

Các method duyệt của `Map` thì `Set` cũng có:

- [`set.keys()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/keys) – trả về một iterable object cho values,
- [`set.values()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/values) – same như `set.keys()`, cho compatibility với `Map`,
- [`set.entries()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/entries) – trả về một iterable object cho các cặp `[value, value]`, tồn tại để tương thích với `Map`.

> **Tóm gọn 1 câu:** Duyệt Set y như duyệt array: `for..of` hoặc `forEach`, theo đúng thứ tự thêm vào.

## [Tổng kết](#summary)

Phần này chốt lại những điểm chính của `Map` và `Set` để bạn dễ nhớ.

[`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) – là một tập hợp các giá trị có key.

Các methods và properties:

- [`new Map([iterable])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/Map) – tạo map, nhận thêm `iterable` (ví dụ array) các cặp `[key,value]` để khởi tạo.
- [`map.set(key, value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/set) – lưu `value` theo `key`, trả về chính map đó.
- [`map.get(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/get) – trả về `value` theo `key`; `undefined` nếu `key` không có trong map.
- [`map.has(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/has) – trả về `true` nếu `key` tồn tại, `false` nếu ngược lại.
- [`map.delete(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/delete) – xóa phần tử theo `key`, trả về `true` nếu `key` có tồn tại lúc gọi, ngược lại `false`.
- [`map.clear()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/clear) – xóa sạch mọi thứ trong map.
- [`map.size`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/size) – trả về số phần tử hiện có.

Khác với object thường:

- Key kiểu gì cũng được, kể cả object.
- Có thêm nhiều method tiện dụng và property `size`.

[`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) – là một tập hợp các giá trị không trùng lặp.

Các methods và properties:

- [`new Set([iterable])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/Set) – tạo set, nhận thêm `iterable` (ví dụ array) các giá trị để khởi tạo.
- [`set.add(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/add) – thêm một value (nếu value đã có thì không làm gì), trả về chính set đó.
- [`set.delete(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/delete) – xóa value, trả về `true` nếu value có tồn tại lúc gọi, ngược lại `false`.
- [`set.has(value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/has) – trả về `true` nếu value có trong set, ngược lại `false`.
- [`set.clear()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/clear) – xóa sạch mọi thứ trong set.
- [`set.size`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set/size) – là số phần tử.

Duyệt `Map` và `Set` luôn theo đúng thứ tự thêm vào. Nên không thể nói chúng "vô trật tự", nhưng cũng không thể xáo lại thứ tự hay lấy phần tử theo số thứ tự trực tiếp.

> **Tóm gọn 1 câu:** Map = key kiểu gì cũng nhận, Set = giá trị không trùng, cả hai đều duyệt theo thứ tự thêm vào.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Filter unique array members](#filter-unique-array-members)

mức độ quan trọng: 5

Giả sử `arr` là một array.

Hãy tạo function `unique(arr)` trả về một array chỉ chứa các phần tử duy nhất của `arr`.

Ví dụ:

```
function unique(arr) {
  /* your code */
}

let values = ["Hare", "Krishna", "Hare", "Krishna",
  "Krishna", "Krishna", "Hare", "Hare", ":-O"
];

alert( unique(values) ); // Hare, Krishna, :-O
```

P.S. Ở đây dùng strings, nhưng value kiểu nào cũng được.

P.P.S. Hãy dùng `Set` để lưu các giá trị duy nhất.

[Mở một sandbox với tests.](https://plnkr.co/edit/MUauvXz2IM0FwzVK?p=preview)

lời giải

```
function unique(arr) {
  return Array.from(new Set(arr));
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/DleyXtQPkKBcDyzX?p=preview)

> **Tóm gọn 1 câu:** Bọc array bằng `new Set()` là tự loại phần tử trùng, rồi `Array.from` để trả về array.

### [Filter anagrams](#filter-anagrams)

mức độ quan trọng: 4

[Anagrams](https://en.wikipedia.org/wiki/Anagram) là các từ có cùng bộ chữ, chỉ khác thứ tự sắp xếp. Ví dụ "nap" và "pan" là một cặp như vậy.

Ví dụ:

```
nap - pan
ear - are - era
cheaters - hectares - teachers
```

Viết function `aclean(arr)` trả về một array đã loại bỏ anagram trùng.

Ví dụ:

```
let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

alert( aclean(arr) ); // "nap,teachers,ear" hoặc "PAN,cheaters,era"
```

Từ mỗi nhóm anagram, chỉ giữ lại một từ, từ nào cũng được.

[Mở một sandbox với tests.](https://plnkr.co/edit/y8aLGlW40KzD1dMr?p=preview)

lời giải

Cách hiểu bài: tách mỗi từ thành các chữ cái rồi sắp xếp lại. Khi đã sắp chữ, mọi anagram sẽ giống hệt nhau.

Ví dụ:

```
nap, pan -> anp
ear, era, are -> aer
cheaters, hectares, teachers -> aceehrst
...
```

Ta dùng dạng đã-sắp-chữ làm key của map, để mỗi key chỉ giữ một từ:

```
function aclean(arr) {
  let map = new Map();

  for (let word of arr) {
    // split word bởi letters, sort chúng và join back
    let sorted = word.toLowerCase().split('').sort().join(''); // (*)
    map.set(sorted, word);
  }

  return Array.from(map.values());
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

alert( aclean(arr) );
```

Việc sắp chữ được làm bằng một chuỗi lời gọi trong dòng `(*)`.

Để dễ đọc, tách nó ra nhiều dòng:

```
let sorted = word // PAN
  .toLowerCase() // pan
  .split('') // ['p','a','n']
  .sort() // ['a','n','p']
  .join(''); // anp
```

Hai từ khác nhau `'PAN'` và `'nap'` cho ra cùng dạng đã sắp chữ `'anp'`.

Dòng tiếp theo đưa từ vào map:

```
map.set(sorted, word);
```

Nếu ta gặp một từ có cùng dạng đã sắp chữ lần nữa, nó sẽ đè lên giá trị cũ cùng key trong map. Nên mỗi dạng chữ sẽ chỉ còn tối đa một từ.

Cuối cùng, `Array.from(map.values())` nhận một iterable qua các value của map (ta không cần keys trong kết quả) và trả về một array.

Ở đây cũng có thể dùng object thường thay cho `Map`, vì keys là strings.

Solution sẽ trông như thế này:

```
function aclean(arr) {
  let obj = {};

  for (let i = 0; i < arr.length; i++) {
    let sorted = arr[i].toLowerCase().split("").sort().join("");
    obj[sorted] = arr[i];
  }

  return Object.values(obj);
}

let arr = ["nap", "teachers", "cheaters", "PAN", "ear", "era", "hectares"];

alert( aclean(arr) );
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/tWiX38HZvDfrwGnC?p=preview)

> **Tóm gọn 1 câu:** Sắp chữ mỗi từ để anagram thành cùng một key, rồi dùng Map/Set chỉ giữ một từ cho mỗi key.

### [Iterable keys](#iterable-keys)

mức độ quan trọng: 5

Ta muốn lấy `map.keys()` bỏ vào một biến, rồi dùng các method riêng của array trên nó, ví dụ `.push`.

Nhưng code sau không chạy:

```
let map = new Map();

map.set("name", "John");

let keys = map.keys();

// Error: keys.push không phải là function
keys.push("more");
```

Tại sao? Làm sao sửa code để `keys.push` chạy được?

lời giải

Vì `map.keys()` trả về một iterable, chứ không phải một array. Iterable giống danh sách đọc tuần tự, còn array mới là "tủ" đủ đầy các method.

Ta có thể đổi nó thành array bằng `Array.from`:

```
let map = new Map();

map.set("name", "John");

let keys = Array.from(map.keys());

keys.push("more");

alert(keys); // name, more
```

> **Tóm gọn 1 câu:** `map.keys()` chỉ là iterable chứ không phải array — bọc bằng `Array.from` là dùng được `.push`.
