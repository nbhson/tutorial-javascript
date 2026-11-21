class Config {
  constructor(settings) {
    for (const key of Object.keys(settings)) {
      this[`_${key}`] = settings[key]; // private-like via convention
    }
  }
  get(key) {
    return this[`_${key}`];
  }
}

const cfg = new Config({ host: "localhost", port: 3000 });
console.log(cfg.get("host")); // "localhost"
