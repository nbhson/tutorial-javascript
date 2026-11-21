const parent = { who() { return "parent"; } };
const child = Object.create(parent);
child.who();  // "parent" — this = child, method tìm trên prototype
