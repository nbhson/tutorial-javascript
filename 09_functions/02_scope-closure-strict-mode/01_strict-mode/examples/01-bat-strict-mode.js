// 1. Toàn file
"use strict";
function example() { /* strict rules apply */ }

// 2. Trong <script> tag
<script>"use strict";</script>

// 3. Trong hàm (local strict)
function localStrict() {
  "use strict";
  // chỉ áp dụng trong hàm này
}
