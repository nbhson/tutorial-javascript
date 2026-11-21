// ✅ Most readable
async function run() {
  try {
    const result1 = await step1();
    const result2 = await step2(result1);
    const result3 = await step3(result2);
    const result4 = await step4(result3);
    console.log(result4);
  } catch (err) {
    console.error(err);
  }
}
