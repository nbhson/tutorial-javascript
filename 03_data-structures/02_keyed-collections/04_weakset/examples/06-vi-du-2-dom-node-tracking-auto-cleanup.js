// DOM node tracking — auto cleanup
const trackedElements = new WeakSet();

function track(el) {
  trackedElements.add(el);
  el.addEventListener('click', () => {
    if (trackedElements.has(el)) {
      console.log('clicked tracked element');
    }
  });
}

document.querySelectorAll('.watch').forEach(track);
// Khi el bị remove từ DOM và không còn ref -> WeakSet entry tự GC
