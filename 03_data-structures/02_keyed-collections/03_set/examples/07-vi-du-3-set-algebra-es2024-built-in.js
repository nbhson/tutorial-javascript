const frontend = new Set(["HTML", "CSS", "JS", "React"]);
const backend = new Set(["JS", "Node", "React", "SQL"]);

frontend.union(backend);                  // Set {"HTML","CSS","JS","Node","React","SQL"}
frontend.intersection(backend);           // Set {"React"}
frontend.difference(backend);             // Set {"HTML","CSS"}
frontend.symmetricDifference(backend);    // Set {"HTML","CSS","JS","Node","SQL"}
frontend.isSubsetOf(backend);             // false
frontend.isDisjointFrom(backend);         // false

// Fallback cho môi trường cũ:
const unionFallback = new Set([...frontend, ...backend]);
