import { assetVersion } from './asset-version.js';

const app = document.querySelector('#app');
let site = { eyebrow: 'JIANLI / PERSONAL SPACE', bio: '', avatar: '', nickname: '笺离 Jianli', social: [], tags: [], contacts: {} };
let quotes = [];
let articles = [];
let photos = [];
let photoGroups = [];
let projects = [];
let anime = [];
let musicPlaylists = [];
let featuredMusic = [];
let articleFilters = ['全部'];
let photoFilters = ['全部'];
let animeFilters = ['全部'];
let photoById = new Map();
let musicById = new Map();
let playlistById = new Map();
let playlistTrackCount = 0;
const state = { view: 'home', quoteIndex: 0, articleFilter: '全部', articleQuery: '', photoFilter: '全部', animeFilter: '全部', photoGroupId: null, photoIndex: 0, musicTrackId: null };
const loadedData = new Set();
const routeData = {
  home: ['site', 'articles', 'photos', 'projects', 'anime', 'music'],
  articles: ['articles'],
  photos: ['photos'],
  projects: ['projects'],
  anime: ['anime', 'articles'],
  picks: ['music'],
};

function rebuildDataIndexes() {
  articleFilters = ['全部', ...new Set(articles.map((item) => item.category))];
  photoFilters = ['全部', ...new Set(photoGroups.map((group) => group.tag))];
  animeFilters = ['全部', ...new Set(anime.map((item) => item.group))];
  photoById = new Map(photos.map((item) => [item.id, item]));
  musicById = new Map(featuredMusic.map((track) => [track.id, track]));
  playlistById = new Map(musicPlaylists.map((playlist) => [playlist.id, playlist]));
  playlistTrackCount = musicPlaylists.reduce((total, playlist) => total + playlist.count, 0);
  if (!state.musicTrackId && featuredMusic[0]) state.musicTrackId = featuredMusic[0].id;
}

async function loadDataForView(view) {
  const names = routeData[view] || routeData.home;
  const pending = names.filter((name) => !loadedData.has(name));
  await Promise.all(pending.map(async (name) => {
    const module = await import(`./data/${name}.js`);
    if (name === 'site') ({ site, quotes } = module);
    if (name === 'articles') ({ articles } = module);
    if (name === 'photos') ({ photos, photoGroups } = module);
    if (name === 'projects') ({ projects } = module);
    if (name === 'anime') ({ anime } = module);
    if (name === 'music') ({ musicPlaylists, featuredMusic } = module);
    loadedData.add(name);
  }));
  rebuildDataIndexes();
}

const clockText = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const musicEmbedUrl = (track) => `https://i.y.qq.com/n2/m/outchain/player/index.html?songid=${track.id}&songtype=${track.songtype || 0}`;
const assetUrl = (url) => typeof url === 'string' && url.startsWith('/') ? `${url}${url.includes('?') ? '&' : '?'}v=${assetVersion}` : url;
const currentMusic = () => musicById.get(state.musicTrackId) || featuredMusic[0];

const icon = (name, size = 17) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="m5 12 7-7 7 7M12 19V5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>',
    moon: '<path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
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

const filterButtons = (filters, active, type) => filters.map((filter) => `<button class="filter-pill ${active === filter ? 'active' : ''}" data-filter-type="${type}" data-filter="${filter}" aria-pressed="${active === filter}">${filter}</button>`).join('');
const highlightText = (value) => {
  const query = state.articleQuery.trim();
  if (!query || typeof value !== 'string') return value;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return value.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
};
const articleCard = (item, compact = false) => `<article class="${compact ? 'article-card' : 'content-card'}">
  <div class="card-media"><img src="${assetUrl(item.cover)}" alt="" loading="lazy"${item.coverPosition ? ` style="object-position:${item.coverPosition}"` : ''} /></div>
  <div class="card-copy"><div class="card-meta"><span>${item.category}</span><i></i><span>${item.date}</span></div>
  <h3>${highlightText(item.title)}</h3><p>${highlightText(item.excerpt)}</p>
  <div class="card-bottom"><span>${icon('clock', 12)} ${item.readTime}</span><span>${item.wordCount} 字</span><button class="open-link open-article" data-id="${item.id}">阅读全文 ${icon('arrow', 13)}</button></div></div>
</article>`;

function pageHeader(kicker, title, sub) {
  return `<div class="page-hero"><div class="section-kicker">${kicker}</div><h1 class="section-title">${title}</h1><p class="section-sub">${sub}</p></div>`;
}

function header() {
  const links = [['home', '首页'], ['articles', '文章'], ['photos', '光影记录'], ['projects', '作品'], ['anime', '番剧'], ['picks', '好物']];
  return `<header class="site-header on-hero" id="siteHeader"><div class="nav-wrap">
    <button class="brand" data-view="home" aria-label="回到首页"><span class="brand-mark">笺</span><span>笺离 <small>JIANLI SPACE</small></span></button>
    <nav class="nav-links" id="navLinks" aria-label="主导航">${links.map(([id, label]) => `<button class="nav-link ${id === 'home' ? 'active' : ''}" data-view="${id}">${label}</button>`).join('')}</nav>
    <div class="nav-actions"><button class="icon-btn" id="themeToggle" aria-label="切换主题">${icon('moon')}</button><button class="icon-btn menu-btn" id="menuToggle" aria-label="打开菜单" aria-expanded="false" aria-controls="mobileMenu" aria-haspopup="dialog">${icon('menu')}</button></div>
  </div></header>`;
}

