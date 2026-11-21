const globalThis = { name: "global" };
const customThis = { name: "custom" };

const arrow = () => console.log(this.name);

arrow.call(customThis);   // "global" — call bị bỏ qua
arrow.apply(customThis);  // "global" — apply bị bỏ qua
arrow.bind(customThis)(); // "global" — bind bị bỏ qua
