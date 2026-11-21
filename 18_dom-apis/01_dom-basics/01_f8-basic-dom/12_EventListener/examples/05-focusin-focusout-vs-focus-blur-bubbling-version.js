// focus/blur KHÔNG bubble
container.addEventListener('focus', () => console.log('container focus'), true);
input.addEventListener('focus', () => console.log('input focus'));
// Click input → chỉ in "input focus" (container listener không chạy vì không bubble)

// focusin/focusout CÓ bubble
container.addEventListener('focusin', () => console.log('container focusin'));
input.addEventListener('focusin', () => console.log('input focusin'));
// Click input → in "input focusin" rồi "container focusin" (bubble up)
