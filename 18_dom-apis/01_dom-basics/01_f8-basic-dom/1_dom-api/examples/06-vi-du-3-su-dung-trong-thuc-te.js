function logPageInfo() {
  console.log({
    url: document.URL,
    domain: document.domain,
    title: document.title,
    bodyHeight: document.body.scrollHeight,
    bodyWidth: document.body.clientWidth,
    charCount: document.body.innerText.length,
    elementCount: document.body.children.length,
    lastModified: document.lastModified,
    referrer: document.referrer || "(trang mới)"
  });
}
logPageInfo();
