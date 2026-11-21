# Object.keys, values, entries

> Nguồn: [https://javascript.info/keys-values-entries](https://javascript.info/keys-values-entries)

<!-- fetched: 2026-09-14 -->

Hãy step away khỏi individual data structures và talk về iterations qua chúng. Mục này trả lời câu hỏi: làm sao lấy ra danh sách keys, values, hay cặp key/value từ một object?

Trong previous chapter chúng ta đã thấy methods `map.keys()`, `map.values()`, `map.entries()`.

These methods là generic, có một common agreement để sử dụng chúng cho data structures. Nếu chúng ta ever create một data structure của riêng, chúng ta nên implement chúng cũng.

Chúng được support cho:

- `Map`
- `Set`
- `Array`

Plain objects cũng support similar methods, nhưng syntax là một little different.

## [Object.keys, values, entries](#object-keys-values-entries)

Mục này giới thiệu bộ ba `Object.keys/values/entries` cho plain objects, và hai điểm khác biệt so với Map mà bạn cần nhớ.

Cho plain objects, following methods là available:

- [Object.keys(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/keys) – trả về một array của keys.
- [Object.values(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/values) – trả về một array của values.
- [Object.entries(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries) – trả về một array của `[key, value]` pairs.

Xin lưu ý distinctions (so với map ví dụ):

|  | Map | Object |
| --- | --- | --- |
| Call syntax | `map.keys()` | `Object.keys(obj)`, nhưng không phải `obj.keys()` |
| Returns | iterable | "real" Array |

> **Cách đọc bảng này:** mỗi dòng là một điểm khác biệt cần nhớ — dòng "Call syntax" nói về *cách gọi*, dòng "Returns" nói về *kiểu dữ liệu trả về*. So sánh theo cột: cột Map là cách làm của Map, cột Object là cách làm của object thường.

Difference đầu tiên là chúng ta phải gọi `Object.keys(obj)`, và không phải `obj.keys()`.

Tại sao vậy? Main reason là flexibility. Remember, objects là base của tất cả complex structures trong JavaScript. Vì vậy chúng ta có thể có một object của riêng như `data` mà implement `data.values()` method của nó. Và chúng ta vẫn có thể gọi `Object.values(data)` trên nó.

Difference thứ hai là `Object.*` methods trả về "real" array objects, không chỉ là iterable. Đó là chủ yếu vì historical reasons. Nghĩa là bạn dùng ngay được `push`, `length`, `map`... mà không cần chuyển đổi gì thêm.

Ví dụ:

```
let user = {
  name: "John",
  age: 30
};
```

- `Object.keys(user) = ["name", "age"]`
- `Object.values(user) = ["John", 30]`
- `Object.entries(user) = [ ["name","John"], ["age",30] ]`

Đây là một ví dụ của sử dụng `Object.values` để loop qua property values:

```
let user = {
  name: "John",
  age: 30
};

// loop qua values
for (let value of Object.values(user)) {
  alert(value); // John, sau đó 30
}
```

Object.keys/values/entries ignore symbolic properties

Giống như một `for..in` loop, các methods này ignore properties mà sử dụng `Symbol(...)` như keys.

Thông thường điều đó là convenient. Nhưng nếu chúng ta muốn symbolic keys too, sau đó có một separate method [Object.getOwnPropertySymbols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols) mà trả về một array của chỉ symbolic keys. Cũng, có tồn tại một method [Reflect.ownKeys(obj)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect/ownKeys) mà trả về *tất cả* keys.

> **Tóm gọn 1 câu:** `Object.keys/values/entries` là "cửa vòm" lấy keys, values hay cặp key/value từ object thường — gọi qua `Object.*`, trả về array thật, và bỏ qua symbolic keys.

## [Transforming objects](#transforming-objects)

Mục này dạy một "công thức ba bước" để dùng được các array methods (`map`, `filter`...) trên object — vì object vốn không có sẵn chúng.

Objects thiếu nhiều methods tồn tại cho arrays, ví dụ `map`, `filter` và others.

Nếu chúng ta muốn áp dụng chúng, sau đó chúng ta có thể sử dụng `Object.entries` followed bởi `Object.fromEntries`:

1. Sử dụng `Object.entries(obj)` để get một array của key/value pairs từ `obj`.
2. Sử dụng array methods trên array đó, ví dụ `map`, để transform các key/value pairs.
3. Sử dụng `Object.fromEntries(array)` trên resulting array để turn nó trở lại thành một object.

Ví dụ, chúng ta có một object với prices, và muốn double chúng:

```
let prices = {
  banana: 1,
  orange: 2,
  meat: 4,
};

let doublePrices = Object.fromEntries(
  // convert prices vào array, map mỗi key/value pair vào một pair khác
  // và sau đó fromEntries trả lại object
  Object.entries(prices).map(entry => [entry[0], entry[1] * 2])
);

alert(doublePrices.meat); // 8
```

Nó có thể trông khó tại first sight, nhưng become easy để understand sau khi bạn sử dụng nó một hoặc hai lần. Chúng ta có thể make powerful chains của transforms theo cách này. Hãy hình dung như băng chuyền: object được tháo rã thành từng cặp (entries), đi qua máy chế biến (map), rồi đóng gói lại thành object (fromEntries).

> **Tóm gọn 1 câu:** Muốn `map`/`filter` trên object: `entries` → array, xử lý bằng array methods, rồi `fromEntries` → object lại như cũ.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Sum các properties](#sum-the-properties)

mức độ quan trọng: 5

Có một `salaries` object với arbitrary number của salaries.

Viết function `sumSalaries(salaries)` mà trả về sum của tất cả salaries sử dụng `Object.values` và `for..of` loop.

Nếu `salaries` là empty, sau đó result phải là `0`.

Ví dụ:

```
let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};

alert( sumSalaries(salaries) ); // 650
```

[Mở một sandbox với tests.](https://plnkr.co/edit/YT05sfV84H1lLHZf?p=preview)

lời giải

```
function sumSalaries(salaries) {

  let sum = 0;
  for (let salary of Object.values(salaries)) {
    sum += salary;
  }

  return sum; // 650
}

let salaries = {
  "John": 100,
  "Pete": 300,
  "Mary": 250
};

alert( sumSalaries(salaries) ); // 650
```

Hoặc, optionally, chúng ta cũng có thể get sum sử dụng `Object.values` và `reduce`:

```
// reduce loops qua array của salaries,
// adding chúng lên
// và trả về result
function sumSalaries(salaries) {
  return Object.values(salaries).reduce((a, b) => a + b, 0) // 650
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/qvyhOEKg1dyTp2dr?p=preview)

### [Count properties](#count-properties)

mức độ quan trọng: 5

Viết function `count(obj)` mà trả về number của properties trong object:

```
let user = {
  name: 'John',
  age: 30
};

alert( count(user) ); // 2
```

Try để make code ngắn nhất có thể.

P.S. Ignore symbolic properties, count only "regular" ones.

[Mở một sandbox với tests.](https://plnkr.co/edit/reOlvzOjTwVVSGb3?p=preview)

lời giải

```
function count(obj) {
  return Object.keys(obj).length;
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/YdiSIOFhTSRCBx5N?p=preview)
