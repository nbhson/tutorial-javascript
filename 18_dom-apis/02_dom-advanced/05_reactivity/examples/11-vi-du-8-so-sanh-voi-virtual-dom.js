// Proxy Reactivity (direct DOM update)
const proxyState = new Proxy({ count: 0 }, {
  set(target, key, value) {
    target[key] = value;
    document.getElementById('counter').textContent = value;
    return true;
  }
});

// Virtual DOM (diff + patch)
let vdState = { count: 0 };
function render() {
  const vNode = { tag: 'p', children: [`Count: ${vdState.count}`] };
  const patch = diff(oldVNode, vNode);
  applyPatch(document.getElementById('counter'), patch);
  oldVNode = vNode;
}
// Proxy: 1 DOM operation. VDOM: create VNode → diff → patch (3 steps)
