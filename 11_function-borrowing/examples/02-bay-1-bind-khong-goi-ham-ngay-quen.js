const bound = greet.bind(user);
bound;  // ❌ chỉ là hàm mới, chưa gọi
bound(); // ✅ phải gọi thêm
