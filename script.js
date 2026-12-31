const PEOPLE = [
  { id: 1,  name: "Luz Rendón",        code: "JP-01-LUZ", thumb: "assets/cartas/p01_1.jpg", message: "Mami hermosa, gracias por ser mi raíz, mi refugio y la ternura que me sostiene siempre. Que el 2027 te devuelva en paz y alegría todo lo que das." },
  { id: 2,  name: "Freddy Vargas",     code: "JP-02-FRE", thumb: "assets/cartas/p02_1.jpg", message: "Papá bello, gracias por tu ejemplo, tu fuerza callada y por caminar a mi lado en cada reto. ¡Por un 2027 lleno de salud y orgullo!" },
  { id: 3,  name: "Jhon Vargas",       code: "JP-03-JHO", thumb: "assets/cartas/p03_1.jpg", message: "Hermano mayor, gracias por abrir camino, por la complicidad y por estar firme cuando hace falta. ¡Vamos por un 2027 gigante!" },
  { id: 4,  name: "Emmanuel Vargas",   code: "JP-04-EMM", thumb: "assets/cartas/p04_1.jpg", message: "Hermanito menor, qué alegría verte crecer y compartir la vida contigo. Que el 2027 te traiga juegos, sueños cumplidos y mucha luz." },
  { id: 5,  name: "Jeffrey Vargas",    code: "JP-05-JEF", thumb: "assets/cartas/p05_1.jpg", message: "Hermano del medio, gracias por el equilibrio, las risas y ese lazo que nunca se suelta. ¡Feliz 2027, hermano!" },

  { id: 6,  name: "Valentina Ramos",   code: "JP-06-VAL", thumb: "assets/cartas/p06_1.jpg", message: "Hermana del alma, gracias por leerme sin que haga falta explicar tanto y por hacer el 2026 más luminoso. ¡Feliz 2027!" },
  { id: 7,  name: "María Sanchez",     code: "JP-07-MAR", thumb: "assets/cartas/p07_1.jpg", message: "Hermana del alma, valoro tu lealtad, tu palabra honesta y ese cariño que se queda. ¡Que el 2027 te abrace con todo!" },
  { id: 8,  name: "Valentina Villani", code: "JP-08-VIL", thumb: "assets/cartas/p08_1.jpg", message: "Hermana del alma, cada charla contigo deja huella. Gracias por estar en mi historia este año. ¡Feliz 2027!" },
  { id: 9,  name: "Laura Perlaza",     code: "JP-09-LAU", thumb: "assets/cartas/p09_1.jpg", message: "Mejor amiga bella, gracias por tu calidez, tu escucha y por cuidar mi mundo con tanta nobleza. ¡Por un 2027 inolvidable!" },
  { id: 10, name: "Daniela Peña",      code: "JP-10-DAN", thumb: "assets/cartas/p10_1.jpg", message: "Dani preciosa, gracias por tantos ratos que sanan y por tu forma tan tuya de acompañar. ¡Feliz 2027!" },

  { id: 11, name: "Carolina Gil",      code: "JP-11-CAR", thumb: "assets/cartas/p11_1.jpg", message: "Caro bella, gracias por tu afecto sincero y por hacer más amables los días difíciles. ¡Que el 2027 venga lleno de alegría!" },
  { id: 12, name: "Valeria Jimenez",   code: "JP-12-VAJ", thumb: "assets/cartas/p12_1.jpg", message: "Val preciosa, gracias por tu chispa, tu cariño y por aligerar el camino cuando pesa. ¡Feliz 2027!" },
  { id: 13, name: "Giuiliana Medina",  code: "JP-13-GIU", thumb: "assets/cartas/p13_1.jpg", message: "Mi bella, para mí eres como otra madre: gracias por tu cuidado, tu consejo y tu corazón abierto. ¡Feliz 2027!" },
  { id: 14, name: "Bryan Palacios",    code: "JP-14-BRY", thumb: "assets/cartas/p14_1.jpg", message: "Bry, amigo súper genial, gracias por la hermandad, las risas y por estar sin poses. ¡Vamos por un 2027 con toda!" },
  { id: 15, name: "Esteban Gómez",     code: "JP-15-EST", thumb: "assets/cartas/p15_1.jpg", message: "Amigo súper genial, gracias por el parche real, la confianza y por sumar en este 2026. ¡Feliz 2027, bro!" },

  { id: 16, name: "Katherine Rengifo", code: "JP-16-KAT", thumb: "assets/cartas/p16_1.jpg", message: "Prima bella, gracias por el cariño de casa y por hacer que la familia se sienta tan cerca. ¡Feliz 2027!" },
  { id: 17, name: "Johann Rengifo",    code: "JP-17-JOH", thumb: "assets/cartas/p17_1.jpg", message: "Primo bello, gracias por la buena vibra, las charlas y por compartir este tramo. ¡Por un 2027 lleno de cosas buenas!" },
  { id: 18, name: "Jackeline Marin",   code: "JP-18-JAC", thumb: "assets/cartas/p18_1.jpg", message: "Tía preciosa, gracias por tu ternura, tu presencia y por quererme tanto. ¡Que el 2027 te colme de bendiciones!" },
  { id: 19, name: "Luis Rengifo",      code: "JP-19-LUI", thumb: "assets/cartas/p19_1.jpg", message: "Tío, gracias por tu respaldo, tu palabra y por cuidar a mi tía y a los nuestros. ¡Feliz 2027!" },
  { id: 20, name: "Everardo Marin",    code: "JP-20-EVE", thumb: "assets/cartas/p20_1.jpg", message: "Abuelo bello, valoro cada historia, tu calma y el legado que nos regalas. ¡Que el 2027 te cuide con mucha salud!" },

  { id: 21, name: "Blanca Arias",      code: "JP-21-BLA", thumb: "assets/cartas/p21_1.jpg", message: "Abuela bella, gracias por tus oraciones, tus abrazos y por ser memoria viva de amor. ¡Feliz 2027!" },
  { id: 22, name: "Diego Marin",       code: "JP-22-DIE", thumb: "assets/cartas/p22_1.jpg", message: "Tío, gracias por estar presente en la historia familiar y por los momentos compartidos. ¡Feliz 2027!" },
  { id: 23, name: "Stephanie Lozano",  code: "JP-23-STE", thumb: "assets/cartas/p23_1.jpg", message: "Gran amiga, gracias por tu nobleza y por acompañar este año con tanta sinceridad. ¡Que el 2027 te sonría!" },
  { id: 24, name: "Daniela Salazar",   code: "JP-24-DAS", thumb: "assets/cartas/p24_1.jpg", message: "Gran amiga, gracias por tu alegría y por dejar recuerdos que valen oro en mi 2026. ¡Feliz 2027!" },
  { id: 25, name: "Jessica Machado",   code: "JP-25-JES", thumb: "assets/cartas/p25_1.jpg", message: "Jessi bella, gran amiga, gracias por tu cercanía y por hacer parte de mi círculo de confianza. ¡Feliz 2027!" },

  { id: 26, name: "Ginner Lozada",     code: "JP-26-GIN", thumb: "assets/cartas/p26_1.jpg", message: "Ginner bello, gran amigo, gracias por las ideas, el apoyo y las conversaciones reales. ¡Vamos por un 2027 de logros!" },
  { id: 27, name: "Kalimba Hernandez", code: "JP-27-KAL", thumb: "assets/cartas/p27_1.jpg", message: "Amigo, gracias por tu autenticidad, las risas y por sumar en este año. ¡Feliz 2027!" },
  { id: 28, name: "Willy Posso",       code: "JP-28-WIL", thumb: "assets/cartas/p28_1.jpg", message: "Gran amigo, gracias por la lealtad y por estar siempre con buena disposición. ¡Feliz 2027, hermano!" },
  { id: 29, name: "Miguel Quintero",   code: "JP-29-MIG", thumb: "assets/cartas/p29_1.jpg", message: "Migue, gran amigo, gracias por el humor, el respaldo y los buenos ratos del 2026. ¡Feliz 2027!" },

  { id: 30, name: "Anderson Bedoya",   code: "JP-30-AND", thumb: "assets/cartas/p30_1.jpg", message: "Andy, gran amigo, gracias por la amistad franca y por acompañarme en este camino. ¡Feliz 2027!" },

  { id: 31, name: "Leidy Lool",        code: "JP-31-LEI", thumb: "assets/cartas/p31_1.jpg", message: "Amiga, gracias por tu cariño genuino y por haber hecho parte de este año. ¡Que el 2027 venga brillante!" },
  { id: 32, name: "Juliana Arenas",    code: "JP-32-JUL", thumb: "assets/cartas/p32_1.jpg", message: "Amiga, gracias por tu sensibilidad y por los momentos compartidos en el 2026. ¡Feliz 2027!" },
  { id: 33, name: "Dania Medina",      code: "JP-33-DAN", thumb: "assets/cartas/p33_1.jpg", message: "Amiga, gracias por tu dulzura y por estar en momentos que importan. ¡Feliz 2027!" },
  { id: 34, name: "Juan Uribe",        code: "JP-34-JUA", thumb: "assets/cartas/p34_1.jpg", message: "Amigo, gracias por la amistad y por cerrar el 2026 sumando. ¡Que el 2027 te traiga grandes cosas!" },
  { id: 35, name: "Vicky Agredo",      code: "JP-35-VIC", thumb: "assets/cartas/p35_1.jpg", message: "Gracias por ser tan buena conmigo y por ese cariño maternal que se siente en casa. ¡Feliz 2027!" }
];

