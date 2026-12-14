// -----------------------------
// Mobile Loading Screen
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {
  const loadingScreen = document.getElementById("mobile-loading-screen");


  if (!loadingScreen) return;
  if (window.innerWidth > 700) {
    loadingScreen.style.display = "none"; 
    return;
  }

  loadingScreen.style.display = "flex";


  setTimeout(() => {
    loadingScreen.style.transition = "transform 0.6s ease, opacity 0.6s ease";
    loadingScreen.style.transform = "translateY(-100%)";
    loadingScreen.style.opacity = "0";


    setTimeout(() => loadingScreen.remove(), 700);
  }, 3000);
});

// -----------------------------
// Panel / Sidebar Logic
// -----------------------------

const bar = document.getElementById('side-bar');
const panel = document.getElementById('side-panel');
const panelContent = panel?.querySelector('.panel-content');
const closeBtn = document.getElementById('close-panel');

function openPanel() {
  if (!panel) return;
  panel.classList.add('open');

  if (panelContent) panelContent.scrollTop = 0;
  panel.scrollTop = 0;
}

function closePanel() {
  if (!panel) return;
  panel.classList.remove('open');
}

bar?.addEventListener('click', (e) => {
  openPanel();
  e.stopPropagation();
});

closeBtn?.addEventListener('click', closePanel);

document.addEventListener('click', (e) => {
  if (panel && bar && !panel.contains(e.target) && !bar.contains(e.target)) {
    closePanel();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePanel();
});


// -----------------------------
// Smooth Scroll Logic
// -----------------------------

if (panel) {
  panel.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        closePanel();
      }
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  }
});


// -----------------------------
// Hide Logo on Scroll (Desktop Only)
// -----------------------------

const logo = document.getElementById('logo-container');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  if (window.innerWidth <= 700) return;
  if (!logo) return;

  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > lastScroll && currentScroll > 50) {
    logo.style.transition = 'transform 0.5s cubic-bezier(0.55, 0, 0.1, 1)';
    logo.style.transform = 'translateY(-200%)';
  } else {
    logo.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    logo.style.transform = 'translateY(0)';
  }

  lastScroll = currentScroll <= 0 ? 0 : currentScroll;
});


// -----------------------------
// Mail icon: copy email on click (instead of opening the mail app)
// -----------------------------
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback for older browsers / non-https
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } finally { ta.remove(); }
  return Promise.resolve();
}

document.querySelectorAll('.copy-email').forEach((link) => {
  const toast = document.createElement('span');
  toast.className = 'copy-toast';
  toast.setAttribute('role', 'status');
  link.appendChild(toast);
  let timer;

  link.addEventListener('click', (e) => {
    e.preventDefault();
    copyText(link.dataset.email).then(() => {
      toast.textContent = document.documentElement.lang === 'en' ? 'email copied!' : 'email copiado!';
      toast.classList.add('show');
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove('show'), 1800);
    });
  });
});
