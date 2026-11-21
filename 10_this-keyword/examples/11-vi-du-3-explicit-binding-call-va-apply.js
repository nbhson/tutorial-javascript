const student = { name: "Minh" };
const teacher = { name: "Thảo" };

function introduce() {
  return `Tôi tên là ${this.name}`;
}

introduce.call(student); // "Tôi tên là Minh"   — call ép this = student
introduce.apply(teacher); // "Tôi tên là Thảo"   — apply ép this = teacher
