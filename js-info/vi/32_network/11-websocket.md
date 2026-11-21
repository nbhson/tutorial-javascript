# WebSocket

> Source: [https://javascript.info/websocket](https://javascript.info/websocket)

<!-- fetched: 2026-09-14 -->

Giao thức `WebSocket`, mô tả trong đặc tả [RFC 6455](https://datatracker.ietf.org/doc/html/rfc6455), cho phép trình duyệt và server trao đổi dữ liệu qua một kết nối "dây telephone" không ngắt. Dữ liệu chạy cả hai chiều theo từng "gói", không cần ngắt kết nối hay phát thêm các HTTP-request mới.

WebSocket đặc biệt hợp với các dịch vụ cần trao đổi dữ liệu liên tục, ví dụ game online, hệ thống giao dịch thời gian thực, v.v.

## [A simple example](#a-simple-example)

Để mở kết nối websocket, chúng ta tạo `new WebSocket` với giao thức đặc biệt `ws` trong url:

```
let socket = new WebSocket("ws://javascript.info");
```

Ngoài ra còn có giao thức mã hóa `wss://`. Nó giống "bản HTTPS" của websocket.

Always prefer `wss://`

Giao thức `wss://` không chỉ mã hóa mà còn đáng tin hơn.

Vì sao? Dữ liệu `ws://` không được mã hóa, ai đi ngang cũng đọc được. Proxy server cũ không biết WebSocket, chúng thấy header "lạ lạ" là cắt kết nối.

Còn `wss://` là WebSocket chạy trên TLS (giống HTTPS là HTTP trên TLS): dữ liệu được khóa ở nơi gửi và mở ở nơi nhận. Gói tin đi qua proxy dưới dạng mật mã, chúng không đọc được bên trong nên để yên cho đi qua.

Sau khi socket được tạo, chúng ta lắng nghe các sự kiện trên nó. Có tất cả 4 sự kiện:

- **`open`** – kết nối đã thiết lập xong,
- **`message`** – nhận được dữ liệu,
- **`error`** – lỗi websocket,
- **`close`** – kết nối đã đóng.

…Còn nếu muốn gửi gì đó, `socket.send(data)` sẽ lo việc đó.

Đây là ví dụ:

```
let socket = new WebSocket("wss://javascript.info/article/websocket/demo/hello");

socket.onopen = function(e) {
  alert("[open] Connection established");
  alert("Sending to server");
  socket.send("My name is John");
};

socket.onmessage = function(event) {
  alert(`[message] Data received from server: ${event.data}`);
};

socket.onclose = function(event) {
  if (event.wasClean) {
    alert(`[close] Connection closed cleanly, code=${event.code} reason=${event.reason}`);
  } else {
    // e.g. server process killed or network down
    // event.code is usually 1006 in this case
    alert('[close] Connection died');
  }
};

socket.onerror = function(error) {
  alert(`[error]`);
};
```

Để minh họa, có một server nhỏ [server.js](/article/websocket/demo/server.js) viết bằng Node.js đang chạy cho ví dụ trên. Nó trả lời "Hello from server, John", đợi 5 giây rồi đóng kết nối.

Vậy là bạn sẽ thấy các sự kiện `open` → `message` → `close`.

Đó là tất cả, chúng ta đã nói chuyện được bằng WebSocket. Đơn giản chứ?

Giờ hãy nói sâu hơn.

> **Tóm gọn 1 câu:** tạo `new WebSocket(url)`, lắng nghe 4 sự kiện `open/message/error/close`, và gửi dữ liệu bằng `socket.send(data)`.

## [Opening a websocket](#opening-a-websocket)

Phần này cho biết kết nối WebSocket thực ra được thiết lập thế nào — biết điều đó giúp bạn hiểu vì sao một số proxy chặn được và cách server "bật công tắc".

Khi `new WebSocket(url)` được tạo, nó bắt đầu kết nối ngay lập tức.

Trong lúc kết nối, trình duyệt (qua các header) hỏi server: "Bạn có hỗ trợ WebSocket không?" Nếu server trả lời "có", cuộc trò chuyện tiếp tục bằng giao thức WebSocket — không phải HTTP nữa.

![](/article/websocket/websocket-handshake.svg)

Here’s an example of browser headers for a request made by `new WebSocket("wss://javascript.info/chat")`.

```
GET /chat
Host: javascript.info
Origin: https://javascript.info
Connection: Upgrade
Upgrade: websocket
Sec-WebSocket-Key: Iv8io/9s+lYFgZWcXczP8Q==
Sec-WebSocket-Version: 13
```

- `Origin` – nguồn gốc của trang client, ví dụ `https://javascript.info`. Đối tượng WebSocket vốn là cross-origin, không có header giới hạn đặc biệt nào. Server cũ cũng không xử lý nổi WebSocket nên không vấn đề tương thích. Nhưng header `Origin` vẫn quan trọng: nhờ nó server quyết định có "nói chuyện" WebSocket với website này hay không.
- `Connection: Upgrade` – tín hiệu cho biết client muốn đổi giao thức.
- `Upgrade: websocket` – giao thức được yêu cầu là "websocket".
- `Sec-WebSocket-Key` – một khóa ngẫu nhiên do trình duyệt tạo, dùng để xác nhận server thực sự hỗ trợ WebSocket. Nó ngẫu nhiên để proxy không cache được các giao tiếp sau đó.
- `Sec-WebSocket-Version` – phiên bản giao thức WebSocket, hiện tại là 13.

WebSocket handshake can’t be emulated

Chúng ta không thể dùng `XMLHttpRequest` hay `fetch` để gửi loại HTTP-request này, vì JavaScript không được phép đặt các header đó.

Nếu server đồng ý chuyển sang WebSocket, nó phải gửi phản hồi mã 101:

```
101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: hsBlbuDTkk24srzEOTBUlZAlC2g=
```

Here `Sec-WebSocket-Accept` is `Sec-WebSocket-Key`, recoded using a special algorithm. Upon seeing it, the browser understands that the server really does support the WebSocket protocol.

Ở đây `Sec-WebSocket-Accept` chính là `Sec-WebSocket-Key` được mã hóa lại bằng một thuật toán đặc biệt. Thấy nó, trình duyệt hiểu rằng server thực sự hỗ trợ WebSocket.

Sau đó, dữ liệu được truyền bằng giao thức WebSocket — ta sẽ xem cấu trúc của nó ("frame") ngay sau đây. Đó không còn là HTTP gì cả.

### [Extensions and subprotocols](#extensions-and-subprotocols)

Phần này giải thích hai header tùy chọn cho trình duyệt và server "thỏa thuận" thêm tính năng và định dạng dữ liệu trước khi bắt đầu.

Có thể có thêm các header `Sec-WebSocket-Extensions` và `Sec-WebSocket-Protocol` mô tả extensions và subprotocols.

Ví dụ:

- `Sec-WebSocket-Extensions: deflate-frame` nghĩa là trình duyệt hỗ trợ nén dữ liệu. Extension là tính năng mở rộng liên quan đến việc truyền dữ liệu. Header `Sec-WebSocket-Extensions` do trình duyệt tự gửi, kèm danh sách extension nó hỗ trợ.
- `Sec-WebSocket-Protocol: soap, wamp` nghĩa là chúng ta muốn gửi không phải dữ liệu tùy ý, mà dữ liệu theo giao thức [SOAP](https://en.wikipedia.org/wiki/SOAP) hoặc WAMP ("The WebSocket Application Messaging Protocol"). Các subprotocol WebSocket được đăng ký trong [danh mục IANA](https://www.iana.org/assignments/websocket/websocket.xml). Header này mô tả định dạng dữ liệu mà chúng ta sẽ dùng.

  Header tùy chọn này được đặt qua tham số thứ hai của `new WebSocket`. Đó là mảng các subprotocol, ví dụ khi muốn dùng SOAP hoặc WAMP:

  ```
  let socket = new WebSocket("wss://javascript.info/chat", ["soap", "wamp"]);
  ```

Server phải trả lời bằng danh sách các protocol và extension mà nó đồng ý dùng.

Ví dụ, yêu cầu:

```
GET /chat
Host: javascript.info
Upgrade: websocket
Connection: Upgrade
Origin: https://javascript.info
Sec-WebSocket-Key: Iv8io/9s+lYFgZWcXczP8Q==
Sec-WebSocket-Version: 13
Sec-WebSocket-Extensions: deflate-frame
Sec-WebSocket-Protocol: soap, wamp
```

Response:

```
101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: hsBlbuDTkk24srzEOTBUlZAlC2g=
Sec-WebSocket-Extensions: deflate-frame
Sec-WebSocket-Protocol: soap
```

Ở đây server trả lời rằng nó hỗ trợ extension "deflate-frame", và trong số các subprotocol được yêu cầu thì chỉ hỗ trợ SOAP.

> **Tóm gọn 1 câu:** hai header tùy chọn giúp hai bên thỏa thuận trước về tính năng mở rộng (nén dữ liệu...) và định dạng dữ liệu (SOAP, WAMP...).

## [Data transfer](#data-transfer)

WebSocket giao tiếp bằng các "frame" — những mảnh dữ liệu có thể gửi từ bất kỳ bên nào, gồm vài loại:

- “text frames” – chứa dữ liệu văn bản mà các bên gửi cho nhau.
- “binary data frames” – chứa dữ liệu nhị phân mà các bên gửi cho nhau.
- “ping/pong frames” dùng để kiểm tra kết nối, do server gửi, trình duyệt tự động trả lời.
- còn có “connection close frame” và vài frame dịch vụ khác.

Trong trình duyệt, chúng ta chỉ trực tiếp làm việc với frame văn bản hoặc nhị phân.

**Phương thức `WebSocket .send()` có thể gửi dữ liệu dạng văn bản hoặc nhị phân.**

Lời gọi `socket.send(body)` chấp nhận `body` là chuỗi hoặc định dạng nhị phân, gồm `Blob`, `ArrayBuffer`, v.v. Không cần cấu hình gì: cứ gửi thoải mái.

**Khi nhận dữ liệu, văn bản luôn đến dưới dạng chuỗi. Với dữ liệu nhị phân, ta có thể chọn giữa `Blob` và `ArrayBuffer`.**

Việc chọn được đặt qua thuộc tính `socket.binaryType`, mặc định là `"blob"`, nên dữ liệu nhị phân đến dưới dạng đối tượng `Blob`.

[Blob](/blob) là đối tượng nhị phân cấp cao, dùng thẳng với `<a>`, `<img>` và các thẻ khác, nên đó là lựa chọn mặc định hợp lý. Nhưng nếu cần xử lý nhị phân, đụng đến từng byte dữ liệu, ta đổi sang `"arraybuffer"`:

```
socket.binaryType = "arraybuffer";
socket.onmessage = (event) => {
  // event.data is either a string (if text) or arraybuffer (if binary)
};
```

> **Tóm gọn 1 câu:** gửi thì tự do giữa chuỗi và nhị phân, còn nhận về thì chữ là chuỗi, còn nhị phân là `Blob` hoặc `ArrayBuffer` tùy `socket.binaryType`.

## [Rate limiting](#rate-limiting)

Mục này nói về việc gửi dữ liệu nhanh hơn mạng kịp chuyển — và cách đo xem bao nhiêu dữ liệu còn "kẹt" trong hàng chờ.

Hãy tưởng tượng ứng dụng của chúng ta sinh ra rất nhiều dữ liệu cần gửi. Nhưng người dùng đang dùng mạng chậm, có thể là 3G ngoài vùng ven.

Chúng ta có thể gọi `socket.send(data)` liên tục. Nhưng dữ liệu sẽ được xếp vào bộ đệm (như hàng chờ ở quầy) và chỉ rời đi nhanh tùy tốc độ mạng.

Thuộc tính `socket.bufferedAmount` cho biết hiện còn bao nhiêu byte đang nằm trong hàng chờ, đợi được gửi đi qua mạng.

Dựa vào đó, ta biết socket có thực sự rảnh để gửi thêm hay không.

```
// every 100ms examine the socket and send more data
// only if all the existing data was sent out
setInterval(() => {
  if (socket.bufferedAmount == 0) {
    socket.send(moreData());
  }
}, 100);
```

> **Tóm gọn 1 câu:** kiểm tra `socket.bufferedAmount` trước khi gửi thêm — bằng 0 nghĩa là hàng chờ đã rỗng, gửi được.

## [Connection close](#connection-close)

Mục này nói về cách hai bên "gác máy" một cách lịch sự, kèm mã lý do để bên kia hiểu chuyện gì xảy ra.

Bình thường, khi một bên muốn đóng kết nối (trình duyệt và server có quyền ngang nhau), nó gửi một "connection close frame" kèm mã số và lời lý do bằng chữ.

The method for that is:

```
socket.close([code], [reason]);
```

- `code` là mã đóng kết nối đặc biệt của WebSocket (tùy chọn)
- `reason` là chuỗi mô tả lý do đóng (tùy chọn)

Khi đó, bên kia nhận được mã và lý do trong trình xử lý sự kiện `close`, ví dụ:

```
// closing party:
socket.close(1000, "Work complete");

// the other party
socket.onclose = event => {
  // event.code === 1000
  // event.reason === "Work complete"
  // event.wasClean === true (clean close)
};
```

Các mã hay gặp nhất:

- `1000` – mã mặc định, đóng bình thường (dùng khi không cung cấp `code`),
- `1006` – không thể đặt mã này bằng tay, nó báo hiệu kết nối bị mất (không có close frame).

Còn có các mã khác như:

- `1001` – bên kia sắp rời đi, ví dụ server sắp tắt, hoặc trình duyệt rời trang,
- `1009` – tin nhắn quá lớn để xử lý,
- `1011` – lỗi ngoài dự kiến trên server,
- …v.v.

Danh sách đầy đủ nằm trong [RFC6455, §7.4.1](https://tools.ietf.org/html/rfc6455#section-7.4.1).

Mã WebSocket giống mã HTTP ở kiểu cách nhưng khác nội dung. Đặc biệt, các mã nhỏ hơn `1000` được để dành, nếu cố đặt sẽ báo lỗi.

```
// in case connection is broken
socket.onclose = event => {
  // event.code === 1006
  // event.reason === ""
  // event.wasClean === false (no closing frame)
};
```

> **Tóm gọn 1 câu:** `socket.close(code, reason)` là cách "gác máy lịch sự", và bên kia đọc được mã cùng lý do qua sự kiện `close`.

## [Connection state](#connection-state)

Mục này cho biết cách hỏi socket đang ở trạng thái nào — vừa mới gọi, đang nói chuyện, hay đã gác máy.

Để lấy trạng thái kết nối, có thêm thuộc tính `socket.readyState` với các giá trị:

- **`0`** – “CONNECTING”: the connection has not yet been established,
- **`1`** – “OPEN”: communicating,
- **`2`** – “CLOSING”: the connection is closing,
- **`3`** – “CLOSED”: kết nối đã đóng.

> **Tóm gọn 1 câu:** `socket.readyState` trả về 0–3: CONNECTING, OPEN, CLOSING, CLOSED.

## [Chat example](#chat-example)

Mục này ghép tất cả lại thành một ví dụ chat hoàn chỉnh: client dùng WebSocket API của trình duyệt, server dùng module WebSocket của Node.js <https://github.com/websockets/ws>. Trọng tâm nằm ở phía client, nhưng phía server cũng rất gọn.

HTML: chúng ta cần một `<form>` để gửi tin nhắn và một `<div>` cho tin nhắn đến:

```
<!-- message form -->
<form name="publish">
  <input type="text" name="message">
  <input type="submit" value="Send">
</form>

<!-- div with messages -->
<div id="messages"></div>
```

Từ phía JavaScript, chúng ta cần ba thứ:

1. Mở kết nối.
2. Khi form được submit – `socket.send(message)` gửi tin nhắn.
3. Khi có tin nhắn đến – thêm nó vào `div#messages`.

Đây là mã:

```
let socket = new WebSocket("wss://javascript.info/article/websocket/chat/ws");

// send message from the form
document.forms.publish.onsubmit = function() {
  let outgoingMessage = this.message.value;

  socket.send(outgoingMessage);
  return false;
};

// message received - show the message in div#messages
socket.onmessage = function(event) {
  let message = event.data;

  let messageElem = document.createElement('div');
  messageElem.textContent = message;
  document.getElementById('messages').prepend(messageElem);
}
```

Server-side code is a little bit beyond our scope. Here we’ll use Node.js, but you don’t have to. Other platforms also have their means to work with WebSocket.

Mã phía server hơi vượt phạm vi bài này. Ở đây ta dùng Node.js, nhưng không bắt buộc. Các nền tảng khác cũng có cách làm việc với WebSocket riêng.

Thuật toán phía server sẽ là:

1. Create `clients = new Set()` – a set of sockets.
2. For each accepted websocket, add it to the set `clients.add(socket)` and set `message` event listener to get its messages.
3. When a message is received: iterate over clients and send it to everyone.
4. When a connection is closed: `clients.delete(socket)`.

```
const ws = new require('ws');
const wss = new ws.Server({noServer: true});

const clients = new Set();

http.createServer((req, res) => {
  // here we only handle websocket connections
  // in real project we'd have some other code here to handle non-websocket requests
  wss.handleUpgrade(req, req.socket, Buffer.alloc(0), onSocketConnect);
});

function onSocketConnect(ws) {
  clients.add(ws);

  ws.on('message', function(message) {
    message = message.slice(0, 50); // max message length will be 50

    for(let client of clients) {
      client.send(message);
    }
  });

  ws.on('close', function() {
    clients.delete(ws);
  });
}
```

Đây là ví dụ chạy được:

Bạn cũng có thể tải nó về (nút ở góc trên bên phải của iframe) rồi chạy tại chỗ. Chỉ cần nhớ cài [Node.js](https://nodejs.org/en/) và `npm install ws` trước khi chạy.

> **Tóm gọn 1 câu:** một chat WebSocket chỉ gồm ba bước phía client — mở kết nối, gửi khi submit form, và hiển thị tin nhắn đến.

## [Summary](#summary)

WebSocket là cách hiện đại để giữ kết nối liên tục giữa trình duyệt và server.

- WebSockets không có giới hạn cross-origin.
- Trình duyệt hỗ trợ rất tốt.
- Gửi/nhận được cả chuỗi lẫn dữ liệu nhị phân.

API rất đơn giản.

Methods:

- `socket.send(data)`,
- `socket.close([code], [reason])`.

Events:

- `open`,
- `message`,
- `error`,
- `close`.

WebSocket tự thân không có cơ chế kết nối lại, xác thực và nhiều cơ chế cấp cao khác. Vì vậy có các thư viện client/server đảm nhiệm việc đó, hoặc bạn có thể tự viết.

Đôi khi, để tích hợp WebSocket vào dự án hiện có, người ta chạy một WebSocket server song song với HTTP-server chính, và cả hai dùng chung một cơ sở dữ liệu. Request WebSocket đi vào `wss://ws.site.com` — subdomain dẫn tới WebSocket server, còn `https://site.com` đi vào HTTP-server chính.

Dĩ nhiên, các cách tích hợp khác cũng hoàn toàn khả thi.

> **Tóm gọn 1 câu:** WebSocket giữ một kết nối hai chiều liên tục với API tối giản, nhưng tự bạn phải lo kết nối lại, xác thực và các cơ chế cấp cao khác.