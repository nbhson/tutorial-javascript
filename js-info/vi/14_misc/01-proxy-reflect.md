# Proxy và Reflect

> Source: [https://javascript.info/proxy](https://javascript.info/proxy)

<!-- fetched: 2026-09-14 -->

Hãy hình dung `Proxy` như một "người gác cổng": nó đứng trước một đối tượng khác, mọi thao tác đọc/ghi thuộc tính đều phải đi qua nó. Người gác cổng có thể tự xử lý, hoặc để yên cho đối tượng bên trong tự lo.

Proxies được dùng nhiều trong các thư viện và framework trình duyệt. Bài này sẽ chỉ ra từng ứng dụng thực tế một.

## [Proxy](#proxy)

Mục này giải thích `Proxy` hoạt động ra sao và cách "bắt" các thao tác trên nó. Hiểu được cái này thì mọi ví dụ sau mới dễ vào.

Giống như bọc một món quà bằng lớp giấy — người nhận vẫn cầm được món quà, nhưng lớp giấy có thể làm thêm gì đó trên đường đi.

Cú pháp:

```
let proxy = new Proxy(target, handler)
```

- `target` – đối tượng muốn bọc. Bất cứ thứ gì cũng được, kể cả hàm.
- `handler` – bộ cài đặt cho proxy. Nó là một đối tượng chứa các "traps" — những hàm chặn thao tác. Ví dụ: trap `get` bắt việc đọc thuộc tính, trap `set` bắt việc ghi thuộc tính, v.v.

"Trap" nghĩa là "bẫy". Mỗi thao tác trên `proxy` đi qua các bẫy này. Có bẫy tương ứng thì nó chạy và proxy được quyền xử lý. Không có thì thao tác được chuyển thẳng sang `target`, như thể proxy không tồn tại.

Như một ví dụ khởi đầu, hãy tạo một proxy không có trap nào:

```
let target = {};
let proxy = new Proxy(target, {}); // handler trống

proxy.test = 5; // ghi vào proxy (1)
alert(target.test); // 5, thuộc tính xuất hiện trong target!

alert(proxy.test); // 5, chúng ta có thể đọc nó từ proxy (2)

for(let key in proxy) alert(key); // test, iteration hoạt động (3)
```

Vì không có trap nào, mọi thao tác trên `proxy` được chuyển thẳng đến `target`.

1. Ghi `proxy.test=` thì giá trị nằm trên `target`.
2. Đọc `proxy.test` thì lấy giá trị từ `target`.
3. Duyệt qua `proxy` cũng lấy từ `target`.

Không có trap nào thì `proxy` chỉ là một lớp bọc trong suốt quanh `target`.

![](/article/proxy/proxy.svg)

`Proxy` là một đối tượng "exotic" đặc biệt. Nó không có thuộc tính riêng. Với `handler` trống, nó chuyển tiếp mọi thao tác trong suốt đến `target`.

Để mở nhiều khả năng hơn, hãy thêm traps vào.

Chúng ta có thể chặn những gì?

Hầu hết mọi thao tác trên đối tượng đều có một "phương thức nội bộ" trong đặc tả JavaScript, mô tả cách nó chạy ở mức thấp nhất. Ví dụ: `[[Get]]` để đọc thuộc tính, `[[Set]]` để ghi thuộc tính, v.v. Các phương thức này chỉ có trong đặc tả. Chúng ta không thể gọi chúng trực tiếp.

Hãy tưởng tượng đặc tả là "sơ đồ dây điện" của JavaScript. Proxy traps chính là chỗ ta được phép cắm vào dây. Chúng được liệt kê trong [đặc tả Proxy](https://tc39.es/ecma262/#sec-proxy-object-internal-methods-and-internal-slots) và trong bảng dưới đây.

Mỗi phương thức nội bộ có một trap tương ứng. Đó là tên phương thức ta thêm vào tham số `handler` của `new Proxy` để chặn thao tác:

| Phương thức nội bộ | Phương thức Handler | Kích hoạt khi… |
| --- | --- | --- |
| `[[Get]]` | `get` | đọc thuộc tính |
| `[[Set]]` | `set` | ghi vào thuộc tính |
| `[[HasProperty]]` | `has` | toán tử `in` |
| `[[Delete]]` | `deleteProperty` | toán tử `delete` |
| `[[Call]]` | `apply` | gọi hàm |
| `[[Construct]]` | `construct` | toán tử `new` |
| `[[GetPrototypeOf]]` | `getPrototypeOf` | [Object.getPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getPrototypeOf) |
| `[[SetPrototypeOf]]` | `setPrototypeOf` | [Object.setPrototypeOf](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/setPrototypeOf) |
| `[[IsExtensible]]` | `isExtensible` | [Object.isExtensible](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/isExtensible) |
| `[[PreventExtensions]]` | `preventExtensions` | [Object.preventExtensions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/preventExtensions) |
| `[[DefineOwnProperty]]` | `defineProperty` | [Object.defineProperty](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty), [Object.defineProperties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperties) |
| `[[GetOwnProperty]]` | `getOwnPropertyDescriptor` | [Object.getOwnPropertyDescriptor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyDescriptor), `for..in`, `Object.keys/values/entries` |
| `[[OwnPropertyKeys]]` | `ownKeys` | [Object.getOwnPropertyNames](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertyNames), [Object.getOwnPropertySymbols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/getOwnPropertySymbols), `for..in`, `Object.keys/values/entries` |

> **Cách đọc bảng này:** cột 1 là tên "phương thức nội bộ" trong đặc tả (đặt trong `[[...]]`), cột 2 là tên trap ta đặt trong `handler`, cột 3 là thao tác nào trên code sẽ kích hoạt trap đó. Ví dụ: muốn bắt mọi lần đọc thuộc tính, thêm trap `get` vào handler.

Các bất biến (Invariants)

JavaScript thực thi một số bất biến – tức những quy tắc mà phương thức nội bộ và traps bắt buộc phải tuân theo.

Phần lớn liên quan đến giá trị trả về:

- `[[Set]]` phải trả về `true` nếu ghi thành công, nếu không thì `false`.
- `[[Delete]]` phải trả về `true` nếu xóa thành công, nếu không thì `false`.
- …và tương tự, ta sẽ thấy thêm trong các ví dụ dưới đây.

Một số bất biến khác, như:

- `[[GetPrototypeOf]]` áp dụng cho proxy phải trả về cùng giá trị như khi áp dụng cho target. Nói đơn giản: đọc prototype của proxy thì luôn ra prototype của đối tượng target.

Traps có thể chặn các thao tác này, nhưng phải tuân theo các quy tắc trên.

Các bất biến giúp ngôn ngữ chạy đúng và nhất quán. Danh sách đầy đủ nằm trong [đặc tả](https://tc39.es/ecma262/#sec-proxy-object-internal-methods-and-internal-slots). Bạn chỉ vi phạm chúng nếu làm điều gì đó kỳ lạ.

Hãy xem cách nó hoạt động trong các ví dụ thực tế.

> **Tóm gọn 1 câu:** Proxy bọc một đối tượng và chặn các thao tác qua "traps" trong handler — không có trap thì thao tác được chuyển thẳng sang đối tượng gốc, có trap thì phải tuân theo các bất biến của đặc tả.

## [Giá trị mặc định với trap "get"](#default-value-with-get-trap)

Mục này cho thấy cách dùng trap `get` để gán giá trị dự phòng khi dữ liệu không tồn tại — một trong những cách dùng Proxy phổ biến nhất.

Các trap phổ biến nhất là để đọc/ghi thuộc tính.

Để chặn việc đọc, `handler` cần có phương thức `get(target, property, receiver)`.

Nó chạy mỗi khi một thuộc tính được đọc, với các đối số:

- `target` – đối tượng gốc, được truyền làm đối số đầu tiên cho `new Proxy`,
- `property` – tên thuộc tính,
- `receiver` – nếu thuộc tính của target là getter, thì `receiver` là đối tượng dùng làm `this` khi getter chạy. Thường là chính đối tượng `proxy` (hoặc đối tượng kế thừa từ nó). Hiện tại chưa cần bận tâm đến nó, chi tiết sẽ có sau.

Hãy dùng `get` để làm "giá trị mặc định" cho một đối tượng.

Ví dụ đời thường: tủ lạnh hết trứng thì vẫn báo "còn 0 quả" thay vì "không có kệ trứng". Ta sẽ tạo một mảng số trả về `0` cho các vị trí không tồn tại.

Bình thường, lấy một phần tử mảng không tồn tại sẽ ra `undefined`. Ta bọc mảng vào proxy chặn việc đọc, và trả về `0` nếu không có phần tử đó:

```
let numbers = [0, 1, 2];

numbers = new Proxy(numbers, {
  get(target, prop) {
    if (prop in target) {
      return target[prop];
    } else {
      return 0; // giá trị mặc định
    }
  }
});

alert( numbers[1] ); // 1
alert( numbers[123] ); // 0 (không có mục đó)
```

Như vậy, làm điều này với trap `get` khá dễ.

Với `Proxy`, ta có thể cài bất kỳ logic "giá trị mặc định" nào.

Hãy tưởng tượng một từ điển, chứa các cụm từ và bản dịch của chúng:

```
let dictionary = {
  'Hello': 'Hola',
  'Bye': 'Adiós'
};

alert( dictionary['Hello'] ); // Hola
alert( dictionary['Welcome'] ); // undefined
```

Hiện tại, tra cụm từ không có trong từ điển sẽ ra `undefined`. Nhưng thực tế, trả về cụm từ chưa dịch thường tốt hơn `undefined`. Vậy hãy làm cho nó trả về chính cụm từ đó thay vì `undefined`.

Muốn vậy, ta bọc `dictionary` vào một proxy chặn mọi thao tác đọc:

```
let dictionary = {
  'Hello': 'Hola',
  'Bye': 'Adiós'
};

dictionary = new Proxy(dictionary, {
  get(target, phrase) { // chặn đọc thuộc tính từ dictionary
    if (phrase in target) { // nếu chúng ta có nó trong từ điển
      return target[phrase]; // trả về bản dịch
    } else {
      // nếu không, trả về cụm từ chưa dịch
      return phrase;
    }
  }
});

// Tra cứu bất kỳ cụm từ nào trong từ điển!
// Tệ nhất là chúng không được dịch.
alert( dictionary['Hello'] ); // Hola
alert( dictionary['Welcome to Proxy']); // Welcome to Proxy (không dịch)
```

Xin lưu ý:

Xin lưu ý cách proxy ghi đè biến:

```
dictionary = new Proxy(dictionary, ...);
```

Proxy nên thay thế hoàn toàn đối tượng target ở mọi nơi. Không ai nên còn giữ tham chiếu đến đối tượng target chưa được proxy. Nếu không thì rất dễ gây nhầm lẫn.

> **Tóm gọn 1 câu:** Trap `get` cho phép ta quyết định trả về gì khi đọc thuộc tính — dùng nó để làm giá trị mặc định, và nhớ ghi đè luôn biến gốc bằng proxy.

## [Xác thực với trap "set"](#validation-with-set-trap)

Mục này chỉ cách dùng trap `set` để chặn dữ liệu bẩn — như bảo vệ cổng, không cho thứ lạ lọt vào.

Giả sử ta muốn một mảng chỉ chấp nhận số. Ai cố thêm kiểu dữ liệu khác thì phải báo lỗi.

Trap `set` chạy mỗi khi một thuộc tính được ghi.

`set(target, property, value, receiver)`:

- `target` – đối tượng gốc, được truyền làm đối số đầu tiên cho `new Proxy`,
- `property` – tên thuộc tính,
- `value` – giá trị đang được ghi,
- `receiver` – giống trap `get`, chỉ quan trọng với các thuộc tính setter.

Trap `set` phải trả về `true` nếu ghi thành công, và `false` nếu không (khi đó sẽ có `TypeError`).

Dùng nó để kiểm tra giá trị mới như sau:

```
let numbers = [];

numbers = new Proxy(numbers, { // (*)
  set(target, prop, val) { // để chặn ghi thuộc tính
    if (typeof val == 'number') {
      target[prop] = val;
      return true;
    } else {
      return false;
    }
  }
});

numbers.push(1); // thêm thành công
numbers.push(2); // thêm thành công
alert("Length is: " + numbers.length); // 2

numbers.push("test"); // TypeError ('set' on proxy returned false)

alert("This line is never reached (error in the line above)");
```

Xin lưu ý: chức năng tích hợp sẵn của array vẫn chạy bình thường! `push` vẫn thêm giá trị. Thuộc tính `length` vẫn tự tăng khi thêm phần tử. Proxy không phá vỡ bất cứ thứ gì.

Ta không cần ghi đè các phương thức thêm phần tử như `push`, `unshift`… để thêm kiểm tra. Vì bên trong chúng dùng thao tác `[[Set]]`, và thao tác đó đã bị proxy chặn từ trước.

Vậy nên mã rất sạch và gọn.

Đừng quên trả về `true`

Như đã nói ở trên, có các bất biến cần tuân thủ.

Với `set`, phải trả về `true` khi ghi thành công.

Quên làm vậy, hoặc trả về giá trị falsy nào đó, thì thao tác sẽ ném `TypeError`.

> **Tóm gọn 1 câu:** Trap `set` là trạm kiểm soát khi ghi dữ liệu: trả về `true` nếu hợp lệ, `false` nếu muốn từ chối — và đừng quên trả về `true`.

## [Iteration với "ownKeys" và "getOwnPropertyDescriptor"](#iteration-with-ownkeys-and-getownpropertydescriptor)

Mục này giải thích cách chặn việc "liệt kê" thuộc tính — tức kiểm soát danh sách key mà `for..in` hay `Object.keys` nhìn thấy.

`Object.keys`, vòng lặp `for..in` và hầu hết các phương thức lặp qua thuộc tính đều dùng phương thức nội bộ `[[OwnPropertyKeys]]` (bị chặn bởi trap `ownKeys`) để lấy danh sách thuộc tính.

Các phương thức này khác nhau ở chi tiết:

- `Object.getOwnPropertyNames(obj)` trả về các key không-symbol.
- `Object.getOwnPropertySymbols(obj)` trả về các key symbol.
- `Object.keys/values()` trả về các key/value không-symbol với cờ `enumerable` (các cờ thuộc tính được giải thích trong bài viết [Cờ và mô tả thuộc tính](/property-descriptors)).
- `for..in` lặp qua các key không-symbol với cờ `enumerable`, và cả các key prototype nữa.

…Nhưng tất cả đều xuất phát từ danh sách đó.

Ví dụ dưới đây dùng trap `ownKeys` để làm cho `for..in` qua `user`, cùng `Object.keys` và `Object.values`, bỏ qua các thuộc tính bắt đầu bằng dấu gạch dưới `_`:

```
let user = {
  name: "John",
  age: 30,
  _password: "***"
};

user = new Proxy(user, {
  ownKeys(target) {
    return Object.keys(target).filter(key => !key.startsWith('_'));
  }
});

// "ownKeys" lọc ra _password
for(let key in user) alert(key); // name, then: age

// same effect on these methods:
alert( Object.keys(user) ); // name,age
alert( Object.values(user) ); // John,30
```

Cho đến nay, nó chạy ổn.

Nhưng nếu ta trả về một key không tồn tại trong đối tượng, `Object.keys` sẽ không liệt kê nó:

```
let user = { };

user = new Proxy(user, {
  ownKeys(target) {
    return ['a', 'b', 'c'];
  }
});

alert( Object.keys(user) ); // <empty>
```

Tại sao? Lý do đơn giản: `Object.keys` chỉ trả về thuộc tính có cờ `enumerable`. Để kiểm tra, nó gọi phương thức nội bộ `[[GetOwnProperty]]` cho từng thuộc tính để lấy [mô tả của nó](/property-descriptors). Ở đây không có thuộc tính nào, nên mô tả trống, không có cờ `enumerable`, và nó bị bỏ qua.

Muốn `Object.keys` trả về một thuộc tính, nó phải tồn tại thật trong đối tượng với cờ `enumerable`. Hoặc ta chặn luôn `[[GetOwnProperty]]` (trap `getOwnPropertyDescriptor` làm việc đó) và trả về một mô tả với `enumerable: true`.

Đây là ví dụ:

```
let user = { };

user = new Proxy(user, {
  ownKeys(target) { // được gọi một lần để nhận danh sách thuộc tính
    return ['a', 'b', 'c'];
  },

  getOwnPropertyDescriptor(target, prop) { // được gọi cho mỗi thuộc tính
    return {
      enumerable: true,
      configurable: true
      /* ...other flags, probable "value:..." */
    };
  }

});

alert( Object.keys(user) ); // a, b, c
```

Hãy ghi nhớ lần nữa: chỉ cần chặn `[[GetOwnProperty]]` khi thuộc tính không có sẵn trong đối tượng.

> **Tóm gọn 1 câu:** Trap `ownKeys` kiểm soát danh sách key được liệt kê, nhưng key "ảo" chỉ hiện ra nếu trap `getOwnPropertyDescriptor` trả về mô tả có `enumerable: true`.

## [Thuộc tính được bảo vệ với "deleteProperty" và các trap khác](#protected-properties-with-deleteproperty-and-other-traps)

Mục này cho thấy cách dùng nhiều trap cùng lúc để "khoá cửa" các thuộc tính nhạy cảm.

Có một quy ước phổ biến: thuộc tính và phương thức có tiền tố `_` là thuộc tính nội bộ. Chúng không nên bị truy cập từ bên ngoài.

Về mặt kỹ thuật, vẫn truy cập được:

```
let user = {
  name: "John",
  _password: "secret"
};

alert(user._password); // secret
```

Hãy dùng proxies để chặn mọi truy cập vào thuộc tính bắt đầu bằng `_`.

Ta cần các traps sau:

- `get` để ném lỗi khi đọc,
- `set` để ném lỗi khi ghi,
- `deleteProperty` để ném lỗi khi xóa,
- `ownKeys` để loại các thuộc tính `_` khỏi `for..in` và các phương thức như `Object.keys`.

Đây là mã:

```
let user = {
  name: "John",
  _password: "***"
};

user = new Proxy(user, {
  get(target, prop) {
    if (prop.startsWith('_')) {
      throw new Error("Access denied");
    }
    let value = target[prop];
    return (typeof value === 'function') ? value.bind(target) : value; // (*)
  },
  set(target, prop, val) { // để chặn ghi thuộc tính
    if (prop.startsWith('_')) {
      throw new Error("Access denied");
    } else {
      target[prop] = val;
      return true;
    }
  },
  deleteProperty(target, prop) { // để chặn xóa thuộc tính
    if (prop.startsWith('_')) {
      throw new Error("Access denied");
    } else {
      delete target[prop];
      return true;
    }
  },
  ownKeys(target) { // để chặn danh sách thuộc tính
    return Object.keys(target).filter(key => !key.startsWith('_'));
  }
});

// "get" không cho phép đọc _password
try {
  alert(user._password); // Error: Access denied
} catch(e) { alert(e.message); }

// "set" không cho phép ghi _password
try {
  user._password = "test"; // Error: Access denied
} catch(e) { alert(e.message); }

// "deleteProperty" không cho phép xóa _password
try {
  delete user._password; // Error: Access denied
} catch(e) { alert(e.message); }

// "ownKeys" lọc ra _password
for(let key in user) alert(key); // name
```

Xin lưu ý chi tiết quan trọng trong trap `get`, ở dòng `(*)`:

```
get(target, prop) {
  // ...
  let value = target[prop];
  return (typeof value === 'function') ? value.bind(target) : value; // (*)
}
```

Tại sao cần gọi `value.bind(target)`?

Lý do: các phương thức đối tượng, chẳng hạn `user.checkPassword()`, vẫn phải đọc được `_password`:

```
user = {
  // ...
  checkPassword(value) {
    // object method must be able to read _password
    return value === this._password;
  }
}
```

Khi gọi `user.checkPassword()`, `this` là đối tượng `user` đã được proxy (đối tượng trước dấu chấm trở thành `this`). Vậy khi nó đọc `this._password`, trap `get` kích hoạt (nó kích hoạt với mọi lần đọc thuộc tính) và ném lỗi.

Vì vậy ở dòng `(*)`, ta bind ngữ cảnh của các phương thức về đối tượng gốc `target`. Các lần gọi sau sẽ dùng `target` làm `this`, đi ngang qua mọi trap.

Giải pháp này thường chạy ổn, nhưng không hoàn hảo: một phương thức có thể đẩy đối tượng chưa bọc đi đâu đó, và lúc đó ta bị rối — đâu là bản gốc, đâu là bản đã proxy?

Hơn nữa, một đối tượng có thể được proxy nhiều lần (nhiều proxy thêm các "tinh chỉnh" khác nhau). Nếu ta chuyển đối tượng chưa bọc vào một phương thức, hậu quả khó lường.

Vậy proxy kiểu này không nên dùng tràn lan.

Thuộc tính riêng của class

Các engine JavaScript hiện đại hỗ trợ sẵn thuộc tính riêng trong class, với tiền tố `#`. Chúng được mô tả trong bài viết [Thuộc tính và phương thức riêng và được bảo vệ](/private-protected-properties-methods). Không cần proxy.

Nhưng những thuộc tính đó cũng có vấn đề riêng: chúng không được kế thừa.

> **Tóm gọn 1 câu:** Kết hợp `get`, `set`, `deleteProperty` và `ownKeys` để chặn mọi đường tiếp cận thuộc tính `_`, nhớ bind phương thức về target để phương thức nội bộ vẫn đọc được dữ liệu riêng.

## ["Có trong khoảng" với trap "has"](#in-range-with-has-trap)

Mục này minh họa trap `has` — biến toán tử `in` thành một phép kiểm tra theo ý muốn của ta.

Xem thêm một ví dụ nữa.

Ta có một đối tượng range:

```
let range = {
  start: 1,
  end: 10
};
```

Ta muốn dùng toán tử `in` để kiểm tra một số có nằm trong `range` hay không.

Trap `has` chặn các phép gọi `in`.

`has(target, property)`

- `target` – đối tượng gốc, được truyền làm đối số đầu tiên cho `new Proxy`,
- `property` – tên thuộc tính.

Đây là bản demo:

```
let range = {
  start: 1,
  end: 10
};

range = new Proxy(range, {
  has(target, prop) {
    return prop >= target.start && prop <= target.end;
  }
});

alert(5 in range); // true
alert(50 in range); // false
```

Cú pháp "ngọt" như đường, phải không? Và làm cũng rất dễ.

> **Tóm gọn 1 câu:** Trap `has` chặn toán tử `in`, cho phép định nghĩa lại ý nghĩa của "có trong…" — ví dụ kiểm tra một số có nằm trong khoảng hay không.

## [Bọc hàm: "apply"](#proxy-apply)

Mục này chỉ cách bọc một hàm bằng proxy — và vì sao nó hơn hẳn cách viết hàm wrapper thủ công.

Ta có thể bọc proxy quanh một hàm.

Trap `apply(target, thisArg, args)` xử lý việc gọi proxy như một hàm:

- `target` là đối tượng target (hàm cũng là đối tượng trong JavaScript),
- `thisArg` là giá trị của `this`,
- `args` là danh sách đối số.

Ví dụ, hãy nhớ lại decorator `delay(f, ms)` trong bài viết [Decorators và forwarding, call/apply](/call-apply-decorators).

Bài đó ta làm không dùng proxies. Lời gọi `delay(f, ms)` trả về một hàm chờ `ms` milliseconds rồi mới gọi tiếp `f`.

Đây là bản cài dựa trên hàm trước đó:

```
function delay(f, ms) {
  // return a wrapper that passes the call to f after the timeout
  return function() { // (*)
    setTimeout(() => f.apply(this, arguments), ms);
  };
}

function sayHi(user) {
  alert(`Hello, ${user}!`);
}

// sau khi wrapping này, các cuộc gọi đến sayHi sẽ bị trễ 3 giây
sayHi = delay(sayHi, 3000);

sayHi("John"); // Hello, John! (sau 3 giây)
```

Như đã thấy, về cơ bản nó chạy. Hàm wrapper `(*)` gọi hàm sau timeout.

Nhưng hàm wrapper không chuyển tiếp các thao tác đọc/ghi thuộc tính hay bất cứ thứ gì khác. Sau khi bọc, truy cập vào thuộc tính của hàm gốc bị mất, ví dụ `name`, `length` và các thuộc tính khác:

```
function delay(f, ms) {
  return function() {
    setTimeout(() => f.apply(this, arguments), ms);
  };
}

function sayHi(user) {
  alert(`Hello, ${user}!`);
}

alert(sayHi.length); // 1 (function length là số lượng đối số trong khai báo của nó)

sayHi = delay(sayHi, 3000);

alert(sayHi.length); // 0 (trong khai báo wrapper, có không có đối số)
```

`Proxy` mạnh hơn nhiều, vì nó chuyển tiếp mọi thứ đến đối tượng target.

Hãy dùng `Proxy` thay cho hàm wrapper:

```
function delay(f, ms) {
  return new Proxy(f, {
    apply(target, thisArg, args) {
      setTimeout(() => target.apply(thisArg, args), ms);
    }
  });
}

function sayHi(user) {
  alert(`Hello, ${user}!`);
}

sayHi = delay(sayHi, 3000);

alert(sayHi.length); // 1 (*) proxy chuyển tiếp thao tác "get length" đến target

sayHi("John"); // Hello, John! (sau 3 giây)
```

Kết quả như cũ, nhưng giờ không chỉ các lời gọi, mà mọi thao tác trên proxy đều được chuyển tiếp đến hàm gốc. Vậy nên `sayHi.length` trả về đúng ngay cả sau khi bọc, ở dòng `(*)`.

Ta có một "wrapper" đầy đủ hơn.

Các trap khác cũng tồn tại: danh sách đầy đủ có ở đầu bài. Cách dùng tương tự như trên.

> **Tóm gọn 1 câu:** Trap `apply` chặn việc gọi hàm qua proxy, và vì proxy chuyển tiếp mọi thứ về target nên các thuộc tính như `name`, `length` không bị mất như khi viết hàm wrapper thủ công.

## [Reflect](#reflect)

Mục này giới thiệu `Reflect` — người bạn đồng hành của `Proxy`, giúp chuyển tiếp thao tác về đối tượng gốc một cách an toàn.

`Reflect` là một object tích hợp sẵn, sinh ra để phục vụ việc tạo `Proxy`.

Trước đó đã nói: các phương thức nội bộ như `[[Get]]`, `[[Set]]`… chỉ có trong đặc tả, không gọi trực tiếp được.

`Reflect` làm điều đó thành khả thi. Các phương thức của nó là lớp bọc mỏng nhất quanh các phương thức nội bộ. Giống như bạn không tự sửa dây điện, mà dùng công cụ chuẩn để chuyển tiếp tín hiệu.

Dưới đây là các cặp thao tác và lời gọi `Reflect` làm cùng một việc:

| Thao tác | Lời gọi `Reflect` | Phương thức nội bộ |
| --- | --- | --- |
| `obj[prop]` | `Reflect.get(obj, prop)` | `[[Get]]` |
| `obj[prop] = value` | `Reflect.set(obj, prop, value)` | `[[Set]]` |
| `delete obj[prop]` | `Reflect.deleteProperty(obj, prop)` | `[[Delete]]` |
| `new F(value)` | `Reflect.construct(F, value)` | `[[Construct]]` |
| … | … | … |

> **Cách đọc bảng này:** cột 1 là phép toán viết tay bình thường, cột 2 là cách thực hiện cùng phép toán đó qua `Reflect`, cột 3 là phương thức nội bộ đứng đằng sau. Ba cột là ba cách gọi một việc.

Ví dụ:

```
let user = {};

Reflect.set(user, 'name', 'John');

alert(user.name); // John
```

Đặc biệt, `Reflect` cho phép gọi các toán tử (`new`, `delete`…) như những hàm thông thường (`Reflect.construct`, `Reflect.deleteProperty`, …). Thú vị đấy, nhưng có một điểm còn quan trọng hơn.

**Mỗi phương thức nội bộ có thể bị `Proxy` chặn đều có một phương thức tương ứng trong `Reflect`, cùng tên và cùng đối số với trap `Proxy`.**

Vì vậy có thể dùng `Reflect` để chuyển tiếp thao tác về đối tượng gốc.

Trong ví dụ này, cả trap `get` lẫn `set` đều chuyển tiếp thao tác đọc/ghi trong suốt (như thể trap không tồn tại) đến đối tượng, kèm thông báo:

```
let user = {
  name: "John",
};

user = new Proxy(user, {
  get(target, prop, receiver) {
    alert(`GET ${prop}`);
    return Reflect.get(target, prop, receiver); // (1)
  },
  set(target, prop, val, receiver) {
    alert(`SET ${prop}=${val}`);
    return Reflect.set(target, prop, val, receiver); // (2)
  }
});

let name = user.name; // hiển thị "GET name"
user.name = "Pete"; // hiển thị "SET name=Pete"
```

Ở đây:

- `Reflect.get` đọc một thuộc tính đối tượng.
- `Reflect.set` ghi một thuộc tính đối tượng, trả về `true` nếu thành công, `false` nếu không.

Nghĩa là mọi thứ rất đơn giản: trap muốn chuyển tiếp cuộc gọi về đối tượng thì cứ gọi `Reflect.<method>` với đúng các đối số đó.

Hầu hết các trường hợp có thể làm tương tự mà không cần `Reflect`, ví dụ `Reflect.get(target, prop, receiver)` thay được bằng `target[prop]`. Nhưng có những sắc thái quan trọng.

### [Proxying một getter](#proxying-a-getter)

Mục này giải thích vì sao `Reflect.get` đáng tin hơn `target[prop]`, và cả vai trò của đối số thứ ba `receiver` vốn chưa được dùng.

Hãy xem một ví dụ minh họa.

Ta có đối tượng `user` với thuộc tính `_name` và một getter cho nó.

Đây là một proxy bọc quanh nó:

```
let user = {
  _name: "Guest",
  get name() {
    return this._name;
  }
};

let userProxy = new Proxy(user, {
  get(target, prop, receiver) {
    return target[prop];
  }
});

alert(userProxy.name); // Guest
```

Trap `get` ở đây "trong suốt", chỉ trả về thuộc tính gốc và không làm gì thêm. Với ví dụ hiện tại là đủ.

Mọi thứ có vẻ ổn. Nhưng hãy làm phức tạp thêm một chút.

Kế thừa một đối tượng `admin` từ `user`, ta thấy hành vi sai:

```
let user = {
  _name: "Guest",
  get name() {
    return this._name;
  }
};

let userProxy = new Proxy(user, {
  get(target, prop, receiver) {
    return target[prop]; // (*) target = user
  }
});

let admin = {
  __proto__: userProxy,
  _name: "Admin"
};

// Expected: Admin
alert(admin.name); // outputs: Guest (?!?)
```

Đọc `admin.name` đáng lẽ phải trả về `"Admin"`, không phải `"Guest"`!

Vấn đề ở đâu? Có lẽ kế thừa bị làm sai?

Nhưng bỏ proxy đi thì mọi thứ chạy đúng như mong đợi.

Vấn đề thật sự nằm ở proxy, ở dòng `(*)`.

1. Đọc `admin.name`, đối tượng `admin` không có thuộc tính này, nên việc tìm kiếm đi lên prototype.
2. Prototype là `userProxy`.
3. Đọc thuộc tính `name` từ proxy, trap `get` kích hoạt và trả về từ đối tượng gốc `target[prop]` ở dòng `(*)`.

   Lời gọi `target[prop]`, khi `prop` là một getter, chạy mã của getter với `this=target`. Kết quả là `this._name` lấy từ `target`, tức là từ `user`.

Muốn sửa, ta cần `receiver` — đối số thứ ba của trap `get`. Nó giữ `this` đúng để đưa vào getter. Trong trường hợp này là `admin`.

Làm sao chuyển ngữ cảnh cho một getter? Với hàm thường, dùng `call/apply` được. Nhưng getter thì không được "gọi", chỉ được truy cập.

`Reflect.get` xử lý được việc đó. Dùng nó thì mọi thứ chạy đúng.

Đây là bản sửa:

```
let user = {
  _name: "Guest",
  get name() {
    return this._name;
  }
};

let userProxy = new Proxy(user, {
  get(target, prop, receiver) { // receiver = admin
    return Reflect.get(target, prop, receiver); // (*)
  }
});

let admin = {
  __proto__: userProxy,
  _name: "Admin"
};

alert(admin.name); // Admin
```

Giờ `receiver` giữ tham chiếu đến `this` đúng (tức là `admin`), được chuyển vào getter qua `Reflect.get` ở dòng `(*)`.

Có thể viết trap gọn hơn nữa:

```
get(target, prop, receiver) {
  return Reflect.get(...arguments);
}
```

Các lời gọi `Reflect` được đặt tên đúng giống trap và nhận cùng các đối số. Chúng được thiết kế đúng như vậy.

Vậy nên `return Reflect...` là cách an toàn để chuyển tiếp thao tác, và không bỏ sót thứ gì của nó.

> **Tóm gọn 1 câu:** Khi trap gặp getter hoặc kế thừa, hãy chuyển tiếp bằng `Reflect.get(...arguments)` để `this` đúng và không sót đối số nào.

## [Giới hạn của Proxy](#proxy-limitations)

Mục này nói về mặt trái: proxy mạnh nhưng không phải quyền năng, và bạn cần biết nó "đau" ở đâu.

Proxies cung cấp một cách duy nhất để thay đổi hoặc tinh chỉnh hành vi của đối tượng hiện có ở mức thấp nhất. Nhưng nó không hoàn hảo. Có các giới hạn.

> **Tóm gọn 1 câu:** Proxy không phải phép màu — nó có ba điểm yếu chính: internal slots, trường riêng và phép so sánh `===`.

### [Các đối tượng tích hợp sẵn: Internal slots](#built-in-objects-internal-slots)

Mục này giải thích vì sao proxy một `Map`, `Set`, `Date`… có thể làm hỏng các phương thức của nó.

Nhiều đối tượng tích hợp sẵn, như `Map`, `Set`, `Date`, `Promise`… dùng thứ gọi là "internal slots".

Internal slot giống một ngăn kéo bí mật trong đối tượng: giống thuộc tính, nhưng chỉ dành cho mục đích nội bộ của đặc tả. Ví dụ `Map` lưu dữ liệu trong slot `[[MapData]]`. Các phương thức tích hợp sẵn truy cập trực tiếp vào đó, không đi qua `[[Get]]/[[Set]]`. Nên `Proxy` không chặn được.

Tại sao phải quan tâm? Đằng nào cũng là nội bộ mà!

Vấn đề ở đây: sau khi bọc một đối tượng tích hợp sẵn vào proxy, proxy không có các internal slot này, nên các phương thức tích hợp sẵn sẽ hỏng.

Ví dụ:

```
let map = new Map();

let proxy = new Proxy(map, {});

proxy.set('test', 1); // Error
```

Nội bộ, `Map` lưu toàn bộ dữ liệu trong internal slot `[[MapData]]`. Proxy không có slot này. Phương thức [Map.prototype.set](https://tc39.es/ecma262/#sec-map.prototype.set) cố truy cập `this.[[MapData]]`, nhưng `this=proxy`, không tìm thấy trong `proxy`, nên thất bại.

May mắn thay, có một cách để sửa nó:

```
let map = new Map();

let proxy = new Proxy(map, {
  get(target, prop, receiver) {
    let value = Reflect.get(...arguments);
    return typeof value == 'function' ? value.bind(target) : value;
  }
});

proxy.set('test', 1);
alert(proxy.get('test')); // 1 (works!)
```

Giờ chạy tốt rồi, vì trap `get` bind các thuộc tính là hàm, như `map.set`, về chính đối tượng target (`map`).

Khác ví dụ trước, giá trị `this` bên trong `proxy.set(...)` không còn là `proxy` mà là `map` gốc. Nên khi phần cài đặt nội bộ của `set` truy cập `this.[[MapData]]`, nó thành công.

`Array` không có internal slots

Một ngoại lệ đáng chú ý: `Array` tích hợp sẵn không dùng internal slots. Lý do là lịch sử — nó xuất hiện từ rất sớm.

Vì vậy proxy một mảng không gặp vấn đề này.

> **Tóm gọn 1 câu:** Đối tượng tích hợp sẵn giữ dữ liệu trong internal slot mà proxy không có — bind các phương thức hàm về target trong trap `get` là cách khắc phục.

### [Các trường riêng](#private-fields)

Mục này cho thấy lỗi tương tự xảy ra với các trường riêng `#name` của class, và cách khắc phục.

Một thứ tương tự xảy ra với các trường class riêng.

Ví dụ, phương thức `getName()` truy cập thuộc tính riêng `#name` và lỗi sau khi proxy:

```
class User {
  #name = "Guest";

  getName() {
    return this.#name;
  }
}

let user = new User();

user = new Proxy(user, {});

alert(user.getName()); // Error
```

Lý do: các trường riêng được cài bằng internal slots. JavaScript không dùng `[[Get]]/[[Set]]` khi truy cập chúng.

Trong lời gọi `getName()`, giá trị `this` là `user` đã proxy, và nó không có slot chứa trường riêng.

Một lần nữa, bind phương thức làm cho nó chạy được:

```
class User {
  #name = "Guest";

  getName() {
    return this.#name;
  }
}

let user = new User();

user = new Proxy(user, {
  get(target, prop, receiver) {
    let value = Reflect.get(...arguments);
    return typeof value == 'function' ? value.bind(target) : value;
  }
});

alert(user.getName()); // Guest
```

Tuy nhiên, giải pháp này có nhược điểm như đã nói trước đó: nó để lộ đối tượng gốc cho phương thức, có nguy cơ bị truyền đi đâu đó và phá vỡ các chức năng khác của proxy.

> **Tóm gọn 1 câu:** Trường riêng `#` dùng internal slots nên proxy chặn không được — bind phương thức về target trong trap `get` là cách chạy quanh, nhưng kèm rủi ro.

### [Proxy != target](#proxy-target)

Mục này nhắc một điều hiển nhiên nhưng dễ quên: proxy và đối tượng gốc là hai đối tượng khác nhau trong mắt JavaScript.

Proxy và đối tượng gốc là hai đối tượng khác nhau. Điều đó tự nhiên, phải không?

Vì vậy nếu ta dùng đối tượng gốc làm key, rồi proxy nó, thì proxy không tìm thấy:

```
let allUsers = new Set();

class User {
  constructor(name) {
    this.name = name;
    allUsers.add(this);
  }
}

let user = new User("John");

alert(allUsers.has(user)); // true

user = new Proxy(user, {});

alert(allUsers.has(user)); // false
```

Như vậy, sau khi proxy, ta không thể tìm thấy `user` trong set `allUsers`, vì proxy là một đối tượng khác.

Proxies không thể chặn phép kiểm tra equality nghiêm ngặt `===`

Proxies có thể chặn nhiều toán tử, như `new` (trap `construct`), `in` (trap `has`), `delete` (trap `deleteProperty`) v.v.

Nhưng không có cách nào chặn phép so sánh bằng nghiêm ngặt giữa các đối tượng. Một đối tượng chỉ bằng chính nó, không hơn.

Vì vậy mọi thao tác và class tích hợp sẵn có so sánh đối tượng đều phân biệt đối tượng gốc với proxy. Không có cách thay thế trong suốt nào ở đây.

> **Tóm gọn 1 câu:** Proxy là một đối tượng mới tách biệt với bản gốc, và phép so sánh `===` không thể bị chặn nên hai bên luôn khác nhau.

## [Proxies có thể thu hồi](#revocable-proxies)

Mục này giới thiệu loại proxy đặc biệt: bật/tắt được như công tắc điện, dùng để khoá quyền truy cập bất cứ lúc nào.

Một *proxy có thể thu hồi* là proxy có thể bị vô hiệu hóa.

Giả sử ta có một resource, và muốn đóng cửa truy cập vào nó bất cứ lúc nào.

Cách làm: bọc nó vào một proxy có thể thu hồi, không có trap. Proxy như vậy chuyển tiếp các thao tác đến đối tượng, và ta có thể vô hiệu hóa nó bất cứ lúc nào.

Cú pháp:

```
let {proxy, revoke} = Proxy.revocable(target, handler)
```

Lời gọi trả về một đối tượng chứa `proxy` và hàm `revoke` để vô hiệu hóa nó.

Đây là một ví dụ:

```
let object = {
  data: "Valuable data"
};

let {proxy, revoke} = Proxy.revocable(object, {});

// pass the proxy somewhere instead of object...
alert(proxy.data); // Valuable data

// later in our code
revoke();

// the proxy isn't working any more (revoked)
alert(proxy.data); // Error
```

Lời gọi `revoke()` xóa mọi tham chiếu nội bộ từ proxy đến đối tượng target, nên hai bên không còn liên hệ gì với nhau.

Ban đầu, `revoke` tách rời khỏi `proxy`, nên ta có thể chuyển `proxy` đi xa trong khi giữ `revoke` tại chỗ.

Cũng có thể gắn `revoke` vào proxy bằng `proxy.revoke = revoke`.

Một lựa chọn khác: tạo một `WeakMap` với `proxy` làm key và `revoke` làm value, để tìm lại `revoke` từ proxy dễ dàng:

```
let revokes = new WeakMap();

let object = {
  data: "Valuable data"
};

let {proxy, revoke} = Proxy.revocable(object, {});

revokes.set(proxy, revoke);

// ..somewhere else in our code..
revoke = revokes.get(proxy);
revoke();

alert(proxy.data); // Error (revoked)
```

Ta dùng `WeakMap` thay vì `Map` vì nó không chặn garbage collection. Nếu proxy trở nên "không thể truy cập" (không còn biến nào giữ nó), `WeakMap` cho phép nó bị dọn khỏi bộ nhớ cùng `revoke` mà ta không cần nữa.

> **Tóm gọn 1 câu:** `Proxy.revocable` trả về cặp proxy + hàm revoke — gọi revoke là proxy tắt ngóm, truy cập sau đó sẽ báo lỗi.

## [Tham khảo](#references)

- Specification: [Proxy](https://tc39.es/ecma262/#sec-proxy-object-internal-methods-and-internal-slots).
- MDN: [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy).

## [Tóm tắt](#summary)

`Proxy` là một lớp bọc quanh đối tượng, chuyển tiếp các thao tác trên nó đến đối tượng, tùy chọn chặn một số thao tác.

Nó bọc được bất kỳ loại đối tượng nào, kể cả class và function.

Cú pháp:

```
let proxy = new Proxy(target, {
  /* traps */
});
```

…Sau đó nên dùng `proxy` ở mọi nơi thay cho `target`. Proxy không có thuộc tính hay phương thức riêng. Có trap thì nó chặn thao tác, không có thì chuyển tiếp về đối tượng `target`.

Ta có thể chặn:

- Đọc (`get`), ghi (`set`), xóa (`deleteProperty`) một thuộc tính (kể cả khi chưa tồn tại).
- Gọi hàm (trap `apply`).
- Toán tử `new` (trap `construct`).
- Nhiều thao tác khác (danh sách đầy đủ ở đầu bài và trong [tài liệu](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)).

Nhờ vậy ta có thể tạo thuộc tính/phương thức "ảo", giá trị mặc định, đối tượng observable, function decorator và nhiều hơn nữa.

Ta cũng có thể bọc một đối tượng nhiều lần trong các proxy khác nhau, mỗi lớp thêm một chức năng.

API [Reflect](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Reflect) sinh ra để đi cặp với [Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy). Mỗi trap `Proxy` đều có một lời gọi `Reflect` cùng các đối số. Hãy dùng chúng để chuyển tiếp các cuộc gọi về đối tượng target.

Proxies có một số giới hạn:

- Đối tượng tích hợp sẵn có "internal slots", không thể proxy quyền truy cập vào đó. Xem cách chạy vòng ở trên.
- Tương tự với các trường class riêng, vì chúng cũng cài nội bộ bằng slots. Nên phương thức của proxy phải có đối tượng target làm `this` để truy cập được.
- Phép so sánh `===` giữa các đối tượng không thể bị chặn.
- Hiệu suất: benchmarks tùy engine, nhưng nhìn chung truy cập thuộc tính qua proxy đơn giản nhất chậm hơn vài lần. Trong thực tế chỉ đáng lo với vài đối tượng "nút cổ chai".

> **Tóm gọn 1 câu:** Proxy là lớp bọc có thể chặn mọi thao tác qua traps, dùng cùng Reflect để chuyển tiếp, nhưng lưu ý giới hạn về internal slots, trường riêng, `===` và hiệu năng.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Lỗi khi đọc thuộc tính không tồn tại](#error-on-reading-non-existent-property)

Mục tiêu bài tập: luyện trap `get` — biến việc đọc nhầm thuộc tính không tồn tại thành lỗi báo sớm thay vì âm thầm trả `undefined`.

Bình thường, đọc một thuộc tính không tồn tại trả về `undefined`.

Hãy tạo một proxy ném lỗi thay vì trả `undefined` khi đọc thuộc tính không tồn tại.

Nó giúp phát hiện lỗi lập trình sớm.

Viết một hàm `wrap(target)` nhận một đối tượng `target` và trả về proxy với chức năng đó.

Nó nên chạy như sau:

```
let user = {
  name: "John"
};

function wrap(target) {
  return new Proxy(target, {
      /* your code */
  });
}

user = wrap(user);

alert(user.name); // John
alert(user.age); // ReferenceError: Property doesn't exist: "age"
```

lời giải

```
let user = {
  name: "John"
};

function wrap(target) {
  return new Proxy(target, {
    get(target, prop, receiver) {
      if (prop in target) {
        return Reflect.get(target, prop, receiver);
      } else {
        throw new ReferenceError(`Property doesn't exist: "${prop}"`)
      }
    }
  });
}

