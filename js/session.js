// =============================================
//  UNIFIED CURRICULUM & SESSIONS CONTROLLER
// =============================================
let curriculumData = null;
let itiCurriculumData = null;
let currentItiModule = null;
let currentCurriculumGrade = sessionStorage.getItem('vidya_curriculum_grade') || 'grade-1';

async function loadUnifiedCurriculum() {
  if (curriculumData) return curriculumData;
  try {
    const url = globalThis.getAppPath ? globalThis.getAppPath('data/master_curriculum.json') : './data/master_curriculum.json';
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    curriculumData = await res.json();
    return curriculumData;
  } catch (err) {
    console.error('Failed to load Curriculum Plan:', err);
    return null;
  }
}

async function loadItiData() {
  if (itiCurriculumData) return itiCurriculumData;
  try {
    const url = globalThis.getAppPath ? globalThis.getAppPath('data/iti_curriculum.json') : './data/iti_curriculum.json';
    const res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    itiCurriculumData = await res.json();
    return itiCurriculumData;
  } catch (err) {
    console.error('Failed to load ITI curriculum:', err);
    return null;
  }
}

async function renderSessionsList() {
  const pillsContainer = document.getElementById('curriculumGradePills');
  const grid = document.getElementById('curriculumGrid');
  if (!grid || !pillsContainer) return;

  const data = await loadUnifiedCurriculum();
  if (!data || !Array.isArray(data.grades) || data.grades.length === 0) {
    grid.innerHTML = `<div class="sessions-empty">
      <div class="sessions-empty-icon">⚠️</div>
      <h3>Curriculum Unavailable</h3>
      <p>Could not load the curriculum plan. Please refresh the page.</p>
    </div>`;
    return;
  }

  // Ensure valid grade selection
  if (!data.grades.some(g => g.id === currentCurriculumGrade)) {
    currentCurriculumGrade = data.grades[0].id;
  }

  // Render Grade / Track selector pills (clean formal labels)
  pillsContainer.innerHTML = data.grades.map(g => {
    const isActive = g.id === currentCurriculumGrade;
    return `<button class="filter-pill ${isActive ? 'active' : ''}" data-grade="${g.id}" onclick="setCurriculumGrade('${g.id}', this)">
      ${escapeHtml(g.label)}
    </button>`;
  }).join('');

  await renderCurriculumContent();
}

