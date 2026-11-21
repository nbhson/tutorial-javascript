const btn = document.querySelector('#action-btn');

btn.addEventListener('click', () => console.log('Handler 1: log'));
btn.addEventListener('click', () => console.log('Handler 2: analytics'));
btn.addEventListener('click', () => console.log('Handler 3: update UI'));

// Click → in 3 dòng theo thứ tự
