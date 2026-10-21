/* ==========================================================================
   projects.js — GitHub API 연동 (fetch + async/await + try/catch)
   흐름: [페이지 열림 · 다시 시도 클릭] → loadProjects()
         → projectsState.status 가 loading → success | empty | error 로 바뀜
         → renderProjects() 가 상태에 맞는 화면을 그림
   필터 버튼 클릭 → projectsState.filter 변경 → renderProjects() (보너스)

   테스트용 주소 꼬리표(?demo=...)로 네트워크 없이 각 상태를 재현할 수 있다.
     ?demo=loading    응답이 오지 않는 상태(스피너가 계속 보임)
     ?demo=empty      저장소 0개 응답 → 빈 상태
     ?demo=error      네트워크 실패 → 에러 상태 + 다시 시도 버튼
     ?demo=ratelimit  403 + 남은 횟수 0 응답 → 레이트 리밋 에러 상태
   ========================================================================== */
{
  const { GITHUB_USER, REPOS_URL, REQUEST_TIMEOUT_MS } = PortfolioConfig;
  const {
    prepareRepos,
    getLanguageFilters,
    filterByLanguage,
    renderCardHTML,
    describeHttpError,
    escapeHTML,
  } = PortfolioUtils;

  const section = document.querySelector('#projects');
  const statusEl = document.querySelector('#projects-status');
  const gridEl = document.querySelector('#projects-grid');
  const filtersEl = document.querySelector('#project-filters');
  const demo = new URLSearchParams(window.location.search).get('demo');

  /* ---- 상태(state) ---------------------------------------------------- */
  const projectsState = {
    status: 'idle', // idle | loading | success | empty | error
    repos: [],
    error: '',
    filter: 'all',
    hasMore: false, // 저장소가 100개를 넘어 다음 페이지가 있으면 true
  };

  /* ---- 렌더링: 상태 → 화면 --------------------------------------------- */
  const statusTemplates = {
    loading: () => `
      <div class="status-box status-box--loading">
        <div class="spinner" aria-hidden="true"></div>
        <p class="status-box__title">로딩 중...</p>
      </div>`,
    empty: () => `
      <div class="status-box status-box--empty">
        <i class="fa-regular fa-folder-open status-box__icon" aria-hidden="true"></i>
        <p class="status-box__title">표시할 프로젝트가 없습니다.</p>
      </div>`,
    error: (message) => `
      <div class="status-box status-box--error">
        <i class="fa-solid fa-triangle-exclamation status-box__icon" aria-hidden="true"></i>
        <p class="status-box__title">프로젝트를 불러올 수 없습니다.</p>
        <p class="status-box__detail">${escapeHTML(message)}</p>
        <button class="btn btn--primary" type="button" data-action="retry">
          <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> 다시 시도
        </button>
      </div>`,
  };

  const renderFilters = () => {
    const { repos, filter } = projectsState;
    filtersEl.innerHTML = getLanguageFilters(repos)
      .map(
        ({ key, label, count }) => `
        <button class="filter-btn${key === filter ? ' is-active' : ''}" type="button"
                data-filter="${escapeHTML(key)}" aria-pressed="${key === filter}">
          ${escapeHTML(label)}<span class="filter-btn__count">${count}</span>
        </button>`,
      )
      .join('');
  };

  const renderProjects = () => {
    const { status, repos, error, filter, hasMore } = projectsState;
    section.dataset.state = status; // 테스트·스타일이 지금 상태를 읽을 수 있게
    gridEl.setAttribute('aria-busy', String(status === 'loading'));

    if (status !== 'success') {
      const template = statusTemplates[status];
      statusEl.innerHTML = template ? template(error) : '';
      gridEl.innerHTML = '';
      filtersEl.innerHTML = '';
      return;
    }

    // 한 번에 100개까지만 받는다(요청 횟수 한도를 아끼려고 다음 페이지는 부르지 않는다) → 숨기지 않고 알린다
    statusEl.innerHTML = hasMore
      ? `<p class="projects-note">최근 수정된 ${repos.length}개만 보여 줍니다. 전체 목록은 <a href="https://github.com/${GITHUB_USER}?tab=repositories" target="_blank" rel="noopener noreferrer">GitHub</a> 에서 볼 수 있습니다.</p>`
      : '';
    renderFilters();
    gridEl.innerHTML = filterByLanguage(repos, filter).map(renderCardHTML).join('');
  };

  const setProjectsState = (patch) => {
    Object.assign(projectsState, patch);
    renderProjects();
  };

  /* ---- 데이터 요청 ---------------------------------------------------- */
  const demoResponse = (mode) => {
    const json = { 'Content-Type': 'application/json' };
    switch (mode) {
      case 'loading':
        return new Promise(() => {}); // 영원히 끝나지 않는 요청
      case 'empty':
        return Promise.resolve(new Response('[]', { status: 200, headers: json }));
      case 'error':
        return Promise.reject(new TypeError('Failed to fetch (demo)'));
      case 'ratelimit': {
        const reset = String(Math.floor(Date.now() / 1000) + 30 * 60);
        return Promise.resolve(
          new Response('{"message":"API rate limit exceeded (demo)"}', {
            status: 403,
            headers: { ...json, 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': reset },
          }),
        );
      }
      default:
        return null;
    }
  };

  const requestRepos = (signal) =>
    demoResponse(demo) ??
    fetch(REPOS_URL, { headers: { Accept: 'application/vnd.github+json' }, signal });

  const toErrorMessage = (error) => {
    if (error.name === 'AbortError') {
      return `응답이 ${REQUEST_TIMEOUT_MS / 1000}초 안에 오지 않았습니다. 네트워크를 확인해 주세요.`;
    }
    if (error.name === 'TypeError') return '네트워크에 연결할 수 없습니다. 인터넷 연결을 확인해 주세요.';
    return error.message;
  };

  let latestRequest = 0; // 다시 시도를 연달아 눌러도 마지막 요청의 결과만 화면에 반영

  const loadProjects = async () => {
    const requestId = ++latestRequest;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    setProjectsState({ status: 'loading', error: '' });

    try {
      const response = await requestRepos(controller.signal);
      if (!response.ok) {
        const { message = '' } = await response.json().catch(() => ({})); // GitHub 은 실패 이유를 JSON message 로 준다
        throw new Error(
          describeHttpError(response.status, {
            remaining: response.headers.get('x-ratelimit-remaining'),
            reset: response.headers.get('x-ratelimit-reset'),
            message,
          }),
        );
      }
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('GitHub 응답 형식이 예상과 다릅니다.');

      const repos = prepareRepos(data);
      if (requestId !== latestRequest) return;
      const hasMore = /rel="next"/.test(response.headers.get('link') ?? '');
      setProjectsState({ status: repos.length ? 'success' : 'empty', repos, filter: 'all', hasMore });
    } catch (error) {
      if (requestId !== latestRequest) return;
      console.error('[projects] 불러오기 실패:', error);
      setProjectsState({ status: 'error', repos: [], error: toErrorMessage(error), hasMore: false });
    } finally {
      clearTimeout(timer);
    }
  };

  /* ---- 이벤트 연결(이벤트 위임: 다시 그려져도 리스너는 부모에 하나) ---------- */
  statusEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="retry"]')) loadProjects();
  });

  filtersEl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (button) setProjectsState({ filter: button.dataset.filter });
  });

  loadProjects();
}