const STORAGE_KEY = 'unlockedCards2026';
const POSTIT_KEY = 'postits2026';
const DB_BASE = 'https://navidad-2027-jp-default-rtdb.firebaseio.com';

const unlockedIds = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'));
const savedNotes = JSON.parse(localStorage.getItem(POSTIT_KEY) || '{}');

const wallEl = document.getElementById('photoWall');
const treeEl = document.getElementById('treeCards');
const searchEl = document.getElementById('treeSearch');
const hintEl = document.getElementById('treeMatchHint');
const boardEl = document.getElementById('postitBoard');
const slotSelect = document.getElementById('postitSlot');
const postitCodeEl = document.getElementById('postitCode');
const postitErrorEl = document.getElementById('postitError');

let activePerson = null;
let searchQuery = '';
let isSyncing = false;
const verifiedCodes = new Map();

const NOTE_COLORS = ['#a9c4f5', '#fff59d', '#f7a8b8', '#c8f29b', '#a7f3d0', '#d8b4fe', '#fed7aa', '#f8fafc'];

const TREE_SPOTS = [
  [50, 21],
  [43, 29], [57, 29],
  [37, 37], [50, 37], [63, 37],
  [31, 45], [43, 45], [57, 45], [69, 45],
  [26, 53], [38, 53], [50, 53], [62, 53], [74, 53],
  [22, 61], [34, 61], [45, 61], [55, 61], [66, 61], [78, 61],
  [18, 70], [29, 70], [40, 70], [50, 70], [60, 70], [71, 70], [82, 70],
  [22, 79], [36, 79], [50, 79], [64, 79], [78, 79], [16, 86], [84, 86]
];

