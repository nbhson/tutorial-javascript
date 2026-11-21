Promise.any([
  Promise.reject("a"),
  Promise.reject("b")
])
  .catch(err => console.log(err)); 
// AggregateError: All promises were rejected