function mobileMenu() {
  const links = [['home', '首页'], ['articles', '文章'], ['photos', '光影记录'], ['projects', '作品'], ['anime', '番剧'], ['picks', '好物']];
  return `<div class="mobile-menu" id="mobileMenu" role="dialog" aria-modal="true" aria-labelledby="mobileMenuTitle" hidden><div class="mobile-menu-panel"><div class="mobile-menu-head"><div><span class="section-kicker">JIANLI SPACE</span><h2 id="mobileMenuTitle">去哪里坐一会儿</h2></div><button class="icon-btn" id="mobileMenuClose" aria-label="关闭菜单">${icon('close')}</button></div><nav class="mobile-menu-links" aria-label="移动端主导航">${links.map(([id, label]) => `<button class="mobile-menu-link nav-link ${id === state.view ? 'active' : ''}" data-view="${id}"><span>${label}</span><span aria-hidden="true">↗</span></button>`).join('')}</nav><div class="mobile-menu-foot"><span>主题</span><button class="theme-choice" id="mobileThemeToggle" type="button">${icon('moon', 16)}<span>切换明暗</span></button></div></div></div>`;
}

function hero() {
    return `<section class="hero" id="top"><div class="hero-grid"></div><div class="hero-lights" aria-hidden="true"><i class="hero-light hero-light-a"></i><i class="hero-light hero-light-b"></i><i class="hero-light hero-light-c"></i></div><div class="hero-inner"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-dot"></span>${site.eyebrow}</div><h1>把喜欢的事，<br /><em>做成自己的风景。</em></h1><p class="hero-intro">${site.bio}</p><div class="hero-cta"><button class="btn btn-primary" data-scroll="homeContent">探索我的空间 ${icon('arrow', 16)}</button><a class="btn btn-ghost" href="https://github.com/Jianli233" target="_blank" rel="noreferrer">${icon('github', 16)} GitHub</a><button class="btn btn-ghost" data-scroll="homeMusic">${icon('music', 16)} 听一首</button></div><div class="hero-meta"><span>ACGN / PHOTO / BUILD</span><span>EST. 2026</span></div><div class="quote-card"><div class="quote-label">${icon("quote", 14)} 座右铭 / MOTTO</div><p id="quoteText">${quotes[0]}</p><button id="newQuote">换一句 ${icon("spark", 12)}</button></div></div><div class="hero-stage"><div class="hero-orbit"></div><div class="hero-card"><div class="hero-card-img"><img src="${assetUrl(site.avatar)}" alt="笺离的视觉头像" width="483" height="417" fetchpriority="high" /></div><div class="hero-card-caption"><div><b>笺离的个人空间</b><span>一份正在更新的生活切片</span></div><span>${articles.length} 篇 · ${photos.length} 张</span></div></div><div class="tape">把灵感收好，下一次就从这里出发。<small>— a note from Jianli</small></div></div></div><div class="hero-scroll"><i></i>SCROLL TO EXPLORE</div><div class="hero-curve"></div></section>`;
}
function sidebar() {
  return `<aside class="sidebar"><div class="profile-card"><div class="avatar"><img src="${assetUrl(site.avatar)}" alt="${site.nickname}" /></div><h3>${site.nickname}</h3><p>${site.bio}</p><div class="profile-actions"><button class="btn btn-primary" data-view="projects">看作品</button><a class="btn btn-ghost" href="${site.social.find((item) => item.icon === 'mail')?.href || '#/home'}">联系</a></div><div class="social-row">${site.social.map((item) => `<a href="${item.href}" target="_blank" rel="noreferrer" aria-label="${item.label}">${icon(item.icon, 15)}</a>`).join('')}</div><div class="stats-grid">${[{value:articles.length,label:"文章"},{value:photos.length,label:"光影"},{value:projects.length,label:"作品"},{value:anime.length,label:"番剧"}].map((stat) => `<div class="stat"><b>${String(stat.value).padStart(2,"0")}</b><span>${stat.label}</span></div>`).join("")}</div></div><div class="side-card"><div class="side-heading">最近更新 <span>RECENT</span></div><div class="update-list">${articles.slice(0, 3).map((item) => `<div class="update-item"><b>${item.title}</b><i class="update-dot"></i><span>${item.date} · ${item.category}</span></div>`).join('')}</div></div><div class="side-card"><div class="side-heading">标签云 <span>TOPICS</span></div><div class="tag-cloud">${site.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div></div><div class="side-card contact-card"><div class="side-heading">直接联系 <span>CONTACT</span></div><div class="contact-list"><span>抖音 <b>${site.contacts.douyinName}</b></span><span>抖音号 <b>${site.contacts.douyinId}</b></span><span>QQ <b>${site.contacts.qq}</b></span><span>微信 <b>${site.contacts.wechat}</b></span></div></div></aside>`;
}

