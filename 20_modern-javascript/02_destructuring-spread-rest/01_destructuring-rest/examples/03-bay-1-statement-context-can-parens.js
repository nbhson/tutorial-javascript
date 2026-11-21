const { a } = obj;        // OK
{ a } = obj;              // SyntaxError!
({ a } = obj);            // OK — wrap in parens
