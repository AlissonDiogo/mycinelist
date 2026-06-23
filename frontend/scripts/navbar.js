document.addEventListener("DOMContentLoaded", () => {
  const userNameDisplay = document.getElementById("user-name-display");
  const btnLogout = document.getElementById("btn-logout");

  if (userNameDisplay) {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.nome) {
      userNameDisplay.innerHTML = `<a href="#">${user.nome}</a>`;
    }
  }

  if (btnLogout) {
    btnLogout.addEventListener("click", () => {
      localStorage.removeItem("user");
      window.location.href = "../index.html";
    });
  }
});
