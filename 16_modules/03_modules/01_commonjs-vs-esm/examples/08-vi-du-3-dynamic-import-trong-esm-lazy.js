// ESM — load module theo điều kiện runtime
async function loadModule(flag) {
  if (flag) {
    const mod = await import('./heavy-module.js');
    mod.init();
  }
}
button.addEventListener('click', () => loadModule(true));
