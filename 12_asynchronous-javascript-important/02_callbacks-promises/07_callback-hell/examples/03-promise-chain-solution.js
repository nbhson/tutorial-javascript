// ✅ Flat structure
step1()
  .then(result1 => step2(result1))
  .then(result2 => step3(result2))
  .then(result3 => step4(result3))
  .then(result4 => console.log(result4))
  .catch(err => console.error(err));
