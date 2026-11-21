JSON.stringify(new Date());      // "2024-01-01T00:00:00.000Z"
JSON.stringify(/regex/);         // undefined (bỏ qua)
JSON.stringify(() => {});        // undefined
JSON.stringify(new Map());       // {} (mất data)
JSON.stringify(new Set([1,2]));  // []
