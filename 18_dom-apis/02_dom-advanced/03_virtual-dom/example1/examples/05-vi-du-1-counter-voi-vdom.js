let count = 0;

function render() {
  const container = document.getElementById('app');
  const oldVNode = container._vnode;
  
  const newVNode = {
    tag: 'div',
    children: [
      { tag: 'p', children: [`Count: ${count}`] },
      { tag: 'button', props: { onclick: () => { count++; render(); } }, children: ['Increment'] }
    ]
  };
  
  const patch = diff(oldVNode, newVNode);
  applyPatch(container, patch);
  container._vnode = newVNode;
}
