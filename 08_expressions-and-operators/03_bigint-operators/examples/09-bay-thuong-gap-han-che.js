   JSON.stringify({ id: 123n }); // TypeError: Do not know how to serialize a BigInt
   // ✅ Workaround
   JSON.stringify({ id: "123" }, (_, v) => typeof v === "bigint" ? v.toString() : v);
