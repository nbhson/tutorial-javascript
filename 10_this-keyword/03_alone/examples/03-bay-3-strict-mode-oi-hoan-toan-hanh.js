function whoAmI() { return this; }
whoAmI();     // window (non-strict)
// Với "use strict":
whoAmI();     // undefined
