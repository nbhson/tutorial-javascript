# Lỗi tùy chỉnh (Custom errors), mở rộng Error

> Nguồn: [https://javascript.info/custom-errors](https://javascript.info/custom-errors)

<!-- fetched: 2026-09-14 -->

Khi phát triển ứng dụng, ta thường cần tự tạo error class riêng để mô tả đúng những gì có thể hỏng trong công việc của mình. "Error class" giống như nhãn phân loại sự cố — y như bệnh viện chia bệnh nhân: đau đầu một loại, gãy chân một loại, để xử lý đúng cách. Làm việc với mạng thì cần `HttpError`. Làm với database thì cần `DbError`. Tìm kiếm thì có `NotFoundError`.

Mỗi error nên có đủ ba thuộc tính cơ bản: `message` (nội dung lỗi — như lời bạn mô tả cơn đau cho bác sĩ), `name` (tên loại lỗi) và nếu được là `stack` (dấu vết các bước code đã đi qua). Ngoài ra error có thể mang thêm dữ liệu riêng. Ví dụ object `HttpError` có thể có property `statusCode` với giá trị như `404`, `403` hay `500`.

JavaScript cho phép `throw` bất cứ thứ gì — nên kỹ thuật thì custom error class không cần kế thừa từ `Error`. "Kế thừa" (inherit) giống như nhận căn nhà sẵn có của cha mẹ rồi sửa thêm theo ý mình, thay vì xây lại từ nền. Nếu có kế thừa, ta dùng được `obj instanceof Error` để nhận diện error object. Nên cứ kế thừa cho chắc.

Ứng dụng lớn dần thì các lỗi tự tạo thành "gia đình" có tầng lớp. Ví dụ `HttpTimeoutError` kế thừa từ `HttpError`, và cứ thế.

## [Extending Error](#extending-error)

Mục này cho ta biết cách tự tạo một error class dựa trên `Error` có sẵn — đây là nền để mọi custom error phía sau hoạt động. Lấy ví dụ cụ thể cho dễ hình dung.

Giả sử ta có hàm `readUser(json)`, việc của nó là đọc JSON chứa thông tin user.

Một `json` hợp lệ có thể trông như thế này:

```
let json = `{ "name": "John", "age": 30 }`;
```

Bên trong, ta sẽ dùng `JSON.parse`. Hãy nghĩ nó như người nhận hàng: trước khi mở kiện, họ kiểm tra vỏ kiện. Nếu kiện bị bẹp (JSON sai cú pháp), họ hét lên `SyntaxError` ngay. Nhưng kiện còn nguyên chưa chắc bên trong đủ đồ. JSON đúng cú pháp vẫn có thể thiếu `name` hay `age` — những thông tin bắt buộc của user.

Vậy `readUser(json)` không chỉ đọc JSON mà còn kiểm tra ("validate") dữ liệu. Thiếu field bắt buộc hay format sai đều là lỗi. Lỗi này không phải `SyntaxError`, vì cú pháp vẫn đúng — nó là một loại khác. Ta gọi nó là `ValidationError` và tạo class riêng cho nó. Lỗi này cũng nên cho biết chính xác field nào gây ra vấn đề.

Class `ValidationError` nên kế thừa từ class `Error` — nhận nguyên bộ đồ sẵn có thay vì đan lại từ đầu.

Class `Error` là built-in (có sẵn trong JavaScript), nhưng đây là mã giả để ta hiểu mình đang mở rộng cái gì:

```
// The "pseudocode" for the built-in Error class defined by JavaScript itself
class Error {
  constructor(message) {
    this.message = message;
    this.name = "Error"; // (different names for different built-in error classes)
    this.stack = <call stack>; // non-standard, but most environments support it
  }
}
```

Giờ hãy cho `ValidationError` kế thừa từ nó và chạy thử:

```
class ValidationError extends Error {
  constructor(message) {
    super(message); // (1)
    this.name = "ValidationError"; // (2)
  }
}

function test() {
  throw new ValidationError("Whoops!");
}

try {
  test();
} catch(err) {
  alert(err.message); // Whoops!
  alert(err.name); // ValidationError
  alert(err.stack); // a list of nested calls with line numbers for each
}
```

Lưu ý: ở dòng `(1)` ta gọi constructor của cha. JavaScript bắt buộc phải gọi `super` trong constructor con, không thoát được. Cha lo việc gán property `message`.

Nhưng cha cũng gán luôn property `name` thành `"Error"`, nên ở dòng `(2)` ta phải gán lại cho đúng.

Thử dùng trong `readUser(json)` nhé:

```
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

// Usage
function readUser(json) {
  let user = JSON.parse(json);

  if (!user.age) {
    throw new ValidationError("No field: age");
  }
  if (!user.name) {
    throw new ValidationError("No field: name");
  }

  return user;
}

// Working example with try..catch

try {
  let user = readUser('{ "age": 25 }');
} catch (err) {
  if (err instanceof ValidationError) {
    alert("Invalid data: " + err.message); // Invalid data: No field: name
  } else if (err instanceof SyntaxError) { // (*)
    alert("JSON Syntax Error: " + err.message);
  } else {
    throw err; // unknown error, rethrow it (**)
  }
}
```

Khối `try..catch` ở trên xử lý được cả `ValidationError` của ta lẫn `SyntaxError` built-in từ `JSON.parse`.

Để ý dòng `(*)`: ta dùng `instanceof` để hỏi "lỗi này có phải loại X không?".

Ta cũng có thể xem `err.name`, như vầy:

```
// ...
// instead of (err instanceof SyntaxError)
} else if (err.name == "SyntaxError") { // (*)
// ...
```

Cách `instanceof` tốt hơn hẳn. Sau này ta sẽ tạo các class con của `ValidationError`, ví dụ `PropertyRequiredError`. `instanceof` vẫn nhận ra được các class con mới — như vé gia đình vẫn dùng được cho thành viên mới thêm vào. Nên đây là lựa chọn "đáng tương lai" (future-proof).

Cũng quan trọng: nếu `catch` gặp lỗi lạ, nó ném lại (`rethrow`) ở dòng `(**)`. `catch` chỉ cầm được lỗi validation và lỗi cú pháp; các loại khác (do gõ nhầm code hay lý do lạ) nên để lọt qua, kẻo giấu mất lỗi thật.

> **Tóm gọn 1 câu:** Tạo custom error chỉ cần kế thừa từ `Error`, gọi `super`, đặt lại `name`, rồi dùng `instanceof` để bắt đúng loại lỗi.

## [Further inheritance](#further-inheritance)

Class `ValidationError` đang rất chung chung, mà nhiều thứ có thể hỏng. Property có thể vắng mặt, hoặc sai format (ví dụ `age` là chuỗi thay vì số). Ta tạo một class cụ thể hơn: `PropertyRequiredError`, chuyên cho property bị thiếu. Nó mang thêm thông tin property nào đang thiếu.

```
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

class PropertyRequiredError extends ValidationError {
  constructor(property) {
    super("No property: " + property);
    this.name = "PropertyRequiredError";
    this.property = property;
  }
}

// Usage
function readUser(json) {
  let user = JSON.parse(json);

  if (!user.age) {
    throw new PropertyRequiredError("age");
  }
  if (!user.name) {
    throw new PropertyRequiredError("name");
  }

  return user;
}

// Working example with try..catch

try {
  let user = readUser('{ "age": 25 }');
} catch (err) {
  if (err instanceof ValidationError) {
    alert("Invalid data: " + err.message); // Invalid data: No property: name
    alert(err.name); // PropertyRequiredError
    alert(err.property); // name
  } else if (err instanceof SyntaxError) {
    alert("JSON Syntax Error: " + err.message);
  } else {
    throw err; // unknown error, rethrow it
  }
}
```

Class mới `PropertyRequiredError` dễ xài: chỉ cần đưa tên property vào `new PropertyRequiredError(property)`. Câu `message` dễ đọc được tự sinh trong constructor.

Lưu ý `this.name` trong constructor của `PropertyRequiredError` lại phải gán tay. Gõ `this.name = <tên class>` trong từng class thì lười chết được. Ta tránh được việc này bằng cách làm một class "lỗi nền" gán sẵn `this.name = this.constructor.name`. Rồi cho mọi custom error kế thừa từ nó.

Ta gọi nó là `MyError`.

Đây là mã với `MyError` và các custom error class khác, đã gọn hơn:

```
class MyError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class ValidationError extends MyError { }

class PropertyRequiredError extends ValidationError {
  constructor(property) {
    super("No property: " + property);
    this.property = property;
  }
}

// name is correct
alert( new PropertyRequiredError("field").name ); // PropertyRequiredError
```

Giờ các custom error ngắn hẳn, nhất là `ValidationError`, vì đã bỏ được dòng `"this.name = ..."` trong constructor.

> **Tóm gọn 1 câu:** Tạo một class lỗi nền gán sẵn `this.name = this.constructor.name`, mọi custom error kế thừa từ đó là khỏi gán tay.

## [Wrapping exceptions](#wrapping-exceptions)

Mục này trả lời câu hỏi: khi một hàm sinh ra nhiều loại lỗi, làm sao người gọi khỏi phải kiểm tra từng loại một? Nhiệm vụ của `readUser` ở trên là "đọc dữ liệu user". Trong lúc đọc có thể hỏng đủ kiểu. Hiện tại có `SyntaxError` và `ValidationError`, nhưng sau này `readUser` lớn lên chắc chắn sinh thêm lỗi mới.

Code gọi `readUser` phải xử lý các lỗi này. Hiện tại nó phải bày nhiều `if` trong `catch` block: từng loại lỗi kiểm tra một, lỗi lạ thì ném lại.

Sơ đồ thế này:

```
try {
  ...
  readUser()  // the potential error source
  ...
} catch (err) {
  if (err instanceof ValidationError) {
    // handle validation errors
  } else if (err instanceof SyntaxError) {
    // handle syntax errors
  } else {
    throw err; // unknown error, rethrow it
  }
}
```

Ở trên mới có 2 loại lỗi, nhưng có thể nhiều hơn.

Nếu `readUser` sinh ra nhiều loại lỗi, ta phải tự hỏi: thật sự muốn mỗi lần gọi đều check từng loại một à?

Thường câu trả lời là "Không": ta chỉ muốn đứng "một tầng cao hơn". Chỉ cần biết là "có lỗi khi đọc dữ liệu" thôi — chi tiết tại sao thì message lỗi đã nói rồi. Hoặc tốt hơn nữa: có cách xem chi tiết, nhưng chỉ khi cần.

Kỹ thuật này gọi là "wrapping exceptions" — gói lỗi. Nghĩ như thầu xây nhà: thay vì báo từng sự cố nhỏ lên chủ nhà, thầu chỉ báo một câu "nhà có vấn đề", còn chi tiết nằm trong hồ sơ đính kèm. Cụ thể:

1. Ta tạo class mới `ReadError` đại diện cho lỗi "đọc dữ liệu" chung chung.
2. `readUser` sẽ bắt các lỗi đọc dữ liệu xảy ra bên trong nó, như `ValidationError` và `SyntaxError`, rồi ném `ReadError` ra thay thế.
3. Object `ReadError` giữ tham chiếu tới lỗi gốc trong property `cause`.

Sau đó code gọi `readUser` chỉ cần check `ReadError`, khỏi liệt kê mọi loại lỗi đọc dữ liệu. Cần chi tiết thì xem property `cause`.

Đây là code định nghĩa `ReadError` và demo cách dùng trong `readUser` và `try..catch`:

```
class ReadError extends Error {
  constructor(message, cause) {
    super(message);
    this.cause = cause;
    this.name = 'ReadError';
  }
}

class ValidationError extends Error { /*...*/ }
class PropertyRequiredError extends ValidationError { /* ... */ }

function validateUser(user) {
  if (!user.age) {
    throw new PropertyRequiredError("age");
  }

  if (!user.name) {
    throw new PropertyRequiredError("name");
  }
}

function readUser(json) {
  let user;

  try {
    user = JSON.parse(json);
  } catch (err) {
    if (err instanceof SyntaxError) {
      throw new ReadError("Syntax Error", err);
    } else {
      throw err;
    }
  }

  try {
    validateUser(user);
  } catch (err) {
    if (err instanceof ValidationError) {
      throw new ReadError("Validation Error", err);
    } else {
      throw err;
    }
  }

}

try {
  readUser('{bad json}');
} catch (e) {
  if (e instanceof ReadError) {
    alert(e);
    // Original error: SyntaxError: Unexpected token b in JSON at position 1
    alert("Original error: " + e.cause);
  } else {
    throw e;
  }
}
```

`readUser` ở trên hoạt động đúng như mô tả — bắt lỗi syntax và validation, ném `ReadError` thay thế (lỗi lạ vẫn ném lại như thường).

Vậy code bên ngoài chỉ check `instanceof ReadError` là xong. Không cần liệt kê hết các loại lỗi.

Cách này gọi là "wrapping exceptions": lấy lỗi "tầng thấp" rồi "gói" vào `ReadError` trừu tượng hơn. Kỹ thuật này được dùng rất nhiều trong lập trình hướng đối tượng.

> **Tóm gọn 1 câu:** Wrapping exceptions = gói mọi lỗi tầng thấp vào một lỗi chung (giữ lỗi gốc trong `cause`) để người gọi chỉ cần check một loại duy nhất.

## [Summary](#summary)

- Ta kế thừa được từ `Error` và các error class built-in khác như thường. Chỉ cần để ý property `name` và đừng quên gọi `super`.
- Ta dùng `instanceof` để kiểm tra loại lỗi cụ thể; nó hoạt động cả với kế thừa. Nhưng đôi khi error object đến từ thư viện ngoài và không dễ biết class là gì. Khi đó property `name` dùng để check cũng được.
- Wrapping exceptions là kỹ thuật phổ biến: một hàm xử lý các lỗi tầng thấp và tạo lỗi tầng cao hơn thay thế. Lỗi gốc đôi khi được giữ làm property như `err.cause` trong các ví dụ trên, nhưng không bắt buộc.

> **Tóm gọn 1 câu:** Hãy kế thừa từ `Error`, check lỗi bằng `instanceof`, và gói nhiều loại lỗi thành một lỗi chung khi cần cho gọn.

---

---

## Bài tập

## [Các bài tập](#tasks)

### [Inherit from SyntaxError](#inherit-from-syntaxerror)

importance: 5

Tạo class `FormatError` kế thừa từ built-in `SyntaxError` class.

Nó phải hỗ trợ đủ `message`, `name` và `stack` properties.

Ví dụ sử dụng:

```
let err = new FormatError("formatting error");

alert( err.message ); // formatting error
alert( err.name ); // FormatError
alert( err.stack ); // stack

alert( err instanceof FormatError ); // true
alert( err instanceof SyntaxError ); // true (because inherits from SyntaxError)
```

solution

```
class FormatError extends SyntaxError {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

let err = new FormatError("formatting error");

alert( err.message ); // formatting error
alert( err.name ); // FormatError
alert( err.stack ); // stack

alert( err instanceof SyntaxError ); // true
```

> **Tóm gọn 1 câu:** Cách làm như với `Error` thường: kế thừa từ `SyntaxError`, gọi `super`, rồi gán `this.name = this.constructor.name`.