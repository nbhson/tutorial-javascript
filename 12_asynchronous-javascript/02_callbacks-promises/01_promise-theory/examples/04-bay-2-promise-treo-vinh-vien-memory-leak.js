const broken = new Promise((resolve, reject) => {
  // không gọi resolve cũng không gọi reject
  // Promise sẽ pending mãi mãi
});
broken.then(() => console.log("never runs"));
