fetch("/api")
  .then(res => {
    res.json(); // ❌ không return — .then tiếp nhận undefined ngay
  })
  .then(data => console.log(data)); // data = undefined
