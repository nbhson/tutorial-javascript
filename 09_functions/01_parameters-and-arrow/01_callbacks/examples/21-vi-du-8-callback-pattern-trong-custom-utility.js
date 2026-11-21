function fetchData(url, onSuccess, onError) {
  // giả lập async
  setTimeout(() => {
    if (url === "/api/users") {
      onSuccess([{ name: "Sơn" }, { name: "An" }]);
    } else {
      onError(new Error("Not found"));
    }
  }, 100);
}

fetchData("/api/users",
  (users) => console.log("Success:", users),
  (err) => console.error("Error:", err.message)
);
// Success: [ { name: 'Sơn' }, { name: 'An' } ]
