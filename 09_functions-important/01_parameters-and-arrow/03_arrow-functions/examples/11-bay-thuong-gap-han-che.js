   const course = {
     name: "JS Basic",
     // ❌ Arrow property — this === window/undefined
     getName: () => this.name,
     // ✅ Method shorthand — this === course
     getName() { return this.name; }
   };
