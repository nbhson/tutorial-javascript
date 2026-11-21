// idCreator: generator tạo dãy số 0, 1, 2, 3, ... vô hạn
function* idCreator() {
  let i = 0;                        // biến cục bộ được ghi nhớ giữa các lần next()
  while (true) {                    // vòng lặp vô hạn — an toàn vì lazy
    yield i++;                      // nhả i hiện tại, sau đó tăng
  }
}

const ids = idCreator();            // ⚠️ chưa chạy code — chỉ tạo iterator
console.log(ids.next().value);      // 0
console.log(ids.next().value);      // 1
console.log(ids.next().value);      // 2
// Có thể gọi vô hạn lần mà không tốn bộ nhớ thêm
