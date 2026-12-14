/**
 * Interaktywne wizualizacje 3D, dynamiczne wykresy oraz symulatory sieci i kodowania binarnego.
 * Leniwie ładowane w lekcjach i zadaniach praktycznych. 100% offline (Canvas 2D + SVG),
 * pełne wsparcie klawiatury, trybu ciemnego oraz Panelu Komfortu SPE (pauza ruchu).
 */

const VIZ_STORAGE_KEY = 'inf_pruszcz_viz_v1';

const TOPIC_MAP = {
  'topic-7-3-3': 'cad3d',
  'topic-4-3-3': 'layers3d',
  'topic-6-4-1': 'layers3d',
  'topic-6-4-2': 'layers3d',
  'topic-7-3-1': 'layers3d',
  'topic-7-3-2': 'layers3d',
  'karta-4-3-3-warstwy': 'layers3d',
  'karta-7-3-1-gimp': 'layers3d',
  'karta-7-3-2-animacje': 'layers3d',
  'topic-4-1-1': 'pc3d',
  'topic-5-2-5': 'pc3d',
  'karta-5-2-5-podzespoly': 'pc3d',
  'topic-6-2-3': 'charts',
  'topic-6-2-4': 'charts',
  'topic-8-1-1': 'charts',
  'topic-8-1-2': 'charts',
  'topic-8-1-3': 'charts',
  'topic-8-1-4': 'charts',
  'karta-6-2-3-budzet': 'charts',
  'karta-6-2-4-wykresy': 'charts',
  'karta-8-1-kosztorys-balu': 'charts',
  'karta-8-1-rentownosc-excel': 'charts',
  'topic-8-2-4': 'algoSearch',
  'topic-8-2-5': 'algoSort',
  'topic-8-2-3': 'algoSort',
  'topic-4-2-1': 'network',
  'topic-7-1-2': 'network',
  'topic-7-1-1': 'binary',
};

function readVizStore() {
  try {
    const raw = localStorage.getItem(VIZ_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function recordVizActivity(moduleId, extra = {}) {
  try {
    const cur = readVizStore();
    const completed = cur.completed && typeof cur.completed === 'object' ? cur.completed : {};
    completed[moduleId] = true;
    localStorage.setItem(VIZ_STORAGE_KEY, JSON.stringify({ ...cur, ...extra, completed }));
  } catch {}
}

function isMotionBlocked() {
  return (
    document.body.classList.contains('spe-focus') ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function themeColors() {
  const dark = document.body.classList.contains('dark');
  return dark
    ? {
        bg: '#172238',
        grid: '#2b3b5a',
        ink: '#f1f5f9',
        muted: '#b8c7dc',
        accent: '#9bb4ff',
        accentFill: 'rgba(155, 180, 255, 0.25)',
        warm: '#fbbf24',
        warmFill: 'rgba(251, 191, 36, 0.3)',
        teal: '#2dd4bf',
        tealFill: 'rgba(45, 212, 191, 0.28)',
        stroke: '#94a3b8',
      }
    : {
        bg: '#ffffff',
        grid: '#e2e8f0',
        ink: '#101d39',
        muted: '#475569',
        accent: '#143fd9',
        accentFill: 'rgba(20, 63, 217, 0.22)',
        warm: '#b45309',
        warmFill: 'rgba(180, 83, 9, 0.24)',
        teal: '#0f766e',
        tealFill: 'rgba(15, 118, 110, 0.22)',
        stroke: '#475569',
      };
}

// Prosty silnik rzutowania 3D (bez zewnętrznych bibliotek)
function projectPoint(pt, rx, ry, cx, cy, scale) {
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const x1 = pt[0] * cosY - pt[2] * sinY;
  const z1 = pt[0] * sinY + pt[2] * cosY;
  const y2 = pt[1] * cosX - z1 * sinX;
  const z2 = pt[1] * sinX + z1 * cosX;
  const dist = 520;
  const k = dist / (dist + z2 * 0.65);
  return [cx + x1 * scale * k, cy - y2 * scale * k, z2];
}

function makeBoxFaces(cx, cy, cz, sx, sy, sz, color, label = '') {
  const hx = sx / 2, hy = sy / 2, hz = sz / 2;
  const v = [
    [cx - hx, cy - hy, cz - hz],
    [cx + hx, cy - hy, cz - hz],
    [cx + hx, cy + hy, cz - hz],
    [cx - hx, cy + hy, cz - hz],
    [cx - hx, cy - hy, cz + hz],
    [cx + hx, cy - hy, cz + hz],
    [cx + hx, cy + hy, cz + hz],
    [cx - hx, cy + hy, cz + hz],
  ];
  const quads = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 1, 5, 4],
    [2, 3, 7, 6],
    [0, 3, 7, 4],
    [1, 2, 6, 5],
  ];
  return quads.map((idx, fIdx) => ({
    pts: idx.map((i) => v[i]),
    color,
    shade: [0.85, 1.0, 0.72, 1.08, 0.9, 0.95][fIdx],
    label: fIdx === 1 ? label : '',
  }));
}

function shadeColor(hex, factor, alpha = 0.92) {
  const clean = hex.replace('#', '');
  const r = Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor));
  const g = Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor));
  const b = Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function render3DScene(canvas, faces, rx, ry, scale = 1.65) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const pal = themeColors();
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2 + 10;

  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = pal.bg;
  ctx.fillRect(0, 0, w, h);

  // Delikatna siatka podłoża stołu 3D (ułatwia ocenę proporcji i wysokości)
  ctx.strokeStyle = pal.grid;
  ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i++) {
    const a = projectPoint([i * 22, -45, -66], rx, ry, cx, cy, scale);
    const b = projectPoint([i * 22, -45, 66], rx, ry, cx, cy, scale);
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();

    const c = projectPoint([-66, -45, i * 22], rx, ry, cx, cy, scale);
    const d = projectPoint([66, -45, i * 22], rx, ry, cx, cy, scale);
    ctx.beginPath();
    ctx.moveTo(c[0], c[1]);
    ctx.lineTo(d[0], d[1]);
    ctx.stroke();
  }

  const projected = faces.map((face) => {
    const pts2 = face.pts.map((p) => projectPoint(p, rx, ry, cx, cy, scale));
    const avgZ = pts2.reduce((s, p) => s + p[2], 0) / pts2.length;
    return { ...face, pts2, avgZ };
  });
  projected.sort((a, b) => b.avgZ - a.avgZ);

  for (const f of projected) {
    ctx.beginPath();
    f.pts2.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
    ctx.closePath();
    ctx.fillStyle = f.rawFill || shadeColor(f.color, f.shade || 1, f.alpha ?? 0.9);
    ctx.fill();
    ctx.strokeStyle = f.edgeColor || pal.ink;
    ctx.lineWidth = f.highlight ? 2.4 : 1.25;
    ctx.stroke();

    if (f.label) {
      const mx = f.pts2.reduce((s, p) => s + p[0], 0) / f.pts2.length;
      const my = f.pts2.reduce((s, p) => s + p[1], 0) / f.pts2.length;
      ctx.font = 'bold 12px "Segoe UI", Arial, sans-serif';
      const tw = ctx.measureText(f.label).width;
      const padX = 7;
      const boxW = tw + padX * 2;
      const boxH = 20;
      ctx.fillStyle = pal.bg;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 1;
      ctx.fillRect(mx - boxW / 2, my - boxH / 2, boxW, boxH);
      ctx.strokeRect(mx - boxW / 2, my - boxH / 2, boxW, boxH);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = pal.ink;
      ctx.fillText(f.label, mx, my);
    }
  }
}

