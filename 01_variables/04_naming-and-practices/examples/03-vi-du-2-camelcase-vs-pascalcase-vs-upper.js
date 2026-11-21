// camelCase — biến và hàm
let userCount = 5;
let totalScore = 0;
function calculateTotal(items) { return items.reduce((s, i) => s + i.price, 0); }

// PascalCase — class/constructor
class User { constructor(name) { this.name = name; } }
const product = new Product();

// UPPER_SNAKE_CASE — hằng số
const MAX_RETRY_COUNT = 3;
const API_BASE_URL = "https://api.example.com";
const DEFAULT_TIMEOUT_MS = 5000;
