Promise.reject("Oops").then(() => {}); 
// Unhandled rejection warning in console
// Fix: thêm .catch(() => {})
