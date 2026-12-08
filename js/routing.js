// =============================================
//  PAGE ROUTING
// =============================================
async function showPage(name, pathParam = null) {
  document.querySelectorAll('.nav-link').forEach(l =>
    l.classList.toggle('active', l.dataset.page === name || ((name === 'session-detail' || name === 'iti-detail') && l.dataset.page === 'sessions') || (name === 'project-detail' && l.dataset.page === 'projects'))
  );

  // Update URL history
  const base = globalThis.BASE_PATH || '/';
  if (name === 'home') {
    globalThis.history.pushState(null, null, base);
  } else if (name === 'project-detail' && pathParam) {
    globalThis.history.pushState(null, null, base + 'project/' + encodeURIComponent(pathParam));
  } else if (name === 'session-detail' && pathParam) {
    globalThis.history.pushState(null, null, base + 'session/' + encodeURIComponent(pathParam));
  } else if (name === 'iti-detail' && pathParam) {
    globalThis.history.pushState(null, null, base + 'iti/' + encodeURIComponent(pathParam));
  } else {
    globalThis.history.pushState(null, null, base + name);
  }

  // Fetch HTML view and inject
  try {
    const pageUrl = globalThis.getAppPath ? globalThis.getAppPath(`pages/${name}.html`) : `pages/${name}.html`;
    const res = await fetch(pageUrl);
    if (!res.ok) throw new Error(`Page not found: ${pageUrl}`);
    const html = await res.text();
    document.getElementById('app-root').innerHTML = html;

    await runPageLogic(name);
  } catch (err) {
    console.error("Error in showPage:", err);
    document.getElementById('app-root').innerHTML = `
      <div class="page active">
        <div class="page-inner" style="text-align:center; padding:80px 20px;">
          <h1 style="font-family:var(--font-head); font-size:2.5rem; margin-bottom:16px;">Curriculum &amp; Learning Portal</h1>
          <p style="color:var(--text-muted); margin-bottom:24px;">Could not load the specified page (${name}).</p>
          <button class="btn-primary" onclick="showPage('sessions')">Explore Curriculum</button>
        </div>
      </div>`;
  }

  globalThis.scrollTo({ top: 0, behavior: 'smooth' });
}

async function runPageLogic(name) {
  if (name === 'home') renderHome();
  else if (name === 'sessions') renderSessionsList();
  else if (name === 'session-detail') renderSessionDetail();
  else if (name === 'iti-detail') renderItiModuleDetail();
  else if (name === 'projects') await renderProjects();
  else if (name === 'project-detail') await renderProjectDetail();
  else if (name === 'about') renderAbout();
  else if (name === 'whiteboard' && globalThis.initWhiteboard) globalThis.initWhiteboard();
}

function toggleMobileMenu() {
  const navMobile = document.getElementById('navMobile');
  if (navMobile) navMobile.classList.toggle('open');
}

function toggleFullScreen(element) {
  if (!element) return;
  if (document.fullscreenElement) {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    } else if (document.msExitFullscreen) {
      document.msExitFullscreen();
    }
  } else if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.webkitRequestFullscreen) {
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) {
    element.msRequestFullscreen();
  }
}
