class Singleton {
  static #instance = null;
  
  #secret = "classified";
  
  static getInstance() {
    if (!Singleton.#instance) {
      Singleton.#instance = new Singleton();
    }
    return Singleton.#instance;
  }
  
  getSecret() {
    return this.#secret;
  }
}

const s1 = Singleton.getInstance();
const s2 = Singleton.getInstance();
console.log(s1 === s2);     // true — cùng instance
console.log(s1.getSecret()); // "classified"