function setCurriculumGrade(gradeId, btn) {
  currentCurriculumGrade = gradeId;
  sessionStorage.setItem('vidya_curriculum_grade', gradeId);

  document.querySelectorAll('#curriculumGradePills .filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  renderCurriculumContent();
}

function filterCurriculum() {
  renderCurriculumContent();
}

async function renderCurriculumContent() {
  const data = await loadUnifiedCurriculum();
  const grid = document.getElementById('curriculumGrid');
  const banner = document.getElementById('curriculumGradeBanner');
  const countEl = document.getElementById('curriculumCount');
  const searchInput = document.getElementById('curriculumSearchInput');
  if (!data || !grid) return;

  const gradeObj = data.grades.find(g => g.id === currentCurriculumGrade) || data.grades[0];
  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

  // ITI Vocational Syllabus
  if (gradeObj.id === 'iti') {
    const itiData = await loadItiData();
    if (!itiData || !itiData.phases) {
      grid.innerHTML = `<div class="sessions-empty">
        <div class="sessions-empty-icon">⚠️</div>
        <h3>ITI Modules Unavailable</h3>
        <p>Could not load the ITI vocational modules. Please refresh.</p>
      </div>`;
      return;
    }

    const allModules = [];
    itiData.phases.forEach(phase => {
      (phase.modules || []).forEach(mod => {
        allModules.push({
          ...mod,
          phaseNumber: phase.phaseNumber,
          phaseTitle: phase.title,
          phaseIcon: phase.icon
        });
      });
    });

    const filtered = allModules.filter(mod => {
      if (!query) return true;
      return (
        (mod.title && mod.title.toLowerCase().includes(query)) ||
        (mod.overview && mod.overview.toLowerCase().includes(query)) ||
        (mod.phaseTitle && mod.phaseTitle.toLowerCase().includes(query)) ||
        (mod.tags && mod.tags.some(t => t.toLowerCase().includes(query))) ||
        (mod.topics && mod.topics.some(t => t.toLowerCase().includes(query)))
      );
    });

    if (banner) {
      banner.style.display = 'flex';
      banner.style.setProperty('--grade-color', gradeObj.color || '#FF6B35');
      banner.innerHTML = `
        <div class="curriculum-banner-main">
          <div class="curriculum-banner-badges">
            <span class="curriculum-grade-tag">${escapeHtml(gradeObj.label)}</span>
            <span class="curriculum-age-tag">${escapeHtml(gradeObj.age)}</span>
            <span class="curriculum-age-tag">${escapeHtml(gradeObj.duration)}</span>
          </div>
          <h2>${escapeHtml(gradeObj.title)}</h2>
          <p>${escapeHtml(gradeObj.summary)}</p>
        </div>
        <div class="curriculum-banner-stat">
          <span class="curriculum-stat-num">${allModules.length}</span>
          <span class="curriculum-stat-label">Core Modules</span>
        </div>
      `;
    }

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} of ${allModules.length} Sequenced Modules · ${gradeObj.label}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="sessions-empty">
        <div class="sessions-empty-icon">🔍</div>
        <h3>No Modules Found</h3>
        <p>No ITI modules matched "${escapeHtml(query)}". Try searching for safety, soldering, PLC, CAD, BMS, or EV.</p>
      </div>`;
      return;
    }

    grid.innerHTML = filtered.map(mod => itiModuleCardHTML(mod)).join('');
    return;
  }

  // Grade 1 – Grade 12 Sequenced Syllabus
  const allSessions = Array.isArray(gradeObj.sessions) ? gradeObj.sessions : [];
  const filtered = allSessions.filter(sess => {
    if (!query) return true;
    return (
      (sess.title && sess.title.toLowerCase().includes(query)) ||
      (sess.unit && sess.unit.toLowerCase().includes(query)) ||
      (sess.objective && sess.objective.toLowerCase().includes(query)) ||
      (sess.tools && sess.tools.toLowerCase().includes(query)) ||
      (sess.lowCostAlt && sess.lowCostAlt.toLowerCase().includes(query))
    );
  });

  if (banner) {
    banner.style.display = 'flex';
    banner.style.setProperty('--grade-color', gradeObj.color || '#00D4FF');
    banner.innerHTML = `
      <div class="curriculum-banner-main">
        <div class="curriculum-banner-badges">
          <span class="curriculum-grade-tag">${escapeHtml(gradeObj.label)}</span>
          <span class="curriculum-age-tag">${escapeHtml(gradeObj.age)}</span>
          <span class="curriculum-age-tag">${escapeHtml(gradeObj.duration)}</span>
        </div>
        <h2>${escapeHtml(gradeObj.title)}</h2>
        <p>${escapeHtml(gradeObj.summary)}</p>
      </div>
      <div class="curriculum-banner-stat">
        <span class="curriculum-stat-num">${allSessions.length}</span>
        <span class="curriculum-stat-label">Sessions</span>
      </div>
    `;
  }

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${allSessions.length} Sequenced Sessions · ${gradeObj.label}`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="sessions-empty">
      <div class="sessions-empty-icon">🔍</div>
      <h3>No Sessions Found</h3>
      <p>No sessions in ${gradeObj.label} matched "${escapeHtml(query)}".</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(sess => curriculumSessionCardHTML(sess, gradeObj)).join('');
}

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function curriculumSessionCardHTML(sess, gradeObj) {
  const color = gradeObj.color || '#00D4FF';
  const btnTextColor = (color === '#FF6B35' || color === '#9B6BFF') ? '#FFFFFF' : '#0D0F1A';
  const seqStr = String(sess.seq).padStart(2, '0');
  const hasLowCost = sess.lowCostAlt &&
    !sess.lowCostAlt.toLowerCase().startsWith('runs as-is');

  return `
    <div class="session-card curriculum-session-card" style="--card-color:${color}" onclick="openCurriculumModal('${gradeObj.id}', ${sess.seq})">
      <div class="session-card-header-row">
        <span class="curriculum-seq-badge" style="background:${color}20; color:${color}; border:1px solid ${color}45;">
          Session #${seqStr}
        </span>
        <span class="curriculum-unit-badge">${escapeHtml(sess.unit)}</span>
      </div>
      <h3>${escapeHtml(sess.title)}</h3>
      <p>${escapeHtml(sess.objective)}</p>
      <div class="curriculum-tools-line">
        <span class="tools-label">Equipment:</span>
        <span class="tools-val">${escapeHtml(sess.tools)}</span>
      </div>
      ${hasLowCost ? `
        <div class="curriculum-lowcost-line">
          <span><strong>Low-Cost Option:</strong> ${escapeHtml(sess.lowCostAlt)}</span>
        </div>
      ` : ''}
      <div class="session-card-footer">
        <span class="session-card-meta">${escapeHtml(sess.duration || '45 min')} · ${escapeHtml(gradeObj.label)}</span>
        <button class="btn-sm" style="background:${color}; color:${btnTextColor}; font-weight:700;" onclick="event.stopPropagation();openCurriculumModal('${gradeObj.id}', ${sess.seq})">View Details ↗</button>
      </div>
    </div>
  `;
}

async function openCurriculumModal(gradeId, seq) {
  const data = await loadUnifiedCurriculum();
  if (!data) return;
  const gradeObj = data.grades.find(g => g.id === gradeId);
  const sess = gradeObj?.sessions?.find(s => s.seq === seq);
  if (!gradeObj || !sess) return;

  const modal = document.getElementById('curriculumSessionModal');
  const body = document.getElementById('curriculumSessionModalBody');
  if (!modal || !body) return;

  const color = gradeObj.color || '#00D4FF';
  const seqStr = String(sess.seq).padStart(2, '0');
  const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(sess.title + ' stem tinkering project')}`;

  body.innerHTML = `
    <div class="curriculum-modal-header">
      <div class="curriculum-modal-badges">
        <span class="curriculum-seq-badge" style="background:${color}20; color:${color}; border:1px solid ${color}45;">
          ${escapeHtml(gradeObj.label)} · Session #${seqStr}
        </span>
        <span class="curriculum-unit-badge">${escapeHtml(sess.unit)}</span>
        <span class="curriculum-unit-badge">⏱ ${escapeHtml(sess.duration || '45 min')}</span>
      </div>
      <h2 class="curriculum-modal-title">${escapeHtml(sess.title)}</h2>
    </div>

    <div class="curriculum-modal-section">
      <h4>Learning Objective &amp; Activity</h4>
      <p>${escapeHtml(sess.objective)}</p>
    </div>

    <div class="curriculum-modal-section">
      <h4>Equipment &amp; Materials</h4>
      <p>${escapeHtml(sess.tools)}</p>
    </div>

    ${sess.lowCostAlt ? `
      <div class="curriculum-modal-section lowcost">
        <h4>Low-Cost / Offline Adaptation</h4>
        <p>${escapeHtml(sess.lowCostAlt)}</p>
      </div>
    ` : ''}

    <div class="curriculum-modal-footer">
      <a href="${ytSearchUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none; display:inline-flex; align-items:center; gap:8px;">
        Reference Video Search ↗
      </a>
      <button class="btn-outline" onclick="closeCurriculumModal()">Close</button>
    </div>
  `;

  modal.style.display = 'flex';
}

function closeCurriculumModal() {
  const modal = document.getElementById('curriculumSessionModal');
  if (modal) modal.style.display = 'none';
}

// =============================================
//  ITI VOCATIONAL MODULE CARDS & DETAIL VIEW
// =============================================
function itiModuleCardHTML(mod) {
  if (!mod) return '';
  const color = mod.color || '#FF6B35';
  const skillCount = (mod.topics || []).length;
  const duration = mod.duration || '16 Hours';

  return `
    <div class="session-card curriculum-session-card" style="--card-color:${color}" onclick="openItiModule('${mod.id}')">
      <div class="session-card-header-row">
        <span class="curriculum-seq-badge" style="background:${color}20; color:${color}; border:1px solid ${color}45;">
          Module ${String(mod.moduleNumber).padStart(2, '0')} of 25
        </span>
        <span class="curriculum-unit-badge">Phase ${mod.phaseNumber}</span>
      </div>
      <div class="session-card-icon">${mod.icon || '🛠️'}</div>
      <h3>${escapeHtml(mod.title)}</h3>
      <p>${escapeHtml(mod.overview || '')}</p>
      <div class="session-card-tags">
        ${(mod.tags || []).slice(0, 4).map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
      </div>
      <div class="session-card-footer">
        <span class="session-card-meta">⏱ ${skillCount} Practical Skills · ${escapeHtml(duration)}</span>
        <button class="btn-sm" style="background:${color}; color:#fff;" onclick="event.stopPropagation();openItiModule('${mod.id}')">Explore ↗</button>
      </div>
    </div>`;
}

async function openItiModule(id) {
  const data = await loadItiData();
  if (!data) return;
  let target = null;
  for (const phase of data.phases) {
    for (const mod of phase.modules) {
      if (mod.id === id || String(mod.moduleNumber) === String(id) || String(mod.id).replace('iti-mod-', '') === String(id)) {
        target = {
          ...mod,
          phaseNumber: phase.phaseNumber,
          phaseTitle: phase.title,
          phaseIcon: phase.icon
        };
        break;
      }
    }
    if (target) break;
  }

  if (!target) {
    console.warn('ITI module not found for id:', id);
    showPage('sessions');
    return;
  }

  currentCurriculumGrade = 'iti';
  sessionStorage.setItem('vidya_curriculum_grade', 'iti');
  currentItiModule = target;
  await showPage('iti-detail', target.id);
}
globalThis.openItiModule = openItiModule;

function renderItiModuleDetail() {
  const container = document.getElementById('itiDetailContent');
  if (!container) return;

  const mod = currentItiModule;
  if (!mod) {
    container.innerHTML = `
      <div style="text-align:center; padding:60px 20px;">
        <h2>ITI Module Not Found</h2>
        <p style="color:var(--text-muted); margin:16px 0;">Please select a valid module from the curriculum.</p>
        <button class="btn-primary" onclick="currentCurriculumGrade='iti';sessionStorage.setItem('vidya_curriculum_grade','iti');showPage('sessions')">← Back to Curriculum</button>
      </div>`;
    return;
  }

  const color = mod.color || '#FF6B35';
  const topics = mod.topics || [];
  const tools = mod.tools || [];
  const safety = mod.safety || [];
  const projects = mod.projects || [];
  const quiz = mod.quiz || [];

  const savedKey = `vidya_iti_completed_${mod.id}`;
  let completedSet = new Set();
  try {
    const raw = localStorage.getItem(savedKey);
    if (raw) completedSet = new Set(JSON.parse(raw));
  } catch (e) {}

  const percent = topics.length > 0 ? Math.round((completedSet.size / topics.length) * 100) : 0;

  container.innerHTML = `
    <div class="session-detail-header">
      <div class="sd-back" onclick="currentCurriculumGrade='iti';sessionStorage.setItem('vidya_curriculum_grade','iti');showPage('sessions')" style="display:inline-flex; align-items:center; gap:8px; color:var(--text-muted); cursor:pointer; margin-bottom:20px; font-weight:600;">
        ← Back to Curriculum
      </div>
      <div class="sd-phase-row" style="display:flex; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;">
        <span class="track-badge" style="background:${color}20; color:${color}; border:1px solid ${color}40; padding:4px 12px; border-radius:50px; font-size:0.75rem; font-weight:700;">
          Phase ${mod.phaseNumber} · ${escapeHtml(mod.phaseTitle)}
        </span>
        <span class="sd-phase" style="color:${color}; font-weight:700; font-size:0.85rem;">
          Module ${String(mod.moduleNumber).padStart(2, '0')} of 25 · ITI Vocational Curriculum
        </span>
      </div>
      <h1 class="sd-title" style="font-family:var(--font-head); font-size:clamp(1.8rem, 4vw, 2.8rem); font-weight:800; margin-bottom:10px;">
        ${mod.icon || '🛠️'} ${escapeHtml(mod.title)}
      </h1>
      <p class="sd-subtitle" style="color:var(--text-muted); font-size:1.1rem; margin-bottom:20px;">
        ${escapeHtml(mod.overview || '')}
      </p>
      <div class="sd-meta-row" style="display:flex; flex-wrap:wrap; gap:16px; margin-bottom:28px;">
        <span class="sd-meta-item">⏱ ${escapeHtml(mod.duration || '16 Hours')}</span>
        <span class="sd-meta-item">📋 ${topics.length} Practical Skills</span>
        <span class="sd-meta-item">🛠️ ${tools.length} Tools &amp; Instruments</span>
        <span class="sd-meta-item">🎯 ${projects.length} Shop Projects</span>
        <span class="sd-meta-item">🧠 ${quiz.length} Knowledge Checks</span>
      </div>

      <!-- PROGRESS TRACKER -->
      <div class="iti-progress-wrap" style="background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:16px 20px; margin-bottom:30px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-size:0.85rem; font-weight:700; color:var(--text);">Shop Floor Mastery Progress</span>
          <span id="itiProgressText" style="font-size:0.82rem; color:${color}; font-weight:700;">${completedSet.size} of ${topics.length} Skills (${percent}%)</span>
        </div>
        <div style="height:8px; background:var(--surface2); border-radius:10px; overflow:hidden;">
          <div id="itiProgressBar" style="height:100%; width:${percent}%; background:linear-gradient(90deg, ${color}, var(--green)); transition:width 0.3s ease;"></div>
        </div>
      </div>
    </div>

    <!-- TABS -->
    <div class="sd-tabs-container" style="position: sticky; top: 68px; z-index: 100; background: var(--bg); padding-top: 10px; margin-bottom: 28px;">
      <div class="sd-tabs" id="itiTabs" style="margin-bottom: 0;">
        <button class="sd-tab active" onclick="switchItiTab('skills', this)">📋 Practical Skills (${topics.length})</button>
        <button class="sd-tab" onclick="switchItiTab('tools', this)">🛠️ Tools &amp; Equipment (${tools.length})</button>
        <button class="sd-tab" onclick="switchItiTab('safety', this)">🦺 Safety &amp; SOPs (${safety.length})</button>
        <button class="sd-tab" onclick="switchItiTab('projects', this)">🎯 Shop Projects (${projects.length})</button>
        <button class="sd-tab" onclick="switchItiTab('quiz', this)">🧠 Knowledge Check (${quiz.length})</button>
      </div>
    </div>

    <!-- TAB 1: PRACTICAL SKILLS CHECKLIST -->
    <div id="iti-tab-skills" class="iti-tab-content active">
      <div style="background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <h3 style="font-family:var(--font-head); font-size:1.15rem; font-weight:700; color:var(--text); margin:0;">
            Shop Floor Practical Competencies Checklist
          </h3>
          <span style="font-size:0.75rem; color:var(--text-dim);">Click any skill to mark as practiced / mastered</span>
        </div>
        <div class="iti-checklist-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(320px, 1fr)); gap:12px;">
          ${topics.map((t, idx) => {
            const isChecked = completedSet.has(idx);
            return `
              <div class="iti-check-card ${isChecked ? 'completed' : ''}" id="skillCard_${idx}" onclick="toggleItiSkill('${mod.id}', ${idx})" style="display:flex; align-items:flex-start; gap:12px; background:var(--surface2); border:1px solid ${isChecked ? color : 'var(--border)'}; border-radius:10px; padding:12px 14px; cursor:pointer; transition:all 0.2s;">
                <input type="checkbox" id="skillCheck_${idx}" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation();toggleItiSkill('${mod.id}', ${idx})" style="margin-top:3px; cursor:pointer; accent-color:${color};" />
                <span class="skill-title" style="font-size:0.86rem; line-height:1.45; color:${isChecked ? 'var(--text)' : 'var(--text-muted)'}; flex:1;">
                  ${escapeHtml(t)}
                </span>
              </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <!-- TAB 2: TOOLS & EQUIPMENT -->
    <div id="iti-tab-tools" class="iti-tab-content" style="display:none;">
      <div class="iti-tools-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:16px;">
        ${tools.map((tool, idx) => `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:14px; padding:18px; display:flex; align-items:center; gap:14px;">
            <div style="font-size:1.8rem; background:var(--surface2); width:48px; height:48px; border-radius:10px; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
              🔧
            </div>
            <div>
              <div style="font-size:0.75rem; color:var(--text-dim); text-transform:uppercase; font-weight:700;">Equipment ${idx + 1}</div>
              <div style="font-family:var(--font-head); font-size:0.95rem; font-weight:700; color:var(--text); margin-top:2px;">${escapeHtml(tool)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- TAB 3: SAFETY & SOPS -->
    <div id="iti-tab-safety" class="iti-tab-content" style="display:none;">
      <div style="display:flex; flex-direction:column; gap:14px;">
        ${safety.map((s, idx) => `
          <div style="background:var(--surface); border-left:4px solid var(--orange); border:1px solid var(--border); border-left-width:4px; border-radius:12px; padding:18px 20px; display:flex; align-items:flex-start; gap:14px;">
            <span style="font-size:1.6rem; line-height:1; flex-shrink:0;">⚠️</span>
            <div>
              <h4 style="font-family:var(--font-head); font-size:1rem; font-weight:700; color:var(--orange); margin-bottom:4px;">Safety Standard #${idx + 1}</h4>
              <p style="font-size:0.9rem; color:var(--text-muted); line-height:1.5; margin:0;">${escapeHtml(s)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- TAB 4: PROJECTS -->
    <div id="iti-tab-projects" class="iti-tab-content" style="display:none;">
      <div style="display:flex; flex-direction:column; gap:20px;">
        ${projects.map((p, idx) => `
          <div style="background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:24px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="background:${color}20; color:${color}; font-size:0.72rem; font-weight:700; padding:3px 10px; border-radius:50px; text-transform:uppercase;">
                Practical Shop Assignment 0${idx + 1}
              </span>
            </div>
            <h3 style="font-family:var(--font-head); font-size:1.25rem; font-weight:700; color:var(--text); margin-bottom:8px;">
              ${escapeHtml(p.title)}
            </h3>
            <p style="font-size:0.92rem; color:var(--text-muted); line-height:1.6; margin:0;">
              ${escapeHtml(p.desc)}
            </p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- TAB 5: KNOWLEDGE CHECK / QUIZ -->
    <div id="iti-tab-quiz" class="iti-tab-content" style="display:none;">
      <div style="display:flex; flex-direction:column; gap:20px;">
        ${quiz.map((qObj, qIdx) => `
          <div class="iti-quiz-card" style="background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:24px;">
            <div style="font-size:0.75rem; color:var(--text-dim); font-weight:700; text-transform:uppercase; margin-bottom:6px;">Question ${qIdx + 1} of ${quiz.length}</div>
            <h4 style="font-family:var(--font-head); font-size:1.05rem; font-weight:700; color:var(--text); margin-bottom:16px;">${escapeHtml(qObj.q)}</h4>
            <div class="iti-quiz-options" style="display:flex; flex-direction:column; gap:8px;">
              ${qObj.options.map((opt, oIdx) => `
                <button class="iti-quiz-opt" id="opt_${qIdx}_${oIdx}" onclick="answerItiQuiz(${qIdx}, ${oIdx}, ${qObj.correct})" style="text-align:left; padding:12px 16px; border-radius:10px; background:var(--surface2); border:1px solid var(--border); color:var(--text); font-size:0.88rem; cursor:pointer; transition:all 0.2s;">
                  ${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}
                </button>
              `).join('')}
            </div>
            <div id="quizFeedback_${qIdx}" style="display:none; margin-top:14px; padding:12px 16px; border-radius:8px; font-size:0.85rem; line-height:1.5;"></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function switchItiTab(tabName, btn) {
  document.querySelectorAll('#itiTabs .sd-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const tabs = ['skills', 'tools', 'safety', 'projects', 'quiz'];
  tabs.forEach(t => {
    const el = document.getElementById(`iti-tab-${t}`);
    if (el) el.style.display = (t === tabName) ? 'block' : 'none';
  });
}

function toggleItiSkill(modId, idx) {
  const savedKey = `vidya_iti_completed_${modId}`;
  let completedSet = new Set();
  try {
    const raw = localStorage.getItem(savedKey);
    if (raw) completedSet = new Set(JSON.parse(raw));
  } catch (e) {}

  if (completedSet.has(idx)) {
    completedSet.delete(idx);
  } else {
    completedSet.add(idx);
  }

  localStorage.setItem(savedKey, JSON.stringify([...completedSet]));

  const card = document.getElementById(`skillCard_${idx}`);
  const chk = document.getElementById(`skillCheck_${idx}`);
  const isChecked = completedSet.has(idx);
  if (chk) chk.checked = isChecked;
  if (card) {
    card.classList.toggle('completed', isChecked);
    card.style.borderColor = isChecked ? (currentItiModule?.color || '#FF6B35') : 'var(--border)';
    const textEl = card.querySelector('.skill-title');
    if (textEl) textEl.style.color = isChecked ? 'var(--text)' : 'var(--text-muted)';
  }

  const total = currentItiModule?.topics?.length || 1;
  const pct = Math.round((completedSet.size / total) * 100);
  const pText = document.getElementById('itiProgressText');
  const pBar = document.getElementById('itiProgressBar');
  if (pText) pText.textContent = `${completedSet.size} of ${total} Skills (${pct}%)`;
  if (pBar) pBar.style.width = `${pct}%`;
}

function answerItiQuiz(qIdx, selectedIdx, correctIdx) {
  const fb = document.getElementById(`quizFeedback_${qIdx}`);
  const qObj = currentItiModule?.quiz?.[qIdx];
  if (!fb || !qObj) return;

  const isCorrect = selectedIdx === correctIdx;
  fb.style.display = 'block';

  qObj.options.forEach((_, idx) => {
    const btn = document.getElementById(`opt_${qIdx}_${idx}`);
    if (!btn) return;
    btn.disabled = true;
    if (idx === correctIdx) {
      btn.style.background = 'rgba(0, 255, 136, 0.15)';
      btn.style.borderColor = 'var(--green)';
      btn.style.color = 'var(--green)';
    } else if (idx === selectedIdx) {
      btn.style.background = 'rgba(255, 71, 87, 0.15)';
      btn.style.borderColor = 'var(--red)';
      btn.style.color = 'var(--red)';
    }
  });

  if (isCorrect) {
    fb.style.background = 'rgba(0, 255, 136, 0.12)';
    fb.style.border = '1px solid var(--green)';
    fb.style.color = 'var(--text)';
    fb.innerHTML = `<strong>✓ Correct!</strong> ${escapeHtml(qObj.explanation || '')}`;
  } else {
    fb.style.background = 'rgba(255, 71, 87, 0.12)';
    fb.style.border = '1px solid var(--red)';
    fb.style.color = 'var(--text)';
    fb.innerHTML = `<strong>✗ Incorrect.</strong> Correct answer is <em>${String.fromCharCode(65 + correctIdx)}. ${escapeHtml(qObj.options[correctIdx])}</em>.<br><span style="color:var(--text-muted); margin-top:4px; display:inline-block;">${escapeHtml(qObj.explanation || '')}</span>`;
  }
}

// =============================================
//  LEGACY SESSION DETAIL FALLBACK (for direct /session/:id links)
// =============================================
function openSession(id) {
  const s = SESSIONS[id] || Object.values(SESSIONS).find(item => item.id === id || String(item.number) === String(id));
  if (!s) {
    showPage('sessions');
    return;
  }
  currentSession = s;
  currentSlide = 0;
  showPage('session-detail', currentSession.id);
}

function renderSessionDetail() {
  const s = currentSession || Object.values(SESSIONS)[0];
  const container = document.getElementById('sessionDetailContent');
  if (!container) return;

  if (!s) {
    container.innerHTML = `
      <div style="text-align:center; padding:60px 20px;">
        <h2>Session Not Found</h2>
        <p style="color:var(--text-muted); margin:16px 0;">Please select a grade from the Curriculum Plan.</p>
        <button class="btn-primary" onclick="showPage('sessions')">← Back to Curriculum</button>
      </div>`;
    return;
  }

  const slideCount = s.slides?.images?.length || (s.slides?.pptx ? 'PPTX' : (s.slides?.pdf ? 'PDF' : 0));
  const imgCount = s.images?.gallery?.length || 0;
  const quizList = Array.isArray(s.quiz) ? s.quiz : [];
  const videoList = Array.isArray(s.youtubeVideos) ? s.youtubeVideos : [];
  const keyTopics = Array.isArray(s.keyTopics) ? s.keyTopics : [];
  const resources = Array.isArray(s.resources) ? s.resources : [];
  const gradeNum = Number.parseInt((s._grade || '').replace('grade-', '')) || '?';

  container.innerHTML = `
    <div class="session-detail-header">
      <div class="sd-back" onclick="showPage('sessions')" style="display:inline-flex; align-items:center; gap:8px; color:var(--text-muted); cursor:pointer; margin-bottom:20px; font-weight:600;">
        ← Back to Curriculum
      </div>
      <div class="sd-phase-row" style="display:flex; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;">
        <span class="sd-phase" style="color:${s.color || '#00D4FF'}; font-weight:700; font-size:0.85rem;">
          Session ${String(s.number).padStart(2, '0')} · Grade ${gradeNum} · ${escapeHtml(s.phase || 'Core Curriculum')}
        </span>
      </div>
      <h1 class="sd-title" style="font-family:var(--font-head); font-size:clamp(1.8rem, 4vw, 2.8rem); font-weight:800; margin-bottom:10px;">
        ${s.icon || '⚡'} ${escapeHtml(s.title)}
      </h1>
      <p class="sd-subtitle" style="color:var(--text-muted); font-size:1.1rem; margin-bottom:20px;">${escapeHtml(s.subtitle || '')}</p>
      <div class="sd-meta-row" style="display:flex; flex-wrap:wrap; gap:16px; margin-bottom:28px;">
        <span class="sd-meta-item">⏱ ${escapeHtml(s.duration || '45 Mins')}</span>
        <span class="sd-meta-item">🗂 ${slideCount} Slides</span>
        <span class="sd-meta-item">🖼 ${imgCount} Photos</span>
        <span class="sd-meta-item">🧠 ${quizList.length} Quiz Questions</span>
        <span class="sd-meta-item">🎬 ${videoList.length} Videos</span>
      </div>
    </div>

    <div class="sd-tabs-container" style="position: sticky; top: 68px; z-index: 100; background: var(--bg); padding-top: 10px; margin-bottom: 28px;">
      <div class="sd-tabs" id="sdTabs" style="margin-bottom: 0;">
        <button class="sd-tab active" onclick="switchTab('slides',this)">📊 Slides</button>
        <button class="sd-tab" onclick="switchTab('topics',this)">📚 Topics (${keyTopics.length})</button>
        <button class="sd-tab" onclick="switchTab('videos',this)">🎬 Videos (${videoList.length})</button>
        <button class="sd-tab" onclick="switchTab('images',this)">🖼 Images (${imgCount})</button>
        <button class="sd-tab" onclick="switchTab('activity',this)">🔧 Activity</button>
        <button class="sd-tab" onclick="switchTab('resources',this)">🔗 Resources (${resources.length})</button>
        <button class="sd-tab" onclick="switchTab('quiz',this)">🧠 Quiz (${quizList.length})</button>
      </div>
    </div>

    <div class="sd-overview" style="border-left:4px solid ${s.color || '#00D4FF'}; margin-bottom: 36px;">
      ${escapeHtml(s.overview || 'Overview coming soon for this session.')}
    </div>

    <div id="tab-slides" class="sd-tab-content active">${renderSlidesTab(s)}</div>
    <div id="tab-topics" class="sd-tab-content">
      <div class="topics-list">
        ${keyTopics.length > 0 ? keyTopics.map(t => `
          <div class="topic-item">
            <div class="topic-bullet" style="background:${s.color || '#00D4FF'}"></div>
            <span class="topic-text">${escapeHtml(t)}</span>
          </div>`).join('') : '<p style="color:var(--text-muted); padding:20px;">Key topics will be updated soon.</p>'}
      </div>
    </div>
    <div id="tab-videos" class="sd-tab-content">
      <div class="videos-grid">
        ${videoList.length > 0 ? videoList.map(v => `
          <div class="video-card">
            <div class="video-thumb"><iframe src="https://www.youtube.com/embed/${v.videoId}" allowfullscreen loading="lazy"></iframe></div>
            <div class="video-info">
              <div class="video-title">${escapeHtml(v.title || 'Educational Video')}</div>
              <div class="video-desc">${escapeHtml(v.desc || '')}</div>
            </div>
          </div>`).join('') : `<div class="slides-placeholder" style="grid-column:1/-1;"><div class="placeholder-icon">🎬</div><h3>Videos Coming Soon</h3></div>`}
      </div>
    </div>
    <div id="tab-images" class="sd-tab-content">${renderImagesTab(s)}</div>
    <div id="tab-activity" class="sd-tab-content">
      ${s.activity ? `
        <h2 style="font-family:var(--font-head);font-size:1.4rem;font-weight:800;margin-bottom:20px;color:${s.color || '#00D4FF'}">🔧 ${escapeHtml(s.activity.title || 'Hands-on Activity')}</h2>
        <div class="activity-box">
          <div class="activity-panel">
            <h3>🛒 What You Need</h3>
            <div class="activity-parts">${(s.activity.parts || []).map(p => `<div class="activity-part"><div class="activity-part-dot" style="background:${s.color || '#00D4FF'}"></div>${escapeHtml(p)}</div>`).join('')}</div>
          </div>
          <div class="activity-panel">
            <h3>📋 Step-by-Step Instructions</h3>
            <div class="activity-steps">${(s.activity.steps || []).map((step, i) => `<div class="activity-step"><div class="activity-step-num" style="background:${s.color || '#00D4FF'}">${i + 1}</div><div class="activity-step-text">${escapeHtml(step)}</div></div>`).join('')}</div>
          </div>
        </div>` : `<div class="slides-placeholder"><div class="placeholder-icon">🔧</div><h3>Activity Guide Coming Soon</h3></div>`}
    </div>
    <div id="tab-resources" class="sd-tab-content">
      <div class="resources-list">
        ${resources.length > 0 ? resources.map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-card"><span class="resource-icon">${r.icon || '🔗'}</span><span class="resource-title">${escapeHtml(r.title)}</span><span class="resource-arrow">→</span></a>`).join('') : '<p style="color:var(--text-muted); padding:20px;">No external resource links attached.</p>'}
      </div>
    </div>
    <div id="tab-quiz" class="sd-tab-content"><div id="quizInline">${renderQuizStart(s)}</div></div>
  `;
}

let activeInlineQuiz = { sessionId: null, currentIndex: 0, score: 0, answers: [] };
function renderQuizStart(s) {
  const quizList = Array.isArray(s?.quiz) ? s.quiz : [];
  if (quizList.length === 0) return `<div class="slides-placeholder"><div class="placeholder-icon">🧠</div><h3>Quiz Coming Soon</h3></div>`;
  return `<div class="quiz-start"><h2>🧠 Test Your Knowledge!</h2><p>Challenge yourself on concepts covered in <strong>${escapeHtml(s.title)}</strong>.</p><button class="btn-primary" style="margin-top:16px;" onclick="startInlineQuiz('${s.id}')">Start Session Quiz 🚀</button></div>`;
}
function startInlineQuiz(sessionId) {
  const s = SESSIONS[sessionId] || currentSession;
  if (!s || !s.quiz || s.quiz.length === 0) return;
  activeInlineQuiz = { sessionId: s.id, currentIndex: 0, score: 0, answers: [] };
  renderCurrentInlineQuestion();
}
function renderCurrentInlineQuestion() {
  const s = SESSIONS[activeInlineQuiz.sessionId] || currentSession;
  const container = document.getElementById('quizInline');
  if (!container || !s) return;
  const q = s.quiz[activeInlineQuiz.currentIndex];
  const total = s.quiz.length;
  const pct = Math.round((activeInlineQuiz.currentIndex / total) * 100);
  container.innerHTML = `<div class="quiz-session"><div class="quiz-header"><span class="quiz-q-num">Question ${activeInlineQuiz.currentIndex + 1} of ${total}</span><span class="quiz-score-live">Score: ${activeInlineQuiz.score}</span></div><div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${pct}%"></div></div><h3 class="quiz-question">${escapeHtml(q.q)}</h3><div class="quiz-options" id="quizOptionsContainer">${q.options.map((opt, i) => `<button class="quiz-option" id="quizOpt_${i}" onclick="selectInlineQuizOption(${i})"><span class="opt-letter">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(opt)}</span></button>`).join('')}</div><div id="quizFeedbackArea" style="display:none;"></div><div id="quizNextBtnArea" style="text-align:right; margin-top:20px; display:none;"><button class="quiz-next-btn" onclick="nextInlineQuizQuestion()">${activeInlineQuiz.currentIndex + 1 === total ? 'See Results 🎉' : 'Next Question →'}</button></div></div>`;
}
function selectInlineQuizOption(selectedIdx) {
  const s = SESSIONS[activeInlineQuiz.sessionId] || currentSession;
  if (!s) return;
  const q = s.quiz[activeInlineQuiz.currentIndex];
  document.querySelectorAll('#quizOptionsContainer .quiz-option').forEach(btn => btn.disabled = true);
  const isCorrect = selectedIdx === q.answer;
  if (isCorrect) activeInlineQuiz.score++;
  const selectedBtn = document.getElementById(`quizOpt_${selectedIdx}`);
  const correctBtn = document.getElementById(`quizOpt_${q.answer}`);
  if (selectedBtn) selectedBtn.classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect && correctBtn) correctBtn.classList.add('correct');
  const fb = document.getElementById('quizFeedbackArea');
  if (fb) {
    fb.style.display = 'block';
    fb.innerHTML = `<div class="quiz-explanation"><strong>${isCorrect ? '✔ Correct!' : '✖ Incorrect.'}</strong>${q.explanation ? `<p style="margin-top:6px;">${escapeHtml(q.explanation)}</p>` : ''}</div>`;
  }
  const nextArea = document.getElementById('quizNextBtnArea');
  if (nextArea) nextArea.style.display = 'block';
}
function nextInlineQuizQuestion() {
  const s = SESSIONS[activeInlineQuiz.sessionId] || currentSession;
  if (!s) return;
  activeInlineQuiz.currentIndex++;
  if (activeInlineQuiz.currentIndex < s.quiz.length) renderCurrentInlineQuestion();
  else {
    const container = document.getElementById('quizInline');
    const total = s.quiz.length;
    const score = activeInlineQuiz.score;
    const pct = Math.round((score / total) * 100);
    if (container) container.innerHTML = `<div class="quiz-results"><h2>Quiz Completed!</h2><div class="quiz-score-big">${score} / ${total}</div><div class="quiz-score-label">You scored ${pct}%</div><button class="btn-primary" onclick="startInlineQuiz('${s.id}')">🔄 Retry Quiz</button></div>`;
  }
}

function renderSlidesTab(s) {
  const pptx = s.slides?.pptx || null;
  const pdf = s.slides?.pdf || null;
  if (!pptx && !pdf) return `<div class="slides-placeholder"><div class="placeholder-icon">📊</div><h3>Slides Coming Soon</h3></div>`;
  const iframeUrl = pdf ? `${pdf}#toolbar=0&navpanes=0&scrollbar=0&view=Fit` : pptx;
  const downloadUrl = pdf || pptx;
  const label = pdf ? '📄 Slides PDF' : '📊 PowerPoint Presentation';
  return `<div class="slides-ppt" id="slidesPptWrap" style="position:relative;border-radius:12px;overflow:hidden;border:1px solid var(--border);display:flex;flex-direction:column;height:70vh;min-height:500px;background:#f8fafc;"><div class="pdf-toolbar" style="background:var(--surface);padding:12px 16px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;"><span class="pdf-label">${label} — ${escapeHtml(s.title)}</span><div style="display:flex;gap:10px;"><button onclick="toggleFullScreen(document.getElementById('slidesPptWrap'))" style="background:var(--orange);color:white;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;">⛶ Full Screen</button><a href="${downloadUrl}" target="_blank" class="pdf-open-btn">Download ↗</a></div></div><div style="flex:1;background:white;"><iframe src="${iframeUrl}" style="width:100%;height:100%;border:none;" title="${label}"></iframe></div></div>`;
}

function renderImagesTab(s) {
  const gallery = s.images?.gallery || [];
  if (gallery.length === 0) return `<div class="slides-placeholder"><div class="placeholder-icon">🖼️</div><h3>No Images Yet</h3></div>`;
  return `<div class="gallery-grid" id="galleryGrid">${gallery.map((img, i) => `<div class="gallery-item" onclick="openLightbox(${i}, '${s.id}')"><div class="gallery-img-wrap"><img src="${img.file}" alt="${escapeHtml(img.caption || '')}" class="gallery-img" loading="lazy" /></div></div>`).join('')}</div><div id="lightbox" class="lightbox" style="display:none" onclick="closeLightbox()"><div class="lightbox-inner" onclick="event.stopPropagation()"><button class="lightbox-close" onclick="closeLightbox()">✕</button><img id="lightboxImg" src="" alt="" class="lightbox-img" /><div class="lightbox-caption" id="lightboxCaption"></div></div></div>`;
}
let lightboxIndex = 0;
function openLightbox(idx, sessionId) {
  const s = SESSIONS[sessionId] || currentSession;
  const gallery = s?.images?.gallery || [];
  lightboxIndex = idx;
  const lb = document.getElementById('lightbox');
  if (!lb || !gallery[idx]) return;
  lb.style.display = 'flex';
  const imgEl = document.getElementById('lightboxImg');
  const capEl = document.getElementById('lightboxCaption');
  if (imgEl) imgEl.src = gallery[idx].file;
  if (capEl) capEl.textContent = gallery[idx].caption || '';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.style.display = 'none';
}
function switchTab(name, btn) {
  document.querySelectorAll('.sd-tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.sd-tab').forEach(t => t.classList.remove('active'));
  const tab = document.getElementById('tab-' + name);
  if (tab) tab.classList.add('active');
  if (btn) btn.classList.add('active');
}
