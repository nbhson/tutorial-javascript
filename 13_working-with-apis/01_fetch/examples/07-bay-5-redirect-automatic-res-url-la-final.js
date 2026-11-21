fetch("http://example.com/redirect")
  .then(res => console.log(res.url)); 
// "https://example.com/" — sau khi redirect