function features() {
  const annualPick = anime.find((item) => item.id === 'bocchi') || anime[0];
  const featureItems = [
    { label: 'PINNED / 01', title: projects[0].title, text: projects[0].short, image: projects[0].cover, color: '#bce8d9', view: 'projects' },
    { label: 'FROM THE NOTEBOOK', title: '《末日三问》的毁灭美学', text: '十二集只写一个人，也够了。', image: articles[1].cover, color: '#d5c99e', view: 'articles' },
    { label: '2022 / TOP 1', title: annualPick.title, text: '从日志里翻出来的年度第一，也是我的推荐番剧。', image: '/images/anime/banners/bocchi.webp', color: '#e4b8c1', view: 'anime' }
  ];
  return `<div class="feature-grid">${featureItems.map((item) => `<button class="feature" style="--feature-image:url('${assetUrl(item.image)}');--feature-color:${item.color}" data-feature-view="${item.view}"><span class="feature-tag">${item.label}</span><span class="feature-arrow">${icon('arrow', 14)}</span><div class="feature-body"><h3>${item.title}</h3><p>${item.text}</p></div></button>`).join('')}</div>`;
}

function musicLounge() {
  const track = currentMusic();
  const playlist = playlistById.get(track.playlistId);
  const tracks = featuredMusic.map((item, index) => `<button type="button" class="music-pick${item.id === track.id ? ' active' : ''}" data-music-id="${item.id}" aria-pressed="${item.id === track.id}"><span class="music-pick-no">${String(index + 1).padStart(2, '0')}</span><span class="music-pick-copy"><b>${item.title}</b><small>${item.artists.join(' / ')} · ${item.playlist}</small></span><span class="music-pick-tag">${item.full ? '完整' : '试听'}</span></button>`).join('');
  return `<section class="music-lounge" id="homeMusic" aria-labelledby="homeMusicHeading">
    <div class="music-lounge-head"><div><div class="section-kicker">NOW PLAYING · FROM MY PLAYLISTS</div><h2 class="section-title" id="homeMusicHeading">耳机里，最近常听。</h2><p class="section-sub">从三份自建歌单里挑了 ${featuredMusic.length} 首。点歌名切换，再按官方播放器的 ▶ 就能听；标「完整」的可整首放，标「试听」的由 QQ 音乐提供约 60 秒试听。</p></div><span class="music-lounge-count">${featuredMusic.length} 首精选</span></div>
    <div class="music-player-card">
      <div class="music-art"><img id="musicArt" src="${assetUrl(track.cover)}" alt="${track.album} · ${track.title} 的专辑封面" width="500" height="500" loading="lazy" /></div>
      <div class="music-player-copy">
        <div class="music-now-line"><span class="music-from" id="musicFrom">${track.playlist} · 自建歌单</span><span class="music-mode${track.full ? ' is-full' : ' is-preview'}" id="musicMode">${track.full ? '完整可听' : '官方试听'}</span></div>
        <h3 id="musicTitle" aria-live="polite">${track.title}</h3>
        <p class="music-artist" id="musicArtist">${track.artists.join(' / ')}</p>
        <div class="music-native"><iframe id="musicFrame" src="${musicEmbedUrl(track)}" title="QQ 音乐官方播放器：${track.title}" loading="lazy" allow="autoplay"></iframe></div>
        <p class="music-source">QQ 音乐官方外链播放器。 <span class="preview-note" id="musicPreviewNote">${track.full ? '完整曲目可播放整首。' : '官方试听约 60 秒，达到试听上限后会自动停止。'}</span> <a id="musicPlaylistLink" href="${playlist.shareUrl}" target="_blank" rel="noopener noreferrer">打开《${playlist.title}》完整歌单 ↗</a></p>
      </div>
    </div>
    <div class="music-pick-grid" role="group" aria-label="精选试听曲目">${tracks}</div>
  </section>`;
}

function homeView() {
  return `<div class="page-view active" id="homeView">${hero()}<div class="page-shell" id="homeContent"><div class="home-layout">${sidebar()}<div class="content-col"><div class="welcome-bar">${icon('spark', 16)} <span>欢迎来到我的小空间。这里放着正在发生的事、做过的东西，以及下一次想去的地方。</span></div><div class="section-head"><div><div class="section-kicker">A LITTLE OVERVIEW</div><h2 class="section-title">精选切片</h2><p class="section-sub">从最近的作品、文章和观看记录里，挑一些想和你分享的。</p></div><button class="view-all" data-view="articles">查看全部 ${icon('arrow', 13)}</button></div>${features()}<div class="section-head"><div><div class="section-kicker">FROM THE NOTEBOOK</div><h2 class="section-title">最近写下</h2><p class="section-sub">关于创作、生活和那些还没来得及说完的话。</p></div><button class="view-all" data-view="articles">更多文章 ${icon('arrow', 13)}</button></div><div class="content-list">${articles.slice(0, 3).map((item) => articleCard(item)).join('')}</div>${musicLounge()}</div></div></div></div>`;
}

