class Parent { greet() { return "Parent"; } }
class Child extends Parent {
  // Shorthand method -- super hoạt động
  greet() { return super.greet() + " Child"; }
}
