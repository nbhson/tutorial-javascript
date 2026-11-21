function createElementFromVNode(vNode) {
  if (typeof vNode === 'string' || typeof vNode === 'number') {
    return document.createTextNode(String(vNode));
  }
  
  const el = document.createElement(vNode.tag);
  
  // Set props
  Object.entries(vNode.props || {}).forEach(([key, value]) => {
    if (key.startsWith('on')) {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      el.setAttribute(key, value);
    }
  });
  
  // Set children
  vNode.children.forEach(child => {
    el.appendChild(createElementFromVNode(child));
  });
  
  return el;
}
