try {
  decodeURIComponent("%"); // percent encode sai
} catch (e) {
  console.log(e.name); // "URIError"
  console.log(e.message); // "URI malformed"
}
