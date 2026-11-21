const host = document.querySelector("#host");
const shadow = host.attachShadow({ mode: "open" | "closed" });
shadow.innerHTML = `<style>.box{color:red}</style><div class="box">Tôi trong shadow</div>`;
