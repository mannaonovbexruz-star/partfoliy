// Enhanced interactions: smooth scroll, panel toggles, modal, download, nav active on scroll
// Added ripple effect on red buttons and pills; keyboard accessible.
document.addEventListener('DOMContentLoaded', () => {
  const downloadBtn = document.getElementById('downloadCv');
  const contactBtn = document.getElementById('contactBtn');
  const modal = document.getElementById('modal');
  const modalClose = document.getElementById('modalClose');
  const contactForm = document.getElementById('contactForm');
  const navItems = document.querySelectorAll('.floating-nav .nav-item');
  const btnProjects = document.getElementById('btnProjects');
  const btnServices = document.getElementById('btnServices');
  const projectsSection = document.getElementById('projects');
  const servicesSection = document.getElementById('services');
  const toast = document.getElementById('toast');

  // utility: show toast message
  function showToast(message, ms = 2200) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), ms);
  }

  // Create a simple downloadable CV (text blob for demo)
  downloadBtn.addEventListener('click', () => {
    const text = `Xian Gallers — Demo CV\n\nThis is a placeholder CV generated from the demo page.\nReplace with your real document.`;
    const blob = new Blob([text], { type: 'text/plain' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Xian-Gallers-CV.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(link.href);
    showToast('CV downloaded (demo)');
  });

  // Modal open/close
  contactBtn.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'false');
    setTimeout(() => modal.querySelector('input[name="name"]')?.focus(), 120);
  });
  modalClose.addEventListener('click', () => {
    modal.setAttribute('aria-hidden', 'true');
    contactBtn.focus();
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
  });

  // Handle contact form (demo: prevent send, show toast)
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (contactForm.name.value || 'Friend').trim();
    modal.setAttribute('aria-hidden', 'true');
    showToast(`Thanks, ${name}! Message received (demo)`);
    contactForm.reset();
  });

  // Projects / Services toggle logic
  function setActivePanel(panel) {
    if (panel === 'projects') {
      btnProjects.setAttribute('aria-pressed', 'true');
      btnServices.setAttribute('aria-pressed', 'false');
      projectsSection.style.display = '';
      servicesSection.style.display = 'none';
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      btnProjects.setAttribute('aria-pressed', 'false');
      btnServices.setAttribute('aria-pressed', 'true');
      projectsSection.style.display = 'none';
      servicesSection.style.display = '';
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  btnProjects.addEventListener('click', () => setActivePanel('projects'));
  btnServices.addEventListener('click', () => setActivePanel('services'));

  // Floating nav: smooth scroll to sections and manage active state
  navItems.forEach(item => {
    const targetSelector = item.getAttribute('data-target');
    item.addEventListener('click', () => {
      navItems.forEach(i => { i.classList.remove('active'); i.setAttribute('aria-pressed', 'false'); });
      item.classList.add('active');
      item.setAttribute('aria-pressed', 'true');

      const target = document.querySelector(targetSelector);
      if (!target) return;
      if (target === contactBtn) {
        contactBtn.click();
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          if (target.tabIndex === -1) target.tabIndex = 0;
          target.focus({ preventScroll: true });
        }, 500);
      }
    });

    // keyboard activation
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
      }
    });
  });

  // Active nav update on scroll (intersection)
  const sections = document.querySelectorAll('#home, #projects, #services, #projectsCard');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id ? `#${entry.target.id}` : null;
        if (!id) return;
        navItems.forEach(i => {
          if (i.getAttribute('data-target') === id) {
            navItems.forEach(n => { n.classList.remove('active'); n.setAttribute('aria-pressed', 'false'); });
            i.classList.add('active');
            i.setAttribute('aria-pressed', 'true');
          }
        });
      }
    });
  }, { root: null, rootMargin: '-30% 0px -30% 0px', threshold: 0.35 });

  sections.forEach(s => observer.observe(s));

  // tiny accessibility: close modal with Esc
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.getAttribute('aria-hidden') === 'false') {
        modal.setAttribute('aria-hidden', 'true');
        contactBtn.focus();
      }
    }
  });

  // initial state
  setActivePanel('projects');

  //
  // Ripple effect: works on elements with class "ripple"
  //
  function createRipple(event, el) {
    // allow both MouseEvent and Keyboard events
    const rect = el.getBoundingClientRect();
    let x = rect.width / 2;
    let y = rect.height / 2;

    if (event instanceof MouseEvent) {
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
    }

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.width = ripple.style.height = Math.max(rect.width, rect.height) + 'px';

    el.appendChild(ripple);
    // remove after animation
    setTimeout(() => {
      ripple.remove();
    }, 700);
  }

  // attach ripple to clickable controls
  const rippleElements = document.querySelectorAll('.ripple');
  rippleElements.forEach(el => {
    // mouse
    el.addEventListener('click', (e) => {
      createRipple(e, el);
    });

    // keyboard: Enter or Space -> ripple centered
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        createRipple(e, el);
        // also trigger click semantics so keyboard activation works
        el.click();
      }
    });
  });
});
// script.js — toolbar functionality (unchanged)
document.addEventListener('DOMContentLoaded', function () {
  const actions = {
    home() { window.scrollTo({ top: 0, behavior: 'smooth' }); },
    projects() {
      const el = document.getElementById('projects');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    open() {
      const modal = document.getElementById('modal');
      if (!modal) return;
      modal.setAttribute('aria-hidden', 'false');
      const close = modal.querySelector('.modal-close');
      if (close) close.focus();
    },
    copy() {
      const text = window.location.href;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => showToast('Link clipboardga nusxalandi!'));
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast('Link clipboardga nusxalandi!'); }
        catch (e) { showToast('Nusxalashda xatolik'); }
        ta.remove();
      }
    },
    theme() {
      document.body.classList.toggle('light');
      const isLight = document.body.classList.contains('light');
      showToast(isLight ? 'Light tema' : 'Dark tema');
    },
    contact() {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.location.href = 'mailto:example@domain.com';
    }
  };

  document.querySelectorAll('.toolbar [data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-action');
      if (actions[name]) actions[name]();
    });
  });

  const modal = document.getElementById('modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.setAttribute('aria-hidden', 'true');
    });
    const close = modal.querySelector('.modal-close');
    if (close) close.addEventListener('click', () => modal.setAttribute('aria-hidden', 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') modal.setAttribute('aria-hidden', 'true');
    });
  }

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg, ms = 2200) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, ms);
  }
});