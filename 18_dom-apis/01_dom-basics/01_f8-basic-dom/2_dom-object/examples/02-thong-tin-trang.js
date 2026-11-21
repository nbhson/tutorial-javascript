const info = {
  url: document.URL,
  title: document.title,
  domain: document.domain,
  charset: document.characterSet,
  lastModified: document.lastModified,
  referrer: document.referrer || "(trang mới)",
  compatMode: document.compatMode,
  cookieCount: document.cookie ? document.cookie.split(';').length : 0
};
console.table(info);
