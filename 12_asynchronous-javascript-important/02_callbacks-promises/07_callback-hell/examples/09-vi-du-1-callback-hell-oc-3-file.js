// ❌ Callback hell
const fs = require("fs");

fs.readFile("a.txt", "utf8", function(err, a) {
  if (err) return console.error(err);
  fs.readFile(bFileName(a), "utf8", function(err, b) {
    if (err) return console.error(err);
    fs.readFile(cFileName(b), "utf8", function(err, c) {
      if (err) return console.error(err);
      console.log(c);
    });
  });
});
