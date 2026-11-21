try {
  null.f(); // đọc thuộc tính/method của null
} catch (e) {
  console.log(e.name, e instanceof TypeError); // "TypeError" true
  console.log(e.message); // "Cannot read properties of null (reading 'f')"
  console.log(e.stack.split('\n')[0]); // "TypeError: Cannot read..."
}
