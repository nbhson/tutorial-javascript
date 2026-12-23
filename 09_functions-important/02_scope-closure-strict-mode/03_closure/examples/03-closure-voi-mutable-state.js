function createManager() {
  let tasks = [];
  return {
    add(task) { tasks.push(task); },
    get() { return [...tasks]; }, // return copy
    complete(index) { tasks.splice(index, 1); }
  };
}
const manager = createManager();
manager.add("task1");
manager.add("task2");
console.log(manager.get()); // ["task1", "task2"]
