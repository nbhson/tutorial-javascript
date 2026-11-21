# Thuộc tính và phương thức Private và Protected

> Nguồn: [https://javascript.info/private-protected-properties-methods](https://javascript.info/private-protected-properties-methods)

<!-- fetched: 2026-09-14 -->

Mục này nói về một trong những nguyên tắc quan trọng nhất của lập trình hướng đối tượng: phân biệt interface nội bộ với interface bên ngoài.

Đây là thực hành "bắt buộc" khi làm bất cứ thứ gì phức tạp hơn ứng dụng "hello world". Không phân biệt thì code sẽ rối như dây điện để lộn trong tủ.

Để hiểu điều này, hãy rời khỏi màn hình và nhìn ra thế giới thực.

Các thiết bị ta dùng hằng ngày khá phức tạp. Nhưng nhờ phân biệt được phần trong với phần ngoài, ta vẫn dùng được chúng một cách dễ dàng.

## [Một ví dụ thực tế](#mot-vi-du-thuc-te)

Mục này lấy máy pha cà phê làm ví dụ. Bạn sẽ thấy vì sao "giấu chi tiết bên trong" lại giúp thiết bị dễ dùng.

Ví dụ, một máy pha cà phê. Bên ngoài đơn giản: một nút bấm, một màn hình, vài lỗ… Và chắc chắn, kết quả – cà phê tuyệt vời! :)

![](/article/private-protected-properties-methods/coffee.jpg)

Nhưng bên trong… (ảnh chụp từ hướng dẫn sửa chữa)

![](/article/private-protected-properties-methods/coffee-inside.jpg)

Rất nhiều chi tiết. Nhưng ta dùng máy mà không cần biết gì về chúng.

Máy pha cà phê khá bền, phải không? Ta có thể dùng một cái trong nhiều năm. Chỉ khi có hỏng hóc mới mang đi sửa.

Bí quyết của độ bền và sự đơn giản: mọi chi tiết được chỉnh chuẩn và *ẩn* bên trong.

Nếu tháo nắp bảo vệ ra, việc dùng máy sẽ phức tạp hơn nhiều (phải nhấn ở đâu?). Cũng nguy hiểm hơn (có thể giật điện).

Trong lập trình, các objects cũng giống máy pha cà phê y vậy.

Chỉ khác một điều: để ẩn chi tiết nội bộ, ta không dùng nắp bảo vệ, mà dùng cú pháp đặc biệt của ngôn ngữ và các quy ước.

> **Tóm gọn 1 câu:** Thiết bị bền vì chi tiết bên trong được ẩn kín — code tốt cũng phải ẩn chi tiết bên trong như vậy.

## [Interface nội bộ và bên ngoài](#interface-noi-bo-va-ben-ngoai)

Mục này định nghĩa hai thuật ngữ lõi: internal interface và external interface. Hiểu được hai từ này thì mọi phần sau dễ đọc.

Trong lập trình hướng đối tượng, các properties và methods được chia thành hai nhóm:

- *Internal interface* – các methods và properties, có thể truy cập từ các methods khác của class, nhưng không từ bên ngoài.
- *External interface* – các methods và properties, có thể truy cập từ bên ngoài class.

Hãy nghĩ như cửa hàng: external interface là quầy bán hàng phía trước, còn internal interface là kho và bếp phía sau. Khách chỉ được ra quầy.

Nếu tiếp tục phép ẩn dụ máy pha cà phê – những gì được ẩn bên trong: ống boiler, heating element, v.v. – là internal interface của nó.

Internal interface giúp object hoạt động. Các chi tiết bên trong dùng lẫn nhau. Ví dụ, ống boiler được gắn vào heating element.

Nhưng từ bên ngoài, máy pha cà phê được đóng bởi nắp bảo vệ. Không ai với tới những thứ đó được. Các chi tiết được ẩn và không thể truy cập. Ta dùng các tính năng của nó qua external interface.

Vậy là để dùng một object, ta chỉ cần biết external interface của nó. Ta có thể không biết gì về cách nó chạy bên trong — và đó là điều tuyệt vời. Như lái xe: đạp ga, raline, xe chạy, không cần biết động cơ đốt cháy xăng ra sao.

Đó là phần giới thiệu chung.

Trong JavaScript, có hai loại fields object (properties và methods):