function attach3DInteraction(canvas, state, drawFn, onPauseToggle) {
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  const onDown = (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    state.auto = false;
    onPauseToggle?.();
  };
  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    state.ry += dx * 0.012;
    state.rx = Math.max(-1.2, Math.min(1.2, state.rx + dy * 0.012));
    drawFn();
  };
  const onUp = () => {
    dragging = false;
  };
  const onKey = (e) => {
    const step = 0.14;
    if (e.key === 'ArrowLeft') { e.preventDefault(); state.auto = false; state.ry -= step; onPauseToggle?.(); drawFn(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); state.auto = false; state.ry += step; onPauseToggle?.(); drawFn(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); state.auto = false; state.rx = Math.min(1.2, state.rx + step); onPauseToggle?.(); drawFn(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); state.auto = false; state.rx = Math.max(-1.2, state.rx - step); onPauseToggle?.(); drawFn(); }
  };

  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  canvas.addEventListener('keydown', onKey);

  let rafId = 0;
  let alive = true;
  const tick = () => {
    if (!alive) return;
    if (state.auto && !isMotionBlocked()) {
      state.ry += 0.008;
      drawFn();
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  const observer = new MutationObserver(() => {
    if (isMotionBlocked() && state.auto) {
      state.auto = false;
      onPauseToggle?.();
    }
    drawFn();
  });
  observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });

  return () => {
    alive = false;
    cancelAnimationFrame(rafId);
    observer.disconnect();
    canvas.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('keydown', onKey);
  };
}

// =========================================================================
// 1A. SCENA 3D: PODPÓRKA DO DRUKU 3D (topic-7-3-3)
// =========================================================================
function mountCad3D(host) {
  const state = {
    w: 60,
    h: 70,
    t: 6,
    rx: 0.42,
    ry: -0.65,
    auto: !isMotionBlocked(),
  };

  host.innerHTML = `<section class="viz-panel" aria-label="Interaktywna bryła 3D podpórki do druku">
    <div class="viz-head">
      <div>
        <h3>Interaktywny model 3D: Podpórka na telefon</h3>
        <p class="viz-subtitle">Obracaj model myszką lub strzałkami klawiatury, zmieniaj wymiary suwakami i porównuj rzuty z projektem do druku 3D.</p>
      </div>
      <span class="viz-badge">Scena 3D (offline)</span>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" width="520" height="390" tabindex="0" aria-label="Model 3D podpórki: użyj strzałek na klawiaturze, aby obracać bryłę"></canvas>
      </div>
      <div class="viz-controls">
        <div class="viz-btn-row" role="group" aria-label="Widoki kamery">
          <button type="button" class="viz-btn is-active" data-view="iso">Izometria</button>
          <button type="button" class="viz-btn" data-view="top">Z góry</button>
          <button type="button" class="viz-btn" data-view="side">Z boku</button>
        </div>
        <div class="viz-slider-row">
          <label class="viz-slider-head" for="cad-w"><span>Szerokość podstawy (mm)</span><output id="cad-w-val">60 mm</output></label>
          <input id="cad-w" type="range" min="35" max="90" value="60">
        </div>
        <div class="viz-slider-row">
          <label class="viz-slider-head" for="cad-h"><span>Wysokość oparcia (mm)</span><output id="cad-h-val">70 mm</output></label>
          <input id="cad-h" type="range" min="40" max="100" value="70">
        </div>
        <div class="viz-slider-row">
          <label class="viz-slider-head" for="cad-t"><span>Grubość ścianki (mm)</span><output id="cad-t-val">6 mm</output></label>
          <input id="cad-t" type="range" min="3" max="12" value="6">
        </div>
        <div class="viz-btn-row">
          <button type="button" class="viz-btn" id="cad-rot-l">Obróć w lewo</button>
          <button type="button" class="viz-btn" id="cad-rot-r">Obróć w prawo</button>
          <button type="button" class="viz-btn" id="cad-pause" aria-pressed="${!state.auto}">${state.auto ? 'Pauza obrotu' : 'Wznów obrót'}</button>
        </div>
        <div class="viz-readout" id="cad-readout" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>`;

  const canvas = host.querySelector('.viz-canvas');
  const readout = host.querySelector('#cad-readout');
  const pauseBtn = host.querySelector('#cad-pause');

  const draw = () => {
    const pal = themeColors();
    const w = state.w, h = state.h, t = state.t, d = 56;
    const baseY = -45 + t / 2;
    const faces = [
      ...makeBoxFaces(0, baseY, 0, w, t, d, '#2563eb'),
      ...makeBoxFaces(0, -45 + h / 2, -d / 2 + t / 2, w, h, t, '#3b82f6'),
      ...makeBoxFaces(0, -45 + t + 7, d / 2 - t / 2, w, 14, t, pal.warm === '#fbbf24' ? '#d97706' : '#b45309'),
    ];
    render3DScene(canvas, faces, state.rx, state.ry, 1.55);

    const baseArea = w * d;
    const volMm3 = w * d * t + w * (h - t) * t + w * 14 * t;
    const volCm3 = (volMm3 / 1000).toFixed(1);
    readout.innerHTML = `<strong>Wymiary bryły:</strong> ${w} × ${d} × ${h} mm (ścianka ${t} mm). Powierzchnia styku ze stołem: <strong>${baseArea} mm²</strong>, objętość materiału: <strong>${volCm3} cm³</strong>.`;
  };

  const syncPauseUI = () => {
    pauseBtn.setAttribute('aria-pressed', String(!state.auto));
    pauseBtn.textContent = state.auto ? 'Pauza obrotu' : 'Wznów obrót';
  };

  host.querySelectorAll('[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      host.querySelectorAll('[data-view]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.auto = false;
      syncPauseUI();
      if (btn.dataset.view === 'iso') { state.rx = 0.42; state.ry = -0.65; }
      else if (btn.dataset.view === 'top') { state.rx = 1.18; state.ry = 0; }
      else { state.rx = 0.05; state.ry = 1.57; }
      draw();
      recordVizActivity('cad3d');
    });
  });

  const bindRange = (id, key, unit) => {
    const input = host.querySelector('#' + id);
    const out = host.querySelector('#' + id + '-val');
    input.addEventListener('input', () => {
      state[key] = Number(input.value);
      out.textContent = `${state[key]} ${unit}`;
      draw();
      recordVizActivity('cad3d');
    });
  };
  bindRange('cad-w', 'w', 'mm');
  bindRange('cad-h', 'h', 'mm');
  bindRange('cad-t', 't', 'mm');

  host.querySelector('#cad-rot-l').addEventListener('click', () => {
    state.auto = false;
    state.ry -= 0.28;
    syncPauseUI();
    draw();
  });
  host.querySelector('#cad-rot-r').addEventListener('click', () => {
    state.auto = false;
    state.ry += 0.28;
    syncPauseUI();
    draw();
  });
  pauseBtn.addEventListener('click', () => {
    state.auto = !state.auto;
    syncPauseUI();
  });

  draw();
  return attach3DInteraction(canvas, state, draw, syncPauseUI);
}

