# Kế thừa nguyên mẫu (Prototypal inheritance)

> Source: [https://javascript.info/prototype-inheritance](https://javascript.info/prototype-inheritance)

<!-- fetched: 2026-09-14 -->

Trong lập trình, chuyện ta hay muốn làm là: lấy sẵn một thứ, rồi thêm thắt cho nó.

Ví dụ: bạn có đối tượng `user` sẵn các thuộc tính và phương thức. Giờ bạn muốn tạo `admin` và `guest` — giống `user` nhưng chỉnh chút ít. Tái sử dụng những gì `user` có sẵn, đừng viết lại phương thức, chỉ cần dựng đối tượng mới trên nền nó.

*Kế thừa nguyên mẫu* là tính năng ngôn ngữ làm đúng việc đó. Hãy tưởng tượng như con học theo cha mẹ: con không viết lại sách giáo khoa, chỉ "mượn" kiến thức của cha mẹ thêm vào của mình.

## [[[Prototype]]](#prototype)

Mục này giải thích nguyên mẫu là gì và JavaScript "mượn" thuộc tính ở đâu. Đây là nền móng cho cả chương, nên đọc kỹ.

Trong JavaScript, mỗi đối tượng có một thuộc tính ẩn đặc biệt tên `[[Prototype]]` (tên theo đặc tả). Giá trị của nó là `null` hoặc tham chiếu tới một đối tượng khác. Đối tượng được trỏ tới đó gọi là "nguyên mẫu". Hiểu đơn giản: nguyên mẫu giống như "sổ liên lạc khẩn cấp" của đối tượng — khi nó thiếu thứ gì, nó sẽ gọi lên trên hỏi mượn:

![](/article/prototype-inheritance/object-prototype-empty.svg)

Khi ta đọc một thuộc tính từ `object` mà nó không có, JavaScript tự động lấy từ nguyên mẫu. Người ta gọi cách làm này là "kế thừa nguyên mẫu". Rất nhiều ví dụ kiểu này sắp tới sẽ xuất hiện, cùng những tính năng hay hơn nữa được xây trên nền nó.

Thuộc tính `[[Prototype]]` là nội bộ và ẩn. Nhưng có nhiều cách để đặt nó.

Cách quen thuộc nhất là dùng tên đặc biệt `__proto__`, như thế này:

```
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};

rabbit.__proto__ = animal; // sets rabbit.[[Prototype]] = animal
```

Giờ nếu ta đọc một thuộc tính từ `rabbit` mà nó không có, JavaScript sẽ tự động sang `animal` tìm.

Ví dụ:

```
let animal = {
  eats: true
};
let rabbit = {
  jumps: true
};

rabbit.__proto__ = animal; // (*)

// we can find both properties in rabbit now:
alert( rabbit.eats ); // true (**)
alert( rabbit.jumps ); // true
```

Ở đây dòng `(*)` đặt `animal` làm nguyên mẫu của `rabbit`.

Sau đó khi `alert` đọc `rabbit.eats` tại dòng `(**)`, thuộc tính này không có trong `rabbit`. JavaScript bèn đi theo tham chiếu `[[Prototype]]` và tìm thấy nó trong `animal` (tìm từ dưới lên):

![](/article/prototype-inheritance/proto-animal-rabbit.svg)

Ở đây ta nói "`animal` là nguyên mẫu của `rabbit`", hoặc "`rabbit` kế thừa nguyên mẫu từ `animal`".

Vì thế, nếu `animal` có nhiều thuộc tính và phương thức hữu ích, thì `rabbit` dùng được ngay tất cả. Những thuộc tính kiểu này gọi là "kế thừa".

Nếu `animal` có một phương thức, `rabbit` vẫn gọi được như của mình:

```
let animal = {
  eats: true,
  walk() {
    alert("Animal walk");
  }
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

// walk is taken from the prototype
rabbit.walk(); // Animal walk
```

Phương thức được tự động lấy từ nguyên mẫu, như hình dưới:

![](/article/prototype-inheritance/proto-animal-rabbit-walk.svg)

Chuỗi nguyên mẫu còn có thể dài hơn nữa. Tưởng tượng như cầu thang nối nhiều tầng: thiếu gì thì leo lên tầng trên tìm:

```
let animal = {
  eats: true,
  walk() {
    alert("Animal walk");
  }
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

let longEar = {
  earLength: 10,
  __proto__: rabbit
};

// walk is taken from the prototype chain
longEar.walk(); // Animal walk
alert(longEar.jumps); // true (from rabbit)
```

![](/article/prototype-inheritance/proto-animal-rabbit-chain.svg)

Giờ nếu ta đọc gì đó từ `longEar` mà nó thiếu, JavaScript tìm trong `rabbit` trước, rồi mới tới `animal`.

Còn đây là hai giới hạn duy nhất:

1. Tham chiếu không được vòng tròn. Gán `__proto__` tạo vòng lặp là JavaScript ném lỗi ngay.
2. `__proto__` chỉ nhận đối tượng hoặc `null`. Kiểu khác bị bỏ qua.

Việc này cũng dễ hiểu thôi, nhưng vẫn nhắc lại: mỗi đối tượng chỉ có một `[[Prototype]]`. Không đối tượng nào có thể kế thừa từ hai đối tượng khác cùng lúc — giống mỗi đứa trẻ chỉ có một cặp sinh ra để "mượn" gốc, không thể nhận hai người làm cha mẹ cùng lúc.

`__proto__` là getter/setter lịch sử cho `[[Prototype]]`

Một sai lầm phổ biến của người mới: nhầm lẫn giữa hai thứ này.

Lưu ý nhé: `__proto__` *không phải* thuộc tính `[[Prototype]]` nội bộ. Nó chỉ là getter/setter cho `[[Prototype]]` — như ổ khóa và cánh cửa: `__proto__` là ổ khóa để mở, `[[Prototype]]` mới là căn phòng thật sự. Sau này ta sẽ gặp tình huống phân biệt này quan trọng đấy. Cứ ghi nhớ từ bây giờ.

`__proto__` hơi lỗi thời. Nó tồn tại vì lý do lịch sử. JavaScript hiện đại khuyên dùng `Object.getPrototypeOf/Object.setPrototypeOf` để get/set nguyên mẫu. Ta cũng sẽ nhắc tới các hàm này sau.

Theo đặc tả, chỉ trình duyệt mới bắt buộc phải hỗ trợ `__proto__`. Nhưng thực tế mọi môi trường, kể cả server-side, đều hỗ trợ. Nên cứ yên tâm dùng.

Vì ký hiệu `__proto__` trực quan hơn, ta dùng nó trong các ví dụ.

> **Tóm gọn 1 câu:** mỗi đối tượng có một thuộc tính ẩn `[[Prototype]]` trỏ tới "nguyên mẫu"; thiếu thuộc tính gì thì JavaScript tự động leo lên nguyên mẫu tìm.

## [Ghi không sử dụng nguyên mẫu](#writing-doesn't-use-prototype)

Mục này trả lời câu hỏi: ghi và xóa thuộc tính thì có ảnh hưởng tới nguyên mẫu không? Câu trả lời là không, và đây là điều bạn cần biết để tránh ngỡ ngàng sau này.

Nguyên mẫu chỉ dùng cho việc **đọc** thuộc tính.

Còn ghi và xóa thì tác động thẳng vào đối tượng, không động tới nguyên mẫu.

Trong ví dụ dưới đây, ta gán phương thức `walk` riêng của nó vào `rabbit`:

```
let animal = {
  eats: true,
  walk() {
    /* this method won't be used by rabbit */
  }
};

let rabbit = {
  __proto__: animal
};

rabbit.walk = function() {
  alert("Rabbit! Bounce-bounce!");
};

rabbit.walk(); // Rabbit! Bounce-bounce!
```

Từ giờ trở đi, mỗi lần gọi `rabbit.walk()` sẽ tìm thấy phương thức ngay trong `rabbit` và chạy nó, không cần tới nguyên mẫu:

![](/article/prototype-inheritance/proto-animal-rabbit-walk-2.svg)

Thuộc tính accessor là trường hợp ngoại lệ. Vì việc gán được xử lý bởi hàm setter, nên ghi vào thuộc tính như vậy thực chất là gọi một hàm.

Nhờ vậy mà `admin.fullName` hoạt động đúng trong mã dưới đây:

```
let user = {
  name: "John",
  surname: "Smith",

  set fullName(value) {
    [this.name, this.surname] = value.split(" ");
  },

  get fullName() {
    return `${this.name} ${this.surname}`;
  }
};

let admin = {
  __proto__: user,
  isAdmin: true
};

alert(admin.fullName); // John Smith (*)

// setter triggers!
admin.fullName = "Alice Cooper"; // (**)

alert(admin.fullName); // Alice Cooper, state of admin modified
alert(user.fullName); // John Smith, state of user protected
```

Ở dòng `(*)`, `admin.fullName` có getter trong nguyên mẫu `user`, nên getter được gọi. Ở dòng `(**)`, thuộc tính có setter trong nguyên mẫu, nên setter được gọi.

> **Tóm gọn 1 câu:** ghi/xóa thuộc tính luôn tác động thẳng vào đối tượng, chỉ riêng đọc mới leo lên nguyên mẫu tìm (trừ thuộc tính có setter).

## [Giá trị của "this"](#the-value-of-this)

Mục này làm rõ một điểm dễ nhầm nhất của kế thừa nguyên mẫu: khi phương thức mượn từ nguyên mẫu chạy, `this` là ai?

Một câu hỏi hay nảy sinh từ ví dụ trên: `this` bên trong `set fullName(value)` là gì? `this.name` và `this.surname` được ghi vào `user` hay `admin`?

Câu trả lời gọn lè: `this` chẳng bị nguyên mẫu chi phối tí nào.

**Bất kể tìm thấy phương thức ở đâu — trong đối tượng hay nguyên mẫu — trong một lời gọi phương thức, `this` luôn là đối tượng đứng trước dấu chấm.**

Vậy khi gọi setter `admin.fullName=`, `this` là `admin`, không phải `user`.

Điều này rất quan trọng. Ta có thể có một đối tượng lớn chứa nhiều phương thức, và nhiều đối tượng nhỏ kế thừa nó. Khi các đối tượng nhỏ chạy phương thức kế thừa, chúng chỉ sửa dữ liệu của riêng mình, không đụng vào dữ liệu của đối tượng lớn. Giống như nhiều người cùng dùng chung một cuốn nấu ăn: ai nấu món của người đó, nguyên liệu để ở nồi của người đó.

Ví dụ, ở đây `animal` đóng vai "kho phương thức", còn `rabbit` mượn dùng.

Lời gọi `rabbit.sleep()` đặt `this.isSleeping` lên chính đối tượng `rabbit`:

```
// animal has methods
let animal = {
  walk() {
    if (!this.isSleeping) {
      alert(`I walk`);
    }
  },
  sleep() {
    this.isSleeping = true;
  }
};

let rabbit = {
  name: "White Rabbit",
  __proto__: animal
};

// modifies rabbit.isSleeping
rabbit.sleep();

alert(rabbit.isSleeping); // true
alert(animal.isSleeping); // undefined (no such property in the prototype)
```

Bức tranh kết quả trông như sau:

![](/article/prototype-inheritance/proto-animal-rabbit-walk-3.svg)

Nếu có thêm các đối tượng khác như `bird`, `snake`... cùng kế thừa từ `animal`, chúng cũng dùng được các phương thức của `animal`. Nhưng `this` trong mỗi lời gọi là đối tượng đứng trước dấu chấm tại thời điểm gọi, không phải `animal`. Nên dữ liệu ghi vào `this` sẽ nằm ngay trong các đối tượng đó.

Kết quả: phương thức thì dùng chung, còn dữ liệu thì mỗi đối tượng giữ của riêng mình.

> **Tóm gọn 1 câu:** dù phương thức được mượn từ đâu, `this` vẫn là đối tượng trước dấu chấm — nên phương thức dùng chung được mà dữ liệu vẫn tách riêng.

## [Vòng lặp for…in](#for-in-loop)

Mục này cho biết `for..in` duyệt tới đâu — và có một điều bất ngờ nhỏ chờ bạn ở cuối.

Vòng lặp `for..in` duyệt qua cả các thuộc tính kế thừa.

Ví dụ:

```
let animal = {
  eats: true
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

// Object.keys only returns own keys
alert(Object.keys(rabbit)); // jumps

// for..in loops over both own and inherited keys
for(let prop in rabbit) alert(prop); // jumps, then eats
```

Nếu đó không phải điều bạn muốn, và bạn muốn bỏ qua thuộc tính kế thừa, hãy dùng phương thức tích hợp sẵn [obj.hasOwnProperty(key)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty): nó trả về `true` nếu `obj` có thuộc tính *riêng* (không kế thừa) tên là `key`.

Vậy ta có thể lọc bỏ thuộc tính kế thừa (hoặc làm gì đó khác với chúng):

```
let animal = {
  eats: true
};

let rabbit = {
  jumps: true,
  __proto__: animal
};

for(let prop in rabbit) {
  let isOwn = rabbit.hasOwnProperty(prop);

  if (isOwn) {
    alert(`Our: ${prop}`); // Our: jumps
  } else {
    alert(`Inherited: ${prop}`); // Inherited: eats
  }
}
```

Ở đây ta có chuỗi kế thừa: `rabbit` kế thừa từ `animal`, `animal` kế thừa từ `Object.prototype` (vì `animal` là object literal `{...}`, nên đó là mặc định), rồi kết thúc bằng `null` ở trên:

![](/article/prototype-inheritance/rabbit-animal-object.svg)

Lưu ý một điều vui nhé: phương thức `rabbit.hasOwnProperty` từ đâu ra? Ta có định nghĩa nó đâu. Nhìn chuỗi trên thì thấy nó do `Object.prototype.hasOwnProperty` cung cấp. Nói cách khác, nó cũng là kế thừa.

…Nhưng tại sao `hasOwnProperty` lại không xuất hiện trong vòng lặp `for..in`, trong khi `eats` và `jumps` thì có, dù `for..in` duyệt cả thuộc tính kế thừa?

Câu trả lời gọn: nó không thể bị liệt kê. Giống mọi thuộc tính khác của `Object.prototype`, nó mang cờ `enumerable:false`. Mà `for..in` chỉ liệt kê thuộc tính "được liệt kê". Nên nó và toàn bộ thuộc tính `Object.prototype` đều lọt sàng.

Hầu hết các phương thức lấy key/value khác bỏ qua các thuộc tính kế thừa

Các phương thức khác như `Object.keys`, `Object.values`... đều bỏ qua thuộc tính kế thừa.

Chúng chỉ làm việc trên chính đối tượng đó. Thuộc tính ở nguyên mẫu *không* được tính.

> **Tóm gọn 1 câu:** `for..in` duyệt cả thuộc tính riêng lẫn kế thừa (trừ các thuộc tính bị ẩn), còn `Object.keys/values` chỉ tính thuộc tính riêng.

## [Tóm tắt](#summary)

- Trong JavaScript, mọi đối tượng đều có thuộc tính ẩn `[[Prototype]]`, giá trị là một đối tượng khác hoặc `null`.
- Ta dùng `obj.__proto__` để truy cập nó (getter/setter lịch sử, còn cách khác sẽ nói tới sớm).
- Đối tượng được `[[Prototype]]` trỏ tới gọi là "nguyên mẫu".
- Đọc thuộc tính hay gọi phương thức mà không có, JavaScript sẽ leo lên nguyên mẫu tìm.
- Ghi/xóa thì tác động thẳng vào đối tượng, không qua nguyên mẫu (nếu là thuộc tính dữ liệu, không phải setter).
- Gọi `obj.method()` mà `method` lấy từ nguyên mẫu, thì `this` vẫn là `obj`. Nên phương thức kế thừa vẫn làm việc với chính đối tượng hiện tại.
- `for..in` duyệt cả thuộc tính riêng lẫn kế thừa. Các phương thức lấy key/value khác chỉ nhìn thuộc tính riêng.

> **Tóm gọn 1 câu:** kế thừa nguyên mẫu = đọc gì thiếu thì leo chuỗi nguyên mẫu lên tìm, còn ghi thì luôn ghi vào chính đối tượng đó.

---

---

## Bài tập

## [Bài tập](#tasks)

### [Làm việc với nguyên mẫu](#working-with-prototype)

quan trọng: 5

Bài này cho bạn một cặp đối tượng, rồi lần lượt sửa chúng.

Hỏi: các giá trị nào sẽ được hiển thị trong quá trình?

```
let animal = {
  jumps: null
};
let rabbit = {
  __proto__: animal,
  jumps: true
};

alert( rabbit.jumps ); // ? (1)

delete rabbit.jumps;

alert( rabbit.jumps ); // ? (2)

delete animal.jumps;

alert( rabbit.jumps ); // ? (3)
```

Phải có 3 câu trả lời.

lời giải

1. `true`, lấy từ `rabbit`.
2. `null`, lấy từ `animal`.
3. `undefined`, không còn thuộc tính đó nữa.

> **Tóm gọn 1 câu:** đọc thuộc tính thiếu thì leo lên nguyên mẫu tìm; xóa tới đâu, tìm tới đó, hết đường thì ra `undefined`.

### [Thuật toán tìm kiếm](#searching-algorithm)

quan trọng: 5

Bài tập này gồm hai phần.

Cho trước các đối tượng sau:

```
let head = {
  glasses: 1
};

let table = {
  pen: 3
};

let bed = {
  sheet: 1,
  pillow: 2
};

let pockets = {
  money: 2000
};
```

1. Dùng `__proto__` để gán nguyên mẫu sao cho mọi lần tra cứu đi theo đường: `pockets` → `bed` → `table` → `head`. Ví dụ, `pockets.pen` ra `3` (tìm thấy trong `table`), và `bed.glasses` ra `1` (tìm thấy trong `head`).
2. Trả lời: lấy `glasses` bằng `pockets.glasses` hay `head.glasses` nhanh hơn? Cần thì benchmark thử.

lời giải

1. Thêm `__proto__` vào như sau:

   ```
   let head = {
     glasses: 1
   };

   let table = {
     pen: 3,
     __proto__: head
   };

   let bed = {
     sheet: 1,
     pillow: 2,
     __proto__: table
   };

   let pockets = {
     money: 2000,
     __proto__: bed
   };

   alert( pockets.pen ); // 3
   alert( bed.glasses ); // 1
   alert( table.money ); // undefined
   ```
2. Với các engine hiện đại, về tốc độ thì lấy thuộc tính từ đối tượng hay từ nguyên mẫu chẳng khác gì nhau. Engine nhớ chỗ đã tìm thấy thuộc tính và dùng lại cho lần sau.

   Ví dụ với `pockets.glasses`, engine nhớ đã tìm thấy `glasses` ở đâu (trong `head`), lần sau hỏi lại là tìm ngay. Engine cũng đủ tinh tế để cập nhật bộ nhớ đệm nội bộ nếu có gì thay đổi, nên tối ưu này an toàn.

> **Tóm gọn 1 câu:** nối chuỗi nguyên mẫu theo ý muốn bằng `__proto__`, còn tốc độ tra cứu thì engine đã tự tối ưu nên gần như như nhau.

### [Ghi vào đâu?](#where-does-it-write)

quan trọng: 5

Ta có `rabbit` kế thừa từ `animal`.

Nếu gọi `rabbit.eat()`, đối tượng nào nhận thuộc tính `full`: `animal` hay `rabbit`?

```
let animal = {
  eat() {
    this.full = true;
  }
};

let rabbit = {
  __proto__: animal
};

rabbit.eat();
```

lời giải

**Câu trả lời: `rabbit`.**

Vì `this` là đối tượng đứng trước dấu chấm, nên `rabbit.eat()` sửa `rabbit`.

Tra cứu thuộc tính và thực thi là hai chuyện khác nhau.

Phương thức `rabbit.eat` được tìm thấy trong nguyên mẫu trước, rồi mới được thực thi với `this=rabbit`.

> **Tóm gọn 1 câu:** tìm phương thức ở nguyên mẫu, nhưng `this` vẫn là đối tượng trước dấu chấm — nên dữ liệu ghi vào `rabbit`.

### [Tại sao cả hai hamster đều no?](#why-are-both-hamsters-full)

quan trọng: 5

Ta có hai chú hamster: `speedy` và `lazy`, cùng kế thừa từ đối tượng `hamster` chung.

Cho con này ăn thì con kia cũng... no. Tại sao? Và sửa thế nào?

```
let hamster = {
  stomach: [],

  eat(food) {
    this.stomach.push(food);
  }
};

let speedy = {
  __proto__: hamster
};

let lazy = {
  __proto__: hamster
};

// This one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// This one also has it, why? fix please.
alert( lazy.stomach ); // apple
```

lời giải

Cùng soi kỹ chuyện gì xảy ra trong lời gọi `speedy.eat("apple")`.

1. Phương thức `speedy.eat` được tìm thấy trong nguyên mẫu (=hamster), rồi chạy với `this=speedy` (đối tượng trước dấu chấm).
2. Tiếp theo, `this.stomach.push()` cần tìm thuộc tính `stomach` rồi gọi `push` trên nó. Nó tìm `stomach` trong `this` (=speedy) nhưng không thấy.
3. Nó bèn đi theo chuỗi nguyên mẫu và tìm thấy `stomach` trong `hamster`.
4. Rồi gọi `push` trên đó, tức là bỏ thức ăn vào *dạ dày của nguyên mẫu*.

Tức là cả họ hamster đang dùng chung một cái dạ dày!

Cả `lazy.stomach.push(...)` lẫn `speedy.stomach.push()` đều tìm thấy `stomach` ở nguyên mẫu (vì trong đối tượng chính nó không có), rồi đẩy dữ liệu mới vào đó.

Lưu ý: chuyện này không xảy ra với phép gán đơn giản `this.stomach=`:

```
let hamster = {
  stomach: [],

  eat(food) {
    // assign to this.stomach instead of this.stomach.push
    this.stomach = [food];
  }
};

let speedy = {
   __proto__: hamster
};

let lazy = {
  __proto__: hamster
};

// Speedy one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// Lazy one's stomach is empty
alert( lazy.stomach ); // <nothing>
```

Giờ mọi thứ chạy đúng, vì `this.stomach=` không đi tìm `stomach`. Giá trị được ghi thẳng vào chính đối tượng `this`.

Ngoài ra, ta còn có thể né hẳn vấn đề bằng cách cho mỗi hamster một dạ dày riêng:

```
let hamster = {
  stomach: [],

  eat(food) {
    this.stomach.push(food);
  }
};

let speedy = {
  __proto__: hamster,
  stomach: []
};

let lazy = {
  __proto__: hamster,
  stomach: []
};

// Speedy one found the food
speedy.eat("apple");
alert( speedy.stomach ); // apple

// Lazy one's stomach is empty
alert( lazy.stomach ); // <nothing>
```

Còn đây là giải pháp chung: mọi thuộc tính mô tả trạng thái riêng của một đối tượng cụ thể, như `stomach` ở trên, nên được ghi vào chính đối tượng đó. Làm vậy là hết lo các rắc rối kiểu này.

> **Tóm gọn 1 câu:** dạ dày dùng chung do `stomach` nằm ở nguyên mẫu; hãy để mỗi đối tượng giữ trạng thái riêng của nó.
