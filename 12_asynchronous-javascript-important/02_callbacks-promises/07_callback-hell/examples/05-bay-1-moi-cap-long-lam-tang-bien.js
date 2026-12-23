step1(function(a) {
  step2(a, function(b) {
    step3(b, function(c) {
      // a, b, c đều accessible — nhưng chỉ trong scope này
      // muốn dùng ra ngoài? phải lift lên
    });
  });
});