// =========================================================================
// 1B. SCENA 3D: STOS WARSTW GRAFIKI (topic-4-3-3, 6-4-1, 7-3-1, 7-3-2...)
// =========================================================================
function mountLayers3D(host) {
  const layers = [
    { id: 'bg', name: '1. Tło: niebo i woda', color: '#2563eb', visible: true },
    { id: 'ship', name: '2. Obiekt: żaglówka / bohater', color: '#0f766e', visible: true },
    { id: 'title', name: '3. Napis: tytuł plakatu', color: '#b45309', visible: true },
  ];
  const state = {
    spread: 60,
    rx: 0.35,
    ry: -0.58,
    auto: false,
  };

  host.innerHTML = `<section class="viz-panel" aria-label="Interaktywny stos warstw grafiki 3D">
    <div class="viz-head">
      <div>
        <h3>Przestrzenny widok warstw (3D)</h3>
        <p class="viz-subtitle">Rozsuń warstwy w przestrzeni i sprawdź, dlaczego kolejność od dołu ku górze decyduje o tym, co widać na obrazku.</p>
      </div>
      <span class="viz-badge">Warstwy 3D</span>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" width="520" height="390" tabindex="0" aria-label="Przestrzenny model 3D trzech warstw grafiki"></canvas>
      </div>
      <div class="viz-controls">
        <div class="viz-slider-row">
          <label class="viz-slider-head" for="lay-spread"><span>Rozsunięcie warstw w 3D</span><output id="lay-spread-val">60%</output></label>
          <input id="lay-spread" type="range" min="0" max="100" value="60">
        </div>
        <div id="lay-list" class="viz-controls" style="gap:8px"></div>
        <div class="viz-btn-row">
          <button type="button" class="viz-btn" id="lay-rot-3d">Widok skośny 3D</button>
          <button type="button" class="viz-btn" id="lay-rot-front">Widok płaski (PNG)</button>
        </div>
        <div class="viz-readout" id="lay-readout" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>`;

  const canvas = host.querySelector('.viz-canvas');
  const listEl = host.querySelector('#lay-list');
  const readout = host.querySelector('#lay-readout');

  const draw = () => {
    const gap = 8 + (state.spread / 100) * 34;
    const faces = [];
    layers.forEach((lay, idx) => {
      if (!lay.visible) return;
      const z = (idx - 1) * gap;
      const plane = [
        [-58, -36, z],
        [58, -36, z],
        [58, 36, z],
        [-58, 36, z],
      ];
      faces.push({
        pts: plane,
        color: lay.color,
        alpha: lay.id === 'bg' ? 0.92 : 0.78,
        shade: 1,
        label: lay.name,
        highlight: idx === layers.length - 1,
      });
    });
    render3DScene(canvas, faces, state.rx, state.ry, 1.85);

    const topLayer = layers[layers.length - 1];
    const hiddenByOpaqueBg = topLayer.id === 'bg' && topLayer.visible;
    readout.innerHTML = hiddenByOpaqueBg
      ? `<strong>Uwaga na kolejność:</strong> Nieprzezroczysta warstwa „${topLayer.name}” leży teraz na samej górze i może zasłonić warstwy pod spodem.`
      : `<strong>Kolejność od dołu:</strong> ${layers.filter((l) => l.visible).map((l) => l.name).join(' → ') || 'wszystkie warstwy ukryte'}.`;
  };

  const renderList = () => {
    listEl.innerHTML = '';
    // Wyświetlamy od najwyższej warstwy (tak jak w panelu warstw edytora grafiki)
    for (let idx = layers.length - 1; idx >= 0; idx--) {
      const lay = layers[idx];
      const row = document.createElement('div');
      row.className = 'viz-check-row';
      const lbl = document.createElement('label');
      lbl.className = 'viz-check-label';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = lay.visible;
      cb.addEventListener('change', () => {
        lay.visible = cb.checked;
        draw();
        recordVizActivity('layers3d');
      });
      lbl.append(cb, lay.name);

      const btns = document.createElement('div');
      btns.className = 'viz-btn-row';
      const up = document.createElement('button');
      up.type = 'button';
      up.className = 'viz-btn';
      up.textContent = 'Wyżej';
      up.disabled = idx === layers.length - 1;
      up.addEventListener('click', () => {
        const tmp = layers[idx + 1];
        layers[idx + 1] = layers[idx];
        layers[idx] = tmp;
        renderList();
        draw();
        recordVizActivity('layers3d');
      });

      const down = document.createElement('button');
      down.type = 'button';
      down.className = 'viz-btn';
      down.textContent = 'Niżej';
      down.disabled = idx === 0;
      down.addEventListener('click', () => {
        const tmp = layers[idx - 1];
        layers[idx - 1] = layers[idx];
        layers[idx] = tmp;
        renderList();
        draw();
        recordVizActivity('layers3d');
      });

      btns.append(up, down);
      row.append(lbl, btns);
      listEl.append(row);
    }
  };

  host.querySelector('#lay-spread').addEventListener('input', (e) => {
    state.spread = Number(e.target.value);
    host.querySelector('#lay-spread-val').textContent = `${state.spread}%`;
    draw();
    recordVizActivity('layers3d');
  });
  host.querySelector('#lay-rot-3d').addEventListener('click', () => {
    state.rx = 0.35;
    state.ry = -0.58;
    draw();
  });
  host.querySelector('#lay-rot-front').addEventListener('click', () => {
    state.rx = 0;
    state.ry = 0;
    state.spread = 0;
    host.querySelector('#lay-spread').value = '0';
    host.querySelector('#lay-spread-val').textContent = '0%';
    draw();
  });

  renderList();
  draw();
  return attach3DInteraction(canvas, state, draw);
}

