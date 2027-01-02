// Build-time and runtime templates share the exact same layout.
import { assetVersion } from './asset-version.js?v=9781e78413f9';

// Same image selection for the pre-rendered header and client navigation.
// The AVIF sources have a WebP alternative for unsupported browsers and retries.
export function scenePicture(key) {
  const home = key === 'home';
  const root = '/images/' + (home ? 'previews/' : 'wallpaper/');
  const small = home ? 'mobile-home' : key + '-small';
  const url = (name, ext) => root + name + '.' + ext + '?v=' + assetVersion;
  const mobile = 'media="(max-width: 800px)" width="' + (home ? 920 : 880) + '" height="' + (home ? 932 : 800) + '"';
  return `<picture class="wp-portrait" aria-hidden="true">
    <source ${mobile} type="image/avif" srcset="${url(small,'avif')}" data-fallback="${url(small,'webp')}">
    <source ${mobile} srcset="${url(small,'webp')}" data-fallback="${url(key,'webp')}">
    <source type="image/avif" srcset="${url(key,'avif')}" data-fallback="${url(key,'webp')}">
    <img width="1672" height="941" fetchpriority="high" decoding="async" alt="" src="${url(key,'webp')}">
  </picture>`;
}
export function sceneButton(key) {
  return `<button type="button" class="scene-open" data-scene="${key}" aria-haspopup="dialog">
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9.5" r="1.5"/><path d="m4 17 4-4 4 4 4-5 5 5"/></svg>查看壁纸</button>`;
}

export const icon = (name, size = 17) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 20h16"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.5 5.5 0 0 0 19.3 3.7 5.1 5.1 0 0 0 19.2 0S18 0 15 2.1a13.4 13.4 0 0 0-6 0C6 0 4.8 0 4.8 0a5.1 5.1 0 0 0-.1 3.7A5.5 5.5 0 0 0 3.2 7.5c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 9 18v4"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    camera: '<path d="M4 7h3l1.6-2h6.8L17 7h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3.5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z"/><path d="M4 5.5v16M8 7h8M8 11h7"/>',
    music: '<path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 8h4M17 8h4M3 16h4M17 16h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    external: '<path d="M14 3h7v7M21 3l-9 9"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    quote: '<path d="M10 11H5a4 4 0 0 1 4-4h1v4Zm9 0h-5a4 4 0 0 1 4-4h1v4Z"/><path d="M5 11v5M14 11v5"/>'
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
};

export function header() {
  const links = [['home', '首页'], ['articles', '文章'], ['photos', '光影记录'], ['projects', '作品'], ['anime', '番剧'], ['picks', '好物']];
  return `<header class="site-header on-hero" id="siteHeader"><div class="nav-wrap">
    <button class="brand" data-view="home" aria-label="回到首页"><span class="brand-mark">笺</span><span>笺离 <small>JIANLI SPACE</small></span></button>
    <nav class="nav-links" id="navLinks" aria-label="主导航"><a class="nav-link daily-link" href="/daily/">每日一篇</a>${links.map(([id, label]) => `<button class="nav-link ${id === 'home' ? 'active' : ''}" data-view="${id}">${label}</button>`).join('')}</nav>
    <div class="nav-actions"><button class="icon-btn" id="themeToggle" aria-label="切换主题">${icon('moon')}</button><button class="icon-btn menu-btn" id="menuToggle" aria-label="打开菜单" aria-expanded="false" aria-controls="mobileMenu" aria-haspopup="dialog">${icon('menu')}</button></div>
  </div></header>`;
}

