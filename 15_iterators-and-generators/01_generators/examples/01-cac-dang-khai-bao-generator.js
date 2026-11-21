// Dạng 1: function declaration
function* gen1() {
  yield 1;
  yield 2;
}

// Dạng 2: function expression
const gen2 = function*() {
  yield 'a';
};

// Dạng 3: method trong object
const obj = {
  *values() { yield 1; yield 2; }
};

// Dạng 4: arrow function KHÔNG được (syntax error)
// const gen3 = () => { yield 1; }; // ❌ SyntaxError

// Dạng 5: async generator (ES2018+)
async function* asyncGen() {
  const res = await fetch('/api/data');
  yield await res.json();
}
