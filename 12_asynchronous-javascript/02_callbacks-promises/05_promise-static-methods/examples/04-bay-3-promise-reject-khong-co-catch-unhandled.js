Promise.reject("Oops"); // unhandled rejection warning
// Fix: Promise.reject("Oops").catch(() => {});