function articlesView() {
  return `<div class="page-view" id="articlesView"><div class="page-inner">${pageHeader('01 / ARTICLES', '把想法写下来，<br><em>它就有了回声。</em>', '九篇写于 2020 年以后的 QQ 空间日志。重新整理过，保留我的经历、偏爱和语气。')}<div class="toolbar"><div class="filter-row">${filterButtons(articleFilters, state.articleFilter, 'article')}</div><label class="search-box">${icon('search', 15)}<input id="articleSearch" type="search" placeholder="搜索标题、摘要或正文" aria-label="搜索文章标题、摘要或正文" value="${state.articleQuery}" /></label></div><div class="article-grid" id="articleGrid">${articleGridContent()}</div></div></div>`;
}

function filteredArticles() {
  const query = state.articleQuery.trim().toLowerCase();
  return articles.filter((item) => {
    const inCategory = state.articleFilter === '全部' || item.category === state.articleFilter;
    if (!inCategory) return false;
    if (!query) return true;
    const body = item.sections.flatMap((section) => [section.heading, ...section.blocks.flatMap((block) => block.type === 'verse' ? block.lines : [block.text || block.caption || ''])]).join(' ');
    return `${item.title} ${item.excerpt} ${item.category} ${item.tags.join(' ')} ${body}`.toLowerCase().includes(query);
  });
}

function photosView() {
  const groups = filteredPhotoGroups();
  const frames = groups.reduce((total, group) => total + group.items.length, 0);
  const count = groups.length === photoGroups.length ? `${photoGroups.length} 组 · ${photos.length} 张 · 微信原图` : `${groups.length} 组 · ${frames} 张`;
  const cards = groups.map((group, index) => {
    const preview = group.preview.map((id) => photoById.get(id));
    return `<button class="memory-group" data-group-id="${group.id}" aria-label="打开《${group.title}》，这一组共 ${group.items.length} 张">
      <span class="memory-collage ${group.layout} count-${preview.length}">${preview.map((item) => `<img class="memory-shot" src="${assetUrl(item.image)}" alt="" loading="lazy" width="${item.width}" height="${item.height}" />`).join('')}<span class="memory-count">${group.items.length} 张</span></span>
      <span class="memory-caption"><span class="memory-index">${String(index + 1).padStart(2, '0')}</span><span class="memory-title">${group.title}</span><span class="memory-arrow">${icon('arrow', 15)}</span></span>
    </button>`;
  }).join('');
  return `<div class="page-view" id="photosView"><div class="page-inner">${pageHeader('02 / LIGHT NOTES', '把生活按下暂停，<br><em>留下一点光。</em>', '不全是摄影作品。城市、花草、展馆、餐桌、人物，还有路边碰到的小动物——只要当时想留住，就都收进光影记录。')}<div class="toolbar"><div class="filter-row">${filterButtons(photoFilters, state.photoFilter, 'photo')}</div><span class="drawer-meta">${count} · 2026.12.26</span></div><div class="memory-grid" id="photoGrid">${cards}</div></div></div>`;
}
function filteredPhotoGroups() { return photoGroups.filter((group) => state.photoFilter === '全部' || group.tag === state.photoFilter); }

function projectsView() {
  return `<div class="page-view" id="projectsView"><div class="page-inner">${pageHeader('03 / PROJECTS', '做一点有用的东西，<br><em>也做一点喜欢的。</em>', '从桌面工具到插件，再到还在成长的视觉实验。这些项目是我和世界保持连接的方式。')}<div class="project-stack">${projects.map((item) => `<article class="project-card"><div class="project-cover"><img src="${assetUrl(item.cover)}" alt="${item.title}界面封面" loading="lazy" decoding="async" /></div><div class="project-copy"><div class="project-index">${item.index} · 项目档案</div><span class="project-type">${item.type}</span><h3>${item.title}</h3><p>${item.short}</p><div class="project-footer"><span>${item.role}</span><div class="stack">${item.stack.map((tag) => `<span>${tag}</span>`).join('')}</div><button class="project-open" data-project-id="${item.id}" aria-label="查看${item.title}详情">${icon('arrow', 15)}</button></div></div></article>`).join('')}</div></div></div>`;
}

function animeView() {
  const list = anime.filter((item) => state.animeFilter === '全部' || item.group === state.animeFilter);
  return `<div class="page-view" id="animeView"><div class="page-inner">${pageHeader('04 / ANIME', '我的推荐番剧，<br><em>都藏在日志里。</em>', '这里的每一部，都在我 2020 年以后写的日志里出现过。认真写过的放在前面；顺带提到的、只在引文里路过的，也都如实收着。')}<div class="toolbar"><div class="filter-row">${filterButtons(animeFilters, state.animeFilter, 'anime')}</div><span class="drawer-meta">${list.length} / ${anime.length} 部 · from the logs</span></div><div class="anime-grid">${list.map((item) => `<article class="anime-card"><div class="anime-cover"><img src="${assetUrl(item.cover)}" alt="" loading="lazy" title="${item.originalTitle}" /><span class="anime-badge ${item.tone}">${item.groupShort}</span></div><div class="anime-body"><div class="anime-meta"><span>${item.year}</span><i></i><span>${item.format}</span></div><h3 title="${item.originalTitle}">${item.title}</h3><p>${item.note}</p><div class="anime-foot"><span class="anime-genre">收录于日志</span><button class="anime-source" data-anime-source="${item.sourceId}" aria-label="阅读提到《${item.title}》的日志">读日志 ${icon('arrow', 12)}</button></div></div></article>`).join('')}</div></div></div>`;
}

