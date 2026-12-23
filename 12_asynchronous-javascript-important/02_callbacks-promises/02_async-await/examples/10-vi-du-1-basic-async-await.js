async function getUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!res.ok) throw new Error("Bad request");
  return res.json();
}

async function main() {
  try {
    const user = await getUser(1);
    console.log(user.name); // Leanne Graham
  } catch (err) {
    console.error(err.message);
  }
}
main();
