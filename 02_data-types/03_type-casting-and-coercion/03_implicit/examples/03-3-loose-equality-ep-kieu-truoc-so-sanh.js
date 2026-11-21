null == undefined;   // true  — special rule: null và undefined bằng nhau
0 == false;          // true  — false coerced to 0
"" == 0;             // true  — "" coerced to 0
"5" == 5;            // true  — "5" coerced to 5
true == 1;           // true  — true coerced to 1
null == 0;           // false — null only equals undefined
NaN == NaN;          // false — NaN NEVER equals anything, even itself
