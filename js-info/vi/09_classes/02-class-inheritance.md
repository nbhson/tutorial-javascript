# Kế thừa Class

> Nguồn: [https://javascript.info/class-inheritance](https://javascript.info/class-inheritance)

<!-- fetched: 2026-09-14 -->

Kế thừa class là cách để một class mở rộng từ một class khác.

Hãy nghĩ như trong gia đình: con sinh ra được dùng sẵn nhà cửa, đồ đạc của cha mẹ. Class con cũng vậy — dùng lại mọi thứ của class cha, rồi chỉ thêm phần riêng của mình.

Vì vậy, chúng ta có thể tạo chức năng mới dựa trên chức năng đã có.

## [Từ khóa "extends"]( #tu-khoa-extends)

Mục này cho biết cách khai báo "class A là con của class B" bằng từ khóa `extends`. Giả sử chúng ta có class `Animal`:

```
class Animal {
  constructor(name) {
    this.speed = 0;
    this.name = name;
  }
  run(speed) {
    this.speed = speed;
    alert(`${this.name} runs with speed ${this.speed}.`);
  }
  stop() {
    this.speed = 0;
    alert(`${this.name} stands still.`);
  }
}

let animal = new Animal("My animal");
```

Hãy hình dung đối tượng `animal` và class `Animal` qua sơ đồ:

![](/article/class-inheritance/rabbit-animal-independent-animal.svg)

…Và chúng ta muốn tạo một `class Rabbit` khác.

Thỏ cũng là động vật. Nên `Rabbit` nên dựa trên `Animal`: dùng lại chạy, dừng, rồi chỉ thêm chi tiết riêng của thỏ.

`extends` giống như giấy khai sinh: nó ghi rõ "con sinh ra từ cha". Cú pháp kế thừa từ một class khác là: `class Child extends Parent`.

Hãy tạo `class Rabbit` kế thừa từ `Animal`:

```
class Rabbit extends Animal {
  hide() {
    alert(`${this.name} hides!`);
  }
}

let rabbit = new Rabbit("White Rabbit");

rabbit.run(5); // White Rabbit runs with speed 5.
rabbit.hide(); // White Rabbit hides!
```

Đối tượng của class `Rabbit` dùng được cả phương thức của `Rabbit` (như `rabbit.hide()`) lẫn của `Animal` (như `rabbit.run()`).

Về mặt nội bộ, `extends` dùng lại cơ chế prototype cũ. Nó đặt `Rabbit.prototype.[[Prototype]]` thành `Animal.prototype`. Prototype giống "tủ đồ dự phòng": không thấy đồ trong tủ của mình thì sang mượn tủ của cha. Cụ thể, nếu không thấy phương thức trong `Rabbit.prototype`, JavaScript lôi nó từ `Animal.prototype`.

![](/article/class-inheritance/animal-rabbit-extends.svg)

Ví dụ, để tìm phương thức `rabbit.run`, engine kiểm tra (từ dưới lên trong hình):

1. Đối tượng `rabbit` (không có `run`).
2. Prototype của nó, đó là `Rabbit.prototype` (có `hide`, nhưng không có `run`).
3. Prototype của nó, đó là (do `extends`) `Animal.prototype`, cuối cùng có phương thức `run`.

Như đã nhớ từ chương [Native prototypes](/native-prototypes), chính JavaScript cũng dùng prototypal inheritance cho các đối tượng built-in. Ví dụ `Date.prototype.[[Prototype]]` là `Object.prototype`. Vì thế date dùng được các phương thức object chung.

Bất kỳ expression nào cũng được phép sau `extends`

Sau `extends` không nhất thiết phải là tên class. Bạn có thể đặt bất kỳ expression nào.

Ví dụ, một function call sinh ra parent class:

```
function f(phrase) {
  return class {
    sayHi() { alert(phrase); }
  };
}

class User extends f("Hello") {}

new User().sayHi(); // Hello
```

Ở đây `class User` kế thừa từ kết quả của `f("Hello")`.

Cách này hữu ích cho mẫu lập trình nâng cao. Bạn dùng functions để "đúc" class theo nhiều điều kiện, rồi kế thừa từ class đó.

> **Tóm gọn 1 câu:** `extends` cho class con dùng lại phương thức của class cha qua cơ chế prototype, và sau `extends` thậm chí đặt được bất kỳ expression nào.

## [Ghi đè phương thức](#overriding-a-method)

Mục này trả lời: muốn làm khác ý class cha thì sao? Câu trả lời là ghi đè (override) — tự khai báo lại phương thức trong class con.

Mặc định, các phương thức không khai báo trong `class Rabbit` được lấy "nguyên trạng" từ `class Animal`. Như ở lại nhà cha mẹ: nội thất cũ vẫn y nguyên.

Nhưng nếu ta khai báo phương thức riêng trong `Rabbit`, ví dụ `stop()`, thì bản của con thắng:

```
class Rabbit extends Animal {
  stop() {
    // ...now this will be used for rabbit.stop()
    // thay thế cho stop() từ class Animal
  }
}
```

Thường thì ta không muốn thay hoàn toàn phương thức cha. Ta muốn "xào lại": làm phần của mình, nhưng vẫn gọi phương thức cha trước/sau hoặc giữa chừng. Giống như nấu lại món của mẹ nhưng thêm gia vị riêng.

Classes cung cấp từ khóa `"super"` cho việc đó. Hãy nhớ `super` giống "gọi điện hỏi cha": nhờ cha làm phần gốc, rồi mình làm phần còn lại.

- `super.method(...)` để gọi một phương thức parent.
- `super(...)` để gọi một constructor parent (chỉ bên trong constructor của chúng ta).

Ví dụ, cho thỏ tự ẩn khi dừng:

```
class Animal {

  constructor(name) {
    this.speed = 0;
    this.name = name;
  }

  run(speed) {
    this.speed = speed;
    alert(`${this.name} runs with speed ${this.speed}.`);
  }

  stop() {
    this.speed = 0;
    alert(`${this.name} stands still.`);
  }

}

class Rabbit extends Animal {
  hide() {
    alert(`${this.name} hides!`);
  }

  stop() {
    super.stop(); // call parent stop
    this.hide(); // and then hide
  }
}

let rabbit = new Rabbit("White Rabbit");

rabbit.run(5); // White Rabbit runs with speed 5.
rabbit.stop(); // White Rabbit stands still. White Rabbit hides!
```

Bây giờ `Rabbit` có `stop` riêng. Nó gọi `super.stop()` của cha trước, rồi tự `hide()`.

Arrow functions không có `super`

Phần này lưu ý một cái bẫy nhỏ: arrow function không mang theo `super` của riêng nó.

Như đã nói ở chương [Arrow functions revisited](/arrow-functions), arrow functions không có `super`.

Nếu bạn truy cập `super` trong arrow function, nó lấy từ function bọc bên ngoài. Ví dụ:

```
class Rabbit extends Animal {
  stop() {
    setTimeout(() => super.stop(), 1000); // call parent stop after 1sec
  }
}
```

`super` trong arrow function giống như trong `stop()`, nên code chạy đúng ý. Nếu dùng function "thường" ở đây, sẽ lỗi ngay:

```
// Unexpected super
setTimeout(function() { super.stop() }, 1000);
```

> **Tóm gọn 1 câu:** Ghi đè = khai báo lại phương thức trong class con; muốn giữ thêm bản của cha thì gọi `super.method()`, và nhớ arrow function không có `super` riêng.

## [Ghi đè constructor](#overriding-constructor)

Mục này nói về cái bẫy lớn nhất của kế thừa: tự viết constructor trong class con.

Với constructors, mọi thứ trở nên hơi phức tạp.

Cho đến nay, `Rabbit` chưa có `constructor` riêng. Vậy class con "được tặng" cái gì?

Theo [specification](https://tc39.github.io/ecma262/#sec-runtime-semantics-classdefinitionevaluation), class kế thừa mà không có `constructor` thì được tạo sẵn một constructor "rỗng":

```
class Rabbit extends Animal {
  // generated for extending classes without own constructors
  constructor(...args) {
    super(...args);
  }
}
```

Thấy chưa? Nó chỉ gọi constructor cha và chuyển cả đống đối số qua. Đó là điều xảy ra khi ta không tự viết constructor.

Giờ thử thêm constructor riêng vào `Rabbit`. Nó sẽ khai báo thêm `earLength` ngoài `name`:

```
class Animal {
  constructor(name) {
    this.speed = 0;
    this.name = name;
  }
  // ...
}

class Rabbit extends Animal {

  constructor(name, earLength) {
    this.speed = 0;
    this.name = name;
    this.earLength = earLength;
  }

  // ...
}

// Doesn't work!
let rabbit = new Rabbit("White Rabbit", 10); // Error: this is not defined.
```

Whoops! Lỗi rồi. Không tạo được rabbit nữa. Chuyện gì xảy ra?

Câu trả lời ngắn gọn:

- **Constructor của class kế thừa phải gọi `super(...)`, và (!) phải gọi trước khi dùng `this`.**

…Nhưng tại sao? Quy định nghe có vẻ kỳ. Có lời giải thích, và hiểu xong bạn sẽ thấy hợp lý.

Trong JavaScript, constructor của class con (gọi là "derived constructor") khác các function thường. Nó mang nhãn nội bộ `[[ConstructorKind]:"derived"`.

Nhãn đó đổi cách nó chạy với `new`. Hãy tưởng tượng: function thường khi chạy với `new` tự "trả phòng trống" — tạo object rỗng gán cho `this`. Derived constructor thì không tự trả phòng; nó đợi cha trả phòng trước rồi mới dọn vào.

- Khi một function thường chạy với `new`, nó tạo object rỗng và gán cho `this`.
- Nhưng derived constructor không làm vậy. Nó để constructor cha làm việc đó.

Vì vậy derived constructor phải gọi `super` để chạy constructor cha. Không gọi thì object cho `this` chưa được tạo, và ta ăn lỗi ngay.

Để constructor `Rabbit` chạy, nó cần gọi `super()` trước khi dùng `this`:

```
class Animal {

  constructor(name) {
    this.speed = 0;
    this.name = name;
  }

  // ...
}

class Rabbit extends Animal {

  constructor(name, earLength) {
    super(name);
    this.earLength = earLength;
  }

  // ...
}

// now fine
let rabbit = new Rabbit("White Rabbit", 10);
alert(rabbit.name); // White Rabbit
alert(rabbit.earLength); // 10
```

### [Ghi đè các trường class: ghi chú tinh vi](#overriding-class-fields-a-tricky-note)

Ghi chú nâng cao

Ghi chú này dành cho bạn nào đã quen classes, có thể qua ngôn ngữ lập trình khác.

Nó giúp hiểu sâu ngôn ngữ hơn, và giải thích một hành vi từng là nguồn gốc của bugs (nhưng không thường xuyên).

Nếu thấy khó hiểu, cứ đọc tiếp, sau đó quay lại ghi chú này.

Mục này chỉ ra: ta có thể ghi đè không chỉ methods mà cả class fields. Field giống như "đồ để sẵn trong phòng" — ai sinh sau sẽ dọn đồ của mình vào thay đồ của cha.

Nhưng có một hành vi tinh vi khi truy cập field đã ghi đè trong parent constructor. Nó khác hẳn với đa số ngôn ngữ khác.

Xét ví dụ sau:

```
class Animal {
  name = 'animal';

  constructor() {
    alert(this.name); // (*)
  }
}

class Rabbit extends Animal {
  name = 'rabbit';
}

new Animal(); // animal
new Rabbit(); // animal
```

Ở đây class `Rabbit` kế thừa `Animal` và ghi đè field `name` bằng giá trị riêng.

`Rabbit` không có constructor riêng, nên `Animal` constructor được gọi.

Điều thú vị: cả `new Animal()` lẫn `new Rabbit()`, alert ở dòng `(*)` đều hiển thị `animal`.

**Nói cách khác, parent constructor luôn dùng giá trị field của riêng nó, không phải giá trị đã ghi đè.**

Điều kỳ lạ là gì?

Nếu vẫn chưa rõ, hãy so sánh với methods.

Đây là cùng mã, nhưng thay field `this.name` ta gọi phương thức `this.showName()`:

```
class Animal {
  showName() {  // instead of this.name = 'animal'
    alert('animal');
  }

  constructor() {
    this.showName(); // instead of alert(this.name);
  }
}

class Rabbit extends Animal {
  showName() {
    alert('rabbit');
  }
}

new Animal(); // animal
new Rabbit(); // rabbit
```

Chú ý: bây giờ output khác nhau.

Và đó là điều ta mong đợi tự nhiên. Khi parent constructor chạy trong derived class, nó dùng phương thức đã ghi đè.

…Nhưng với class fields thì không. Parent constructor luôn dùng field của cha.

Tại sao khác vậy?

Lý do nằm ở thứ tự khởi tạo field. Class field được khởi tạo:

- Trước constructor cho base class (không kế thừa gì),
- Ngay sau `super()` cho derived class.

Trong ví dụ, `Rabbit` là derived class. Nó không có `constructor()`. Như đã nói trước đó, điều đó giống như có constructor trống chỉ với `super(...args)`.

Vậy `new Rabbit()` gọi `super()`, chạy parent constructor, và chỉ SAU đó fields của `Rabbit` mới được khởi tạo. Tại thời điểm parent constructor chạy, fields của `Rabbit` chưa tồn tại, nên `Animal` fields được dùng.

Giống như: bạn sang nhà cha ăn tiệc trước, rồi mới dọn đồ về nhà mình. Lúc cha nhìn quanh, đồ của bạn chưa chuyển tới.

Sự khác biệt tinh tế giữa fields và methods là đặc thù của JavaScript.

May là hành vi này chỉ lộ diện khi field đã ghi đè được dùng trong parent constructor. Lúc đó khá khó hiểu, nên ta giải thích ở đây.

Nếu thành vấn đề, hãy dùng methods hoặc getters/setters thay vì fields.

> **Tóm gọn 1 câu:** Fields của class con chỉ được khởi tạo sau `super()`, nên parent constructor luôn thấy field của cha — khác với methods, vốn dùng bản ghi đè.

## [Super: chi tiết nội bộ, [[HomeObject]]](#super-internals-homeobject)

Thông tin nâng cao

Nếu bạn đọc tutorial lần đầu – có thể bỏ qua phần này.

Nó về cơ chế nội bộ đằng sau inheritance và `super`.

Hãy đào sâu vào nội bộ của `super`. Sẽ thấy vài điều thú vị dọc đường.

Đầu tiên phải nói: với mọi thứ đã học, sẽ KHÔNG thể làm cho `super` hoạt động được!

Đúng vậy, hãy tự hỏi: về kỹ thuật nó nên chạy thế nào? Khi một object method chạy, nó nhận object hiện tại dưới dạng `this`. Nếu gọi `super.method()`, engine cần lấy `method` từ prototype của object hiện tại. Nhưng lấy kiểu gì?

Nhiệm vụ nghe đơn giản, nhưng không. Engine biết `this`, nên có thể lấy parent method là `this.__proto__.method`. Tiếc là giải pháp "ngây thơ" này hỏng.

Hãy minh họa vấn đề. Không dùng classes, chỉ plain objects cho dễ.

Bạn có thể bỏ qua và nhảy tới phần `[[HomeObject]]` bên dưới nếu không muốn biết chi tiết. Không hại gì cả. Hoặc đọc tiếp nếu thích hiểu sâu mọi thứ.

Trong ví dụ dưới đây, `rabbit.__proto__ = animal`. Giờ thử: trong `rabbit.eat()` ta gọi `animal.eat()` bằng `this.__proto__`:

```
let animal = {
  name: "Animal",
  eat() {
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  name: "Rabbit",
  eat() {
    // that's how super.eat() could presumably work
    this.__proto__.eat.call(this); // (*)
  }
};

rabbit.eat(); // Rabbit eats.
```

Ở dòng `(*)` ta lấy `eat` từ prototype (`animal`) và gọi trong ngữ cảnh object hiện tại. Lưu ý `.call(this)` rất quan trọng: nếu chỉ viết `this.__proto__.eat()` thì parent `eat` chạy trong ngữ cảnh của prototype, không phải object hiện tại.

Và mã trên thực sự chạy đúng ý: alert đúng như mong đợi.

Giờ thêm một object nữa vào chain. Ta sẽ thấy mọi thứ vỡ:

```
let animal = {
  name: "Animal",
  eat() {
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  eat() {
    // ...bounce around rabbit-style and call parent (animal) method
    this.__proto__.eat.call(this); // (*)
  }
};

let longEar = {
  __proto__: rabbit,
  eat() {
    // ...do something with long ears and call parent (rabbit) method
    this.__proto__.eat.call(this); // (**)
  }
};

longEar.eat(); // Error: Maximum call stack size exceeded
```

Mã không chạy nữa! Gọi `longEar.eat()` là gặp lỗi ngay.

Chuyện không rõ ràng lắm, nhưng trace cuộc gọi `longEar.eat()` là thấy ngay tại sao. Ở cả dòng `(*)` và `(**)`, giá trị `this` là object hiện tại (`longEar`). Điều này rất quan trọng: mọi object methods nhận object hiện tại là `this`, không phải prototype hay thứ gì khác.

Vậy ở cả hai dòng, `this.__proto__` giống hệt nhau: `rabbit`. Cả hai đều gọi `rabbit.eat`, không đi lên chain được, rơi vào vòng lặp vô hạn.

Đây là hình dung những gì đang xảy ra:

![](/article/class-inheritance/this-super-loop.svg)

1. Bên trong `longEar.eat()`, dòng `(**)` gọi `rabbit.eat` với `this=longEar`.

   ```
   // inside longEar.eat() we have this = longEar
   this.__proto__.eat.call(this) // (**)
   // becomes
   longEar.__proto__.eat.call(this)
   // that is
   rabbit.eat.call(this);
   ```
2. Sau đó ở dòng `(*)` của `rabbit.eat`, ta muốn chuyển cuộc gọi lên cao hơn trong chain, nhưng `this=longEar`, nên `this.__proto__.eat` lại là `rabbit.eat`!

   ```
   // inside rabbit.eat() we also have this = longEar
   this.__proto__.eat.call(this) // (*)
   // becomes
   longEar.__proto__.eat.call(this)
   // or (again)
   rabbit.eat.call(this);
   ```
3. …Vì vậy `rabbit.eat` gọi chính nó trong vòng lặp vô hạn, vì nó không đi lên cao hơn được.

Vấn đề không thể giải quyết chỉ bằng `this`.

### [`[[HomeObject]]`](#homeobject)

Mục này giới thiệu "chìa khóa" thật sự đằng sau `super`: thuộc tính nội bộ `[[HomeObject]]`.

Để giải quyết vấn đề, JavaScript thêm một thuộc tính nội bộ đặc biệt nữa cho các functions: `[[HomeObject]]`.

Khi một function được khai báo là class hoặc object method, `[[HomeObject]]` của nó trở thành object đó. Như mỗi nhân viên đeo thẻ ghi rõ "nơi công tác" — `super` chỉ cần đọc thẻ là biết đến đâu tìm cha.

Sau đó `super` dùng nó để tìm parent prototype và các methods của nó.

Hãy xem nó chạy thế nào, trước tiên với plain objects:

```
let animal = {
  name: "Animal",
  eat() {         // animal.eat.[[HomeObject]] == animal
    alert(`${this.name} eats.`);
  }
};

let rabbit = {
  __proto__: animal,
  name: "Rabbit",
  eat() {         // rabbit.eat.[[HomeObject]] == rabbit
    super.eat();
  }
};

let longEar = {
  __proto__: rabbit,
  name: "Long Ear",
  eat() {         // longEar.eat.[[HomeObject]] == longEar
    super.eat();
  }
};

// works correctly
longEar.eat();  // Long Ear eats.
```

Nó chạy đúng ý nhờ cơ chế `[[HomeObject]]`. Một method như `longEar.eat` biết `[[HomeObject]]` của nó và lấy phương thức cha từ prototype của nó. Hoàn toàn không dùng `this`.

> **Tóm gọn 1 câu:** Mỗi method được gắn sẵn `[[HomeObject]]` — "thẻ nơi công tác" — và `super` dựa vào đó tìm phương thức cha, nên không lệ thuộc `this`.

### [Methods, not function properties](#methods-not-function-properties)

Mục này cảnh báo: `[[HomeObject]]` làm method "gắn chặt" vào object của nó, nên cẩn thận khi copy method.

Như ta đã biết, thông thường các functions là "tự do", không gắn vào objects trong JavaScript. Nên ta copy chúng giữa các objects và gọi với `this` khác được.

Sự tồn tại của `[[HomeObject]]` phá vỡ nguyên tắc đó. Methods nhớ objects của chúng, và `[[HomeObject]]` không đổi được, nên mối ràng buộc này là vĩnh viễn. Giống như chiếc thẻ công trạng đã khắc tên công ty rồi — sang công ty khác cũng không xóa được.

Nơi duy nhất trong ngôn ngữ dùng `[[HomeObject]]` là `super`. Vậy nên method không dùng `super` thì vẫn coi như tự do, copy thoải mái. Nhưng với `super`, mọi thứ có thể sai.

Đây là demo `super` sai sau khi copy:

```
let animal = {
  sayHi() {
    alert(`I'm an animal`);
  }
};

