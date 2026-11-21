async function* fetchPages(baseUrl) {
  let url = baseUrl;
  while (url) {
    const res = await fetch(url);
    const json = await res.json();
    yield json.items;        // nhả dữ liệu trang hiện tại
    url = json.nextUrl || null;
  }
}

// Sử dụng
for await (const page of fetchPages('https://api.example.com/items')) {
  console.log('Nhận được', page.length, 'items');
}
