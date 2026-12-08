// =============================================
//  BOOTSTRAP — load all JSON files
// =============================================
async function loadSessions() {
  const promises = [];
  if (SITE?.sessions) {
    for (const [grade, files] of Object.entries(SITE.sessions)) {
      if (Array.isArray(files)) {
        for (const file of files) {
          const sessionUrl = globalThis.getAppPath ? globalThis.getAppPath(file) : file;
          promises.push(
            fetch(sessionUrl)
              .then(res => {
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                return res.json();
              })
              .then(data => {
                data._grade = grade;
                SESSIONS[data.id] = data;
              })
              .catch(e => console.warn(`Failed to load session ${file}:`, e))
          );
        }
      }
    }
  }
  await Promise.allSettled(promises);
}

async function loadProjects() {
  const rawPath = SITE?.projects_file || 'projects/datafolder/compiled_projects.json';
  const filePath = globalThis.getAppPath ? globalThis.getAppPath(rawPath) : rawPath;
  console.log('[loadProjects] Fetching:', filePath);
  try {
    const res = await fetch(filePath);
    console.log('[loadProjects] Response:', res.status, res.ok);
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    const data = await res.json();
    console.log('[loadProjects] Parsed JSON, isArray:', Array.isArray(data), ', length:', data?.length);
    if (data && Array.isArray(data) && data.length > 0) {
      PROJECTS.length = 0;
      data.forEach(projData => PROJECTS.push(projData));
      console.log('[loadProjects] SUCCESS — loaded', PROJECTS.length, 'projects into PROJECTS array');
    }
  } catch (e) {
    console.error('[loadProjects] FAILED:', e);
  }
}

function resolveInitialRoute() {
  const urlParams = new URLSearchParams(globalThis.location.search);
  const redirectPage = urlParams.get('p');
  let targetPage = 'home';
  let targetParam = null;
  const validPages = new Set(['home', 'sessions', 'projects', 'whiteboard', 'about', 'session-detail', 'project-detail', 'iti-detail']);

  if (redirectPage) {
    const base = globalThis.BASE_PATH || '/';
    const projectMatch = /^project\/(.+)$/.exec(redirectPage);
    const sessionMatch = /^session\/(.+)$/.exec(redirectPage);
    const itiMatch = /^iti\/(.+)$/.exec(redirectPage);
    if (projectMatch) {
      targetPage = 'project-detail';
      targetParam = decodeURIComponent(projectMatch[1]);
      globalThis.history.replaceState(null, null, base + 'project/' + encodeURIComponent(targetParam));
    } else if (sessionMatch) {
      targetPage = 'session-detail';
      targetParam = decodeURIComponent(sessionMatch[1]);
      globalThis.history.replaceState(null, null, base + 'session/' + encodeURIComponent(targetParam));
    } else if (itiMatch) {
      targetPage = 'iti-detail';
      targetParam = decodeURIComponent(itiMatch[1]);
      globalThis.history.replaceState(null, null, base + 'iti/' + encodeURIComponent(targetParam));
    } else if (validPages.has(redirectPage)) {
      targetPage = redirectPage;
      globalThis.history.replaceState(null, null, base + redirectPage);
    }
  } else {
    const pathSegments = globalThis.location.pathname.split('/').filter(Boolean);
    const repoIndex = pathSegments.indexOf('vidya');
    const routeSegments = repoIndex >= 0 ? pathSegments.slice(repoIndex + 1) : pathSegments;

    if (routeSegments.length >= 2 && routeSegments.at(-2) === 'project') {
      targetPage = 'project-detail';
      targetParam = decodeURIComponent(routeSegments.at(-1));
    } else if (routeSegments.length >= 2 && routeSegments.at(-2) === 'session') {
      targetPage = 'session-detail';
      targetParam = decodeURIComponent(routeSegments.at(-1));
    } else if (routeSegments.length >= 2 && routeSegments.at(-2) === 'iti') {
      targetPage = 'iti-detail';
      targetParam = decodeURIComponent(routeSegments.at(-1));
    } else {
      const pathSegment = routeSegments.pop();
      if (pathSegment && validPages.has(pathSegment) && pathSegment !== 'VIDYA') {
        targetPage = pathSegment;
      }
    }
  }

  console.log('[resolveInitialRoute] targetPage:', targetPage, ', targetParam:', targetParam);
  return { targetPage, targetParam };
}

