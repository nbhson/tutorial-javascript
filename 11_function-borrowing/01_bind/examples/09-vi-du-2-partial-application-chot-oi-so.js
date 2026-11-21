function getFullName(age, city) {
  return `${this.firstName} ${this.lastName}, ${age} tuổi, ${city}`;
}

// Chốt age = 18, city còn lại khi gọi
const getName = getFullName.bind(student, 18);
console.log(getName("HCMC")); // "Dang Son, 18 tuổi, HCMC"
