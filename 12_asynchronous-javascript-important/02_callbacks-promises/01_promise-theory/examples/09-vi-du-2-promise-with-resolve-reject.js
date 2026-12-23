const checkAge = (age) => {
  return new Promise((resolve, reject) => {
    if (age >= 18) {
      resolve(`Allowed: ${age} years old`);
    } else {
      reject(`Denied: ${age} years old`);
    }
  });
};

checkAge(20)
  .then(msg => console.log(msg))   // "Allowed: 20 years old"
  .catch(err => console.log(err)); // không chạy

checkAge(15)
  .then(msg => console.log(msg))   // không chạy
  .catch(err => console.log(err)); // "Denied: 15 years old"
