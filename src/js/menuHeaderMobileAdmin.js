document.addEventListener("DOMContentLoaded", () => {

  const btnAdmin = document.getElementById("menu-admin-btn");
  const menuAdmin = document.getElementById("menu-admin-nav");

  if (btnAdmin && menuAdmin) {
    btnAdmin.addEventListener("click", () => {
      menuAdmin.classList.toggle("scale-y-0");
      menuAdmin.classList.toggle("scale-y-100");
    });
  }

});
