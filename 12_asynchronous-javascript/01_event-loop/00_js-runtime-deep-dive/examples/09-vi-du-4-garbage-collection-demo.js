function createLeak() {
  const data = new Array(1000000);
  setTimeout(() => {
    console.log("Timer fires, data may still be referenced");
  }, 1000);
  // data vẫn tồn tại vì setTimeout closure giữ reference
}
createLeak();
