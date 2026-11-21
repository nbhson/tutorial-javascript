const testValues = ["42", "42px", "  42  ", "abc", "", "12.5", "12.5.6", "-3.14"];

for (const v of testValues) {
  console.log(
    `Input: "${v}"`,
    `| Number: ${Number(v)}`,
    `| parseInt: ${parseInt(v, 10)}`,
    `| parseFloat: ${parseFloat(v)}`
  );
}
/*
Input: "42"          | Number: 42         | parseInt: 42   | parseFloat: 42
Input: "42px"        | Number: NaN        | parseInt: 42   | parseFloat: 42
Input: "  42  "      | Number: 42         | parseInt: 42   | parseFloat: 42
Input: "abc"         | Number: NaN        | parseInt: NaN  | parseFloat: NaN
Input: ""            | Number: 0          | parseInt: NaN  | parseFloat: NaN
Input: "12.5"        | Number: 12.5       | parseInt: 12   | parseFloat: 12.5
Input: "12.5.6"      | Number: NaN        | parseInt: 12   | parseFloat: 12.5
Input: "-3.14"       | Number: -3.14      | parseInt: -3   | parseFloat: -3.14
*/
