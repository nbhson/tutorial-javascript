form.addEventListener("submit", (e) => {
  e.preventDefault(); // dừng reload trang
  
  if (!emailValid(emailInput.value)) {
    emailInput.classList.add("error");
    return;
  }
  
  // submit qua fetch thay vì reload
  fetch("/api/login", { method: "POST", body: formData })
    .then(res => res.json())
    .then(data => console.log(data));
});
