const parent = document.querySelector('#parent');
const child = document.querySelector('#child');
parent.appendChild(child); // child di chuyển từ vị trí cũ sang cuối parent
// child KHÔNG bị copy — nó biến khỏi vị trí cũ
