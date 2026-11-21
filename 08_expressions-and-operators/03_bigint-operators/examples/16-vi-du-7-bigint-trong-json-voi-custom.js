const data = {
  userId: 9007199254740993n,
  amount: 10000000000000001n,
  timestamp: Date.now(),
};

// Serialize — phải convert BigInt to string
const json = JSON.stringify(data, (_, value) =>
  typeof value === "bigint" ? value.toString() + "n" : value
);
console.log(json); // '{"userId":"9007199254740993n","amount":"10000000000000001n","timestamp":...}'

// Deserialize
const parsed = JSON.parse(json, (_, value) =>
  typeof value === "string" && value.endsWith("n") ? BigInt(value.slice(0, -1)) : value
);
console.log(parsed.userId); // 9007199254740993n
