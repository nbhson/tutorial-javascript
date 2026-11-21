const box = document.querySelector('#box');
box.outerHTML = '<span>replaced</span>';
// box vẫn trỏ đến <div> CŨ (bây giờ detached từ DOM)
// querySelector('#box') giờ trả về <span> mới
console.log(box.tagName); // "DIV" — old element
console.log(document.querySelector('#box').tagName); // "SPAN" — new element
