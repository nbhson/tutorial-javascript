class Database {
  static #instance = null;     // singleton private static
  
  static getInstance() {
    if (!Database.#instance) {
      Database.#instance = new Database();
    }
    return Database.#instance;
  }
  
  #connections = [];
  
  connect(url) {
    this.#connections.push(url);
  }
}
