// Truoc ES2026: phai viet vong lap thu cong
const result = [];
for await (const chunk of stream) {
  result.push(chunk);
}
