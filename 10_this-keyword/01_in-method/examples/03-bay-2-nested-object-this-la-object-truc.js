const company = {
  name: "FPT",
  dept: {
    name: "JS Team",
    label() { return `${this.name} @ ${company.name}`; }
  }
};
company.dept.label();  // "JS Team @ FPT" — this = dept, NOT company
