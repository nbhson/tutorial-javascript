const ws = new WeakSet();
ws.add({});      // OK
ws.add([]);      // OK
ws.add(function(){}); // OK
ws.add(null);    // TypeError
ws.add('str');   // TypeError
