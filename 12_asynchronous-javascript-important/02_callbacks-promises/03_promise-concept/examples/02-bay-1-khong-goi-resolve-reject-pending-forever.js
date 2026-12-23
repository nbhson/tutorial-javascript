const broken = new Promise((resolve, reject) => {
  // quên gọi resolve hoặc reject
  console.log("doing work...");
  // không có resolve/reject ở đây!
});
broken.then(() => console.log("never runs"));
broken.catch(() => console.log("never runs either"));
