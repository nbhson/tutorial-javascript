// Giả lập filesystem structure
const filesystem = {
  name: "root",
  children: [
    { name: "docs", children: [
      { name: "readme.txt", children: [] },
      { name: "guide.md", children: [] }
    ]},
    { name: "src", children: [
      { name: "app.js", children: [] },
      { name: "utils", children: [
        { name: "helper.js", children: [] }
      ]}
    ]}
  ]
};

function printTree(node, indent = 0) {
  console.log(" ".repeat(indent * 2) + node.name);
  for (const child of node.children) {
    printTree(child, indent + 1);
  }
}
printTree(filesystem);
// root
//   docs
//     readme.txt
//     guide.md
//   src
//     app.js
//     utils
//       helper.js
