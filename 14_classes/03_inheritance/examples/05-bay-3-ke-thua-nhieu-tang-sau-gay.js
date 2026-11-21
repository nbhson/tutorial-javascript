class A {}
class B extends A {}
class C extends B {}
class D extends C {} // quá sâu — khó maintain
// Fix: dùng composition thay inheritance
