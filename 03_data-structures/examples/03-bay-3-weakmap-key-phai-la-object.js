const wm = new WeakMap();
wm.set('string', 'value'); // TypeError
wm.set(123, 'value');      // TypeError
wm.set(null, 'value');     // TypeError
// ONLY objects: {}, [], class instances, functions
