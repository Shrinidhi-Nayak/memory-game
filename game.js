const icons = ['🍎', '🚀', '🐘', '⚽', '🌵', '🎸', '🐙', '🍩'];
const board = document.getElementById('board');
const status = document.getElementById('status');
let open, moves, matched, timer;

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function start() {
  clearTimeout(timer);
  open = []; moves = 0; matched = 0;
  status.textContent = 'Find all 8 pairs.';
  board.innerHTML = '';
  shuffle([...icons, ...icons]).forEach(icon => {
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('aria-label', 'Hidden card');
    card.onclick = () => flip(card, icon);
    board.append(card);
  });
}

function flip(card, icon) {
  if (open.length === 2 || card.classList.contains('open')) return;
  card.classList.add('open');
  card.textContent = icon;
  card.setAttribute('aria-label', icon);
  open.push(card);
  if (open.length < 2) return;

  moves++;
  const [a, b] = open;
  if (a.textContent === b.textContent) {
    matched++;
    open = [];
    status.textContent = matched === icons.length ? `You won in ${moves} moves!` : `Moves: ${moves}`;
  } else {
    status.textContent = `Moves: ${moves}`;
    timer = setTimeout(() => {
      open.forEach(c => {
        c.classList.remove('open');
        c.textContent = '';
        c.setAttribute('aria-label', 'Hidden card');
      });
      open = [];
    }, 800);
  }
}

document.getElementById('restart').onclick = start;
start();