function picksView() {
  const cards = musicPlaylists.map((playlist, index) => {
    const songs = playlist.songs.map((song, songIndex) => `<li class="music-track"><span class="music-track-no">${String(songIndex + 1).padStart(2, '0')}</span><span class="music-track-main"><b>${song.title}</b><small>${song.artists.join(' / ')}</small></span><span class="music-track-album">${song.album}</span><span class="music-track-duration">${clockText(song.duration)}</span></li>`).join('');
    const description = playlist.description ? `<p class="music-playlist-desc">${playlist.description}</p>` : '';
    const tags = playlist.tags.length ? `<div class="music-playlist-tags">${playlist.tags.map((tag) => `<span>#${tag}</span>`).join('')}</div>` : '';
    return `<article class="music-playlist-card" id="playlist-${playlist.id}">
      <div class="music-playlist-top">
        <div class="music-playlist-cover"><img src="${assetUrl(playlist.cover)}" alt="QQ 音乐自建歌单《${playlist.title}》封面" width="500" height="500" loading="lazy" /><span class="music-playlist-index">${String(index + 1).padStart(2, '0')}</span></div>
        <div class="music-playlist-info">
          <span class="music-playlist-kicker">QQ 音乐 · 自建歌单</span>
          <h2>${playlist.title}</h2>
          <p class="music-playlist-meta">${playlist.count} 首歌 · ${playlist.totalDuration}</p>
          ${description}${tags}
          <a class="music-playlist-link" href="${playlist.shareUrl}" target="_blank" rel="noopener noreferrer">在 QQ 音乐打开歌单 ${icon('external', 13)}</a>
        </div>
      </div>
      <details class="music-track-details">
        <summary><span>查看全部 ${playlist.count} 首曲目</span><span class="music-track-chevron">${icon('down', 15)}</span></summary>
        <ol class="music-track-list">${songs}</ol>
      </details>
    </article>`;
  }).join('');
  return `<div class="page-view" id="picksView"><div class="page-inner">${pageHeader('05 / PICKS', '好物推荐，<br><em>先从耳朵开始。</em>', '现在先公开音乐。三份自建歌单，205 首歌，都是我在 QQ 音乐一首首收进去的。')}<div class="music-library-head"><div><div class="section-kicker">MY PLAYLISTS · QQ MUSIC</div><h2 class="section-title">我的自建歌单</h2></div><span class="music-library-total">3 份歌单 · ${playlistTrackCount} 首歌</span></div><div class="music-playlist-grid">${cards}</div><p class="music-library-note">歌单封面与曲目信息来自 QQ 音乐。点「在 QQ 音乐打开歌单」听完整版；主页最下面也放了 8 首可以直接点播的官方试听。</p></div></div>`;
}
function modals() {
  return `<div class="drawer-backdrop" id="articleDrawer" role="dialog" aria-modal="true" aria-label="文章阅读"><article class="article-drawer"><button class="icon-btn close-modal" data-close="articleDrawer" aria-label="关闭">${icon('close')}</button><div id="articleDrawerContent"></div></article></div><div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="照片大图"><button class="icon-btn close-modal" data-close="lightbox" aria-label="关闭">${icon('close')}</button><div class="lightbox-nav"><button class="icon-btn" id="prevPhoto" aria-label="上一张">${icon('arrow', 19)}</button><button class="icon-btn" id="nextPhoto" aria-label="下一张">${icon('arrow', 19)}</button></div><figure><img id="lightboxImage" alt="" /><figcaption id="lightboxCaption"></figcaption><a class="lightbox-original" id="lightboxOriginal" href="#" target="_blank" rel="noopener noreferrer">查看大图 <span aria-hidden="true">↗</span></a></figure></div><div class="project-modal" id="projectModal" role="dialog" aria-modal="true" aria-label="作品详情"><div class="project-dialog"><button class="icon-btn close-modal" data-close="projectModal" aria-label="关闭">${icon('close')}</button><div id="projectModalContent"></div></div></div>`;
}
function floatingTools() {
  return `<div class="floating-tools"><button class="progress-btn" id="backTop" aria-label="返回顶部"><svg width="41" height="41" viewBox="0 0 41 41"><circle cx="20.5" cy="20.5" r="18" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="2"/><circle id="progressCircle" cx="20.5" cy="20.5" r="18" fill="none" stroke="var(--mint)" stroke-width="2" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="113"/></svg><span class="progress-value" id="progressValue">0%</span></button><button class="icon-btn" id="floatingTheme" aria-label="切换主题">${icon('moon', 16)}</button></div>`;
}
function footer() { return `<footer class="site-footer"><div class="footer-inner"><span>笺离的个人空间 · JIANLI SPACE</span><span>把喜欢的事，做成自己的风景。 © 2026</span><span>Made slowly, updated often.</span></div></footer>`; }

const viewFactories = { home: homeView, articles: articlesView, photos: photosView, projects: projectsView, anime: animeView, picks: picksView };
let renderSequence = 0;

async function renderCurrentView() {
  const sequence = ++renderSequence;
  await loadDataForView(state.view);
  if (sequence !== renderSequence) return;
  const main = document.querySelector('#mainContent');
  const factory = viewFactories[state.view] || homeView;
  if (!main) return;
  main.innerHTML = factory();
  main.querySelector('.page-view')?.classList.add('active');
  bindCurrentViewEvents();
}

