export function initNavigation(): void {
  const menuToggle = document.querySelector('.menu-toggle') as HTMLElement;
  const navMenu = document.querySelector('.nav-menu') as HTMLElement;

  menuToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
    menuToggle.classList.toggle('active');
  });

  document.querySelectorAll('.nav-menu a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu?.classList.remove('active');
      menuToggle?.classList.remove('active');
    });
  });
}
