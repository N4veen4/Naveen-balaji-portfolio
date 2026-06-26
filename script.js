document.addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('intro-screen');
  const appContent = document.getElementById('app-content');
  const titleContainer = document.querySelector('.huenova-title');

  // --- Dynamic Letter Splitter and Anim Delay for Logo ---
  if (titleContainer) {
    const nameText = "Naveen Balaji";
    titleContainer.innerHTML = '';
    [...nameText].forEach((char, index) => {
      const span = document.createElement('span');
      span.className = 'letter';
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      span.style.animationDelay = `${index * 0.08}s`;
      titleContainer.appendChild(span);
    });
  }

  // --- Intro Overlay Sequence ---
  if (intro && appContent) {
    setTimeout(() => {
      intro.classList.add('fade-out');
      appContent.classList.remove('hidden');
      appContent.style.opacity = '0';
      setTimeout(() => {
        appContent.style.transition = 'opacity 1.5s ease-out';
        appContent.style.opacity = '1';
      }, 50);
      setTimeout(() => intro.remove(), 1000);
    }, 2200);
  }

  // --- Automatically Sync Theme with prefers-color-scheme ---
  function syncColorTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  syncColorTheme();

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncColorTheme);
  }

  // --- Highlight greeting color shift on hover ---
  const hiSpan = document.getElementById('hi-highlight');
  if (hiSpan) {
    hiSpan.addEventListener('mouseenter', switchHighlightColor);
    hiSpan.addEventListener('focus', switchHighlightColor);
  }
});

function switchHighlightColor() {
  const root = document.documentElement;
  const min = 70;
  const max = 360;
  const color = `hsl(${Math.floor(Math.random() * (max - min) + min)}, 80%, 50%)`;
  root.style.setProperty('--highlight', color);
}
