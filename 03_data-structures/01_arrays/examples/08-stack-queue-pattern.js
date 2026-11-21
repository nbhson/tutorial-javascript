// Stack (LIFO)
const stack = [];
stack.push(1); stack.push(2);
stack.pop(); // 2

// Queue (FIFO)
const queue = [];
queue.push(1); queue.push(2);
queue.shift(); // 1

// Deque (double-ended)
const deque = [];
deque.push(3);      // right
deque.unshift(1);   // left
deque.pop();        // 3 (right)
deque.shift();      // 1 (left)
