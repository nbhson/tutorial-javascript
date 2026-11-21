function addMatrices(a, b) {
  return a.map((row, i) => row.map((val, j) => val + b[i][j]));
}

function transformMatrix(matrix, fn) {
  return matrix.map(row => fn.apply(null, row));
}

const matrix = [[1, 2], [3, 4]];
console.log(transformMatrix(matrix, (a, b) => a + b)); // [[3], [7]]