// =========================================================================
// 2. MODEL 3D: PODZESPOŁY KOMPUTERA (topic-4-1-1, 5-2-5, karta-5-2-5)
// =========================================================================
function mountPc3D(host) {
  const parts = [
    { id: 'mobo', label: 'Płyta główna', role: 'Łączy wszystkie podzespoły i rozprowadza sygnały oraz zasilanie.', stage: 'Magistrala łącząca', box: [-18, 5, 0, 6, 72, 62], color: '#0f766e' },
    { id: 'cpu', label: 'Procesor (CPU)', role: 'Wykonuje instrukcje programów i obliczenia (wejście -> wynik).', stage: 'Przetwarzanie', box: [-8, 18, -6, 12, 18, 18], color: '#2563eb' },
    { id: 'ram', label: 'Pamięć RAM', role: 'Szybka pamięć robocza dla otwartych programów (kasuje się po wyłączeniu).', stage: 'Pamięć robocza', box: [-10, 18, 18, 8, 22, 6], color: '#0284c7' },
    { id: 'gpu', label: 'Karta graficzna (GPU)', role: 'Tworzy obraz, animacje oraz grafikę 3D wysyłaną na monitor.', stage: 'Wyjście obrazu', box: [8, -4, 4, 34, 8, 24], color: '#4f46e5' },
    { id: 'ssd', label: 'Dysk SSD', role: 'Przechowuje trwale pliki, system i gry nawet po odłączeniu prądu.', stage: 'Pamięć trwała', box: [14, -22, 22, 22, 10, 14], color: '#0f766e' },
    { id: 'psu', label: 'Zasilacz', role: 'Zamienia napięcie z gniazdka na bezpieczne napięcia dla wnętrza obudowy.', stage: 'Zasilanie', box: [4, -32, -18, 32, 18, 22], color: '#475569' },
  ];
  const state = {
    selected: 'cpu',
    rx: 0.25,
    ry: -0.68,
    auto: false,
    flowStep: 0,
    flowOn: false,
  };

  host.innerHTML = `<section class="viz-panel" aria-label="Interaktywny model 3D podzespołów komputera">
    <div class="viz-head">
      <div>
        <h3>Przekrój 3D jednostki centralnej</h3>
        <p class="viz-subtitle">Kliknij podzespół, aby podświetlić jego miejsce wewnątrz obudowy i prześledzić drogę danych.</p>
      </div>
      <span class="viz-badge">Sprzęt 3D</span>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" width="520" height="390" tabindex="0" aria-label="Model 3D wnętrza komputera: kliknij przycisk części lub obracaj strzałkami"></canvas>
      </div>
      <div class="viz-controls">
        <div class="viz-btn-row" id="pc-parts-btns" role="group" aria-label="Podzespoły komputera"></div>
        <div class="viz-btn-row">
          <button type="button" class="viz-btn" id="pc-flow-btn" aria-pressed="false">Pokaż przepływ danych</button>
          <button type="button" class="viz-btn" id="pc-reset-btn">Widok początkowy</button>
        </div>
        <div class="viz-readout" id="pc-readout" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>`;

  const canvas = host.querySelector('.viz-canvas');
  const btnsHost = host.querySelector('#pc-parts-btns');
  const readout = host.querySelector('#pc-readout');
  const flowBtn = host.querySelector('#pc-flow-btn');
  const flowOrder = ['ssd', 'ram', 'cpu', 'gpu'];

  const draw = () => {
    const pal = themeColors();
    const faces = [];
    // Przezroczysta obudowa referencyjna
    for (const f of makeBoxFaces(0, -2, 0, 56, 86, 74, '#64748b')) {
      faces.push({ ...f, alpha: 0.08, edgeColor: pal.muted });
    }
    for (const part of parts) {
      const active = part.id === state.selected;
      const [x, y, z, sx, sy, sz] = part.box;
      const partFaces = makeBoxFaces(
        x, y, z, sx, sy, sz,
        active ? (pal.warm === '#fbbf24' ? '#d97706' : '#b45309') : part.color,
        active ? part.label.split(' ')[0] : ''
      );
      partFaces.forEach((pf) => faces.push({ ...pf, highlight: active, alpha: active ? 0.98 : 0.72 }));
    }
    render3DScene(canvas, faces, state.rx, state.ry, 1.5);

    const cur = parts.find((p) => p.id === state.selected) || parts[0];
    readout.innerHTML = `<strong>${cur.label}</strong> (${cur.stage}): ${cur.role}`;
  };

  const syncButtons = () => {
    btnsHost.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.part === state.selected));
    });
  };

  parts.forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'viz-btn';
    b.dataset.part = p.id;
    b.textContent = p.label;
    b.setAttribute('aria-pressed', String(p.id === state.selected));
    b.addEventListener('click', () => {
      state.flowOn = false;
      flowBtn.setAttribute('aria-pressed', 'false');
      state.selected = p.id;
      syncButtons();
      draw();
      recordVizActivity('pc3d');
    });
    btnsHost.append(b);
  });

  let flowTimer = null;
  const stopFlow = () => {
    if (flowTimer) { clearInterval(flowTimer); flowTimer = null; }
    state.flowOn = false;
    flowBtn.setAttribute('aria-pressed', 'false');
    flowBtn.textContent = 'Pokaż przepływ danych';
  };

  flowBtn.addEventListener('click', () => {
    if (state.flowOn) {
      stopFlow();
      return;
    }
    if (isMotionBlocked()) {
      // W trybie skupienia SPE przełącz o jeden krok bez automatycznej pętli
      state.flowStep = (state.flowStep + 1) % flowOrder.length;
      state.selected = flowOrder[state.flowStep];
      syncButtons();
      draw();
      return;
    }
    state.flowOn = true;
    flowBtn.setAttribute('aria-pressed', 'true');
    flowBtn.textContent = 'Pauza przepływu';
    flowTimer = setInterval(() => {
      if (isMotionBlocked()) { stopFlow(); return; }
      state.flowStep = (state.flowStep + 1) % flowOrder.length;
      state.selected = flowOrder[state.flowStep];
      syncButtons();
      draw();
    }, 1200);
    recordVizActivity('pc3d');
  });

  host.querySelector('#pc-reset-btn').addEventListener('click', () => {
    stopFlow();
    state.rx = 0.25;
    state.ry = -0.68;
    state.selected = 'cpu';
    syncButtons();
    draw();
  });

  draw();
  const detach = attach3DInteraction(canvas, state, draw);
  return () => {
    stopFlow();
    detach();
  };
}

