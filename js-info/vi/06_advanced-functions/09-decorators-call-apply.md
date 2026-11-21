# Bộ trang trí và chuyển tiếp, call/apply

> Nguồn: [https://javascript.info/call-apply-decorators](https://javascript.info/call-apply-decorators)

<!-- fetched: 2026-09-14 -->

JavaScript cho phép chúng ta làm việc với hàm rất linh hoạt. Hàm có thể truyền đi như một vật dụng bình thường. Bài này sẽ dạy hai chiêu: *chuyển tiếp* lời gọi từ hàm này sang hàm khác, và *trang trí* hàm (thêm tính năng mà không sửa code gốc).

## [Lưu trữ trong bộ nhớ đệm minh bạch](#transparent-caching)

Giả sử ta có hàm `slow(x)` chạy tốn nhiều CPU. Kết quả của nó ổn định: cùng một `x` thì luôn ra cùng một đáp án.

Nếu hàm được gọi liên tục, tính đi tính lại thật lãng phí. Chúng ta nên "ghi nhớ" kết quả cũ, lần sau hỏi lại thì trả lời ngay. Việc ghi nhớ đó gọi là *bộ nhớ đệm* (cache) — giống bạn ghi đáp án vào vở nháp, gặp lại câu cũ thì nhìn vở chứ không giải lại.

Thay vì sửa thẳng vào `slow()`, ta sẽ bọc nó bằng một hàm ngoài. Lớp bọc ấy lo việc ghi nhớ. Cách này có nhiều lợi ích, sẽ thấy ngay.

Đây là mã, giải thích sẽ theo sau:

```
function slow(x) {
  // có thể có công việc nặng đây
  alert(`Called with ${x}`);
  return x;
}

function cachingDecorator(func) {
  let cache = new Map();

  return function(x) {
    if (cache.has(x)) {    // nếu có khóa này trong cache
      return cache.get(x); // đọc kết quả từ đó
    }

    let result = func(x);  // nếu không thì gọi func

    cache.set(x, result);  // và lưu trữ kết quả vào cache (ghi nhớ)
    return result;
  };
}

slow = cachingDecorator(slow);

alert( slow(1) ); // slow(1) được cache và kết quả được trả về
alert( "Again: " + slow(1) ); // slow(1) kết quả được trả về từ cache

alert( slow(2) ); // slow(2) được cache và kết quả được trả về
alert( "Again: " + slow(2) ); // slow(2) kết quả được trả về từ cache
```

Trong mã trên, `cachingDecorator` là một *bộ trang trí* (decorator). Đó là một hàm đặc biệt: nhận vào một hàm khác rồi "khoác áo" cho nó thêm tính năng mới. Hãy tưởng tượng như bọc điện thoại vào ốp lưng — máy vẫn thế, chỉ thêm chức năng chống rơi.

Ý tưởng: gọi `cachingDecorator` cho bất kỳ hàm nào, nó sẽ trả về hàm bọc có bộ nhớ đệm. Tiện ở chỗ này: nhiều hàm cần cache, và ta chỉ việc bọc chúng chứ không sửa từng cái.

Bộ nhớ đệm tách khỏi mã chính của hàm. Nhờ vậy mã chính vẫn gọn nhẹ.

Kết quả của `cachingDecorator(func)` là một "bộ bao": `function(x)` bọc lời gọi `func(x)` bên trong logic ghi nhớ:

![](/article/call-apply-decorators/decorator-makecaching-wrapper.svg)

Nhìn từ bên ngoài, hàm `slow` sau khi bọc vẫn chạy như cũ. Chỉ có thêm khâu ghi nhớ kết quả mà thôi.

Tóm lại, dùng `cachingDecorator` riêng thay vì sửa mã `slow` có ba lợi ích:

- `cachingDecorator` dùng lại được. Áp dụng cho hàm khác chỉ trong một dòng.
- Logic ghi nhớ tách biệt, không làm `slow` rối thêm.
- Có thể chồng nhiều bộ trang trí nếu cần (các bài sau sẽ nói).

> **Tóm gọn 1 câu:** Bộ trang trí (decorator) là hàm bọc ngoài hàm khác để thêm tính năng — ở đây là cache — mà không đụng vào code gốc.

## [Sử dụng "func.call" cho ngữ cảnh](#using-func-call-for-the-context)

Mục này giải quyết một vấn đề: bộ cache ở trên hỏng khi bọc *phương thức* của đối tượng. Xem vì sao, rồi ta học cách dùng `func.call` để sửa.

Cụ thể, trong mã dưới đây `worker.slow()` ngừng hoạt động sau khi trang trí:

```
// chúng ta sẽ tạo worker.slow có bộ nhớ đệm
let worker = {
  someMethod() {
    return 1;
  },

  slow(x) {
    // nhiệm vụ CPU nặng kinh hoàng ở đây
    alert("Called with " + x);
    return x * this.someMethod(); // (*)
  }
};

// cùng mã như trước
function cachingDecorator(func) {
  let cache = new Map();
  return function(x) {
    if (cache.has(x)) {
      return cache.get(x);
    }
    let result = func(x); // (**)
    cache.set(x, result);
    return result;
  };
}

alert( worker.slow(1) ); // phương thức ban đầu hoạt động

worker.slow = cachingDecorator(worker.slow); // bây giờ thêm bộ nhớ đệm

alert( worker.slow(2) ); // Ôi! Lỗi: Không thể đọc thuộc tính 'someMethod' của undefined
```

Lỗi nằm ở dòng `(*)`: code cố lấy `this.someMethod` nhưng thất bại. Bạn đoán được vì sao không?

Lý do: bộ bao gọi hàm gốc bằng `func(x)` ở dòng `(**)`. Gọi kiểu đó thì hàm nhận `this = undefined` — tức là mất đi "người chủ" của nó.

Hiểu `this` thế này cho dễ: `this` giống như người nhận cuộc gọi. `worker.slow(2)` nghĩa là "alo, ông worker ơi, chạy slow với số 2". Nhưng `func(x)` gọi trần trụi thì không có ai nghe máy cả.

Chạy đoạn sau cũng gặp triệu chứng tương tự:

```
let func = worker.slow;
func(2);
```

Vậy là bộ bao chuyển lời gọi tới phương thức gốc, nhưng quên kèm ngữ cảnh `this`. Nên lỗi.

Hãy sửa nó.

Có sẵn một phương thức đặc biệt [func.call(context, …args)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call). Nó cho phép gọi hàm kèm chỉ định rõ ràng `this` — tức là "gọi hàm và nói trước: cuộc này dành cho ông nào".

Cú pháp là:

```
func.call(context, arg1, arg2, ...)
```

Nó chạy `func` với `this` là đối số đầu tiên, các đối số còn lại đi sau.

Nói đơn giản, hai lời gọi sau gần như giống nhau:

```
func(1, 2, 3);
func.call(obj, 1, 2, 3)
```

Cả hai đều gọi `func` với các đối số `1`, `2`, `3`. Khác biệt duy nhất: `func.call` còn đặt `this` thành `obj`.

Ví dụ, mã dưới đây gọi `sayHi` trong ngữ cảnh của các đối tượng khác nhau: `sayHi.call(user)` chạy `sayHi` với `this=user`, dòng tiếp theo đặt `this=admin`:

```
function sayHi() {
  alert(this.name);
}

let user = { name: "John" };
let admin = { name: "Admin" };

// sử dụng call để truyền các đối tượng khác nhau làm "this"
sayHi.call( user ); // John
sayHi.call( admin ); // Admin
```

Và đây, ta dùng `call` để gọi `say` với ngữ cảnh và cụm từ đã cho:

```
function say(phrase) {
  alert(this.name + ': ' + phrase);
}

let user = { name: "John" };

// user trở thành this, và "Hello" trở thành đối số đầu tiên
say.call( user, "Hello" ); // John: Hello
```

Quay lại bài của ta: dùng `call` trong bộ bao để truyền ngữ cảnh tới hàm gốc:

```
let worker = {
  someMethod() {
    return 1;
  },

  slow(x) {
    alert("Called with " + x);
    return x * this.someMethod(); // (*)
  }
};

function cachingDecorator(func) {
  let cache = new Map();
  return function(x) {
    if (cache.has(x)) {
      return cache.get(x);
    }
    let result = func.call(this, x); // "this" được truyền đúng bây giờ
    cache.set(x, result);
    return result;
  };
}

worker.slow = cachingDecorator(worker.slow); // bây giờ thêm bộ nhớ đệm

alert( worker.slow(2) ); // hoạt động
alert( worker.slow(2) ); // hoạt động, không gọi hàm gốc (đã được cache)
```

Giờ thì mọi thứ chạy ngon rồi.

Để rõ ràng hẳn, ta xem `this` đi qua từng bước thế nào:

1. Sau khi trang trí, `worker.slow` bây giờ là bộ bao `function (x) { ... }`.
2. Vì vậy khi `worker.slow(2)` được thực thi, bộ bao nhận `2` làm đối số và `this=worker` (đó là đối tượng trước dấu chấm).
3. Bên trong bộ bao, nếu kết quả chưa có trong cache, `func.call(this, x)` truyền `this` hiện tại (`=worker`) và đối số hiện tại (`=2`) tới phương thức gốc.

> **Tóm gọn 1 câu:** `func.call(context, ...args)` gọi hàm với `this` được chỉ định rõ, nên bộ bao không làm mất ngữ cảnh của phương thức gốc.

## [Đa đối số](#going-multi-argument)

Giờ hãy nâng cấp `cachingDecorator` để mạnh hơn nữa. Đến lúc này nó mới chỉ cache được hàm một đối số thôi.

Còn phương thức `worker.slow` nhận hai đối số thì sao?

```
let worker = {
  slow(min, max) {
    return min + max; // giả sử có bộ phận CPU nặng
  }
};

// nên ghi nhớ các lời gọi cùng đối số
worker.slow = cachingDecorator(worker.slow);
```

Trước đây, với một đối số `x`, ta chỉ cần `cache.set(x, result)` để lưu và `cache.get(x)` để lấy lại. Giờ phải ghi nhớ kết quả cho *tổ hợp* đối số `(min,max)`. Nhưng `Map` có sẵn chỉ nhận một giá trị duy nhất làm khóa.

Có vài hướng giải quyết:

1. Tự làm (hoặc dùng thư viện) một cấu trúc kiểu map nhưng cho phép nhiều khóa.
2. Dùng map lồng nhau: `cache.set(min)` sẽ là một `Map` khác chứa cặp `(max, result)`. Khi đó lấy `result` bằng `cache.get(min).get(max)`.
3. Nối hai giá trị thành một. Trong bài này, dùng chuỗi `"min,max"` làm khóa `Map` là được. Để linh hoạt hơn, ta cho phép truyền vào *hàm băm* — một hàm biết biến nhiều giá trị thành một khóa.

Với đa số ứng dụng thực tế, phương án 3 là đủ. Ta sẽ dùng nó.

Ngoài ra, ta cần truyền không chỉ `x` mà *tất cả* các đối số vào `func.call`. Nhớ lại: trong `function()` ta lấy được mảng giả chứa các đối số tên là `arguments`. Vậy `func.call(this, x)` đổi thành `func.call(this, ...arguments)`.

Đây là `cachingDecorator` bản nâng cấp:

```
let worker = {
  slow(min, max) {
    alert(`Called with ${min},${max}`);
    return min + max;
  }
};

function cachingDecorator(func, hash) {
  let cache = new Map();
  return function() {
    let key = hash(arguments); // (*)
    if (cache.has(key)) {
      return cache.get(key);
    }

    let result = func.call(this, ...arguments); // (**)

    cache.set(key, result);
    return result;
  };
}

function hash(args) {
  return args[0] + ',' + args[1];
}

worker.slow = cachingDecorator(worker.slow, hash);

alert( worker.slow(3, 5) ); // hoạt động
alert( "Again " + worker.slow(3, 5) ); // giống nhau (cached)
```

Giờ nó chạy với bao nhiêu đối số cũng được. (Hàm băm cũng phải điều chỉnh theo số đối số — cách xử lý hay sẽ nói bên dưới.)

Có hai thay đổi chính:

- Dòng `(*)` gọi `hash` để tạo khóa duy nhất từ `arguments`. Ở đây ta dùng hàm "nối" đơn giản: biến `(3, 5)` thành khóa `"3,5"`. Trường hợp phức tạp hơn thì cần hàm băm khác.
- Dòng `(**)` dùng `func.call(this, ...arguments)` để truyền cả ngữ cảnh lẫn toàn bộ đối số của bộ bao (chứ không chỉ cái đầu) tới hàm gốc.

> **Tóm gọn 1 câu:** Với hàm nhiều đối số, ta ghép các đối số thành một khóa bằng hàm băm và truyền hết chúng vào hàm gốc bằng `func.call(this, ...arguments)`.

## [func.apply](#func-apply)

Thay vì `func.call(this, ...arguments)`, ta có thể dùng `func.apply(this, arguments)`.

Cú pháp của phương thức có sẵn [func.apply](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply) là:

```
func.apply(context, args)
```

Nó chạy `func` với `this=context` và dùng đối tượng giống mảng `args` làm danh sách đối số.

Khác biệt duy nhất giữa `call` và `apply` nằm ở cách đưa đối số: `call` muốn liệt kê từng đối số, còn `apply` nhận nguyên một đối tượng giống mảng. Giống như chuyển tiền từng tờ một (call) hay chuyển nguyên phong bì (apply).

Vậy hai lời gọi sau gần như tương đương:

```
func.call(context, ...args);
func.apply(context, args);
```

Cả hai đều gọi `func` với ngữ cảnh và các đối số đã cho.

Chỉ có một khác biệt tinh tế về `args`:

- Cú pháp spread `...` cho phép truyền *iterable* `args` vào `call`.
- `apply` chỉ chấp nhận *array-like* `args`.

…Với đối tượng vừa iterable vừa array-like (như mảng thật), dùng cái nào cũng được. Nhưng `apply` có lẽ nhanh hơn, vì đa số động cơ JavaScript tối ưu nó tốt hơn bên trong.

Việc chuyển tất cả đối số cùng ngữ cảnh tới một hàm khác gọi là *chuyển tiếp lời gọi* (call forwarding).

Dạng đơn giản nhất của nó:

```
let wrapper = function() {
  return func.apply(this, arguments);
};
```

Khi mã ngoài gọi `wrapper` như vậy, không ai phân biệt nổi nó với lời gọi trực tiếp hàm gốc `func`.

> **Tóm gọn 1 câu:** `call` nhận đối số rời từng cái, `apply` nhận cả một danh sách — cả hai đều dùng để truyền `this` và đối số sang hàm khác, gọi là chuyển tiếp lời gọi.

## [Thuê phương thức](#method-borrowing)

Giờ ta mài thêm một chút cho hàm băm được gọn:

```
function hash(args) {
  return args[0] + ',' + args[1];
}
```

Đến giờ nó chỉ nối được hai đối số. Tốt hơn nếu nó nối được bao nhiêu `args` cũng ổn.

Giải pháp tự nhiên là dùng phương thức [arr.join](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/join):

```
function hash(args) {
  return args.join();
}
```

…Tiếc là cách đó không chạy được. Vì ta gọi `hash(arguments)`, mà đối tượng `arguments` vừa là iterable vừa là array-like, nhưng không phải mảng thật. Nó như một người trông giống nhân viên cửa hàng nhưng không có quyền bán hàng — không có phương thức `join`.

Vì vậy, gọi `join` trên nó sẽ lỗi, như thấy dưới đây:

```
function hash() {
  alert( arguments.join() ); // Lỗi: arguments.join không phải là hàm
}

hash(1, 2);
```

Vẫn còn một cách dễ dàng để dùng join của mảng:

```
function hash() {
  alert( [].join.call(arguments) ); // 1,2
}

hash(1, 2);
```

Mẹo này gọi là *thuê phương thức* (method borrowing).

Ta "mượn" phương thức `join` từ một mảng thường (`[].join`) rồi dùng `[].join.call` để chạy nó với `arguments` làm `this`. Giống như mượn máy hút bụi của hàng xóm để dọn nhà mình — đồ của người ta, dùng cho nhà mình.

Vì sao mẹo này hoạt động?

Vì thuật toán nội bộ của `arr.join(glue)` rất đơn giản.

Trích từ đặc tả, gần như "nguyên bản":

1. Gọi `glue` là đối số đầu tiên hoặc, nếu không có đối số, thì là dấu phẩy `","`.
2. Gọi `result` là một chuỗi rỗng.
3. Nối `this[0]` vào `result`.
4. Nối `glue` và `this[1]`.
5. Nối `glue` và `this[2]`.
6. …Làm như vậy cho đến khi `this.length` mục được nối.
7. Trả về `result`.

Nói kỹ thuật thì nó lấy `this` và nối `this[0]`, `this[1]`… lại với nhau. Spec được viết có chủ ý để chạy với bất kỳ `this` array-like nào (không phải ngẫu nhiên — nhiều phương thức khác cũng làm vậy). Đó là lý do nó chạy được cả với `this=arguments`.

> **Tóm gọn 1 câu:** "Thuê phương thức" là mượn phương thức của mảng (như `join`) rồi chạy với đối tượng khác nhờ `[].join.call(arguments)` — khả thi vì thuật toán của nó chỉ cần `this` giống mảng.

## [Bộ trang trí và thuộc tính hàm](#decorators-and-function-properties)

Nhìn chung, thay hàm hoặc phương thức bằng bản được trang trí là an toàn. Chỉ trừ một điều nhỏ: nếu hàm gốc có thuộc tính gắn trên nó, ví dụ `func.calledCount`, thì bản trang trí không có sẵn các thuộc tính ấy. Vì nó chỉ là bộ bao. Ai dùng tới thuộc tính thì phải cẩn thận.

Ví dụ, ở trên nếu hàm `slow` có thuộc tính nào đó, thì `cachingDecorator(slow)` trả về bộ bao không có chúng.

Một số bộ trang trí tự bổ sung thuộc tính của riêng nó. Ví dụ, một bộ trang trí có thể đếm hàm được gọi bao nhiêu lần, chạy mất bao lâu, rồi công bố qua thuộc tính của bộ bao.

Cũng có cách làm bộ trang trí giữ được quyền truy cập thuộc tính của hàm gốc. Nhưng nó cần dùng một đối tượng `Proxy` đặc biệt để bọc hàm. Ta sẽ bàn trong bài [Proxy và Reflect](/proxy#proxy-apply).

> **Tóm gọn 1 câu:** Bộ trang trí thay thế hàm gốc bằng bộ bao nên làm mất các thuộc tính gắn trên hàm gốc, trừ khi dùng `Proxy`.

## [Tóm tắt](#summary)

*Bộ trang trí* là một bộ bao quanh hàm, làm thay đổi hành vi của nó. Việc chính vẫn do hàm gốc làm.

Hãy xem bộ trang trí như "tính năng" hoặc "khía cạnh" có thể gắn thêm vào hàm. Gắn một cái hay nhiều cái đều được. Và hoàn toàn không cần sửa mã gốc!

Để làm `cachingDecorator`, ta đã học hai phương thức:

- [func.call(context, arg1, arg2…)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/call) – gọi `func` với ngữ cảnh và các đối số chỉ định.
- [func.apply(context, args)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/apply) – gọi `func` với `context` làm `this` và `args` (array-like) làm danh sách đối số.

*Chuyển tiếp lời gọi* tổng quát thường dùng `apply`:

```
let wrapper = function() {
  return original.apply(this, arguments);
};
```

Ta cũng đã thấy ví dụ *thuê phương thức*: lấy một phương thức từ đối tượng này rồi `call` nó trong ngữ cảnh của đối tượng khác. Cách này khá phổ biến với các phương thức mảng áp lên `arguments`. Phương án thay thế: dùng tham số rest, vốn là mảng thật.

Trong thực tế có rất nhiều bộ trang trí. Giờ hãy kiểm tra mức hiểu bài của bạn qua các bài tập dưới đây.

> **Tóm gọn 1 câu:** Decorator bọc hàm để thêm tính năng; `call`/`apply` truyền `this` và đối số; "thuê phương thức" mượn phương thức mảng chạy trên đối tượng khác.

---

---

## Bài tập

## [Bài tập](#tasks)

Mục này là các bài tập thực hành để củng cố kiến thức decorator vừa học.

### [Bộ trang trí Spy](#spy-decorator)

độ quan trọng: 5

Viết bộ trang trí `spy(func)` trả về bộ bao lưu lại mọi lời gọi vào thuộc tính `calls`.

Mỗi lời gọi được lưu thành một mảng các đối số.

Ví dụ:

```
function work(a, b) {
  alert( a + b ); // work là một hàm hoặc phương thức tùy ý
}

work = spy(work);

work(1, 2); // 3
work(4, 5); // 9

for (let args of work.calls) {
  alert( 'call:' + args.join() ); // "call:1,2", "call:4,5"
}
```

P.S. Bộ trang trí này đôi khi hữu ích cho unit-testing. Dạng nâng cao của nó là `sinon.spy` trong thư viện [Sinon.JS](http://sinonjs.org/).

[Mở một sandbox với các bài kiểm tra.](https://plnkr.co/edit/DMDbEyICftvJHWdq?p=preview)

solution

Bộ bao mà `spy(f)` trả về nên lưu tất cả các đối số, rồi dùng `f.apply` để chuyển tiếp lời gọi.

```
function spy(func) {

  function wrapper(...args) {
    // sử dụng ...args thay vì arguments để lưu trữ "mảng thực" trong wrapper.calls
    wrapper.calls.push(args);
    return func.apply(this, args);
  }

  wrapper.calls = [];

  return wrapper;
}
```

[Mở giải pháp với các bài kiểm tra trong một sandbox.](https://plnkr.co/edit/YBIyZYwz2ZkfIfIY?p=preview)

> **Tóm gọn 1 câu:** `spy` ghi lại từng mảng đối số vào `wrapper.calls` rồi `apply` chuyển tiếp lời gọi như thường.

### [Bộ trang trí làm chậm](#delaying-decorator)

độ quan trọng: 5

Viết bộ trang trí `delay(f, ms)` để hoãn mỗi lời gọi của `f` đi `ms` mili giây.

Ví dụ:

```
function f(x) {
  alert(x);
}

// tạo các bộ bao
let f1000 = delay(f, 1000);
let f1500 = delay(f, 1500);

f1000("test"); // hiển thị "test" sau 1000ms
f1500("test"); // hiển thị "test" sau 1500ms
```

Nói cách khác, `delay(f, ms)` trả về bản "chậm đi `ms`" của `f`.

Trong mã trên, `f` chỉ nhận một đối số. Nhưng lời giải của bạn phải truyền đủ mọi đối số kèm ngữ cảnh `this`.

[Mở một sandbox với các bài kiểm tra.](https://plnkr.co/edit/elpEfL4WRncZuzI2?p=preview)

solution

Giải pháp:

```
function delay(f, ms) {

  return function() {
    setTimeout(() => f.apply(this, arguments), ms);
  };

}

let f1000 = delay(alert, 1000);

f1000("test"); // hiển thị "test" sau 1000ms
```

Hãy chú ý cách arrow function được dùng ở đây. Như đã biết, arrow function không có `this` và `arguments` riêng. Nên `f.apply(this, arguments)` lấy `this` và `arguments` từ bộ bao bên ngoài — như con vay tiền của cha mẹ vì mình không có.

Nếu dùng hàm thường, `setTimeout` sẽ gọi nó không có đối số nào và `this=window` (giả sử đang chạy trong trình duyệt).

Vẫn có thể truyền `this` đúng bằng một biến trung gian, nhưng hơi dài dòng:

```
function delay(f, ms) {

  return function(...args) {
    let savedThis = this; // lưu this vào một biến trung gian
    setTimeout(function() {
      f.apply(savedThis, args); // sử dụng nó ở đây
    }, ms);
  };

}
```

[Mở giải pháp với các bài kiểm tra trong một sandbox.](https://plnkr.co/edit/UmqFqUgYdZenLVc4?p=preview)

> **Tóm gọn 1 câu:** `delay` bọc hàm trong `setTimeout` với `ms`, dùng arrow function để giữ nguyên `this` và `arguments` của bộ bao.

### [Bộ trang trí Debounce](#debounce-decorator)

độ quan trọng: 5

Kết quả của bộ trang trí `debounce(f, ms)` là một bộ bao "kìm" các lời gọi tới `f`: nó đợi tới khi có `ms` mili giây yên tĩnh (không có lời gọi mới), rồi mới kích hoạt `f` một lần với các đối số cuối cùng.

Nói hình ảnh, `debounce` giống một thư ký nghe điện thoại: khách gọi liên tục thì thư ký im lặng ghi nhận, đợi khách ngừng hẳn `ms` mili giây rồi mới báo lên "ông chủ" (chạy hàm `f` thật) một lần duy nhất.

Ví dụ, ta có hàm `f` và thay nó bằng `f = debounce(f, 1000)`.

Sau đó hàm được bọc được gọi tại 0ms, 200ms và 500ms, rồi không có gọi nữa. Khi đó `f` thật chỉ chạy một lần, tại 1500ms. Tức là sau thời gian nghỉ 1000ms tính từ lời gọi cuối.

![](/task/debounce/debounce.svg)

…Và nó nhận các đối số của lời gọi cuối cùng. Các lời gọi khác bị bỏ qua.

Đây là mã cho nó (dùng bộ trang trí debounce từ [thư viện Lodash](https://lodash.com/docs/4.17.15#debounce)):

```
let f = _.debounce(alert, 1000);

f("a");
setTimeout( () => f("b"), 200);
setTimeout( () => f("c"), 500);
// hàm debounce chờ 1000ms sau lời gọi cuối cùng và sau đó chạy: alert("c")
```

Giờ là một ví dụ thực tế. Người dùng đang gõ chữ, và ta muốn gửi yêu cầu tới máy chủ khi họ gõ xong.

Không có lý do gì gửi yêu cầu cho từng ký tự. Thay vào đó, ta nên chờ họ ngõ tay rồi xử lý cả kết quả.

Trong trình duyệt, ta có thể gắn trình xử lý sự kiện — hàm được gọi mỗi khi trường nhập liệu thay đổi. Bình thường nó chạy rất dồn dập, mỗi phím gõ một lần. Nhưng nếu bọc `debounce` 1000ms, nó chỉ chạy một lần, sau 1000ms kể từ phím cuối cùng.

Trong ví dụ trực quan này, trình xử lý đặt kết quả vào hộp bên dưới, hãy thử:

Nhìn thấy không? Ô nhập thứ hai được bọc debounce, nên nội dung của nó chỉ được xử lý sau 1000ms kể từ lần gõ cuối.

Vậy là `debounce` rất hợp để xử lý chuỗi sự kiện: chuỗi phím bấm, chuyển động chuột hay bất cứ gì.

Nó chờ hết thời gian đã cho sau lời gọi cuối cùng, rồi mới chạy hàm để xử lý kết quả.

Bài tập: hãy tự viết bộ trang trí `debounce`.

Gợi ý: chỉ vài dòng thôi nếu bạn suy nghĩ đúng hướng :)

[Mở một sandbox với các bài kiểm tra.](https://plnkr.co/edit/mCXThE9QB1dbfx9n?p=preview)

solution

```
function debounce(func, ms) {
  let timeout;
  return function() {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, arguments), ms);
  };
}
```

Một lời gọi tới `debounce` trả về bộ bao. Bộ bao này mỗi lần được gọi sẽ hủy lịch chạy cũ, rồi lên lịch gọi hàm gốc sau `ms` đã cho.

[Mở giải pháp với các bài kiểm tra trong một sandbox.](https://plnkr.co/edit/U8aBqREMyhhzUssh?p=preview)

> **Tóm gọn 1 câu:** `debounce` hủy timeout cũ và đặt timeout mới mỗi lần gọi, nên hàm gốc chỉ chạy sau `ms` mili giây yên tĩnh, với đối số cuối cùng.

### [Bộ trang trí Throttle](#throttle-decorator)

độ quan trọng: 5

Viết bộ trang trí "throttle" `throttle(f, ms)` – trả về một bộ bao.

Khi bị gọi liên tục, nó chuyển lời gọi tới `f` nhiều nhất một lần mỗi `ms` mili giây.

So với debounce thì hành vi khác hẳn:

- `debounce` chạy hàm một lần sau "thời gian nghỉ". Hợp để xử lý kết quả cuối cùng.
- `throttle` chạy hàm không dày hơn khoảng cách `ms`. Hợp cho các cập nhật cần đều đặn nhưng không quá dày.

Nói hình ảnh, `throttle` cũng là một thư ký nghe điện thoại, nhưng ông này có nguyên tắc: cứ `ms` mili giây mới dám làm phiền "ông chủ" (chạy `f` thật) một lần, dù điện thoại kêu bao nhiêu.

Hãy xem ứng dụng thực tế để hiểu yêu cầu này từ đâu ra.

**Ví dụ, ta muốn theo dõi chuyển động chuột.**

Trong trình duyệt, ta có thể gắn hàm chạy mỗi lần chuột di chuyển để lấy vị trí con trỏ. Khi dùng chuột tích cực, hàm chạy rất dày, có thể 100 lần mỗi giây (mỗi 10 ms).
**Ta muốn cập nhật vài thông tin trên trang khi con trỏ di chuyển.**

…Nhưng hàm `update()` quá nặng để chạy cho từng chuyển động vi mô. Cũng chẳng cần cập nhật dày hơn một lần mỗi 100ms.

Vậy ta bọc nó: dùng `throttle(update, 100)` làm hàm chạy mỗi chuyển động chuột thay cho `update()` gốc. Bộ trang trí vẫn được gọi thường xuyên, nhưng chỉ chuyển lời gọi tới `update()` nhiều nhất một lần mỗi 100ms.

Trực quan, nó diễn ra thế này:

1. Lần chuột di chuyển đầu tiên, bản được trang trí chuyển lời gọi tới `update` ngay lập tức. Điều này quan trọng: người dùng thấy phản hồi ngay.
2. Sau đó, chuột tiếp tục chạy nhưng trong `100ms` không có gì xảy ra. Bản được trang trí bỏ qua các lời gọi.
3. Hết `100ms` – một lần `update` nữa chạy với tọa độ mới nhất.
4. Cuối cùng, chuột dừng hẳn. Bản được trang trí đợi hết `100ms` rồi chạy `update` lần nữa với tọa độ cuối. Tọa độ cuối cùng quan trọng, và nó không bị bỏ sót.

Một ví dụ mã:

```
function f(a) {
  console.log(a);
}

// f1000 chuyển lời gọi đến f nhiều nhất một lần mỗi 1000 ms
let f1000 = throttle(f, 1000);

f1000(1); // hiển thị 1
f1000(2); // (throttling, 1000ms chưa hết)
f1000(3); // (throttling, 1000ms chưa hết)

// khi thời gian 1000 ms hết hạn...
// ...xuất ra 3, giá trị trung gian 2 bị bỏ qua
```

P.S. Các đối số và ngữ cảnh `this` đưa vào `f1000` phải được truyền tới `f` gốc.

[Mở một sandbox với các bài kiểm tra.](https://plnkr.co/edit/XFaXFLWQWlqobruM?p=preview)

solution

```
function throttle(func, ms) {

  let isThrottled = false,
    savedArgs,
    savedThis;

  function wrapper() {

    if (isThrottled) { // (2)
      savedArgs = arguments;
      savedThis = this;
      return;
    }
    isThrottled = true;

    func.apply(this, arguments); // (1)

    setTimeout(function() {
      isThrottled = false; // (3)
      if (savedArgs) {
        wrapper.apply(savedThis, savedArgs);
        savedArgs = savedThis = null;
      }
    }, ms);
  }

  return wrapper;
}
```

Một lời gọi tới `throttle(func, ms)` trả về `wrapper`.

1. Trong lời gọi đầu tiên, `wrapper` chỉ chạy `func` và đặt trạng thái nghỉ (`isThrottled = true`).
2. Trong trạng thái này tất cả các lời gọi được ghi nhớ trong `savedArgs/savedThis`. Xin lưu ý rằng cả ngữ cảnh và các đối số đều quan trọng như nhau và nên được ghi nhớ. Chúng ta cần chúng đồng thời để tái tạo lời gọi.
1. Lời gọi đầu tiên, `wrapper` chạy `func` luôn và bật trạng thái nghỉ (`isThrottled = true`).
2. Trong trạng thái nghỉ, mọi lời gọi được ghi nhớ vào `savedArgs/savedThis`. Chú ý: cả ngữ cảnh lẫn đối số đều quan trọng như nhau, phải ghi nhớ cả hai thì mới tái hiện đúng lời gọi.
3. Sau `ms` mili giây, `setTimeout` kích hoạt. Trạng thái nghỉ được tắt (`isThrottled = false`) và, nếu từng có lời gọi bị bỏ qua, `wrapper` chạy lại với đối số và ngữ cảnh được ghi nhớ cuối cùng.

Bước 3 chạy `wrapper` chứ không chạy `func`, vì ta không chỉ cần chạy `func` — mà còn phải quay lại trạng thái nghỉ và đặt lại hẹn giờ xóa nó.

[Mở giải pháp với các bài kiểm tra trong một sandbox.](https://plnkr.co/edit/kp1bPN27eeDsC5Ch?p=preview)

> **Tóm gọn 1 câu:** `throttle` chạy hàm gốc ngay lập tức rồi kìm `ms` mili giây, ghi nhớ lời gọi bị bỏ qua để chạy lại với dữ liệu cuối cùng khi hết kìm.