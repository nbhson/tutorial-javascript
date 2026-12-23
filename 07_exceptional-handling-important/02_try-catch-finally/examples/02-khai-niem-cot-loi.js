try { risky(); }
catch (e) { console.log("catch", e.message); }
finally { console.log("finally"); }
// Kết quả: "catch fail" → "finally"
