async function typeText(element, text, speed = 50) {
  element.textContent = ''; // start empty
  for (const char of text) {
    element.textContent += char; // textContent nhanh, không reflow nhiều
    await new Promise(r => setTimeout(r, speed));
  }
}
typeText(document.querySelector('#output'), 'Hello World!', 80);
