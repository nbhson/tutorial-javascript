   const calculator = {
     value: 0,
     // ❌ Arrow method — this không trỏ calculator
     add: (n) => { this.value += n; },
     // ✅ Function method
     subtract(n) { this.value -= n; }
   };
