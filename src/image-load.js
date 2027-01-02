// Shared by the SPA, direct article links and daily reader. A source can change
// while a timer is pending (gallery navigation, track changes, resizing).
const frames = '.card-media,.memory-collage,.anime-cover,.project-cover,.music-art,.music-playlist-cover,.drawer-cover';
const pending = new WeakMap();
let retryButton;
const removedImages = new MutationObserver(() => {
  if (!document.querySelector('img.is-error')) updateRetryButton();
});

function selected(img) {
  if (img.parentElement?.tagName !== 'PICTURE') return img;
  // Match the browser's selected URL, including its format support and viewport.
  const sources = [...img.parentElement.querySelectorAll('source')].filter(s => !s.media || matchMedia(s.media).matches);
  if (img.currentSrc) return sources.find(s => new URL(s.srcset,document.baseURI).href === img.currentSrc) || img;
  return sources[0] || img;
}
const address = node => node.tagName === 'SOURCE' ? node.srcset : node.getAttribute('src');
function fallback(img, node) {
  return node.dataset.fallback || (node === img && img.dataset.fallback);
}
function drawState(img, state) {
  img.classList.toggle('is-loaded', state === 'ready');
  img.classList.toggle('is-error', state === 'failed');
  const frame = img.closest(frames);
  if (frame) {
    // A broken shot must never cover its successfully loaded siblings.
    frame.classList.toggle('has-loaded', !!frame.querySelector('img.is-loaded'));
    frame.classList.toggle('has-error', !frame.querySelector('img:not(.is-error)'));
  }
}
function updateRetryButton() {
  const failed = document.querySelector('img.is-error');
  if (!failed) { removedImages.disconnect(); retryButton?.remove(); return; }
  if (!retryButton) {
    retryButton = document.createElement('button');
    retryButton.className = 'image-retry';
    retryButton.type = 'button';
    retryButton.textContent = '重新加载失败的图片';
    retryButton.onclick = recover;
  }
  if (!retryButton.isConnected) {
    document.body.append(retryButton);
    removedImages.observe(document.body, {subtree:true, childList:true});
  }
}
function retry(img, request) {
  if (!img.isConnected || pending.get(img) !== request || selected(img) !== request.node ||
      address(request.node) !== request.url || img.naturalWidth) return;
  if (!navigator.onLine) return;
  const node = request.node;
  const alt = request.attempt === 2 && fallback(img,node);
  const url = new URL(alt || request.url, document.baseURI);
  url.searchParams.set('img_retry', String(request.attempt));
  request.url = url.href;
  drawState(img, 'loading');
  if (node === img) img.src = request.url;
  else node.srcset = request.url;
}
function recover() {
  for (const img of document.images) {
    const req = pending.get(img);
    if (!req || !img.complete || img.naturalWidth) continue;
    clearTimeout(req.timer);
    req.attempt = 1;
    retry(img, req);
  }
  updateRetryButton();
}
function failed(img) {
  if (!(img instanceof HTMLImageElement) || !img.isConnected || img.naturalWidth) return;
  const node = selected(img), url = address(node);
  if (!url || !/^https?:/.test(new URL(url, document.baseURI).protocol)) return;
  const prev = pending.get(img);
  if (prev?.timer) clearTimeout(prev.timer);
  const attempt = prev?.node === node && prev.url === url ? prev.attempt + 1 : 1;
  const request = {node, url, attempt};
  pending.set(img, request);
  if (attempt <= 2 && navigator.onLine) {
    drawState(img, 'loading');
    request.timer = setTimeout(() => retry(img, request), (attempt === 1 ? 550 : 2100) + Math.random()*350);
  } else {
    drawState(img, 'failed');
    updateRetryButton();
  }
}
function loaded(img) {
  if (!(img instanceof HTMLImageElement) || !img.naturalWidth) return;
  clearTimeout(pending.get(img)?.timer);
  pending.delete(img);
  drawState(img, 'ready');
  if (retryButton?.isConnected) updateRetryButton();
}
document.addEventListener('load', e => loaded(e.target), true);
document.addEventListener('error', e => failed(e.target), true);
window.addEventListener('online', recover);
for (const img of document.images) {
  if (img.complete) img.naturalWidth ? loaded(img) : failed(img);
}
