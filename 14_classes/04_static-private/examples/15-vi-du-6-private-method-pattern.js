class EncryptionService {
  #key = "my-secret-key";
  
  #encrypt(text) {
    return text.split("").map(c => 
      String.fromCharCode(c.charCodeAt(0) + 1)
    ).join("");
  }
  
  #decrypt(text) {
    return text.split("").map(c => 
      String.fromCharCode(c.charCodeAt(0) - 1)
    ).join("");
  }
  
  encode(message) {
    return this.#encrypt(message);
  }
  
  decode(encoded) {
    return this.#decrypt(encoded);
  }
}

const svc = new EncryptionService();
const encoded = svc.encode("Hello");
const decoded = svc.decode(encoded);
console.log(decoded); // "Hello"
// svc.#encrypt("test"); // ❌ SyntaxError
