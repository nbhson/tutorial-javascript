function safeQuery(selector, context = document) {
  const el = context.querySelector(selector);
  if (!el) {
    console.warn(`Element not found: ${selector}`);
    return null;
  }
  return el;
}

const btn = safeQuery('#submit-btn');
if (btn) {
  btn.addEventListener('click', handleSubmit);
}
