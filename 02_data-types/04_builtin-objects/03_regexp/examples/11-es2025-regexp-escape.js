const escape = RegExp.escape ?? (s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
