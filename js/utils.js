/* ==========================================================================
   utils.js — 설정값과 "순수 함수" 모음
   - 순수 함수 = 같은 입력이면 항상 같은 출력, DOM 을 건드리지 않는다.
   - 그래서 브라우저 없이 Node 로도 테스트할 수 있다(tests/utils.test.mjs).
   - 다른 js 파일이 쓰도록 전역 상수 PortfolioConfig · PortfolioUtils 두 개만 만든다.
   ========================================================================== */

const PortfolioConfig = Object.freeze({
  GITHUB_USER: 'dicia-jhoh',
  REPOS_URL: 'https://api.github.com/users/dicia-jhoh/repos?per_page=100&sort=updated',
  REQUEST_TIMEOUT_MS: 10000,
  NAV_SCROLL_THRESHOLD: 60, // 이만큼(px) 내려가면 내비게이션 배경을 바꾼다
  SCROLL_TOP_THRESHOLD: 300, // 이만큼(px) 내려가면 맨 위로 버튼을 보인다
  REVEAL_THRESHOLD: 0.2, // 요소가 20% 보이면 나타나는 애니메이션을 시작한다
  THEME_STORAGE_KEY: 'portfolio-theme',
  NO_LANGUAGE: '__none__', // 언어 정보가 없는 저장소를 묶는 필터 키
});

