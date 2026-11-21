const age = 25;
const hasID = true;
const isStudent = false;

if ((age >= 18 && hasID) || isStudent) {
  console.log("Được vào"); // in ra — age >= 18 và có ID
} else {
  console.log("Từ chối");
}
