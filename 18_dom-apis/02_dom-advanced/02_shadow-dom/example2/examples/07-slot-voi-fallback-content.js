shadow.innerHTML = `
  <div class="container">
    <slot>
      <p>No content provided — showing fallback</p>
    </slot>
  </div>
`;
// Nếu light DOM empty → fallback hiện ra
// Nếu light DOM có content → content project vào slot
