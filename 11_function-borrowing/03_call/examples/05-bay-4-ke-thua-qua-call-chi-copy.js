function Parent() { this.x = 1; }
Parent.prototype.add = function() { return this.x + 1; };

function Child() { Parent.call(this); }
// Child.prototype không kế thừa Parent.prototype!
// Cần thêm: Child.prototype = Object.create(Parent.prototype);
