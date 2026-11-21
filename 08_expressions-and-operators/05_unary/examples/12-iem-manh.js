   const payload = { id: 1, password: "secret", name: "Sơn" };
   delete payload.password; // dọn sebelum send
   fetch("/api/update", { body: JSON.stringify(payload) });
