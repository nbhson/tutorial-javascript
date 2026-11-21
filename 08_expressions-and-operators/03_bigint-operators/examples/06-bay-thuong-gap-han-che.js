   10n + 1;  // TypeError: Cannot mix BigInt and other types
   10n + BigInt(1); // 11n ✓
   Number(10n) + 1; // 11 ✓
