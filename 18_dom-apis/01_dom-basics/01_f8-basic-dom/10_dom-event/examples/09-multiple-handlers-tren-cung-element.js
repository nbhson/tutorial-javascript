btn.addEventListener('click', () => console.log('handler 1'));
btn.addEventListener('click', () => console.log('handler 2'));
// Click → in "handler 1" rồi "handler 2" (theo thứ tự đăng ký)