user = wrap(user);

alert(user.name); // John
alert(user.age); // ReferenceError: Property doesn't exist: "age"
```

> **Tóm gọn 1 câu:** Chỉ cần một trap `get`: có thuộc tính thì chuyển tiếp qua `Reflect.get`, không có thì ném `ReferenceError`.

### [Truy cập array[-1]](#accessing-array-1)

Mục tiêu bài tập: luyện trap `get` với chỉ số âm — truy cập mảng đếm ngược từ cuối.

Một số ngôn ngữ lập trình cho phép truy cập phần tử mảng bằng chỉ số âm, đếm từ cuối.

Như thế này:

```
let array = [1, 2, 3];

array[-1]; // 3, phần tử cuối cùng
array[-2]; // 2, một bước từ cuối
array[-3]; // 1, hai bước từ cuối
```

Nói cách khác, `array[-N]` giống `array[array.length - N]`.

Tạo một proxy để cài hành vi đó.

Nó nên chạy như sau:

```
let array = [1, 2, 3];

array = new Proxy(array, {
  /* your code */
});

alert( array[-1] ); // 3
alert( array[-2] ); // 2

// Other array functionality should be kept "as is"
```

lời giải

```
let array = [1, 2, 3];

array = new Proxy(array, {
  get(target, prop, receiver) {
    if (prop < 0) {
      // even if we access it like arr[1]
      // prop is a string, so need to convert it to number
      prop = +prop + target.length;
    }
    return Reflect.get(target, prop, receiver);
  }
});

