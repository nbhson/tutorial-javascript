// Trong HTML:
// <a href="javascript:void(0)" onclick="doSomething()">Click</a>
// void(0) đảm bảo không navigate đi đâu cả

// Trong JS thuần:
const noop = () => void console.log("this logs but returns undefined");
noop(); // in "this logs but returns undefined" rồi return undefined
