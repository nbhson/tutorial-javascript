let globalVar = "global";

function level1() {
  let l1Var = "level1";
  function level2() {
    let l2Var = "level2";
    function level3() {
      let l3Var = "level3";
      // Scope chain: level3 → level2 → level1 → global
      console.log(l3Var, l2Var, l1Var, globalVar);
    }
    level3();
  }
  level2();
}
level1(); // "level3" "level2" "level1" "global"
