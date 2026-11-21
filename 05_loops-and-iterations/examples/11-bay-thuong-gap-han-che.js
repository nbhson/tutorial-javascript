   const langs = ["HTML", "CSS"];
   for (const v of langs) console.log(typeof v); // "string", "string"
   for (const k in langs) console.log(typeof k); // "string", "string" ← đây là key "0", "1"