const ENVELOPE_FALLBACK_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120">
      <rect width="160" height="120" rx="8" fill="#7a1c30"/>
      <polygon points="0,0 80,66 160,0" fill="#9c223b" stroke="#f9e79f" stroke-width="3"/>
      <polyline points="0,120 72,56 88,56 160,120" fill="#5e1323" stroke="#f9e79f" stroke-width="2.5"/>
      <circle cx="80" cy="64" r="14" fill="#d4af37" stroke="#fff5c2" stroke-width="2"/>
    </svg>`
  );

function renderWall() {
  if (!wallEl) return;
  wallEl.innerHTML = '';

  PEOPLE.forEach((person, idx) => {
    const isRevealed = unlockedIds.has(person.id);
    const card = document.createElement('div');
    card.className = `polaroid ${isRevealed ? 'revealed' : 'unrevealed'}`;
    card.style.setProperty('--rot', `${idx % 2 === 0 ? -3 : 3}deg`);

    card.innerHTML = `
      <span class="polaroid-badge">${isRevealed ? 'Revelada' : 'Por revelar'}</span>
      <img src="${person.thumb}" alt="${person.name}" onerror="this.src='assets/yo.jpg'">
      <span>${person.name}</span>
    `;

    card.addEventListener('click', () => {
      if (!isRevealed) return;
      document.getElementById('wallModalImg').src = person.thumb;
      document.getElementById('wallModalCaption').textContent = person.name;
      document.getElementById('wallModal').classList.remove('hidden');
    });

    wallEl.appendChild(card);
  });
}

function renderTree() {
  if (!treeEl) return;
  treeEl.innerHTML = '';

  const q = searchQuery.trim().toLowerCase();
  const matchesList = q
    ? PEOPLE.filter(p => p.name.toLowerCase().includes(q) || String(p.id) === q)
    : [];

  if (hintEl) {
    if (!q) {
      hintEl.textContent = '';
    } else if (matchesList.length === 1) {
      hintEl.textContent = `Tu carta es la #${matchesList[0].id} (${matchesList[0].name}). Haz clic en ella en el árbol.`;
    } else if (matchesList.length > 1) {
      hintEl.textContent = `Coincidencias: ${matchesList.map(m => `#${m.id} ${m.name}`).join(' · ')}`;
    } else {
      hintEl.textContent = 'No encontré ese nombre en la lista.';
    }
  }

  PEOPLE.forEach((person, idx) => {
    const [x, y] = TREE_SPOTS[idx] || [50, 50];
    const isUnlocked = unlockedIds.has(person.id);
    const matches = !q || person.name.toLowerCase().includes(q) || String(person.id).includes(q);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tree-letter ${isUnlocked ? 'unlocked' : ''} ${q && matches ? 'matched' : ''}`;
    btn.style.left = `${x}%`;
    btn.style.top = `${y}%`;
    btn.style.opacity = matches ? '1' : '0.2';
    btn.dataset.name = person.name;
    btn.setAttribute('aria-label', `Abrir carta de ${person.name}`);

    const imgSrc = isUnlocked ? person.thumb : 'assets/carta.png';

    btn.innerHTML = `
      <div class="envelope-img-wrap">
        <img src="${imgSrc}" alt="Carta de ${person.name}" onerror="this.onerror=null;this.src='${isUnlocked ? 'assets/yo.jpg' : ENVELOPE_FALLBACK_SVG}'">
        <span class="envelope-num-tag">${person.id}</span>
      </div>
    `;

    btn.addEventListener('click', () => openCodePrompt(person));
    treeEl.appendChild(btn);
  });
}

function initPostitSelect() {
  if (!slotSelect || slotSelect.options.length) return;
  PEOPLE.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.id;
    opt.textContent = `Post-it #${p.id} — ${p.name}`;
    slotSelect.appendChild(opt);
  });
}

