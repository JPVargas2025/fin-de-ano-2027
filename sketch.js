const canvas = document.getElementById('fireworksCanvas');
const ctx = canvas.getContext('2d');

let particles = [];
let sparkles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const colors = ['#f9e79f', '#d4af37', '#ff6b6b', '#ffffff', '#6ee7b7'];

function burst(x, y, count = 42) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = Math.random() * 4.6 + 1.4;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      size: Math.random() * 2.2 + 1.4,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function spawnYearSparkles(targetEl, count = 26) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  for (let i = 0; i < count; i++) {
    sparkles.push({
      x: rect.left + Math.random() * rect.width,
      y: rect.top + Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 2.2,
      vy: (Math.random() - 0.8) * 2.2,
      life: 1,
      decay: Math.random() * 0.025 + 0.015,
      size: Math.random() * 3 + 1.5,
      color: Math.random() > 0.3 ? '#f9e79f' : '#ffffff'
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles = particles.filter(p => p.alpha > 0.02);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.045;
    p.alpha -= 0.015;
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  });

  sparkles = sparkles.filter(s => s.life > 0.02);
  sparkles.forEach(s => {
    s.x += s.vx;
    s.y += s.vy;
    s.life -= s.decay;
    ctx.globalAlpha = s.life;
    ctx.shadowBlur = 12;
    ctx.shadowColor = s.color;
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y - s.size * 1.8);
    ctx.lineTo(s.x + s.size * 0.6, s.y);
    ctx.lineTo(s.x, s.y + s.size * 1.8);
    ctx.lineTo(s.x - s.size * 0.6, s.y);
    ctx.closePath();
    ctx.fill();
  });

  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

// Contador veloz 0000 -> 2027 con destello y brillos
function initYearCounterAnimation() {
  const container = document.querySelector('.year-transition');
  if (!container) return;

  let counterEl = document.getElementById('yearCounter');
  if (!counterEl) {
    counterEl = document.createElement('span');
    counterEl.id = 'yearCounter';
    counterEl.className = 'year-counter-glow';
    container.innerHTML = '';
    container.appendChild(counterEl);
  }

  const target = 2027;
  const duration = 1650; // ms: rápido y dramático
  const startTime = performance.now();
  let lastSparkle = 0;

  counterEl.textContent = '0000';

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Desaceleración suave al llegar a 2027
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);

    counterEl.textContent = String(current).padStart(4, '0');

    if (now - lastSparkle > 90 && progress < 1) {
      spawnYearSparkles(counterEl, 5);
      lastSparkle = now;
    }

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      counterEl.textContent = String(target);
      counterEl.classList.add('year-landed');
      spawnYearSparkles(counterEl, 34);

      const rect = counterEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      burst(cx, cy, 56);
    }
  }

  requestAnimationFrame(step);
}

// Estallidos iniciales al abrir el link
setTimeout(() => burst(window.innerWidth * 0.28, window.innerHeight * 0.28), 350);
setTimeout(() => burst(window.innerWidth * 0.72, window.innerHeight * 0.24), 800);
setTimeout(() => burst(window.innerWidth * 0.5, window.innerHeight * 0.2), 1250);

initYearCounterAnimation();
animateFireworks();