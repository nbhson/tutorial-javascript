// 1. Định nghĩa VDOM tree
const vdom = {
  tag: "div",
  props: { className: "app" },
  children: [
    { tag: "h1", props: {}, children: ["Hello"] },
    { tag: "p", props: {}, children: ["Virtual DOM demo"] }
  ]
};

// 2. Render VDOM → actual DOM
function render(vnode, container) {
  const el = document.createElement(vnode.tag);
  Object.entries(vnode.props || {}).forEach(([k, v]) => {
    if (k.startsWith("on")) el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  });
  vnode.children?.forEach(child => {
    el.appendChild(
      typeof child === "string" 
        ? document.createTextNode(child)
        : render(child, container)
    );
  });
  container.appendChild(el);
  return el;
}

// 3. Diff đơn giản
function diff(oldTree, newTree) {
  if (oldTree.tag !== newTree.tag) return "REPLACE";
  // so sánh props, children recurse...
}
