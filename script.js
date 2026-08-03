document.addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('intro-screen');
  const appContent = document.getElementById('app-content');

  // --- Dynamic Letter Splitter and Anim Delay for Logos ---
  const titleContainers = document.querySelectorAll('.huenova-title');
  titleContainers.forEach(container => {
    const nameText = container.textContent.trim() || "Naveen Balaji";
    container.innerHTML = '';
    [...nameText].forEach((char, index) => {
      const span = document.createElement('span');
      span.className = 'letter';
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      span.style.animationDelay = `${index * 0.08}s`;
      container.appendChild(span);
    });
  });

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

  // --- Theme Toggle Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  function getPreferredTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }

  // Initial Sync
  setTheme(getPreferredTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  // System preference listener
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // --- Highlight greeting color shift on hover ---
  const hiSpan = document.getElementById('hi-highlight');
  if (hiSpan) {
    hiSpan.addEventListener('mouseenter', switchHighlightColor);
    hiSpan.addEventListener('focus', switchHighlightColor);
  }

  // --- Dot Navigation Click Handler ---
  const dotItems = document.querySelectorAll('.dot-nav-item');
  dotItems.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetId = dot.getAttribute('data-target');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Active slide observer ---
  const sections = document.querySelectorAll('section.slide-section, footer.slide-section');
  const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        dotItems.forEach(dot => {
          if (dot.getAttribute('data-target') === id) {
            dot.classList.add('active');
          } else {
            dot.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
});

function switchHighlightColor() {
  const root = document.documentElement;
  const min = 70;
  const max = 360;
  const color = `hsl(${Math.floor(Math.random() * (max - min) + min)}, 80%, 50%)`;
  root.style.setProperty('--highlight', color);
}