// =========================================================================
// 3A. DYNAMICZNE WYKRESY NA ŻYWO + FORMUŁY EXCEL 2016
// =========================================================================
function mountLiveCharts(host) {
  const rows = [
    { name: 'Dekoracje', val: 180 },
    { name: 'Poczęstunek', val: 320 },
    { name: 'Nagłośnienie', val: 240 },
    { name: 'Zdjęcia', val: 140 },
  ];
  let chartType = 'bar';

  host.innerHTML = `<section class="viz-panel" aria-label="Dynamiczny wykres na żywo z formułami Excela">
    <div class="viz-head">
      <div>
        <h3>Dynamiczny wykres na żywo (Excel 2016 PL)</h3>
        <p class="viz-subtitle">Przesuwaj kwoty wydatków i obserwuj natychmiastową aktualizację wykresu oraz polskich formuł arkusza.</p>
      </div>
      <div class="viz-btn-row" role="group" aria-label="Typ wykresu">
        <button type="button" class="viz-btn" data-chart="bar" aria-pressed="true">Wykres słupkowy</button>
        <button type="button" class="viz-btn" data-chart="pie" aria-pressed="false">Wykres kołowy</button>
      </div>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <svg class="viz-svg-stage" viewBox="0 0 460 300" role="img" aria-label="Dynamiczny wykres kategorii wydatków"></svg>
      </div>
      <div class="viz-controls">
        <div id="chart-sliders" class="viz-controls" style="gap:8px"></div>
        <div class="viz-formula-box" id="chart-formulas" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>`;

  const svg = host.querySelector('.viz-svg-stage');
  const slidersHost = host.querySelector('#chart-sliders');
  const formulasEl = host.querySelector('#chart-formulas');

  const drawChart = () => {
    const pal = themeColors();
    const seriesColors = [pal.accent, pal.teal, pal.warm, pal.stroke];
    const total = rows.reduce((s, r) => s + r.val, 0);
    const avg = Math.round(total / rows.length);
    const maxVal = Math.max(...rows.map((r) => r.val), 1);

    formulasEl.innerHTML = `<span><code>=SUMA(B2:B5)</code> → <strong>${total} zł</strong></span>
      <span><code>=ŚREDNIA(B2:B5)</code> → <strong>${avg} zł</strong></span>
      <span><code>=MAKS(B2:B5)</code> → <strong>${maxVal} zł</strong></span>`;

    if (chartType === 'bar') {
      const top = 28, bottom = 248, left = 46, right = 440;
      const chartH = bottom - top;
      const barW = 64, gap = 28;
      let inner = `<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="${pal.stroke}" stroke-width="2" />`;
      inner += `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${pal.stroke}" stroke-width="2" />`;
      rows.forEach((r, idx) => {
        const h = Math.max(8, (r.val / Math.max(maxVal, 400)) * (chartH - 18));
        const x = left + 22 + idx * (barW + gap);
        const y = bottom - h;
        inner += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="${seriesColors[idx]}" />`;
        inner += `<text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" font-size="13" font-weight="700" fill="${pal.ink}">${r.val} zł</text>`;
        inner += `<text x="${x + barW / 2}" y="${bottom + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${pal.muted}">${r.name}</text>`;
      });
      svg.innerHTML = inner;
    } else {
      const cx = 155, cy = 150, radius = 104;
      let startAngle = -Math.PI / 2;
      let inner = '';
      rows.forEach((r, idx) => {
        const frac = total > 0 ? r.val / total : 0.25;
        const angle = frac * Math.PI * 2;
        const endAngle = startAngle + angle;
        const x1 = cx + radius * Math.cos(startAngle);
        const y1 = cy + radius * Math.sin(startAngle);
        const x2 = cx + radius * Math.cos(endAngle);
        const y2 = cy + radius * Math.sin(endAngle);
        const large = angle > Math.PI ? 1 : 0;
        inner += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${seriesColors[idx]}" stroke="${pal.bg}" stroke-width="2" />`;
        const ly = 72 + idx * 46;
        const pct = Math.round(frac * 100);
        inner += `<rect x="288" y="${ly}" width="16" height="16" rx="4" fill="${seriesColors[idx]}" />`;
        inner += `<text x="312" y="${ly + 13}" font-size="13" font-weight="700" fill="${pal.ink}">${r.name}: ${pct}% (${r.val} zł)</text>`;
        startAngle = endAngle;
      });
      svg.innerHTML = inner;
    }
  };

  rows.forEach((r, idx) => {
    const box = document.createElement('div');
    box.className = 'viz-slider-row';
    const head = document.createElement('label');
    head.className = 'viz-slider-head';
    head.htmlFor = `chart-row-${idx}`;
    const out = document.createElement('output');
    out.textContent = `${r.val} zł`;
    head.append(document.createTextNode(r.name), out);

    const input = document.createElement('input');
    input.type = 'range';
    input.id = `chart-row-${idx}`;
    input.min = '40';
    input.max = '400';
    input.step = '10';
    input.value = String(r.val);
    input.addEventListener('input', () => {
      r.val = Number(input.value);
      out.textContent = `${r.val} zł`;
      drawChart();
      recordVizActivity('charts');
    });
    box.append(head, input);
    slidersHost.append(box);
  });

  host.querySelectorAll('[data-chart]').forEach((b) => {
    b.addEventListener('click', () => {
      chartType = b.dataset.chart;
      host.querySelectorAll('[data-chart]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      drawChart();
      recordVizActivity('charts');
    });
  });

  const obs = new MutationObserver(drawChart);
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  drawChart();
  return () => obs.disconnect();
}

// =========================================================================
// 3B. WIZUALIZATOR ALGORYTMÓW PYTHON (sortowanie / wyszukiwanie)
// =========================================================================
function mountAlgoViz(host, mode) {
  const isSearch = mode === 'algoSearch';
  let arr = isSearch ? [4, 2, 7, 9, 5, 8] : [7, 3, 6, 2, 5, 4];
  let target = 9;
  let i = 0, j = isSearch ? 0 : 1, minIdx = 0;
  let comparisons = 0;
  let finished = false;
  let foundIdx = -1;
  let playing = false;
  let timer = null;

  host.innerHTML = `<section class="viz-panel" aria-label="Wizualizator algorytmu krok po kroku">
    <div class="viz-head">
      <div>
        <h3>${isSearch ? 'Wyszukiwanie liniowe (animacja kroków)' : 'Sortowanie przez wybór (animacja kroków)'}</h3>
        <p class="viz-subtitle">${isSearch ? 'Prześledź pętlę for sprawdzającą elementy od indeksu 0 aż do znalezienia szukanej wartości.' : 'Obserwuj indeks minimum i zamianę elementów w kolejnych przejściach pętli.'}</p>
      </div>
      <span class="viz-badge">Algorytm na żywo</span>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <svg class="viz-svg-stage" viewBox="0 0 460 280" role="img" aria-label="Słupkowy wykres tablicy algorytmu"></svg>
      </div>
      <div class="viz-controls">
        <div class="viz-btn-row">
          <button type="button" class="viz-btn" id="algo-step">Następny krok</button>
          <button type="button" class="viz-btn" id="algo-play" aria-pressed="false">Start</button>
          <button type="button" class="viz-btn" id="algo-shuffle">Losuj liczby</button>
          <button type="button" class="viz-btn" id="algo-reset">Reset</button>
        </div>
        <div class="viz-readout" id="algo-readout" role="status" aria-live="polite"></div>
      </div>
    </div>
  </section>`;

  const svg = host.querySelector('.viz-svg-stage');
  const readout = host.querySelector('#algo-readout');
  const playBtn = host.querySelector('#algo-play');

  const stopPlay = () => {
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    playBtn.setAttribute('aria-pressed', 'false');
    playBtn.textContent = 'Start';
  };

  const drawBars = (msg = '') => {
    const pal = themeColors();
    const maxV = Math.max(...arr, 10);
    const bottom = 232, barW = 48, gap = 18, left = 40;
    let out = `<line x1="${left - 10}" y1="${bottom}" x2="430" y2="${bottom}" stroke="${pal.stroke}" stroke-width="2" />`;
    arr.forEach((v, idx) => {
      const h = (v / maxV) * 165;
      const x = left + idx * (barW + gap);
      const y = bottom - h;
      let fill = pal.stroke;
      if (isSearch) {
        if (idx === foundIdx) fill = pal.teal;
        else if (idx === j && !finished) fill = pal.warm;
        else if (idx < j) fill = pal.muted;
      } else {
        if (finished || idx < i) fill = pal.teal;
        else if (idx === minIdx) fill = pal.warm;
        else if (idx === j) fill = pal.accent;
      }
      out += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="6" fill="${fill}" />`;
      out += `<text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" font-size="14" font-weight="800" fill="${pal.ink}">${v}</text>`;
      out += `<text x="${x + barW / 2}" y="${bottom + 20}" text-anchor="middle" font-size="12" font-weight="600" fill="${pal.muted}">[${idx}]</text>`;
    });
    svg.innerHTML = out;
    readout.innerHTML = msg || (isSearch
      ? `Szukana wartość: <strong>${target}</strong>. Porównania: <strong>${comparisons}</strong>.`
      : `Krok: <strong>i=${i}</strong>, minimum <strong>najm=${minIdx}</strong> (wartość ${arr[minIdx]}). Porównania: <strong>${comparisons}</strong>.`);
  };

  const doStep = () => {
    if (finished) { stopPlay(); return; }
    if (isSearch) {
      if (j >= arr.length) {
        finished = true;
        stopPlay();
        drawBars(`Zakończono: wartość <strong>${target}</strong> nie występuje na liście (wynik -1).`);
        return;
      }
      comparisons++;
      if (arr[j] === target) {
        foundIdx = j;
        finished = true;
        stopPlay();
        drawBars(`Znaleziono <strong>${target}</strong> pod indeksem <strong>${j}</strong> po ${comparisons} porównaniach.`);
        recordVizActivity(mode);
        return;
      }
      const prev = j++;
      drawBars(`Sprawdzono indeks <strong>${prev}</strong> (${arr[prev]} != ${target}). Porównania: <strong>${comparisons}</strong>.`);
    } else {
      if (i >= arr.length - 1) {
        finished = true;
        stopPlay();
        drawBars(`Posortowano całą tablicę po <strong>${comparisons}</strong> porównaniach: [${arr.join(', ')}].`);
        recordVizActivity(mode);
        return;
      }
      comparisons++;
      let note = `Porównuję lista[${j}] (${arr[j]}) z minimum lista[${minIdx}] (${arr[minIdx]}).`;
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        note = `Nowe minimum pod indeksem <strong>${minIdx}</strong> (${arr[minIdx]}).`;
      }
      j++;
      if (j >= arr.length) {
        if (minIdx !== i) {
          const tmp = arr[i]; arr[i] = arr[minIdx]; arr[minIdx] = tmp;
          note = `Zamieniono indeks <strong>${i}</strong> z minimum <strong>${minIdx}</strong>.`;
        }
        i++;
        minIdx = i;
        j = i + 1;
        if (i >= arr.length - 1) {
          finished = true;
          stopPlay();
          note = `Posortowano tablicę: <strong>[${arr.join(', ')}]</strong> (${comparisons} porównań).`;
          recordVizActivity(mode);
        }
      }
      drawBars(`${note} Porównania: <strong>${comparisons}</strong>.`);
    }
  };

  const reset = (shuffle = false) => {
    stopPlay();
    if (shuffle) {
      arr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 9) + 1);
      if (isSearch) target = arr[Math.floor(Math.random() * arr.length)];
    } else {
      arr = isSearch ? [4, 2, 7, 9, 5, 8] : [7, 3, 6, 2, 5, 4];
      target = 9;
    }
    i = 0; j = isSearch ? 0 : 1; minIdx = 0; comparisons = 0; finished = false; foundIdx = -1;
    drawBars();
  };

  host.querySelector('#algo-step').addEventListener('click', () => { stopPlay(); doStep(); recordVizActivity(mode); });
  host.querySelector('#algo-shuffle').addEventListener('click', () => reset(true));
  host.querySelector('#algo-reset').addEventListener('click', () => reset(false));
  playBtn.addEventListener('click', () => {
    if (playing) { stopPlay(); return; }
    if (finished) reset(false);
    if (isMotionBlocked()) { doStep(); return; }
    playing = true;
    playBtn.setAttribute('aria-pressed', 'true');
    playBtn.textContent = 'Pauza';
    timer = setInterval(() => {
      if (isMotionBlocked()) { stopPlay(); return; }
      doStep();
    }, 650);
    recordVizActivity(mode);
  });

  const obs = new MutationObserver(() => drawBars());
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  drawBars();
  return () => { stopPlay(); obs.disconnect(); };
}

