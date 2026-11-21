# Đệ quy (Recursion) — Thực hành chi tiết — [Level: Intermediate]

## 🔑 Khái niệm cốt lõi

**Đệ quy** là kỹ thuật mà một hàm **gọi lại chính nó** để giải bài toán bằng cách thu nhỏ nó dần thành những phiên bản đơn giản hơn, cho đến khi gặp **trường hợp cơ sở** (base case) — điều kiện dừng. Ví von quen thuộc: bạn đứng trong hàng người quấn vào nhau và hỏi người trước "mình là người thứ mấy?" — mỗi người hỏi tiếp người trước, đến người đầu tiên đáp "tôi là số 1" thì chuỗi câu trả lời chạy ngược lại cho bạn.

File `app.js` có hai ví dụ kinh điển:

> 📄 **Code ví dụ:** [`examples/01-khai-niem-cot-loi.js`](examples/01-khai-niem-cot-loi.js)

**Cách `factorial(4)` chạy** (step-by-step trace):

```
factorial(4)
= 4 * factorial(3)
= 4 * (3 * factorial(2))
= 4 * (3 * (2 * factorial(1)))
= 4 * (3 * (2 * 1))          ← factorial(1) = 1 (base case)
= 4 * 3 * 2 * 1
= 24
```

**Base case** là điều kiện dừng — nếu thiếu, hàm gọi chính nó không bao giờ kết thúc và nổ `Maximum call stack size exceeded` (tràn ngăn xếp call stack).

**Cơ chế hoạt động**: mỗi lần gọi đệ quy, JavaScript engine tạo một **execution context mới** và push lên **call stack**. Khi base case đạt được, các context lần lượt pop ra, "tháo ngược" từ dưới lên, tính toán và trả về kết quả cuối cùng.

> **Tóm gọn 1 câu:** Đệ quy là "gọi chính mình với bài toán nhỏ hơn" — base case là phanh, call stack là nơi cất từng lớp bài toán chưa xong.

## 📐 Cấu trúc / Cú pháp

Mục này nêu cấu trúc chuẩn của một hàm đệ quy và các pattern phổ biến — đọc để nắm "công thức hai phần" trước khi xem ví dụ phức tạp.

### Cấu trúc cơ bản
> 📄 **Code ví dụ:** [`examples/02-cau-truc-co-ban.js`](examples/02-cau-truc-co-ban.js)

### Two parts rule
Mọi recursive function đúng phải có:
1. **Base case** — điều kiện dừng, không gọi đệ quy tiếp.
2. **Recursive case** — gọi chính mình với input tiến về base case.

### Recursive patterns phổ biến
> 📄 **Code ví dụ:** [`examples/03-recursive-patterns-pho-bien.js`](examples/03-recursive-patterns-pho-bien.js)

> **Tóm gọn 1 câu:** Một hàm đệ quy chuẩn luôn có 2 phần: base case để dừng và recursive case để tiến về chỗ dừng — thiếu một trong hai là "phanh hỏng".

## ✅ Điểm mạnh

Mục này tóm lại vì sao đệ quy đáng học — đặc biệt với dữ liệu phân cấp mà vòng lặp thường xử lý rất vất vả.

1. **Rất tự nhiên** cho bài toán có cấu trúc lặp lại (cây, thư mục, chuỗi lồng nhau) — code gần với định nghĩa toán học.
2. **Code gọn và gần với công thức toán học** — `n! = n * (n-1)!` đọc như công thức, không cần loop phức tạp.
3. **Dễ chứng minh đúng sai** khi base case hợp lý — induction proof áp dụng được.
4. **Hữu ích khi duyệt cấu trúc phân cấp** — comment trả lời lồng nhau, JSON lồng, DOM tree, thư mục.
5. **Kết hợp tốt với chia để trị** (divide & conquer) như quicksort, mergesort, binary search.
6. **Giải quyết bài toán backtracking** — mê cung, sudoku, tạo hoán vị, N-queens.
7. **Không cần biến đếm external** — state được giữ trong call stack frames.
8. **Easy to reason about** cho tree/graph problems — mỗi node xử lý tương tự node con.
9. **Memoization dễ áp dụng** — cache kết quả trung gian để tránh tính lại (fibonacci O(2^n) → O(n)).
10. **Elegant solution** cho problems with recursive structure — AVL trees, expression trees, syntax parsing.

> **Tóm gọn 1 câu:** Đệ quy tỏa sáng nơi dữ liệu "lồng trong lồng": code ngắn như định nghĩa bài toán, gọi là xong.

## ⚠️ Bẫy thường gặp & Hạn chế

Mục này là "bản đồ mìn" của đệ quy — đọc để biết vì sao thiếu base case là nổ stack, và khi nào đệ quy chậm hơn loop.

1. **Phải có base case** — nếu không dẫn đến tràn call stack (stack overflow). JavaScript call stack giới hạn ~10k-15k frames.
   > 📄 **Code ví dụ:** [`examples/04-bay-thuong-gap-han-che.js`](examples/04-bay-thuong-gap-han-che.js)

