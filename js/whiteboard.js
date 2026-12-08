// =============================================
//  VIDYA CIRCUIT BOARD SIMULATOR
// =============================================
const svgs = {
    power_supply: `<svg width="140" height="100" viewBox="0 0 140 100" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="psuBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient></defs><rect x="8" y="8" width="124" height="80" rx="10" fill="url(#psuBody)" stroke="#334155" stroke-width="2.5"/><rect x="18" y="18" width="104" height="36" rx="5" fill="#0f172a" stroke="#1e293b" stroke-width="1.5"/><circle cx="110" cy="70" r="10" fill="#1e293b" stroke="#475569" stroke-width="1.5"/><line x1="110" y1="70" x2="115" y2="63" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><rect x="38" y="84" width="14" height="16" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="88" y="84" width="14" height="16" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><circle cx="45" cy="73" r="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="95" cy="73" r="7" fill="#1e293b" stroke="#020617" stroke-width="1.5"/><text x="45" y="97" font-family="sans-serif" font-size="11" fill="#ef4444" text-anchor="middle" font-weight="bold">+</text><text x="95" y="97" font-family="sans-serif" font-size="11" fill="#475569" text-anchor="middle" font-weight="bold">-</text></svg>`,
    battery: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="batBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#0f172a"/></linearGradient><linearGradient id="batCap" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs><rect x="28" y="2" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="78" y="2" width="14" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="10" y="16" width="100" height="96" rx="12" fill="url(#batBody)" stroke="#1e293b" stroke-width="2.5"/><rect x="10" y="16" width="100" height="28" rx="10" fill="url(#batCap)"/><text x="60" y="78" font-family="sans-serif" font-size="28" font-weight="800" fill="#ffffff" text-anchor="middle">9V</text><text x="60" y="96" font-family="sans-serif" font-size="10" font-weight="700" fill="#93c5fd" text-anchor="middle">ALKALINE</text><text x="35" y="36" font-family="sans-serif" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="bold">+</text><text x="85" y="36" font-family="sans-serif" font-size="20" fill="#1e293b" text-anchor="middle" font-weight="bold">-</text></svg>`,
    switch_off: `<svg width="100" height="70" viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="31" width="18" height="8" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="82" y="31" width="18" height="8" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="18" y="16" width="64" height="38" rx="8" fill="#1e293b" stroke="#475569" stroke-width="2.5"/><circle cx="28" cy="35" r="5" fill="#94a3b8"/><circle cx="72" cy="35" r="5" fill="#94a3b8"/><line x1="28" y1="35" x2="66" y2="18" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/><circle cx="66" cy="18" r="5" fill="#ef4444" stroke="#ffffff" stroke-width="1.5"/></svg>`,
    switch_on: `<svg width="100" height="70" viewBox="0 0 100 70" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="31" width="18" height="8" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="82" y="31" width="18" height="8" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="18" y="16" width="64" height="38" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2.5"/><circle cx="28" cy="35" r="5" fill="#10b981"/><circle cx="72" cy="35" r="5" fill="#10b981"/><line x1="28" y1="35" x2="72" y2="35" stroke="#00ff88" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="35" r="4" fill="#ffffff"/></svg>`,
    led: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="60" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="80" y="60" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M 18 60 L 102 60 L 102 48 L 18 48 Z" fill="#7f1d1d"/><path d="M 22 48 C 22 -8 98 -8 98 48 Z" fill="#b91c1c" opacity="0.92" stroke="#450a0a" stroke-width="2"/><path d="M 34 38 C 34 16 48 16 48 38 Z" fill="#ffffff" opacity="0.25"/><text x="35" y="108" font-family="sans-serif" font-size="22" fill="#ef4444" font-weight="bold" text-anchor="middle">+</text><text x="85" y="108" font-family="sans-serif" font-size="22" fill="#64748b" font-weight="bold" text-anchor="middle">-</text></svg>`,
    resistor: `<svg width="120" height="60" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="27" width="120" height="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M 22 17 L 98 17 C 104 17 104 43 98 43 L 22 43 C 16 43 16 17 22 17 Z" fill="#e2b488" stroke="#92623a" stroke-width="2.5"/><rect x="35" y="17" width="7" height="26" fill="#dc2626"/><rect x="52" y="17" width="7" height="26" fill="#dc2626"/><rect x="69" y="17" width="7" height="26" fill="#78350f"/><rect x="86" y="17" width="5" height="26" fill="#ca8a04"/></svg>`,
    motor: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="52" y="5" width="16" height="25" rx="2" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="30" y="90" width="10" height="22" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="80" y="90" width="10" height="22" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="25" y="25" width="70" height="70" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><rect x="25" y="25" width="70" height="18" rx="6" fill="#ffffff" opacity="0.55"/><line x1="35" y1="48" x2="85" y2="48" stroke="#64748b" stroke-width="2"/><line x1="35" y1="62" x2="85" y2="62" stroke="#64748b" stroke-width="2"/><line x1="35" y1="76" x2="85" y2="76" stroke="#64748b" stroke-width="2"/></svg>`,
    ir_sensor: `<svg width="100" height="130" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg"><rect x="15" y="15" width="70" height="100" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5"/><rect x="21" y="105" width="8" height="25" rx="1.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="46" y="105" width="8" height="25" rx="1.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="71" y="105" width="8" height="25" rx="1.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="40" y="60" width="20" height="28" fill="#0284c7" rx="3"/><circle cx="50" cy="74" r="7" fill="#e2e8f0" stroke="#475569" stroke-width="1"/><line x1="50" y1="67" x2="50" y2="81" stroke="#0f172a" stroke-width="2"/><rect x="22" y="5" width="16" height="10" fill="#334155"/><rect x="18" y="-10" width="24" height="20" fill="rgba(147, 197, 253, 0.55)" stroke="#93c5fd" stroke-width="1.5" rx="4"/><rect x="62" y="5" width="16" height="10" fill="#334155"/><rect x="58" y="-10" width="24" height="20" fill="#0f172a" rx="4" stroke="#475569" stroke-width="1.5"/><circle cx="25" cy="40" r="5" fill="#334155"/><text x="25" y="100" font-family="sans-serif" font-size="9" fill="#ffffff" font-weight="bold" text-anchor="middle">V</text><text x="50" y="100" font-family="sans-serif" font-size="9" fill="#ffffff" font-weight="bold" text-anchor="middle">G</text><text x="75" y="100" font-family="sans-serif" font-size="9" fill="#ffffff" font-weight="bold" text-anchor="middle">S</text></svg>`,
    ldr: `<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="21" y="55" width="8" height="35" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="71" y="55" width="8" height="35" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><circle cx="50" cy="35" r="30" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/><circle cx="50" cy="35" r="24" fill="#fef3c7"/><path d="M 30 35 Q 35 20 40 35 T 50 35 T 60 35 T 70 35" fill="none" stroke="#b91c1c" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    potentiometer: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="55" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="80" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="15" y="15" width="90" height="76" rx="8" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2.5"/><circle cx="60" cy="53" r="32" fill="#cbd5e1" stroke="#475569" stroke-width="3"/></svg>`,
    buzzer: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="80" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><circle cx="60" cy="50" r="44" fill="#1e293b" stroke="#475569" stroke-width="2.5"/><circle cx="60" cy="50" r="30" fill="#0f172a" stroke="#334155" stroke-width="1.5"/><circle cx="60" cy="50" r="10" fill="#64748b"/><circle cx="60" cy="50" r="4" fill="#020617"/><text x="35" y="108" font-family="sans-serif" font-size="14" fill="#ef4444" font-weight="bold" text-anchor="middle">+</text><text x="85" y="108" font-family="sans-serif" font-size="14" fill="#64748b" font-weight="bold" text-anchor="middle">-</text></svg>`,
    bulb: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="70" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="35" y="60" width="50" height="22" fill="#cbd5e1" stroke="#64748b" stroke-width="2" rx="4"/><path d="M 25 35 C 25 -10 95 -10 95 35 C 95 55 80 60 80 65 L 40 65 C 40 60 25 55 25 35 Z" fill="rgba(148,163,184,0.3)" stroke="#64748b" stroke-width="2.5"/><path d="M 45 45 L 50 30 L 70 30 L 75 45" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    bulb_active: `<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="bulbglow" cx="50%" cy="35%" r="60%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#facc15"/><stop offset="100%" stop-color="#ca8a04"/></radialGradient></defs><rect x="40" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="70" y="80" width="10" height="30" rx="2" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><rect x="35" y="60" width="50" height="22" fill="#cbd5e1" stroke="#64748b" stroke-width="2" rx="4"/><path d="M 25 35 C 25 -10 95 -10 95 35 C 95 55 80 60 80 65 L 40 65 C 40 60 25 55 25 35 Z" fill="url(#bulbglow)" stroke="#eab308" stroke-width="2.5"/><path d="M 45 45 L 50 30 L 70 30 L 75 45" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/></svg>`
};

const LED_PALETTE = {
    red: { body: '#7f1d1d', dome: '#b91c1c', glow: '#ff3b30', core: '#ffcccc', vf: 2.0 },
    green: { body: '#14532d', dome: '#15803d', glow: '#00ff88', core: '#dcfce7', vf: 2.2 },
    blue: { body: '#1e3a8a', dome: '#1d4ed8', glow: '#38bdf8', core: '#e0f2fe', vf: 3.0 },
    yellow: { body: '#713f12', dome: '#ca8a04', glow: '#ffd600', core: '#fef9c3', vf: 2.1 },
    white: { body: '#334155', dome: '#94a3b8', glow: '#ffffff', core: '#ffffff', vf: 3.2 }
};

const componentImages = {};
const STORAGE_KEY_CIRCUIT = 'VIDYA_wb_circuit_v2';
const STORAGE_KEY_SOUND = 'VIDYA_wb_sound';
const STORAGE_KEY_BOARD = 'VIDYA_wb_board_theme';

let wbCanvas = null;
let wbCtx = null;
let wbMode = 'move';
let wbCurrentColor = '#FF4757';
let wbCurrentComp = '';
let wbElements = [];
let wbCurrentPath = null;
let wbCurrentWire = null;
let wbHoverPos = null;
let wbHoverTerminal = null;
let wbIsDrawing = false;
let wbDraggingElement = null;
let wbSelectedElement = null;
let wbLastPos = null;
let wbIsRunning = false;
let wbShortCircuit = false;
let wbAnimationFrame = null;
let wbSoundEnabled = localStorage.getItem(STORAGE_KEY_SOUND) !== 'off';
let wbBoardTheme = localStorage.getItem(STORAGE_KEY_BOARD) || 'auto'; // 'auto' | 'dark' | 'light'

let wbHistory = [];
let wbHistoryIndex = -1;

// =============================================
//  WEB AUDIO SYNTHESIZER (No Node Leaks + Mute)
// =============================================
let audioCtx = null;
function getAudioContext() {
    if (!audioCtx) audioCtx = new (globalThis.AudioContext || globalThis.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

function playTone(freq, type, duration, volume = 0.1) {
    if (!wbSoundEnabled) return;
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) { console.warn('playTone error:', e); }
}

const soundClick = () => playTone(620, 'sine', 0.06, 0.12);
const soundSwitchToggle = () => {
    playTone(900, 'square', 0.03, 0.08);
    setTimeout(() => playTone(480, 'sine', 0.04, 0.08), 25);
};
const soundSuccess = () => {
    playTone(523.25, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(659.25, 'sine', 0.13, 0.1), 85);
};
const soundStop = () => {
    playTone(659.25, 'sine', 0.1, 0.1);
    setTimeout(() => playTone(523.25, 'sine', 0.13, 0.1), 85);
};
const soundBurn = () => {
    if (!wbSoundEnabled) return;
    try {
        const ctx = getAudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(160, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(32, ctx.currentTime + 0.42);
        gain.gain.setValueAtTime(0.28, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.42);
    } catch (e) { console.warn('soundBurn error:', e); }
};
const soundError = () => playTone(180, 'triangle', 0.18, 0.18);

let motorOsc = null;
let motorTremolo = null;
let motorGain = null;
function startMotorHum() {
    if (!wbSoundEnabled || motorOsc) return;
    try {
        const ctx = getAudioContext();
        motorOsc = ctx.createOscillator();
        motorGain = ctx.createGain();
        motorOsc.type = 'sawtooth';
        motorOsc.frequency.setValueAtTime(68, ctx.currentTime);

        motorTremolo = ctx.createOscillator();
        const tremoloGain = ctx.createGain();
        motorTremolo.frequency.value = 14;
        tremoloGain.gain.value = 8;
        motorTremolo.connect(tremoloGain);
        tremoloGain.connect(motorOsc.frequency);

        motorGain.gain.setValueAtTime(0.055, ctx.currentTime);
        motorOsc.connect(motorGain);
        motorGain.connect(ctx.destination);

        motorTremolo.start();
        motorOsc.start();
    } catch (e) { console.warn('startMotorHum error:', e); }
}

function stopMotorHum() {
    if (motorOsc) {
        try {
            const ctx = getAudioContext();
            motorGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
            const localOsc = motorOsc;
            const localTrem = motorTremolo;
            setTimeout(() => {
                try { localOsc.stop(); } catch {}
                try { localTrem?.stop(); } catch {}
            }, 100);
        } catch (e) { console.warn('stopMotorHum error:', e); }
        motorOsc = null;
        motorTremolo = null;
        motorGain = null;
    }
}

let buzzerOsc = null;
let buzzerTremolo = null;
let buzzerGain = null;
function startBuzzerHum() {
    if (!wbSoundEnabled || buzzerOsc) return;
    try {
        const ctx = getAudioContext();
        buzzerOsc = ctx.createOscillator();
        buzzerGain = ctx.createGain();
        buzzerOsc.type = 'sine';
        buzzerOsc.frequency.setValueAtTime(1400, ctx.currentTime);

        buzzerTremolo = ctx.createOscillator();
        const tremoloGain = ctx.createGain();
        buzzerTremolo.frequency.value = 25;
        tremoloGain.gain.value = 8;
        buzzerTremolo.connect(tremoloGain);
        tremoloGain.connect(buzzerOsc.frequency);

        buzzerGain.gain.setValueAtTime(0.025, ctx.currentTime);
        buzzerOsc.connect(buzzerGain);
        buzzerGain.connect(ctx.destination);

        buzzerTremolo.start();
        buzzerOsc.start();
    } catch (e) { console.warn('startBuzzerHum error:', e); }
}

function stopBuzzerHum() {
    if (buzzerOsc) {
        try {
            const ctx = getAudioContext();
            buzzerGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
            const localOsc = buzzerOsc;
            const localTrem = buzzerTremolo;
            setTimeout(() => {
                try { localOsc.stop(); } catch {}
                try { localTrem?.stop(); } catch {}
            }, 80);
        } catch (e) { console.warn('stopBuzzerHum error:', e); }
        buzzerOsc = null;
        buzzerTremolo = null;
        buzzerGain = null;
    }
}

globalThis.wbToggleSound = () => {
    wbSoundEnabled = !wbSoundEnabled;
    localStorage.setItem(STORAGE_KEY_SOUND, wbSoundEnabled ? 'on' : 'off');
    if (!wbSoundEnabled) {
        stopMotorHum();
        stopBuzzerHum();
    } else if (wbIsRunning) {
        simulateCircuit();
    }
    updateSoundBtnUI();
    if (wbSoundEnabled) soundClick();
};

function updateSoundBtnUI() {
    const btn = document.getElementById('wbSoundBtn');
    if (!btn) return;
    btn.innerHTML = wbSoundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off';
    btn.classList.toggle('muted', !wbSoundEnabled);
}

// =============================================
//  BOARD THEME (Auto / Dark PCB / Light Paper)
// =============================================
function isLightBoard() {
    if (wbBoardTheme === 'light') return true;
    if (wbBoardTheme === 'dark') return false;
    return document.documentElement.dataset.theme === 'light';
}

globalThis.wbToggleBoardTheme = () => {
    const order = ['auto', 'dark', 'light'];
    wbBoardTheme = order[(order.indexOf(wbBoardTheme) + 1) % order.length];
    localStorage.setItem(STORAGE_KEY_BOARD, wbBoardTheme);
    applyBoardThemeUI();
    wbRedraw();
    soundClick();
};

function applyBoardThemeUI() {
    const container = document.getElementById('wbCanvasContainer');
    const btn = document.getElementById('wbBoardThemeBtn');
    if (container) {
        container.classList.toggle('board-light', isLightBoard());
    }
    if (btn) {
        const labels = { auto: '🎨 Board: Auto', dark: '🌙 Board: Dark PCB', light: '☀️ Board: Paper' };
        btn.innerHTML = labels[wbBoardTheme] || labels.auto;
    }
}

// =============================================
//  PERSISTENCE + UNDO / REDO
// =============================================
function serializeElements(list) {
    return list.map(el => {
        const copy = { ...el };
        delete copy.customImage;
        delete copy._dragStartPos;
        if (el.points) copy.points = el.points.map(pt => ({ ...pt }));
        return copy;
    });
}

function saveCircuitToStorage() {
    try {
        localStorage.setItem(STORAGE_KEY_CIRCUIT, JSON.stringify(serializeElements(wbElements)));
    } catch (e) { console.warn('Failed to save circuit:', e); }
}

globalThis.wbSaveState = () => {
    wbHistory = wbHistory.slice(0, wbHistoryIndex + 1);
    wbHistory.push(serializeElements(wbElements));
    if (wbHistory.length > 40) wbHistory.shift();
    wbHistoryIndex = wbHistory.length - 1;
    saveCircuitToStorage();
    updateStatusBar();
};

globalThis.wbUndo = () => {
    if (wbHistoryIndex > 0) {
        wbHistoryIndex--;
        restoreFromHistoryState(wbHistory[wbHistoryIndex]);
        wbSelectedElement = null;
        globalThis.wbUpdatePropertiesPanel?.();
        saveCircuitToStorage();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
        updateStatusBar();
        soundClick();
    }
};

globalThis.wbRedo = () => {
    if (wbHistoryIndex < wbHistory.length - 1) {
        wbHistoryIndex++;
        restoreFromHistoryState(wbHistory[wbHistoryIndex]);
        wbSelectedElement = null;
        globalThis.wbUpdatePropertiesPanel?.();
        saveCircuitToStorage();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
        updateStatusBar();
        soundClick();
    }
};

function restoreFromHistoryState(state) {
    wbElements = state.map(el => {
        const copy = { ...el };
        if (el.points) copy.points = el.points.map(pt => ({ ...pt }));
        if (el.type === 'component' && el.compType === 'resistor') {
            globalThis.wbRegenerateResistorImage(copy);
        }
        return copy;
    });
}

// =============================================
//  TERMINALS & ROTATION
// =============================================
function getRotatedTerminal(el, rx, ry) {
    const rot = el.rotation || 0;
    if (rot === 90) return { x: el.x - ry, y: el.y + rx };
    if (rot === 180) return { x: el.x - rx, y: el.y - ry };
    if (rot === 270) return { x: el.x + ry, y: el.y - rx };
    return { x: el.x + rx, y: el.y + ry };
}

globalThis.wbRotateSelected = () => {
    if (wbSelectedElement?.type === 'component') {
        wbSelectedElement.rotation = ((wbSelectedElement.rotation || 0) + 90) % 360;
        wbSaveState();
        soundClick();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
    }
};

globalThis.wbDeleteSelected = () => {
    if (!wbSelectedElement) return;
    if (wbSelectedElement.compType === 'power_supply') {
        soundError();
        alertToast();
        return;
    }
    const idx = wbElements.indexOf(wbSelectedElement);
    if (idx > -1) {
        wbElements.splice(idx, 1);
        if (wbSelectedElement.type === 'component') {
            const compId = wbSelectedElement.id;
            wbElements = wbElements.filter(w => !(w.type === 'wire' && ((w.startTerm && w.startTerm.compId === compId) || (w.endTerm && w.endTerm.compId === compId))));
        }
        wbSelectedElement = null;
        globalThis.wbUpdatePropertiesPanel?.();
        wbSaveState();
        soundClick();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
    }
};

globalThis.wbDeselect = () => {
    wbSelectedElement = null;
    globalThis.wbUpdatePropertiesPanel?.();
    if (!wbIsRunning) wbRedraw();
};

globalThis.wbRepairSelected = () => {
    if (wbSelectedElement?.type === 'component') {
        wbSelectedElement.burned = false;
        wbSelectedElement._justBurned = false;
        wbSaveState();
        soundSuccess();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
        globalThis.wbUpdatePropertiesPanel?.();
    }
};

globalThis.wbToggleSelectedSwitch = () => {
    if (wbSelectedElement?.compType === 'switch') {
        wbSelectedElement.closed = !wbSelectedElement.closed;
        soundSwitchToggle();
        wbSaveState();
        if (wbIsRunning) simulateCircuit();
        else wbRedraw();
        globalThis.wbUpdatePropertiesPanel?.();
    }
};

globalThis.wbSetResistorPreset = (ohms) => {
    const input = document.getElementById('wbResistorValue');
    if (input) input.value = ohms;
    globalThis.wbUpdateComponent();
};

function getComponentTerminals(el) {
    if (el.compType === 'power_supply') {
        return [
            { name: '+', label: 'VCC (+)', ...getRotatedTerminal(el, -25, 50), el },
            { name: '-', label: 'GND (-)', ...getRotatedTerminal(el, 25, 50), el }
        ];
    } else if (el.compType === 'battery') {
        return [
            { name: '+', label: 'VCC (+)', ...getRotatedTerminal(el, -25, -50), el },
            { name: '-', label: 'GND (-)', ...getRotatedTerminal(el, 25, -50), el }
        ];
    } else if (el.compType === 'switch') {
        return [
            { name: '1', label: 'Pin 1', ...getRotatedTerminal(el, -45, 0), el },
            { name: '2', label: 'Pin 2', ...getRotatedTerminal(el, 45, 0), el }
        ];
    } else if (el.compType === 'led') {
        return [
            { name: '+', label: 'Anode (+)', ...getRotatedTerminal(el, -25, 25), el },
            { name: '-', label: 'Cathode (-)', ...getRotatedTerminal(el, 25, 25), el }
        ];
    } else if (el.compType === 'resistor') {
        return [
            { name: '1', label: 'Pin 1', ...getRotatedTerminal(el, -50, 0), el },
            { name: '2', label: 'Pin 2', ...getRotatedTerminal(el, 50, 0), el }
        ];
    } else if (el.compType === 'motor') {
        return [
            { name: '1', label: 'Terminal 1', ...getRotatedTerminal(el, -25, 50), el },
            { name: '2', label: 'Terminal 2', ...getRotatedTerminal(el, 25, 50), el }
        ];
    } else if (el.compType === 'ir_sensor') {
        return [
            { name: 'VCC', label: 'VCC (+)', ...getRotatedTerminal(el, -25, 50), el },
            { name: 'GND', label: 'GND (-)', ...getRotatedTerminal(el, 0, 50), el },
            { name: 'OUT', label: 'Signal (OUT)', ...getRotatedTerminal(el, 25, 50), el }
        ];
    } else if (el.compType === 'ldr') {
        return [
            { name: '1', label: 'Pin 1', ...getRotatedTerminal(el, -25, 50), el },
            { name: '2', label: 'Pin 2', ...getRotatedTerminal(el, 25, 50), el }
        ];
    } else if (el.compType === 'potentiometer') {
        return [
            { name: '1', label: 'Pin 1', ...getRotatedTerminal(el, -25, 50), el },
            { name: 'W', label: 'Wiper (OUT)', ...getRotatedTerminal(el, 0, 50), el },
            { name: '2', label: 'Pin 2', ...getRotatedTerminal(el, 25, 50), el }
        ];
    } else if (el.compType === 'buzzer') {
        return [
            { name: '+', label: 'Positive (+)', ...getRotatedTerminal(el, -25, 40), el },
            { name: '-', label: 'Negative (-)', ...getRotatedTerminal(el, 25, 40), el }
        ];
    } else if (el.compType === 'bulb') {
        return [
            { name: '1', label: 'Terminal 1', ...getRotatedTerminal(el, -15, 40), el },
            { name: '2', label: 'Terminal 2', ...getRotatedTerminal(el, 15, 40), el }
        ];
    }
    return [];
}

function getAllTerminals() {
    const list = [];
    for (const el of wbElements) {
        if (el.type === 'component') list.push(...getComponentTerminals(el));
    }
    return list;
}

function findNearestTerminal(pos, threshold = 25) {
    const terms = getAllTerminals();
    let best = null;
    let bestDist = Infinity;
    for (const t of terms) {
        const dist = Math.hypot(t.x - pos.x, t.y - pos.y);
        if (dist < threshold && dist < bestDist) {
            bestDist = dist;
            best = t;
        }
    }
    return best;
}

function getAbsoluteObjPos(el) {
    const dy = el.objDistance || -80;
    const rad = (el.rotation || 0) * Math.PI / 180;
    const rx = -dy * Math.sin(rad);
    const ry = dy * Math.cos(rad);
    return { x: el.x + rx, y: el.y + ry };
}

function alertToast() {
    const container = document.getElementById('wbCanvasContainer');
    if (container) {
        container.style.borderColor = 'var(--red)';
        setTimeout(() => {
            container.style.borderColor = wbIsRunning ? 'var(--green)' : 'var(--border)';
        }, 350);
    }
}

// Keyboard Shortcuts (scoped to active whiteboard page & non-input focus)
if (!globalThis._wbKeyHandlerAttached) {
    globalThis._wbKeyHandlerAttached = true;
    globalThis.addEventListener('keydown', (e) => {
        const wbPage = document.getElementById('page-whiteboard');
        if (!wbPage || !wbPage.classList.contains('active')) return;
        const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
        const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            globalThis.wbUndo();
        } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
            e.preventDefault();
            globalThis.wbRedo();
        } else if (!isTyping && e.key.toLowerCase() === 'r' && wbSelectedElement) {
            e.preventDefault();
            globalThis.wbRotateSelected();
        } else if (!isTyping && (e.key === 'Delete' || e.key === 'Backspace') && wbSelectedElement) {
            e.preventDefault();
            globalThis.wbDeleteSelected();
        } else if (!isTyping && e.code === 'Space') {
            e.preventDefault();
            globalThis.wbToggleRun();
        } else if (e.key === 'Escape') {
            if (wbCurrentWire) {
                wbCurrentWire = null;
                wbIsDrawing = false;
                wbRedraw();
            } else {
                wbCloseDropdowns();
                wbDeselect();
            }
        }
    });
}

function wbCloseDropdowns() {
    const compList = document.getElementById('wbComponentList');
    const compArrow = document.getElementById('wbCompArrow');
    if (compList) compList.style.display = 'none';
    if (compArrow) compArrow.innerText = '▼';

    const presetList = document.getElementById('wbPresetList');
    const presetArrow = document.getElementById('wbPresetArrow');
    if (presetList) presetList.style.display = 'none';
    if (presetArrow) presetArrow.innerText = '▼';
}

// =============================================
//  CANVAS INITIALIZATION & HANDLERS
// =============================================
globalThis.initWhiteboard = () => {
    wbCanvas = document.getElementById('whiteboardCanvas');
    if (!wbCanvas) return;
    wbCtx = wbCanvas.getContext('2d');

    for (const [key, svgStr] of Object.entries(svgs)) {
        if (!componentImages[key]) {
            const img = new Image();
            img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
            componentImages[key] = img;
        }
    }

    // Populate inline SVG previews in component palette
    document.querySelectorAll('.wb-comp-preview[data-svg]').forEach(el => {
        const key = el.dataset.svg;
        if (svgs[key]) el.innerHTML = svgs[key];
    });

    if (wbAnimationFrame) cancelAnimationFrame(wbAnimationFrame);
    wbIsRunning = false;
    wbShortCircuit = false;
    stopMotorHum();
    stopBuzzerHum();

    updateSoundBtnUI();
    applyBoardThemeUI();

    // Load saved circuit or default Power Supply
    let loaded = null;
    try {
        const raw = localStorage.getItem(STORAGE_KEY_CIRCUIT);
        if (raw) loaded = JSON.parse(raw);
    } catch (e) { console.warn('Failed to load saved circuit:', e); }

    if (Array.isArray(loaded) && loaded.length > 0) {
        restoreFromHistoryState(loaded);
    } else {
        wbElements = [{
            id: 'power_supply_1',
            type: 'component',
            compType: 'power_supply',
            x: 125, y: 150,
            voltage: 9,
            currentLimit: 2,
            rotation: 0
        }];
    }
    wbHistory = [serializeElements(wbElements)];
    wbHistoryIndex = 0;

    const resizeCanvas = () => {
        if (!wbCanvas?.parentElement) return;
        const rect = wbCanvas.parentElement.getBoundingClientRect();
        wbCanvas.width = rect.width;
        wbCanvas.height = rect.height;
        wbRedraw();
    };

    if (!globalThis.wbResizeAttached) {
        globalThis.addEventListener('resize', resizeCanvas);
        globalThis.wbResizeAttached = true;
    }
    setTimeout(resizeCanvas, 50);

    const getPos = (e, snap = true) => {
        let clientX = e.clientX;
        let clientY = e.clientY;
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        }
        const rect = wbCanvas.getBoundingClientRect();
        let x = clientX - rect.left;
        let y = clientY - rect.top;

        if (snap && (wbMode === 'component' || wbMode === 'wire' || wbMode === 'move')) {
            x = Math.round(x / 25) * 25;
            y = Math.round(y / 25) * 25;
        }
        return { x, y };
    };

    const handleDown = (e) => {
        wbCloseDropdowns();
        const pos = getPos(e);

        if (wbIsRunning) {
            for (const el of wbElements) {
                if (el.type === 'component' && el.compType === 'ir_sensor') {
                    const objPos = getAbsoluteObjPos(el);
                    if (Math.hypot(objPos.x - pos.x, objPos.y - pos.y) < 20) {
                        wbDraggingElement = { type: 'ir_obj', sensor: el };
                        wbLastPos = pos;
                        wbIsDrawing = true;
                        return;
                    }
                }
            }
            // Click a switch during simulation to toggle it!
            const hit = getElementAt(pos);
            if (hit?.type === 'component' && hit.compType === 'switch') {
                hit.closed = !hit.closed;
                wbSelectedElement = hit;
                soundSwitchToggle();
                simulateCircuit();
                globalThis.wbUpdatePropertiesPanel?.();
                saveCircuitToStorage();
                updateStatusBar();
                return;
            }
        }

        if (wbMode === 'move') {
            let hitSomething = false;
            const el = getElementAt(pos);

            if (el?.type === 'component') {
                wbSelectedElement = el;
                wbDraggingElement = el;
                wbDraggingElement._dragStartPos = { x: el.x, y: el.y };
                wbLastPos = pos;
                wbIsDrawing = true;
                hitSomething = true;
            }

            if (!hitSomething) {
                for (let i = wbElements.length - 1; i >= 0; i--) {
                    const w = wbElements[i];
                    if (w.type === 'wire') {
                        for (let j = 1; j < w.points.length - 1; j++) {
                            if (Math.hypot(w.points[j].x - pos.x, w.points[j].y - pos.y) < 20) {
                                wbSelectedElement = w;
                                wbDraggingElement = { type: 'wire_point', wire: w, index: j };
                                wbLastPos = pos;
                                wbIsDrawing = true;
                                hitSomething = true;
                                break;
                            }
                        }
                    }
                    if (hitSomething) break;
                }
            }

            if (!hitSomething) wbSelectedElement = null;
            globalThis.wbUpdatePropertiesPanel?.();
            if (!wbIsRunning) wbRedraw();

        } else {
            wbSelectedElement = null;
            globalThis.wbUpdatePropertiesPanel?.();

            if (wbMode === 'pen') {
                wbIsDrawing = true;
                const rawPos = getPos(e, false);
                wbCurrentPath = { type: 'freehand', color: isLightBoard() ? '#1e293b' : '#f1f5f9', points: [rawPos] };
            } else if (wbMode === 'wire') {
                const term = findNearestTerminal(pos, 26);
                if (!wbCurrentWire) {
                    if (term) {
                        wbCurrentWire = {
                            id: crypto.randomUUID(),
                            type: 'wire', color: wbCurrentColor,
                            points: [{ x: term.x, y: term.y }, { x: term.x, y: term.y }],
                            flowing: false, flowDir: 1,
                            startTerm: { compId: term.el.id, name: term.name }
                        };
                        soundClick();
                        updateStatusBar();
                    } else {
                        soundError();
                        alertToast();
                    }
                } else if (term) {
                    if (term.el.id === wbCurrentWire.startTerm.compId && term.name === wbCurrentWire.startTerm.name) {
                        // Clicking same pin cancels
                        wbCurrentWire = null;
                        soundClick();
                    } else {
                        wbCurrentWire.points[wbCurrentWire.points.length - 1] = { x: term.x, y: term.y };
                        wbCurrentWire.endTerm = { compId: term.el.id, name: term.name };
                        wbElements.push(wbCurrentWire);
                        wbCurrentWire = null;
                        wbSetMode('move');
                        soundSuccess();
                        wbSaveState();
                        if (wbIsRunning) simulateCircuit();
                    }
                } else {
                    wbCurrentWire.points[wbCurrentWire.points.length - 1] = { x: pos.x, y: pos.y };
                    wbCurrentWire.points.push({ x: pos.x, y: pos.y });
                    soundClick();
                }
            } else if (wbMode === 'component') {
                const el = {
                    id: crypto.randomUUID(),
                    type: 'component', compType: wbCurrentComp,
                    x: pos.x, y: pos.y, active: false, rotation: 0, burned: false
                };
                if (wbCurrentComp === 'resistor') {
                    el.resistance = 220;
                    globalThis.wbRegenerateResistorImage?.(el);
                } else if (wbCurrentComp === 'led') {
                    el.ledColor = 'red';
                } else if (wbCurrentComp === 'battery') {
                    el.voltage = 9;
                    el.currentLimit = 1.5;
                } else if (wbCurrentComp === 'switch') {
                    el.closed = false;
                } else if (wbCurrentComp === 'ir_sensor') {
                    el.triggerDistance = 100;
                    el.objDistance = -80;
                } else if (wbCurrentComp === 'ldr') {
                    el.lightLevel = 50;
                } else if (wbCurrentComp === 'potentiometer') {
                    el.knobValue = 50;
                } else if (wbCurrentComp === 'bulb') {
                    el.ratedVoltage = 6;
                    el.measuredVoltage = 0;
                }
                wbElements.push(el);
                wbSelectedElement = el;
                wbSaveState();
                soundClick();
                wbSetMode('move');
                globalThis.wbUpdatePropertiesPanel?.();
                if (!wbIsRunning) wbRedraw();
            } else if (wbMode === 'erase') {
                eraseElementAt(pos);
            }
        }
    };

    const handleMove = (e) => {
        if (e.cancelable) e.preventDefault();
        const pos = getPos(e);
        wbHoverPos = pos;
        wbHoverTerminal = findNearestTerminal(pos, 26);

        if (wbDraggingElement?.type === 'ir_obj') {
            const sensor = wbDraggingElement.sensor;
            const dist = Math.hypot(pos.x - sensor.x, pos.y - sensor.y);
            sensor.objDistance = -Math.max(20, Math.min(220, dist));
            simulateCircuit();
            return;
        }

        if (wbMode === 'move' && wbDraggingElement) {
            if (wbDraggingElement.type === 'wire_point') {
                wbDraggingElement.wire.points[wbDraggingElement.index] = pos;
                if (!wbIsRunning) wbRedraw();
            } else {
                const dx = pos.x - wbLastPos.x;
                const dy = pos.y - wbLastPos.y;
                if (dx !== 0 || dy !== 0) {
                    offsetElement(wbDraggingElement, dx, dy);
                    wbLastPos = pos;
                    if (!wbIsRunning) wbRedraw();
                }
            }
        } else if (wbMode === 'pen' && wbCurrentPath && wbIsDrawing) {
            const rawPos = getPos(e, false);
            wbCurrentPath.points.push(rawPos);
            if (!wbIsRunning) wbRedraw();
        } else if (wbMode === 'wire' && wbCurrentWire) {
            if (wbHoverTerminal) {
                wbCurrentWire.points[wbCurrentWire.points.length - 1] = { x: wbHoverTerminal.x, y: wbHoverTerminal.y };
            } else {
                wbCurrentWire.points[wbCurrentWire.points.length - 1] = { x: pos.x, y: pos.y };
            }
            if (!wbIsRunning) wbRedraw();
        } else if (!wbIsRunning) {
            wbRedraw();
        }
    };

    const handleUp = () => {
        wbIsDrawing = false;

        if (wbDraggingElement?.type === 'ir_obj') {
            wbDraggingElement = null;
            return;
        }

        if (wbMode === 'move' && wbDraggingElement) {
            if (wbDraggingElement.type === 'wire_point') {
                wbSaveState();
            } else {
                const start = wbDraggingElement._dragStartPos;
                if (start && (wbDraggingElement.x !== start.x || wbDraggingElement.y !== start.y)) {
                    wbSaveState();
                }
                delete wbDraggingElement._dragStartPos;
            }
            wbDraggingElement = null;
        } else if (wbMode === 'pen' && wbCurrentPath) {
            wbElements.push(wbCurrentPath);
            wbSaveState();
            wbCurrentPath = null;
        }
        if (!wbIsRunning) wbRedraw();
    };

    wbCanvas.addEventListener('mousedown', handleDown);
    wbCanvas.addEventListener('mousemove', handleMove);
    wbCanvas.addEventListener('mouseup', handleUp);
    wbCanvas.addEventListener('mouseout', () => { wbHoverTerminal = null; handleUp(); });
    wbCanvas.addEventListener('touchstart', handleDown, { passive: false });
    wbCanvas.addEventListener('touchmove', handleMove, { passive: false });
    wbCanvas.addEventListener('touchend', handleUp);
    wbCanvas.addEventListener('touchcancel', handleUp);

    wbSetMode('move');
    updateStatusBar();
    wbRedraw();
};

globalThis.wbSetMode = (mode, val, btn) => {
    if (wbCurrentWire) wbCurrentWire = null;
    wbMode = mode;
    if (mode === 'wire' && val) wbCurrentColor = val;
    if (mode === 'component') wbCurrentComp = val;
    if (mode !== 'move') {
        wbSelectedElement = null;
        globalThis.wbUpdatePropertiesPanel?.();
    }

    // Update active button styling in toolbar
    document.querySelectorAll('.wb-tool-btn').forEach(b => b.classList.remove('active'));
    if (btn) {
        btn.classList.add('active');
    } else if (mode === 'move') {
        document.getElementById('wbToolMove')?.classList.add('active');
    } else if (mode === 'pen') {
        document.getElementById('wbToolPen')?.classList.add('active');
    } else if (mode === 'erase') {
        document.getElementById('wbToolErase')?.classList.add('active');
    }

    updateStatusBar();
    if (!wbIsRunning) wbRedraw();
};

globalThis.wbClear = () => {
    wbElements = wbElements.filter(el => el.compType === 'power_supply');
    wbSelectedElement = null;
    wbShortCircuit = false;
    stopMotorHum();
    stopBuzzerHum();
    wbSaveState();
    globalThis.wbUpdatePropertiesPanel?.();
    if (!wbIsRunning) wbRedraw();
    soundClick();
};

// =============================================
//  SAMPLE CIRCUIT PRESETS
// =============================================
globalThis.wbTogglePresetList = () => {
    const list = document.getElementById('wbPresetList');
    const arrow = document.getElementById('wbPresetArrow');
    if (!list) return;
    const isOpen = list.style.display !== 'none';
    wbCloseDropdowns();
    if (!isOpen) {
        list.style.display = 'flex';
        if (arrow) arrow.innerText = '▲';
    }
};

globalThis.wbLoadPreset = (presetId) => {
    wbCloseDropdowns();
    const presets = {
        led_basic: [
            { id: 'psu_1', type: 'component', compType: 'power_supply', x: 125, y: 150, voltage: 9, currentLimit: 2, rotation: 0 },
            { id: 'res_1', type: 'component', compType: 'resistor', x: 300, y: 150, resistance: 330, rotation: 0 },
            { id: 'led_1', type: 'component', compType: 'led', x: 450, y: 200, ledColor: 'red', rotation: 0 },
            { id: 'w1', type: 'wire', color: '#FF4757', startTerm: { compId: 'psu_1', name: '+' }, endTerm: { compId: 'res_1', name: '1' }, points: [{ x: 100, y: 200 }, { x: 100, y: 250 }, { x: 250, y: 250 }, { x: 250, y: 150 }] },
            { id: 'w2', type: 'wire', color: '#FF4757', startTerm: { compId: 'res_1', name: '2' }, endTerm: { compId: 'led_1', name: '+' }, points: [{ x: 350, y: 150 }, { x: 425, y: 150 }, { x: 425, y: 225 }] },
            { id: 'w3', type: 'wire', color: '#334155', startTerm: { compId: 'led_1', name: '-' }, endTerm: { compId: 'psu_1', name: '-' }, points: [{ x: 475, y: 225 }, { x: 475, y: 300 }, { x: 150, y: 300 }, { x: 150, y: 200 }] }
        ],
        switch_bulb: [
            { id: 'bat_1', type: 'component', compType: 'battery', x: 150, y: 225, voltage: 9, currentLimit: 1.5, rotation: 0 },
            { id: 'sw_1', type: 'component', compType: 'switch', x: 300, y: 125, closed: true, rotation: 0 },
            { id: 'bulb_1', type: 'component', compType: 'bulb', x: 450, y: 200, ratedVoltage: 9, rotation: 0 },
            { id: 'w1', type: 'wire', color: '#FF4757', startTerm: { compId: 'bat_1', name: '+' }, endTerm: { compId: 'sw_1', name: '1' }, points: [{ x: 125, y: 175 }, { x: 125, y: 125 }, { x: 255, y: 125 }] },
            { id: 'w2', type: 'wire', color: '#00E676', startTerm: { compId: 'sw_1', name: '2' }, endTerm: { compId: 'bulb_1', name: '1' }, points: [{ x: 345, y: 125 }, { x: 435, y: 125 }, { x: 435, y: 240 }] },
            { id: 'w3', type: 'wire', color: '#334155', startTerm: { compId: 'bulb_1', name: '2' }, endTerm: { compId: 'bat_1', name: '-' }, points: [{ x: 465, y: 240 }, { x: 465, y: 275 }, { x: 175, y: 275 }, { x: 175, y: 175 }] }
        ],
        ldr_lamp: [
            { id: 'psu_1', type: 'component', compType: 'power_supply', x: 125, y: 150, voltage: 9, currentLimit: 2, rotation: 0 },
            { id: 'ldr_1', type: 'component', compType: 'ldr', x: 300, y: 150, lightLevel: 90, rotation: 0 },
            { id: 'led_1', type: 'component', compType: 'led', x: 450, y: 200, ledColor: 'yellow', rotation: 0 },
            { id: 'w1', type: 'wire', color: '#FF4757', startTerm: { compId: 'psu_1', name: '+' }, endTerm: { compId: 'ldr_1', name: '1' }, points: [{ x: 100, y: 200 }, { x: 100, y: 250 }, { x: 275, y: 250 }, { x: 275, y: 200 }] },
            { id: 'w2', type: 'wire', color: '#00E676', startTerm: { compId: 'ldr_1', name: '2' }, endTerm: { compId: 'led_1', name: '+' }, points: [{ x: 325, y: 200 }, { x: 325, y: 250 }, { x: 425, y: 250 }, { x: 425, y: 225 }] },
            { id: 'w3', type: 'wire', color: '#334155', startTerm: { compId: 'led_1', name: '-' }, endTerm: { compId: 'psu_1', name: '-' }, points: [{ x: 475, y: 225 }, { x: 475, y: 300 }, { x: 150, y: 300 }, { x: 150, y: 200 }] }
        ],
        ir_alarm: [
            { id: 'psu_1', type: 'component', compType: 'power_supply', x: 125, y: 150, voltage: 5, currentLimit: 2, rotation: 0 },
            { id: 'ir_1', type: 'component', compType: 'ir_sensor', x: 300, y: 200, triggerDistance: 110, objDistance: -75, rotation: 0 },
            { id: 'buz_1', type: 'component', compType: 'buzzer', x: 475, y: 200, rotation: 0 },
            { id: 'w1', type: 'wire', color: '#FF4757', startTerm: { compId: 'psu_1', name: '+' }, endTerm: { compId: 'ir_1', name: 'VCC' }, points: [{ x: 100, y: 200 }, { x: 100, y: 275 }, { x: 275, y: 275 }, { x: 275, y: 250 }] },
            { id: 'w2', type: 'wire', color: '#334155', startTerm: { compId: 'ir_1', name: 'GND' }, endTerm: { compId: 'psu_1', name: '-' }, points: [{ x: 300, y: 250 }, { x: 300, y: 300 }, { x: 150, y: 300 }, { x: 150, y: 200 }] },
            { id: 'w3', type: 'wire', color: '#00E676', startTerm: { compId: 'ir_1', name: 'OUT' }, endTerm: { compId: 'buz_1', name: '+' }, points: [{ x: 325, y: 250 }, { x: 325, y: 275 }, { x: 450, y: 275 }, { x: 450, y: 240 }] },
            { id: 'w4', type: 'wire', color: '#334155', startTerm: { compId: 'buz_1', name: '-' }, endTerm: { compId: 'psu_1', name: '-' }, points: [{ x: 500, y: 240 }, { x: 500, y: 300 }, { x: 150, y: 300 }, { x: 150, y: 200 }] }
        ],
        pot_motor: [
            { id: 'psu_1', type: 'component', compType: 'power_supply', x: 125, y: 150, voltage: 9, currentLimit: 2, rotation: 0 },
            { id: 'pot_1', type: 'component', compType: 'potentiometer', x: 300, y: 175, knobValue: 80, rotation: 0 },
            { id: 'mot_1', type: 'component', compType: 'motor', x: 475, y: 175, rotation: 0 },
            { id: 'w1', type: 'wire', color: '#FF4757', startTerm: { compId: 'psu_1', name: '+' }, endTerm: { compId: 'pot_1', name: '1' }, points: [{ x: 100, y: 200 }, { x: 100, y: 275 }, { x: 275, y: 275 }, { x: 275, y: 225 }] },
            { id: 'w2', type: 'wire', color: '#00E676', startTerm: { compId: 'pot_1', name: 'W' }, endTerm: { compId: 'mot_1', name: '1' }, points: [{ x: 300, y: 225 }, { x: 300, y: 275 }, { x: 450, y: 275 }, { x: 450, y: 225 }] },
            { id: 'w3', type: 'wire', color: '#334155', startTerm: { compId: 'mot_1', name: '2' }, endTerm: { compId: 'psu_1', name: '-' }, points: [{ x: 500, y: 225 }, { x: 500, y: 300 }, { x: 150, y: 300 }, { x: 150, y: 200 }] }
        ]
    };

    const chosen = presets[presetId];
    if (!chosen) return;
    restoreFromHistoryState(chosen);
    wbSelectedElement = null;
    wbShortCircuit = false;
    wbSaveState();
    soundSuccess();
    globalThis.wbUpdatePropertiesPanel?.();
    if (wbIsRunning) simulateCircuit();
    else wbRedraw();
};

// =============================================
//  PHYSICS ENGINE (Loop Solver)
// =============================================
function pathExists(start, end, nodes) {
    const visited = new Set();
    function dfs(curr) {
        if (curr === end) return true;
        visited.add(curr);
        if (nodes[curr]) {
            for (const edge of nodes[curr]) {
                if (!visited.has(edge.n2) && dfs(edge.n2)) return true;
            }
        }
        return false;
    }
    return dfs(start);
}

function simulateCircuit() {
    wbShortCircuit = false;

    for (const el of wbElements) {
        if (el.type === 'wire') {
            el.flowing = false;
            el.current = 0;
        }
        if (el.type === 'component') {
            el.active = false;
            el.current = 0;
            el.voltageDrop = 0;
            el.measuredVoltage = 0;
        }
    }

    const nodes = {};

    function addEdge(n1, n2, type, ref, directed = false, edgeResistance = null) {
        if (!nodes[n1]) nodes[n1] = [];
        if (!nodes[n2]) nodes[n2] = [];
        const edge = { n1, n2, type, ref, directed, edgeResistance };
        nodes[n1].push(edge);
        if (!directed) {
            nodes[n2].push({ n1: n2, n2: n1, type, ref, directed: false, edgeResistance, originalEdge: edge });
        }
    }

    const batteries = [];
    const mainBatteries = [];

    for (const el of wbElements) {
        if (el.type === 'wire' && el.startTerm && el.endTerm) {
            const startComp = wbElements.find(c => c.id === el.startTerm.compId);
            const endComp = wbElements.find(c => c.id === el.endTerm.compId);
            if (startComp && endComp) {
                const t1 = getComponentTerminals(startComp).find(t => t.name === el.startTerm.name);
                const t2 = getComponentTerminals(endComp).find(t => t.name === el.endTerm.name);
                if (t1 && t2) addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'wire', el, false);
            }
        } else if (el.type === 'component') {
            if (el.compType === 'power_supply') {
                const posT = getRotatedTerminal(el, -25, 50);
                const negT = getRotatedTerminal(el, 25, 50);
                const batObj = { pos: `${posT.x},${posT.y}`, neg: `${negT.x},${negT.y}`, ref: el };
                batteries.push(batObj);
                mainBatteries.push(batObj);
            } else if (el.compType === 'battery') {
                const posT = getRotatedTerminal(el, -25, -50);
                const negT = getRotatedTerminal(el, 25, -50);
                const batObj = { pos: `${posT.x},${posT.y}`, neg: `${negT.x},${negT.y}`, ref: el };
                batteries.push(batObj);
                mainBatteries.push(batObj);
            } else if (el.compType === 'switch') {
                if (el.closed) {
                    const t1 = getRotatedTerminal(el, -45, 0);
                    const t2 = getRotatedTerminal(el, 45, 0);
                    addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'resistor', el, false, 0.5);
                }
            } else if (el.compType === 'led' && !el.burned) {
                const posT = getRotatedTerminal(el, -25, 25);
                const negT = getRotatedTerminal(el, 25, 25);
                addEdge(`${posT.x},${posT.y}`, `${negT.x},${negT.y}`, 'led', el, true);
            } else if (el.compType === 'resistor') {
                const t1 = getRotatedTerminal(el, -50, 0);
                const t2 = getRotatedTerminal(el, 50, 0);
                addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'resistor', el, false, el.resistance || 220);
            } else if (el.compType === 'motor') {
                const t1 = getRotatedTerminal(el, -25, 50);
                const t2 = getRotatedTerminal(el, 25, 50);
                addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'motor', el, false);
            } else if (el.compType === 'ldr') {
                const t1 = getRotatedTerminal(el, -25, 50);
                const t2 = getRotatedTerminal(el, 25, 50);
                const l = el.lightLevel ?? 50;
                const r = Math.max(50, 10000 - (l * 99));
                addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'resistor', el, false, r);
            } else if (el.compType === 'potentiometer') {
                const p1 = getRotatedTerminal(el, -25, 50);
                const pW = getRotatedTerminal(el, 0, 50);
                const p2 = getRotatedTerminal(el, 25, 50);
                const k = el.knobValue ?? 50;
                const r = k / 100;
                // Potentiometer: at 100% knob -> low resistance from Pin 1 to Wiper (full speed)
                addEdge(`${p1.x},${p1.y}`, `${pW.x},${pW.y}`, 'resistor', el, false, Math.max(5, 1000 * (1 - r)));
                addEdge(`${pW.x},${pW.y}`, `${p2.x},${p2.y}`, 'resistor', el, false, Math.max(5, 1000 * r));
            } else if (el.compType === 'ir_sensor') {
                const vccT = getRotatedTerminal(el, -25, 50);
                const gndT = getRotatedTerminal(el, 0, 50);
                addEdge(`${vccT.x},${vccT.y}`, `${gndT.x},${gndT.y}`, 'ir_pow', el, false);
            } else if (el.compType === 'buzzer') {
                const t1 = getRotatedTerminal(el, -25, 40);
                const t2 = getRotatedTerminal(el, 25, 40);
                addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'buzzer', el, false);
            } else if (el.compType === 'bulb' && !el.burned) {
                const t1 = getRotatedTerminal(el, -15, 40);
                const t2 = getRotatedTerminal(el, 15, 40);
                addEdge(`${t1.x},${t1.y}`, `${t2.x},${t2.y}`, 'bulb', el, false);
            }
        }
    }

    // Phase 1: Determine which IR Sensors are powered
    for (const el of wbElements) {
        if (el.type === 'component' && el.compType === 'ir_sensor') {
            el.powered = false;
            el.detected = false;
            const vccT = getRotatedTerminal(el, -25, 50);
            const gndT = getRotatedTerminal(el, 0, 50);

            for (const bat of mainBatteries) {
                if (pathExists(bat.pos, `${vccT.x},${vccT.y}`, nodes) && pathExists(`${gndT.x},${gndT.y}`, bat.neg, nodes)) {
                    el.powered = true;
                    el.active = true;
                    if (Math.abs(el.objDistance || -80) <= (el.triggerDistance || 100)) el.detected = true;
                    break;
                }
            }
        }
    }

    // Phase 2: Treat powered & triggered OUT pins as secondary positive rails
    for (const el of wbElements) {
        if (el.type === 'component' && el.compType === 'ir_sensor' && el.powered && el.detected) {
            const outT = getRotatedTerminal(el, 25, 50);
            for (const bat of mainBatteries) {
                batteries.push({ pos: `${outT.x},${outT.y}`, neg: bat.neg, ref: bat.ref });
            }
        }
    }

    let loopHasActiveMotor = false;
    let loopHasActiveBuzzer = false;

    // Phase 3: Solve loops
    for (const bat of batteries) {
        const visited = new Set();
        const path = [];

        function dfs(currNode) {
            if (currNode === bat.neg) {
                let totalR = 5;
                let loopLED = null;
                let loopBulb = null;
                const pathComponents = [];

                for (const edge of path) {
                    pathComponents.push(edge);
                    if (edge.type === 'resistor') totalR += edge.edgeResistance ?? (edge.ref.resistance || 220);
                    else if (edge.type === 'motor') totalR += 15;
                    else if (edge.type === 'buzzer') totalR += 50;
                    else if (edge.type === 'bulb') { totalR += 15; loopBulb = edge.ref; }
                    else if (edge.type === 'led') { totalR += 2; loopLED = edge.ref; }
                }

                const vSupply = bat.ref.voltage ?? 9;
                const iLimit = bat.ref.currentLimit ?? 2;
                const ledDrop = loopLED ? (LED_PALETTE[loopLED.ledColor || 'red']?.vf || 2.0) : 0;
                const vNet = Math.max(0, vSupply - ledDrop);

                if (vSupply > 0 && totalR <= 6 && !loopLED && !loopBulb) {
                    wbShortCircuit = true;
                    soundError();
                }

                let theoreticalCurrent = 0;
                if (vNet > 0 && totalR > 0) theoreticalCurrent = vNet / totalR;

                let current = theoreticalCurrent;
                if (theoreticalCurrent > iLimit) {
                    current = iLimit;
                    bat.ref.ccMode = true;
                    bat.ref.actualVoltage = (current * totalR) + ledDrop;
                } else {
                    bat.ref.ccMode = false;
                    bat.ref.actualVoltage = vSupply;
                }

                if (loopLED) {
                    if (theoreticalCurrent > 0.04) {
                        loopLED.burned = true;
                        loopLED.active = false;
                        if (loopLED._justBurned !== true) {
                            soundBurn();
                            loopLED._justBurned = true;
                        }
                        current = 0;
                    } else {
                        loopLED.burned = false;
                        loopLED.active = (current > 0.001);
                        loopLED._justBurned = false;
                    }
                }

                if (loopBulb) {
                    const bulbV = current * 15;
                    loopBulb.measuredVoltage = bulbV;
                    const rating = loopBulb.ratedVoltage || 6;
                    if (bulbV > (rating * 1.5)) {
                        loopBulb.burned = true;
                        loopBulb.active = false;
                        if (loopBulb._justBurned !== true) {
                            soundBurn();
                            loopBulb._justBurned = true;
                        }
                        current = 0;
                    } else {
                        loopBulb.burned = false;
                        loopBulb.active = (current > 0.001);
                        loopBulb._justBurned = false;
                    }
                }

                bat.ref.active = (current > 0);
                bat.ref.current = Math.max(bat.ref.current || 0, current);

                for (const edge of pathComponents) {
                    if (current > 0) {
                        edge.ref.active = true;
                        edge.ref.current = current;
                    }
                    if (edge.type === 'wire') {
                        const realEdge = edge.originalEdge || edge;
                        if (current > 0) {
                            realEdge.ref.flowing = true;
                            realEdge.ref.flowDir = (realEdge.n1 === edge.n1) ? 1 : -1;
                        }
                    } else if (edge.type === 'motor' && current > 0) {
                        edge.ref.voltageDrop = current * 15;
                        loopHasActiveMotor = true;
                    } else if (edge.type === 'buzzer' && current > 0) {
                        loopHasActiveBuzzer = true;
                    }
                }
                return true;
            }

            visited.add(currNode);
            let found = false;
            if (nodes[currNode]) {
                for (const edge of nodes[currNode]) {
                    if (!visited.has(edge.n2)) {
                        path.push(edge);
                        if (dfs(edge.n2)) found = true;
                        path.pop();
                    }
                }
            }
            visited.delete(currNode);
            return found;
        }
        dfs(bat.pos);
    }

    if (loopHasActiveMotor && wbIsRunning) startMotorHum();
    else stopMotorHum();

    if (loopHasActiveBuzzer && wbIsRunning) startBuzzerHum();
    else stopBuzzerHum();

    updateStatusBar();
    globalThis.wbUpdatePropertiesPanel?.();
}

globalThis.wbToggleRun = () => {
    wbIsRunning = !wbIsRunning;
    const btn = document.getElementById('wbRunBtn');
    const container = document.getElementById('wbCanvasContainer');
    if (wbIsRunning) {
        if (btn) {
            btn.innerHTML = '🛑 Stop Simulation';
            btn.classList.add('active');
        }
        if (container) container.classList.add('running');
        soundSuccess();
        simulateCircuit();
        wbAnimationLoop();
    } else {
        if (btn) {
            btn.innerHTML = '▶️ Run Circuit';
            btn.classList.remove('active');
        }
        if (container) container.classList.remove('running');
        wbShortCircuit = false;
        soundStop();
        stopMotorHum();
        stopBuzzerHum();
        if (wbAnimationFrame) cancelAnimationFrame(wbAnimationFrame);
        for (const el of wbElements) {
            if (el.type === 'wire') el.flowing = false;
            if (el.type === 'component') {
                el.active = false;
                el.current = 0;
            }
        }
        updateStatusBar();
        wbRedraw();
    }
    globalThis.wbUpdatePropertiesPanel?.();
};

function updateStatusBar() {
    const hintEl = document.getElementById('wbStatusHint');
    const telEl = document.getElementById('wbStatusTelemetry');
    if (hintEl) {
        if (wbCurrentWire) {
            hintEl.textContent = '🔌 Wire in progress: Click canvas to bend wire, or click a glowing pin to finish · Esc cancels';
        } else if (wbMode === 'wire') {
            hintEl.textContent = '🔌 Wire Mode: Click any component pin to start wiring';
        } else if (wbMode === 'component') {
            hintEl.textContent = `📦 Place Mode: Click anywhere on the grid to place ${wbCurrentComp.replace('_', ' ')} · Esc cancels`;
        } else if (wbMode === 'pen') {
            hintEl.textContent = '✏️ Pen Mode: Draw annotations directly on the board';
        } else if (wbMode === 'erase') {
            hintEl.textContent = '🧹 Eraser Mode: Click any wire, drawing, or added component to remove it';
        } else if (wbIsRunning) {
            hintEl.textContent = '⚡ Simulating: Click switches to toggle · Drag OBJ near IR sensors · Inspect parts for live mA';
        } else {
            hintEl.textContent = '🖱️ Pointer: Click part to inspect/rotate (R) · Drag to move · Delete removes · Space runs';
        }
    }

    if (telEl) {
        const hasBurned = wbElements.some(e => e.burned);
        if (wbIsRunning) {
            if (wbShortCircuit) {
                telEl.className = 'wb-status-badge warn';
                telEl.textContent = '⚠️ SHORT CIRCUIT!';
            } else if (hasBurned) {
                telEl.className = 'wb-status-badge warn';
                telEl.textContent = '💥 Part Burned! (Use Resistor)';
            } else {
                const maxMa = Math.max(0, ...wbElements.filter(e => e.active).map(e => (e.current || 0) * 1000));
                telEl.className = 'wb-status-badge running';
                telEl.textContent = maxMa > 0 ? `✅ Active · ${maxMa.toFixed(1)} mA` : '⚡ Simulating (Open Loop)';
            }
        } else {
            const compCount = wbElements.filter(e => e.type === 'component').length;
            const wireCount = wbElements.filter(e => e.type === 'wire').length;
            telEl.className = 'wb-status-badge ready';
            telEl.textContent = `📦 ${compCount} Parts · 🔌 ${wireCount} Wires`;
        }
    }
}

function wbAnimationLoop() {
    if (!wbIsRunning) return;
    wbRedraw();
    const time = Date.now() / 1000;
    const speed = 0.85;

    for (const el of wbElements) {
        if (el.type === 'wire' && el.flowing && el.points.length > 1) {
            let totalLen = 0;
            const segments = [];
            for (let j = 0; j < el.points.length - 1; j++) {
                const l = Math.hypot(el.points[j + 1].x - el.points[j].x, el.points[j + 1].y - el.points[j].y);
                segments.push(l);
                totalLen += l;
            }
            if (totalLen === 0) continue;

            const numDots = Math.max(1, Math.floor(totalLen / 30));
            for (let i = 0; i < numDots; i++) {
                let t = ((time * speed) + (i / numDots)) % 1;
                if (el.flowDir === -1) t = 1 - t;

                let targetDist = t * totalLen;
                let currentDist = 0;
                for (let j = 0; j < el.points.length - 1; j++) {
                    if (currentDist + segments[j] >= targetDist || j === el.points.length - 2) {
                        const segT = segments[j] > 0 ? (targetDist - currentDist) / segments[j] : 0;
                        const p1 = el.points[j];
                        const p2 = el.points[j + 1];
                        wbCtx.beginPath();
                        wbCtx.arc(p1.x + (p2.x - p1.x) * segT, p1.y + (p2.y - p1.y) * segT, 4.5, 0, Math.PI * 2);
                        wbCtx.fillStyle = '#00FF88';
                        wbCtx.shadowColor = '#00FF88';
                        wbCtx.shadowBlur = 6;
                        wbCtx.fill();
                        wbCtx.shadowBlur = 0;
                        break;
                    }
                    currentDist += segments[j];
                }
            }
        }
    }
    wbAnimationFrame = requestAnimationFrame(wbAnimationLoop);
}

function drawPCBGrid() {
    if (!wbCtx || !wbCanvas) return;
    const gridSize = 25;
    wbCtx.fillStyle = isLightBoard() ? 'rgba(100, 116, 139, 0.35)' : 'rgba(56, 189, 248, 0.18)';
    for (let x = gridSize; x < wbCanvas.width; x += gridSize) {
        for (let y = gridSize; y < wbCanvas.height; y += gridSize) {
            wbCtx.beginPath();
            wbCtx.arc(x, y, 2, 0, Math.PI * 2);
            wbCtx.fill();
        }
    }
}

function wbRedraw() {
    if (!wbCtx || !wbCanvas) return;
    wbCtx.clearRect(0, 0, wbCanvas.width, wbCanvas.height);
    drawPCBGrid();

    // Snap wire endpoints to attached terminals
    for (const el of wbElements) {
        if (el.type === 'wire') {
            if (el.startTerm) {
                const c = wbElements.find(x => x.id === el.startTerm.compId);
                if (c) {
                    const t = getComponentTerminals(c).find(x => x.name === el.startTerm.name);
                    if (t) el.points[0] = { x: t.x, y: t.y };
                }
            }
            if (el.endTerm) {
                const c = wbElements.find(x => x.id === el.endTerm.compId);
                if (c) {
                    const t = getComponentTerminals(c).find(x => x.name === el.endTerm.name);
                    if (t) el.points[el.points.length - 1] = { x: t.x, y: t.y };
                }
            }
        }
    }

    wbCtx.lineCap = 'round';
    wbCtx.lineJoin = 'round';

    for (const el of wbElements) drawElement(el);
    if (wbCurrentPath) drawElement(wbCurrentPath);
    if (wbCurrentWire) drawElement(wbCurrentWire);

    // Component placement ghost
    if (wbMode === 'component' && wbCurrentComp && wbHoverPos && !wbIsDrawing) {
        wbCtx.globalAlpha = 0.55;
        drawComponent({ compType: wbCurrentComp, rotation: 0, resistance: 220, ledColor: 'red' }, wbHoverPos.x, wbHoverPos.y);
        wbCtx.globalAlpha = 1;
    }

    // Hover pin ring & tooltip label
    if (wbHoverTerminal && (wbMode === 'wire' || wbMode === 'move')) {
        const term = wbHoverTerminal;
        wbCtx.save();
        wbCtx.beginPath();
        wbCtx.arc(term.x, term.y, 9, 0, Math.PI * 2);
        wbCtx.fillStyle = wbMode === 'wire' ? wbCurrentColor : '#00D4FF';
        wbCtx.globalAlpha = 0.55;
        wbCtx.fill();
        wbCtx.globalAlpha = 1;
        wbCtx.lineWidth = 2;
        wbCtx.strokeStyle = '#ffffff';
        wbCtx.stroke();

        // Crisp floating pin tooltip
        const label = term.label || term.name;
        wbCtx.font = 'bold 11px sans-serif';
        const textW = wbCtx.measureText(label).width + 14;
        const bx = term.x - textW / 2;
        const by = term.y - 28;
        wbCtx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        wbCtx.beginPath();
        wbCtx.roundRect(bx, by, textW, 20, 6);
        wbCtx.fill();
        wbCtx.strokeStyle = '#00D4FF';
        wbCtx.lineWidth = 1;
        wbCtx.stroke();
        wbCtx.fillStyle = '#f8fafc';
        wbCtx.textAlign = 'center';
        wbCtx.textBaseline = 'middle';
        wbCtx.fillText(label, term.x, by + 10);
        wbCtx.restore();
    }
}

function drawElement(el) {
    if (el.type === 'freehand') {
        if (el.points.length < 2) return;
        wbCtx.beginPath();
        wbCtx.lineWidth = 3.5;
        wbCtx.strokeStyle = el.color;
        wbCtx.moveTo(el.points[0].x, el.points[0].y);
        for (let i = 1; i < el.points.length; i++) wbCtx.lineTo(el.points[i].x, el.points[i].y);
        wbCtx.stroke();
    } else if (el.type === 'wire') {
        // Subtle outer border so dark/GND wires stay visible on dark PCB
        wbCtx.beginPath();
        wbCtx.lineWidth = 8;
        wbCtx.strokeStyle = isLightBoard() ? 'rgba(255,255,255,0.7)' : 'rgba(148,163,184,0.45)';
        wbCtx.moveTo(el.points[0].x, el.points[0].y);
        for (let i = 1; i < el.points.length; i++) wbCtx.lineTo(el.points[i].x, el.points[i].y);
        wbCtx.stroke();

        wbCtx.beginPath();
        wbCtx.lineWidth = 5;
        wbCtx.strokeStyle = el.color;
        wbCtx.moveTo(el.points[0].x, el.points[0].y);
        for (let i = 1; i < el.points.length; i++) wbCtx.lineTo(el.points[i].x, el.points[i].y);
        wbCtx.stroke();

        wbCtx.fillStyle = el.color;
        for (let i = 0; i < el.points.length; i++) {
            const isEnd = i === 0 || i === el.points.length - 1;
            if (!isEnd && wbMode !== 'move' && wbSelectedElement !== el) continue;
            wbCtx.beginPath();
            wbCtx.arc(el.points[i].x, el.points[i].y, isEnd ? 5.5 : 5, 0, Math.PI * 2);
            wbCtx.fill();
            wbCtx.strokeStyle = '#ffffff';
            wbCtx.lineWidth = 1.5;
            wbCtx.stroke();
        }
    } else if (el.type === 'component') {
        drawComponent(el, el.x, el.y);
    }
}

function formatOhms(ohms) {
    if (ohms >= 1000) return `${(ohms / 1000).toFixed(ohms % 1000 === 0 ? 0 : 1)}kΩ`;
    return `${ohms}Ω`;
}

function drawComponent(el, x, y) {
    wbCtx.save();
    wbCtx.translate(x, y);
    if (el.rotation) wbCtx.rotate(el.rotation * Math.PI / 180);
    const type = el.compType;
    const labelColor = isLightBoard() ? '#1e293b' : '#e2e8f0';

    if (type === 'power_supply' && componentImages.power_supply?.complete) {
        wbCtx.drawImage(componentImages.power_supply, -70, -50, 140, 100);
        wbCtx.fillStyle = wbIsRunning && el.ccMode ? '#f97316' : '#00ff88';
        wbCtx.font = 'bold 20px monospace';
        wbCtx.textAlign = 'center';
        const showV = (wbIsRunning && el.ccMode && el.actualVoltage !== undefined) ? el.actualVoltage : (el.voltage ?? 9);
        wbCtx.fillText(`${showV.toFixed(1)}V`, 0, -8);
    } else if (type === 'battery' && componentImages.battery?.complete) {
        wbCtx.drawImage(componentImages.battery, -60, -60, 120, 120);
    } else if (type === 'switch') {
        const img = el.closed ? componentImages.switch_on : componentImages.switch_off;
        if (img?.complete) wbCtx.drawImage(img, -50, -35, 100, 70);
        wbCtx.fillStyle = el.closed ? '#00ff88' : '#f87171';
        wbCtx.font = 'bold 11px sans-serif';
        wbCtx.textAlign = 'center';
        wbCtx.fillText(el.closed ? 'ON' : 'OFF', 0, -24);
    } else if (type === 'led') {
        const pal = LED_PALETTE[el.ledColor || 'red'] || LED_PALETTE.red;
        if (componentImages.led?.complete) {
            wbCtx.drawImage(componentImages.led, -60, -60, 120, 120);
        }
        // Tint dome dynamically to selected LED color
        wbCtx.save();
        wbCtx.beginPath();
        wbCtx.moveTo(-38, -12);
        wbCtx.bezierCurveTo(-38, -68, 38, -68, 38, -12);
        wbCtx.closePath();
        if (el.burned) {
            wbCtx.fillStyle = 'rgba(30, 30, 30, 0.9)';
            wbCtx.fill();
            wbCtx.strokeStyle = 'rgba(255,255,255,0.75)';
            wbCtx.lineWidth = 2;
            wbCtx.beginPath(); wbCtx.moveTo(-16, -32); wbCtx.lineTo(2, -16); wbCtx.lineTo(-8, 4);
            wbCtx.moveTo(2, -16); wbCtx.lineTo(20, -4); wbCtx.stroke();
            wbCtx.fillStyle = '#ff3b30'; wbCtx.font = 'bold 12px monospace';
            wbCtx.textAlign = 'center';
            wbCtx.fillText('BURNT!', 0, -20);
        } else if (el.active && wbIsRunning) {
            const currentMa = (el.current || 0) * 1000;
            const pulse = 14 + Math.sin(Date.now() / 80) * 3;
            wbCtx.shadowColor = pal.glow;
            wbCtx.shadowBlur = pulse + Math.min(25, currentMa * 0.5);
            wbCtx.fillStyle = pal.glow;
            wbCtx.fill();
            wbCtx.beginPath();
            wbCtx.arc(-10, -32, 10, 0, Math.PI * 2);
            wbCtx.fillStyle = pal.core;
            wbCtx.globalAlpha = 0.85;
            wbCtx.fill();
        } else {
            wbCtx.fillStyle = pal.dome;
            wbCtx.globalAlpha = 0.9;
            wbCtx.fill();
        }
        wbCtx.restore();
    } else if (type === 'resistor') {
        const img = el.customImage || componentImages.resistor;
        if (img?.complete) wbCtx.drawImage(img, -60, -30, 120, 60);
        wbCtx.fillStyle = labelColor;
        wbCtx.font = 'bold 11px monospace';
        wbCtx.textAlign = 'center';
        wbCtx.fillText(formatOhms(el.resistance || 220), 0, -22);
    } else if (type === 'motor' && componentImages.motor?.complete) {
        wbCtx.drawImage(componentImages.motor, -60, -60, 120, 120);
        wbCtx.save();
        wbCtx.translate(0, -55);
        let rpm = 0;
        if (el.active && wbIsRunning) {
            const speed = el.voltageDrop || 0;
            rpm = (Date.now() / Math.max(14, 240 - speed * 38)) % (Math.PI * 2);
        }
        wbCtx.rotate(rpm);
        wbCtx.fillStyle = '#ff4757';
        wbCtx.beginPath(); wbCtx.ellipse(0, 0, 44, 8, 0, 0, Math.PI * 2); wbCtx.fill();
        wbCtx.beginPath(); wbCtx.ellipse(0, 0, 8, 44, 0, 0, Math.PI * 2); wbCtx.fill();
        wbCtx.fillStyle = '#1e293b';
        wbCtx.beginPath(); wbCtx.arc(0, 0, 6, 0, Math.PI * 2); wbCtx.fill();
        wbCtx.restore();
    } else if (type === 'ldr' && componentImages.ldr?.complete) {
        wbCtx.drawImage(componentImages.ldr, -50, -50, 100, 100);
        wbCtx.fillStyle = labelColor;
        wbCtx.font = 'bold 11px monospace';
        wbCtx.textAlign = 'center';
        wbCtx.fillText(`☀️ ${el.lightLevel ?? 50}%`, 0, -40);
    } else if (type === 'potentiometer' && componentImages.potentiometer?.complete) {
        wbCtx.drawImage(componentImages.potentiometer, -60, -60, 120, 120);
        wbCtx.save();
        wbCtx.translate(0, -7);
        const knob = el.knobValue ?? 50;
        wbCtx.rotate(((knob / 100) - 0.5) * Math.PI * 1.5);
        wbCtx.fillStyle = '#1e293b'; wbCtx.beginPath(); wbCtx.arc(0, 0, 24, 0, Math.PI * 2); wbCtx.fill();
        wbCtx.strokeStyle = '#38bdf8'; wbCtx.lineWidth = 4; wbCtx.lineCap = 'round';
        wbCtx.beginPath(); wbCtx.moveTo(0, 0); wbCtx.lineTo(0, -17); wbCtx.stroke();
        wbCtx.restore();
        wbCtx.fillStyle = labelColor;
        wbCtx.font = 'bold 11px monospace';
        wbCtx.textAlign = 'center';
        wbCtx.fillText(`${knob}%`, 0, -50);
    } else if (type === 'ir_sensor' && componentImages.ir_sensor?.complete) {
        wbCtx.drawImage(componentImages.ir_sensor, -50, -65, 100, 130);
        if (wbIsRunning) {
            const beamDist = el.triggerDistance || 100;
            const grad = wbCtx.createLinearGradient(0, -25, 0, -25 - beamDist);
            grad.addColorStop(0, el.detected ? 'rgba(0, 255, 136, 0.35)' : 'rgba(255, 71, 87, 0.24)');
            grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            wbCtx.fillStyle = grad; wbCtx.beginPath();
            wbCtx.moveTo(-15, -25); wbCtx.lineTo(-30, -25 - beamDist);
            wbCtx.lineTo(30, -25 - beamDist); wbCtx.lineTo(15, -25); wbCtx.fill();
            if (el.powered) {
                wbCtx.fillStyle = el.detected ? '#00FF88' : '#FF4757';
                wbCtx.shadowColor = el.detected ? '#00FF88' : '#FF4757';
                wbCtx.shadowBlur = 8;
                wbCtx.beginPath(); wbCtx.arc(-25, 40, 5, 0, Math.PI * 2); wbCtx.fill();
                wbCtx.shadowBlur = 0;
            }
        }
    } else if (type === 'buzzer' && componentImages.buzzer?.complete) {
        wbCtx.drawImage(componentImages.buzzer, -60, -60, 120, 120);
        if (el.active && wbIsRunning) {
            wbCtx.strokeStyle = 'rgba(155, 107, 255, 0.75)';
            wbCtx.lineWidth = 2.5;
            const pulse = (Date.now() / 150) % 3;
            wbCtx.beginPath();
            wbCtx.arc(0, -10, 42 + pulse * 10, 0, Math.PI * 2);
            wbCtx.stroke();
        }
    } else if (type === 'bulb') {
        if (el.burned) {
            if (componentImages.bulb?.complete) wbCtx.drawImage(componentImages.bulb, -60, -60, 120, 120);
            wbCtx.strokeStyle = 'rgba(255, 255, 255, 0.75)'; wbCtx.lineWidth = 2.5;
            wbCtx.beginPath(); wbCtx.moveTo(-12, -22); wbCtx.lineTo(12, -8);
            wbCtx.moveTo(-6, -2); wbCtx.lineTo(6, -28); wbCtx.stroke();
            wbCtx.fillStyle = '#ff3b30'; wbCtx.font = 'bold 12px monospace';
            wbCtx.textAlign = 'center';
            wbCtx.fillText('BURNT!', 0, -12);
        } else if (el.active && wbIsRunning) {
            const v = el.measuredVoltage || 0;
            const rating = el.ratedVoltage || 6;
            const ratio = Math.min(1.5, v / rating);
            wbCtx.save();
            wbCtx.shadowColor = '#FFD600';
            wbCtx.shadowBlur = 12 + ratio * 24;
            wbCtx.globalAlpha = 0.35 + Math.min(0.65, ratio * 0.65);
            if (componentImages.bulb_active?.complete) wbCtx.drawImage(componentImages.bulb_active, -60, -60, 120, 120);
            wbCtx.restore();
        } else if (componentImages.bulb?.complete) {
            wbCtx.drawImage(componentImages.bulb, -60, -60, 120, 120);
        }
    }

    // Selection Highlight Box (real hex color, not var(--cyan)!)
    if (wbSelectedElement === el && wbMode === 'move') {
        wbCtx.strokeStyle = '#00D4FF';
        wbCtx.lineWidth = 2.5;
        wbCtx.setLineDash([5, 5]);
        let bW = 126, bH = 126;
        if (type === 'resistor') { bW = 126; bH = 74; }
        else if (type === 'switch') { bW = 108; bH = 76; }
        else if (type === 'ir_sensor') { bW = 106; bH = 136; }
        else if (type === 'power_supply') { bW = 146; bH = 106; }
        else if (type === 'ldr' || type === 'buzzer' || type === 'bulb') { bW = 106; bH = 106; }
        wbCtx.strokeRect(-bW / 2, -bH / 2, bW, bH);
        wbCtx.setLineDash([]);
    }
    wbCtx.restore();

    // IR Sensor draggable OBJ target handle
    if (wbIsRunning && type === 'ir_sensor') {
        const objPos = getAbsoluteObjPos(el);
        wbCtx.strokeStyle = el.detected ? 'rgba(0, 210, 110, 0.55)' : 'rgba(148, 163, 184, 0.35)';
        wbCtx.lineWidth = 2; wbCtx.setLineDash([3, 3]);
        wbCtx.beginPath(); wbCtx.moveTo(x, y); wbCtx.lineTo(objPos.x, objPos.y); wbCtx.stroke();
        wbCtx.setLineDash([]);
        wbCtx.beginPath(); wbCtx.arc(objPos.x, objPos.y, 14, 0, Math.PI * 2);
        wbCtx.fillStyle = el.detected ? '#00FF88' : '#ff6b6b';
        wbCtx.strokeStyle = '#fff'; wbCtx.lineWidth = 2.5;
        wbCtx.shadowColor = 'rgba(0,0,0,0.35)'; wbCtx.shadowBlur = 6; wbCtx.fill();
        wbCtx.shadowBlur = 0; wbCtx.stroke();
        wbCtx.fillStyle = el.detected ? '#000' : '#fff';
        wbCtx.font = 'bold 9px monospace'; wbCtx.textAlign = 'center';
        wbCtx.textBaseline = 'middle'; wbCtx.fillText('OBJ', objPos.x, objPos.y);
    }
}

function getElementAt(pos) {
    const threshold = 22;
    for (let i = wbElements.length - 1; i >= 0; i--) {
        const el = wbElements[i];
        if (el.type === 'freehand') {
            for (const pt of el.points) if (Math.hypot(pt.x - pos.x, pt.y - pos.y) < threshold) return el;
        } else if (el.type === 'wire') {
            for (let j = 0; j < el.points.length - 1; j++) {
                if (distToSegment(pos, el.points[j], el.points[j + 1]) < threshold) return el;
            }
        } else if (el.type === 'component') {
            let radius = 45;
            if (el.compType === 'ir_sensor') radius = 55;
            else if (el.compType === 'power_supply') radius = 65;
            if (Math.hypot(el.x - pos.x, el.y - pos.y) < radius) return el;
        }
    }
    return null;
}

function eraseElementAt(pos) {
    const el = getElementAt(pos);
    if (el && el.compType !== 'power_supply') {
        const index = wbElements.indexOf(el);
        if (index > -1) {
            wbElements.splice(index, 1);
            if (el.type === 'component') {
                wbElements = wbElements.filter(w => !(w.type === 'wire' && ((w.startTerm && w.startTerm.compId === el.id) || (w.endTerm && w.endTerm.compId === el.id))));
            }
            wbSaveState(); soundClick();
            if (wbIsRunning) simulateCircuit();
            else wbRedraw();
        }
    }
}

function offsetElement(el, dx, dy) {
    if (el.type === 'freehand') {
        for (const pt of el.points) { pt.x += dx; pt.y += dy; }
    } else if (el.type === 'component') {
        el.x += dx; el.y += dy;
    }
}

function sqr(x) { return x * x; }
function dist2(v, w) { return sqr(v.x - w.x) + sqr(v.y - w.y); }
function distToSegmentSquared(p, v, w) {
    const l2 = dist2(v, w);
    if (l2 === 0) return dist2(p, v);
    let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
    t = Math.max(0, Math.min(1, t));
    return dist2(p, { x: v.x + t * (w.x - v.x), y: v.y + t * (w.y - v.y) });
}
function distToSegment(p, v, w) { return Math.sqrt(distToSegmentSquared(p, v, w)); }

// =============================================
//  PROPERTIES PANEL
// =============================================
globalThis.wbUpdatePropertiesPanel = () => {
    const panel = document.getElementById('wbPropertiesPanel');
    if (!panel) return;
    const hideIds = ['wbPropResistor', 'wbPropLED', 'wbPropSwitch', 'wbPropBulb', 'wbPropPowerSupply', 'wbPropIRSensor', 'wbPropLDR', 'wbPropPotentiometer', 'wbPropRepairWrap'];
    hideIds.forEach(id => {
        const node = document.getElementById(id);
        if (node) node.style.display = 'none';
    });

    const mount = document.getElementById('wbPropPhysicsMount');
    if (mount) mount.innerHTML = '';

    if (wbSelectedElement?.type !== 'component') {
        panel.style.display = 'none';
        return;
    }

    panel.style.display = 'block';
    const title = document.getElementById('wbPropTitle');
    const delBtn = document.getElementById('wbDeleteBtn');
    if (delBtn) delBtn.style.display = wbSelectedElement.compType === 'power_supply' ? 'none' : 'inline-flex';

    if (wbSelectedElement.compType === 'resistor') {
        title.innerText = 'Resistor';
        document.getElementById('wbPropResistor').style.display = 'flex';
        document.getElementById('wbResistorValue').value = wbSelectedElement.resistance || 220;
    } else if (wbSelectedElement.compType === 'led') {
        title.innerText = 'LED Diode';
        document.getElementById('wbPropLED').style.display = 'flex';
        document.getElementById('wbLEDColor').value = wbSelectedElement.ledColor || 'red';
    } else if (wbSelectedElement.compType === 'switch') {
        title.innerText = 'Toggle Switch';
        document.getElementById('wbPropSwitch').style.display = 'flex';
        const swBtn = document.getElementById('wbSwitchToggleBtn');
        if (swBtn) {
            swBtn.innerText = wbSelectedElement.closed ? '🟢 State: CLOSED (ON)' : '🔴 State: OPEN (OFF)';
            swBtn.style.background = wbSelectedElement.closed ? 'var(--green)' : 'var(--surface2)';
            swBtn.style.color = wbSelectedElement.closed ? '#09111E' : 'var(--text)';
        }
    } else if (wbSelectedElement.compType === 'bulb') {
        title.innerText = 'Incandescent Bulb';
        document.getElementById('wbPropBulb').style.display = 'flex';
        const v = wbSelectedElement.ratedVoltage || 6;
        document.getElementById('wbBulbVoltage').value = v;
        document.getElementById('wbBulbVoltageValue').innerText = `${v.toFixed(1)} V`;
    } else if (wbSelectedElement.compType === 'power_supply' || wbSelectedElement.compType === 'battery') {
        title.innerText = wbSelectedElement.compType === 'battery' ? '9V Battery' : 'Bench Power Supply';
        document.getElementById('wbPropPowerSupply').style.display = 'flex';
        const v = wbSelectedElement.voltage ?? 9;
        const a = wbSelectedElement.currentLimit ?? 2;
        document.getElementById('wbPSVoltage').value = v;
        document.getElementById('wbPSVoltageValue').innerText = `${v.toFixed(1)} V`;
        document.getElementById('wbPSAmp').value = a;
        document.getElementById('wbPSAmpValue').innerText = `${a.toFixed(2)} A`;
    } else if (wbSelectedElement.compType === 'ir_sensor') {
        title.innerText = 'IR Sensor Module';
        document.getElementById('wbPropIRSensor').style.display = 'flex';
        const triggerDist = wbSelectedElement.triggerDistance || 100;
        document.getElementById('wbIRTriggerDist').value = triggerDist;
        document.getElementById('wbIRTriggerValue').innerText = `${triggerDist} px`;
    } else if (wbSelectedElement.compType === 'ldr') {
        title.innerText = 'LDR Photoresistor';
        document.getElementById('wbPropLDR').style.display = 'flex';
        const l = wbSelectedElement.lightLevel ?? 50;
        document.getElementById('wbLDRLight').value = l;
        document.getElementById('wbLDRLightValue').innerText = `${l}%`;
    } else if (wbSelectedElement.compType === 'potentiometer') {
        title.innerText = 'Rotary Potentiometer';
        document.getElementById('wbPropPotentiometer').style.display = 'flex';
        const k = wbSelectedElement.knobValue ?? 50;
        document.getElementById('wbPotKnob').value = k;
        document.getElementById('wbPotKnobValue').innerText = `${k}%`;
    } else {
        title.innerText = wbSelectedElement.compType.replace('_', ' ').toUpperCase();
    }

    if (wbSelectedElement.burned) {
        document.getElementById('wbPropRepairWrap').style.display = 'flex';
    }

    if (wbIsRunning && mount) {
        const currentMa = ((wbSelectedElement.current || 0) * 1000).toFixed(1);
        let statusText = `<label class="wb-prop-label">Loop Current:</label><span style="font-family:monospace; color:var(--green); font-size:1.05rem; font-weight:bold;">${currentMa} mA</span>`;

        if (wbSelectedElement.compType === 'led') {
            if (wbSelectedElement.burned) statusText += `<span style="color:var(--red); font-weight:bold; font-size:0.9rem;">💥 BURNED OUT (>40mA!)</span>`;
            else if (wbSelectedElement.active) statusText += `<span style="color:var(--green); font-weight:bold; font-size:0.9rem;">💡 GLOWING SAFE</span>`;
            else statusText += `<span style="color:var(--text-muted); font-size:0.9rem;">💤 NO LOOP POWER</span>`;
        } else if (wbSelectedElement.compType === 'bulb') {
            const vDrop = (wbSelectedElement.measuredVoltage || 0).toFixed(2);
            if (wbSelectedElement.burned) statusText += `<span style="color:var(--red); font-weight:bold; font-size:0.9rem;">💥 FILAMENT BLOWN</span>`;
            else if (wbSelectedElement.active) statusText += `<span style="color:var(--yellow); font-weight:bold; font-size:0.9rem;">💡 GLOWING (${vDrop} V)</span>`;
            else statusText += `<span style="color:var(--text-muted); font-size:0.9rem;">💤 NO POWER</span>`;
        } else if (wbSelectedElement.compType === 'buzzer') {
            statusText += wbSelectedElement.active
                ? `<span style="color:var(--purple); font-weight:bold; font-size:0.9rem;">🔊 BUZZING ACTIVE</span>`
                : `<span style="color:var(--text-muted); font-size:0.9rem;">💤 INACTIVE</span>`;
        } else if (wbSelectedElement.compType === 'motor') {
            statusText += wbSelectedElement.active
                ? `<span style="color:var(--cyan); font-weight:bold; font-size:0.9rem;">⚙️ SPINNING ACTIVE</span>`
                : `<span style="color:var(--text-muted); font-size:0.9rem;">💤 INACTIVE</span>`;
        } else if (wbSelectedElement.compType === 'ir_sensor') {
            const powStatus = wbSelectedElement.powered ? '<span style="color:var(--green); font-weight:bold;">YES</span>' : '<span style="color:var(--red); font-weight:bold;">NO</span>';
            const detStatus = wbSelectedElement.detected ? '<span style="color:var(--green); font-weight:bold;">DETECTED!</span>' : '<span style="color:var(--text-muted);">CLEAR</span>';
            const objDistVal = Math.round(Math.abs(wbSelectedElement.objDistance || -80));
            statusText = `<span class="wb-prop-label">Powered: ${powStatus}</span><span class="wb-prop-label">Object Dist: <strong style="color:var(--cyan);">${objDistVal} px</strong></span><span class="wb-prop-label">Output: ${detStatus}</span>`;
        } else if (wbSelectedElement.compType === 'power_supply' || wbSelectedElement.compType === 'battery') {
            const outV = (wbSelectedElement.ccMode && wbSelectedElement.actualVoltage !== undefined) ? wbSelectedElement.actualVoltage : (wbSelectedElement.voltage ?? 9);
            statusText = `<span class="wb-prop-label">Output: <strong style="color:var(--green); font-family:monospace;">${outV.toFixed(2)} V · ${currentMa} mA</strong></span>
            <span class="wb-prop-label">Mode: <strong style="color:${wbSelectedElement.ccMode ? 'var(--orange)' : 'var(--cyan)'};">${wbSelectedElement.ccMode ? 'CC (Current Limit)' : 'CV (Constant V)'}</strong></span>`;
        }

        mount.innerHTML = `<div class="wb-prop-group" style="border-top:1px dashed var(--border); padding-top:10px; margin-top:10px;">${statusText}</div>`;
    }
};

globalThis.wbUpdateComponent = () => {
    if (!wbSelectedElement) return;
    if (wbSelectedElement.compType === 'resistor') {
        let val = Number.parseInt(document.getElementById('wbResistorValue').value);
        if (Number.isNaN(val) || val < 1) val = 1;
        wbSelectedElement.resistance = val;
        globalThis.wbRegenerateResistorImage(wbSelectedElement);
    } else if (wbSelectedElement.compType === 'led') {
        wbSelectedElement.ledColor = document.getElementById('wbLEDColor').value || 'red';
    } else if (wbSelectedElement.compType === 'bulb') {
        const v = Number.parseFloat(document.getElementById('wbBulbVoltage').value);
        wbSelectedElement.ratedVoltage = v;
        document.getElementById('wbBulbVoltageValue').innerText = `${v.toFixed(1)} V`;
    } else if (wbSelectedElement.compType === 'power_supply' || wbSelectedElement.compType === 'battery') {
        const v = Number.parseFloat(document.getElementById('wbPSVoltage').value);
        const a = Number.parseFloat(document.getElementById('wbPSAmp').value);
        wbSelectedElement.voltage = v;
        wbSelectedElement.currentLimit = a;
        document.getElementById('wbPSVoltageValue').innerText = `${v.toFixed(1)} V`;
        document.getElementById('wbPSAmpValue').innerText = `${a.toFixed(2)} A`;
    } else if (wbSelectedElement.compType === 'ir_sensor') {
        const val = Number.parseInt(document.getElementById('wbIRTriggerDist').value);
        wbSelectedElement.triggerDistance = val;
        document.getElementById('wbIRTriggerValue').innerText = `${val} px`;
    } else if (wbSelectedElement.compType === 'ldr') {
        const val = Number.parseInt(document.getElementById('wbLDRLight').value);
        wbSelectedElement.lightLevel = val;
        document.getElementById('wbLDRLightValue').innerText = `${val}%`;
    } else if (wbSelectedElement.compType === 'potentiometer') {
        const val = Number.parseInt(document.getElementById('wbPotKnob').value);
        wbSelectedElement.knobValue = val;
        document.getElementById('wbPotKnobValue').innerText = `${val}%`;
    }
    wbSaveState();
    if (wbIsRunning) simulateCircuit();
    else wbRedraw();
};

function getResistorBands(ohms) {
    const colors = ['#000000', '#8B4513', '#FF0000', '#FFA500', '#FFFF00', '#008000', '#0000FF', '#EE82EE', '#808080', '#FFFFFF'];
    const s = ohms.toString();
    let d1, d2, mult;
    if (ohms < 10) { d1 = 0; d2 = ohms; mult = 0; }
    else { d1 = Number.parseInt(s[0]); d2 = Number.parseInt(s[1]); mult = s.length - 2; }
    if (mult > 9) mult = 9;
    return { c1: colors[d1], c2: colors[d2], c3: colors[mult], c4: '#b8860b' };
}

globalThis.wbRegenerateResistorImage = (el) => {
    const bands = getResistorBands(el.resistance || 220);
    const svgStr = `<svg width="120" height="60" viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="27" width="120" height="6" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/><path d="M 22 17 L 98 17 C 104 17 104 43 98 43 L 22 43 C 16 43 16 17 22 17 Z" fill="#e2b488" stroke="#92623a" stroke-width="2.5"/><rect x="35" y="17" width="7" height="26" fill="${bands.c1}"/><rect x="52" y="17" width="7" height="26" fill="${bands.c2}"/><rect x="69" y="17" width="7" height="26" fill="${bands.c3}"/><rect x="86" y="17" width="5" height="26" fill="${bands.c4}"/></svg>`;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
    img.onload = () => { if (!wbIsRunning) wbRedraw(); };
    el.customImage = img;
};

globalThis.wbToggleComponentList = () => {
    const list = document.getElementById('wbComponentList');
    const arrow = document.getElementById('wbCompArrow');
    if (!list) return;
    const isOpen = list.style.display !== 'none';
    wbCloseDropdowns();
    if (!isOpen) {
        list.style.display = 'flex';
        if (arrow) arrow.innerText = '▲';
    }
};

globalThis.wbSelectComponent = (compName) => {
    wbSetMode('component', compName);
    const toggleBtn = document.getElementById('wbCompToggleBtn');
    const labels = {
        battery: '🔋 9V Battery',
        switch: '🔘 Switch',
        led: '💡 LED',
        bulb: '🔆 Bulb',
        resistor: '〰️ Resistor',
        motor: '⚙️ DC Motor',
        buzzer: '🔊 Buzzer',
        ir_sensor: '📡 IR Sensor',
        ldr: '☀️ LDR Light',
        potentiometer: '🎛️ Potentiometer'
    };
    if (toggleBtn) {
        toggleBtn.innerHTML = `🔌 Place: ${labels[compName] || compName} <span id="wbCompArrow">▼</span>`;
    }
    wbCloseDropdowns();
};
