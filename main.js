// Toggle password visibility for all password fields

document.querySelectorAll('.togglePassword').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.previousElementSibling;
      const type = input.type === "password" ? "text" : "password";
      input.type = type;
      button.textContent = type === "password" ? "👁" : "🙈";
    });
});