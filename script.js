(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const icon = document.querySelector('.theme-icon');

  if (localStorage.getItem('mariana-theme') === 'dark') {
    root.dataset.theme = 'dark';
  }

  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    icon.textContent = dark ? '☀' : '☾';
    button.setAttribute(
      'aria-label',
      dark ? 'Alternar para tema claro' : 'Alternar para tema escuro'
    );
  };

  sync();

  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('mariana-theme', root.dataset.theme);
    sync();
  });

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  const close = () => {
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Abrir menu');
    menu.textContent = '☰';
  };

  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.textContent = open ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', close);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      close();
    }
  });

  const items = document.querySelectorAll('.reveal');

  if (
    'IntersectionObserver' in window &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add('is-visible'));
  }

  // Inclina suavemente a personagem com o ponteiro, sem deformar a imagem.
  const stage = document.querySelector('.hero-stage');
  const character = document.querySelector('#characterWrap');

  if (
    stage &&
    character &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    let frame = 0;

    stage.addEventListener('pointermove', (event) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      if (frame) {
        cancelAnimationFrame(frame);
      }

      frame = requestAnimationFrame(() => {
        character.style.transform =
          'translateX(-50%) rotateY(' +
          x * 7 +
          'deg) rotateX(' +
          -y * 5 +
          'deg) translate3d(' +
          x * 9 +
          'px, ' +
          y * 7 +
          'px, 18px)';
      });
    });

    stage.addEventListener('pointerleave', () => {
      character.style.transform =
        'translateX(-50%) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0)';
    });
  }
})();
