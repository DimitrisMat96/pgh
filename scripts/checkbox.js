const checkbox = document.getElementById("understood");
const button = document.getElementById("confirmButton");
const message = document.getElementById("message");

checkbox.checked = false;
checkbox.addEventListener("change", () => {
  button.disabled = !checkbox.checked;
});

button.addEventListener("click", () => {
  if (!checkbox.checked) return;

  message.textContent = "Success";
  message.hidden = false;

  checkbox.disabled = true;
  button.disabled = true;
});
