function who() { console.log(this); }

who();                          // 1. Default → window/undefined
who.call({ x: 1 });             // 2. Explicit → {x: 1}
({ y: 2, who }).who();          // 3. Implicit → {y: 2}
new who();                      // 4. New → {} (instance mới)
