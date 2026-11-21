console.log({
  url: document.URL,
  domain: document.domain,
  title: document.title,
  bodyHeight: document.body.scrollHeight,
  charCount: document.body.innerText.length,
  cookieCount: document.cookie.split(';').length
});
