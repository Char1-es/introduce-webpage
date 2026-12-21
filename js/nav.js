/**
 * 네비게이션 & 스크롤 인터랙션
 * - 햄버거 메뉴 토글 (classList.toggle('active'))
 * - 앵커 링크 부드러운 스크롤
 * - 스크롤 60px 이상: 헤더 배경 변경
 * - 스크롤 300px 이상: 스크롤 탑 버튼 표시
 */
(() => {
  const HEADER_SCROLL_THRESHOLD = 60; // px
  const SCROLL_TOP_THRESHOLD = 300; // px

  const header = document.querySelector('#header');
  const hamburger = document.querySelector('#hamburger');
  const navMenu = document.querySelector('#nav-menu');
  const scrollTopBtn = document.querySelector('#scroll-top');
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  /* ---------- 햄버거 메뉴 ---------- */
  const state = { menuOpen: false };

  const renderMenu = () => {
    const { menuOpen } = state;
    navMenu.classList.toggle('active', menuOpen);
    hamburger.classList.toggle('active', menuOpen);
    hamburger.setAttribute('aria-expanded', String(menuOpen));
    hamburger.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
  };

  const setMenuOpen = (open) => {
    state.menuOpen = open;
    renderMenu();
  };

  hamburger.addEventListener('click', () => {
    setMenuOpen(!state.menuOpen);
  });

  // ESC 키로 메뉴 닫기
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.menuOpen) setMenuOpen(false);
  });

  // 태블릿 이상으로 화면이 넓어지면 열린 메뉴 상태 초기화
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });

  /* ---------- 부드러운 스크롤 ---------- */
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault(); // 브라우저의 기본 점프 이동 방지
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', targetId);

      setMenuOpen(false); // 모바일에서 메뉴 클릭 후 닫기
    });
  });

  /* ---------- 스크롤 이벤트: 헤더 배경 & 스크롤 탑 버튼 ---------- */
  const handleScroll = () => {
    const { scrollY } = window;
    header.classList.toggle('scrolled', scrollY >= HEADER_SCROLL_THRESHOLD);

    if (scrollY >= SCROLL_TOP_THRESHOLD) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // 새로고침 시 중간 위치에서 시작해도 상태 반영

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- 푸터 연도 ---------- */
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
