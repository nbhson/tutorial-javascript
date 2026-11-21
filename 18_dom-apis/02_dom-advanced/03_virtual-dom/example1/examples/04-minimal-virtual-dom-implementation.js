function h(tag, props, ...children) {
  return { tag, props: props || {}, children };
}

function render(vnode, parent) {
  let el = parent._vnode ? parent._vnode.el : null;
  
  if (!el) {
    el = document.createElement(vnode.tag);
    Object.entries(vnode.props || {}).forEach(([k, v]) => {
      if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v);
    });
    vnode.children.forEach(child => {
      render(typeof child === 'string' 
        ? { tag: '#text', props: {}, children: [], text: child }
        : child, el);
    });
    parent.appendChild(el);
  } else {
    // Diff and patch
    const oldVnode = parent._vnode;
    if (vnode.tag !== oldVnode.tag) {
      parent.replaceChild(document.createElement(vnode.tag), el);
    }
    // ... deeper diff logic
  }
  
  parent._vnode = vnode;
  vnode.el = el;
}
