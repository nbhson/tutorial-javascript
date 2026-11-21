function Component() {
  const [count, setCount] = useState(0);
  // Nếu setState bằng -0 rồi +0, React (với Object.is) coi là THAY ĐỔI → re-render.
  // Nếu là 0 → 0, Object.is(0, 0) = true → không re-render.
  setCount(-0);
  setCount(0); // vẫn re-render vì Object.is(-0, 0) === false
}
