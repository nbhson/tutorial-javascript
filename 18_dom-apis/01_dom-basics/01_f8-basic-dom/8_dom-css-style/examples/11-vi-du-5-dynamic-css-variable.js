const root = document.documentElement;

// Set CSS custom property
root.style.setProperty('--primary-color', '#e74c3c');
root.style.setProperty('--font-size', '18px');

// Read CSS custom property
const primaryColor = getComputedStyle(root).getPropertyValue('--primary-color').trim();
console.log(primaryColor); // "#e74c3c"