2. **Mỗi lần gọi đệ quy tốn một frame trong call stack** — độ sâu quá lớn sẽ lỗi (khoảng vài chục nghìn).
   > 📄 **Code ví dụ:** [`examples/05-bay-thuong-gap-han-che.js`](examples/05-bay-thuong-gap-han-che.js)

3. **`fib` kiểu đơn giản có độ phức tạp mũ O(2^n)** — lãng phí (tính lặp lại vô số lần); nên dùng memoization hoặc vòng lặp cho số lớn.
   > 📄 **Code ví dụ:** [`examples/06-bay-thuong-gap-han-che.js`](examples/06-bay-thuong-gap-han-che.js)

4. **Đệ quy đôi khi khó đọc và khó debug** hơn vòng lặp, đặc biệt với người mới — nhiều tầng call stack.
5. **Tail recursion không được optimize** trong JavaScript engines (trừ Safari) — vẫn tạo stack frame mới mỗi lần gọi.
   > 📄 **Code ví dụ:** [`examples/07-bay-thuong-gap-han-che.js`](examples/07-bay-thuong-gap-han-che.js)

6. **Memory leak risk** — mỗi stack frame giữ reference đến biến closure, accumulate memory.
7. **Khó convert từ iterative ↔ recursive** — cần tư duy khác biệt.

> **Tóm gọn 1 câu:** Bẫy số một của đệ quy là "quên phanh" (thiếu base case) và "đường càng đi càng xa" (input không thu nhỏ) — kiểm tra hai điều này trước tiên khi code nổ stack.

## 💡 Khi nào dùng

Mục này là thực đơn tình huống — dữ liệu phân cấp, chia để trị, backtracking đều là "sân nhà" của đệ quy.

1. **Tính giai thừa**, lũy thừa, dãy Fibonacci (nhỏ) — ví dụ kinh điển, base case rõ ràng.
2. **Duyệt cây DOM**, cây thư mục, cây bình luận — cấu trúc phân cấp tự nhiên cho recursion.
3. **Duyệt/flatten object hoặc mảng lồng nhau** nhiều tầng — depth không xác định trước.
4. **Thuật toán chia để trị**: quicksort, mergesort, binary search — split problem in half.
5. **Backtracking**: giải mê cung, sudoku, tạo hoán vị, tám quân hậu — explore all possibilities.
6. **Parse recursive grammar** — JSON, XML, HTML AST, expression trees.
7. **Directory traversal** — đọc hết file trong thư mục và các thư mục con.
8. **Tree data structure operations** — insert, delete, search, traverse BST, AVL.

> **Tóm gọn 1 câu:** Cấu trúc nào tự định nghĩa bằng chính nó (cây, JSON lồng, thư mục) thì đệ quy là công cụ "đo ni đóng giày".

## 🎯 Ví dụ minh họa — Từ cơ bản đến nâng cao

Mục này gồm 10 ví dụ xếp từ cơ bản đến nâng cao — đọc code theo thứ tự là thấy được lộ trình từ giai thừa đến QuickSort.

### Ví dụ 1: Giai thừa (file `app.js`)
> 📄 **Code ví dụ:** [`examples/08-vi-du-1-giai-thua-file-app-js.js`](examples/08-vi-du-1-giai-thua-file-app-js.js)

### Ví dụ 2: Fibonacci (file `app.js`)
> 📄 **Code ví dụ:** [`examples/09-vi-du-2-fibonacci-file-app-js.js`](examples/09-vi-du-2-fibonacci-file-app-js.js)

### Ví dụ 3: Đệ quy duyệt mảng lồng nhau — flatten (file `app.js`)
> 📄 **Code ví dụ:** [`examples/10-vi-du-3-e-quy-duyet-mang-long.js`](examples/10-vi-du-3-e-quy-duyet-mang-long.js)

### Ví dụ 4: Tính tổng mảng bằng đệ quy
> 📄 **Code ví dụ:** [`examples/11-vi-du-4-tinh-tong-mang-bang-e.js`](examples/11-vi-du-4-tinh-tong-mang-bang-e.js)

### Ví dụ 5: Fibonacci với memoization — O(n)
> 📄 **Code ví dụ:** [`examples/12-vi-du-5-fibonacci-voi-memoization-o-n.js`](examples/12-vi-du-5-fibonacci-voi-memoization-o-n.js)

### Ví dụ 6: Duyệt cây DOM (conceptual)
> 📄 **Code ví dụ:** [`examples/13-vi-du-6-duyet-cay-dom-conceptual.js`](examples/13-vi-du-6-duyet-cay-dom-conceptual.js)

### Ví dụ 7: Kiểm tra palindrome (chuỗi đảo ngược)
> 📄 **Code ví dụ:** [`examples/14-vi-du-7-kiem-tra-palindrome-chuoi-ao.js`](examples/14-vi-du-7-kiem-tra-palindrome-chuoi-ao.js)

### Ví dụ 8: Deep clone object bằng đệ quy
> 📄 **Code ví dụ:** [`examples/15-vi-du-8-deep-clone-object-bang-e.js`](examples/15-vi-du-8-deep-clone-object-bang-e.js)

