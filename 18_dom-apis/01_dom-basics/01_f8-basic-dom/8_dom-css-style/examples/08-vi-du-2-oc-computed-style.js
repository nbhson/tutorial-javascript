const box = document.querySelector(".box");
const styles = getComputedStyle(box);

console.log(styles.width);           // "200px" (kể cả từ class)
console.log(styles.backgroundColor); // "rgb(255, 127, 80)"
console.log(styles.display);         // "block"
console.log(styles.opacity);         // "1"

// Parse thành số
const w = parseInt(styles.width, 10); // 200
const h = parseInt(styles.height, 10); // 100
