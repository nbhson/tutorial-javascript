# Node trong JavaScript — Cây DOM được tạo từ gì?

> Bài này giải thích "node" là gì — đơn vị cấu thành cây DOM mà bài trước (README.md) đã giới thiệu. Sau khi đọc, bạn phân biệt được node vs element, và biết cách duyệt cây node bằng JS.

## Node là gì?

Mục này trả lời câu hỏi nền tảng "node là gì" — đọc để hiểu đơn vị cấu thành cây DOM trước khi duyệt nó bằng code.

- Một **node** là một phần tử của cây DOM — đơn vị dùng để truy cập mọi thành phần của trang web. Hãy ví von cây DOM như cây gia phả: mỗi node là một "người" trong phả hệ — có thể là người thật sự (element), lời nhắn để lại (comment), hay dòng chữ ghi bên cạnh (text).
- Cây DOM là cây gồm các nút được trình duyệt tạo khi trang được tải. Cây là sự thể hiện của tài liệu HTML. Tất cả phần của cây này — head, body, thẻ HTML, text, attribute... — đều là node.

![Cấu trúc node trong DOM](node-structure-in-dom.png)

- Trong hình trên, ở cuối mỗi nhánh luôn tồn tại một node — hoặc là element node, hoặc là text node. Ngoài ra các thứ khác như comment, attribute, CDATA... đều thuộc nhóm node.

> Mỗi node là một **object** có methods và properties riêng — vì vậy người ta cũng gọi node là `node objects`.

**Lưu ý quan trọng**: mỗi HTML element là một node trong JavaScript, nhưng không phải node nào (TextNode, AttributeNode, NamespaceNode...) cũng là một HTML element.

## Các node type — bảng chuẩn theo DOM Living Standard

Đây là bảng mà file gốc có vài chỗ sai giá trị — bạn nên thuộc ít nhất 4 giá trị đầu:

| nodeType | Tên | Ví dụ | Ghi chú |
|---|---|---|---|
| 1 | `ELEMENT_NODE` | `<p>`, `<div>`, `<img>` | Hầu hết công việc hằng ngày của bạn là node này |
| 2 | `ATTRIBUTE_NODE` | `class`, `src`, `title` | Không còn là node con trong DOM hiện đại; truy cập qua `attributes` |
| 3 | `TEXT_NODE` | Text bên trong thẻ | **Bao gồm cả khoảng trắng/indent trong HTML!** |
| 4 | `CDATA_SECTION_NODE` | `<![CDATA[ ... ]]>` | Chỉ trong XML, không xuất hiện trong HTML |
| 8 | `COMMENT_NODE` | `<!-- comment -->` | |
| 9 | `DOCUMENT_NODE` | `document` | Gốc của mọi cây |
| 10 | `DOCUMENT_TYPE_NODE` | `<!DOCTYPE html>` | |
| 11 | `DOCUMENT_FRAGMENT_NODE` | `document.createDocumentFragment()` | Container tạm, không render |

## Các node type — bảng chuẩn theo DOM Living Standard

Mục này xếp loại node theo bảng chuẩn — đọc để nhận diện nodeType khi duyệt cây.

Đây là bảng mà file gốc có vài chỗ sai giá trị — bạn nên thuộc ít nhất 4 giá trị đầu:

| nodeType | Tên | Ví dụ | Ghi chú |
|---|---|---|---|
| 1 | `ELEMENT_NODE` | `<p>`, `<div>`, `<img>` | Hầu hết công việc hằng ngày của bạn là node này |
| 2 | `ATTRIBUTE_NODE` | `class`, `src`, `title` | Không còn là node con trong DOM hiện đại; truy cập qua `attributes` |
| 3 | `TEXT_NODE` | Text bên trong thẻ | **Bao gồm cả khoảng trắng/indent trong HTML!** |
| 4 | `CDATA_SECTION_NODE` | `<![CDATA[ ... ]]>` | Chỉ trong XML, không xuất hiện trong HTML |
| 8 | `COMMENT_NODE` | `<!-- comment -->` | |
| 9 | `DOCUMENT_NODE` | `document` | Gốc của mọi cây |
| 10 | `DOCUMENT_TYPE_NODE` | `<!DOCTYPE html>` | |
| 11 | `DOCUMENT_FRAGMENT_NODE` | `document.createDocumentFragment()` | Container tạm, không render |

