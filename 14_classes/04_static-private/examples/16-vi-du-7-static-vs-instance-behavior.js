class Robot {
  static totalBuilt = 0;
  
  constructor(model) {
    this.model = model;
    Robot.totalBuilt++;
  }
  
  static info() {
    return `Robots built: ${Robot.totalBuilt}`;
  }
  
  describe() {
    return `I am a ${this.model} robot`;
  }
}

const r1 = new Robot("Atlas");
const r2 = new Robot("Optimus");
console.log(Robot.info());       // "Robots built: 2"
console.log(r1.describe());      // "I am a Atlas robot"
console.log(r2.describe());      // "I am a Optimus robot"
// console.log(r1.info());       // ❌ TypeError: r1.info is not a function
