function logComputedStyles(el) {
  const styles = getComputedStyle(el);
  const props = [
    'display', 'width', 'height', 'padding', 'margin',
    'border', 'color', 'backgroundColor', 'fontSize',
    'fontWeight', 'lineHeight', 'position', 'top', 'left'
  ];
  props.forEach(prop => {
    console.log(`${prop}: ${styles[prop]}`);
  });
}
logComputedStyles(document.querySelector('.box'));
