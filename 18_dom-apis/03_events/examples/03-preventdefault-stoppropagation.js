// preventDefault — chặn hành vi mặc định
div.onclick = () => console.log('div');
button.onclick = (e) => { e.stopPropagation(); console.log('button'); };

// Ngăn điều hướng mặc định của các link cụ thể
for (const a of document.links)
  a.onclick = (e) => { if (e.target.href !== 'http://facebook.com/') e.preventDefault(); };
