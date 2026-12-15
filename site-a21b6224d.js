const mast = document.querySelector('.mast');
const menu = mast.querySelector('.menu');

function setMenu(open) {
  mast.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) mast.querySelector('nav a').focus({preventScroll: true});
}

menu.addEventListener('click', () => setMenu(!mast.classList.contains('menu-open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mast.classList.contains('menu-open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!mast.contains(event.target) || event.target.closest('a')) setMenu(false);
});
mast.addEventListener('focusout', event => {
  if (event.relatedTarget && !mast.contains(event.relatedTarget)) setMenu(false);
});
matchMedia('(min-width: 926px)').addEventListener('change', () => setMenu(false));

for (const box of document.querySelectorAll('.profile')) {
  const inputs = box.querySelectorAll('button[data-mode]');
  const cap = box.querySelector('figcaption');
  const first = cap.textContent;
  for (const btn of inputs) {
    btn.addEventListener('click', () => {
      const inactive = btn.dataset.mode === 'without';
      box.classList.toggle('no-storage', inactive);
      for (const option of inputs) option.setAttribute('aria-pressed', String(option === btn));
      box.querySelector('.key-store b').textContent = inactive ? 'Curtailed' : 'Stored';
      cap.textContent = inactive ? 'When the grid cannot take the full output, the operator turns down the wind farm and some generation is lost.' : first;
    });
  }
}

function showPartner() {
  const target = document.getElementById(location.hash.slice(1));
  if (target && target.matches('details.partner')) target.open = true;
}
showPartner();
addEventListener('hashchange', showPartner);
