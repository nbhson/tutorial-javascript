const bound = Math.max.bind(null); // vô nghĩa — Math.max không dùng this
bound([1, 2, 3]); // NaN
