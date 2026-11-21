// Doc ket qua tu nhieu trang API nhu mot stream duy nhat
function* paginate() {
  for (const page of pages) yield* fetchPage(page);
}
const firstTen = Iterator.concat(page1Items, page2Items, morePages())
  .filter(i => i.active)
  .take(10)
  .toArray(); // chỉ fetch/duyệt đủ 10 phần tử đầu
