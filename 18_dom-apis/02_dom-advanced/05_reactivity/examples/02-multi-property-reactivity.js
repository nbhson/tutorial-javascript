const state = new Proxy({ count: 0, name: 'App' }, {
  set(target, key, value) {
    target[key] = value;
    
    // Update all dependent UI elements
    const countEl = document.getElementById('counter');
    const nameEl = document.getElementById('name-display');
    
    if (countEl) countEl.textContent = `Count: ${target.count}`;
    if (nameEl) nameEl.textContent = `Name: ${target.name}`;
    
    return true;
  }
});