async function init() {
  console.log('[init] START — loading site.json...');
  try {
    const siteUrl = globalThis.getAppPath ? globalThis.getAppPath('data/site.json') : 'data/site.json';
    const siteRes = await fetch(siteUrl);
    console.log('[init] site.json response:', siteRes.status, siteRes.ok);
    SITE = await siteRes.json(); // NOSONAR
  } catch (e) {
    console.error('[init] Could not load data/site.json — ABORTING init!', e);
    return;
  }

  globalThis.initTheme();
  console.log('[init] Loading curriculum and projects...');
  const { targetPage: initialPage, targetParam } = resolveInitialRoute();
  let targetPage = initialPage;

  await Promise.all([
    typeof loadUnifiedCurriculum === 'function' ? loadUnifiedCurriculum() : Promise.resolve(),
    typeof loadItiData === 'function' ? loadItiData() : Promise.resolve(),
    loadProjects(),
    targetPage === 'session-detail' ? loadSessions() : Promise.resolve()
  ]);
  console.log('[init] Data loaded — PROJECTS:', PROJECTS.length);

  if (targetPage === 'project-detail') {
    currentProject = PROJECTS.find(p => p.id === targetParam); // NOSONAR
    if (currentProject) {
      console.log('[init] Showing project-detail for:', targetParam);
      await showPage(targetPage, targetParam);
      return;
    } else {
      targetPage = 'projects';
    }
  } else if (targetPage === 'session-detail') {
    currentSession = SESSIONS[targetParam] || Object.values(SESSIONS).find(s => s.id === targetParam || String(s.number) === targetParam);
    if (currentSession) {
      console.log('[init] Showing session-detail for:', targetParam);
      await showPage(targetPage, targetParam);
      return;
    } else {
      targetPage = 'sessions';
    }
  } else if (targetPage === 'iti-detail') {
    if (globalThis.openItiModule) {
      await globalThis.openItiModule(targetParam);
      return;
    }
  }

  console.log('[init] Calling showPage("' + targetPage + '")...');
  await showPage(targetPage);
  console.log('[init] DONE');
}

// =============================================
//  HISTORY NAV (Back/Forward)
// =============================================
globalThis.addEventListener('popstate', () => {
  const pathSegments = globalThis.location.pathname.split('/').filter(Boolean);
  const validPages = ['home', 'sessions', 'projects', 'whiteboard', 'about', 'session-detail', 'project-detail', 'iti-detail'];

  // Filter out the repo name (e.g. "vidya") from the path segments
  const repoIndex = pathSegments.indexOf('vidya');
  const routeSegments = repoIndex >= 0 ? pathSegments.slice(repoIndex + 1) : pathSegments;

  if (routeSegments.length >= 2 && routeSegments.at(-2) === 'project') {
    const targetParam = decodeURIComponent(routeSegments.at(-1));
    currentProject = PROJECTS.find(p => p.id === targetParam);
    if (currentProject) {
      showPage('project-detail', targetParam);
      return;
    }
  } else if (routeSegments.length >= 2 && routeSegments.at(-2) === 'session') {
    const targetParam = decodeURIComponent(routeSegments.at(-1));
    currentSession = SESSIONS[targetParam] || Object.values(SESSIONS).find(s => s.id === targetParam || String(s.number) === targetParam);
    if (currentSession) {
      showPage('session-detail', targetParam);
      return;
    }
  } else if (routeSegments.length >= 2 && routeSegments.at(-2) === 'iti') {
    const targetParam = decodeURIComponent(routeSegments.at(-1));
    if (globalThis.openItiModule) {
      globalThis.openItiModule(targetParam);
      return;
    }
  }

  const pathSegment = routeSegments.pop();
  if (pathSegment && validPages.includes(pathSegment) && pathSegment !== 'VIDYA') {
    showPage(pathSegment);
  } else {
    showPage('home');
  }
});

// =============================================
//  KEYBOARD NAV (Lightbox only)
// =============================================
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (typeof closeLightbox === 'function') closeLightbox();
    if (typeof closeCurriculumModal === 'function') closeCurriculumModal();
  }
});

// =============================================
//  NAVBAR SCROLL
// =============================================
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }
});

// =============================================
//  BOOT
// =============================================
document.addEventListener('DOMContentLoaded', init);

// =============================================
//  THEME TOGGLE
// =============================================
globalThis.initTheme = function () {
  const saved = localStorage.getItem('vidya_theme') || 'dark';
  if (saved === 'light') {
    document.documentElement.dataset.theme = 'light';
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = '🌙';
  }
};

globalThis.toggleTheme = function () {
  const isLight = document.documentElement.dataset.theme === 'light';
  if (isLight) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem('vidya_theme', 'dark');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = '☀️';
  } else {
    document.documentElement.dataset.theme = 'light';
    localStorage.setItem('vidya_theme', 'light');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = '🌙';
  }
};
