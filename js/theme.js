/**
 * 다크 모드
 * 흐름: 토글 버튼 click → theme 상태 변경 → <html data-theme> 갱신 → CSS 변수로 전체 스타일 변경
 * - 선택한 테마는 localStorage에 저장되어 새로고침 후에도 유지된다.
 * - 저장된 값이 없으면 시스템 설정(prefers-color-scheme)을 따른다. (보너스)
 */
(() => {
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;
  const toggleBtn = document.querySelector('#theme-toggle');
  const icon = toggleBtn.querySelector('i');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

  // 상태
  const state = {
    theme: localStorage.getItem(STORAGE_KEY) ?? (systemDark.matches ? 'dark' : 'light'),
  };

  // 렌더링: 상태를 화면에 반영
  const render = () => {
    const isDark = state.theme === 'dark';

    root.setAttribute('data-theme', state.theme);
    icon.classList.toggle('fa-moon', !isDark);
    icon.classList.toggle('fa-sun', isDark);
    toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  };

  // 상태 변경 함수: 상태를 바꾸고 다시 렌더링
  const setTheme = (theme, { save = true } = {}) => {
    state.theme = theme;
    if (save) localStorage.setItem(STORAGE_KEY, theme);
    render();
  };

  // 이벤트: 토글 버튼 클릭
  toggleBtn.addEventListener('click', () => {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  // 이벤트: 사용자가 직접 고른 적이 없을 때만 시스템 설정 변화를 따라간다
  systemDark.addEventListener('change', (event) => {
    if (localStorage.getItem(STORAGE_KEY) === null) {
      setTheme(event.matches ? 'dark' : 'light', { save: false });
    }
  });

  render();
})();
