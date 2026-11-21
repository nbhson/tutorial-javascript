# F.prototype

> Source: [https://javascript.info/function-prototype](https://javascript.info/function-prototype)

<!-- fetched: 2026-09-14 -->

Mục này trả lời một câu hỏi rất thực tế: làm sao viết một hàm đúng một lần mà nhiều đối tượng cùng dùng được?

Cụ thể, ta có một hàm `sayHi` muốn gắn vào nhiều đối tượng.

Làm thế nào để viết hàm một lần và sử dụng cho nhiều đối tượng?

```
let user = {
  name: "John",
  surname: "Smith",
  sayHi: function() {
    alert(`Hello, ${this.name}!`);
  }
};

let admin = {
  name: "Admin"
};

// "Copy" the method into admin (making a shorter reference to it)
admin.sayHi = user.sayHi;

user.sayHi(); // Hello, John!    (same method references this.user)
admin.sayHi(); // Hello, Admin!  (same method references this.admin)
```

Bạn để ý `sayHi` chạy khác nhau trên mỗi đối tượng vì nó dùng `this` — "người đang gọi hàm". Giống như câu chào, gặp ai thì gọi tên người đó.

Nhưng thực tế ta có thể có hàng trăm đối tượng. Copy/paste `sayHi` vào từng cái là cách làm thủ công, dễ sai.

Chỉ cần sửa phương thức một chút là phải đi sửa lại bản sao ở nhiều nơi — giống như phải in lại thực đơn cho từng chi nhánh quán.

Đó là nơi `F.prototype` đến giúp đỡ. Nó giống như bản mẫu chung: ai sinh ra từ hàm này thì cùng mượn được một bộ phương thức.

Hãy xem cú pháp để nó hoạt động:

```
function User(name) {
  this.name = name;
}

let user = new User("John");
```

Dòng `let user = new User("John")` nghe đơn giản, nhưng bên trong có hai chuyện đang xảy ra. Ta mổ xẻ từng bước cho rõ:

1. Khi một hàm được gọi với `new`, nó thực hiện bước khởi tạo. Nó chạy mã trong `constructor`, đặt `this.name = "John"` và trả về `this` như một đối tượng mới.
2. Nhưng trước khi điều đó xảy ra, JavaScript lấy `User.prototype` và đặt nó làm `[[Prototype]]` của `this`.

Giải nghĩa nhanh: `constructor` giống "người khai sinh" đối tượng. `[[Prototype]]` là sợi dây kết nối ngầm, giúp đối tượng mượn phương thức từ bản mẫu — như con hưởng quyền lợi từ gia đình mình.

Vậy `new` thực hiện hai thứ:
- Gọi constructor, khởi tạo đối tượng.
- Thiết lập nguyên mẫu cho đối tượng.

Đó là ý tưởng!

Hãy hình dung cấu trúc:

![](/article/function-prototype/user-new-user.svg)

Có hai quy tắc cần nhớ:
1. Khi `new User()` được gọi, JavaScript đặt `User.prototype` làm `[[Prototype]]` của đối tượng mới được tạo.
2. `User.prototype` lưu trữ một tham chiếu đến hàm `User` chính nó. Đó là một thuộc tính đặc biệt gọi là `constructor`.

Vì vậy, nhờ sợi dây `[[Prototype]]`, đối tượng mới tự động mượn được các phương thức của constructor function để dùng.

## [Thuộc tính User.prototype.constructor](#user-prototype-constructor)

Mục này soi kỹ một thuộc tính đặc biệt: `constructor` nằm trong prototype. Biết nó giúp bạn không bất ngờ khi nó "biến mất".

Thuộc tính đó được tạo tự động bởi hàm constructor.

Nó trông như thế này:

```
function User(name) {
  this.name = name;
}
// prototype có "constructor" property bởi default
alert(User.prototype.constructor == User); // true
```

Nói dễ hiểu: nhờ `constructor`, đối tượng còn biết "mình sinh ra từ hàm nào". Giống như thẻ học sinh ghi tên trường — muốn tra lại thì vẫn tra được.

Thuộc tính `constructor` không thực sự hữu ích, nhưng khá ổn để có nó.

…Nhưng nếu chúng ta thay thế toàn bộ `User.prototype` theo cách thủ công, thì `constructor` property sẽ biến mất. Giống như bạn dọn cả căn nhà thay đồ mới thì mất luôn cái thẻ cũ.

Ví dụ, toàn bộ sơ đồ trên sẽ bị phá hủy trong ví dụ sau:

```
function User(name) {
  this.name = name;
}
User.prototype = {}; // (*)

let user = new User("John");
alert(user.constructor); // undefined (không có trong {}, sau khi thay thế prototype)
```

Vô tình làm mất thì cũng có thể "làm lại thẻ" bằng `Object.defineProperty`:

```
function User(name) {
  this.name = name;
}
User.prototype = {};

// khôi phục
Object.defineProperty(User.prototype, "constructor", {
  value: User,
  writable: false,
  configurable: true,
  enumerable: true
});
```

Nhưng lời khuyên thực dụng là: đừng thay thế toàn bộ prototype. Chỉ nên thêm phương thức vào nó, như thêm đồ mới vào nhà chứ không dọn bỏ cả nhà.

Và JavaScript cung cấp cách đó.

> **Tóm gọn 1 câu:** `constructor` là thuộc tính tự sinh trong prototype cho biết đối tượng sinh ra từ hàm nào, và nó mất đi nếu bạn thay cả prototype.

## [Thêm phương thức vào prototype](#adding-methods-to-prototype)

Mục này chỉ ra cách an toàn nhất để chia sẻ phương thức cho mọi đối tượng: gắn vào `prototype` thay vì vào từng đối tượng.

Cách an toàn nhất để thêm các phương thức vào prototype là thêm chúng vào `prototype` property.

Ví dụ, hãy thêm `sayHi` vào `User`:

```
function User(name) {
  this.name = name;
}

// thêm phương thức vào prototype
User.prototype.sayHi = function() {
  alert(`Hello, ${this.name}!`);
};

let user = new User("John");
user.sayHi(); // Hello, John!
```

Bây giờ `user.sayHi()` tìm thấy phương thức từ prototype. Cơ chế giống như học sinh tự vào thư viện trường để mượn sách, dù sách không nằm trong cặp.

![](/article/function-prototype/user-sayhi.svg)

Phương thức được gọi với `this=user`, vì vậy nó chạy mã với đối tượng hiện tại.

Đây là lỗi rất phổ biến ở người mới: họ gắn `sayHi` vào `User` thay vì `User.prototype`. Kết quả là `User.sayHi()` hoạt động, còn `user.sayHi()` thì không — vì đối tượng chỉ mượn được từ prototype, không mượn được từ chính hàm.

Đừng quên: để thêm một phương thức vào tất cả các đối tượng được tạo bởi một constructor, chúng ta phải thêm nó vào prototype.

```
function User(name) {
  this.name = name;
  // ...đặt phương thức vào this, không phải User.prototype
  this.sayHi = function() {
    alert(`Hello, ${this.name}!`);
  };
}


let user = new User("John");
user.sayHi(); // Hello, John!
```

Cách gắn vào `this` cũng chạy được, nhưng có cái giá: mỗi đối tượng mang theo bản sao riêng của `sayHi`, giống như mỗi học sinh tự in một cuốn sách thay vì mượn chung thư viện — tốn bộ nhớ hơn.

> **Tóm gọn 1 câu:** Muốn mọi đối tượng tạo từ constructor cùng dùng một phương thức, hãy gắn nó vào `User.prototype`, đừng gắn vào `this`.

## [Nguyên mẫu mặc định](#default-prototype)

Mục này cho bạn biết prototype có sẵn trông như thế nào và khi nào `new` sẽ ném lỗi.

Một hàm constructor, được định nghĩa bằng cú pháp hàm hoặc lớp, có thuộc tính `prototype` theo mặc định.

Nhưng nếu một hàm không có `prototype` property, thì `new` sẽ ném lỗi — giống như máy đúc không có bản mẫu thì không đúc được sản phẩm.

```
function User() {};

alert(User.prototype); // undefined, prototype property mặc định là undefined

new User(); // Error
```

…Nhưng trong thực tế, hầu hết các hàm đều có `prototype`.

Giá trị `prototype` mặc định là một đối tượng trống với `constructor` property trỏ ngược lại hàm constructor. Nói nôm na: cái hộp rỗng được tặng kèm sẵn một nhãn ghi rõ "người đóng hộp là ai".

JavaScript thêm `constructor` property vào prototype với các thuộc tính sau:
- `value`: cùng giá trị với hàm (tự tham chiếu)
- `writable`: `false`
- `configurable`: `false`
- `enumerable`: `false`

Điều này đảm bảo rằng khi chúng ta lặp qua một đối tượng bằng `for..in`, các property không cần thiết không xuất hiện.

```
function User() {}

alert(User.prototype); // [object Object], không có property nào để liệt kê
alert(User.prototype.constructor.name); // User
```

Chúng ta cũng có thể thêm các phương thức vào prototype mặc định. Ví dụ, dưới đây `User.prototype` được mở rộng với `sayHi` — tức là bỏ thêm đồ vào cái hộp có sẵn thay vì đổi hộp mới:

```
function User(name) {
  this.name = name;
}

// tất cả các hàm đều có cùng một prototype mặc định, thêm vào nó
User.prototype.sayHi = function() {
  alert(`Hello, ${this.name}!`);
};

let user = new User("John");
user.sayHi(); // Hello, John!
```

Điều gì xảy ra nếu chúng ta đặt một thuộc tính `prototype`? Tức là đổi hẳn cái hộp mới:

```
function User() {};

User.prototype = {
  sayHi() { alert(`Hello, ${this.name}!`); }
};

let user = new User("John");
user.sayHi(); // Hello, John!
```

Đó là cú pháp thay thế, tương đương với ví dụ trước đó.

Nhưng có một khác biệt quan trọng: đổi hộp mới thì nhãn cũ mất — thuộc tính `constructor` bị bỏ quên.

```
function User() {};

User.prototype = {
  sayHi() { alert(`Hello, ${this.name}!`); }
};

alert(new User().constructor); // Object (đó là giá trị mặc định cho objects trong {} theo prototype)
```

Nếu chúng ta đang thêm các phương thức vào prototype mặc định thì không sao, vì `constructor` vẫn nằm nguyên đó. Nhưng nếu thay toàn bộ prototype, hãy nhớ khôi phục `constructor`, kẻo nó mất.

Nói một cách chính xác, nó sẽ vẫn tồn tại trong prototype của prototype:

```
function User() {};

User.prototype = {
  sayHi() { alert(`Hello, ${this.name}!`); }
};

alert(Object.getPrototypeOf(new User()) === User.prototype); // true
alert(User.prototype.constructor === Object.prototype); // true (constructor property bị mất)
```

Nhưng giá trị của nó là `Object`, không phải `User` — như nhãn ghi nhầm tên người đóng hộp. Vì vậy, tốt hơn là giữ nó, bằng cách sử dụng cú pháp object shorthand hoặc `Object.defineProperty`.

Cú pháp object shorthand, `{sayHi() {…}}`, tạo property `constructor` với các flag thích hợp, như được mô tả trong chương [Thuộc tính đối tượng](/object-methods), vì vậy chúng ta không cần phải làm gì thêm:

```
function User() {};

// cú pháp shorthand hoạt động tốt
User.prototype = {
  sayHi() { alert(`Hello, ${this.name}!`); }
};

alert(Object.getPrototypeOf(new User()) === User.prototype); // true
alert(new User().constructor === User); // true
```

> **Tóm gọn 1 câu:** Thêm phương thức vào prototype mặc định là an toàn; thay cả prototype thì `constructor` mất, nên dùng shorthand hoặc `Object.defineProperty` để giữ lại.

## [Object.prototype mặc định](#default-object-prototype)

Mục này giải đáp: nếu hàm constructor chẳng có `prototype` thì `new` lấy gì làm nguyên mẫu?

Hãy xem xét điều gì xảy ra nếu một hàm constructor không có `prototype` property:

```
function User() {};

// prototype mặc định là undefined
alert(User.prototype); // undefined, như được quy định trong spec

let user = new User("John");
alert(user.__proto__); // ?
```

Theo đặc tả, nếu một hàm constructor không có `prototype`, thì một đối tượng mặc định được sử dụng làm prototype cho đối tượng được tạo bằng `new`. Giống như không khai báo người thân thì tự động ghi vào "hộ gia đình mặc định" của hệ thống.

Đối tượng mặc định đó chỉ có một `constructor` property trỏ ngược lại hàm `Function`, vì vậy tất cả các đối tượng đều kế thừa từ nó.

```
function User() {};

let user = new User("John");
alert(user.__proto__ == Function.prototype); // true, như được quy định trong spec
alert(user.constructor === Function.prototype.constructor); // true
```

Đó là một cơ chế đặc biệt để đảm bảo rằng mọi người dùng đều có quyền truy cập vào các phương thức đối tượng mặc định.

Tương tự như vậy, nếu prototype là một giá trị nguyên thủy, nó bị bỏ qua — JavaScript coi như bạn chưa đặt gì cả, dùng giá trị mặc định luôn:

```
function User() {};
User.prototype = 1; // prototype là giá trị nguyên thủy

let user = new User("John");
alert(user.__proto__ == Function.prototype); // true (giá trị mặc định)
```

> **Tóm gọn 1 câu:** Không có `prototype` hoặc `prototype` là giá trị nguyên thủy thì JavaScript dùng nguyên mẫu mặc định, không bao giờ để đối tượng "mồ côi" phương thức.

## [Getter/Setter trong prototype](#gettersetters-in-prototype)

Mục này bổ sung một chi tiết hay: prototype chứa được không chỉ phương thức mà cả getter/setter.

Prototype có thể chứa không chỉ các phương thức, mà còn cả các thuộc tính getter/setter. Getter/setter giống như quầy thu ngân: khách không thấy kho, chỉ thấy giá niêm yết và được trả lời ngay.

Mã sử dụng chúng sẽ hoạt động tốt:

```
// User.prototype có getter/setter
let user = {
  name: "John",
  surname: "Smith",

  get fullName() {
    return `${this.name} ${this.surname}`;
  }
};

alert(user.fullName); // John Smith
```

Đôi khi các thuộc tính getter/setter như vậy rất hữu ích để tính sẵn thuộc tính cho đối tượng. Ví dụ, cung cấp thuộc tính `fullName` cho `user` — người dùng chỉ đọc `user.fullName`, phần ghép tên họ đã có getter lo:

```
function User(name) {
  this.name = name;
}

// định nghĩa getter
User.prototype.fullName = {

  get() {
    return `${this.name} ${this.surname}`;
  }
};

let user = new User("John");
alert(user.fullName); // John Smith
```

> **Tóm gọn 1 câu:** Prototype ngoài phương thức còn chứa được getter/setter, giúp định nghĩa thuộc tính tính toán dùng chung cho mọi đối tượng.

## [Summary](#summary)

Tóm lại toàn bộ ý chính của chương này:

- Tất cả các hàm constructor built-in, như `Object`, `Array`, `RegExp`, `String`, v.v., có `prototype` property.
- `prototype` property chỉ được sử dụng khi `new Func()` được gọi. Đối tượng được tạo với `new Func()` có `[[Prototype]]` là `Func.prototype`.
- Nếu `Func.prototype` là một giá trị nguyên thủy, thì giá trị mặc định là một đối tượng với `constructor` property trỏ ngược lại `Func` sẽ được sử dụng làm prototype.
- Các phương thức prototype được chia sẻ bởi tất cả các đối tượng được tạo bởi constructor.
- Khi chúng ta thêm một phương thức vào prototype, nó trở nên sẵn có cho tất cả các đối tượng hiện có — kể cả những đối tượng đã sinh ra từ trước, vì chúng cùng mượn từ một bản mẫu chung.

> **Tóm gọn 1 câu:** `new Func()` nối đối tượng mới với `Func.prototype` để mọi phương thức được dùng chung, và sửa prototype là mọi đối tượng cập nhật theo.
