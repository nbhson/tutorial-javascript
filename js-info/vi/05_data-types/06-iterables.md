# Các đối tượng có thể lặp (Iterables)

> Nguồn: [https://javascript.info/iterable](https://javascript.info/iterable)

<!-- fetched: 2026-09-14 -->

*Iterable* objects là một generalization của arrays. Hiểu đời thường: iterable là "đồ vật có thể lật từng trang" — như quyển sổ mà bạn vừa xong trang này thì mở được trang kế. Nói chính xác hơn, đó là một concept cho phép mọi object dùng được trong một `for..of` loop.

Tất nhiên, Arrays là iterable. Nhưng có nhiều built-in objects khác cũng iterable. Ví dụ, strings cũng là iterable.

Nếu một object không phải là một array, nhưng chứa một tập hợp (list, set) của cái gì đó, thì `for..of` là cú pháp rất hợp để lặp qua nó. Giờ xem cách làm cho nó chạy được.

> **Tóm gọn 1 câu:** Iterable là object "lật được từng trang" bằng `for..of` — array, string là ví dụ quen thuộc, và bạn có thể tự làm object của mình lật được.

## [Symbol.iterator](#symbol-iterator)

Mục này dạy bạn "cấp quyền lật trang" cho object của riêng mình — qua một object `range` đơn giản.

Chúng ta có thể nắm vững khái niệm iterables bằng cách tự tay làm một cái.

Ví dụ, chúng ta có một object không phải là một array, nhưng nhìn rất hợp để dùng `for..of`.

Như một `range` object đại diện cho một khoảng số:

```
let range = {
  from: 1,
  to: 5
};

// Chúng ta muốn for..of để work:
// for(let num of range) ... num=1,2,3,4,5
```

Để `range` trở nên iterable (và nhờ đó `for..of` chạy được), chúng ta cần thêm một method tên là `Symbol.iterator` (một built-in symbol đặc biệt sinh ra đúng cho việc đó). Nghĩ như dán lên cửa quán tấm biển "đón khách": `for..of` nhìn thấy biển mới vào lặp được.

1. Khi `for..of` bắt đầu, nó gọi method đó một lần (hoặc báo lỗi nếu không tìm thấy). Method phải trả về một *iterator* – một object có method `next`.
2. Từ đó về sau, `for..of` chỉ làm việc *với object trả về đó*.
3. Khi `for..of` muốn giá trị kế, nó gọi `next()` trên object đó.
4. Kết quả của `next()` phải có dạng `{done: Boolean, value: any}`: `done=true` nghĩa là vòng lặp đã hết, ngược lại `value` là giá trị kế tiếp. Cơ chế này giống người bốc vé số: mỗi lần bạn hỏi thì rút một vé đưa cho bạn, kèm tờ giấy "còn vé nữa không?" (`done`).

Đây là implementation đầy đủ cho `range` kèm chú thích:

```
let range = {
  from: 1,
  to: 5
};

// 1. call đến for..of initially calls cái này
range[Symbol.iterator] = function() {

  // ...nó trả về iterator object:
  // 2. Onward, for..of works only với iterator object bên dưới, asking nó cho next values
  return {
    current: this.from,
    last: this.to,

    // 3. next() được called trên mỗi iteration bởi for..of loop
    next() {
      // 4. nó nên trả về value như một object {done:.., value :...}
      if (this.current <= this.last) {
        return { done: false, value: this.current++ };
      } else {
        return { done: true };
      }
    }
  };
};

// giờ nó work!
for (let num of range) {
  alert(num); // 1, sau đó 2, 3, 4, 5
}
```

Hãy lưu ý đặc tính cốt lõi của iterables: tách bạch từng vai trò (separation of concerns). Nôm na: người bán vé và người soát vé là hai người khác nhau — object gốc chỉ giữ dữ liệu, còn "người soát vé" (iterator) lo việc phát từng giá trị.

- `range` itself không có `next()` method.
- Thay vào đó, một object khác, một "iterator", được tạo ra từ lời gọi `range[Symbol.iterator]()`, và `next()` của nó sinh ra các giá trị cho vòng lặp.

Vì vậy, iterator object tách rời khỏi object mà nó lặp qua.

Về mặt kỹ thuật, chúng ta có thể gộp chung và dùng `range` itself làm iterator để code gọn hơn.

Như thế này:

```
let range = {
  from: 1,
  to: 5,

  [Symbol.iterator]() {
    this.current = this.from;
    return this;
  },

  next() {
    if (this.current <= this.to) {
      return { done: false, value: this.current++ };
    } else {
      return { done: true };
    }
  }
};

for (let num of range) {
  alert(num); // 1, sau đó 2, 3, 4, 5
}
```

Giờ `range[Symbol.iterator]()` trả về chính object `range`: nó có sẵn `next()` và nhớ được vị trí lặp hiện tại trong `this.current`. Gọn hơn? Có. Và đôi khi cũng ổn thôi.

Điểm trừ là giờ không thể có hai vòng `for..of` chạy trên object này cùng lúc: chúng sẽ dùng chung trạng thái lặp, vì chỉ có một iterator – chính object đó. Nhưng hai vòng for-of song song là chuyện hiếm gặp, kể cả trong các kịch bản async.

> **Tóm gọn 1 câu:** Đối tượng cần `Symbol.iterator` trả về một iterator có `next()` — tách riêng cho sạch, gộp chung cho gọn nhưng mất khả năng lặp song song.

Infinite iterators

Infinite iterators cũng làm được. Ví dụ, `range` thành vô hạn khi `range.to = Infinity`. Hoặc chúng ta có thể làm một iterable phát dãy số pseudorandom không bao giờ cạn. Cũng hữu ích thiệt.

Không có giới hạn nào cho `next` — nó có thể trả về giá trị mãi mãi, và đó là chuyện bình thường.

Tất nhiên, `for..of` lặp qua iterable như vậy sẽ chạy vô tận. Nhưng chúng ta luôn có thể dừng nó bằng `break`. Giống như đường tiệc buffet tự chọn: ăn mãi không hết, muốn đi thì tự đặt đũa xuống (`break`) thôi.

> **Tóm gọn 1 câu:** Iterator được phép phát giá trị vô hạn — `for..of` sẽ chạy mãi, trừ khi bạn chủ động `break`.

## [String là iterable](#string-is-iterable)

Mục này cho thấy 2 "khách quen" nhất của `for..of`: arrays và strings — và một chi tiết tinh tế về emoji.

Arrays và strings là hai built-in iterables được dùng rộng rãi nhất.

Với một string, `for..of` lặp qua từng character của nó:

```
for (let char of "test") {
  // triggers 4 times: once cho mỗi character
  alert( char ); // t, sau đó e, sau đó s, sau đó t
}
```

Và nó chạy đúng với surrogate pairs! Surrogate pair là cách UTF-16 ghép hai "mảnh" 16-bit thành một ký tự hiếm (emoji, chữ tượng hình) — như hai chiếc rương nhỏ ghép lại thành một cái tủ lớn. Lặp bằng `for..of` thì nhận trọn cái tủ, không bị rớt ra hai mảnh rương.

```
let str = '𝒳😂';
for (let char of str) {
    alert( char ); // 𝒳, và sau đó 😂
}
```

> **Tóm gọn 1 câu:** `for..of` trên string lặp từng ký tự và xử lý đúng cả surrogate pairs (emoji, ký tự đặc biệt).

## [Calling một iterator explicitly](#calling-an-iterator-explicitly)

Mục này "mở nắp máy" xem `for..of` chạy bên trong thế nào — gọi iterator bằng tay.

Để hiểu sâu hơn, hãy xem cách dùng iterator một cách tường minh.

Chúng ta sẽ lặp qua một string đúng theo cách `for..of` làm, nhưng bằng các lời gọi trực tiếp. Code này tạo một string iterator và lấy giá trị "thủ công":

```
let str = "Hello";

// does same như
// for (let char of str) alert(char);

let iterator = str[Symbol.iterator]();

while (true) {
  let result = iterator.next();
  if (result.done) break;
  alert(result.value); // outputs characters one by one
}
```

Điều này hiếm khi cần thiết, nhưng cho chúng ta quyền điều khiển nhiều hơn `for..of`. Ví dụ, chúng ta có thể chia việc lặp: lặp một chút, dừng lại, làm việc khác, rồi quay lại lặp tiếp — như gácBookmark khi đọc sách.

> **Tóm gọn 1 câu:** Gọi iterator bằng tay cho bạn quyền "tạm dừng – làm việc khác – lặp tiếp", thứ mà `for..of` thuần không làm được.

## [Iterables và array-likes](#array-like)

Mục này phân biệt hai khái niệm nhìn giống nhau nhưng khác bản chất — nhầm lẫn hai cái này là lỗi kinh điển của người mới.

Hai thuật ngữ chính thức nhìn rất giống nhau, nhưng hoàn toàn khác. Hãy chắc chắn bạn phân biệt được để khỏi lúng túng. *Iterable* là "lật được bằng for..of", còn *array-like* là "mô phỏng dáng dấp array" — khác nhau như người biết bơi và người chỉ mặc đồ bơi.

- *Iterables* là objects có method `Symbol.iterator`, như đã mô tả ở trên.
- *Array-likes* là objects có indexes và `length`, nên nhìn giống arrays.

Khi dùng JavaScript cho các việc thực tế trong browser hoặc môi trường khác, chúng ta sẽ gặp objects là iterable, hoặc array-like, hoặc cả hai.

Ví dụ, strings là cả hai: iterable (`for..of` chạy được) và array-like (có numeric indexes và `length`).

Nhưng một iterable có thể không phải array-like. Và ngược lại, một array-like có thể không iterable.

Ví dụ, `range` ở trên là iterable nhưng không phải array-like, vì nó không có indexed properties và `length`.

Và đây là object mà là array-like, nhưng không iterable:

```
let arrayLike = { // có indexes và length => array-like
  0: "Hello",
  1: "World",
  length: 2
};

// Error (không có Symbol.iterator)
for (let item of arrayLike) {}
```

Cả iterables và array-likes thường *không phải arrays* — chúng không có `push`, `pop` v.v. Điều đó bất tiện nếu bạn muốn làm việc với object như với một array. Ví dụ, bạn muốn dùng array methods trên `range`. Làm sao để đạt được điều đó?

> **Tóm gọn 1 câu:** Iterable là "lật được", array-like là "giống dáng array" — hai bộ phận này có thể giao nhau (string) nhưng không bắt buộc, và thường không có array methods sẵn.

## [Array.from](#array-from)

Mục này giới thiệu "cây đũa thần" `Array.from` — biến mọi iterable/array-like thành array thiệt để dùng đủ array methods.

Có một method phổ quát [Array.from](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/from) nhận một iterable hoặc array-like và tạo ra một `Array` "thật" từ nó. Sau đó chúng ta có thể gọi array methods trên nó.

Ví dụ:

```
let arrayLike = {
  0: "Hello",
  1: "World",
  length: 2
};

let arr = Array.from(arrayLike); // (*)
alert(arr.pop()); // World (method work)
```

`Array.from` tại dòng `(*)` nhận object, xem nó là iterable hay array-like, rồi tạo một array mới và copy toàn bộ items vào.

Cũng diễn ra tương tự với một iterable:

```
// assuming range được lấy từ ví dụ ở trên
let arr = Array.from(range);
alert(arr); // 1,2,3,4,5 (array toString conversion work)
```

Cú pháp đầy đủ của `Array.from` còn cho phép truyền một "mapping" function tùy chọn:

```
Array.from(obj[, mapFn, thisArg])
```

Optional second argument `mapFn` là một function sẽ áp dụng cho mỗi element trước khi đưa vào array, và `thisArg` cho phép đặt `this` cho function đó. Hiểu nôm na: `mapFn` là "tầng xử lý thêm một phát" ngay trên băng chuyền — mỗi món đi qua được biến đổi trước khi xếp vào thùng.

Ví dụ:

```
// assuming range được lấy từ ví例 ở trên

// square each number
let arr = Array.from(range, num => num * num);

alert(arr); // 1,4,9,16,25
```

Ở đây chúng ta dùng `Array.from` để biến một string thành một array các characters:

```
let str = '𝒳😂';

// splits str vào array của characters
let chars = Array.from(str);

alert(chars[0]); // 𝒳
alert(chars[1]); // 😂
alert(chars.length); // 2
```

Khác với `str.split`, nó dựa trên bản chất iterable của string và vì vậy, giống `for..of`, chạy đúng với surrogate pairs.

Về mặt kỹ thuật ở đây nó làm y hệt điều này:

```
let str = '𝒳😂';

let chars = []; // Array.from nội bộ làm cùng một vòng lặp
for (let char of str) {
  chars.push(char);
}

alert(chars);
```

…Nhưng nó ngắn hơn.

Chúng ta thậm chí có thể build một `slice` biết xử lý surrogate pairs dựa trên nó:

```
function slice(str, start, end) {
  return Array.from(str).slice(start, end).join('');
}

let str = '𝒳😂𩷶';

alert( slice(str, 1, 3) ); // 😂𩷶

// native method không support surrogate pairs
alert( str.slice(1, 3) ); // garbage (two pieces từ different surrogate pairs)
```

> **Tóm gọn 1 câu:** `Array.from` biến mọi iterable/array-like thành array thật, có thể kèm `mapFn` biến đổi từng phần tử — và xử lý đúng surrogate pairs.

## [Tổng kết](#summary)

Mục này gói toàn bài vào một bản ghi nhớ — quên thì quay lại đây.

Objects mà có thể dùng trong `for..of` được gọi là *iterable*.

- Technically, iterables phải implement method tên là `Symbol.iterator`.
  - Result của `obj[Symbol.iterator]()` được gọi là *iterator*. Nó lo tiếp toàn bộ quá trình lặp.
  - Iterator phải có method tên là `next()` trả về một object `{done: Boolean, value: any}`, trong đó `done:true` báo hết vòng lặp, ngược lại `value` là giá trị kế.
- `Symbol.iterator` method được gọi tự động bởi `for..of`, nhưng chúng ta cũng có thể gọi trực tiếp.
- Built-in iterables như strings hoặc arrays cũng implement `Symbol.iterator`.
- String iterator biết về surrogate pairs.

Objects có indexed properties và `length` được gọi là *array-like*. Những object như vậy có thể có các properties và methods khác, nhưng thiếu các built-in methods của arrays.

Nếu soi vào specification, chúng ta sẽ thấy phần lớn built-in methods được thiết kế cho iterables hoặc array-likes thay vì "real" arrays, vì như vậy là trừu tượng và bao quát hơn.

`Array.from(obj[, mapFn, thisArg])` tạo một `Array` thật từ một iterable hoặc array-like `obj`, và chúng ta có thể dùng array methods trên nó. Hai arguments tùy chọn `mapFn` và `thisArg` cho phép áp dụng một function cho mỗi item.

> **Tóm gọn 1 câu:** Ghi nhớ 3 chữ: *iterable* (có `Symbol.iterator`), *array-like* (có index + length), và `Array.from` (cầu nối biến cả hai thành array thật).
