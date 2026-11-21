const blog = {
  title: "JS Basics",
  printTitle() {
    console.log(this.title);
  }
};

blog.printTitle();           // ✅ "JS Basics"
const fn = blog.printTitle;
fn();                        // ❌ undefined — this bị mất
// Sửa bằng bind:
fn.bind(blog)();             // ✅ "JS Basics"
// Sửa bằng arrow wrapper:
const safeFn = () => blog.printTitle();
safeFn();                    // ✅ "JS Basics"
