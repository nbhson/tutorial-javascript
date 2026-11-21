const obj = { count: 0 };
obj.count?.toFixed(2);  // "0.00" — 0 KHÔNG phải nullish, vẫn access được
obj.missing?.foo;       // undefined — nullish, an toàn