### Ví dụ 9: Directory tree printer
> 📄 **Code ví dụ:** [`examples/16-vi-du-9-directory-tree-printer.js`](examples/16-vi-du-9-directory-tree-printer.js)

### Ví dụ 10: QuickSort — divide and conquer
> 📄 **Code ví dụ:** [`examples/17-vi-du-10-quicksort-divide-and-conquer.js`](examples/17-vi-du-10-quicksort-divide-and-conquer.js)

> **Tóm gọn 1 câu:** Từ giai thừa đến QuickSort — mỗi ví dụ là một nấc thang đưa bạn từ "gọi lại chính mình" đến "chia để trị" đúng nghĩa.

## 🔬 So sánh với alternatives

Mục này đặt đệ quy cạnh loop và các biến thể — đọc để biết bài toán nào nên dùng đệ quy, bài nào nên chuyển sang vòng lặp.

| Phương án | Ưu điểm | Nhược điểm | Phù hợp khi |
|---|---|---|---|
| **Recursion** | Natural cho tree/complex structure | Stack overflow risk, memory overhead | Tree traversal, divide & conquer |
| **Iteration (loop)** | No stack limit, memory efficient | Harder for recursive structures | Linear data, simple loops |
| **Iteration + stack** | Simulate recursion explicitly | More code, manual management | Deep recursion avoidance |
| **Memoization** | O(n) vs O(2^n) for fib | Extra memory for cache | Overlapping subproblems |
| **Tail recursion** | Theoretical O(1) stack | Not supported in JS engines | Theoretical CS, other languages |

> **Cách đọc bảng này:** mỗi dòng là một cách giải bài toán đệ quy; cột **Ưu điểm / Nhược điểm** cân nhắc giúp bạn, cột **Phù hợp khi** trả lời trực tiếp "dùng dòng này lúc nào". Dòng Memoization đáng chú ý nhất khi bài toán lặp tính lại nhiều lần.

## 📊 Performance & Best Practices

Mục này nói về độ phức tạp và thói quen viết tốt — đọc để biết đệ quy nào "đắt" và cách viết cho an toàn.

**Performance analysis**:
- **Naive Fibonacci**: O(2^n) — doubles with each increment. Unusable for n > 40.
- **Memoized Fibonacci**: O(n) time, O(n) space — instant for n < 10000.
- **QuickSort**: O(n log n) average, O(n²) worst case — recursive but practical.
- **Deep recursion (>10k)**: stack overflow in V8 — use iterative or chunk processing.
- **Recursion overhead**: each call creates new stack frame (~hundreds of bytes) — significant for deep trees.

**Best practices**:
- **Luôn có base case** — test với input nhỏ (0, 1, empty array) trước.
- **Giảm input size** mỗi lần gọi — đảm bảo tiến về base case.
- **Dùng memoization** khi có overlapping subproblems (fibonacci, path counting).
- **Convert to iterative** khi depth > 1000 — avoid stack overflow.
- **Tail recursion** — viết để compiler optimize (không được JS support, nhưng good practice).
- **Use `Array.prototype` methods** thay recursion cho flat arrays — `map`, `filter`, `reduce` đã optimized.
- **Profile recursive functions** — `console.time` để đo thời gian, so sánh với iterative version.
- **Guard against infinite recursion** — max depth parameter với fallback to iterative.
- **Prefer iterative for linear problems** — loop hơn recursion cho array sum, flatten (unless depth unknown).
- **Document base case và recursive case** — comment rõ trong code để maintainer hiểu.

**Khi nào nên dùng recursion**:
- ✅ Cấu trúc phân cấp (cây, đồ thị, directory).
- ✅ Divide & conquer algorithms (quicksort, mergesort).
- ✅ Backtracking problems (maze, puzzle, permutation).
- ✅ Depth không xác định trước (nested JSON, comments).
- ❌ Linear iteration — dùng loop thay thế.
- ❌ Deep recursion (>5000 frames) — dùng iterative hoặc chunked processing.

> **Tóm gọn 1 câu:** Dùng đệ quy cho dữ liệu phân cấp, dùng loop cho dữ liệu phẳng — và luôn kiểm tra base case trước cả khi nghĩ đến memoization.

## 🔗 Liên kết chéo

- Tổng quan Functions: `09_functions/README.md` — khái niệm hàm, recursion context.
- Arrow functions: `09_functions/01_parameters-and-arrow/03_arrow-functions/` — arrow trong recursive function.
- Arguments object: `09_functions/01_parameters-and-arrow/05_arguments-object/` — arguments trong recursion.
- Call stack: `09_functions/02_scope-closure-strict-mode/05_function-stack/` — call stack overflow explanation.
- Closure: `09_functions/02_scope-closure-strict-mode/03_closure/` — closure trong memoization.
- Loops: `05_loops-and-iterations/01_loops/` — loop alternative cho recursion.
- Exceptional handling: `07_exceptional-handling/02_try-catch-finally/` — catch stack overflow error.
- Operators: `08_expressions-and-operators/01_operators/` — toán tử trong recursive expression.
