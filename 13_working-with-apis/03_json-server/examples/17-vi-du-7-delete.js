fetch("http://localhost:3000/courses/1", {
  method: "DELETE"
})
  .then(res => {
    console.log("Deleted:", res.status === 200);
  });
