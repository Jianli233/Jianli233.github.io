/* ═══════════════════════════════════════════════════════════
   SPACE 3D · 立体胶片卷（光影）/ 作品展示台（作品）/ 封面墙（番剧）
   只在对应视图初始化；<760px 或 prefers-reduced-motion 降级为 2D 横向条。
   ═══════════════════════════════════════════════════════════ */

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const pad2 = (value) => String(value).padStart(2, '0');
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const flatPreference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce), (forced-colors: active), (prefers-contrast: more), (width < 760px)');
const flatMode = () => flatPreference?.matches ?? true;
const watchVisible = (node, callback) => {
  if (typeof IntersectionObserver !== 'function') { callback(true); return null; }
  const observer = new IntersectionObserver((entries) => {
    const last = entries[entries.length - 1];
    callback(Boolean(last && last.isIntersecting));
  }, { threshold: 0.02 });
  observer.observe(node);
  return observer;
};
const svgArrow = (direction) => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${direction === 'left' ? 'M14.5 6 8.5 12l6 6' : 'M9.5 6l6 6-6 6'}"/></svg>`;

/* ── 1. 光影页：立体胶片卷 ─────────────────────────────── */
export function film3dSection({ photoGroups, photoById, assetUrl }) {
  const picked = photoGroups.slice(0, 12);
  const total = picked.length;
  if (!total) return '';
  const frames = picked.map((group, index) => {
    const photo = photoById.get((group.preview && group.preview[0]) || (group.items && group.items[0]));
    if (!photo) return '';
    const side = index % 2 === 0 ? -1 : 1;
    return `<button class="film3d-frame" type="button" data-group-id="${esc(group.id)}" data-title="${esc(group.title)}" aria-label="打开《${esc(group.title)}》，这一组共 ${group.items.length} 张" style="--i:${index};--side:${side}">
      <span class="film3d-photo"><img src="${esc(assetUrl(photo.image))}" alt="" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async" /></span>
      <span class="film3d-cap"><i>${pad2(index + 1)}</i><b>${esc(group.title)}</b><em>${esc(group.tag)}</em></span>
    </button>`;
  }).join('');
  return `<section class="space3d film3d" id="film3d" data-space="film" aria-labelledby="film3dTitle">
    <div class="space3d-head">
      <div>
        <div class="section-kicker">3D FILM REEL · 立体胶片卷</div>
        <h2 class="space3d-title" id="film3dTitle">沿着胶片，<em>走进光影里。</em></h2>
      </div>
      <div class="film3d-readout">
        <span class="film3d-roll" id="film3dRoll">ROLL 01 / ${pad2(total)}</span>
        <b id="film3dNow">${esc(picked[0].title)}</b>
      </div>
    </div>
    <div class="film3d-viewport" id="film3dViewport" role="group" aria-label="立体胶片卷：往下滚动会让胶卷沿 Z 轴推进，点任意画框打开那一组光影">
      <div class="film3d-camera" id="film3dCamera"><div class="film3d-track" id="film3dTrack">${frames}</div></div>
      <span class="film3d-perf film3d-perf-l" aria-hidden="true"></span>
      <span class="film3d-perf film3d-perf-r" aria-hidden="true"></span>
    </div>
    <p class="space3d-hint"><span class="hint-3d">往下滚动，胶卷会沿 Z 轴带你穿过 ${total} 组画框；移动指针偏转视角，点画框打开整组光影。</span><span class="hint-flat">左右滑动翻看胶片画框，点任意一帧打开整组光影（${photoGroups.length} 组 · 共 ${photoById.size} 张）。</span></p>
  </section>`;
}

