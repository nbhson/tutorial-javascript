const age = 25;
const hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("Đủ điều kiện lái xe"); // in ra
} else if (age >= 18 && !hasLicense) {
  console.log("Đủ tuổi nhưng chưa có bằng");
} else {
  console.log("Chưa đủ 18 tuổi");
}
