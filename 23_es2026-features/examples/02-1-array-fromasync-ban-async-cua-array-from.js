// ES2026: mot dong
const result = await Array.fromAsync(stream);

// Tu mang Promise -> mang gia tri (chay tuan tu, khac Promise.all song song)
const promises = [fetch(url1), fetch(url2)];
const responses = await Array.fromAsync(promises);

// Async generator vo han + mapAsync khong ton bo nho
async function* fetchPages(urls) {
  for (const url of urls) yield fetch(url);
}
const pages = await Array.fromAsync(fetchPages(apiUrls));
