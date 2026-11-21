function applyPatch(container, patches) {
  patches.forEach(patch => {
    switch (patch.type) {
      case 'MOUNT':
        container.appendChild(patch.element);
        break;
      case 'REPLACE':
        container.replaceChild(patch.element, container.firstChild);
        break;
      case 'SET_TEXT':
        patch.element.textContent = patch.text;
        break;
      case 'SET_PROP':
        patch.element.setAttribute(patch.prop, patch.value);
        break;
    }
  });
}