function heroAtlas(frameCount, groupCount) {
  const petals = Array.from({length:16}, (_,i) =>
    `<i style="left:${(i*43+3)%99}%;top:${(i*23+15)%94}%;animation-delay:-${i*2.7}s;animation-duration:${10+i%6}s"></i>`).join('');
  return `<div class="hero-atlas" aria-hidden="true">
    <div class="wp-figure">${scenePicture('home')}</div>
    <div class="wp-orbit">
      <svg viewBox="0 0 600 600" fill="none" stroke="currentColor">
        <circle cx="300" cy="300" r="292" opacity=".35"/>
        <circle cx="300" cy="300" r="280" stroke-width="9" stroke-dasharray="1 8.774" opacity=".65"/>
        <circle cx="300" cy="300" r="257" stroke-dasharray="320 40 11 12 65 32" stroke-width="1.5"/>
        <circle cx="300" cy="300" r="247" stroke="var(--ice)" stroke-width="5" stroke-dasharray="130 640"/>
        <path d="M300 0v20M300 580v20M0 300h20M580 300h20" stroke-width="3"/>
        <path d="M513 76l4 12 12 4-12 4-4 12-4-12-12-4 12-4Z" fill="currentColor"/>
      </svg>
    </div>
    
    <div class="wp-petals">${petals}</div>
    <span class="wp-hud">JL &nbsp; / &nbsp; ${frameCount} FRAMES &nbsp; + &nbsp; ${groupCount} GROUPS</span>
  </div>`;
}
function heroArchive({articles, photos, photoGroups, projects, anime}) {
  const sorted = [...articles].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const latest = sorted[0];
  const first = sorted[sorted.length - 1];
  const firstGroup = photoGroups[0];
  const firstPhoto = firstGroup ? photos.find(p => p.id === firstGroup.items[0]) : null;
  const collected = firstPhoto ? String(firstPhoto.date).replaceAll('-', '.') : '';
  const node = (view, small, title, meta) => `<li><button class="hero-archive-node" type="button" data-view="${view}" aria-label="${meta}：${title}，前往对应页面"><i></i><small>${small}</small><b>${title}</b><em>${meta}</em></button></li>`;
  return `<nav class="hero-archive" aria-label="创作时间线">
    <ol class="hero-archive-line">
      ${node('articles', String(first.date).replaceAll('-', '.'), first.title, `第一篇日志 · ${first.category}`)}
      ${node('articles', String(latest.date).replaceAll('-', '.'), latest.title, `最近一篇 · ${latest.category}`)}
      ${node('photos', `${collected} · 收录`, firstGroup ? firstGroup.title : '光影记录', `光影首组 · ${photos.length} 张 / ${photoGroups.length} 组`)}
      ${node('projects', projects.map((item) => item.index).join(' · '), projects.map((item) => item.title).join(' · '), `作品档案 · ${projects.length} 个项目`)}
    </ol>
    <div class="hero-archive-foot"><span>JL · PERSONAL RECORD</span><span>${String(articles.length).padStart(2, '0')} NOTES · ${photos.length} FRAMES · ${anime.length} ANIME · ${String(projects.length).padStart(2, '0')} BUILDS</span></div>
  </nav>`;
}
function heroUpdated() {
  return '<a class="hero-updated" href="/daily/">UPDATED <time data-letter-date></time> · 读当天来信</a>';
}
export function hero(data) {
  const { site, quotes, articles, photos, photoGroups } = data;
  return `<section class="hero" id="top">
  ${heroAtlas(photos.length, photoGroups.length)}${sceneButton('home')}
  <div class="hero-inner">
    <div class="hero-copy">
      <div class="eyebrow"><span class="eyebrow-dot"></span>${site.eyebrow}</div>
      <h1>把喜欢的事，<br /><em>做成自己的风景。</em></h1>
      <p class="hero-intro">${site.bio}</p>
      <div class="hero-cta">
        <button class="btn btn-primary" type="button" data-scroll="homeContent">探索我的空间 ${icon('arrow', 16)}</button>
        <a class="btn btn-ghost" href="https://github.com/Jianli233" target="_blank" rel="noreferrer">${icon('github', 16)} GitHub</a>
        <button class="btn btn-ghost" type="button" data-scroll="homeMusic">${icon('music', 16)} 听一首</button>
      </div>
      <a class="letter-strip" title="阅读每日一篇" href="/daily/"><b>每日一篇</b><span data-letter-title>每日一篇 · 写给路过这里的你</span></a><div class="hero-meta"><span>ACGN / PHOTO / BUILD</span><span>EST. 2026</span>${heroUpdated()}</div>
      <div class="quote-card"><div class="quote-label">${icon('quote', 14)} 座右铭 / MOTTO</div><button id="newQuote" type="button">换一句 ${icon('spark', 12)}</button><p id="quoteText">${quotes[0]}</p></div>
    </div>
    <div class="hero-stage">
      <div class="hero-signature"><div class="hero-card"><div class="hero-card-img"><img src="/images/previews/avatar.webp?v=${assetVersion}" data-fallback="${site.avatar}?v=${assetVersion}" alt="笺离的视觉头像" width="483" height="417" fetchpriority="high" /></div><div class="hero-card-caption"><div><b>笺离的个人空间</b><span>一份正在更新的生活切片</span></div><span>${articles.length} 篇 · ${photos.length} 张</span></div></div>
      <div class="tape">把灵感收好，下一次就从这里出发。<small>— a note from Jianli</small></div></div>
    </div>
    ${heroArchive(data)}
  </div>
</section>`;
}
