"5" - 3;        // 2     — luôn coerce to number
"5" * 2;        // 10
"10" / 2;       // 5
"abc" - 1;      // NaN   — coerce failed
true - false;   // 1     — true→1, false→0
null - 0;       // 0     — null→0
undefined - 1;  // NaN   — undefined→NaN