> **Cách đọc bảng này:** mỗi dòng là một loại node với mã số riêng — thuộc dòng 1, 3, 8, 9 trước (chúng chiếm gần hết mọi tình huống); dòng 3 là bẫy nhiều nhất vì text node bao gồm cả khoảng trắng.

Quy ước đặt tên: element node có `nodeName` là tên thẻ viết hoa (`DIV`, `P`...); text node có `nodeName` là `#text`; document node là `#document`; comment node là `#comment`.

> **Tóm gọn 1 câu:** Node là "mọi thành viên của cây DOM" — element chỉ là nodeType 1, còn text, comment, attribute... là những node khác nhau bằng "số CMND" (nodeType).

## TextNode

Mục này nói về loại node dễ gặp và dễ gây bẫy nhất — đọc để hiểu vì sao số đếm childNodes luôn "lệch" so với dự tính.

`TextNode` là loại node biểu diễn văn bản nằm giữa các thẻ. Ví dụ, trong mã HTML `<p>Hello, <strong>world</strong>!</p>`, có hai TextNode: một cho "Hello, " và một cho "!". Hãy hình dung: giữa các "nhân vật" (element) trong gia phả luôn có những "dòng chữ thuyết minh" — chúng cũng là thành viên của cây dù không phải thẻ nào cả.

> 📄 **Code ví dụ:** [`examples/01-textnode.js`](examples/01-textnode.js)

### Bẫy whitespace — bẫy số 1 khi duyệt node

HTML của bạn gần như luôn có xuống dòng và indent, và **mỗi chỗ đó là một TextNode**:

> 📄 **Code ví dụ:** [`examples/02-bay-whitespace-bay-so-1-khi-duyet-node.html`](examples/02-bay-whitespace-bay-so-1-khi-duyet-node.html)

> 📄 **Code ví dụ:** [`examples/03-bay-whitespace-bay-so-1-khi-duyet-node.js`](examples/03-bay-whitespace-bay-so-1-khi-duyet-node.js)

Quy tắc thực chiến:

- Muốn **element** → dùng `children`, `firstElementChild`, `nextElementSibling`, `parentElement`
- Muốn **mọi thứ kể cả text/comment** → dùng `childNodes`, `firstChild`, `nextSibling`
- 99% thời gian bạn muốn nhóm đầu tiên.

> **Tóm gọn 1 câu:** Whitespace trong HTML cũng là TextNode — muốn "chỉ đếm người" thì dùng nhóm property có chữ `Element`.

## AttributeNode và NamespaceNode

Mục này nói về hai loại node ít đụng tới nhưng nên biết tồn tại — đọc để không bối rối khi gặp trong tài liệu cũ hoặc làm việc với SVG/XML.

- `AttributeNode` (nodeType 2) biểu diễn một thuộc tính của phần tử HTML. Ví dụ với `<img src="image.jpg" alt="An example image">`, mỗi thuộc tính (src và alt) sẽ được biểu diễn bởi một attribute node.
  - Lưu ý: trong DOM tree hiện đại, attribute **không còn nằm trong `childNodes`** của element (khác với DOM thế hệ cũ) — bạn truy cập qua `element.attributes` hoặc `getAttribute()`.
- `NamespaceNode` thể hiện không gian tên trong XML hoặc XHTML. Trong HTML thông thường, namespace ít khi được dùng; nó quan trọng trong ngữ cảnh XML/XHTML (và chính là lý do bạn phải dùng `createElementNS` khi tạo SVG — xem `21_graphics/01_raster-svg/`).

## Duyệt cây node — các property chuẩn

