function safeStringify(value, seen = new WeakSet()) {
  if (typeof value === "object" && value !== null) {
    if (seen.has(value)) return "[Circular]";
    seen.add(value);
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, safeStringify(v, seen)])
    );
  }
  return value;
}

const node = { name: "root" };
node.child = { parent: node };
console.log(JSON.stringify(safeStringify(node))); // không throw