// rabbit inherits from animal
let rabbit = {
  __proto__: animal,
  sayHi() {
    super.sayHi();
  }
};

let plant = {
  sayHi() {
    alert("I'm a plant");
  }
};

// tree inherits from plant
let tree = {
  __proto__: plant,
  sayHi: rabbit.sayHi // (*)
};

tree.sayHi();  // I'm an animal (?!?)
```

Gọi `tree.sayHi()` hiển thị "I'm an animal". Chắc chắn là sai.

Lý do rất đơn giản:

- Trong dòng `(*)`, phương thức `tree.sayHi` được copy từ `rabbit`. Có lẽ ta chỉ muốn khỏi viết lại code?
- `[[HomeObject]]` của nó là `rabbit`, vì nó được tạo trong `rabbit`. Không có cách nào đổi `[[HomeObject]]`.
- Mã của `tree.sayHi()` có `super.sayHi()` bên trong. Nó đi lên từ `rabbit` và lấy phương thức từ `animal`.

Đây là sơ đồ những gì đang xảy ra:

![](/article/class-inheritance/super-homeobject-wrong.svg)

> **Tóm gọn 1 câu:** Method có `super` bị "gắn chặt" vào nơi sinh (`[[HomeObject]]`), nên copy sang object khác là `super` sẽ chỉ sai cha.

### [Các methods, không phải function properties](#methods-not-function-properties)

Mục này nhắc một chi tiết cú pháp nhỏ mà JavaScript "cân" chữ.

`[[HomeObject]]` được định nghĩa cho methods trong cả classes và plain objects. Nhưng với objects, methods phải viết đúng kiểu `method()`, không phải `"method: function()"`.

Sự khác biệt có thể không quan trọng với ta, nhưng nó quan trọng với JavaScript.

Trong ví dụ dưới đây dùng non-method syntax để so sánh. `[[HomeObject]]` không được đặt, và inheritance không chạy:

```
let animal = {
  eat: function() { // intentionally writing like this instead of eat() {...
    // ...
  }
};

