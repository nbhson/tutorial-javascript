const teacher = {
  firstName: "Thu",
  lastName: "Minh",
};

function greet(greeting, message) {
  return `${greeting} ${this.firstName} ${this.lastName}, ${message}`;
}

// apply: đối số trong mảng
console.log(greet.apply(teacher, ["Em chào cô", "Cô dạy môn gì thế?"]));
// Em chào cô Thu Minh, Cô dạy môn gì thế?

// tương đương với call (danh sách)
console.log(greet.call(teacher, "Em chào cô", "Cô dạy môn gì thế?"));
