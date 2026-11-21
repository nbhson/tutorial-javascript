# Long polling

> Source: [https://javascript.info/long-polling](https://javascript.info/long-polling)

<!-- fetched: 2026-09-14 -->

Mục này trả lời câu hỏi: làm sao để server chủ động "báo tin" cho trình duyệt mà không cần công nghệ đặc biệt nào?

Long polling là cách đơn giản nhất để giữ kết nối liên tục với server, mà không cần giao thức riêng như WebSocket hay Server Sent Events.

Cách này rất dễ cài đặt, và trong nhiều trường hợp là đủ dùng.

## [Regular Polling](#regular-polling)

Mục này trình bày cách "hỏi thăm" server theo kiểu cũ, để thấy vì sao cần cách tốt hơn.

Cách đơn giản nhất để nhận tin mới từ server là hỏi định kỳ — "polling". Nghĩa là cứ đều đặn gửi request lên server: "Tôi đây, có tin gì cho tôi không?". Ví dụ, mỗi 10 giây một lần.

Server trả lời hai việc: ghi nhớ là client đang online, rồi gửi gói tin nhắn tích lũy được đến lúc đó.

Cách này chạy được, nhưng có hai nhược điểm:

1. Tin nhắn đến trễ tối đa 10 giây (khoảng cách giữa các lần hỏi). Giống như bạn cứ 10 phút mới xuống hòm thư một lần — thư có sớm cũng phải chờ.
2. Dù không có tin, server vẫn bị "dội bom" request mỗi 10 giây, kể cả khi người dùng đã chuyển đi chỗ khác hoặc ngủ mất. Về hiệu năng, đây là gánh nặng không nhỏ.

Với dịch vụ rất nhỏ thì cách này còn chấp nhận được, nhưng nhìn chung cần cải tiến.

> **Tóm gọn 1 câu:** Polling thông thường là cứ định kỳ hỏi server — dễ làm nhưng tin đến trễ và server phải gánh vô số request thừa.

## [Long polling](#long-polling)

Mục này giới thiệu cách làm tốt hơn: hỏi một lần, rồi chờ server trả lời khi có tin.

"Long polling" là cách hỏi server hiệu quả hơn nhiều.

Nó cũng rất dễ cài đặt, và đưa tin nhắn đến tức thì.

Luồng hoạt động:

1. Trình duyệt gửi một request lên server.
2. Server không đóng kết nối cho đến khi có tin nhắn để gửi.
3. Khi tin nhắn xuất hiện – server trả lời request bằng tin nhắn đó.
4. Trình duyệt lập tức gửi một request mới.

Tình huống "trình duyệt đã gửi request và giữ một kết nối đang chờ với server" là trạng thái chuẩn của cách này. Chỉ khi tin nhắn được giao, kết nối mới đóng và thiết lập lại.

![](/article/long-polling/long-polling.svg)

Nếu kết nối đứt, ví dụ do lỗi mạng, trình duyệt lập tức gửi request mới.

Đây là bản phác thảo hàm `subscribe` phía client, dùng cho các request "dài":

```
async function subscribe() {
  let response = await fetch("/subscribe");

  if (response.status == 502) {
    // Status 502 is a connection timeout error,
    // may happen when the connection was pending for too long,
    // and the remote server or a proxy closed it
    // let's reconnect
    await subscribe();
  } else if (response.status != 200) {
    // An error - let's show it
    showMessage(response.statusText);
    // Reconnect in one second
    await new Promise(resolve => setTimeout(resolve, 1000));
    await subscribe();
  } else {
    // Get and show the message
    let message = await response.text();
    showMessage(message);
    // Call subscribe() again to get the next message
    await subscribe();
  }
}

subscribe();
```

Như bạn thấy, hàm `subscribe` gọi fetch, chờ phản hồi, xử lý nó rồi tự gọi lại chính mình.

**Server phải chịu nổi nhiều kết nối đang chờ**

Phần này nói về điều kiện cần ở phía server.

Kiến trúc server phải làm việc tốt với nhiều kết nối đang chờ.

Một số kiến trúc server chạy một process cho mỗi kết nối, tức là bao nhiêu kết nối thì bấy nhiêu process, mà mỗi process ngốn khá nhiều bộ nhớ. Quá nhiều kết nối sẽ ngốn cạn bộ nhớ.

Điều này hay gặp ở backend viết bằng PHP hay Ruby.

Server viết bằng Node.js thường không vướng chuyện này.

Nói thêm: đó không phải lỗi của ngôn ngữ. Hầu hết ngôn ngữ hiện đại, kể cả PHP và Ruby, đều viết được backend chuẩn. Chỉ cần chắc chắn kiến trúc server của bạn chịu nổi nhiều kết nối đồng thời.

> **Tóm gọn 1 câu:** Long polling là "gọi điện để máy ngoài ấy nhấc máy khi có tin" — gửi một request, giữ kết nối chờ, nhận tin xong gọi lại ngay.

## [Demo: a chat](#demo-a-chat)

Mục này là một demo hoàn chỉnh: chat nhiều người bằng long polling, bạn tải về chạy thử được.

Đây là một chat demo; bạn cũng có thể tải về chạy tại máy (nếu quen Node.js và biết cài module):

Result

browser.js

server.js

index.html

```
// Sending messages, a simple POST
function PublishForm(form, url) {

  function sendMessage(message) {
    fetch(url, {
      method: 'POST',
      body: message
    });
  }

  form.onsubmit = function() {
    let message = form.message.value;
    if (message) {
      form.message.value = '';
      sendMessage(message);
    }
    return false;
  };
}

// Receiving messages with long polling
function SubscribePane(elem, url) {

  function showMessage(message) {
    let messageElem = document.createElement('div');
    messageElem.append(message);
    elem.append(messageElem);
  }

  async function subscribe() {
    let response = await fetch(url);

    if (response.status == 502) {
      // Connection timeout
      // happens when the connection was pending for too long
      // let's reconnect
      await subscribe();
    } else if (response.status != 200) {
      // Show Error
      showMessage(response.statusText);
      // Reconnect in one second
      await new Promise(resolve => setTimeout(resolve, 1000));
      await subscribe();
    } else {
      // Got message
      let message = await response.text();
      showMessage(message);
      await subscribe();
    }
  }

  subscribe();

}
```

```
let http = require('http');
let url = require('url');
let querystring = require('querystring');
let static = require('node-static');

let fileServer = new static.Server('.');

let subscribers = Object.create(null);

function onSubscribe(req, res) {
  let id = Math.random();

  res.setHeader('Content-Type', 'text/plain;charset=utf-8');
  res.setHeader("Cache-Control", "no-cache, must-revalidate");

  subscribers[id] = res;

  req.on('close', function() {
    delete subscribers[id];
  });

}

function publish(message) {

  for (let id in subscribers) {
    let res = subscribers[id];
    res.end(message);
  }

  subscribers = Object.create(null);
}

function accept(req, res) {
  let urlParsed = url.parse(req.url, true);

  // new client wants messages
  if (urlParsed.pathname == '/subscribe') {
    onSubscribe(req, res);
    return;
  }

  // sending a message
  if (urlParsed.pathname == '/publish' && req.method == 'POST') {
    // accept POST
    req.setEncoding('utf8');
    let message = '';
    req.on('data', function(chunk) {
      message += chunk;
    }).on('end', function() {
      publish(message); // publish it to everyone
      res.end("ok");
    });

    return;
  }

  // the rest is static
  fileServer.serve(req, res);

}

function close() {
  for (let id in subscribers) {
    let res = subscribers[id];
    res.end();
  }
}

// -----------------------------------

if (!module.parent) {
  http.createServer(accept).listen(8080);
  console.log('Server running on port 8080');
} else {
  exports.accept = accept;

  if (process.send) {
     process.on('message', (msg) => {
       if (msg === 'shutdown') {
         close();
       }
     });
  }

  process.on('SIGINT', close);
}
```

```
<!DOCTYPE html>
<script src="browser.js"></script>

All visitors of this page will see messages of each other.

<form name="publish">
  <input type="text" name="message" />
  <input type="submit" value="Send" />
</form>

<div id="subscribe">
</div>

<script>
  new PublishForm(document.forms.publish, 'publish');
  // random url parameter to avoid any caching issues
  new SubscribePane(document.getElementById('subscribe'), 'subscribe?random=' + Math.random());
</script>
```

Phần trình duyệt nằm trong `browser.js`.

> **Tóm gọn 1 câu:** Demo chat gồm ba phần: gửi tin bằng POST, nhận tin bằng long polling, và một trang HTML nhỏ — đủ để chạy thử ngay.

## [Area of usage](#area-of-usage)

Mục này cho biết long polling hợp với tình huống nào, và khi nào nên chuyển sang công cụ khác.

Long polling phát huy tốt nhất khi tin nhắn hiếm hoi.

Nếu tin nhắn đến dồn dập, biểu đồ request–phản hồi ở trên sẽ trở nên răng cưa như cưa gỗ.

Mỗi tin nhắn là một request riêng, kèm headers, chi phí xác thực, v.v. — giống như gửi từng tờ giấy nhớ bằng mỗi chuyến taxi một lần, tốn kém vô cùng.

Trong trường hợp đó, nên chọn cách khác, ví dụ [Websocket](/websocket) hoặc [Server Sent Events](/server-sent-events).

> **Tóm gọn 1 câu:** Dùng long polling khi tin nhắn ít và thưa; tin nhắn dồn dập thì chuyển sang WebSocket hoặc Server Sent Events.