function renderPostits() {
  if (!boardEl) return;
  initPostitSelect();
  boardEl.innerHTML = '';

  PEOPLE.forEach((p, i) => {
    const note = savedNotes[p.id];
    const color = NOTE_COLORS[i % NOTE_COLORS.length];
    const rot = ((i % 5) - 2) * 1.4;
    const el = document.createElement('div');
    el.className = 'sticky-note';
    el.style.setProperty('--note-bg', color);
    el.style.setProperty('--note-rot', `${rot}deg`);
    el.innerHTML = `
      <p>${note?.text ? note.text : 'Deja aquí tu agradecimiento o deseo para el 2027...'}</p>
      <strong>${note?.author ? note.author : p.name}</strong>
    `;
    el.addEventListener('click', () => {
      if (slotSelect) slotSelect.value = p.id;
      document.getElementById('postitAuthor').value = note?.author || p.name;
      document.getElementById('postitText').value = note?.text || '';
      if (postitCodeEl) {
        postitCodeEl.value = verifiedCodes.get(p.id) || '';
      }
      if (postitErrorEl) postitErrorEl.textContent = '';
      document.getElementById('postitText').focus();
    });
    boardEl.appendChild(el);
  });
}

function openCodePrompt(person) {
  activePerson = person;
  document.getElementById('codeModalName').textContent = person.name;
  const input = document.getElementById('codeInput');
  input.value = '';
  document.getElementById('codeError').textContent = '';
  document.getElementById('codeModal').classList.remove('hidden');
  setTimeout(() => input.focus(), 50);
}

async function saveUnlockedToCloud(personId) {
  try {
    const res = await fetch(`${DB_BASE}/unlockedCards/${personId}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(true)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    console.warn('No se pudo guardar el desbloqueo en la nube:', err);
  }
}

async function savePostitToCloud(id, payload) {
  try {
    const res = await fetch(`${DB_BASE}/postits/${id}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    console.warn('No se pudo guardar el post-it en la nube:', err);
  }
}

async function syncFromCloud() {
  if (isSyncing) return;
  isSyncing = true;
  try {
    const [unlockedRes, notesRes] = await Promise.all([
      fetch(`${DB_BASE}/unlockedCards.json`, { cache: 'no-store' }),
      fetch(`${DB_BASE}/postits.json`, { cache: 'no-store' })
    ]);

    if (!unlockedRes.ok || !notesRes.ok) {
      throw new Error(`HTTP ${unlockedRes.status} / ${notesRes.status}`);
    }

    const unlockedData = (await unlockedRes.json()) || {};
    const notesData = (await notesRes.json()) || {};

    const prevUnlocked = JSON.stringify([...unlockedIds].sort((a, b) => a - b));
    const prevNotes = JSON.stringify(savedNotes);

    unlockedIds.clear();
    Object.entries(unlockedData).forEach(([id, val]) => {
      if (val) unlockedIds.add(Number(id));
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...unlockedIds]));

    Object.keys(savedNotes).forEach(k => delete savedNotes[k]);
    if (notesData && typeof notesData === 'object') {
      Object.entries(notesData).forEach(([k, v]) => {
        if (v) savedNotes[k] = v;
      });
    }
    localStorage.setItem(POSTIT_KEY, JSON.stringify(savedNotes));

    const nextUnlocked = JSON.stringify([...unlockedIds].sort((a, b) => a - b));
    const nextNotes = JSON.stringify(savedNotes);

    if (prevUnlocked !== nextUnlocked) {
      renderWall();
      renderTree();
    }
    if (prevNotes !== nextNotes) {
      renderPostits();
    }
  } catch (err) {
    console.warn('Sin conexión a la nube, usando caché local:', err);
  } finally {
    isSyncing = false;
  }
}

