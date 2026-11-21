// helper.js
function createVNode(tag, props, children) {
  return { tag, props: props || {}, children: children || [] };
}

function render(vNode, container) {
  const oldVNode = container._vNode || null;
  const patches = diff(oldVNode, vNode);
  applyPatches(container, patches);
  container._vNode = vNode;
}

function diff(oldVNode, newVNode) {
  if (!oldVNode) return [{ type: 'MOUNT', element: createElement(newVNode) }];
  if (oldVNode.tag !== newVNode.tag) {
    return [{ type: 'REPLACE', element: createElement(newVNode) }];
  }
  const patches = [];
  if (oldVNode.children.length !== newVNode.children.length) {
    patches.push({ type: 'REPLACE', element: createElement(newVNode) });
  } else {
    newVNode.children.forEach((child, i) => {
      patches.push(...diff(oldVNode.children[i], child));
    });
  }
  return patches;
}

function createElement(vNode) {
  if (typeof vNode === 'string') return document.createTextNode(vNode);
  const el = document.createElement(vNode.tag);
  Object.entries(vNode.props || {}).forEach(([k, v]) => {
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  });
  vNode.children.forEach(c => el.appendChild(createElement(c)));
  return el;
}

function applyPatches(container, patches) {
  patches.forEach(patch => {
    if (patch.type === 'MOUNT') container.appendChild(patch.element);
    else if (patch.type === 'REPLACE') {
      container.textContent = '';
      container.appendChild(patch.element);
    }
  });
}

// app.js
let count = 0;
function render() {
  const vnode = createVNode('div', null, [
    createVNode('h1', null, ['Counter App']),
    createVNode('p', null, [`Count: ${count}`]),
    createVNode('button', { onclick: () => { count++; render(); } }, ['Increment'])
  ]);
  render(vnode, document.getElementById('app'));
}
render();
