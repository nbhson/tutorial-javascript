// Utility: convert any callback-style function to promise
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn(...args, (err, result) => err ? reject(err) : resolve(result));
    });
  };
}

// Usage
const readFileAsync = promisify(fs.readFile);
const unlinkAsync = promisify(fs.unlink);

// Bây giờ dùng async/await
async function processFiles() {
  const a = await readFileAsync("a.txt", "utf8");
  const b = await readFileAsync("b.txt", "utf8");
  console.log(a, b);
}
