class SecureStore {
  #data = {};                  // private field
  #version = 1;                // private field
  
  #encrypt(value) {            // private method
    return `encrypted_${value}`;
  }
  
  set(key, value) {
    this.#data[key] = this.#encrypt(value);
  }
  
  get(key) {
    return this.#data[key];
  }
  
  get version() {
    return this.#version;
  }
}

const store = new SecureStore();
store.set("token", "abc123");
console.log(store.get("token")); // "encrypted_abc123"
// console.log(store.#data);      // ❌ SyntaxError
