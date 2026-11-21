// IC tại position `obj.prop`
// Cache state: { expected_class: ClassA, offset: 8 }

// Call 1: obj có ClassA → IC hit → direct offset 8 access (fast)
// Call 2: obj có ClassB → IC miss → lookup ClassB → update IC → slower
// Call 3: obj có ClassA → IC hit again → fast
