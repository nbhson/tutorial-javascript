var paragraphElement = document.querySelector("p");

var childNodes = paragraphElement.childNodes;

for (var i = 0; i < childNodes.length; i++) {
  if (childNodes[i].nodeType === Node.TEXT_NODE) {
    console.log("TextNode:", childNodes[i].nodeValue);
  }
}

// Result: "Hello, " và "!".
