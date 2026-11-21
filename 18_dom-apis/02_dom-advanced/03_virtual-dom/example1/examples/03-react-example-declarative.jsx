function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Clicked {count} times
    </button>
  );
}
// mỗi lần setCount → React diff + patch, không re-render toàn bộ DOM