// =========================================================================
// 4A. PRZEKRÓJ SIECI LAN / INTERNET (topic-4-2-1, topic-7-1-2)
// =========================================================================
function mountNetworkViz(host) {
  let internetConnected = true;
  let activePath = 'idle'; // 'lan' | 'www-ok' | 'www-fail'
  let packetT = 0;
  let animTimer = null;

  host.innerHTML = `<section class="viz-panel" aria-label="Interaktywny schemat sieci LAN i Internet">
    <div class="viz-head">
      <div>
        <h3>Przekrój trasy danych: Sieć lokalna (LAN) vs Internet</h3>
        <p class="viz-subtitle">Przetestuj, dokąd dociera pakiet danych z laptopa i co nadal działa po odłączeniu kabla do Internetu.</p>
      </div>
      <span class="viz-badge">Sieci na żywo</span>
    </div>
    <div class="viz-stage">
      <div class="viz-canvas-wrap">
        <svg class="viz-svg-stage" viewBox="0 0 480 260" role="img" aria-label="Schemat połączeń: Laptop, Punkt Wi-Fi, Drukarka LAN, Router i Serwer WWW"></svg>
      </div>
      <div class="viz-controls">
        <div class="viz-btn-row">
          <button type="button" class="viz-btn" id="net-lan-btn">Wyślij plik do drukarki LAN</button>
          <button type="button" class="viz-btn" id="net-www-btn">Otwórz stronę WWW</button>
        </div>
        <label class="viz-check-row" style="cursor:pointer">
          <span class="viz-check-label">
            <input type="checkbox" id="net-cable-off">
            <span>Odepnij kabel do Internetu (zostaw LAN)</span>
          </span>
        </label>
        <div class="viz-readout" id="net-readout" role="status" aria-live="polite">
          Wybierz czynność, aby wysłać pakiet danych z laptopa.
        </div>
      </div>
    </div>
  </section>`;

  const svg = host.querySelector('.viz-svg-stage');
  const readout = host.querySelector('#net-readout');

  const draw = () => {
    const pal = themeColors();
    const linkColor = internetConnected ? pal.accent : '#dc2626';
    let inner = `
      <line x1="85" y1="130" x2="210" y2="130" stroke="${pal.teal}" stroke-width="4" stroke-dasharray="6 4" />
      <line x1="210" y1="130" x2="210" y2="205" stroke="${pal.teal}" stroke-width="4" />
      <line x1="210" y1="130" x2="325" y2="130" stroke="${pal.accent}" stroke-width="4" />
      <line x1="325" y1="130" x2="420" y2="65" stroke="${linkColor}" stroke-width="4" ${internetConnected ? '' : 'stroke-dasharray="5 5"'} />

      <g>
        <rect x="25" y="102" width="76" height="54" rx="10" fill="${pal.bg}" stroke="${pal.ink}" stroke-width="2" />
        <text x="63" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="${pal.ink}">Laptop</text>

        <rect x="160" y="98" width="100" height="60" rx="10" fill="${pal.bg}" stroke="${pal.teal}" stroke-width="2" />
        <text x="210" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="${pal.ink}">Wi-Fi /</text>
        <text x="210" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="${pal.ink}">Przełącznik</text>

        <rect x="155" y="196" width="110" height="46" rx="10" fill="${pal.bg}" stroke="${pal.teal}" stroke-width="2" />
        <text x="210" y="224" text-anchor="middle" font-size="12.5" font-weight="700" fill="${pal.ink}">Drukarka LAN</text>

        <rect x="288" y="102" width="76" height="54" rx="10" fill="${pal.bg}" stroke="${pal.accent}" stroke-width="2" />
        <text x="326" y="133" text-anchor="middle" font-size="13" font-weight="700" fill="${pal.ink}">Router</text>

        <rect x="378" y="34" width="88" height="56" rx="10" fill="${pal.bg}" stroke="${linkColor}" stroke-width="2" />
        <text x="422" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="${pal.ink}">Serwer WWW</text>
        <text x="422" y="76" text-anchor="middle" font-size="11" fill="${pal.muted}">${internetConnected ? '(Internet OK)' : '(Odłączony)'}</text>
      </g>`;

    if (!internetConnected) {
      inner += `<text x="375" y="114" font-size="16" font-weight="800" fill="#dc2626">X</text>`;
    }

    if (activePath !== 'idle') {
      let pts = [[85, 130], [210, 130], [210, 205]];
      if (activePath === 'www-ok') pts = [[85, 130], [210, 130], [326, 130], [422, 62]];
      else if (activePath === 'www-fail') pts = [[85, 130], [210, 130], [326, 130], [362, 104]];
      const segs = pts.length - 1;
      const clamped = Math.min(0.999, Math.max(0, packetT)) * segs;
      const segIdx = Math.floor(clamped);
      const localT = clamped - segIdx;
      const px = pts[segIdx][0] + (pts[segIdx + 1][0] - pts[segIdx][0]) * localT;
      const py = pts[segIdx][1] + (pts[segIdx + 1][1] - pts[segIdx][1]) * localT;
      const dotColor = activePath === 'www-fail' ? '#dc2626' : pal.warm;
      inner += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="9" fill="${dotColor}" stroke="${pal.bg}" stroke-width="2" />`;
    }
    svg.innerHTML = inner;
  };

  const launch = (kind, msg) => {
    if (animTimer) { clearInterval(animTimer); animTimer = null; }
    activePath = kind;
    packetT = 0;
    readout.innerHTML = msg;
    if (isMotionBlocked()) {
      packetT = 0.99;
      draw();
      return;
    }
    animTimer = setInterval(() => {
      packetT += 0.06;
      if (packetT >= 0.99) {
        packetT = 0.99;
        clearInterval(animTimer);
        animTimer = null;
      }
      draw();
    }, 35);
    recordVizActivity('network');
  };

  host.querySelector('#net-lan-btn').addEventListener('click', () => {
    launch('lan', '<strong>Trasa lokalna (LAN):</strong> Laptop -> Wi-Fi / Przełącznik -> Drukarka LAN. Drukowanie działa nawet bez Internetu.');
  });
  host.querySelector('#net-www-btn').addEventListener('click', () => {
    if (internetConnected) {
      launch('www-ok', '<strong>Trasa do Internetu:</strong> Laptop -> Wi-Fi -> Router -> Internet -> Serwer WWW. Strona otwiera się poprawnie.');
    } else {
      launch('www-fail', '<strong>Brak wyjścia poza router:</strong> Sieć Wi-Fi i LAN nadal działają, ale kabel do Internetu jest odpięty. Serwer WWW nie odpowiada.');
    }
  });
  host.querySelector('#net-cable-off').addEventListener('change', (e) => {
    internetConnected = !e.target.checked;
    activePath = 'idle';
    readout.innerHTML = internetConnected
      ? 'Połączenie z Internetem przywrócone. Obie trasy są otwarte.'
      : 'Odpięto kabel do Internetu. Sprawdź, czy działa drukarka LAN oraz czy otworzy się strona WWW.';
    draw();
    recordVizActivity('network');
  });

  const obs = new MutationObserver(draw);
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  draw();
  return () => {
    if (animTimer) clearInterval(animTimer);
    obs.disconnect();
  };
}

// =========================================================================
// 4B. KARTY BINARNE 8-4-2-1 (topic-7-1-1)
// =========================================================================
function mountBinaryViz(host) {
  let eightBit = false;
  let bits = [1, 0, 1, 1]; // domyślnie 11 (8+2+1)
  let target = 13;
  let solvedCount = Number(readVizStore().binarySolved || 0);

  host.innerHTML = `<section class="viz-panel" aria-label="Interaktywne karty binarne 8-4-2-1">
    <div class="viz-head">
      <div>
        <h3>Klikalne karty binarne</h3>
        <p class="viz-subtitle">Odkrywaj (1) i zakrywaj (0) karty z kropkami, aby zamieniać liczby między systemem dwójkowym i dziesiętnym.</p>
      </div>
      <div class="viz-btn-row">
        <button type="button" class="viz-btn" id="bin-mode-btn" aria-pressed="false">Tryb 8 bitów (1 bajt)</button>
        <button type="button" class="viz-btn" id="bin-new-task">Nowe wyzwanie</button>
      </div>
    </div>
    <div id="bin-cards" class="viz-binary-grid" role="group" aria-label="Karty pozycji binarnych"></div>
    <div class="viz-readout" id="bin-readout" style="margin-top:12px" role="status" aria-live="polite"></div>
  </section>`;

  const cardsHost = host.querySelector('#bin-cards');
  const readout = host.querySelector('#bin-readout');
  const modeBtn = host.querySelector('#bin-mode-btn');

  const weights = () => (eightBit ? [128, 64, 32, 16, 8, 4, 2, 1] : [8, 4, 2, 1]);

  const dotSvg = (w, active, pal) => {
    const count = Math.min(w, 8);
    const cols = count <= 2 ? count : count <= 4 ? 2 : 4;
    let dots = '';
    for (let i = 0; i < count; i++) {
      const cx = 14 + (i % cols) * 14;
      const cy = 12 + Math.floor(i / cols) * 14;
      dots += `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${active ? pal.accent : pal.line || '#cbd5e1'}" />`;
    }
    const extra = w > 8 ? `<text x="35" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="${pal.muted}">${w} pkt</text>` : '';
    return `<svg width="70" height="46" viewBox="0 0 70 46" aria-hidden="true">${dots}${extra}</svg>`;
  };

  const render = () => {
    const pal = themeColors();
    const ws = weights();
    cardsHost.innerHTML = '';
    ws.forEach((w, idx) => {
      const on = bits[idx] === 1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'viz-bit-card';
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', `Karta ${w}: stan ${on ? '1 (odkryta)' : '0 (zakryta)'}`);
      btn.innerHTML = `<span class="viz-bit-val">${w}</span>${dotSvg(w, on, pal)}<span class="viz-bit-digit">${on ? '1' : '0'}</span>`;
      btn.addEventListener('click', () => {
        bits[idx] = bits[idx] ? 0 : 1;
        const val = ws.reduce((sum, wt, i) => sum + (bits[i] ? wt : 0), 0);
        if (val === target) {
          solvedCount++;
          recordVizActivity('binary', { binarySolved: solvedCount });
        } else {
          recordVizActivity('binary');
        }
        render();
      });
      cardsHost.append(btn);
    });

    const sumParts = ws.filter((_, i) => bits[i] === 1);
    const total = sumParts.reduce((a, b) => a + b, 0);
    const binStr = bits.join('');
    const hit = total === target;
    readout.innerHTML = `Kod binarny: <strong>${binStr}₂</strong> = ${sumParts.length ? sumParts.join(' + ') : '0'} = <strong>${total}</strong>. Wyzwanie: ułóż liczbę <strong>${target}</strong> ${hit ? '(Ułożono poprawnie!)' : '(klikaj karty powyżej).'}`;
  };

  modeBtn.addEventListener('click', () => {
    eightBit = !eightBit;
    modeBtn.setAttribute('aria-pressed', String(eightBit));
    bits = eightBit ? [0, 0, 0, 0, ...bits.slice(-4)] : bits.slice(-4);
    target = eightBit ? Math.floor(Math.random() * 200) + 16 : Math.floor(Math.random() * 14) + 1;
    render();
  });

  host.querySelector('#bin-new-task').addEventListener('click', () => {
    const max = eightBit ? 255 : 15;
    let next = Math.floor(Math.random() * max) + 1;
    const current = weights().reduce((s, w, i) => s + (bits[i] ? w : 0), 0);
    if (next === current) next = (next % max) + 1;
    target = next;
    render();
  });

  const obs = new MutationObserver(render);
  obs.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  render();
  return () => obs.disconnect();
}

export function mountInteractiveVisual(itemId, host) {
  if (!host) return undefined;
  const kind = TOPIC_MAP[itemId];
  if (!kind) {
    host.innerHTML = '';
    return undefined;
  }
  if (kind === 'cad3d') return mountCad3D(host);
  if (kind === 'layers3d') return mountLayers3D(host);
  if (kind === 'pc3d') return mountPc3D(host);
  if (kind === 'charts') return mountLiveCharts(host);
  if (kind === 'algoSort' || kind === 'algoSearch') return mountAlgoViz(host, kind);
  if (kind === 'network') return mountNetworkViz(host);
  if (kind === 'binary') return mountBinaryViz(host);
  return undefined;
}
