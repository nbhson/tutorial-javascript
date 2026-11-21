function processItems(items, processor) {
  const results = [];
  for (const item of items) {
    try {
      results.push(processor(item));
    } catch (e) {
      console.error(`Failed to process ${item}:`, e.message);
      // Tiếp tục xử lý các item khác
    }
  }
  return results;
}
