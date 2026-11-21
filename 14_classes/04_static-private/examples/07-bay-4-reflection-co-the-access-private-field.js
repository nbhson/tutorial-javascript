class Foo {
  #secret = 42;
}
const f = new Foo();
// ❌ Không được, nhưng technincally:
const key = ReflectownKeys(f); // không hiện private fields
// Private fields không present trong Object.keys, Reflect.ownKeys
// Nhưng có thể dùng WeakMap workaround từ bên ngoài
