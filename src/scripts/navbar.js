export function initNavbar() {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const darkModeToggle = document.getElementById("dark-mode-toggle");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  darkModeToggle?.addEventListener("click", () => {
    // TODO: Implement dark mode toggle behavior with CSS variables and localStorage.
    alert(
      "Dark mode toggle UI is ready. Functionality is intentionally pending.",
    );
  });
}
