// Code chạy được cả hai môi trường
console.log("Env:", typeof globalThis !== "undefined" ? "globalThis available" : "missing");
console.log("Is browser:", typeof window !== "undefined");
console.log("Is Node:", typeof process !== "undefined" && process.versions?.node);
