document.addEventListener("DOMContentLoaded", () => {

  const btnMenu = document.getElementById("menu-btn");
  const menu = document.getElementById("menu-nav");

  if (btnMenu && menu) {
    btnMenu.addEventListener("click", () => {
      menu.classList.toggle("scale-y-0");
      menu.classList.toggle("scale-y-100");
    });
  }

});