/* ── 2. 作品页：3D 档案盒展示台 ────────────────────────── */
export function stage3dSection({ projects, assetUrl, previewUrl }) {
  if (!projects.length) return '';
  const tabs = projects.map((item, index) => `<button class="stage3d-tab${index === 0 ? ' is-active' : ''}" type="button" role="tab" id="stageTab${index}" aria-selected="${index === 0}" aria-controls="stage3dViewport" data-stage-to="${index}" tabindex="${index === 0 ? 0 : -1}"><i>${esc(item.index)}</i><span>${esc(item.title)}</span></button>`).join('');
  const cases = projects.map((item, index) => {
    const shot = Array.isArray(item.screenshots) ? item.screenshots[0] : null;
    return `<div class="stage3d-case${index === 0 ? ' is-front' : ''}" data-stage-case="${index}" style="--i:${index}">
      <div class="case-rig">
        <div class="case-face case-front">
          <img src="${esc(previewUrl(item.cover))}" data-fallback="${esc(assetUrl(item.cover))}" alt="${esc(item.title)}真实界面封面" width="${shot?.width || 960}" height="${shot?.height || 600}" loading="lazy" decoding="async" />
          <span class="case-front-no">${esc(item.index)}</span>
          <span class="case-front-type">${esc(item.type)}</span>
          <span class="case-front-name">${esc(item.title)}</span>
          <button class="case-hit" type="button" data-project-id="${esc(item.id)}" aria-label="打开《${esc(item.title)}》作品档案"></button>
        </div>
        <div class="case-face case-back" aria-hidden="true">
          <span class="case-back-kicker">PROJECT ARCHIVE · ${esc(item.index)}</span>
          <b>${esc(item.title)}</b>
          <em>${esc(item.type)} · ${esc(item.role)}</em>
          <span class="case-back-stack">${(item.stack || []).map(esc).join(' / ')}</span>
          <span class="case-back-stamp">JIANLI · ARCHIVE</span>
        </div>
        <div class="case-face case-edge case-edge-right" aria-hidden="true"></div>
        <div class="case-face case-edge case-edge-left" aria-hidden="true"></div>
        <div class="case-face case-edge case-edge-top" aria-hidden="true"></div>
        <div class="case-face case-edge case-edge-bottom" aria-hidden="true"></div>
      </div>
    </div>`;
  }).join('');
  const caps = projects.map((item, index) => `<div class="stage3d-cap${index === 0 ? ' is-active' : ''}" data-cap="${index}"${index === 0 ? '' : ' hidden'}>
      <span class="stage3d-cap-index">${esc(item.index)}</span>
      <div class="stage3d-cap-copy"><b>${esc(item.title)}</b><small>${esc(item.type)} · ${esc(item.role)}</small><p>${esc(item.short)}</p></div>
      <div class="stage3d-cap-stack">${(item.stack || []).map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
      <button class="stage3d-open" type="button" data-project-id="${esc(item.id)}">查看档案 <span aria-hidden="true">↗</span></button>
    </div>`).join('');
  return `<section class="space3d stage3d" id="stage3d" data-space="stage" aria-labelledby="stage3dTitle">
    <div class="space3d-head">
      <div>
        <div class="section-kicker">3D DISPLAY CASE · 立体作品展示台</div>
        <h2 class="space3d-title" id="stage3dTitle">把作品立起来，<em>转个角度看。</em></h2>
      </div>
      <div class="stage3d-tabs" role="tablist" aria-label="切换展示台上的作品">${tabs}</div>
    </div>
    <div class="stage3d-viewport" id="stage3dViewport" role="tabpanel" aria-labelledby="stageTab0">
      <div class="stage3d-shelf" aria-hidden="true"></div>
      <div class="stage3d-world" id="stage3dWorld">${cases}</div>
    </div>
    <div class="stage3d-caption" id="stage3dCaption" aria-live="polite">${caps}</div>
    <p class="space3d-hint"><span class="hint-3d">${projects.length} 只立体档案盒立在转台上：移动指针偏转视角，点侧面档案盒或上方标签把它转到正面，点正面打开作品档案。</span><span class="hint-flat">左右滑动翻看 ${projects.length} 只作品档案盒，点封面打开作品档案。</span></p>
  </section>`;
}

