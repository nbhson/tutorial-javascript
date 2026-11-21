// Mixin: thêm behavior vào class
const Serializable = {
  toJSON() {
    return Object.entries(this)
      .filter(([k]) => !k.startsWith("_"))
      .reduce((obj, [k, v]) => { obj[k] = v; return obj; }, {});
  }
};

class Entity {
  constructor(id) { this.id = id; }
}

// Apply mixin
Object.assign(Entity.prototype, Serializable);

const entity = new Entity(123);
console.log(entity.toJSON()); // { id: 123 }
