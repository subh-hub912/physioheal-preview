const menu = document.querySelector('header button');
const links = document.querySelector('#links');
const compact = window.matchMedia('(max-width: 850px)');

function setMenu(open) {
  menu.hidden = !compact.matches;
  links.hidden = compact.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close ×' : 'Menu ☰';
}

menu.addEventListener('click', () => setMenu(links.hidden));
links.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !links.hidden) {
    setMenu(false);
    menu.focus();
  }
});
compact.addEventListener('change', () => setMenu(false));
setMenu(false);
// Native scrolling remains available without JavaScript.
const reel = document.querySelector('.reel');
const controls = document.querySelector('#buttons');
const play = document.querySelector('#play');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let timer;

function advance(direction) {
  const step = reel.children[1].offsetLeft - reel.children[0].offsetLeft;
  const last = Math.round((reel.scrollWidth - reel.clientWidth) / step);
  const target = (Math.round(reel.scrollLeft / step) + direction + last + 1) % (last + 1);
  reel.scrollTo({ left: target * step, behavior: reduced.matches ? 'auto' : 'smooth' });
}

function rotate(enabled) {
  clearInterval(timer);
  timer = enabled ? setInterval(() => {
    if (!document.hidden && !reel.matches(':hover')) advance(1);
  }, 5500) : null;
  play.textContent = enabled ? 'Pause' : 'Play';
}

if (reel.children.length > 1) {
  controls.hidden = false;
  play.onclick = () => rotate(!timer);
  for (const [id, direction] of [['prev', -1], ['next', 1]]) {
    document.getElementById(id).onclick = () => {
      rotate(false);
      advance(direction);
    };
  }
  for (const event of ['focusin', 'pointerdown', 'wheel']) {
    reel.addEventListener(event, () => rotate(false));
  }
  reduced.addEventListener('change', () => rotate(false));
  rotate(!reduced.matches);
}