- Public: có thể truy cập từ bất cứ đâu. Chúng tạo thành external interface. Cho đến nay ta chỉ dùng các properties và methods public.
- Private: chỉ có thể truy cập từ bên trong class. Những thứ này dành cho internal interface.

Nhiều ngôn ngữ khác còn có fields "protected": chỉ truy cập được từ bên trong class và các class kế thừa nó. Nghĩa là giống private, nhưng thêm quyền truy cập cho class con. Chúng cũng hữu ích cho internal interface. Chúng "phổ biến" hơn private, vì ta thường muốn class con truy cập được vào chúng.

Các fields protected không được hỗ trợ sẵn trong JavaScript. Nhưng chúng rất tiện trong thực tế, nên ta "giả lập" (emulate) chúng.

Bây giờ ta sẽ tạo một máy pha cà phê trong JavaScript với tất cả các loại properties này. Một máy pha cà phê thật có nhiều chi tiết, ta sẽ không mô hình hóa hết để giữ đơn giản (dù có thể làm được).

> **Tóm gọn 1 câu:** Internal interface là phần "bên trong đóng nắp", external interface là phần "bên ngoài dùng được" — và code nên phân biệt rõ hai phần này.

## [Bảo vệ "waterAmount"]( #bao-ve-wateramount)

Mục này cho thấy cách "đóng nắp" cho một property bằng quy ước dấu gạch dưới `_`. Mục tiêu: không ai đặt mực nước dưới 0 được.

Hãy tạo một class máy pha cà phê đơn giản trước:

```
class CoffeeMachine {
  waterAmount = 0; // the amount of water inside

  constructor(power) {
    this.power = power;
    alert( `Created a coffee-machine, power: ${power}` );
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

// add water
coffeeMachine.waterAmount = 200;
```

Hiện tại các properties `waterAmount` và `power` là public. Ai cũng get/set chúng thành bất kỳ giá trị nào, kể cả giá trị vô lý. Giống như tủ lạnh không có khóa, ai cũng mở được và nhét gì cũng được.

Hãy đổi property `waterAmount` thành protected để kiểm soát nhiều hơn. Ví dụ, ta không muốn ai đó đặt nó dưới 0.

**Các thuộc tính protected thường được tiền tố bằng dấu gạch dưới `_`.**

Ngôn ngữ không "ép" điều này. Nhưng các programmer đã thống nhất quy ước: properties và methods bắt đầu bằng `_` không nên truy cập từ bên ngoài. Giống như băng dính "cấm mở" dán trên nắp máy — không khóa được thật, nhưng ai cũng hiểu là không nên đụng.

Vậy property của ta sẽ tên là `_waterAmount`:

```
class CoffeeMachine {
  _waterAmount = 0;

  set waterAmount(value) {
    if (value < 0) {
      value = 0;
    }
    this._waterAmount = value;
  }

  get waterAmount() {
    return this._waterAmount;
  }

  constructor(power) {
    this._power = power;
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

// add water
coffeeMachine.waterAmount = -10; // _waterAmount will become 0, not -10
```

Bây giờ quyền truy cập đã được kiểm soát. Việc đặt mực nước dưới 0 trở nên bất khả thi.

> **Tóm gọn 1 câu:** Thêm `_` vào đầu tên property và dùng getter/setter để kiểm soát giá trị — đó là cách "đóng nắp" kiểu protected.

## [Thuộc tính "power" chỉ đọc](#read-only-power)

Mục này giải thích cách làm một property chỉ đọc (read-only). Có những giá trị chỉ nên đặt đúng một lúc khi tạo, sau đó không ai được sửa.

Đối với property `power`, hãy làm cho nó read-only. Máy pha cà phê là ví dụ điển hình: công suất không bao giờ đổi, giống như mệnh giá tờ tiền không tự thay được.

Cách làm rất đơn giản: chỉ tạo getter, không tạo setter:

```
class CoffeeMachine {
  // ...

  constructor(power) {
    this._power = power;
  }

  get power() {
    return this._power;
  }

}

// create the coffee machine
let coffeeMachine = new CoffeeMachine(100);

alert(`Power is: ${coffeeMachine.power}W`); // Power is: 100W

coffeeMachine.power = 25; // Error (no setter)
```

