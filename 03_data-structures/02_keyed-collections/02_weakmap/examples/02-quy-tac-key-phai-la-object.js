wm.set({}, 'a');     // OK
wm.set([], 'b');     // OK
wm.set(null, 'c');   // TypeError
wm.set('str', 'd');  // TypeError
wm.set(123, 'e');    // TypeError
