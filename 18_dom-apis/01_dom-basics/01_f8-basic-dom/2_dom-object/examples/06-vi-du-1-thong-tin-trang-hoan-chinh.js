const info = {
  url: document.URL,
  title: document.title,
  domain: document.domain,
  charset: document.characterSet,
  lastModified: document.lastModified,
  referrer: document.referrer || "(trang mới)",
  cookieString: document.cookie || "(không có cookie)",
  compatMode: document.compatMode,
  elementCount: document.body?.children?.length ?? 0
};
console.table(info);
