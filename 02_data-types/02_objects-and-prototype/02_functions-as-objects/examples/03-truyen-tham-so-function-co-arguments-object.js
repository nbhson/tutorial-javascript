function argumentFunc() {
  console.log(arguments);
  // { '0': 'LOG 1', '1': 'LOG 2', '2': 'LOG 3', length: 3 }
  for (const item of arguments) {
    console.log(item);  // LOG 1 / LOG 2 / LOG 3
  }
}
argumentFunc('LOG 1', 'LOG 2', 'LOG 3');
