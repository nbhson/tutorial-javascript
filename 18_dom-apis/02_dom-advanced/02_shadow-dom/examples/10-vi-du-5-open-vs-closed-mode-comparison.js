// Mode open
const openHost = document.getElementById('open-host');
const openRoot = openHost.attachShadow({ mode: 'open' });
openRoot.innerHTML = '<p>Open mode</p>';
console.log(openHost.shadowRoot); // ShadowRoot { ... } ✅ accessible

// Mode closed
const closedHost = document.getElementById('closed-host');
const closedRoot = closedHost.attachShadow({ mode: 'closed' });
closedRoot.innerHTML = '<p>Closed mode</p>';
console.log(closedHost.shadowRoot); // null ❌ not accessible from outside
