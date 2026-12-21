/**
 * Projects 섹션 - GitHub API 연동
 * 흐름: API 호출 → status 상태 변경(loading / success / error / empty) → Projects 섹션 렌더링
 *      필터 버튼 click → filter 상태 변경 → 프로젝트 목록 다시 렌더링 (보너스)
 */
(() => {
  const GITHUB_USERNAME = 'Char1-es';
  const API_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;

  const statusEl = document.querySelector('#projects-status');
  const gridEl = document.querySelector('#projects-grid');
  const filterEl = document.querySelector('#project-filter');

  // 상태
  const state = {
    status: 'idle', // 'idle' | 'loading' | 'success' | 'error'
    repos: [],
    filter: 'All',
    errorMessage: '',
  };

  // 상태 변경 함수: 바꾼 뒤 항상 render() 호출
  const setState = (partial) => {
    Object.assign(state, partial);
    render();
  };

  // API 데이터(문자열)를 innerHTML에 넣기 전 이스케이프 (XSS 방지)
  const escapeHTML = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[ch]);

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' });

  /* ---------- 템플릿 ---------- */
  const createCard = ({ name, description, language, html_url, stargazers_count, updated_at }) => `
    <article class="project-card">
      <div class="project-card__header">
        <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
        <h3 class="project-card__title">${escapeHTML(name)}</h3>
      </div>
      <p class="project-card__desc">${escapeHTML(description ?? '설명이 없는 저장소입니다.')}</p>
      <div class="project-card__meta">
        <span class="project-card__lang">${escapeHTML(language ?? 'etc')}</span>
        <span><i class="fa-regular fa-star" aria-hidden="true"></i> ${stargazers_count}</span>
        <span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${formatDate(updated_at)}</span>
      </div>
      <a href="${escapeHTML(html_url)}" class="project-card__link" target="_blank" rel="noopener noreferrer">
        GitHub에서 보기 <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
      </a>
    </article>
  `;

  const statusTemplates = {
    loading: () => `
      <div class="status-box">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>
    `,
    error: (message) => `
      <div class="status-box status-box--error">
        <i class="fa-solid fa-triangle-exclamation status-box__icon" aria-hidden="true"></i>
        <p>프로젝트를 불러올 수 없습니다</p>
        <p class="status-box__detail">${escapeHTML(message)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>
    `,
    empty: () => `
      <div class="status-box">
        <i class="fa-regular fa-folder status-box__icon" aria-hidden="true"></i>
        <p>표시할 프로젝트가 없습니다</p>
      </div>
    `,
  };

  /* ---------- 렌더링 ---------- */
  const renderFilters = () => {
    if (state.status !== 'success' || state.repos.length === 0) {
      filterEl.innerHTML = '';
      return;
    }

    // 저장소 언어 목록을 중복 없이 추출
    const languages = ['All', ...new Set(state.repos.map(({ language }) => language ?? 'etc'))];

    filterEl.innerHTML = languages
      .map(
        (lang) => `
          <button type="button" class="filter__btn ${lang === state.filter ? 'active' : ''}"
            data-lang="${escapeHTML(lang)}" aria-pressed="${lang === state.filter}">
            ${escapeHTML(lang)}
          </button>
        `
      )
      .join('');
  };

  const render = () => {
    const { status, repos, filter, errorMessage } = state;

    renderFilters();

    if (status === 'loading') {
      statusEl.innerHTML = statusTemplates.loading();
      gridEl.innerHTML = '';
      return;
    }

    if (status === 'error') {
      statusEl.innerHTML = statusTemplates.error(errorMessage);
      gridEl.innerHTML = '';
      return;
    }

    // success: 필터 조건에 맞는 저장소만 표시
    const visibleRepos =
      filter === 'All' ? repos : repos.filter(({ language }) => (language ?? 'etc') === filter);

    if (visibleRepos.length === 0) {
      statusEl.innerHTML = statusTemplates.empty();
      gridEl.innerHTML = '';
      return;
    }

    statusEl.innerHTML = '';
    gridEl.innerHTML = visibleRepos.map(createCard).join('');
  };

  /* ---------- 데이터 요청 ---------- */
  const fetchRepos = async () => {
    setState({ status: 'loading', errorMessage: '' });

    try {
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' },
      });

      if (!response.ok) {
        // 403/429: 인증 없이 시간당 60회 레이트 리밋 초과
        if (response.status === 403 || response.status === 429) {
          throw new Error('GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.');
        }
        if (response.status === 404) {
          throw new Error('GitHub 사용자를 찾을 수 없습니다.');
        }
        throw new Error(`서버 응답 오류 (HTTP ${response.status})`);
      }

      const data = await response.json();

      // 포크한 저장소는 제외하고 본인 저장소만 표시
      const ownRepos = data.filter(({ fork }) => !fork);

      setState({ status: 'success', repos: ownRepos, filter: 'All' });
    } catch (error) {
      console.error('[Projects] fetch 실패:', error);
      const message =
        error instanceof TypeError ? '네트워크 연결을 확인해주세요.' : error.message;
      setState({ status: 'error', errorMessage: message });
    }
  };

  /* ---------- 이벤트 (이벤트 위임: 동적으로 생성된 버튼 처리) ---------- */
  statusEl.addEventListener('click', (event) => {
    if (event.target.closest('#retry-btn')) fetchRepos();
  });

  filterEl.addEventListener('click', (event) => {
    const button = event.target.closest('.filter__btn');
    if (!button) return;
    setState({ filter: button.dataset.lang });
  });

  fetchRepos();
})();
