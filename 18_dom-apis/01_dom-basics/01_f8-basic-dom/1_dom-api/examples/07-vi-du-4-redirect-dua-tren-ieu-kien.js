function redirectBasedOnTime() {
  const hour = new Date().getHours();
  if (hour < 8 || hour >= 22) {
    document.location.href = "/night-mode";
  }
}
redirectBasedOnTime();
