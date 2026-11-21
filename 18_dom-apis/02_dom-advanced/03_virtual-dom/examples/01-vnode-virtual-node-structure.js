// VNode là plain JavaScript object
const vNode = {
  tag: 'div',
  props: { className: 'container', id: 'app' },
  children: [
    { tag: 'h1', props: {}, children: ['Virtual DOM Demo'] },
    { tag: 'p', props: {}, children: ['Counter: 0'] },
    { tag: 'button', props: { onclick: increment }, children: ['Increment'] }
  ]
};
