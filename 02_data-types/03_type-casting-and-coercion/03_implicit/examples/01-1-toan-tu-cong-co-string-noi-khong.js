"5" + 3;        // "53"  — có string → CONCATENATE
1 + true;       // 2     — không có string → coerce both to number (true → 1)
"a" + true;     // "atrue" — có string → concatenate
5 + " apples";  // "5 apples"
"" + 1 + 2;     // "12"   — left-to-right: ""+1="1", then "1"+2="12"
1 + 2 + "";     // "3"    — left-to-right: 1+2=3, then 3+""="3"
