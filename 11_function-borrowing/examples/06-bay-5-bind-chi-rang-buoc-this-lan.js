const fn = greet.bind(user1);
fn.call(user2);  // vẫn là user1 — bind permanent
