const arr = [];
arr['name'] = 'test';  // thêm property, KHÔNG phải element
arr.length;            // 0 — không tính property
Array.isArray(arr);    // true — vẫn là array
