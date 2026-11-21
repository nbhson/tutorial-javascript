# WeakMap và WeakSet

> Nguồn: [https://javascript.info/weakmap-weakset](https://javascript.info/weakmap-weakset)

<!-- fetched: 2026-09-14 -->

Trước khi vào bài, hãy nhớ lại một điều từ chương [Garbage collection](/garbage-collection): JavaScript engine chỉ giữ một value trong bộ nhớ khi nó còn "reachable", tức là vẫn chạm tới được và còn dùng được. Cứ tưởng như chiếc xe đạp: miễn còn ai nhớ chỗ khóa nó, nó vẫn đứng đó; khi không ai nhớ nữa, nó bị dọn đi.

Ví dụ:

```
let john = { name: "John" };

// object có thể được accessed, john là reference đến nó

// overwrite reference
john = null;

// object sẽ được removed từ bộ nhớ
```

Thường thì properties của một object, elements của một array hay data structure khác đều được xem là reachable. Nghĩa là: miễn data structure cha còn sống, mọi thứ bên trong vẫn được giữ. Nó giống chiếc túi xách: miễn túi còn mang theo, đồ bỏ trong túi cũng còn theo bạn.

Ví dụ, nếu chúng ta put một object vào một array, thì trong khi array còn sống, object sẽ alive theo. Dù không còn references khác trỏ tới nó.

Như thế này:

```
let john = { name: "John" };

let array = [ john ];

john = null; // overwrite reference

// object trước đó referenced bởi john được stored bên trong array
// vì vậy nó sẽ không được garbage-collected
// chúng ta có thể get nó như array[0]
```

Tương tự, nếu chúng ta dùng một object làm key trong một regular `Map`, thì trong khi `Map` tồn tại, object đó cũng tồn tại theo. Nó vẫn chiếm bộ nhớ và không bị garbage collected.

Ví dụ:

```
let john = { name: "John" };

let map = new Map();
map.set(john, "...");

john = null; // overwrite reference

// john được stored bên trong map,
// chúng ta có thể get nó bằng cách sử dụng map.keys()
```

[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) khác hẳn ở điểm này: nó không giữ chặt object key. Nói cách khác, nó không prevent garbage-collection của key objects.

Hãy xem điều đó nghĩa là gì qua vài ví dụ.

## [WeakMap](#weakmap)

Mục này giải thích điểm khác biệt cốt lõi của `WeakMap` so với `Map` — hiểu được nó, bạn sẽ biết khi nào cần dùng WeakMap.

Difference đầu tiên giữa [`Map`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map) và [`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) là keys phải là objects, không phải primitive values:

```
let weakMap = new WeakMap();

let obj = {};

weakMap.set(obj, "ok"); // work fine (object key)

// không thể sử dụng một string như key
weakMap.set("test", "Whoops"); // Error, vì "test" không phải là object
```

Giờ, nếu object được dùng làm key và không còn references khác trỏ tới nó, nó sẽ bị removed khỏi bộ nhớ (và khỏi map) tự động.

```
let john = { name: "John" };

let weakMap = new WeakMap();
weakMap.set(john, "...");

john = null; // overwrite reference

// john được removed từ bộ nhớ!
```

Hãy so với ví dụ regular `Map` ở trên. Nếu `john` chỉ còn tồn tại như key của `WeakMap`, nó sẽ tự động bị deleted khỏi map (và bộ nhớ).

`WeakMap` không support iteration và các methods `keys()`, `values()`, `entries()`. Vì vậy không có cách nào lấy tất cả keys hoặc values từ nó.

Toàn bộ methods mà `WeakMap` có chỉ gồm:

- [`weakMap.set(key, value)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/set)
- [`weakMap.get(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/get)
- [`weakMap.delete(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/delete)
- [`weakMap.has(key)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap/has)

Tại sao có limitation như vậy? Đó là vì lý do kỹ thuật. Khi một object đã mất hết mọi references khác (như `john` trong code ở trên), nó sẽ được garbage-collected tự động. Nhưng *khi cleanup happens* thì không được chỉ định rõ ràng.

JavaScript engine tự quyết định. Nó có thể dọn ngay lập tức, hoặc chờ dọn sau khi có thêm nhiều deletions. Về mặt kỹ thuật, số element hiện có của một `WeakMap` không thể biết chính xác. Engine có thể đã cleaned nó hoặc chưa, hoặc mới dọn một phần. Vì lý do đó, các methods truy cập tất cả keys/values không được support.

Vậy chúng ta cần một data structure như vậy ở đâu?

> **Tóm gọn 1 câu:** `WeakMap` chỉ nhận object làm key, không đếm được phần tử, và tự xóa cặp key–value khi key không còn ai dùng nữa.

## [Use case: additional data](#use-case-additional-data)

Phần này chỉ ra công dụng phổ biến nhất của `WeakMap`: gắn thêm dữ liệu vào object mà không giữ object đó sống thêm một giây nào.

Main area của application cho `WeakMap` là *additional data storage*.

Giả sử bạn đang làm việc với một object mà "thuộc về" code khác, ví dụ một third-party library. Bạn muốn store một số data gắn với nó, và chỉ tồn tại trong khi object còn sống — `WeakMap` chính là thứ được needed.

Chúng ta put data vào một `WeakMap`, dùng object làm key. Khi object bị garbage collected, data đó tự động disappear.

```
weakMap.set(john, "secret documents");
// nếu john die, secret documents sẽ bị destroyed tự động
```

Hãy xem một ví dụ.

Giả sử code của chúng ta đếm số lượt visit của users. Information được lưu trong một map: user object là key, visit count là value. Khi một user rời đi (object bị garbage collected), chúng ta không muốn giữ visit count của họ nữa.

Đây là counting function với `Map`:

```
// 📁 visitsCount.js
let visitsCountMap = new Map(); // map: user => visits count

// increase visits count
function countUser(user) {
  let count = visitsCountMap.get(user) || 0;
  visitsCountMap.set(user, count + 1);
}
```

Và đây là một phần code khác, có thể nằm ở file khác:

```
// 📁 main.js
let john = { name: "John" };

countUser(john); // count visits của anh ấy

// sau đó john leaves chúng ta
john = null;
```

Giờ `john` object lẽ ra được garbage collected, nhưng nó vẫn remain trong memory, vì nó là key trong `visitsCountMap`.

Chúng ta cần clean `visitsCountMap` mỗi khi remove users. Nếu không, map sẽ grow trong memory vô hạn. Việc cleaning này có thể rất tedious trong các kiến trúc phức tạp.

Ta có thể tránh hoàn toàn bằng cách switch sang `WeakMap`:

```
// 📁 visitsCount.js
let visitsCountMap = new WeakMap(); // weakmap: user => visits count

// increase visits count
function countUser(user) {
  let count = visitsCountMap.get(user) || 0;
  visitsCountMap.set(user, count + 1);
}
```

Giờ chúng ta không cần clean `visitsCountMap`. Khi `john` object become unreachable — trừ việc làm key của `WeakMap` — nó bị removed khỏi bộ nhớ, kèm theo information của key đó trong `WeakMap`.

> **Tóm gọn 1 câu:** `WeakMap` giúp gắn dữ liệu phụ vào object "của người khác", và dữ liệu tự biến mất cùng object khi object bị dọn khỏi bộ nhớ.

## [Use case: caching](#use-case-caching)

Mục này cho thấy cách dùng `WeakMap` để cache kết quả tính toán, mà không lo cache "gánh" object trong bộ nhớ mãi.

Một ví dụ common khác là caching. Chúng ta có thể store ("cache") results của một function, để những lần gọi sau trên cùng object có thể reuse.

Để achieve điều đó, chúng ta có thể dùng `Map` (cách chưa optimal):

```
// 📁 cache.js
let cache = new Map();

// calculate và remember result
function process(obj) {
  if (!cache.has(obj)) {
    let result = /* calculations của result cho */ obj;

    cache.set(obj, result);
    return result;
  }

  return cache.get(obj);
}

// Giờ chúng ta sử dụng process() trong một file khác:

// 📁 main.js
let obj = {/* giả sử chúng ta có một object */};

let result1 = process(obj); // calculated

// ...sau đó, từ một chỗ khác của code...
let result2 = process(obj); // remembered result taken từ cache

// ...sau đó, khi object không cần thiết nữa:
obj = null;

alert(cache.size); // 1 (Ouch! Object vẫn trong cache, taking memory!)
```

Với multiple calls của `process(obj)` trên cùng object, nó chỉ calculate result lần đầu, rồi take từ `cache`. Nhược điểm: chúng ta phải tự clean `cache` khi object không cần nữa.

Nếu thay `Map` bằng `WeakMap`, problem này disappears. Cached result sẽ được removed khỏi bộ nhớ tự động sau khi object bị garbage collected.

```
// 📁 cache.js
let cache = new WeakMap();

// calculate và remember result
function process(obj) {
  if (!cache.has(obj)) {
    let result = /* calculate result cho */ obj;

    cache.set(obj, result);
    return result;
  }

  return cache.get(obj);
}

// 📁 main.js
let obj = {/* một object nào đó */};

let result1 = process(obj);
let result2 = process(obj);

// ...sau đó, khi object không cần thiết nữa:
obj = null;

// Không thể get cache.size, vì nó là WeakMap,
// nhưng nó là 0 hoặc soon sẽ là 0
// Khi obj được garbage collected, cached data sẽ được removed
```

> **Tóm gọn 1 câu:** Dùng `WeakMap` làm cache để kết quả tự dọn theo object, thay vì phải tay không xóa cache.

## [WeakSet](#weakset)

Mục này giới thiệu "anh em" của `WeakMap`: `WeakSet`, dùng để đánh dấu object thay vì lưu dữ liệu.

[`WeakSet`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet) behave similarly:

- Nó analogous với `Set`, nhưng chúng ta chỉ có thể add objects vào `WeakSet` (không nhận primitives).
- Một object tồn tại trong set trong khi nó còn reachable từ chỗ khác.
- Giống `Set`, nó hỗ trợ [`add`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/add), [`has`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/has) và [`delete`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Weakset/delete), nhưng không có `size`, `keys()` và không có iterations.

Being "weak", nó cũng serve như additional storage. Nhưng không phải cho arbitrary data, mà cho các fact dạng "yes/no". Membership trong `WeakSet` có thể nói lên điều gì đó về object.

Ví dụ, chúng ta có thể add users vào `WeakSet` để keep track những ai đã visited site:

```
let visitedSet = new WeakSet();

let john = { name: "John" };
let pete = { name: "Pete" };
let mary = { name: "Mary" };

visitedSet.add(john); // John đã visited chúng ta
visitedSet.add(pete); // Sau đó Pete
visitedSet.add(john); // John một lần nữa

// visitedSet có 2 users giờ

// check nếu John đã visited?
alert(visitedSet.has(john)); // true

// check nếu Mary đã visited?
alert(visitedSet.has(mary)); // false

john = null;

// visitedSet sẽ được cleaned tự động
```

Limitation notable nhất của `WeakMap` và `WeakSet` là không có iterations, và không thể get toàn bộ current content. Điều đó có vẻ inconvenient, nhưng không cản trở `WeakMap/WeakSet` doing main job — làm "additional" storage cho objects được stored/managed ở chỗ khác.

> **Tóm gọn 1 câu:** `WeakSet` giống `Set` nhưng chỉ nhận object, dùng để đánh dấu "có/không" và tự xóa dấu khi object bị dọn khỏi bộ nhớ.

## [Tổng kết](#summary)

Phần này gói lại toàn bộ ý chính về `WeakMap` và `WeakSet` để bạn dễ nhớ.

[`WeakMap`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakMap) là `Map`-like collection mà chỉ nhận objects làm keys, và removes cặp key–value một khi key become inaccessible bởi các cách khác.

[`WeakSet`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet) là `Set`-like collection mà chỉ store objects, và removes chúng một khi chúng become inaccessible bởi các cách khác.

Main advantages: chúng giữ weak references đến objects, nên garbage collector có thể removes chúng dễ dàng.

Cái giá phải trả là không có support cho `clear`, `size`, `keys`, `values`…

`WeakMap` và `WeakSet` được dùng như "secondary" data structures, bổ sung cho "primary" object storage. Một khi object bị removed khỏi primary storage, nếu nó chỉ còn là key của `WeakMap` hoặc nằm trong một `WeakSet`, nó sẽ được cleaned up tự động.

> **Tóm gọn 1 câu:** WeakMap/WeakSet là nơi lưu "phụ" cho object: object sống thì dữ liệu còn, object mất thì dữ liệu tự bay theo.

---

---

## Các bài tập

## [Các bài tập](#tasks)

### [Store "unread" flags](#store-unread-flags)

mức độ quan trọng: 5

Có một array chứa các messages:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];
```

Code của bạn có thể access array này, nhưng messages được managed bởi code của người khác. Họ thường xuyên thêm messages mới và xóa messages cũ. Bạn không biết chính xác moments điều đó xảy ra.

Câu hỏi: cấu trúc data nào dùng để store information "message đã được đọc chưa"? Structure phải trả lời được "đã được đọc chưa?" cho một message object bất kỳ.

P.S. Khi message bị removed khỏi `messages`, nó cũng nên disappear khỏi structure của bạn.

P.P.S. Không được modify message objects hay thêm properties của chúng ta vào chúng. Vì chúng được managed bởi code của người khác, làm vậy có thể lead đến hậu quả xấu.

lời giải

Ý tưởng: dùng `WeakSet` để đánh dấu các messages đã đọc — giống gói vé xem phim vào túi, vé mất khi phim hết mà không ai phải dọn.

Hãy store read messages trong `WeakSet`:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

let readMessages = new WeakSet();

// hai messages đã được read
readMessages.add(messages[0]);
readMessages.add(messages[1]);
// readMessages có 2 elements

// ...hãy đọc lại first message!
readMessages.add(messages[0]);
// readMessages vẫn có 2 unique elements

// answer: message[0] đã được read chưa?
alert("Read message 0: " + readMessages.has(messages[0])); // true

messages.shift();
// giờ readMessages có 1 element (technically memory có thể được cleaned sau)
```

`WeakSet` cho phép lưu một set các messages và check existence dễ dàng.

Nó cleans up itself tự động. Tradeoff: chúng ta không thể iterate qua nó, không thể get "all read messages" trực tiếp. Nhưng có thể làm điều đó bằng cách iterate qua tất cả messages rồi filter những cái nằm trong set.

Một solution khác: add một property như `message.isRead=true` vào message sau khi được read. Message objects được managed bởi code khác, nên cách này nói chung discouraged. Ta có thể dùng symbolic property để avoid conflicts.

Như thế này:

```
// symbolic property chỉ được known bởi code của chúng ta
let isRead = Symbol("isRead");
messages[0][isRead] = true;
```

Giờ third-party code có lẽ sẽ không see extra property của chúng ta.

Symbols làm giảm probability của problems, nhưng dùng `WeakSet` vẫn better về mặt kiến trúc.

> **Tóm gọn 1 câu:** Dùng `WeakSet` để đánh dấu message "đã đọc": không đụng vào object người khác, và dấu tự biến mất khi message bị xóa.

### [Store read dates](#store-read-dates)

mức độ quan trọng: 5

Mục này nâng bài trước lên một bậc: không chỉ nhớ "đã đọc chưa", mà còn nhớ "đọc lúc nào".

Có một array của messages như trong [previous task](/task/recipients-read). Situation tương tự.

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];
```

Question giờ là: cấu trúc data nào dùng để store information "khi message được read?".

Trong previous task, chúng ta chỉ need để store fact "yes/no". Giờ cần store date, và nó chỉ nên remain trong memory cho đến khi message bị garbage collected.

P.S. Dates có thể được lưu như objects của built-in `Date` class, mà chúng ta sẽ cover sau.

lời giải

Để store một date, chúng ta có thể dùng `WeakMap`:

```
let messages = [
  {text: "Hello", from: "John"},
  {text: "How goes?", from: "John"},
  {text: "See you soon", from: "Alice"}
];

let readMap = new WeakMap();

readMap.set(messages[0], new Date(2017, 1, 1));
// Date object chúng ta sẽ study sau
```

> **Tóm gọn 1 câu:** Dùng `WeakMap` với object làm key và `Date` làm value để lưu thời điểm đọc, tự dọn cùng message.
