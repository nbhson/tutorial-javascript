class Team {
  static members = [];
  
  constructor(name) {
    this.name = name;
    Team.members.push(this);
  }
  
  static getMembers() {
    return Team.members.map(m => m.name);
  }
}

new Team("Alice");
new Team("Bob");
new Team("Charlie");
console.log(Team.getMembers()); // ["Alice", "Bob", "Charlie"]
