const navigation = document.querySelector('.top-nav');
const menuButton = navigation.querySelector('.nav-toggle');
const educationMenu = navigation.querySelector('.education-menu');
const educationSummary = educationMenu.querySelector('summary');
const compactLayout = window.matchMedia('(max-width: 64rem)');

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  educationMenu.open = false;
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  if (isOpen) {
    closeMenu();
  } else {
    menuButton.setAttribute('aria-expanded', 'true');
  }
});

educationMenu.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse' && !compactLayout.matches) {
    educationMenu.open = true;
  }
});

educationMenu.addEventListener('pointerleave', (event) => {
  if (event.pointerType === 'mouse' && !compactLayout.matches && !educationMenu.matches(':focus-within')) {
    educationMenu.open = false;
  }
});

educationMenu.addEventListener('focusout', (event) => {
  if (!educationMenu.contains(event.relatedTarget)) {
    educationMenu.open = false;
  }
});

navigation.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  if (educationMenu.open) {
    educationMenu.open = false;
    educationSummary.focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    closeMenu();
  }
});

document.addEventListener('click', (event) => {
  if (!navigation.contains(event.target)) {
    closeMenu();
  } else if (!educationMenu.contains(event.target)) {
    educationMenu.open = false;
  }
});

compactLayout.addEventListener('change', closeMenu);
menuButton.hidden = false;
