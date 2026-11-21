class App {
  constructor() { this.count = 0; }
  increment() { this.count++; }
}
const app = new App();
setTimeout(app.increment, 1000); // ❌ this không phải app
// Fix: app.increment.bind(app) hoặc arrow method
