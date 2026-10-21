/* ==========================================================================
   nav.js — 햄버거 메뉴 · 부드러운 스크롤 · 스크롤 탑 버튼 · 내비 배경 · 스크롤 애니메이션
   ========================================================================== */
{
  const { NAV_SCROLL_THRESHOLD, SCROLL_TOP_THRESHOLD, REVEAL_THRESHOLD } = PortfolioConfig;
  const header = document.querySelector('#site-header');
  const menu = document.querySelector('#nav-menu');
  const burger = document.querySelector('#nav-burger');
  const scrollTopButton = document.querySelector('#scroll-top');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollBehavior = reduceMotion ? 'auto' : 'smooth';

  /* 1) 햄버거 메뉴 ------------------------------------------------------- */
  const renderMenu = (isOpen) => {
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  burger.addEventListener('click', () => {
    // toggle 은 클래스를 켜고 끈 뒤, 지금 켜져 있는지(true/false)를 돌려준다
    const isOpen = menu.classList.toggle('active');
    burger.classList.toggle('active', isOpen);
    renderMenu(isOpen);
  });

  const closeMenu = () => {
    menu.classList.remove('active');
    burger.classList.remove('active');
    renderMenu(false);
  };

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('active')) {
      closeMenu();
      burger.focus();
    }
  });

  /* 2) 부드러운 스크롤 — 페이지 안 앵커(#...) 링크 전부 ------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const hash = link.getAttribute('href');
      const target = hash.length > 1 ? document.querySelector(hash) : null;
      if (!target) return;

      event.preventDefault(); // 브라우저의 "순간 이동" 대신 직접 부드럽게 옮긴다
      // 기록을 먼저 남겨야 "이전 위치"가 출발점으로 저장된다 → 뒤로 가기가 원래 자리로 돌아온다
      history.pushState(null, '', hash);
      target.scrollIntoView({ behavior: scrollBehavior, block: 'start' });

      // 키보드·스크린리더 사용자도 이동한 위치에서 이어 읽도록 포커스를 옮긴다
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      closeMenu();
    });
  });

  /* 3) 스크롤 탑 버튼 + 4) 내비 배경 변경 — scroll 이벤트 하나로 처리 ------------- */
  const renderScrollUI = () => {
    const y = window.scrollY;
    if (y >= NAV_SCROLL_THRESHOLD) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');

    if (y >= SCROLL_TOP_THRESHOLD) scrollTopButton.classList.add('is-visible');
    else scrollTopButton.classList.remove('is-visible');
  };

  // scroll 은 1초에 수십 번 일어나므로, 화면을 그리는 주기(requestAnimationFrame)에 한 번만 반영
  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        renderScrollUI();
        ticking = false;
      });
    },
    { passive: true },
  );

  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: scrollBehavior });
  });

  renderScrollUI(); // 새로고침 직후 이미 내려가 있는 경우

  /* 5) 스크롤 애니메이션 — Intersection Observer (threshold 0.2) ---------------- */
  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add('is-visible');
          obs.unobserve(target); // 한 번 나타나면 더 볼 필요가 없다
        });
      },
      { threshold: REVEAL_THRESHOLD },
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  }

  /* 푸터 연도는 올해로 */
  document.querySelector('#footer-year').textContent = String(new Date().getFullYear());
}
