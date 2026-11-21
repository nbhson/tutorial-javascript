// ✅ Flat structure
function readFile(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, "utf8", (err, data) => err ? reject(err) : resolve(data));
  });
}

readFile("a.txt")
  .then(a => readFile(bFileName(a)))
  .then(b => readFile(cFileName(b)))
  .then(c => console.log(c))
  .catch(err => console.error(err));
