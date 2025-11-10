const sidebar = document.getElementById('sidebar');
const toggleBtn = document.getElementById('sidebarToggle');
const backdrop = document.getElementById('backdrop');
const main = document.getElementById('main');

let startX = 0;

// Load sidebar HTML
async function loadSidebar() {
  try {
    const res = await fetch('nav.html');
    sidebar.innerHTML = await res.text();
  } catch (err) {
    console.error('Sidebar load failed:', err);
  }
}

// Toggle functions
function openSidebar() {
  sidebar.classList.add('is-open');
  backdrop.hidden = false;
  toggleBtn.setAttribute('aria-expanded', 'true');
  main.setAttribute('aria-hidden', 'true');
}

function closeSidebar() {
  sidebar.classList.remove('is-open');
  backdrop.hidden = true;
  toggleBtn.setAttribute('aria-expanded', 'false');
  main.removeAttribute('aria-hidden');
}

toggleBtn.addEventListener('click', async () => {
  await loadSidebar();
  sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar();
});

backdrop.addEventListener('click', closeSidebar);

// Swipe to close
sidebar.addEventListener('touchstart', (e) => startX = e.touches[0].clientX);
sidebar.addEventListener('touchend', (e) => {
  const deltaX = e.changedTouches[0].clientX - startX;
  if (deltaX < -50) closeSidebar();
});
