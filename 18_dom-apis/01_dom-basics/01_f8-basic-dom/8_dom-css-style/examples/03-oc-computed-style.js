const box = document.querySelector(".box");
const styles = getComputedStyle(box);

console.log(styles.width);          // "200px" (kể cả từ class)
console.log(styles.backgroundColor); // "rgb(255, 127, 80)" (converted to rgb)
console.log(styles.display);        // "block"
console.log(styles.opacity);        // "1"