Mục này liệt kê bộ "kim chỉ nam" để đi lại trong cây — đọc để biết property nào đi lên, đi xuống, hay sang ngang.

```
parentNode / parentElement
├── childNodes (NodeList, gồm text/comment)  | children (chỉ Element)
├── firstChild / firstElementChild            | lastChild / lastElementChild
├── nextSibling / nextElementSibling          | previousSibling / previousElementSibling
```

> 📄 **Code ví dụ:** [`examples/04-duyet-cay-node-cac-property-chuan.html`](examples/04-duyet-cay-node-cac-property-chuan.html)

> 📄 **Code ví dụ:** [`examples/05-duyet-cay-node-cac-property-chuan.js`](examples/05-duyet-cay-node-cac-property-chuan.js)

Ví dụ duyệt có điều kiện theo nodeType:

> 📄 **Code ví dụ:** [`examples/06-duyet-cay-node-cac-property-chuan.js`](examples/06-duyet-cay-node-cac-property-chuan.js)

## Element node — thao tác nhiều nhất

Element node là node bạn thao tác 90% thời gian, với đầy đủ API:

> 📄 **Code ví dụ:** [`examples/07-element-node-thao-tac-nhieu-nhat.js`](examples/07-element-node-thao-tac-nhieu-nhat.js)

Bạn sẽ thấy các method này được đào sâu ở các bài `3_element`, `5_text`, `7_node-property` cùng nhóm.

## Document node — gốc của cây

The global node is used to get to all other nodes in the `document` node.

> The `document` node is the root node of the document. It has a nodeType = 9 and a nodeName = `#document`.

Từ `document` bạn đi xuống toàn bộ cây:

> 📄 **Code ví dụ:** [`examples/08-document-node-goc-cua-cay.js`](examples/08-document-node-goc-cua-cay.js)

Sự khác biệt `NodeList` vs `HTMLCollection` (static vs live) là một trong những bẫy kinh điển của DOM — gặp lại ở bài `2_dom-object`.

> **Tóm gọn 1 câu:** Từ gốc `document` đi xuống bằng property tên có `Element` là đường an toàn — không vấp phải text node "ma" giữa đường.

## Sơ đồ tổng kết

Mục này ghép mọi loại node vào một sơ đồ cụ thể — đọc để tự kiểm tra: bạn có đọc đúng loại từng node trong sơ đồ không?

```
document (nodeType 9)
└── <!DOCTYPE html> (nodeType 10)
└── <html> (nodeType 1, element)
    ├── <head> (element node)
    │   ├── <meta charset="utf-8">  (attribute "charset" là attribute node — nodeType 2)
    │   └── <title> (element)
    │       └── "Trang của tôi" (text node — nodeType 3)
    └── <body> (element)
        ├── <!-- chú thích --> (comment node — nodeType 8)
        └── <p>Hello <strong>world</strong>!</p>
            ├── "Hello " (text node)
            └── <strong> (element)
                └── "world" (text node)
```

Node nào trong sơ đồ trên là "element"? Chỉ những node có nodeType 1. Còn lại là text, comment, attribute... — đó chính là ý của ghi chú "every node is NOT an HTML element" ở đầu bài.

> **Tóm gọn 1 câu:** Node là danh xưng chung, element chỉ là một "hạng" trong đó — đọc sơ đồ bằng nodeType là phân biệt được ai là ai.

## Checklist tự kiểm tra

- [ ] Thuộc nodeType của: element (1), text (3), comment (8), document (9)
- [ ] Giải thích được tại sao `ul.childNodes.length` không bằng số `<li>`
- [ ] Phân biệt `childNodes` vs `children`, `firstChild` vs `firstElementChild`
- [ ] Biết `document` là node có nodeType 9, nodeName `#document`

## References

- MDN — Node: https://developer.mozilla.org/en-US/docs/Web/API/Node
- MDN — nodeType: https://developer.mozilla.org/en-US/docs/Web/API/Node/nodeType
- What is a node in JavaScript: https://www.tutorialstonight.com/what-is-a-node-in-javascript
