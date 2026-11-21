const fn = sayHi.bind(user1);
fn.call(user2); // vẫn là user1 — bind đã khóa permanent
