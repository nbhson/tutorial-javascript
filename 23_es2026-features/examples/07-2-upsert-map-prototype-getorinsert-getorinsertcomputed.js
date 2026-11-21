const byDepartment = new Map();
for (const emp of employees) {
  byDepartment.getOrInsertComputed(emp.dept, () => []).push(emp);
}
