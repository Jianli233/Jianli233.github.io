import './image-load.js?v=4a6630a153b0';
import { assetVersion } from './asset-version.js?v=f00745efc596';

// Only select a scene when its page (or the full-size viewer) actually needs it.
const scenes = [
  ['home', '向海风起飞', '她站在海边的屋顶上，掌心的纸飞机乘风而起。'],
  ['mobile-home', '春日来站', '她拿着信，站在开满樱花的海边车站向你挥手。'],
  ['articles', '雨天的书签', '她在图书馆的雨窗旁读一本系着粉色书签的书。'],
  ['photos', '落日快门', '夕阳映着海面，她放下相机向你眨眼。'],
  ['projects', '蓝图与翼', '她在傍晚的工作台上调整滑翔机模型。'],
  ['anime', '灯光暗下以后', '影院的光映在她脸上，手中捧着爆米花。'],
  ['picks', '晚班列车', '暮色中的车厢里，她戴着耳机听歌。'],
  ['daily', '今日来信', '晨光落在邮局的信格上，她举起一封来信。']
];
const file = (key, compact = false) => '/images/wallpaper/' + key + (compact ? '-small' : '') + '.webp?v=' + assetVersion;
const narrow = matchMedia('(max-width: 800px)');

export function scenePicture(key) {
  const home = key === 'home';
  return `<picture class="wp-portrait" aria-hidden="true">
    <source media="(max-width: 800px)" width="${home ? 660 : 880}" height="${home ? 1172 : 800}" srcset="${home ? file('mobile-home').replace('/wallpaper/', '/previews/') : file(key,true)}" data-fallback="${home ? file('mobile-home') : file(key)}">
    <img width="${home ? 1500 : 1672}" height="${home ? 844 : 941}" fetchpriority="high" alt="" src="${home ? file(key).replace('/wallpaper/', '/previews/') : file(key)}" data-fallback="${home ? file(key) : file(key,true)}">
  </picture>`;
}
export function sceneButton(key) {
  return `<button type="button" class="scene-open" data-scene="${key}" aria-haspopup="dialog">
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9.5" r="1.5"/><path d="m4 17 4-4 4 4 4-5 5 5"/></svg>查看壁纸</button>`;
}

let viewer;
function openViewer(scene) {
  const key = scene === 'home' && narrow.matches ? 'mobile-home' : scene;
  let index = scenes.findIndex(item => item[0] === key);
  if (index < 0) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'scene-viewer';
  dialog.setAttribute('aria-label', '笺离的壁纸集');
  dialog.innerHTML = `<div class="scene-tools"><strong aria-live="polite"></strong>
    <a download>保存壁纸</a><button type="button" aria-label="关闭壁纸" autofocus>×</button></div>
    <div class="scene-full"><img alt=""><span hidden>图片暂时无法加载</span></div>
    <div class="scene-turn"><button type="button" aria-label="上一张壁纸">←</button><span></span><button type="button" aria-label="下一张壁纸">→</button></div>`;
  const img = dialog.querySelector('img');
  const link = dialog.querySelector('a');
  const [close, prev, next] = dialog.querySelectorAll('button');
  const change = step => {
    index = (index + step + scenes.length) % scenes.length;
    const [id, name, alt] = scenes[index];
    dialog.querySelector('strong').textContent = name;
    dialog.querySelector('.scene-turn span').textContent = String(index+1).padStart(2,'0') + ' / ' + String(scenes.length).padStart(2,'0');
    img.nextElementSibling.hidden = true;
    img.alt = alt;
    img.src = link.href = file(id);
    link.download = '笺离-' + name + '.webp';
  };
  img.onload = () => { img.nextElementSibling.hidden = true; };
  img.onerror = () => { img.nextElementSibling.hidden = false; };
  close.onclick = () => dialog.close();
  prev.onclick = () => change(-1);
  next.onclick = () => change(1);
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') change(-1);
    if (e.key === 'ArrowRight') change(1);
    e.stopPropagation();
  };
  let start;
  dialog.ontouchstart = e => { start = e.touches.length === 1 ? e.touches[0] : null; };
  dialog.ontouchend = e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY)) change(dx < 0 ? 1 : -1);
    start = null;
  };
  dialog.onclose = () => { dialog.remove(); if (viewer === dialog) viewer = null; };
  document.body.append(dialog);
  viewer = dialog;
  change(0);
  dialog.showModal();
}
document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-scene]');
  if (trigger && !viewer?.open) openViewer(trigger.dataset.scene);
});
window.addEventListener('hashchange', () => viewer?.close());

for (const host of document.querySelectorAll('[data-illustration]')) {
  const id = host.dataset.illustration;
  if (scenes.some(([key]) => id === key)) host.innerHTML = scenePicture(id) + sceneButton(id);
}
