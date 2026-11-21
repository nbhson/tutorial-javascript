// Bẫy 1: mất undefined/function
const special = {
  num: NaN,
  undef: undefined,
  fn: () => "hello",
  sym: Symbol("id"),
  date: new Date("2024-01-01"),
};
console.log(JSON.stringify(special));
// '{"date":"2024-01-01T00:00:00.000Z"}'
// NaN → bị bỏ qua
// undefined → bị bỏ qua
// function → bị bỏ qua
// Symbol → bị bỏ qua
// Date → chuyển thành ISO string
