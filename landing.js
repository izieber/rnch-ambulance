'use strict';
const tariffData={adult:{swao:8000,mkad:12000,near:17000},child:{mkad:15000,near:17000},resus:{mkad:14000,near:17000}};
const priceFormatter = new Intl.NumberFormat('ru-RU');

document.querySelectorAll('.calculator').forEach(calculator => {
  const locationField = calculator.querySelector('select');
  const swaoOption = locationField.querySelector('[value="swao"]');
  const price = calculator.querySelector('.estimate strong');
  const teamButtons = calculator.querySelectorAll('[data-team]');
  let currentTeam = 'adult';

  function updateEstimate() {
    swaoOption.disabled = currentTeam !== 'adult';
    if (swaoOption.disabled && locationField.value === 'swao') {
      locationField.value = 'mkad';
    }

    const amount = tariffData[currentTeam][locationField.value];
    const needsQuote = typeof amount !== 'number';
    price.textContent = needsQuote ? 'По согласованию' : priceFormatter.format(amount) + ' ₽';
    price.classList.toggle('custom-price', needsQuote);
    teamButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.team === currentTeam)));
  }

  teamButtons.forEach(button => button.addEventListener('click', () => {
    currentTeam = button.dataset.team;
    updateEstimate();
  }));
  locationField.addEventListener('change', updateEstimate);
  updateEstimate();
});

// Загружаем фоновый ролик только на широких экранах, когда разрешено движение.
const heroVideo = document.querySelector('.hero-video');
const mobileLayout = window.matchMedia('(max-width: 600px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateHeroVideo() {
  if (mobileLayout.matches || reducedMotion.matches) {
    if (heroVideo.hasAttribute('src')) {
      heroVideo.pause();
      heroVideo.removeAttribute('src');
      heroVideo.load();
    }
    return;
  }

  if (!heroVideo.hasAttribute('src')) {
    heroVideo.src = heroVideo.dataset.src;
    heroVideo.play().catch(() => {});
  }
}

mobileLayout.addEventListener('change', updateHeroVideo);
reducedMotion.addEventListener('change', updateHeroVideo);
updateHeroVideo();
