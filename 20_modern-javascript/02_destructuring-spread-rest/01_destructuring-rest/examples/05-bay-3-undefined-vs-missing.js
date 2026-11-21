const { x = 10 } = {};     // x = 10 (missing → default)
const { x = 10 } = { x: undefined }; // x = 10 (undefined → default)
const { x = 10 } = { x: null };      // x = null (null ≠ undefined, KHÔNG dùng default)
