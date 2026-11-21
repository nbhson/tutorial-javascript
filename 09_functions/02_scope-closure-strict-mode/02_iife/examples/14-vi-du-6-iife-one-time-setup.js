const app = (function() {
  // One-time initialization
  const config = { debug: false, version: "1.0.0" };
  const events = {};

  // Private helper
  function emit(event, data) {
    if (events[event]) {
      events[event].forEach(fn => fn(data));
    }
  }

  // Public API
  return {
    on(event, fn) {
      (events[event] = events[event] || []).push(fn);
      return this; // chainable
    },
    off(event, fn) {
      if (events[event]) {
        events[event] = events[event].filter(f => f !== fn);
      }
    },
    emit,
    getConfig() { return { ...config }; }
  };
})();

app.on("click", (data) => console.log("clicked", data));
app.emit("click", { x: 10, y: 20 }); // "clicked { x: 10, y: 20 }"
// events và config không accessible từ outside
