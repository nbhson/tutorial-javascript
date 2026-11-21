const obj = {
  name: "Outer Obj",
  nested() {
    console.log("nested this.name:", this.name); // "Outer Obj"
    
    function inner() {
      // inner() là hàm thường → default binding
      console.log("inner this:", this); // window / undefined
    }
    inner();
  }
};
obj.nested();
