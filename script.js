/* ═══════════════════════════════════════════════
   AC CIRCUIT DESIGN SYSTEM — script.js
═══════════════════════════════════════════════ */

/* ── 1. SMOOTH SCROLL + ACTIVE NAV ─────────── */
(function () {
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = document.querySelectorAll('section[id], .chapter-section[id]');

  // Smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 60;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Active link on scroll
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -70% 0px' });

  sections.forEach(s => observer.observe(s));
})();

/* ── 2. FLASHCARD FLIP ──────────────────────── */
(function () {
  document.addEventListener('click', e => {
    const card = e.target.closest('.flashcard');
    if (card) card.classList.toggle('flipped');
  });
})();

/* ── 3. FLASHCARD FILTER BUTTONS ───────────── */
(function () {
  const filterBtns = document.querySelectorAll('.fc-filter-btn');
  const flashcards = document.querySelectorAll('.flashcard');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.category;
      flashcards.forEach(card => {
        if (cat === 'all' || card.dataset.category === cat) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* ── 4. FORMULA SEARCH ──────────────────────── */
(function () {
  const input = document.getElementById('formula-search');
  if (!input) return;

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const cards = document.querySelectorAll('.formula-card, .card');

    cards.forEach(card => {
      if (!q) { card.classList.remove('search-hidden'); return; }
      const text = card.innerText.toLowerCase();
      card.classList.toggle('search-hidden', !text.includes(q));
    });

    // Show section if any child visible
    document.querySelectorAll('.section').forEach(sec => {
      const visible = sec.querySelectorAll('.formula-card:not(.search-hidden)');
      sec.style.opacity = (!q || visible.length > 0) ? '1' : '.3';
    });
  });
})();

/* ── 5. COLLAPSIBLE GROUPS ──────────────────── */
(function () {
  document.querySelectorAll('.collapse-toggle').forEach(toggle => {
    const content = toggle.nextElementSibling;
    if (!content || !content.classList.contains('collapsible-content')) return;

    // Start open
    content.style.maxHeight = content.scrollHeight + 'px';
    toggle.classList.add('open');

    toggle.addEventListener('click', () => {
      const isOpen = toggle.classList.contains('open');
      if (isOpen) {
        content.style.maxHeight = '0';
        toggle.classList.remove('open');
      } else {
        content.style.maxHeight = content.scrollHeight + 'px';
        toggle.classList.add('open');
      }
    });
  });
})();

/* ── 6. KEYBOARD SHORTCUT — / to focus search ─ */
(function () {
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      const s = document.getElementById('formula-search');
      if (s) s.focus();
    }
    if (e.key === 'Escape') {
      const s = document.getElementById('formula-search');
      if (s) { s.value = ''; s.dispatchEvent(new Event('input')); s.blur(); }
    }
  });
})();

/* ── 7. SCROLL PROGRESS BAR ─────────────────── */
(function () {
  // Create progress bar
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.innerHTML = '<div class="scroll-progress-bar" id="progress-bar"></div>';
  document.body.insertBefore(bar, document.body.children[1]);

  const prog = document.getElementById('progress-bar');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = Math.min(100, (scrolled / total) * 100) + '%';
  }, { passive: true });
})();

/* ── 8. BACK TO TOP BUTTON ──────────────────── */
(function () {
  const btn = document.createElement('button');
  btn.className = 'back-to-top';
  btn.innerHTML = '↑';
  btn.title = 'Back to top';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ── 9. CHAPTER SECTION COLOR SYNC ─────────── */
(function () {
  // Highlight the nav bar accent color based on current chapter
  const chapterColors = {
    'lecture-1': '#2563EB',
    'lecture-2': '#10B981',
    'lecture-3': '#7C3AED',
    'lecture-4': '#F59E0B',
  };
  const progressBar = document.getElementById('progress-bar');

  const chapterSections = document.querySelectorAll('.chapter-section[id]');
  const chObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && progressBar) {
        const col = chapterColors[e.target.id];
        if (col) {
          progressBar.style.background = `linear-gradient(90deg, ${col}, #06B6D4)`;
        }
      }
    });
  }, { threshold: 0.1 });

  chapterSections.forEach(s => chObs.observe(s));
})();

/* ── 10. FORMULA CARD COPY ON CLICK ─────────── */
(function () {
  document.querySelectorAll('.formula-main').forEach(el => {
    el.setAttribute('data-tip', 'Click to copy');
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      const text = el.innerText;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
          const orig = el.getAttribute('data-tip');
          el.setAttribute('data-tip', 'Copied!');
          setTimeout(() => el.setAttribute('data-tip', orig), 1500);
        });
      }
    });
  });
})();

/* ── 11. CHAPTER COMPLETION TRACKER ─────────── */
(function () {
  const visited = JSON.parse(sessionStorage.getItem('ac-visited') || '[]');

  const chSections = document.querySelectorAll('.chapter-section[id]');
  const chObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !visited.includes(e.target.id)) {
        visited.push(e.target.id);
        sessionStorage.setItem('ac-visited', JSON.stringify(visited));
        // mark nav link
        const link = document.querySelector(`.nav-link[href="#${e.target.id}"]`);
        if (link && !link.querySelector('.check')) {
          const check = document.createElement('span');
          check.className = 'check';
          check.textContent = ' ✓';
          check.style.cssText = 'color:var(--cyan);font-size:9px;';
          link.appendChild(check);
        }
      }
    });
  }, { threshold: 0.3 });

  chSections.forEach(s => chObs.observe(s));
})();
