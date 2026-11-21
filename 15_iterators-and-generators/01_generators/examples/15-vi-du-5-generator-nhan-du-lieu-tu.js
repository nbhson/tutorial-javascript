function* questionaire() {
  const name = yield 'Tên bạn là gì?';
  console.log('Xin chào,', name);
  const city = yield 'Bạn ở thành phố nào?';
  console.log('Thành phố:', city);
  yield 'Hẹn gặp lại,'+ name + '!';
}

const q = questionaire();
console.log(q.next().value);        // 'Tên bạn là gì?'
console.log(q.next('Sơn Nguyên').value); // 'Xin chào, Sơn Nguyên' → 'Bạn ở thành phố nào?'
console.log(q.next('Hà Nội').value);    // 'Thành phố: Hà Nội' → 'Hẹn gặp lại,Sơn Nguyên!'
q.next();                           // done: true
