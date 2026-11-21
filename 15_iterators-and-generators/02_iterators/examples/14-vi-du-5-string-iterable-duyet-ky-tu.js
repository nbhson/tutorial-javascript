const str = 'JavaScript';
for (const char of str) {
  console.log(char); // J, a, v, a, S, c, r, i, p, t
}

// Spread string thành array
const chars = [...str]; // ['J','a','v','a','S','c','r','i','p','t']
