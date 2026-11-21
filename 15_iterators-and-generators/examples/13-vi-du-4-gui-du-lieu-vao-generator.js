function* conversation() {
  const name = yield 'Xin chào, bạn tên gì?';
  console.log('Tên bạn là:', name);
  const age = yield 'Bạn bao nhiêu tuổi?';
  console.log('Tuổi:', age);
  yield 'Hẹn gặp lại!';
}

const chat = conversation();
console.log(chat.next().value);         // 'Xin chào, bạn tên gì?'
console.log(chat.next('Sơn Nguyên').value); // 'Bạn tên là: Sơn Nguyên' → 'Bạn bao nhiêu tuổi?'
console.log(chat.next('25').value);     // 'Tuổi: 25' → 'Hẹn gặp lại!'
chat.next();                            // done: true
