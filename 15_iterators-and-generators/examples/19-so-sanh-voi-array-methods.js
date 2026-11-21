// Array: EAGER — mỗi bước tạo mảng trung gian
[1, 2, 3, 4].map(x => x * 2).filter(x => x > 2); // 2 mảng tạm

// Iterator: LAZY — 0 mảng trung gian, một thao tác mỗi phần tử
[1, 2, 3, 4].values().map(x => x * 2).filter(x => x > 2).toArray();
