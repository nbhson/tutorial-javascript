// Dedupe
const raw = [1, 2, 2, 3, 3, 3, 4];
const unique = [...new Set(raw)]; // [1, 2, 3, 4]

// Set operations
const a = new Set([1, 2, 3, 4]);
const b = new Set([2, 3, 4, 5]);
const union = new Set([...a, ...b]);              // {1,2,3,4,5}
const intersect = new Set([...a].filter(x => b.has(x))); // {2,3,4}
const diff = new Set([...a].filter(x => !b.has(x)));     // {1}

// Graph BFS với Set visited
function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  while (queue.length) {
    const node = queue.shift();
    if (visited.has(node)) continue;
    visited.add(node);
    queue.push(...(graph[node] || []));
  }
  return visited;
}

// Unique words in text
const text = "hello world hello JavaScript world";
const uniqueWords = [...new Set(text.split(' '))]; // ["hello","world","JavaScript"]
