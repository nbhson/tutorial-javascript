div.onclick = () => console.log('div');
button.onclick = (e) => {
  e.stopPropagation(); // ngăn bubble lên div
  console.log('button');
};

for (const a of document.links)
  a.onclick = (e) => {
    if (e.target.href !== 'http://facebook.com/') e.preventDefault();
  };
