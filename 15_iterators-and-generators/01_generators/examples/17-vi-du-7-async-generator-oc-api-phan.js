async function* fetchPages(baseUrl) {
  let url = baseUrl;
  while (url) {
    const res = await fetch(url);
    const json = await res.json();
    yield json.items;              // nhả data trang hiện tại
    url = json.nextUrl || null;    // chuẩn bị trang kế
  }
}

// Dùng:
for await (const page of fetchPages('https://api.example.com/items')) {
  console.log('Trang có', page.length, 'items');
}
