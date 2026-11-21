# Đệ quy và stack

> Source: [https://javascript.info/recursion](https://javascript.info/recursion)

<!-- fetched: 2026-09-14 -->

Chúng ta quay lại với functions. Lần này đào sâu hơn.

Chủ đề đầu tiên: *đệ quy (recursion)*.

Bạn lập trình lâu năm rồi? Vậy khái niệm này quen thuộc. Có thể bỏ qua chương này.

Đệ quy là gì? Hãy tưởng tượng bạn mở một hộp quà. Bên trong lại là một hộp quà nữa. Lại mở, lại ra hộp nữa. Bạn chỉ làm đúng một thao tác — "mở hộp" — nhưng áp dụng lên hộp nhỏ dần. Lập trình cũng vậy: một function gọi lại chính nó với dữ liệu nhỏ hơn, cho tới khi việc trở nên quá dễ.

Khi nào nên dùng đệ quy? Khi một việc lớn tách được thành nhiều việc nhỏ cùng loại. Hoặc khi việc lớn = một bước dễ + phiên bản đơn giản hơn của chính nó. Hoặc khi xử lý một số cấu trúc dữ liệu đặc biệt.

Khi một function giải một việc, nó có thể gọi function khác. Trường hợp đặc biệt: nó gọi *chính nó*. Đó chính là *đệ quy*.

## [Hai cách suy nghĩ](#two-ways-of-thinking)

Mục này cho thấy cùng bài toán có thể giải theo hai lối nghĩ khác nhau. Ta viết function `pow(x, n)` nâng `x` lên lũy thừa `n`. Nghĩa là nhân `x` với chính nó `n` lần.

```
pow(2, 2) = 4
pow(2, 3) = 8
pow(2, 4) = 16
```

Có hai cách triển khai.

1. Nghĩ kiểu lặp (iterative): dùng vòng lặp `for`:

   ```
   function pow(x, n) {
     let result = 1;

     // multiply result by x n times in the loop
     for (let i = 0; i < n; i++) {
       result *= x;
     }

     return result;
   }

   alert( pow(2, 3) ); // 8
   ```
2. Nghĩ kiểu đệ quy: làm cho việc nhỏ lại, rồi gọi chính nó:

   ```
   function pow(x, n) {
     if (n == 1) {
       return x;
     } else {
       return x * pow(x, n - 1);
     }
   }

   alert( pow(2, 3) ); // 8
   ```

Hãy để ý: cách đệ quy khác hẳn về bản chất.

Khi `pow(x, n)` được gọi, quá trình thực thi tách làm hai nhánh:

```
              if n==1  = x
             /
pow(x, n) =
             \
              else     = x * pow(x, n - 1)
```

1. Nếu `n == 1`, mọi thứ quá đơn giản. Đây là *cơ sở (base)* của đệ quy. Nó trả kết quả ngay: `pow(x, 1)` bằng `x`. Hãy ví nó như điểm dừng của trò chơi: tới đây thì thôi không mở hộp nữa.
2. Còn lại, ta viết `pow(x, n)` thành `x * pow(x, n - 1)`. Trong toán học: `xn = x * xn-1`. Đây là *bước đệ quy*: ta tách việc thành hai phần — một hành động dễ (nhân với `x`) và một lời gọi nhỏ hơn của cùng việc (`pow` với `n` nhỏ hơn). Các bước sau lại đơn giản hóa tiếp. Cứ thế cho tới khi `n` đạt `1`.

Nói ngắn gọn: `pow` *gọi đệ quy chính nó* cho tới khi `n == 1`.

![](/article/recursion/recursion-pow.svg)

Ví dụ, để tính `pow(2, 4)`, biến thể đệ quy đi qua các bước:

1. `pow(2, 4) = 2 * pow(2, 3)`
2. `pow(2, 3) = 2 * pow(2, 2)`
3. `pow(2, 2) = 2 * pow(2, 1)`
4. `pow(2, 1) = 2`

Như vậy, đệ quy biến một lời gọi thành lời gọi đơn giản hơn. Rồi lại đơn giản hơn nữa. Cứ thế, cho tới khi kết quả trở nên hiển nhiên.

> **Tóm gọn 1 câu:** Đệ quy = gọi lại chính mình với việc nhỏ dần, đến một điểm dừng hiển nhiên thì trả kết quả.

Đệ quy thường ngắn hơn

Giải pháp đệ quy thường ngắn hơn giải pháp lặp.

Ở đây ta có thể viết lại cùng code bằng toán tử điều kiện `?` thay cho `if`. Code `pow(x, n)` gọn hơn mà vẫn dễ đọc:

```
function pow(x, n) {
  return (n == 1) ? x : (x * pow(x, n - 1));
}
```

Số lời gọi lồng nhau tối đa (tính cả lời gọi đầu tiên) gọi là *độ sâu đệ quy*. Ở ví dụ trên, nó đúng bằng `n`.

Hãy tưởng tượng đệ quy như bạn gửi một việc xuống cấp dưới, và ghi chú lại mình đang dở việc gì. Ghi chú càng nhiều, càng tốn giấy. Engine JavaScript cũng có "giấy" giới hạn: độ sâu đệ quy tối đa phụ thuộc engine. Ta có thể yên tâm với khoảng 10000. Một số engine cho phép nhiều hơn. Nhưng 100000 thì có lẽ vượt quá giới hạn của hầu hết. Có các tối ưu tự động giúp giảm giới hạn này ("tối ưu tail calls"), nhưng chưa được hỗ trợ ở mọi nơi và chỉ hoạt động với các trường hợp đơn giản.

Giới hạn này thu hẹp phạm vi dùng đệ quy. Nhưng đệ quy vẫn rất hữu ích. Nhiều tác vụ giải theo lối nghĩ đệ quy cho ra code đơn giản hơn, dễ bảo trì hơn.

> **Tóm gọn 1 câu:** Đệ quy thường cho code ngắn gọn, nhưng có độ sâu tối đa (khoảng 10000) do engine giới hạn.

## [Ngữ cảnh thực thi và stack](#the-execution-context-and-stack)

Bây giờ ta xem lời gọi đệ quy chạy bên trong như thế nào. Hiểu được điều này, bạn sẽ biết vì sao đệ quy tốn bộ nhớ và dễ bị tràn stack.

Thông tin về quá trình chạy của một function được lưu trong *ngữ cảnh thực thi (execution context)*.

[Ngữ cảnh thực thi](https://tc39.github.io/ecma262/#sec-execution-contexts) là gì? Hãy ví nó như một tờ giấy ghi chú của người làm. Trên giấy ghi rõ: đang làm đến bước nào, có những biến nào, giá trị `this` là gì (ở đây ta không dùng nó), và vài chi tiết nội bộ khác.

Mỗi lời gọi function có đúng một ngữ cảnh thực thi đi kèm.

Khi một function gọi function khác (lời gọi lồng nhau), chuyện gì xảy ra?

- Function hiện tại bị tạm dừng. Giống như bạn dở một việc, có người nhờ việc gấp: bạn gấp tờ ghi chú lại để dành.
- Ngữ cảnh thực thi của nó được cất vào một cấu trúc dữ liệu đặc biệt: *stack ngữ cảnh thực thi*.
- Lời gọi lồng nhau được chạy.
- Khi nó xong, ngữ cảnh cũ được lấy lại từ stack. Function bên ngoài làm tiếp từ chỗ đã dừng.

Xem điều gì xảy ra khi ta gọi `pow(2, 3)`.

### [pow(2, 3)](#pow-2-3)

Mục này đi qua từng bước gọi `pow(2, 3)` để bạn thấy stack hoạt động ra sao.

Khi bắt đầu gọi `pow(2, 3)`, ngữ cảnh thực thi lưu các biến: `x = 2, n = 3`, luồng thực thi ở dòng `1` của function.

Ta có thể vẽ thế này:

- Context: { x: 2, n: 3, at line 1 }
  pow(2, 3)

Function bắt đầu chạy. Điều kiện `n == 1` là falsy, vậy luồng đi vào nhánh thứ hai của `if`:

```
function pow(x, n) {
  if (n == 1) {
    return x;
  } else {
    return x * pow(x, n - 1);
  }
}

alert( pow(2, 3) );
```

Biến vẫn vậy, nhưng dòng đã đổi. Ngữ cảnh bây giờ là:

- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

Để tính `x * pow(x, n - 1)`, ta cần gọi `pow` với đối số mới: `pow(2, 2)`.

> **Tóm gọn 1 câu:** Khi chạy `pow(2, 3)`, ngữ cảnh đầu tiên chưa kết thúc — nó tạm dừng để nhường chỗ cho lời gọi con.

### [pow(2, 2)](#pow-2-2)

Để thực hiện lời gọi lồng nhau, JavaScript ghi nhớ ngữ cảnh thực thi hiện tại trong *stack ngữ cảnh thực thi*.

Mục này xem điều đó diễn ra thế nào.

Ở đây ta gọi lại chính function `pow`, nhưng điều đó hoàn toàn không quan trọng. Quá trình giống nhau cho mọi function:

1. Ngữ cảnh hiện tại được "cất" lên đỉnh stack.
2. Tạo ngữ cảnh mới cho lời gọi con.
3. Lời gọi con xong — ngữ cảnh trước được lấy ra khỏi stack, và nó chạy tiếp.

Đây là stack ngữ cảnh khi ta vừa vào lời gọi `pow(2, 2)`:

- Context: { x: 2, n: 2, at line 1 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

Ngữ cảnh thực thi hiện tại mới ở trên cùng (và in đậm), và các ngữ cảnh trước được ghi nhớ ở bên dưới.

Ngữ cảnh mới nằm trên cùng (và in đậm). Các ngữ cảnh cũ nằm bên dưới, được ghi nhớ để dành.

Hãy ví stack như một chồng giấy tờ trên bàn: việc mới đặt lên trên, việc cũ chờ bên dưới. Xong việc trên cùng thì nhấc ra, làm tiếp việc ngay dưới.

Lời gọi con xong — việc tiếp tục ngữ cảnh trước rất dễ. Vì nó giữ cả biến lẫn vị trí code chính xác nơi nó dừng.

Lưu ý:

Trong hình trên ta dùng chữ "dòng", vì ví dụ chỉ có một lời gọi con mỗi dòng. Nhưng nhìn chung một dòng code có thể chứa nhiều lời gọi con, ví dụ `pow(…) + pow(…) + somethingElse(…)`.

Nên nói chính xác hơn: việc thực thi tiếp tục "ngay sau lời gọi con".

> **Tóm gọn 1 câu:** Mỗi lời gọi lồng nhau dừng ngữ cảnh cũ vào stack; khi chạy xong, ngữ cảnh cũ được lấy ra để làm tiếp.

### [pow(2, 1)](#pow-2-1)

Mục này cho thấy stack khi ta gọi sâu thêm một tầng nữa.

Quá trình lặp lại: một lời gọi con mới tại dòng `5`, bây giờ với đối số `x=2`, `n=1`.

Một ngữ cảnh thực thi mới được tạo. Ngữ cảnh trước được đẩy lên stack:

- Context: { x: 2, n: 1, at line 1 }
  pow(2, 1)
- Context: { x: 2, n: 2, at line 5 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

Có 2 ngữ cảnh cũ đang chờ, và 1 ngữ cảnh đang chạy cho `pow(2, 1)`.

> **Tóm gọn 1 câu:** Càng gọi sâu, stack càng chất nhiều ngữ cảnh — đây chính là "độ sâu đệ quy".

### [Thoát](#the-exit)

Mục này cho thấy function trả kết quả và stack "xả" ngữ cảnh ra sao.

Trong lúc chạy `pow(2, 1)`, khác với trước, điều kiện `n == 1` là truthy. Vậy nhánh đầu tiên của `if` hoạt động:

```
function pow(x, n) {
  if (n == 1) {
    return x;
  } else {
    return x * pow(x, n - 1);
  }
}
```

Không còn lời gọi lồng nào nữa. Function hoàn thành, trả về `2`.

Khi function xong việc, ngữ cảnh thực thi của nó không còn cần thiết. Nó bị gỡ khỏi bộ nhớ — như tờ ghi chú đã làm xong thì vứt đi. Ngữ cảnh trước được khôi phục từ đỉnh stack:

- Context: { x: 2, n: 2, at line 5 }
  pow(2, 2)
- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

Việc thực thi `pow(2, 2)` chạy tiếp. Nó đã có kết quả của `pow(2, 1)`, nên nó hoàn tất phép tính `x * pow(x, n - 1)`, trả về `4`.

Sau đó ngữ cảnh trước lại được khôi phục:

- Context: { x: 2, n: 3, at line 5 }
  pow(2, 3)

Khi nó hoàn thành, ta được kết quả `pow(2, 3) = 8`.

Độ sâu đệ quy trong trường hợp này là: **3**.

Từ các hình minh họa ở trên, bạn thấy ngay: độ sâu đệ quy bằng số ngữ cảnh tối đa từng nằm trong stack.

Chú ý chuyện bộ nhớ. Mỗi ngữ cảnh chiếm bộ nhớ. Nâng lên lũy thừa `n` cần bộ nhớ cho `n` ngữ cảnh.

Thuật toán dùng vòng lặp thì tiết kiệm hơn:

```
function pow(x, n) {
  let result = 1;

  for (let i = 0; i < n; i++) {
    result *= x;
  }

  return result;
}
```

`pow` lặp chỉ dùng một ngữ cảnh duy nhất. Biến `i` và `result` thay đổi trong quá trình chạy. Bộ nhớ cần dùng nhỏ, cố định, không phụ thuộc `n`.

**Bất kỳ đệ quy nào cũng có thể được viết lại thành vòng lặp. Biến thể vòng lặp thường có thể hiệu quả hơn.**

…Nhưng việc viết lại không phải lúc nào cũng đơn giản. Đặc biệt khi function gọi nhiều lời gọi đệ quy khác nhau tùy điều kiện, hoặc khi phân nhánh phức tạp. Và tối ưu hóa có thể không cần thiết, không xứng đáng với công sức.

Đệ quy cho ra code ngắn hơn, dễ hiểu và dễ bảo trì hơn. Tối ưu hóa không bắt buộc ở mọi nơi. Phần lớn ta chỉ cần code tốt — đó là lý do đệ quy được dùng.

> **Tóm gọn 1 câu:** Mỗi lời gọi dừng một ngữ cảnh vào stack nên đệ quy tốn bộ nhớ; vòng lặp tương đương chỉ dùng một ngữ cảnh, nên nhẹ hơn.

## [Duyệt đệ quy](#recursive-traversals)

Mục này đưa ra một ứng dụng rất hay của đệ quy: duyệt dữ liệu lồng nhau.

Hãy tưởng tượng ta có một công ty. Cấu trúc nhân sự được biểu diễn bằng một object:

```
let company = {
  sales: [{
    name: 'John',
    salary: 1000
  }, {
    name: 'Alice',
    salary: 1600
  }],

  development: {
    sites: [{
      name: 'Peter',
      salary: 2000
    }, {
      name: 'Alex',
      salary: 1800
    }],

    internals: [{
      name: 'Jack',
      salary: 1300
    }]
  }
};
```

Nói cách khác, công ty có các phòng ban.

- Một phòng ban có thể chỉ là một mảng nhân viên. Ví dụ phòng `sales` có 2 người: John và Alice.
- Hoặc phòng ban có thể chia thành các phòng con, như `development` có hai nhánh: `sites` và `internals`. Mỗi nhánh có nhân viên riêng.
- Còn một phòng con phát triển lớn thì lại chia thành phòng con-con (hoặc nhóm).

  Ví dụ, phòng `sites` sau này có thể chia thành nhóm `siteA` và `siteB`. Và chúng lại có thể chia nhỏ hơn nữa. Trong ví dụ không có, nhưng bạn cần ghi nhớ điều đó.

Giờ ta muốn một function tính tổng tất cả lương. Làm sao?

Cách lặp không dễ, vì cấu trúc không phẳng. Ý tưởng đầu tiên: một vòng lặp `for` trên `company`, kèm vòng con qua các phòng cấp 1. Nhưng rồi cần thêm vòng con nữa cho phòng cấp 2 như `sites`… Rồi thêm vòng con nữa cho phòng cấp 3 có thể xuất hiện trong tương lai? Đặt 3-4 vòng lặp lồng nhau trong code, code sẽ rất xấu.

Hãy thử đệ quy.

Như bạn thấy, khi function nhận một phòng ban để tính tổng, chỉ có hai khả năng:

1. Hoặc đó là phòng "đơn giản" với một *mảng* người — ta cộng lương bằng một vòng lặp đơn giản.
2. Hoặc đó là một *object* với `N` phòng con — ta gọi đệ quy `N` lần, một lần cho mỗi phòng con, rồi cộng các kết quả lại.

Trường hợp 1 là *cơ sở* của đệ quy — trường hợp quá dễ. Giống như khi mở hộp quà: gặp phần thưởng thật thì dừng, không còn hộp nào bên trong nữa.

Trường hợp 2 (nhận một object) là *bước đệ quy*. Việc lớn được chia thành các việc con của các phòng nhỏ hơn. Chúng có thể lại chia nhỏ tiếp, nhưng sớm muộn cũng dừng ở (1).

Thuật toán có lẽ còn dễ đọc hơn qua code:

```
let company = { // the same object, compressed for brevity
  sales: [{name: 'John', salary: 1000}, {name: 'Alice', salary: 1600 }],
  development: {
    sites: [{name: 'Peter', salary: 2000}, {name: 'Alex', salary: 1800 }],
    internals: [{name: 'Jack', salary: 1300}]
  }
};

// The function to do the job
function sumSalaries(department) {
  if (Array.isArray(department)) { // case (1)
    return department.reduce((prev, current) => prev + current.salary, 0); // sum the array
  } else { // case (2)
    let sum = 0;
    for (let subdep of Object.values(department)) {
      sum += sumSalaries(subdep); // recursively call for subdepartments, sum the results
    }
    return sum;
  }
}

alert(sumSalaries(company)); // 7700
```

Code ngắn và dễ hiểu (mong là vậy?). Đó là sức mạnh của đệ quy. Và nó hoạt động với bất kỳ mức lồng bao nhiêu tầng của phòng con.

Đây là biểu đồ các lời gọi:

![](/article/recursion/recursive-salaries.svg)

Từ đó ta thấy rõ nguyên tắc: gặp object `{...}` thì gọi đệ quy xuống các phòng con. Gặp mảng `[...]` thì đó là "lá" của cây đệ quy — trả kết quả trực tiếp.

Lưu ý, code dùng vài tính năng ta đã học trước đó:

- Phương thức `arr.reduce` được giải thích trong chương [Array methods](/array-methods), dùng để cộng tổng mảng.
- Vòng lặp `for(val of Object.values(obj))` duyệt qua các giá trị object: `Object.values` trả về một mảng các giá trị đó.

> **Tóm gọn 1 câu:** Duyệt dữ liệu lồng nhau nhiều tầng thì đệ quy gọn hơn nhiều so với các vòng lặp lồng nhau.

## [Cấu trúc đệ quy](#recursive-structures)

Mục này giới thiệu một khái niệm mới: cấu trúc dữ liệu tự lặp lại chính nó.

Một cấu trúc dữ liệu đệ quy (được định nghĩa đệ quy) là cấu trúc chứa một phần bản sao của chính nó. Giống như hình ảnh bạn đứng giữa hai gương đối diện: bạn thấy chính mình, trong chính mình.

Ta vừa thấy nó trong ví dụ công ty ở trên.

Một *phòng ban* công ty là:

- Hoặc một mảng người.
- Hoặc một object với các *phòng ban* bên trong.

Với dân làm web, có hai ví dụ còn quen thuộc hơn: tài liệu HTML và XML.

Trong tài liệu HTML, một *thẻ HTML* có thể chứa một danh sách:

- Các đoạn văn bản.
- Các comment HTML.
- Các *thẻ HTML* khác (mà đến lượt chúng chứa văn bản/comment hoặc các thẻ khác, cứ thế).

Lại là một định nghĩa đệ quy.

Để hiểu rõ hơn, ta tìm hiểu thêm một cấu trúc đệ quy tên là "Danh sách liên kết (Linked list)". Trong một số trường hợp, nó là lựa chọn tốt hơn mảng.

### [Danh sách liên kết](#linked-list)

Mục này so sánh mảng với danh sách liên kết, và cho thấy vì sao danh sách liên kết là cấu trúc đệ quy.

Hãy tưởng tượng ta muốn lưu một danh sách đối tượng có thứ tự.

Lựa chọn tự nhiên là mảng:

```
let arr = [obj1, obj2, obj3];
```

…Nhưng mảng có một vấn đề: thao tác "xóa phần tử" và "chèn phần tử" tốn kém. Ví dụ, `arr.unshift(obj)` phải đánh số lại tất cả phần tử để nhường chỗ cho `obj` mới. Mảng lớn thì rất chậm. `arr.shift()` cũng vậy.

Hãy tưởng tượng một dãy ghế đánh số. Muốn chèn một người vào đầu dãy, bạn phải đuổi cả dãy người dịch ra sau một ghế. Vất vả đó.

Chỉ những thao tác ở cuối mảng mới không cần đánh số lại: `arr.push/pop`. Nên mảng khá chậm với hàng đợi lớn, khi ta phải làm việc ở phần đầu.

Nếu thật sự cần chèn/xóa nhanh, ta chọn cấu trúc khác: [danh sách liên kết](https://en.wikipedia.org/wiki/Linked_list).

*Phần tử danh sách liên kết* được định nghĩa đệ quy là một object gồm:

- `value`.
- Thuộc tính `next` tham chiếu đến *phần tử tiếp theo* của danh sách, hoặc `null` nếu đó là phần tử cuối.

Hãy hình dung nó như một chuỗi people giữ tay nhau. Mỗi người chỉ cần biết hai điều: mình là ai (`value`), và mình nắm tay ai (`next`). Người cuối cùng thì nắm không khí (`null`).

Ví dụ:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};
```

Biểu diễn đồ họa của danh sách:

![](/article/recursion/linked-list.svg)

Code thay thế để tạo:

```
let list = { value: 1 };
list.next = { value: 2 };
list.next.next = { value: 3 };
list.next.next.next = { value: 4 };
list.next.next.next.next = null;
```

Ở đây bạn thấy rõ hơn: nhiều object, mỗi object có `value` và `next` trỏ đến phần tử bên cạnh. Biến `list` là object đầu tiên trong chuỗi. Đi theo các con trỏ `next` từ nó, ta tới được bất kỳ phần tử nào.

Danh sách dễ dàng tách thành nhiều phần, rồi ghép lại:

```
let secondList = list.next.next;
list.next.next = null;
```

![](/article/recursion/linked-list-split.svg)

Để ghép:

```
list.next.next = secondList;
```

Và đương nhiên, ta có thể chèn hoặc xóa phần tử ở bất kỳ vị trí nào.

Ví dụ, thêm một giá trị mới vào đầu: chỉ cần cập nhật head của danh sách.

```
let list = { value: 1 };
list.next = { value: 2 };
list.next.next = { value: 3 };
list.next.next.next = { value: 4 };

// prepend the new value to the list
list = { value: "new item", next: list };
```

![](/article/recursion/linked-list-0.svg)

Để xóa một giá trị ở giữa, chỉ cần đổi `next` của phần tử đứng trước:

```
list.next = list.next.next;
```

![](/article/recursion/linked-list-remove-1.svg)

Ta vừa cho `list.next` "nhảy cóc" qua giá trị `1` tới giá trị `2`. Giá trị `1` giờ rơi khỏi chuỗi. Nếu không nơi nào khác giữ nó, nó sẽ tự động bị gỡ khỏi bộ nhớ.

Khác với mảng: không phải đánh số lại hàng loạt. Ta dễ dàng sắp xếp lại các phần tử.

Đương nhiên, danh sách không phải lúc nào cũng tốt hơn mảng. Nếu vậy ai cũng chỉ dùng danh sách rồi.

Nhược điểm chính: ta không thể lấy nhanh phần tử theo số thứ tự. Với mảng thì dễ: `arr[n]` trỏ thẳng tới phần tử. Còn danh sách, ta phải bắt đầu từ đầu chuỗi rồi đi qua `next` đúng `N` lần để tới phần tử thứ N.

…Nhưng ta không phải lúc nào cũng cần thao tác đó. Ví dụ khi cần một hàng đợi, hoặc một [deque](https://en.wikipedia.org/wiki/Double-ended_queue) — cấu trúc có thứ tự cho phép thêm/xóa rất nhanh ở cả hai đầu, còn truy cập giữa thì không cần.

Danh sách còn có thể nâng cấp thêm:

- Thêm thuộc tính `prev` ngoài `next` để tham chiếu phần tử trước — di chuyển ngược dễ dàng.
- Thêm biến `tail` tham chiếu phần tử cuối (và cập nhật nó khi thêm/xóa ở cuối).
- …Cấu trúc dữ liệu thay đổi theo nhu cầu của ta.

> **Tóm gọn 1 câu:** Danh sách liên kết chèn/xóa nhanh nhưng truy cập theo vị trí chậm — ngược với mảng.

## [Tổng kết](#summary)

Mục này chốt lại các thuật ngữ chính của chương.

Các thuật ngữ:

- *Đệ quy* là một thuật ngữ lập trình: gọi một function từ chính nó. Function đệ quy giúp giải quyết tác vụ một cách thanh lịch.

  Khi function gọi chính nó, đó là *bước đệ quy*. *Cơ sở* của đệ quy là các đối số khiến việc trở nên đơn giản đến mức function không gọi thêm gì nữa. Hãy nhớ trò mở hộp quà: bước đệ quy là "mở hộp", cơ sở là gặp phần thưởng thật.
- Một [cấu trúc dữ liệu đệ quy](https://en.wikipedia.org/wiki/Recursive_data_type) là cấu trúc dữ liệu được định nghĩa bằng chính nó.

  Ví dụ, danh sách liên kết: một object tham chiếu tới một danh sách (hoặc `null`).

  ```
  list = { value, next -> list }
  ```

  Các cây như cây thẻ HTML hay cây phòng ban trong chương này cũng tự nhiên đệ quy: chúng có nhánh, và mỗi nhánh lại có thể có nhánh khác.

  Function đệ quy dùng để duyệt chúng, như ta thấy trong ví dụ `sumSalaries`.

Bất kỳ function đệ quy nào cũng có thể viết lại thành function lặp. Đôi khi điều đó cần thiết để tối ưu hóa. Nhưng với nhiều tác vụ, giải pháp đệ quy đủ nhanh, dễ viết và dễ bảo trì hơn.

> **Tóm gọn 1 câu:** Ghi nhớ ba từ khóa: bước đệ quy (gọi lại chính mình), cơ sở (điểm dừng), và cấu trúc đệ quy (cấu trúc chứa chính nó).

---

---

## [Bài tập](#tasks)

### [Tính tổng tất cả các số đến số đã cho](#sum-all-numbers-till-the-given-one)

importance: 5

Viết một function `sumTo(n)` tính tổng `1 + 2 + ... + n`.

Ví dụ:

```
sumTo(1) = 1
sumTo(2) = 2 + 1 = 3
sumTo(3) = 3 + 2 + 1 = 6
sumTo(4) = 4 + 3 + 2 + 1 = 10
...
sumTo(100) = 100 + 99 + ... + 2 + 1 = 5050
```

Tạo 3 biến thể giải pháp:

1. Sử dụng vòng lặp for.
2. Sử dụng đệ quy, vì `sumTo(n) = n + sumTo(n-1)` cho `n > 1`.
3. Sử dụng [công thức cấp số cộng](https://en.wikipedia.org/wiki/Arithmetic_progression).

Ví dụ về kết quả:

```
function sumTo(n) { /*... your code ... */ }

alert( sumTo(100) ); // 5050
```

P.S. Biến thể nào nhanh nhất? Chậm nhất? Vì sao?

P.P.S. Ta có thể dùng đệ quy để tính `sumTo(100000)` không?

solution

Giải pháp dùng vòng lặp:

```
function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

alert( sumTo(100) );
```

Giải pháp dùng đệ quy:

```
function sumTo(n) {
  if (n == 1) return 1;
  return n + sumTo(n - 1);
}

alert( sumTo(100) );
```

Giải pháp sử dụng công thức: `sumTo(n) = n*(n+1)/2`:

```
function sumTo(n) {
  return n * (n + 1) / 2;
}

alert( sumTo(100) );
```

P.S. Đương nhiên, công thức là giải pháp nhanh nhất. Nó chỉ dùng 3 phép toán cho mọi số `n`. Toán học giúp ích!

Biến thể vòng lặp đứng thứ hai về tốc độ. Cả đệ quy lẫn vòng lặp đều cộng cùng những số đó. Nhưng đệ quy phải đi kèm lời gọi lồng nhau và quản lý stack thực thi. Việc đó tốn tài nguyên, nên nó chậm hơn.

P.P.S. Một số engine hỗ trợ tối ưu hóa "tail call". Nếu lời gọi đệ quy là lời gọi cuối cùng trong function, và không còn tính toán nào khác, thì function bên ngoài không cần làm gì thêm. Nên engine không cần ghi nhớ ngữ cảnh thực thi của nó. Gánh nặng bộ nhớ biến mất. Nhưng nếu engine không hỗ trợ tail call (hầu hết không hỗ trợ), sẽ có lỗi: maximum stack size exceeded — vì tổng kích thước stack có giới hạn.

> **Tóm gọn 1 câu:** Cùng một bài toán có 3 cách giải (vòng lặp, đệ quy, công thức) — công thức nhanh nhất, đệ quy chậm nhất vì tốn stack.

### [Tính giai thừa](#calculate-factorial)

importance: 4

[Giai thừa](https://en.wikipedia.org/wiki/Factorial) của một số tự nhiên là số đó nhân với `"số trừ một"`, rồi `"số trừ hai"`, cứ thế cho tới `1`. Giai thừa của `n` được ký hiệu là `n!`

Chúng ta có thể viết định nghĩa giai thừa như sau:

```
n! = n * (n - 1) * (n - 2) * ...*1
```

Giá trị giai thừa cho các `n` khác nhau:

```
1! = 1
2! = 2 * 1 = 2
3! = 3 * 2 * 1 = 6
4! = 4 * 3 * 2 * 1 = 24
5! = 5 * 4 * 3 * 2 * 1 = 120
```

Việc cần làm: viết một function `factorial(n)` tính `n!` bằng các lời gọi đệ quy.

```
alert( factorial(5) ); // 120
```

P.S. Gợi ý: `n!` có thể được viết là `n * (n-1)!` Ví dụ: `3! = 3*2! = 3*2*1! = 6`

solution

Theo định nghĩa, giai thừa `n!` có thể viết là `n * (n-1)!`.

Nói cách khác: kết quả của `factorial(n)` bằng `n` nhân với kết quả của `factorial(n-1)`. Lời gọi cho `n-1` lại đệ quy xuống thấp hơn, thấp hơn nữa, cho tới `1`. Như người nối nhau truyền tin xuống cuối hàng, đến người cuối cùng thì hô đáp lại.

```
function factorial(n) {
  return (n != 1) ? n * factorial(n - 1) : 1;
}

alert( factorial(5) ); // 120
```

Cơ sở của đệ quy là giá trị `1`. Ta cũng có thể lấy `0` làm cơ sở, không quan trọng lắm — chỉ là thêm một bước đệ quy:

```
function factorial(n) {
  return n ? n * factorial(n - 1) : 1;
}

alert( factorial(5) ); // 120
```

> **Tóm gọn 1 câu:** Giai thừa là ví dụ đệ quy kinh điển: `n! = n * (n-1)!`, với cơ sở là `1! = 1`.

### [Số Fibonacci](#fibonacci-numbers)

importance: 5

Dãy [số Fibonacci](https://en.wikipedia.org/wiki/Fibonacci_number) có công thức `Fn = Fn-1 + Fn-2`. Nói đơn giản: số tiếp theo bằng tổng hai số trước nó.

Hai số đầu là `1`, rồi `2(1+1)`, rồi `3(1+2)`, `5(2+3)` cứ thế: `1, 1, 2, 3, 5, 8, 13, 21...`.

Số Fibonacci gắn liền với [tỷ lệ vàng](https://en.wikipedia.org/wiki/Golden_ratio) và nhiều hiện tượng tự nhiên quanh ta.

Viết một function `fib(n)` trả về số Fibonacci thứ `n`.

Ví dụ hoạt động:

```
function fib(n) { /* your code */ }

alert(fib(3)); // 2
alert(fib(7)); // 13
alert(fib(77)); // 5527939700884757
```

P.S. Function phải nhanh. Lời gọi `fib(77)` nên không quá một phần giây.

solution

Giải pháp đầu tiên ta có thể thử: đệ quy.

Số Fibonacci đệ quy theo định nghĩa:

```
function fib(n) {
  return n <= 1 ? n : fib(n - 1) + fib(n - 2);
}

alert( fib(3) ); // 2
alert( fib(7) ); // 13
// fib(77); // will be extremely slow!
```

…Nhưng với `n` lớn nó cực chậm. Ví dụ, `fib(77)` có thể làm treo engine một lúc, ăn hết tài nguyên CPU.

Vì sao? Vì function gọi quá nhiều lời gọi con. Các giá trị giống nhau bị tính đi tính lại nhiều lần.

Ví dụ, xem một phần phép tính cho `fib(5)`:

```
...
fib(5) = fib(4) + fib(3)
fib(4) = fib(3) + fib(2)
...
```

Ở đây bạn thấy: `fib(3)` cần cho cả `fib(5)` và `fib(4)`. Vậy `fib(3)` được gọi và tính hai lần hoàn toàn độc lập. Giống như hai người cùng đi mua riêng hai phần bánh giống hệt nhau, trong khi có thể mua chung một phần.

Đây là toàn bộ cây đệ quy:

![](/task/fibonacci-numbers/fibonacci-recursion-tree.svg)

Nhìn cây ta thấy rõ: `fib(3)` được tính hai lần, `fib(2)` được tính ba lần. Tổng lượng tính toán tăng nhanh hơn nhiều so với `n`, trở nên khổng lồ ngay từ `n=77`.

Ta có thể tối ưu bằng cách ghi nhớ các giá trị đã tính: nếu `fib(3)` đã tính một lần, thì tái sử dụng cho các lần sau.

Một cách khác: bỏ đệ quy, dùng một thuật toán vòng lặp hoàn toàn khác.

Thay vì đi từ `n` xuống giá trị thấp, ta tạo vòng lặp bắt đầu từ `1` và `2`. Rồi lấy `fib(3)` làm tổng của chúng, rồi `fib(4)` làm tổng hai giá trị trước, rồi `fib(5)`… đi lên cho tới giá trị cần. Ở mỗi bước, chỉ cần ghi nhớ hai giá trị trước đó.

Đây là các bước của thuật toán mới, chi tiết.

Bắt đầu:

```
// a = fib(1), b = fib(2), these values are by definition 1
let a = 1, b = 1;

// get c = fib(3) as their sum
let c = a + b;

/* we now have fib(1), fib(2), fib(3)
a  b  c
1, 1, 2
*/
```

Giờ ta muốn lấy `fib(4) = fib(2) + fib(3)`.

Hãy dịch chuyển các biến: `a,b` sẽ là `fib(2),fib(3)`, và `c` là tổng của chúng:

```
a = b; // now a = fib(2)
b = c; // now b = fib(3)
c = a + b; // c = fib(4)

/* now we have the sequence:
   a  b  c
1, 1, 2, 3
*/
```

Bước tiếp theo cho một số thứ tự khác:

```
a = b; // now a = fib(3)
b = c; // now b = fib(4)
c = a + b; // c = fib(5)

/* now the sequence is (one more number):
      a  b  c
1, 1, 2, 3, 5
*/
```

…Cứ thế tiếp tục cho tới khi lấy được giá trị cần. Cách này nhanh hơn nhiều so với đệ quy, và không tính trùng lặp gì cả.

Code đầy đủ:

```
function fib(n) {
  let a = 1;
  let b = 1;
  for (let i = 3; i <= n; i++) {
    let c = a + b;
    a = b;
    b = c;
  }
  return b;
}

alert( fib(3) ); // 2
alert( fib(7) ); // 13
alert( fib(77) ); // 5527939700884757
```

Vòng lặp bắt đầu từ `i=3`, vì giá trị thứ nhất và thứ hai của dãy đã được hard-code vào `a=1`, `b=1`.

Cách tiếp cận này gọi là [dynamic programming bottom-up](https://en.wikipedia.org/wiki/Dynamic_programming). Nói đời thường: thay vì trả lời câu hỏi lớn rồi chia nhỏ xuống, ta trả lời từ câu nhỏ nhất trở lên, mỗi lần chỉ cần kết quả hai câu trước.

> **Tóm gọn 1 câu:** Đệ quy dùng cho fib(n) tính lại cùng giá trị rất nhiều lần; vòng lặp bottom-up mỗi giá trị chỉ tính đúng một lần nên nhanh hơn hẳn.

### [Xuất danh sách liên kết đơn](#output-a-single-linked-list)

importance: 5

Giả sử ta có một danh sách liên kết đơn (như mô tả trong chương [Đệ quy và stack](/recursion)):

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};
```

Viết một function `printList(list)` xuất các mục của danh sách từng cái một.

Tạo hai biến thể giải pháp: dùng vòng lặp, và dùng đệ quy.

Cái nào tốt hơn: có đệ quy hay không có?

solution

Giải pháp dựa trên vòng lặp

#### Giải pháp dựa trên vòng lặp

Biến thể giải pháp dựa trên vòng lặp:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printList(list) {
  let tmp = list;

  while (tmp) {
    alert(tmp.value);
    tmp = tmp.next;
  }

}

printList(list);
```

Để ý: ta dùng một biến tạm `tmp` để đi qua danh sách. Về kỹ thuật, có thể dùng luôn tham số `list` thay cho nó:

```
function printList(list) {

  while(list) {
    alert(list.value);
    list = list.next;
  }

}
```

…Nhưng vậy là không khôn ngoan. Sau này ta có thể cần mở rộng function, làm gì đó khác với danh sách. Nếu ta đã ghi đè `list`, khả năng đó mất sạch. Giống như bạn xóa địa chỉ gốc trong sổ tay để làm giấy nháp — sau này cần lại thì chịu.

Nói về tên biến tốt: `list` ở đây là bản thân danh sách, tức phần tử đầu tiên của nó. Nó nên giữ nguyên như vậy. Rõ ràng và đáng tin cậy.

Còn vai trò của `tmp` là đi bộ qua danh sách, giống như `i` trong vòng lặp `for`.

Giải pháp đệ quy

#### Giải pháp đệ quy

Biến thể đệ quy của `printList(list)` theo logic rất đơn giản: để xuất một danh sách, xuất phần tử hiện tại `list`, rồi làm tương tự với `list.next`:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printList(list) {

  alert(list.value); // output the current item

  if (list.next) {
    printList(list.next); // do the same for the rest of the list
  }

}

printList(list);
```

Giờ cái nào tốt hơn?

Về kỹ thuật, vòng lặp hiệu quả hơn. Hai biến thể làm cùng một việc, nhưng vòng lặp không tốn tài nguyên cho các lời gọi function lồng nhau.

Ngược lại, biến thể đệ quy ngắn hơn và đôi khi dễ hiểu hơn.

> **Tóm gọn 1 câu:** Vòng lặp nhanh hơn, đệ quy dễ đọc hơn — chọn tùy ưu tiên của bài toán.

### [Xuất danh sách liên kết đơn theo thứ tự ngược](#output-a-single-linked-list-in-the-reverse-order)

importance: 5

Xuất danh sách liên kết đơn từ tác vụ trước [Xuất danh sách liên kết đơn](/task/output-single-linked-list), nhưng theo thứ tự ngược.

Tạo hai giải pháp: dùng vòng lặp, và dùng đệ quy.

solution

Sử dụng đệ quy

#### Sử dụng đệ quy

Logic đệ quy ở đây hơi xoắn một chút.

Ta cần xuất phần còn lại của danh sách *trước*, rồi mới xuất phần hiện tại:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printReverseList(list) {

  if (list.next) {
    printReverseList(list.next);
  }

  alert(list.value);
}

printReverseList(list);
```

Sử dụng vòng lặp

#### Sử dụng vòng lặp

Biến thể vòng lặp cũng hơi xoắn hơn xuất trực tiếp.

Ta không có cách nào lấy giá trị cuối trong `list`. Cũng không thể "đi ngược lại" — danh sách chỉ có tay nắm hướng tới, không có hướng lui.

Vậy cách làm: đi qua các mục theo thứ tự xuôi, ghi nhớ vào một mảng, rồi xuất mảng đó theo thứ tự ngược:

```
let list = {
  value: 1,
  next: {
    value: 2,
    next: {
      value: 3,
      next: {
        value: 4,
        next: null
      }
    }
  }
};

function printReverseList(list) {
  let arr = [];
  let tmp = list;

  while (tmp) {
    arr.push(tmp.value);
    tmp = tmp.next;
  }

  for (let i = arr.length - 1; i >= 0; i--) {
    alert( arr[i] );
  }
}

printReverseList(list);
```

Xin lưu ý: giải pháp đệ quy thực ra làm đúng điều tương tự. Nó duyệt danh sách, ghi nhớ các mục trong chuỗi lời gọi lồng nhau (trong stack ngữ cảnh thực thi), rồi xuất chúng.

> **Tóm gọn 1 câu:** In ngược danh sách bằng vòng lặp cần một mảng tạm; đệ quy "ẩn" mảng tạm đó trong stack lời gọi.