Getter/setter functions

Ở đây ta đã dùng cú pháp getter/setter.

Nhưng phần lớn thời gian, các hàm `get.../set...` được ưa thích hơn, như thế này:

```
class CoffeeMachine {
  _waterAmount = 0;

  setWaterAmount(value) {
    if (value < 0) value = 0;
    this._waterAmount = value;
  }

  getWaterAmount() {
    return this._waterAmount;
  }
}

new CoffeeMachine().setWaterAmount(100);
```

Nó trông hơi dài hơn, nhưng các functions linh hoạt hơn. Chúng có thể nhận nhiều đối số (kể cả khi chưa cần ngay). Như đặt món qua nhân viên: muốn thêm "ít đường, nhiều đá" thì nói qua nhân viên được, còn máy bán hàng tự động thì chỉ bấm được các nút có sẵn.

Mặt khác, cú pháp get/set ngắn hơn. Vậy là không có quy tắc cứng nào — tùy bạn quyết định.

Các fields protected được thừa kế

Nếu ta inherit `class MegaMachine extends CoffeeMachine`, thì không gì ngăn ta truy cập `this._waterAmount` hoặc `this._power` từ các methods của class mới.

Vậy là các fields protected được kế thừa một cách tự nhiên. Khác với các private mà ta sẽ thấy bên dưới.

> **Tóm gọn 1 câu:** Chỉ tạo getter mà bỏ setter thì property thành chỉ đọc; và fields protected vẫn truy cập được từ class con.

## [Thuộc tính private "#waterLimit"]( #private-waterlimit)

Mục này giới thiệu private fields thật sự với dấu `#`. Đây là "két sắt có khóa thật", khác với `_` chỉ là băng dính cấm mở.

Một bổ sung gần đây

Đây là một bổ sung gần đây cho ngôn ngữ.
Không được hỗ trợ trong các JavaScript engines, hoặc chỉ hỗ trợ một phần, yêu cầu [polyfilling](https://javascript.info/polyfills).

Có một proposal JavaScript hoàn chỉnh, gần như đã vào standard, cung cấp support ở cấp ngôn ngữ cho các properties và methods private.

Các private nên bắt đầu bằng `#`. Chúng chỉ có thể truy cập từ bên trong class.

Ví dụ, đây là property private `#waterLimit` và phương thức kiểm tra nước private `#fixWaterAmount`:

```
class CoffeeMachine {
  #waterLimit = 200;

  #fixWaterAmount(value) {
    if (value < 0) return 0;
    if (value > this.#waterLimit) return this.#waterLimit;
  }

  setWaterAmount(value) {
    this.#waterLimit = this.#fixWaterAmount(value);
  }

}

let coffeeMachine = new CoffeeMachine();

// can't access privates from outside of the class
coffeeMachine.#fixWaterAmount(123); // Error
coffeeMachine.#waterLimit = 1000; // Error
```

Ở cấp ngôn ngữ, `#` là một dấu hiệu đặc biệt cho biết field là private. Ta không thể truy cập nó từ bên ngoài hoặc từ các class kế thừa.

Các private fields không xung đột với các public ones. Ta có thể có cả private `#waterAmount` và public `waterAmount` cùng lúc. Như nhà có cả cửa chính và cửa sau, hai cửa hai tên, không cản nhau.

Ví dụ, hãy làm cho `waterAmount` là một accessor cho `#waterAmount`:

```
class CoffeeMachine {

  #waterAmount = 0;

  get waterAmount() {
    return this.#waterAmount;
  }

  set waterAmount(value) {
    if (value < 0) value = 0;
    this.#waterAmount = value;
  }
}

let machine = new CoffeeMachine();

machine.waterAmount = 100;
alert(machine.#waterAmount); // Error
```

Khác với protected, các private fields được chính ngôn ngữ "ép thực thi". Đó là một điều tốt. Băng dính "cấm mở" giờ đã thay bằng khóa thật.

Nhưng nếu ta kế thừa từ `CoffeeMachine`, ta sẽ không có quyền truy cập trực tiếp vào `#waterAmount`. Ta sẽ cần đi qua getter/setter `waterAmount`, giống khách phải nhờ nhân viên lấy đồ từ kho chứ không tự vào kho được:

```
class MegaCoffeeMachine extends CoffeeMachine {
  method() {
    alert( this.#waterAmount ); // Error: can only access from CoffeeMachine
  }
}
```

Trong nhiều scenario, hạn chế đó là quá nghiêm trọng. Nếu ta extend một `CoffeeMachine`, ta có thể có lý do chính đáng để truy cập các internals của nó. Đó là lý do các fields protected được dùng thường xuyên hơn, dù chúng không được hỗ trợ bởi cú pháp ngôn ngữ.

Private fields không khả dụng như this[name]

Các private fields là đặc biệt.

Như ta đã biết, thông thường ta có thể truy cập các fields qua `this[name]`:

```
class User {
  ...
  sayHi() {
    let fieldName = "name";
    alert(`Hello, ${this[fieldName]}`);
  }
}
```

Với các private fields thì không thể: `this['#name']` không hoạt động. Đây là giới hạn cú pháp cố ý, để đảm bảo privacy. Như két sắt không có chìa khóa dự phòng nào khác.

## [Tóm tắt](#summary)

Mục này chốt lại toàn bộ ý chính về private và protected.

Về mặt OOP, việc phân biệt interface nội bộ với interface bên ngoài được gọi là [encapsulation](https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)). Nôm na: "đóng nắp máy" để người ngoài chỉ dùng đúng phần được phép.

