/* ==========================================================================
   theme.js — 다크 모드
   흐름: [클릭] → themeState 변경 → localStorage 저장 → renderTheme() 가 화면에 반영
   첫 방문(저장값 없음)이면 운영체제 설정(prefers-color-scheme)을 따른다.
   ========================================================================== */
{
  const { THEME_STORAGE_KEY } = PortfolioConfig;
  const root = document.documentElement;
  const toggleButton = document.querySelector('#theme-toggle');
  const toggleIcon = toggleButton.querySelector('i');
  const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  // 사생활 보호 모드 등에서는 localStorage 접근이 막힐 수 있다 → 실패해도 화면은 동작하게
  const readSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : null;
    } catch {
      return null;
    }
  };

  const saveTheme = (theme) => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* 저장이 안 되면 이번 방문 동안만 유지된다 */
    }
  };

  const savedTheme = readSavedTheme();

  // 상태(state): 지금 테마와, 그 테마를 누가 정했는지(user = 버튼, system = 운영체제)
  const themeState = {
    theme: savedTheme ?? (systemDarkQuery.matches ? 'dark' : 'light'),
    source: savedTheme ? 'user' : 'system',
  };

  // 렌더링: 상태 → 화면. <html data-theme> 이 바뀌면 CSS 변수가 통째로 바뀐다
  const renderTheme = () => {
    const isDark = themeState.theme === 'dark';
    root.setAttribute('data-theme', themeState.theme);
    toggleButton.setAttribute('aria-pressed', String(isDark));
    toggleButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
    toggleIcon.classList.toggle('fa-moon', !isDark);
    toggleIcon.classList.toggle('fa-sun', isDark);
  };

  const setTheme = (theme, source) => {
    themeState.theme = theme;
    themeState.source = source;
    if (source === 'user') saveTheme(theme);
    renderTheme();
  };

  toggleButton.addEventListener('click', () => {
    setTheme(themeState.theme === 'dark' ? 'light' : 'dark', 'user');
  });

  // 사용자가 직접 고른 적이 없으면, 운영체제 설정이 바뀔 때 따라간다
  systemDarkQuery.addEventListener('change', ({ matches }) => {
    if (themeState.source === 'system') setTheme(matches ? 'dark' : 'light', 'system');
  });

  renderTheme();
}