alert(array[-1]); // 3
alert(array[-2]); // 2
```

> **Tóm gọn 1 câu:** Trap `get` nhận chỉ số âm thì cộng thêm `target.length`, rồi chuyển tiếp bình thường qua `Reflect.get`.

### [Observable](#observable)

Mục tiêu bài tập: tổng hợp trap `set` và một chỗ lưu handler — tạo đối tượng "báo tin" mỗi khi thuộc tính bị ghi.

Tạo một hàm `makeObservable(target)` "làm cho đối tượng observable" bằng cách trả về một proxy.

Đây là cách nó nên chạy:

```
function makeObservable(target) {
  /* your code */
}

let user = {};
user = makeObservable(user);

user.observe((key, value) => {
  alert(`SET ${key}=${value}`);
});

user.name = "John"; // alerts: SET name=John
```

Nói cách khác, đối tượng trả về từ `makeObservable` giống hệt đối tượng gốc, nhưng có thêm phương thức `observe(handler)` để đăng ký hàm `handler`, sẽ được gọi mỗi khi một thuộc tính thay đổi.

Mỗi khi một thuộc tính đổi, `handler(key, value)` được gọi với tên và giá trị của thuộc tính.

P.S. Trong bài tập này, chỉ cần lo việc ghi vào thuộc tính. Các thao tác khác cài tương tự.

lời giải

Lời giải gồm hai phần:

1. Mỗi lần `.observe(handler)` được gọi, cần nhớ handler ở đâu đó để gọi sau. Có thể lưu ngay trong đối tượng, dùng symbol của ta làm property key.
2. Cần một proxy với trap `set` để gọi các handler mỗi khi có thay đổi.

```
let handlers = Symbol('handlers');

function makeObservable(target) {
  // 1. Initialize handlers store
  target[handlers] = [];

  // Store the handler function in array for future calls
  target.observe = function(handler) {
    this[handlers].push(handler);
  };

  // 2. Create a proxy to handle changes
  return new Proxy(target, {
    set(target, property, value, receiver) {
      let success = Reflect.set(...arguments); // forward the operation to object
      if (success) { // if there were no error while setting the property
        // call all handlers
        target[handlers].forEach(handler => handler(property, value));
      }
      return success;
    }
  });
}

let user = {};

user = makeObservable(user);

user.observe((key, value) => {
  alert(`SET ${key}=${value}`);
});

user.name = "John";
```

> **Tóm gọn 1 câu:** Lưu handlers trong đối tượng bằng một symbol, rồi để trap `set` gọi tất cả handlers mỗi khi thuộc tính được ghi thành công.
