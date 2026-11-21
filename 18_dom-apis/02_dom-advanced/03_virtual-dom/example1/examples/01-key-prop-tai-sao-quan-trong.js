// ✅ Good — stable unique key
items.map(item => h('li', { key: item.id }, item.name))

// ❌ Bad — index as key (problematic khi reorder/delete)
items.map((item, index) => h('li', { key: index }, item.name))