let rabbit = {
  __proto__: animal,
  eat: function() {
    super.eat();
  }
};

rabbit.eat();  // Error calling super (because there's no [[HomeObject]])
```

> **Tóm gọn 1 câu:** Muốn `super` chạy đúng trong plain objects, viết method theo cú pháp `method()` — kiểu `method: function()` thì không có `[[HomeObject]]`.

## [Tóm tắt](#summary)

1. Để extend một class: `class Child extends Parent`:
   - Điều đó nghĩa là `Child.prototype.__proto__` sẽ là `Parent.prototype`, nên methods được kế thừa.
2. Khi ghi đè một constructor:
   - Phải gọi constructor cha `super()` trong `Child` constructor trước khi dùng `this`.
3. Khi ghi đè một method khác:
   - Dùng `super.method()` trong `Child` method để gọi `Parent` method.
4. Nội bộ:
   - Methods nhớ class/object của chúng trong thuộc tính nội bộ `[[HomeObject]]`. Đó là cách `super` tìm phương thức cha.
   - Vì vậy, không nên copy method có `super` từ object này sang object khác.

Cũng:

- Arrow functions không có `this` hoặc `super` riêng, nên chúng "trong suốt" với ngữ cảnh xung quanh.

> **Tóm gọn 1 câu:** Kế thừa = `extends` (mượn prototype của cha), constructor con phải gọi `super()` trước khi dùng `this`, method con có thể gọi `super.method()`, và đừng copy method dùng `super`.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Lỗi khi tạo instance](#error-creating-an-instance)

importance: 5

Đây là mã với `Rabbit` extending `Animal`.

Tiếc là các đối tượng `Rabbit` không tạo được. Lỗi gì vậy? Sửa nó.

```
class Animal {

