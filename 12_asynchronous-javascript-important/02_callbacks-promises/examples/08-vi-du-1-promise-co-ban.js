const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success"), 1000);
});
p.then((msg) => console.log(msg))   // Success
 .catch((err) => console.log(err))
 .finally(() => console.log("Done"));
