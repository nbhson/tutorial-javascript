async function risky() {
  const data = await fetch("/api"); // nếu fetch throw → unhandled
}
risky(); // không catch → unhandled rejection