function unlockCard() {
  if (!activePerson) return;
  const input = document.getElementById('codeInput').value.trim().toUpperCase();

  if (input === activePerson.code.toUpperCase()) {
    unlockedIds.add(activePerson.id);
    verifiedCodes.set(activePerson.id, activePerson.code.toUpperCase());
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...unlockedIds]));
    saveUnlockedToCloud(activePerson.id);

    renderTree();
    renderWall();
    if (typeof burst === 'function') {
      burst(window.innerWidth * 0.5, window.innerHeight * 0.45);
    }

    document.getElementById('codeModal').classList.add('hidden');
    document.getElementById('letterPersonName').textContent = activePerson.name;
    document.getElementById('letterImg').src = activePerson.thumb;
    document.getElementById('letterText').textContent = activePerson.message;
    document.getElementById('cardModal').classList.remove('hidden');
  } else {
    document.getElementById('codeError').textContent = 'Código incorrecto. Revisa el mensaje que te envié.';
  }
}

const navLinks = document.querySelectorAll('.quick-nav a[data-nav]');
const trackedSections = [...navLinks]
  .map(a => ({ link: a, el: document.getElementById(a.dataset.nav) }))
  .filter(item => item.el);

function updateActiveNav() {
  if (!trackedSections.length) return;

  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

  let currentId = trackedSections[0].el.id;

  if (atBottom) {
    currentId = trackedSections[trackedSections.length - 1].el.id;
  } else {
    const triggerLine = window.scrollY + window.innerHeight * 0.35;
    for (const item of trackedSections) {
      if (item.el.offsetTop <= triggerLine) {
        currentId = item.el.id;
      }
    }
  }

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.nav === currentId);
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav);
updateActiveNav();

slotSelect?.addEventListener('change', () => {
  const id = Number(slotSelect.value || 1);
  if (postitCodeEl) {
    postitCodeEl.value = verifiedCodes.get(id) || '';
  }
  if (postitErrorEl) postitErrorEl.textContent = '';
});

document.getElementById('postitSaveBtn')?.addEventListener('click', () => {
  const id = Number(slotSelect?.value || 1);
  const person = PEOPLE.find(p => p.id === id);
  const enteredCode = (postitCodeEl?.value || '').trim().toUpperCase();
  const author = document.getElementById('postitAuthor').value.trim() || person?.name || `Invitado #${id}`;
  const text = document.getElementById('postitText').value.trim();

  if (postitErrorEl) postitErrorEl.textContent = '';

  if (!person || enteredCode !== person.code.toUpperCase()) {
    if (postitErrorEl) {
      postitErrorEl.textContent = 'Código incorrecto para ese post-it. Solo puedes publicar o editar el tuyo.';
    }
    postitCodeEl?.focus();
    return;
  }

  if (!text) {
    if (postitErrorEl) {
      postitErrorEl.textContent = 'Escribe tu deseo o agradecimiento antes de pegar el post-it.';
    }
    document.getElementById('postitText')?.focus();
    return;
  }

  verifiedCodes.set(id, person.code.toUpperCase());
  const payload = { author, text, updatedAt: Date.now() };
  savedNotes[id] = payload;
  localStorage.setItem(POSTIT_KEY, JSON.stringify(savedNotes));
  savePostitToCloud(id, payload);
  renderPostits();
  if (postitErrorEl) {
    postitErrorEl.style.color = '#a7f3d0';
    postitErrorEl.textContent = 'Post-it guardado y sincronizado.';
  }
});

searchEl?.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderTree();
});

document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', () => {
    document.getElementById(el.dataset.close).classList.add('hidden');
  });
});

renderWall();
renderTree();
renderPostits();

document.getElementById('unlockBtn')?.addEventListener('click', unlockCard);

document.getElementById('codeInput')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    unlockCard();
  }
});

syncFromCloud();
setInterval(syncFromCloud, 8000);
