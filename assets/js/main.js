(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header state
  const header = $('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile navigation
  const navToggle = $('.nav-toggle');
  const nav = $('#site-nav');
  if (navToggle && nav) {
    const closeNav = () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    };
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
    });
    $$('.nav a', nav).forEach((a) => {
      if (a.parentElement.classList.contains('has-children')) return;
      a.addEventListener('click', closeNav);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  // Mobile dropdown
  $$('.nav__item.has-children').forEach((item) => {
    const trigger = $('.nav__link', item);
    if (!trigger) return;
    trigger.addEventListener('click', (e) => {
      if (!window.matchMedia('(max-width: 900px)').matches) return;
      e.preventDefault();
      const open = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(open));
    });
  });

  // Reveal on scroll
  const revealEls = $$('.reveal');
  if (revealEls.length && !reducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Copy code
  $$('.prose pre').forEach((pre) => {
    const code = $('code', pre);
    if (!code) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy';
    btn.textContent = '复制';
    btn.setAttribute('aria-label', '复制代码');
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = '已复制';
      } catch {
        btn.textContent = '复制失败';
      }
      setTimeout(() => { btn.textContent = '复制'; }, 1600);
    });
    pre.appendChild(btn);
  });

  // Beta form: mailto fallback until API is connected
  const betaForm = $('#beta-form');
  if (betaForm) {
    betaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!betaForm.reportValidity()) return;
      const data = new FormData(betaForm);
      const email = betaForm.dataset.email || 'miloukf@riceknow.com';
      const lines = [
        `姓名：${data.get('name') || ''}`,
        `公司/团队：${data.get('company') || ''}`,
        `角色：${data.get('role') || ''}`,
        `团队规模：${data.get('size') || ''}`,
        `想用的版本：${data.get('edition') || ''}`,
        `部署环境：${data.get('env') || ''}`,
        `联系方式：${data.get('contact') || ''}`,
        '',
        '最想解决的活：',
        `${data.get('task') || ''}`
      ];
      const subject = `内测申请：${data.get('company') || data.get('name') || '米喽数字员工'}`;
      const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      window.location.href = href;
      const status = $('#beta-form-status');
      if (status) {
        status.textContent = '已打开邮件客户端；如果没有反应，请直接发邮件到 ' + email + '。';
        status.className = 'form__status is-visible is-ok';
      }
    });
  }

  // Docs sidebar on mobile
  const docsToggle = $('#docs-menu-toggle');
  const docsMenu = $('#docs-menu');
  if (docsToggle && docsMenu) {
    docsToggle.addEventListener('click', () => {
      const open = docsMenu.classList.toggle('is-open');
      docsToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Search filter (static list, no index)
  const searchInput = $('#search-input');
  if (searchInput) {
    const items = $$('.search-item');
    const count = $('#search-count');
    const empty = $('#search-empty');
    const filter = () => {
      const q = searchInput.value.trim().toLowerCase();
      let visible = 0;
      items.forEach((item) => {
        const text = (item.dataset.search || item.textContent || '').toLowerCase();
        const show = !q || text.includes(q);
        item.hidden = !show;
        if (show) visible += 1;
      });
      if (count) count.textContent = q ? `找到 ${visible} 条` : `共 ${items.length} 条`;
      if (empty) empty.classList.toggle('is-visible', visible === 0);
    };
    searchInput.addEventListener('input', filter);
    filter();
  }
})();