async function render() {
  app.innerHTML = `<a class="skip-link" href="#homeContent">跳到主要内容</a>${header()}${mobileMenu()}<main id="mainContent"></main>${footer()}${modals()}${floatingTools()}`;
  bindEvents();
  await renderCurrentView();
  updateThemeIcons();
}

let menuTrigger = null;
function openMobileMenu() {
  const menu = document.querySelector('#mobileMenu');
  if (!menu) return;
  menuTrigger = document.querySelector('#menuToggle');
  menu.hidden = false;
  requestAnimationFrame(() => menu.classList.add('open'));
  document.body.style.overflow = 'hidden';
  document.querySelector('#menuToggle')?.setAttribute('aria-expanded', 'true');
  menu.querySelector('.mobile-menu-link')?.focus({ preventScroll: true });
}
function closeMobileMenu({ restore = true } = {}) {
  const menu = document.querySelector('#mobileMenu');
  if (!menu) return;
  menu.classList.remove('open');
  menu.hidden = true;
  document.body.style.overflow = '';
  document.querySelector('#menuToggle')?.setAttribute('aria-expanded', 'false');
  if (restore) menuTrigger?.focus({ preventScroll: true });
  menuTrigger = null;
}
async function setView(view, updateHash = true) {
  if (!viewFactories[view]) return;
  document.querySelectorAll('.drawer-backdrop.open,.lightbox.open,.project-modal.open').forEach((node) => node.classList.remove('open'));
  lastTrigger = null;
  state.view = view;
  renderCurrentView();
  document.querySelectorAll('.nav-link').forEach((node) => node.classList.toggle('active', node.dataset.view === view));
  document.querySelector('#siteHeader')?.classList.toggle('on-hero', view === 'home' && window.scrollY < 50);
  closeMobileMenu({ restore: false });
  if (updateHash && location.hash !== `#/${view}`) history.pushState(null, '', `#/${view}`);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function updateThemeIcons() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('#themeToggle,#floatingTheme').forEach((button) => { if (button) button.innerHTML = icon(dark ? 'sun' : 'moon', 17); });
}
function toggleTheme() { const root = document.documentElement; const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.classList.add('theme-switching'); root.dataset.theme = next; localStorage.setItem('jianli-theme', next); updateThemeIcons(); requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching'))); }
function articleBlock(block) {
  if (block.type === 'paragraph') return `<p>${block.text}</p>`;
  if (block.type === 'image') return `<figure class="article-figure"><img src="${assetUrl(block.src)}" alt="${block.alt}" loading="lazy" />${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}</figure>`;
  if (block.type === 'verse') return `<div class="article-verse">${block.lines.map((line) => `<p class="verse-line">${line}</p>`).join('')}</div>`;
  if (block.type === 'quote') return `<blockquote>${block.text}</blockquote>`;
  return '';
}

let lastTrigger = null;
function rememberTrigger() { lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null; }
function focusModal(id) { document.querySelector(`#${id} .close-modal`)?.focus({ preventScroll: true }); }
const articleGridContent = () => { const list = filteredArticles(); return list.length ? list.map((item) => articleCard(item, true)).join('') : `<div class="empty-state"><b>没有找到匹配的文章</b>换个关键词，或者清空筛选条件再试一次。<br><button type="button" data-reset-articles>显示全部文章</button></div>`; };
function openArticle(id) {
  const item = articles.find((article) => article.id === id); if (!item) return;
  const sections = item.sections || [];
  const toc = sections.filter((section) => section.heading).map((section) => `<a href="#article-section-${sections.indexOf(section)}">${section.heading}</a>`).join('');
  const body = sections.map((section, index) => `<section class="reader-section" id="article-section-${index}">${section.heading ? `<h3 class="reader-heading level-${section.level || 2}">${section.heading}</h3>` : ''}${section.blocks.map(articleBlock).join('')}</section>`).join('');
  const tags = (item.tags || []).map((tag) => `<span>#${tag}</span>`).join('');
  document.querySelector('#articleDrawerContent').innerHTML = `<div class="drawer-meta">${item.category} · ${item.date} · ${item.readTime} · ${item.wordCount || '—'} 字</div><h2>${item.title}</h2><p class="section-sub">${item.excerpt}</p><div class="article-tags">${tags}</div><div class="reader-layout"><aside class="reader-toc"><strong>目录</strong>${toc}</aside><div class="reader-main"><div class="drawer-cover"><img src="${assetUrl(item.cover)}" alt="${item.title}"${item.coverPosition ? ` style="object-position:${item.coverPosition}"` : ''} /></div><div class="article-body">${body}</div><div class="article-source"><p>${item.editionNote || ''}</p><a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">QQ空间原文 · ${item.sourceDate} ${icon('external', 12)}</a></div></div></div>`;
  document.querySelectorAll('.reader-toc a').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  rememberTrigger(); document.querySelector('#articleDrawer').classList.add('open'); document.body.style.overflow = 'hidden'; focusModal('articleDrawer');
}
function openPhoto(id) { const item = photoById.get(id); if (!item) return; const group = photoGroups.find((entry) => entry.id === item.groupId); const index = group?.items.indexOf(id) ?? -1; if (!group || index < 0) return; state.photoGroupId = group.id; state.photoIndex = index; showPhoto(); rememberTrigger(); document.querySelector('#lightbox').classList.add('open'); document.body.style.overflow = 'hidden'; focusModal('lightbox'); }
function openPhotoGroup(id) { const group = photoGroups.find((entry) => entry.id === id); if (group?.items.length) openPhoto(group.items[0]); }
function showPhoto() {
  const group = photoGroups.find((entry) => entry.id === state.photoGroupId); if (!group) return;
  const item = photoById.get(group.items[state.photoIndex]); if (!item) return;
  const image = document.querySelector('#lightboxImage'); image.src = assetUrl(item.full); image.alt = item.alt;
  const large = document.querySelector('#lightboxOriginal'); large.href = assetUrl(item.full); large.title = `查看高清大图 · 原图 ${item.width} × ${item.height} 像素`;
  document.querySelector('#lightboxCaption').textContent = `${group.title} · ${state.photoIndex + 1} / ${group.items.length}`;
}
function stepPhoto(direction) { const group = photoGroups.find((entry) => entry.id === state.photoGroupId); if (!group) return; state.photoIndex = (state.photoIndex + direction + group.items.length) % group.items.length; showPhoto(); }
function openProject(id) { const item = projects.find((project) => project.id === id); if (!item) return; const links = (item.links || []).map((link) => `<a href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label} ${icon('external', 12)}</a>`).join(''); document.querySelector('#projectModalContent').innerHTML = `<div class="project-cover"><img src="${assetUrl(item.cover)}" alt="${item.title}界面截图" /></div><div class="project-copy"><div class="project-index">${item.index} · 项目档案</div><span class="project-type">${item.type}</span><h3>${item.title}</h3><p>${item.description}</p><p class="media-note">${item.mediaNote}</p><div class="project-footer"><span>${item.role}</span><div class="stack">${item.stack.map((tag) => `<span>${tag}</span>`).join('')}</div>${links}</div></div>`; rememberTrigger(); document.querySelector('#projectModal').classList.add('open'); document.body.style.overflow = 'hidden'; focusModal('projectModal'); }
function closeModal(id) { document.querySelector(`#${id}`)?.classList.remove('open'); if (!document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open')) { document.body.style.overflow = ''; if (lastTrigger) { lastTrigger.focus({ preventScroll: true }); lastTrigger = null; } } }
function selectMusic(id) {
  const track = musicById.get(id); if (!track) return;
  const playlist = playlistById.get(track.playlistId); if (!playlist) return;
  state.musicTrackId = id;
  const art = document.querySelector('#musicArt'); if (art) { art.src = assetUrl(track.cover); art.alt = `${track.album} · ${track.title} 的专辑封面`; }
  const title = document.querySelector('#musicTitle'); if (title) title.textContent = track.title;
  const artist = document.querySelector('#musicArtist'); if (artist) artist.textContent = track.artists.join(' / ');
  const from = document.querySelector('#musicFrom'); if (from) from.textContent = `${track.playlist} · 自建歌单`;
  const mode = document.querySelector('#musicMode'); if (mode) { mode.textContent = track.full ? '完整可听' : '官方试听'; mode.className = `music-mode ${track.full ? 'is-full' : 'is-preview'}`; }
  const frame = document.querySelector('#musicFrame'); if (frame) { frame.title = `QQ 音乐官方播放器：${track.title}`; frame.src = musicEmbedUrl(track); }
  const note = document.querySelector('#musicPreviewNote'); if (note) note.textContent = track.full ? '完整曲目可播放整首。' : '官方试听约 60 秒，达到试听上限后会自动停止。';
  const link = document.querySelector('#musicPlaylistLink'); if (link) { link.href = playlist.shareUrl; link.textContent = `打开《${playlist.title}》完整歌单 ↗`; }
  document.querySelectorAll('#homeMusic .music-pick').forEach((button) => { const active = button.dataset.musicId === id; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
}

function bindEvents() {
  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelector('#themeToggle')?.addEventListener('click', toggleTheme); document.querySelector('#floatingTheme')?.addEventListener('click', toggleTheme);
  document.querySelector('#menuToggle')?.addEventListener('click', () => { if (document.querySelector('#mobileMenu')?.classList.contains('open')) closeMobileMenu(); else openMobileMenu(); });
  document.querySelector('#mobileMenuClose')?.addEventListener('click', () => closeMobileMenu());
  document.querySelector('#mobileMenu')?.addEventListener('click', (event) => { if (event.target.id === 'mobileMenu') closeMobileMenu(); });
  document.querySelector('#mobileThemeToggle')?.addEventListener('click', toggleTheme);
  document.querySelectorAll('[data-scroll]').forEach((button) => button.addEventListener('click', () => document.querySelector(`#${button.dataset.scroll}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })));
  document.querySelector('#newQuote')?.addEventListener('click', () => { state.quoteIndex = (state.quoteIndex + 1) % quotes.length; const node = document.querySelector('#quoteText'); if (!node) return; node.textContent = quotes[state.quoteIndex]; node.classList.remove('quote-refresh'); void node.offsetWidth; node.classList.add('quote-refresh'); });
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.close)));
  document.querySelector('#articleDrawer')?.addEventListener('click', (event) => { if (event.target.id === 'articleDrawer') closeModal('articleDrawer'); });
  document.querySelector('#lightbox')?.addEventListener('click', (event) => { if (event.target.id === 'lightbox') closeModal('lightbox'); });
  document.querySelector('#projectModal')?.addEventListener('click', (event) => { if (event.target.id === 'projectModal') closeModal('projectModal'); });
  document.querySelector('#prevPhoto')?.addEventListener('click', () => stepPhoto(-1)); document.querySelector('#nextPhoto')?.addEventListener('click', () => stepPhoto(1));
  document.querySelector('#backTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
function bindHeroMotion() {
  const hero = document.querySelector('.hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
  let frame = 0;
  const reset = () => {
    hero.style.setProperty('--hero-px', '0');
    hero.style.setProperty('--hero-py', '0');
  };
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - .5) * 2;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      hero.style.setProperty('--hero-px', x.toFixed(3));
      hero.style.setProperty('--hero-py', y.toFixed(3));
    });
  }, { passive: true });
  hero.addEventListener('pointerleave', reset, { passive: true });
}
function bindCurrentViewEvents() {
  bindHeroMotion();
  document.querySelectorAll('#mainContent [data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelectorAll('#mainContent [data-scroll]').forEach((button) => button.addEventListener('click', () => document.querySelector(`#${button.dataset.scroll}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })));
  document.querySelector('#articleSearch')?.addEventListener('input', (event) => { state.articleQuery = event.target.value; const grid = document.querySelector('#articleGrid'); if (grid) grid.innerHTML = articleGridContent(); bindDynamicEvents(); });
  document.querySelectorAll('[data-filter-type]').forEach((button) => button.addEventListener('click', () => { const type = button.dataset.filterType; if (type === 'article') state.articleFilter = button.dataset.filter; if (type === 'photo') state.photoFilter = button.dataset.filter; if (type === 'anime') state.animeFilter = button.dataset.filter; renderCurrentView(); }));
  document.querySelectorAll('[data-feature-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.featureView)));
  bindDynamicEvents();
}
function bindDynamicEvents() { document.querySelectorAll('[data-reset-articles]').forEach((button) => button.addEventListener('click', () => { state.articleQuery = ''; state.articleFilter = '全部'; renderCurrentView(); })); document.querySelectorAll('.open-article').forEach((button) => button.addEventListener('click', () => openArticle(button.dataset.id))); document.querySelectorAll('[data-anime-source]').forEach((button) => button.addEventListener('click', () => openArticle(button.dataset.animeSource))); document.querySelectorAll('[data-group-id]').forEach((button) => button.addEventListener('click', () => openPhotoGroup(button.dataset.groupId))); document.querySelectorAll('[data-project-id]').forEach((button) => button.addEventListener('click', () => openProject(button.dataset.projectId))); document.querySelectorAll('[data-music-id]').forEach((button) => button.addEventListener('click', () => selectMusic(button.dataset.musicId))); }

document.addEventListener('keydown', (event) => { if (event.key === 'Tab') { const modal = document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open,.mobile-menu.open'); if (modal) { const focusables = [...modal.querySelectorAll('button,a,input,[tabindex]:not([tabindex="-1"])')].filter((node) => !node.disabled && node.offsetParent !== null); if (focusables.length) { const first = focusables[0], last = focusables[focusables.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } } } if (event.key === 'Escape') { document.querySelectorAll('.drawer-backdrop.open,.lightbox.open,.project-modal.open').forEach((node) => closeModal(node.id)); closeMobileMenu(); } if (event.key === 'ArrowLeft' && document.querySelector('#lightbox.open')) stepPhoto(-1); if (event.key === 'ArrowRight' && document.querySelector('#lightbox.open')) stepPhoto(1); });
let scrollQueued = false;
window.addEventListener('scroll', () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; const header = document.querySelector('#siteHeader'); header?.classList.toggle('scrolled', window.scrollY > 30); if (state.view === 'home') header?.classList.toggle('on-hero', window.scrollY < 50); const total = document.documentElement.scrollHeight - window.innerHeight; const progress = total > 0 ? Math.min(100, Math.round(window.scrollY / total * 100)) : 0; const circle = document.querySelector('#progressCircle'); if (circle) circle.style.strokeDashoffset = `${113 - (113 * progress / 100)}`; const value = document.querySelector('#progressValue'); if (value) value.textContent = `${progress}%`; }); }, { passive: true });

const savedTheme = localStorage.getItem('jianli-theme'); if (savedTheme === 'dark' || (!savedTheme && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.dataset.theme = 'dark';
const initialView = location.hash.startsWith('#/') ? location.hash.slice(2) : 'home';
if (['home','articles','photos','projects','anime','picks'].includes(initialView)) state.view = initialView;
await render();
window.addEventListener('hashchange', () => {
  if (!location.hash.startsWith('#/')) return;
  const next = location.hash.slice(2);
  if (['home','articles','photos','projects','anime','picks'].includes(next) && next !== state.view) setView(next, false);
});