/* ── 3. 番剧页：3D 封面墙 ──────────────────────────────── */
export function wall3dSection({ list, assetUrl }) {
  const items = list.slice(0, 12);
  const n = items.length;
  if (!n) return '';
  const covers = items.map((item, index) => `<button class="wall3d-item" type="button" data-wall-index="${index}" data-anime-id="${esc(item.id)}" data-action="${item.action}" aria-haspopup="dialog" data-title="${esc(item.title)}" style="--k:${index}" aria-label="《${esc(item.title)}》：${index === 0 || flatMode() ? item.action : '转到正面'}">
      <span class="wall3d-cover"><img src="${esc(assetUrl(item.cover))}" alt="" width="${item.coverWidth || 460}" height="${item.coverHeight || 647}" loading="lazy" decoding="async" /></span>
      <span class="wall3d-no">${pad2(index + 1)}</span>
    </button>`).join('');
  const caps = items.map((item, index) => `<div class="wall3d-cap${index === 0 ? ' is-active' : ''}" data-cap="${index}"${index === 0 ? '' : ' hidden'}>
      <div class="wall3d-cap-meta"><span>${pad2(index + 1)} / ${pad2(n)}</span><i></i><span>${esc(item.year)}</span><i></i><span>${esc(item.format)}</span><i></i><span>${esc(item.groupShort || item.group)}</span></div>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.note)}</p>
      <button class="wall3d-read" type="button" data-anime-id="${esc(item.id)}" data-action="${item.action}" aria-haspopup="dialog">${item.action} <span aria-hidden="true">↗</span></button>
    </div>`).join('');
  const radius = Math.max(250, Math.round((n * 212) / (2 * Math.PI)));
  const scope = n < list.length ? `前 ${n} 部上墙 · 当前筛选共 ${list.length} 部` : `${n} 部上墙 · 当前筛选共 ${list.length} 部`;
  return `<section class="space3d wall3d" id="wall3d" data-space="wall" aria-labelledby="wall3dTitle">
    <div class="space3d-head">
      <div>
        <div class="section-kicker">3D COVER WALL · 立体封面墙</div>
        <h2 class="space3d-title" id="wall3dTitle">把片单围成一圈，<em>让封面自己转。</em></h2>
      </div>
      <div class="wall3d-ctl">
        <button class="wall3d-btn" type="button" id="wall3dPrev" aria-label="上一部">${svgArrow('left')}</button>
        <span class="wall3d-count" id="wall3dCount">01 / ${pad2(n)}</span>
        <button class="wall3d-btn" type="button" id="wall3dNext" aria-label="下一部">${svgArrow('right')}</button>
      </div>
    </div>
    <div class="wall3d-viewport" id="wall3dViewport" role="group" aria-label="立体番剧封面墙：拖动、点击两侧封面或按左右方向键旋转，点击正面封面阅读原文或短评">
      <div class="wall3d-ring" id="wall3dRing" style="--n:${n};--step:${(360 / n).toFixed(3)};--r:${radius}px">${covers}</div>
      <span class="wall3d-floor" aria-hidden="true"></span>
    </div>
    <div class="wall3d-foot">
      <div class="wall3d-caps" id="wall3dCaps" aria-live="polite">${caps}</div>
      <div class="wall3d-side">
        <span class="wall3d-meta-count">${scope}</span>
        <p class="space3d-hint"><span class="hint-3d">拖动封面墙、按 ← → 或点两侧封面旋转；点正面封面读原文或短评。悬停、聚焦或拖动时暂停自动旋转。</span><span class="hint-flat">左右滑动翻看封面，点封面读原文或短评。</span></p>
      </div>
    </div>
  </section>`;
}

