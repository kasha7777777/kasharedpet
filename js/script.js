const slider = document.getElementById('slider');
const thumb = document.getElementById('sliderThumb');

// ===== Drag-to-scroll =====
let isDown = false;
let startX = 0;
let scrollLeft = 0;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('dragging');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('dragging');
});

slider.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('dragging');
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 1.5; // скорость перетаскивания
  slider.scrollLeft = scrollLeft - walk;
});

// Touch-поддержка (мобильные)
slider.addEventListener('touchstart', (e) => {
  isDown = true;
  startX = e.touches[0].pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
}, { passive: true });

slider.addEventListener('touchend', () => { isDown = false; });

slider.addEventListener('touchmove', (e) => {
  if (!isDown) return;
  const x = e.touches[0].pageX - slider.offsetLeft;
  const walk = (x - startX) * 1.5;
  slider.scrollLeft = scrollLeft - walk;
}, { passive: true });

// ===== Синхронизация ползунка =====
function updateThumb() {
  const maxScroll = slider.scrollWidth - slider.clientWidth;
  if (maxScroll <= 0) {
    thumb.style.width = '100%';
    thumb.style.left = '0';
    return;
  }
  const ratio = slider.scrollLeft / maxScroll;
  const trackWidth = thumb.parentElement.clientWidth;
  const thumbWidth = thumb.clientWidth;
  thumb.style.left = (ratio * (trackWidth - thumbWidth)) + 'px';
}

slider.addEventListener('scroll', updateThumb);
window.addEventListener('resize', updateThumb);
window.addEventListener('load', updateThumb);

// Клик по треку — переход
thumb.parentElement.addEventListener('click', (e) => {
  const rect = e.currentTarget.getBoundingClientRect();
  const clickRatio = (e.clientX - rect.left) / rect.width;
  const maxScroll = slider.scrollWidth - slider.clientWidth;
  slider.scrollTo({ left: clickRatio * maxScroll, behavior: 'smooth' });
});

// Смена иконок соцсетей при hover и click
document.querySelectorAll('.contacts__social-icon').forEach(icon => {
  const hoverSrc = icon.dataset.hover;
  const activeSrc = icon.dataset.active;
  const defaultSrc = icon.src;

  icon.addEventListener('mouseenter', () => {
    icon.src = `img/${hoverSrc}`;
  });

  icon.addEventListener('mouseleave', () => {
    icon.src = defaultSrc;
  });

  icon.addEventListener('mousedown', () => {
    icon.src = `img/${activeSrc}`;
  });

  icon.addEventListener('mouseup', () => {
    icon.src = `img/${hoverSrc}`;
  });
});

// Бургер-меню
const burgerMenu = document.getElementById('burgerMenu');
const mobileMenu = document.getElementById('mobileMenu');
const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

function toggleMenu() {
  burgerMenu.classList.toggle('active');
  mobileMenu.classList.toggle('active');
  mobileMenuOverlay.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

function closeMenu() {
  burgerMenu.classList.remove('active');
  mobileMenu.classList.remove('active');
  mobileMenuOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

burgerMenu.addEventListener('click', toggleMenu);
mobileMenuOverlay.addEventListener('click', closeMenu);

// Закрытие меню при клике на ссылку
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

// Закрытие меню при изменении размера окна (если перешли на десктоп)
window.addEventListener('resize', () => {
  if (window.innerWidth > 375) {
    closeMenu();
  }
});