const PortfolioUtils = (() => {
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };

  /** innerHTML 에 넣기 전에 특수문자를 바꿔, 저장소 설명 같은 외부 문자열이 태그로 실행되지 않게 한다. */
  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]);

  /** 폼 값 → 칸별 에러 메시지(문제가 없으면 빈 문자열). */
  const validateContact = ({ name = '', email = '', message = '' }) => {
    const errors = { name: '', email: '', message: '' };
    const trimmed = { name: name.trim(), email: email.trim(), message: message.trim() };

    if (!trimmed.name) errors.name = '이름을 입력해 주세요.';
    else if (trimmed.name.length < 2) errors.name = '이름은 2자 이상 입력해 주세요.';

    if (!trimmed.email) errors.email = '이메일을 입력해 주세요.';
    else if (!EMAIL_PATTERN.test(trimmed.email)) {
      errors.email = '올바른 이메일 형식이 아닙니다. (예: name@example.com)';
    }

    if (!trimmed.message) errors.message = '메시지를 입력해 주세요.';
    else if (trimmed.message.length < 10) errors.message = '메시지는 10자 이상 입력해 주세요.';

    return errors;
  };

  const hasErrors = (errors) => Object.values(errors).some(Boolean);

  /** GitHub 원본 객체에서 카드에 필요한 값만 구조분해 할당으로 꺼낸다. */
  const toRepoView = (repo) => {
    const {
      name,
      html_url: url,
      description,
      language,
      stargazers_count: stars = 0,
      forks_count: forks = 0,
      updated_at: updatedAt,
      fork = false,
    } = repo;
    return {
      name: String(name ?? ''),
      url: String(url ?? ''),
      description: description ? String(description) : '',
      language: language ? String(language) : null,
      stars: Number(stars) || 0,
      forks: Number(forks) || 0,
      updatedAt: updatedAt ? String(updatedAt) : '',
      fork: Boolean(fork),
    };
  };

  /** 원본 배열 → 포크 제외(filter) → 카드용 값(map) → 최근 수정 순 정렬. */
  const prepareRepos = (rawRepos) =>
    rawRepos
      .filter((repo) => repo && typeof repo === 'object' && !repo.fork)
      .map(toRepoView)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const languageKey = (language) => language ?? PortfolioConfig.NO_LANGUAGE;

  /** 필터 버튼 목록: [{ key, label, count }] — '전체'가 맨 앞, 나머지는 개수 많은 순. */
  const getLanguageFilters = (repos) => {
    const counts = new Map();
    repos.forEach(({ language }) => {
      const key = languageKey(language);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    const languages = [...counts.entries()]
      .map(([key, count]) => ({
        key,
        label: key === PortfolioConfig.NO_LANGUAGE ? '기타' : key,
        count,
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
    return [{ key: 'all', label: '전체', count: repos.length }, ...languages];
  };

  /** 필터 상태(key)에 맞는 저장소만 남긴다. */
  const filterByLanguage = (repos, key) =>
    key === 'all' ? repos : repos.filter(({ language }) => languageKey(language) === key);

  /** ISO 시각 → '2026.10.20' (브라우저 언어 설정과 무관하게 같은 모양). */
  const formatDate = (iso) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '날짜 정보 없음';
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}.${pad(date.getMonth() + 1)}.${pad(date.getDate())}`;
  };

  /** 링크는 GitHub 주소일 때만 쓴다(javascript: 같은 주소가 끼어드는 것을 막는다). */
  const safeGithubUrl = (url) => (/^https:\/\/github\.com\//.test(url) ? url : '#');

  const languageSlug = (language) =>
    (language ?? 'none').toLowerCase().replace(/[^a-z0-9]+/g, '-');

  /** 저장소 하나 → 카드 HTML(템플릿 리터럴). */
  const renderCardHTML = ({ name, url, description, language, stars, forks, updatedAt }) => `
    <article class="project-card">
      <h3 class="project-card__name">
        <a href="${escapeHTML(safeGithubUrl(url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)}</a>
      </h3>
      <p class="project-card__desc${description ? '' : ' project-card__desc--empty'}">${
        description ? escapeHTML(description) : '설명이 아직 없습니다.'
      }</p>
      <ul class="project-card__meta">
        <li><span class="lang-dot lang-dot--${languageSlug(language)}" aria-hidden="true"></span>${escapeHTML(
          language ?? '언어 정보 없음',
        )}</li>
        <li><i class="fa-regular fa-star" aria-hidden="true"></i> Stars: ${stars}</li>
        <li><i class="fa-solid fa-code-fork" aria-hidden="true"></i> Forks: ${forks}</li>
        <li><i class="fa-regular fa-clock" aria-hidden="true"></i> <time datetime="${escapeHTML(updatedAt)}">${formatDate(
          updatedAt,
        )}</time></li>
      </ul>
    </article>`;

  /**
   * HTTP 실패 응답 → 사람이 읽을 이유 한 줄.
   * 레이트 리밋 판정: 429, 또는 403 이면서 (남은 횟수 헤더가 0 이거나 본문 message 에 "rate limit").
   * 헤더를 못 읽는 환경(프록시 등)에서도 본문으로 한 번 더 알아본다.
   */
  const describeHttpError = (status, { remaining = null, reset = null, message = '' } = {}) => {
    const rateLimited =
      status === 429 || (status === 403 && (remaining === '0' || /rate limit/i.test(String(message ?? ''))));
    if (rateLimited) {
      const resetSeconds = Number(reset);
      const resetText = Number.isFinite(resetSeconds) && resetSeconds > 0
        ? ` ${new Date(resetSeconds * 1000).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })} 이후`
        : ' 잠시 후';
      return `GitHub API 요청 한도(인증 없이 시간당 60회)를 넘었습니다.${resetText} 다시 시도해 주세요. (HTTP ${status})`;
    }
    if (status === 403) return 'GitHub 이 요청을 거절했습니다. (HTTP 403)';
    if (status === 404) return `GitHub 사용자 ${PortfolioConfig.GITHUB_USER} 를 찾을 수 없습니다. (HTTP 404)`;
    return `GitHub 서버가 오류를 돌려줬습니다. (HTTP ${status})`;
  };

  return Object.freeze({
    EMAIL_PATTERN,
    escapeHTML,
    validateContact,
    hasErrors,
    toRepoView,
    prepareRepos,
    getLanguageFilters,
    filterByLanguage,
    formatDate,
    safeGithubUrl,
    renderCardHTML,
    describeHttpError,
  });
})();