/* ── 胶片卷逻辑 ─────────────────────────────────────────── */
function initFilm(root) {
  const viewport = root.querySelector('#film3dViewport');
  const camera = root.querySelector('#film3dCamera');
  const track = root.querySelector('#film3dTrack');
  const frames = [...root.querySelectorAll('.film3d-frame')];
  const roll = root.querySelector('#film3dRoll');
  const nowNode = root.querySelector('#film3dNow');
  const n = frames.length;
  if (!viewport || !camera || !track || !n) return null;
  if (flatMode()) { root.classList.add('is-flat'); return null; }
  root.classList.add('is-live');
  const SPACING = 330;
  let visible = false, raf = 0, cur = 0, target = 0, pinned = -1, paintedFront = -1;
  const measure = () => {
    if (pinned >= 0) return;
    const rect = viewport.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = clamp01((vh * 0.86 - rect.top) / (vh * 0.86 - vh * 0.1));
    target = progress * (n - 1);
  };
  const paint = () => {
    frames.forEach((frame, index) => {
      const u = index - cur;
      const z = u * SPACING;
      const side = index % 2 === 0 ? -1 : 1;
      const x = side * 128 + Math.sin(index * 1.7 + cur * 0.8) * 16;
      const y = ((index % 3) - 1) * 24 + Math.cos(index * 1.3 + cur * 0.6) * 10;
      const ry = side * -13;
      const rz = side * -2.4;
      let opacity = 1;
      if (z > 30) opacity = clamp01(1 - (z - 30) / 150);
      if (z < -700) opacity = clamp01(1 - (-700 - z) / 700);
      frame.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      frame.style.opacity = opacity < 0.02 ? '0' : opacity.toFixed(3);
      frame.style.pointerEvents = opacity < 0.2 ? 'none' : '';
      frame.style.zIndex = String(Math.round(1000 - Math.abs(u) * 10));
    });
    const front = Math.max(0, Math.min(n - 1, Math.round(cur)));
    if (front !== paintedFront) {
      paintedFront = front;
      frames.forEach((frame, index) => frame.classList.toggle('is-front', index === front));
      if (roll) roll.textContent = `ROLL ${pad2(front + 1)} / ${pad2(n)}`;
      if (nowNode) nowNode.textContent = frames[front].dataset.title || '';
    }
  };
  const tick = () => {
    raf = 0;
    cur += (target - cur) * 0.12;
    if (Math.abs(target - cur) < 0.0008) cur = target;
    paint();
    if (visible && !raf) raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
  const onScroll = () => { measure(); };
  const onMove = (event) => {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const rect = viewport.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    camera.style.transform = `rotateX(${(-py * 3.2).toFixed(2)}deg) rotateY(${(px * 4.2).toFixed(2)}deg)`;
  };
  const onLeave = () => { camera.style.transform = ''; };
  const onFocusIn = (event) => {
    const frame = event.target instanceof Element ? event.target.closest('.film3d-frame') : null;
    if (!frame) return;
    let keyboard = false;
    try { keyboard = frame.matches(':focus-visible'); } catch { keyboard = false; }
    if (!keyboard) return;
    const index = frames.indexOf(frame);
    if (index < 0) return;
    pinned = index;
    target = index;
    start();
  };
  const onFocusOut = () => { pinned = -1; measure(); };
  viewport.addEventListener('pointermove', onMove, { passive: true });
  viewport.addEventListener('pointerleave', onLeave, { passive: true });
  viewport.addEventListener('pointercancel', onLeave, { passive: true });
  track.addEventListener('focusin', onFocusIn);
  track.addEventListener('focusout', onFocusOut);
  window.addEventListener('scroll', onScroll, { passive: true });
  const observer = watchVisible(root, (state) => { visible = state; if (state) { measure(); start(); } });
  measure();
  cur = target;
  paint();
  start();
  return () => {
    observer?.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    viewport.removeEventListener('pointermove', onMove);
    viewport.removeEventListener('pointerleave', onLeave);
    viewport.removeEventListener('pointercancel', onLeave);
    track.removeEventListener('focusin', onFocusIn);
    track.removeEventListener('focusout', onFocusOut);
  };
}

/* ── 作品展示台逻辑 ─────────────────────────────────────── */
function initStage(root) {
  const viewport = root.querySelector('#stage3dViewport');
  const world = root.querySelector('#stage3dWorld');
  const cases = [...root.querySelectorAll('.stage3d-case')];
  const tabs = [...root.querySelectorAll('.stage3d-tab')];
  const caps = [...root.querySelectorAll('.stage3d-cap')];
  const n = cases.length;
  if (!viewport || !world || !n) return null;
  if (flatMode()) { root.classList.add('is-flat'); return null; }
  root.classList.add('is-live');
  const STEP = 360 / n;
  let active = 0, angle = 0, target = 0, ptrX = 0, ptrY = 0, entry = 0, visible = false, raf = 0;
  const setActive = (value, moveFocus = false) => {
    active = ((value % n) + n) % n;
    target = -active * STEP;
    tabs.forEach((tab, index) => {
      const on = index === active;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    caps.forEach((cap, index) => {
      const on = index === active;
      cap.classList.toggle('is-active', on);
      if (on) cap.removeAttribute('hidden'); else cap.setAttribute('hidden', '');
    });
    cases.forEach((item, index) => {
      const on = index === active;
      item.classList.toggle('is-front', on);
      const hit = item.querySelector('.case-hit');
      if (hit) hit.tabIndex = on ? 0 : -1;
    });
    viewport.setAttribute('aria-labelledby', `stageTab${active}`);
    if (moveFocus) tabs[active]?.focus({ preventScroll: true });
    start();
  };
  const measure = () => {
    const rect = viewport.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    entry = clamp01((vh * 0.94 - rect.top) / (vh * 0.94 - vh * 0.3));
  };
  const paint = () => {
    angle += (target - angle) * 0.11;
    if (Math.abs(target - angle) < 0.01) angle = target;
    const drop = 1 - entry;
    const rx = drop * 9 + ptrY * 3;
    const ry = angle - drop * 22 + ptrX * 5;
    const lift = drop * 42;
    world.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };
  const tick = () => {
    raf = 0;
    paint();
    if (visible && !raf) raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
  const onMove = (event) => {
    const rect = viewport.getBoundingClientRect();
    ptrX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    ptrY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onLeave = () => { ptrX = 0; ptrY = 0; };
  const onClick = (event) => {
    const hit = event.target instanceof Element ? event.target.closest('.case-hit') : null;
    if (!hit) return;
    const wrap = hit.closest('.stage3d-case');
    const index = Number(wrap?.dataset.stageCase);
    if (Number.isInteger(index) && index !== active) {
      event.preventDefault();
      event.stopPropagation();
      setActive(index);
    }
  };
  const onTabKey = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') setActive(active - 1, true);
    else if (event.key === 'ArrowRight') setActive(active + 1, true);
    else if (event.key === 'Home') setActive(0, true);
    else setActive(n - 1, true);
  };
  const onScroll = () => { measure(); };
  viewport.addEventListener('pointermove', onMove, { passive: true });
  viewport.addEventListener('pointerleave', onLeave, { passive: true });
  viewport.addEventListener('pointercancel', onLeave, { passive: true });
  viewport.addEventListener('click', onClick, true);
  tabs.forEach((tab) => { tab.addEventListener('click', () => setActive(Number(tab.dataset.stageTo))); tab.addEventListener('keydown', onTabKey); });
  window.addEventListener('scroll', onScroll, { passive: true });
  const observer = watchVisible(root, (state) => { visible = state; if (state) { measure(); start(); } });
  measure();
  setActive(0);
  paint();
  start();
  return () => {
    observer?.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    viewport.removeEventListener('pointermove', onMove);
    viewport.removeEventListener('pointerleave', onLeave);
    viewport.removeEventListener('pointercancel', onLeave);
    viewport.removeEventListener('click', onClick, true);
    tabs.forEach((tab) => { tab.removeEventListener('keydown', onTabKey); });
  };
}

/* ── 封面墙逻辑 ────────────────────────────────────────── */
function initWall(root) {
  const viewport = root.querySelector('#wall3dViewport');
  const ring = root.querySelector('#wall3dRing');
  const items = [...root.querySelectorAll('.wall3d-item')];
  const caps = [...root.querySelectorAll('.wall3d-cap')];
  const prev = root.querySelector('#wall3dPrev');
  const next = root.querySelector('#wall3dNext');
  const count = root.querySelector('#wall3dCount');
  const n = items.length;
  if (!viewport || !ring || !n) return null;
  if (flatMode()) { root.classList.add('is-flat'); return null; }
  root.classList.add('is-live');
  const step = 360 / n;
  const mod = (value) => ((value % n) + n) % n;
  let pos = 0, target = 0, active = 0, dragSteps = 0, ptrX = 0, ptrY = 0, entry = 0;
  let visible = false, raf = 0, hovering = false, focusWithin = false, lastInteract = performance.now();
  let dragging = false, dragMoved = false, dragStartX = 0, dragPointer = null;
  const setActive = (value) => {
    active = mod(value);
    items.forEach((item, index) => {
      const on = index === active;
      item.classList.toggle('is-front', on);
      if (on) item.setAttribute('aria-current', 'true'); else item.removeAttribute('aria-current');
      item.setAttribute('aria-label', `《${item.dataset.title}》：${on ? item.dataset.action : '转到正面'}`);
    });
    caps.forEach((cap, index) => {
      const on = index === active;
      cap.classList.toggle('is-active', on);
      if (on) cap.removeAttribute('hidden'); else cap.setAttribute('hidden', '');
    });
    if (count) count.textContent = `${pad2(active + 1)} / ${pad2(n)}`;
  };
  const start = () => { if (!raf && visible) raf = requestAnimationFrame(tick); };
  const go = (value) => {
    const base = Math.round(pos / n) * n;
    let nextTarget = base + mod(value);
    if (nextTarget - pos > n / 2) nextTarget -= n;
    if (nextTarget - pos < -n / 2) nextTarget += n;
    target = nextTarget;
    lastInteract = performance.now();
    setActive(value);
    start();
  };
  const measure = () => {
    const rect = viewport.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    entry = clamp01((vh * 0.94 - rect.top) / (vh * 0.94 - vh * 0.3));
  };
  function tick(now) {
    raf = 0;
    pos += (target - pos) * 0.12;
    if (Math.abs(target - pos) < 0.0008) pos = target;
    const visual = pos - dragSteps;
    const drop = 1 - entry;
    const rx = drop * 8 + ptrY * 2.2;
    const ry = -visual * step - drop * 10 + ptrX * 4.5;
    const lift = drop * 22;
    ring.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (visible && !dragging && !hovering && !focusWithin && now - lastInteract > 4200 && Math.abs(target - pos) < 0.05) {
      go(active + 1);
    }
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }
  const endDrag = (event) => {
    if (!dragging) return;
    if (event && event.pointerId !== undefined && dragPointer !== null && event.pointerId !== dragPointer) return;
    dragging = false;
    dragPointer = null;
    root.classList.remove('is-dragging');
    if (dragMoved) {
      pos -= dragSteps;
      dragSteps = 0;
      target = Math.round(pos);
      setActive(target);
      lastInteract = performance.now();
      start();
    } else {
      dragSteps = 0;
    }
  };
  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragging = true;
    dragMoved = false;
    dragStartX = event.clientX;
    dragSteps = 0;
    dragPointer = event.pointerId;
    lastInteract = performance.now();
    root.classList.add('is-dragging');
  };
  const onPointerMove = (event) => {
    const rect = viewport.getBoundingClientRect();
    ptrX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    ptrY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  const onWindowPointerMove = (event) => {
    if (!dragging || event.pointerId !== dragPointer) return;
    const dx = event.clientX - dragStartX;
    if (Math.abs(dx) > 6) dragMoved = true;
    dragSteps = dx / 132;
  };
  const onPointerUp = (event) => endDrag(event);
  const onPointerCancel = (event) => endDrag(event);
  const onPointerEnter = (event) => { if (event.pointerType === 'mouse') hovering = true; };
  const onPointerLeave = (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== undefined) return;
    hovering = false;
    ptrX = 0;
    ptrY = 0;
    endDrag();
  };
  const onClick = (event) => {
    const item = event.target instanceof Element ? event.target.closest('.wall3d-item') : null;
    if (!item) return;
    if (dragMoved && event.detail > 0) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    const index = Number(item.dataset.wallIndex);
    if (Number.isInteger(index) && index !== active) {
      event.preventDefault();
      event.stopPropagation();
      go(index);
    }
  };
  const onFocusIn = (event) => {
    focusWithin = true;
    lastInteract = performance.now();
    const item = event.target instanceof Element ? event.target.closest('.wall3d-item') : null;
    if (!item) return;
    const index = Number(item.dataset.wallIndex);
    if (Number.isInteger(index) && index !== active) go(index);
  };
  const onFocusOut = (event) => {
    if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) focusWithin = false;
    lastInteract = performance.now();
  };
  const onKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const focused = document.activeElement;
    const onItem = focused instanceof Element && focused.classList.contains('wall3d-item');
    if (!onItem) return;
    event.preventDefault();
    go(active + (event.key === 'ArrowRight' ? 1 : -1));
    items[active]?.focus({ preventScroll: true });
  };
  const onScroll = () => { measure(); };
  const onVisibility = () => { lastInteract = performance.now(); };
  const onPrev = () => go(active - 1);
  const onNext = () => go(active + 1);
  viewport.addEventListener('pointerdown', onPointerDown);
  viewport.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerCancel);
  viewport.addEventListener('pointerenter', onPointerEnter);
  viewport.addEventListener('pointerleave', onPointerLeave);
  viewport.addEventListener('click', onClick, true);
  viewport.addEventListener('focusin', onFocusIn);
  viewport.addEventListener('focusout', onFocusOut);
  viewport.addEventListener('keydown', onKeyDown);
  prev?.addEventListener('click', onPrev);
  next?.addEventListener('click', onNext);
  window.addEventListener('scroll', onScroll, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  const observer = watchVisible(root, (state) => { visible = state; if (state) { measure(); start(); } });
  measure();
  setActive(0);
  ring.style.transform = `translate3d(0, ${((1 - entry) * 22).toFixed(1)}px, 0) rotateX(${((1 - entry) * 8).toFixed(2)}deg) rotateY(${(-(1 - entry) * 10).toFixed(2)}deg)`;
  start();
  return () => {
    observer?.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    document.removeEventListener('visibilitychange', onVisibility);
    viewport.removeEventListener('pointerdown', onPointerDown);
    viewport.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointermove', onWindowPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerCancel);
    viewport.removeEventListener('pointerenter', onPointerEnter);
    viewport.removeEventListener('pointerleave', onPointerLeave);
    viewport.removeEventListener('click', onClick, true);
    viewport.removeEventListener('focusin', onFocusIn);
    viewport.removeEventListener('focusout', onFocusOut);
    viewport.removeEventListener('keydown', onKeyDown);
    prev?.removeEventListener('click', onPrev);
    next?.removeEventListener('click', onNext);
  };
}

/* ── 入口：按当前视图初始化对应 3D 实例 ─────────────────── */
let activeCleanups = [];
let activeFlat = null;
let resizeBound = false;
function teardownSpace3D() {
  activeCleanups.forEach((cleanup) => { try { cleanup(); } catch {} });
  activeCleanups = [];
  document.querySelectorAll('.space3d').forEach((node) => node.classList.remove('is-flat', 'is-live', 'is-dragging'));
}
function bootSpace3D() {
  const cleanups = [];
  const film = document.querySelector('#film3d');
  if (film) { const cleanup = initFilm(film); if (cleanup) cleanups.push(cleanup); }
  const stage = document.querySelector('#stage3d');
  if (stage) { const cleanup = initStage(stage); if (cleanup) cleanups.push(cleanup); }
  const wall = document.querySelector('#wall3d');
  if (wall) { const cleanup = initWall(wall); if (cleanup) cleanups.push(cleanup); }
  activeCleanups = cleanups;
  activeFlat = flatMode();
}
function bindSpaceResize() {
  if (resizeBound) return;
  resizeBound = true;
  let frame = 0;
  flatPreference?.addEventListener('change', () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!document.querySelector('.space3d')) return;
      if (flatMode() !== activeFlat) { teardownSpace3D(); bootSpace3D(); }
    });
  }, { passive: true });
}
export function initSpace3D() {
  teardownSpace3D();
  bootSpace3D();
  bindSpaceResize();
  if (!activeCleanups.length) return null;
  return () => { teardownSpace3D(); };
}
