'use strict';
const tariffData={adult:{swao:8000,mkad:12000,near:15000},child:{mkad:15000,near:17000},resus:{mkad:14000,near:17000}};
let currentTeam='adult';
const locationField=document.getElementById('location');
function updateEstimate(){
 const team=tariffData[currentTeam],swaoOption=locationField.querySelector('[value="swao"]');
 swaoOption.disabled=currentTeam!=='adult';
 if(swaoOption.disabled&&locationField.value==='swao')locationField.value='mkad';
 const location=locationField.value,amount=team[location],price=document.getElementById('estimate-price');
 const needsQuote=typeof amount!=='number';
 price.textContent=needsQuote?'По согласованию':new Intl.NumberFormat('ru-RU').format(amount)+' ₽';
 price.classList.toggle('custom-price',needsQuote);
 document.querySelectorAll('[data-team]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.team===currentTeam)));
}
 document.querySelectorAll('[data-team]').forEach(b=>b.addEventListener('click',()=>{currentTeam=b.dataset.team;updateEstimate();}));
 locationField.addEventListener('change',updateEstimate);updateEstimate();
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
