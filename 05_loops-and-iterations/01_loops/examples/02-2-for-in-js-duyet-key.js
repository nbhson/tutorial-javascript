const myInfo = { name: "Sơn Nguyễn", age: 18 };
for (const key in myInfo) {
  console.log(key, myInfo[key]); // name Sơn Nguyễn / age 18
}

const langs = ["HTML", "CSS", "JS"];
for (const key in langs) {
  console.log(key, langs[key]); // "0" HTML / "1" CSS / "2" JS
}
