const iPhone7 = {
  name: "iPhone 7",
  color: "pink",
  take() {
    console.log(this.name);   // "iPhone 7"
  },
  objChild: {
    name: "child-object",
    methodChild() {
      console.log(this.name); // "child-object" — this = objChild
    }
  }
};
iPhone7.take();              // "iPhone 7"
iPhone7.objChild.methodChild(); // "child-object"
