function risky() { console.log("called"); return true; }
false && risky(); // "called" KHÔNG log -- short-circuit đúng
true && risky();  // "called" LOG -- vế phải vẫn evaluate
