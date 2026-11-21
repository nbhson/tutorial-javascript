// call: thisArg + danh sách đối số rời rạc
result = fn.call(thisArg, arg1, arg2, arg3)

// apply: thisArg + mảng đối số
result = fn.apply(thisArg, [arg1, arg2, arg3])

// bind: thisArg + optional đối số cố định → trả về hàm mới
const newFn = fn.bind(thisArg, arg1, arg2)
result = newFn(arg3, arg4)  // arg1, arg2 đã được chốt
