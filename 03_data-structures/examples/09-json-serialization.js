const data = { name: 'A', scores: [90, 85, 92] };
const json = JSON.stringify(data, null, 2);
const parsed = JSON.parse(json);