  constructor(name) {
    this.name = name;
  }

}

class Rabbit extends Animal {
  constructor(name) {
    this.name = name;
    this.created = Date.now();
  }
}

let rabbit = new Rabbit("White Rabbit"); // Error: this is not defined
alert(rabbit.name);
```

[lời giải](#solution)

Lỗi đó vì child constructor phải gọi `super()` trước khi dùng `this`.

Đây là mã đã sửa:

```
class Animal {

  constructor(name) {
    this.name = name;
  }

}

class Rabbit extends Animal {
  constructor(name) {
    super(name);
    this.created = Date.now();
  }
}

let rabbit = new Rabbit("White Rabbit"); // ok now
alert(rabbit.name); // White Rabbit
```

> **Tóm gọn 1 câu:** Lỗi "this is not defined" là do quên gọi `super()` trước khi gán `this` trong constructor class con.

### [Extended clock](#extended-clock)

importance: 5

Bài tập này cho bạn luyện `extends` với một class `Clock` có sẵn.

Chúng ta đã có class `Clock`. Hiện tại, nó in thời gian mỗi giây.

```
class Clock {
  constructor({ template }) {
    this.template = template;
  }

  render() {
    let date = new Date();

    let hours = date.getHours();
    if (hours < 10) hours = '0' + hours;

    let mins = date.getMinutes();
    if (mins < 10) mins = '0' + mins;

    let secs = date.getSeconds();
    if (secs < 10) secs = '0' + secs;

    let output = this.template
      .replace('h', hours)
      .replace('m', mins)
      .replace('s', secs);

    console.log(output);
  }

  stop() {
    clearInterval(this.timer);
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), 1000);
  }
}
```

Tạo class mới `ExtendedClock` kế thừa từ `Clock`, thêm parameter `precision` – số `ms` giữa các "ticks". Mặc định là `1000` (1 giây).

- Mã của bạn nên nằm trong file `extended-clock.js`
- Đừng sửa đổi `clock.js` ban đầu. Extend nó.

[Mở sandbox cho bài tập.](https://plnkr.co/edit/wJs6KuZH7TGABRGy?p=preview)

[lời giải](#solution)

```
class ExtendedClock extends Clock {
  constructor(options) {
    super(options);
    let { precision = 1000 } = options;
    this.precision = precision;
  }

  start() {
    this.render();
    this.timer = setInterval(() => this.render(), this.precision);
  }
};
```

[Mở lời giải trong sandbox.](https://plnkr.co/edit/jFyrQiEw32ZfFYqN?p=preview)

> **Tóm gọn 1 câu:** Chỉ cần `extends Clock`, gọi `super(options)` rồi thêm `precision` và nạp đè `start()` để dùng nhịp riêng.