Nó mang lại các lợi ích sau:

Bảo vệ cho users, vì vậy họ không tự bắn vào chân mình
:   Hãy tưởng tượng, có một team developers sử dụng một máy pha cà phê. Máy do công ty "Best CoffeeMachine" làm ra, hoạt động tốt, nhưng nắp bảo vệ đã bị tháo. Internal interface bị lộ ra ngoài.

   Tất cả developers đều civilized – họ dùng máy đúng cách. Nhưng một người tên John tự cho mình là thông minh nhất, và đã "chỉnh tí" bên trong máy. Hai ngày sau, máy hỏng.

   Đó không phải lỗi của John, mà là lỗi của người tháo nắp bảo vệ và để cho John đụng vào.

   Trong lập trình cũng vậy. Nếu một user của class tự thay những thứ không nên thay từ bên ngoài – hậu quả không thể đoán trước.

Hỗ trợ được
:   Lập trình phức tạp hơn máy pha cà phê ở một điểm: ta không mua code một lần rồi thôi. Mã liên tục được phát triển và cải tiến.

   **Nếu ta phân biệt internal interface nghiêm ngặt, thì developer của class có thể tự do thay đổi các properties và methods nội bộ, kể cả không thông báo cho users.**

   Nếu bạn là developer của class như vậy, thật tuyệt khi biết các private methods có thể được rename an toàn. Parameters của chúng có thể đổi, thậm chí bị xóa, vì không có external code nào phụ thuộc vào chúng. Giống như sắp lại nội thất nhà kho: chỉ mình bạn có chìa khóa nên muốn xếp sao cũng được.

   Đối với users, khi một phiên bản mới ra mắt, bên trong có thể "đổ đi xây lại" hoàn toàn, nhưng vẫn nâng cấp dễ dàng nếu external interface giữ nguyên.

Giấu complexity
:   Mọi người thích dùng những thứ đơn giản. Ít nhất là từ bên ngoài. Còn bên trong ra sao là chuyện khác.

   Các programmers không phải ngoại lệ.

   **Luôn tiện lợi khi các chi tiết implementation được ẩn đi, và một external interface đơn giản, được tài liệu kỹ lưỡng có sẵn.**

Để ẩn internal interface chúng ta sử dụng các properties protected hoặc private:

- Các protected fields bắt đầu bằng `_`. Đó là một quy ước đã biết, không được enforcement ở cấp ngôn ngữ. Các programmers nên chỉ truy cập một field bắt đầu bằng `_` từ class của nó và các class kế thừa từ nó.
- Các private fields bắt đầu bằng `#`. JavaScript đảm bảo chúng ta chỉ có thể truy cập những thứ đó từ bên trong class.

Hiện tại, các private fields không được hỗ trợ tốt giữa các browsers, nhưng có thể được polyfill.

> **Tóm gọn 1 câu:** Encapsulation giúp bảo vệ người dùng, dễ bảo trì và giấu độ phức tạp — dùng `_` cho protected, `#` cho private.
