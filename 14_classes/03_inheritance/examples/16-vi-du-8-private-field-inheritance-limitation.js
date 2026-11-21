class Parent {
  #secret = "parent-secret";
  getSecret() { return this.#secret; }
}

class Child extends Parent {
  // ❌ Không thể truy cập parent.#secret
  // Chỉ có thể qua parent's public method getSecret()
  reveal() {
    return this.getSecret(); // ✅ qua public method
  }
}

const c = new Child();
console.log(c.getSecret()); // "parent-secret"
// console.log(c.#secret); // ❌ SyntaxError — private field không kế thừa truy cập trực tiếp
