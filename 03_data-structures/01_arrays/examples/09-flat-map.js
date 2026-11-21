const matrix = [[1, 2], [3, 4], [5, 6]];
const flat = matrix.flat();           // [1,2,3,4,5,6]
const flatDeep = [[[1],[2]],[[3],[4]]].flat(2); // [1,2,3,4]
constflatMap = matrix.flatMap(row => row.map(x => x * 2)); // [2,4,6,8,10,12]
