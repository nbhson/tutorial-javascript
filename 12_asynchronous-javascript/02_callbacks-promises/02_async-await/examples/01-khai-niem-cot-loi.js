async function fetchProducts() {
  try {
    const response = await fetch(".../products.json"); // chờ fetch()
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json(); // chờ parse JSON
    console.log(data[0].name);
  } catch (error) {
    console.error(`Could not get products: ${error}`);
  }
}
