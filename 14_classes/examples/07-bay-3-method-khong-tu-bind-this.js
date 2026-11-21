class Button {
  constructor(label) { this.label = label; }
  click() { console.log(this.label); }
}
const btn = new Button("Submit");
const fn = btn.click;
fn(); // ❌ undefined — this mất context
// Fix: btn.click.bind(btn) hoặc arrow field
