# Bộ quan sát thay đổi (Mutation observer)

> Source: [https://javascript.info/mutation-observer](https://javascript.info/mutation-observer)

<!-- fetched: 2026-09-14 -->

`MutationObserver` là gì? Hãy tưởng tượng nó như một camera an ninh gắn trước cửa nhà — camera là một DOM element. Camera không làm gì cả, chỉ đứng nhìn. Nhưng cứ có ai đi ngang (element bị thay đổi), nó lập tức gọi điện báo bạn (chạy callback).

`MutationObserver` là một built-in object làm đúng việc đó: quan sát DOM element và fire callback khi phát hiện thay đổi.

Chúng ta sẽ xem syntax trước, rồi làm một ví dụ thật để thấy nó hữu ích ở đâu.

## [Syntax](#syntax)

Mục này chỉ cho bạn cách "lắp camera": tạo observer, gắn vào node, và chọn loại thay đổi muốn nghe báo.

`MutationObserver` dễ dùng lắm.

Bước 1 — tạo observer kèm callback-function. Callback chính là "người nhận cuộc gọi" từ camera:

```
let observer = new MutationObserver(callback);
```

Bước 2 — gắn observer vào một DOM node:

```
observer.observe(node, config);
```

`config` là một object với các boolean options — cứ hiểu mỗi option là một công tắc chọn "loại thay đổi nào cần báo":

- `childList` – thay đổi trong children trực tiếp của `node`,
- `subtree` – trong tất cả descendants của `node`,
- `attributes` – attributes của `node`,
- `attributeFilter` – một mảng các tên attribute, để chỉ quan sát những cái được chọn.
- `characterData` – liệu có quan sát `node.data` (nội dung text) hay không,

Một số options khác:

- `attributeOldValue` – nếu `true`, truyền cả giá trị cũ và mới của attribute vào callback (xem bên dưới), nếu không thì chỉ truyền giá trị mới (cần option `attributes`),
- `characterDataOldValue` – nếu `true`, truyền cả giá trị cũ và mới của `node.data` vào callback (xem bên dưới), nếu không thì chỉ truyền giá trị mới (cần option `characterData`).

Sau đó, cứ có thay đổi là `callback` được thực thi. Các thay đổi nằm trong argument đầu tiên, dạng danh sách object [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord). Observer là argument thứ hai.

Hãy xem [MutationRecord](https://dom.spec.whatwg.org/#mutationrecord) như một "biên bản ghi hiện trường": mỗi record kể lại đúng một lần thay đổi. Các object này có properties:

- `type` – kiểu mutation, một trong
  - `"attributes"`: attribute đã bị sửa đổi
  - `"characterData"`: data đã bị sửa đổi, dùng cho text nodes,
  - `"childList"`: các child elements được thêm/bỏ,
- `target` – nơi xảy ra thay đổi: một element cho `"attributes"`, hoặc text node cho `"characterData"`, hoặc một element cho mutation `"childList"`,
- `addedNodes/removedNodes` – các nodes đã được thêm/bỏ,
- `previousSibling/nextSibling` – anh em trước và sau của các nodes được thêm/bỏ,
- `attributeName/attributeNamespace` – tên/namespace (cho XML) của attribute bị thay đổi,
- `oldValue` – giá trị trước đó, chỉ cho attribute hoặc text changes, nếu option tương ứng được đặt `attributeOldValue`/`characterDataOldValue`.

Ví dụ, đây là một `<div>` với attribute `contentEditable`. Attribute đó cho phép chúng ta focus vào nó và chỉnh sửa. Giống như bật chế độ "gõ trực tiếp lên tờ giấy":

```
<div contentEditable id="elem">Nhấn và <b>chỉnh sửa</b>, vui lòng</div>

<script>
let observer = new MutationObserver(mutationRecords => {
  console.log(mutationRecords); // console.log(các thay đổi)
});

// quan sát mọi thứ trừ attributes
observer.observe(elem, {
  childList: true, // quan sát direct children
  subtree: true, // và các descendants thấp hơn nữa
  characterDataOldValue: true // truyền data cũ vào callback
});
</script>
```

Nếu chúng ta chạy code này trong trình duyệt, focus vào `<div>`, rồi thay đổi text bên trong `<b>chỉnh sửa</b>`, `console.log` sẽ hiển thị một mutation:

```
mutationRecords = [{
  type: "characterData",
  oldValue: "chỉnh sửa",
  target: <text node>,
  // các properties khác trống
}];
```

Nếu bạn làm hành động chỉnh sửa phức tạp hơn — ví dụ xóa cả `<b>chỉnh sửa</b>` — một mutation event có thể chứa nhiều mutation records cùng lúc:

```
mutationRecords = [{
  type: "childList",
  target: <div#elem>,
  removedNodes: [<b>],
  nextSibling: <text node>,
  previousSibling: <text node>
  // các properties khác trống
}, {
  type: "characterData"
  target: <text node>
  // ...chi tiết mutation phụ thuộc vào cách trình duyệt xử lý việc xóa như vậy
  // nó có thể gộp hai text nodes liền kề "chỉnh sửa " và ", vui lòng" thành một node
  // hoặc nó có thể để chúng ở riêng
}];
```

Vậy, `MutationObserver` cho phép phản hồi với mọi thay đổi trong DOM subtree.

> **Tóm gọn 1 câu:** `MutationObserver` là "camera" quan sát DOM — tạo với callback, gắn vào node bằng `observe(node, config)`, và mỗi thay đổi sẽ gửi về một "biên bản" MutationRecord.

## [Dùng cho integration](#usage-for-integration)

Mục này trả lời câu hỏi: ngoài lý thuyết, observer dùng để làm gì thật?

Hãy tưởng tượng bạn cần thêm một script third-party. Nó có chức năng hữu ích, nhưng cũng làm thứ không mong muốn — ví dụ chèn ads `<div class="ads">Quảng cáo không mong muốn</div>`.

Script đó dĩ nhiên không cung cấp cách nào để xóa quảng cáo. Như mua máy pha cà phê tặng kèm cái lịch dán tường — muốn gỡ lịch thì phải tự mình gỡ.

Dùng `MutationObserver`, chúng ta phát hiện khi phần tử không mong muốn xuất hiện trong DOM và xóa nó ngay.

Còn nhiều tình huống tương tự: script third-party chèn thứ gì đó vào document, và ta muốn biết lúc nào nó xảy ra để thích nghi trang — resize động, v.v.

`MutationObserver` cho phép triển khai điều này.

> **Tóm gọn 1 câu:** Khi script ngoài chèn thứ bạn không kiểm soát, observer giúp bạn "bắt quả tang" và phản hồi ngay.

## [Dùng cho kiến trúc](#usage-for-architecture)

Mục này cho thấy một cách dùng observer đẹp hơn về mặt kiến trúc: gom một việc lặp lại về đúng một chỗ.

Giả sử chúng ta làm một website về lập trình. Articles và tài liệu nào cũng chứa các đoạn code.

Đoạn code đó trong HTML markup trông như sau:

```
...
<pre class="language-javascript"><code>
  // đây là code
  let hello = "world";
</code></pre>
...
```

Để dễ đọc và đẹp hơn, ta dùng một thư viện syntax highlighting, ví dụ [Prism.js](https://prismjs.com/). Syntax highlighting giống như tô màu bút dạ cho từng dòng sách — code xanh đỏ vàng cam, đọc khỏi bị mù dòng. Với Prism, ta gọi `Prism.highlightElement(pre)`; nó xem nội dung của `pre` và thêm tags + styles có màu vào element, giống những gì bạn thấy trên chính trang này.

Vấn đề: chạy method highlighting đó ở đâu, lúc nào? Ta có thể chạy trên sự kiện `DOMContentLoaded`, hoặc đặt script ở cuối trang. DOM sẵn sàng là ta tìm các elements `pre[class*="language"]` và gọi `Prism.highlightElement`:

```
// highlight tất cả các đoạn code trên trang
document.querySelectorAll('pre[class*="language"]').forEach(elem => Prism.highlightElement(elem));
```

Đơn giản mà, đúng không? Tìm code trong HTML rồi tô màu.

Giờ mới là chỗ rắc rối. Giả sử ta fetch materials động từ server — ta sẽ học các methods cho việc đó [sau trong tutorial](/fetch). Hiện tại chỉ cần biết ta lấy một HTML article từ webserver và hiển thị khi được yêu cầu:

```
let article = /* fetch new content from server */
articleElem.innerHTML = article;
```

HTML `article` mới có thể chứa code. Ta phải gọi `Prism.highlightElement` trên chúng, nếu không chúng không được tô màu.

**Vậy gọi `Prism.highlightElement` ở đâu, khi nào, cho article load động?**

Cách thô: nhét call đó vào code tải article:

```
let article = /* fetch new content from server */
articleElem.innerHTML = article;

let snippets = articleElem.querySelectorAll('pre[class*="language-"]');
snippets.forEach(elem => Prism.highlightElement(elem));
```

…Nhưng hãy tưởng tượng code có nhiều chỗ tải content — articles, quizzes, forum posts, v.v. Phải dán call highlight vào từng chỗ ư? Như phải nhắc từng người trong nhà tắt đèn khi ra khỏi phòng — mệt và dễ quên.

Còn nếu content do một third-party module tải thì sao? Ví dụ một forum do người khác viết, load động, mà bạn muốn thêm highlighting vào. Chẳng ai thích vá code của người khác.

May mắn thay, có cách khác.

Chúng ta dùng `MutationObserver` để tự động phát hiện khi code được chèn vào trang và highlight luôn.

Nhờ vậy, highlighting nằm gọn ở một chỗ duy nhất, ta khỏi phải tích hợp nó vào từng nơi.

### [Demo highlight động](#dynamic-highlight-demo)

Mục này là một ví dụ chạy được, để bạn thấy observer "bắt tin" và tô màu như thế nào.

Nếu bạn chạy code này, nó bắt đầu quan sát element bên dưới và highlight bất kỳ đoạn code nào xuất hiện ở đó:

```
let observer = new MutationObserver(mutations => {

  for(let mutation of mutations) {
    // xem xét các nodes mới, có gì cần highlight không?

    for(let node of mutation.addedNodes) {
      // chúng ta chỉ theo dõi elements, bỏ qua các nodes khác (ví dụ text nodes)
      if (!(node instanceof HTMLElement)) continue;

      // kiểm tra element được chèn có phải là đoạn code không
      if (node.matches('pre[class*="language-"]')) {
        Prism.highlightElement(node);
      }

      // hoặc có thể có một đoạn code ở đâu đó trong subtree của nó?
      for(let elem of node.querySelectorAll('pre[class*="language-"]')) {
        Prism.highlightElement(elem);
      }
    }
  }

});

let demoElem = document.getElementById('highlight-demo');

observer.observe(demoElem, {childList: true, subtree: true});
```

Ở đây, phía dưới, có một HTML-element và JavaScript điền nội dung vào nó động bằng `innerHTML`.

Hãy chạy code trước (phía trên — quan sát element đó), rồi chạy code bên dưới. Bạn sẽ thấy `MutationObserver` phát hiện và highlight snippet.

Một demo-element với `id="highlight-demo"`, chạy code phía trên để quan sát nó.

Code sau đây populate `innerHTML` của nó, khiến `MutationObserver` phản hồi và highlight nội dung:

```
let demoElem = document.getElementById('highlight-demo');

// chèn động content với các đoạn code
demoElem.innerHTML = `Một đoạn code ở bên dưới:
  <pre class="language-javascript"><code> let hello = "world!"; </code></pre>
  <div>Một cái nữa:</div>
  <div>
    <pre class="language-css"><code>.class { margin: 5px; } </code></pre>
  </div>
`;
```

Giờ chúng ta có `MutationObserver` track mọi highlighting trong elements được quan sát hoặc toàn bộ `document`. Muốn thêm/xóa code trong HTML, cứ thêm/xóa, không cần nghĩ gì thêm.

> **Tóm gọn 1 câu:** Thay vì gọi highlight ở mọi nơi tải content, để observer tự bắt đoạn code mới chèn vào và tô màu — xử lý một chỗ, gọn mọi nơi.

## [Các methods bổ sung](#additional-methods)

Mục này bổ sung hai method điều khiển camera: một để tắt quan sát, một để lấy các "tin báo" còn tồn.

Để dừng quan sát node:

- `observer.disconnect()` – dừng việc quan sát.

Khi dừng quan sát, có thể còn một số thay đổi chưa được observer xử lý. Trong trường hợp đó, dùng:

- `observer.takeRecords()` – lấy danh sách các mutation records chưa xử lý – những cái đã xảy ra, nhưng callback chưa xử lý chúng.

Hai methods này dùng được cùng nhau, như sau:

```
// lấy danh sách các mutations chưa xử lý
// nên được gọi trước khi disconnecting,
// nếu bạn quan tâm đến các mutations gần đây có thể chưa được xử lý
let mutationRecords = observer.takeRecords();

// dừng tracking thay đổi
observer.disconnect();
...
```

Lưu ý: các records trả về bởi `observer.takeRecords()` bị xóa khỏi processing queue.

Callback sẽ không được gọi cho các records trả về bởi `observer.takeRecords()`. Nói nôm na: tin báo đã nhận tay rồi thì camera không nhắc lại lần nữa.

Tương tác garbage collection

Các observer dùng weak references đến các node ở mức internal. Weak reference giống như bạn ghi số điện thoại của ai đó lên giấy nhớ — người đó vẫn có thể "biến mất" (bị dọn khỏi bộ nhớ) mà bạn không giữ chân được họ. Tức là, nếu một node bị xóa khỏi DOM và trở nên không thể truy cập, nó có thể bị garbage collected.

Việc một DOM node được quan sát đơn thuần không ngăn garbage collection.

> **Tóm gọn 1 câu:** `disconnect()` tắt quan sát, `takeRecords()` gom nốt các thay đổi chưa xử lý, và việc quan sát không giữ node sống sót qua garbage collection.

## [Tóm tắt](#summary)

`MutationObserver` có thể phản hồi với các thay đổi trong DOM – attributes, nội dung text và việc thêm/xóa elements.

Chúng ta có thể dùng nó để track các thay đổi do phần khác của code tạo ra, cũng như để tích hợp với các script third-party.

`MutationObserver` có thể track mọi thay đổi. Các options config "cần quan sát gì" dùng để tối ưu hóa, không phải để tiêu tốn resources cho các callback invocations không cần thiết.

> **Tóm gọn 1 câu:** `MutationObserver` = camera cho DOM: báo mọi thay đổi, dùng ở bất cứ đâu có code chèn/xóa/sửa DOM, và chọn đúng config để đỡ tốn tài nguyên.
