if (!Object.is) {
  Object.is = function (x, y) {
    // Trường hợp giống === :
    if (x === y) {
      // Lưu ý đặc biệt duy nhất: 0 === -0 nhưng Object.is(-0, 0) phải là false.
      // Mẹo: 1/0 = +Infinity, 1/-0 = -Infinity → phân biệt được hai dấu zero
      return x !== 0 || 1 / x === 1 / y;
    }
    // Trường hợp khác === : NaN !== NaN, nhưng Object.is(NaN, NaN) = true
    // (x !== x chỉ đúng khi x là NaN — đây là cách nhận diện NaN duy nhất trước Number.isNaN)
    return x !== x && y !== y;
  };
}
