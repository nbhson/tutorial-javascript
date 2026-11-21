// Map → Object
const obj = Object.fromEntries(m);

// Object → Map
const mapFromObj = new Map(Object.entries({ a: 1, b: 2 }));

// Map → JSON (với convert)
const json = JSON.stringify(Object.fromEntries(m));

// JSON → Map
const m2 = new Map(Object.entries(JSON.parse(json)));
