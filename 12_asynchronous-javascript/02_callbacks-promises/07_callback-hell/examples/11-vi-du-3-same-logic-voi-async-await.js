// ✅ Most readable
async function readFiles() {
  try {
    const a = await readFile("a.txt");
    const b = await readFile(bFileName(a));
    const c = await readFile(cFileName(b));
    console.log(c);
  } catch (err) {
    console.error(err);
  }
}
readFiles();
