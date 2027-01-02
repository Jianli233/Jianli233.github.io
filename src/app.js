import './wallpapers.js?v=0e1ce442ccc1';
import { scenePicture, sceneButton, header, hero, icon } from './opening.js?v=0e1ce442ccc1';
import {first,latest,readCache,art} from './daily-feed.js?v=art2'
function refreshLetter(){
  if(!document.querySelector('[data-letter-title]'))return
  const paint=(a, withPicture=true)=>{
    const cover=document.querySelector('.letter-card img')
    if (withPicture && cover && art(a) && cover.dataset.edition !== a.date) {
      cover.dataset.edition = a.date
      cover.dataset.fallback = art(a)
      cover.src = previewUrl(art(a))
    }
    document.querySelectorAll('[data-letter-title]').forEach(el=>el.textContent=a.title)
    document.querySelectorAll('[data-letter-summary]').forEach(el=>el.textContent=a.summary)
    document.querySelectorAll('[data-letter-date]').forEach(el=>{el.dateTime=a.date;el.textContent=a.date.replaceAll('-','.')})
    document.querySelectorAll('[data-letter-author]').forEach(el=>el.textContent=a.author||'笺离')
  }
  const cached = readCache() || first
  paint(cached, false)
  const showCached = () => paint(readCache() || cached)
  const timeout = setTimeout(showCached, 1500)
  latest().then(a=>paint(a)).catch(showCached).finally(()=>clearTimeout(timeout))
}
window.addEventListener('pageshow',e=>{if(e.persisted){closeMobileMenu();refreshLetter()}})
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshLetter()})
import { assetVersion } from './asset-version.js?v=9781e78413f9';
let film3dSection, stage3dSection, wall3dSection, initSpace3D;
// Keep gallery records, song lists, and article bodies off the first request.
const landing = {"site":{"title":"笺离的个人空间","eyebrow":"JIANLI / PERSONAL SPACE","nickname":"笺离 Jianli","bio":"ACGN文化爱好者，二次元摄影，喜欢平常做一个死宅，但也有探索世界的决心！","slogan":"想做好，就能做好；一直做，就会擅长。","avatar":"/images/avatar.webp","social":[{"label":"GitHub","href":"https://github.com/Jianli233","icon":"github"},{"label":"抖音","href":"https://v.douyin.com/8ZlmarNrS5E/","icon":"play"},{"label":"Email","href":"mailto:1099619666@qq.com","icon":"mail"}],"contacts":{"douyinName":"笺离（求关注）","douyinId":"Jianl1233","qq":"1099619666","wechat":"ADC38583500"},"tags":["ACGN","摄影","Windows","AI 工具","旅行","观影"]},"quotes":["想做好，就能做好；一直做，就会擅长。","慢一点，把喜欢的事情做成自己的风景。","把灵感收好，下一次就从这里出发。","愿每一次按下快门，都留住一点心动。"],"featuredMusic":[{"id":"666418250","mid":"003EqL230a1t1U","playlistId":"huayu","playlist":"华语","title":"心似烟火","artists":["陈壹千"],"album":"心似烟火","duration":274,"full":true,"cover":"/images/music/tracks/666418250.webp","songtype":0},{"id":"107762070","mid":"001hs89m3C5p3g","playlistId":"huayu","playlist":"华语","title":"小半","artists":["陈粒"],"album":"小梦大半","duration":297,"full":true,"cover":"/images/music/tracks/107762070.webp","songtype":0},{"id":"260678","mid":"003aAPj81VWrbL","playlistId":"eason","playlist":"Eason","title":"富士山下","artists":["陈奕迅"],"album":"What's Going On...?","duration":259,"full":false,"cover":"/images/music/tracks/260678.webp","songtype":0},{"id":"1260809","mid":"002haf0P2Op4V3","playlistId":"eason","playlist":"Eason","title":"七百年后","artists":["陈奕迅"],"album":"H3M","duration":262,"full":false,"cover":"/images/music/tracks/1260809.webp","songtype":0},{"id":"269532907","mid":"003iNPWZ1YV4Ed","playlistId":"jpop","playlist":"J-POP","title":"瞳をとじて (轻闭双眼)","artists":["平井堅 (ひらい けん)"],"album":"Hitomiotojite","duration":340,"full":false,"cover":"/images/music/tracks/269532907.webp","songtype":0},{"id":"425161454","mid":"001nLFz11zuEbC","playlistId":"jpop","playlist":"J-POP","title":"Here, the world!","artists":["sumimi"],"album":"Here, the world!","duration":263,"full":false,"cover":"/images/music/tracks/425161454.webp","songtype":0},{"id":"803091","mid":"000hKExu4NKebu","playlistId":"jpop","playlist":"J-POP","title":"一番の宝物 (最珍贵的宝物) (Yui final ver.)","artists":["LiSA (织部里沙)"],"album":"一番の宝物～Yui final ver.～","duration":368,"full":true,"cover":"/images/music/tracks/803091.webp","songtype":0},{"id":"265555803","mid":"000cCSkI1ctH9o","playlistId":"jpop","playlist":"J-POP","title":"春を告げる (宣告春天)","artists":["yama"],"album":"春を告げる","duration":196,"full":true,"cover":"/images/music/tracks/265555803.webp","songtype":0}],"articles":[{"id":"1763839954","category":"游戏 · 剧情","date":"2025-11-23","title":"“爱一如初见”浅谈崩铁3.0大版本剧情内涵","excerpt":"翁法罗斯是一台反复演算的机器，也是一群人真实活过的地方。通关以后，我总想起那个只能留在过去的女孩。","tags":["崩坏：星穹铁道","翁法罗斯","昔涟","含 3.x 剧透"],"cover":"/images/articles/1763839954-01.webp","editionNote":"据 2025-11-23 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1763839954","sourceDate":"2025-11-23 03:32","wordCount":1313,"readTime":"约 4 分钟","coverWidth":1920,"coverHeight":1097},{"id":"1736931316","category":"动画 · 评论","date":"2025-01-15","title":"“终将挣脱命运，生如夏花绚烂”《末日三问》的毁灭美学","excerpt":"十二集的篇幅，不必强求完整群像。能把珂朵莉短暂而幸福的一生写完，已经很了不起。","tags":["末日三问","珂朵莉","轻改动画","物哀"],"cover":"/images/articles/1736931316-01.webp","editionNote":"据 2025-01-15 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1736931316","sourceDate":"2025-01-15 16:55","wordCount":984,"readTime":"约 3 分钟","coverWidth":1920,"coverHeight":1080},{"id":"1727719229","category":"动画 · 评论","date":"2024-10-01","title":"『只有你是天蓝色』，浅谈败犬女主全剧的精彩之处","excerpt":"当恋爱喜剧把镜头转向“败犬”，它没有替她们安排新的恋情，而是让她们重新站起来。","tags":["败犬女主太多了！","A-1 Pictures","轻改动画","恋爱喜剧"],"cover":"/images/articles/1727719229-01.webp","editionNote":"据 2024-10-01 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1727719229","sourceDate":"2024-10-01 02:00","wordCount":1360,"readTime":"约 4 分钟","coverWidth":1920,"coverHeight":1080},{"id":"1677845298","category":"游戏 · 回忆","date":"2023-03-03","title":"谈崩坏三主线完结：当一个故事结束时，我们总会想起她的开始","excerpt":"从 2017 年的夏日午后，到 2023 年的《毕业旅行》，崩坏三陪了我很久。","tags":["崩坏3","米哈游","毕业旅行","游戏回忆"],"cover":"/images/articles/1677845298-01.webp","editionNote":"据 2023-03-03 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1677845298","sourceDate":"2023-03-03 20:08","wordCount":958,"readTime":"约 3 分钟","coverWidth":1920,"coverHeight":1080},{"id":"1672505042","category":"年度片单","date":"2023-01-01","title":"走过京都的古道，穿过夜之城的霓虹，听到下北泽摇滚乐章。","excerpt":"2022 年的私人片单：第一名给《孤独摇滚》，后面是辉告三和《边缘行者》。","tags":["2022 年度动画","孤独摇滚","辉夜大小姐想让我告白","赛博朋克：边缘行者"],"cover":"/images/articles/1672505042-10.webp","editionNote":"据 2023-01-01 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1672505042","sourceDate":"2023-01-01 00:44","wordCount":670,"readTime":"约 2 分钟","coverWidth":1920,"coverHeight":1080},{"id":"1661856001","category":"动画 · 评论","date":"2022-08-30","title":"简评无职转生：正视作品的责任与差评的权利","excerpt":"我喜欢《无职转生》，也不打算假装它毫无争议。但评价一部作品，和审判喜欢它的人，是两码事。","tags":["无职转生","豆瓣评分","动画评论","差评"],"cover":"/images/anime/banners/mushoku.webp","editionNote":"据 2022-08-30 的 QQ 日志原文整理改写，保留原有立场与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1661856001","sourceDate":"2022-08-30 18:40","wordCount":1003,"readTime":"约 3 分钟","coverWidth":1900,"coverHeight":400},{"id":"1645075169","category":"诗 · 翻译","date":"2022-02-17","title":"旅人","excerpt":"译自《无职转生》第一季主题曲《旅人の唄》。个人翻译，整理成诗；原译保留。","tags":["译诗","无职转生","旅人の唄","歌词翻译"],"cover":"/images/articles/1645075169-01.webp","editionNote":"原译保留，仅调整分行与排版。译文来自 2022-02-17 日志及其评论区说明。","coverPosition":"50% 32%","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1645075169","sourceDate":"2022-02-17 13:19","wordCount":250,"readTime":"约 1 分钟","coverWidth":1280,"coverHeight":720},{"id":"1631165940","category":"游戏 · 回忆","date":"2021-09-09","title":"再会，我们的朋友！","excerpt":"联机侠停运那天，我重新想起从 2014 年就陪着我的方块世界。","tags":["我的世界","联机侠","VK","游戏回忆"],"cover":"/images/articles/1631165940-01.webp","editionNote":"据 2021-09-09 的 QQ 日志原文整理改写，保留原有经历与观点。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1631165940","sourceDate":"2021-09-09 13:39","wordCount":932,"readTime":"约 3 分钟","coverWidth":800,"coverHeight":412},{"id":"1628830174","category":"动画 · 回忆","date":"2021-08-13","title":"再见了，所有的Evangelion！","excerpt":"EVA 完结以后，我才发现“再见”不是告别，而是把那些年留给我的东西继续带在身上。","tags":["Evangelion","EVA","庵野秀明","青春"],"cover":"/images/anime/banners/evangelion.webp","editionNote":"据 2021-08-13 的 QQ 日志原文整理改写，保留原有观点与经历。","sourceUrl":"https://user.qzone.qq.com/1099619666/blog/1628830174","sourceDate":"2021-08-13 12:49","wordCount":1038,"readTime":"约 3 分钟","coverWidth":1900,"coverHeight":400}],"photos":[{"id":"light-01","date":"2026-12-26"},{"id":"light-02","date":"2026-12-26"},{"id":"light-03","date":"2026-12-26"},{"id":"light-04","date":"2026-12-26"},{"id":"light-05","date":"2026-12-26"},{"id":"light-06","date":"2026-12-26"},{"id":"light-07","date":"2026-12-26"},{"id":"light-08","date":"2026-12-26"},{"id":"light-09","date":"2026-12-26"},{"id":"light-10","date":"2026-12-26"},{"id":"light-11","date":"2026-12-26"},{"id":"light-12","date":"2026-12-26"},{"id":"light-13","date":"2026-12-26"},{"id":"light-14","date":"2026-12-26"},{"id":"light-15","date":"2026-12-26"},{"id":"light-16","date":"2026-12-26"},{"id":"light-17","date":"2026-12-26"},{"id":"light-18","date":"2026-12-26"},{"id":"light-19","date":"2026-12-26"},{"id":"light-20","date":"2026-12-26"},{"id":"light-21","date":"2026-12-26"},{"id":"light-22","date":"2026-12-26"},{"id":"light-23","date":"2026-12-26"},{"id":"light-24","date":"2026-12-26"},{"id":"light-25","date":"2026-12-26"},{"id":"light-26","date":"2026-12-26"},{"id":"light-27","date":"2026-12-26"},{"id":"light-28","date":"2026-12-26"},{"id":"light-29","date":"2026-12-26"},{"id":"light-30","date":"2026-12-26"},{"id":"light-31","date":"2026-12-26"},{"id":"light-32","date":"2026-12-26"},{"id":"light-33","date":"2026-12-26"},{"id":"light-34","date":"2026-12-26"},{"id":"light-35","date":"2026-12-26"},{"id":"light-36","date":"2026-12-26"},{"id":"light-37","date":"2026-12-26"},{"id":"light-38","date":"2026-12-26"},{"id":"light-39","date":"2026-12-26"},{"id":"light-40","date":"2026-12-26"},{"id":"light-41","date":"2026-12-26"},{"id":"light-42","date":"2026-12-26"},{"id":"light-43","date":"2026-12-26"},{"id":"light-44","date":"2026-12-26"},{"id":"light-45","date":"2026-12-26"},{"id":"light-46","date":"2026-12-26"},{"id":"light-47","date":"2026-12-26"},{"id":"light-48","date":"2026-12-26"},{"id":"light-49","date":"2026-12-26"},{"id":"light-50","date":"2026-12-26"},{"id":"light-51","date":"2026-12-26"},{"id":"light-52","date":"2026-12-26"},{"id":"light-53","date":"2026-12-26"},{"id":"light-54","date":"2026-12-26"},{"id":"light-55","date":"2026-12-26"},{"id":"light-56","date":"2026-12-26"},{"id":"light-57","date":"2026-12-26"},{"id":"light-58","date":"2026-12-26"},{"id":"light-59","date":"2026-12-26"},{"id":"light-60","date":"2026-12-26"},{"id":"light-61","date":"2026-12-26"},{"id":"light-62","date":"2026-12-26"},{"id":"light-63","date":"2026-12-26"}],"photoGroups":[{"title":"抬头看见好天气","items":["light-01"],"tag":"城市"},{"title":"城市入夜以后","items":["light-62"],"tag":"城市"},{"title":"花开的时候","items":["light-45"],"tag":"花与天空"},{"title":"纸片和屏幕里的二次元","items":["light-08"],"tag":"二次元"},{"title":"和鸣人一起吃碗面","items":["light-10"],"tag":"餐桌"},{"title":"在展馆里逛了一下午","items":["light-17"],"tag":"展馆现场"},{"title":"IEM 成都 2025","items":["light-18"],"tag":"展馆现场"},{"title":"水边的一天","items":["light-46"],"tag":"城市"},{"title":"湖边吹风的下午","items":["light-22"],"tag":"自然"},{"title":"水边的小邻居","items":["light-24"],"tag":"自然"},{"title":"面包和甜点，趁热","items":["light-30"],"tag":"餐桌"},{"title":"高达基地走不动路","items":["light-34"],"tag":"二次元"},{"title":"漫展上遇见角色们","items":["light-12"],"tag":"人物"},{"title":"商场里撞见二次元","items":["light-60"],"tag":"二次元"},{"title":"山城的白天与夜晚","items":["light-53"],"tag":"城市"}],"projects":[{"index":"01","title":"造物罗盘","short":"本地优先的 Windows 桌面整理工具，识别 AI 图片、视频、生成文件与可清理内容。","cover":"/images/project1-real.png"},{"index":"02","title":"连接中枢","short":"ChatGPT / Codex 连接诊断工具，把双路检测、日志统计和可取消重启放进一个窗口。","cover":"/images/project2-real.png"},{"index":"04","title":"文稿批改台","short":"把文档批注、模型改稿和链接清洗收进一个本地优先的工作台。","cover":"/images/project4-tool.jpg"}],"anime":[{"id":"evangelion","title":"新世纪福音战士","group":"认真写过"},{"id":"worldend","title":"末日时在做什么？有没有空？可以来拯救吗？","group":"认真写过"},{"id":"mushoku","title":"无职转生～到了异世界就拿出真本事～","group":"认真写过"},{"id":"makeine","title":"败犬女主太多了！","group":"认真写过"},{"id":"heavenly","title":"天国大魔境","group":"认真写过"},{"id":"bocchi","title":"孤独摇滚！","group":"认真写过"},{"id":"kaguya3","title":"辉夜大小姐想让我告白 第三季","group":"认真写过"},{"id":"edgerunners","title":"赛博朋克：边缘行者","group":"认真写过"},{"id":"sao","title":"刀剑神域","group":"顺带提到"},{"id":"fmab","title":"钢之炼金术师 FULLMETAL ALCHEMIST","group":"顺带提到"},{"id":"aot","title":"进击的巨人","group":"顺带提到"},{"id":"akira","title":"阿基拉","group":"顺带提到"},{"id":"astroboy","title":"铁臂阿童木","group":"顺带提到"},{"id":"gits","title":"攻壳机动队","group":"顺带提到"},{"id":"tokyoghoul","title":"东京喰种","group":"顺带提到"},{"id":"parasyte","title":"寄生兽 生命的准则","group":"顺带提到"},{"id":"umaru","title":"干物妹！小埋","group":"顺带提到"},{"id":"konosuba","title":"为美好的世界献上祝福！","group":"顺带提到"},{"id":"dal","title":"约会大作战","group":"顺带提到"},{"id":"ajin","title":"亚人","group":"顺带提到"},{"id":"naruto","title":"火影忍者","group":"顺带提到"},{"id":"demonslayer","title":"鬼灭之刃","group":"顺带提到"},{"id":"jujutsu","title":"咒术回战","group":"顺带提到"},{"id":"umamusume","title":"赛马娘 Pretty Derby","group":"顺带提到"},{"id":"zombieland","title":"佐贺偶像是传奇","group":"顺带提到"},{"id":"threbody2","title":"我的三体：章北海传","group":"只在引文里出现"},{"id":"hikaru","title":"棋魂","group":"只在引文里出现"},{"id":"codegeass","title":"Code Geass 反叛的鲁路修","group":"只在引文里出现"},{"id":"psychopass","title":"心理测量者","group":"只在引文里出现"},{"id":"madoka","title":"魔法少女小圆","group":"只在引文里出现"}],"musicPlaylists":[{"id":"huayu","title":"华语","shareUrl":"https://c6.y.qq.com/base/fcgi-bin/u?__=RKMrcSacU4aK","count":79},{"id":"eason","title":"Eason","shareUrl":"https://c6.y.qq.com/base/fcgi-bin/u?__=s2CLp7acUxTj","count":15},{"id":"jpop","title":"J-POP","shareUrl":"https://c6.y.qq.com/base/fcgi-bin/u?__=0ngyu9acUJhH","count":111}]};

const app = document.querySelector('#app');
let site = { eyebrow: 'JIANLI / PERSONAL SPACE', bio: '', avatar: '', nickname: '笺离 Jianli', social: [], tags: [], contacts: {} };
let quotes = [];
let articles = [];
let photos = [];
let photoGroups = [];
let projects = [];
let anime = [];
let animeEssays = {}, animeNotes = {};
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
  home: landing ? [] : ['site', 'articles', 'photos', 'projects', 'anime', 'music'],
  articles: ['articles'],
  photos: ['photos','space'],
  projects: ['projects','space'],
  anime: ['anime', 'articles', 'anime-notes','space'],
  picks: ['music'],
};

const routeMeta = {
  home: { num: '', tag: '', label: '首页' },
  articles: { num: '01', tag: 'ARTICLES · 九篇日志', label: '文章' },
  photos: { num: '02', tag: 'LIGHT NOTES · 十五组光影', label: '光影记录' },
  projects: { num: '03', tag: 'PROJECT ARCHIVE · 三个作品', label: '作品' },
  anime: { num: '04', tag: 'ANIME · 三十部片单', label: '番剧' },
  picks: { num: '05', tag: 'PICKS · 三份歌单 · 205 首', label: '好物' }
};
function announce(text) { const node = document.querySelector('#srStatus'); if (node) node.textContent = text; }
function syncNav() {
  document.querySelectorAll('.nav-link').forEach((node) => {
    const active = node.dataset.view === state.view;
    node.classList.toggle('active', active);
    if (active) node.setAttribute('aria-current', 'page'); else node.removeAttribute('aria-current');
  });
}
function updateRouteCanvas() {
  const meta = routeMeta[state.view] || routeMeta.home;
  document.body.dataset.view = state.view;
  const num = document.querySelector('#routeCanvasNum'); if (num) num.textContent = meta.num;
  const tag = document.querySelector('#routeCanvasTag'); if (tag) tag.textContent = meta.tag;
  document.querySelector('.wp-glow')?.style.removeProperty('--highlight');
}

function rebuildDataIndexes() {
  articleFilters = ['全部', ...new Set(articles.map((item) => item.category))];
  photoFilters = ['全部', ...new Set(photoGroups.map((group) => group.tag))];
  animeFilters = ['全部', '独立短评', '专文', '年度片单', ...new Set(anime.map((item) => item.group))];
  photoById = new Map(photos.map((item) => [item.id, item]));
  musicById = new Map(featuredMusic.map((track) => [track.id, track]));
  playlistById = new Map(musicPlaylists.map((playlist) => [playlist.id, playlist]));
  playlistTrackCount = musicPlaylists.reduce((total, playlist) => total + playlist.count, 0);
  if (!state.musicTrackId && featuredMusic[0]) state.musicTrackId = featuredMusic[0].id;
}

async function loadDataForView(view) {
  if (view === 'home' && landing && !loadedData.has('site')) {
    ({site, quotes} = landing);
    if (!loadedData.has('articles')) articles = landing.articles;
    if (!loadedData.has('photos')) ({photos, photoGroups} = landing);
    if (!loadedData.has('projects')) projects = landing.projects;
    if (!loadedData.has('anime')) anime = landing.anime;
    if (!loadedData.has('music')) ({musicPlaylists, featuredMusic} = landing);
    loadedData.add('site');
  }
  const names = routeData[view] || routeData.home;
  const pending = names.filter((name) => !loadedData.has(name));
  await Promise.all(pending.map(async (name) => {
    if (name === 'space') {
      ({film3dSection, stage3dSection, wall3dSection, initSpace3D} = await import('./space3d.js?v=0e1ce442ccc1'));
      loadedData.add(name);
      return;
    }
    const module = await import(`./data/${name}.js?v=0e1ce442ccc1`);
    if (name === 'site') ({ site, quotes } = module);
    if (name === 'articles') ({ articles } = module);
    if (name === 'photos') ({ photos, photoGroups } = module);
    if (name === 'projects') ({ projects } = module);
    if (name === 'anime-notes') ({ animeEssays, animeNotes } = module);
    if (name === 'anime') ({ anime } = module);
    if (name === 'music') ({ musicPlaylists, featuredMusic } = module);
    loadedData.add(name);
  }));
  rebuildDataIndexes();
}

// Build fills this list from files actually shipped. New daily editions keep
// their original URL until a matching small edition exists.
const previews = new Set(["1631165940-01.webp","1645075169-01.webp","1672505042-10.webp","1677845298-01.webp","1727719229-01.webp","1736931316-01.webp","1763839954-01.webp","2026-12-31.webp","2027-01-01.webp","2027-01-02.webp","avatar.webp","evangelion.webp","home-tiny.webp","home.webp","mobile-home-tiny.webp","mobile-home.webp","mushoku.webp","project1-real.webp","project2-real.webp","project4-tool.webp"]);
function previewUrl(path) {
  const name = path.split('/').pop().replace(/\.\w+$/, '.webp');
  return previews.has(name) ? assetUrl('/images/previews/' + name) : assetUrl(path);
}
const clockText = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
const musicEmbedUrl = (track) => `https://i.y.qq.com/n2/m/outchain/player/index.html?songid=${track.id}&songtype=${track.songtype || 0}`;
const assetUrl = (url) => typeof url === 'string' && url.startsWith('/') ? `${url}${url.includes('?') ? '&' : '?'}v=${assetVersion}` : url;
const currentMusic = () => musicById.get(state.musicTrackId) || featuredMusic[0];

const filterButtons = (filters, active, type) => filters.map((filter) => `<button class="filter-pill ${active === filter ? 'active' : ''}" data-filter-type="${type}" data-filter="${filter}" aria-pressed="${active === filter}">${filter}</button>`).join('');
const highlightText = (value) => {
  const query = state.articleQuery.trim();
  if (!query || typeof value !== 'string') return value;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return value.replace(new RegExp(`(${escaped})`, 'gi'), '<mark>$1</mark>');
};
const articleCard = (item, compact = false) => `<article class="${compact ? 'article-card' : 'content-card'}">
  <div class="card-media"><img src="${previewUrl(item.cover)}" data-fallback="${assetUrl(item.cover)}" alt="" width="${item.coverWidth || 800}" height="${item.coverHeight || 500}" loading="lazy" decoding="async"${item.coverPosition ? ` style="object-position:${item.coverPosition}"` : ''} /></div>
  <div class="card-copy"><div class="card-meta"><span>${item.category}</span><i></i><span>${item.date}</span></div>
  <h3>${highlightText(item.title)}</h3><p>${highlightText(item.excerpt)}</p>
  <div class="card-bottom"><span>${icon('clock', 12)} ${item.readTime}</span><span>${item.wordCount} 字</span><button class="open-link open-article" data-id="${item.id}" aria-haspopup="dialog">阅读全文 ${icon('arrow', 13)}</button></div></div>
</article>`;

function pageHeader(kicker, title, sub) {
  return `<div class="wp-panel" aria-hidden="true">${scenePicture(state.view)}</div>${sceneButton(state.view)}
    <div class="page-hero"><div class="section-kicker">${kicker}</div><h1 class="section-title">${title}</h1><p class="section-sub">${sub}</p></div>`;
}

function mobileMenu() {
  const links = [['home', '首页'], ['articles', '文章'], ['photos', '光影记录'], ['projects', '作品'], ['anime', '番剧'], ['picks', '好物']];
  return `<div class="mobile-menu" id="mobileMenu" role="dialog" aria-modal="true" aria-labelledby="mobileMenuTitle" hidden><div class="mobile-menu-panel"><div class="mobile-menu-head"><div><span class="section-kicker">JIANLI SPACE</span><h2 id="mobileMenuTitle">去哪里坐一会儿</h2></div><button class="icon-btn" id="mobileMenuClose" aria-label="关闭菜单">${icon('close')}</button></div><nav class="mobile-menu-links" aria-label="移动端主导航"><a class="mobile-menu-link nav-link daily-link" href="/daily/">每日一篇</a>${links.map(([id, label]) => `<button class="mobile-menu-link nav-link ${id === state.view ? 'active' : ''}" data-view="${id}"><span>${label}</span><span aria-hidden="true">↗</span></button>`).join('')}</nav><div class="mobile-menu-foot"><span>主题</span><button class="theme-choice" id="mobileThemeToggle" type="button">${icon('moon', 16)}<span>切换明暗</span></button></div></div></div>`;
}

const calm = matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active), (prefers-contrast: more)');
const finePointer = matchMedia('(pointer: fine) and (width > 800px)');
const hues = ['var(--pink)', 'var(--violet)', 'var(--ice)', '#ff95c4', '#afa1ff', '#ffa7cb', '#95bfff', '#fd79b6'];
function wallpaper() {
  return `<div class="wallpaper" id="wallpaper" aria-hidden="true">
    <div class="wp-grid"></div><div class="wp-glow"></div>
    <div class="wp-vinyl"><img loading="lazy" id="wpVinylImg" alt="" width="500" height="500" decoding="async"></div>
    <div class="wp-sweep"></div></div>`;
}
let sceneObserver;
function syncRecord(track) {
  if (!track) return;
  document.querySelector('#wpVinylImg').src = assetUrl(track.cover);
  document.body.dataset.wpTrack = String(track.id);
  document.body.style.setProperty('--record', hues[featuredMusic.indexOf(track)] || hues[0]);
}
function renderWallpaperPanel() {
  sceneObserver?.disconnect();
  const body = document.body;
  body.classList.remove('record-visible','atlas-visible');
  if (state.view === 'home') syncRecord(currentMusic());
  const atlas = document.querySelector('.hero-atlas,.wp-panel');
  const music = document.querySelector('#homeMusic');
  sceneObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.target.isConnected) continue;
      body.classList.toggle(entry.target === atlas ? 'atlas-visible' : 'record-visible',entry.isIntersecting);
    }
  });
  if (atlas) sceneObserver.observe(atlas);
  if (music) sceneObserver.observe(music);
}
function bindWallpaperPointer() {
  let frame = 0;
  window.addEventListener('pointermove', event => {
    if (calm.matches || !finePointer.matches || event.pointerType !== 'mouse' || frame || document.hidden) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const layer = document.querySelector('body.atlas-visible :is(.hero-atlas,.wp-panel)');
      if (!layer) return;
      layer.style.setProperty('--dx', ((event.clientX / innerWidth - .5)*18).toFixed(1)+'px');
      layer.style.setProperty('--dy', ((event.clientY / innerHeight - .5)*12).toFixed(1)+'px');
    });
  }, {passive:true});
}
function bindWallpaperFocus() {
  const selector = '.article-card,.content-card,.project-card,.memory-group,.anime-card,.music-pick,.feature,.project-node,.hero-archive-node,.letter-card,.letter-strip,.quote-card,.hero-card,.hero-cta .btn';
  let hovered, focused;
  function highlight(event) {
    const target = /out$/.test(event.type) ? event.relatedTarget : event.target;
    const next = target instanceof Element ? target.closest(selector) : null;
    if (event.type.startsWith('pointer')) hovered = next;
    else focused = next;
    const card = hovered?.isConnected ? hovered : focused;
    const glow = document.querySelector('.wp-glow');
    if (!card?.isConnected) { glow.style.removeProperty('--highlight'); return; }
    const index = Array.prototype.indexOf.call(card.parentElement.children,card);
    glow.style.setProperty('--highlight',hues[(index+1)%hues.length]);
  }
  for (const type of ['pointerover','pointerout','focusin','focusout']) document.addEventListener(type,highlight,{passive:true});
}
function sidebar() {
  return `<aside class="sidebar"><div class="profile-card"><div class="avatar"><img src="${previewUrl(site.avatar)}" data-fallback="${assetUrl(site.avatar)}" alt="${site.nickname}头像" width="483" height="417" decoding="async" /></div><h3>${site.nickname}</h3><p>${site.bio}</p><div class="profile-actions"><button class="btn btn-primary" data-view="projects">看作品</button><a class="btn btn-ghost" href="${site.social.find((item) => item.icon === 'mail')?.href || '#/home'}">联系</a></div><div class="social-row">${site.social.map((item) => `<a href="${item.href}" target="_blank" rel="noreferrer" aria-label="${item.label}">${icon(item.icon, 15)}</a>`).join('')}</div><div class="stats-grid">${[{value:articles.length,label:"文章"},{value:photos.length,label:"光影"},{value:projects.length,label:"作品"},{value:anime.length,label:"番剧"}].map((stat) => `<div class="stat"><b>${String(stat.value).padStart(2,"0")}</b><span>${stat.label}</span></div>`).join("")}</div></div><div class="side-card"><div class="side-heading">最近更新 <span>RECENT</span></div><div class="update-list">${articles.slice(0, 3).map((item) => `<div class="update-item"><b>${item.title}</b><i class="update-dot"></i><span>${item.date} · ${item.category}</span></div>`).join('')}</div></div><div class="side-card"><div class="side-heading">标签云 <span>TOPICS</span></div><div class="tag-cloud">${site.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div></div><div class="side-card contact-card"><div class="side-heading">直接联系 <span>CONTACT</span></div><div class="contact-list"><span>抖音 <b>${site.contacts.douyinName}</b></span><span>抖音号 <b>${site.contacts.douyinId}</b></span><span>QQ <b>${site.contacts.qq}</b></span><span>微信 <b>${site.contacts.wechat}</b></span></div></div></aside>`;
}

function features() {
  const annualPick = anime.find((item) => item.id === 'bocchi') || anime[0];
  const featureItems = [
    { label: 'PINNED / 01', title: projects[0].title, text: projects[0].short, image: projects[0].cover, color: 'var(--mint)', view: 'projects' },
    { label: 'FROM THE NOTEBOOK', title: '《末日三问》的毁灭美学', text: '十二集只写一个人，也够了。', image: articles[1].cover, color: 'var(--ice)', view: 'articles' },
    { label: '2022 / TOP 1', title: annualPick.title, text: '从日志里翻出来的年度第一，也是我的推荐番剧。', image: '/images/anime/banners/bocchi.webp', color: 'var(--violet)', view: 'anime' }
  ];
  return `<div class="feature-grid">${featureItems.map((item) => `<button class="feature" style="--feature-color:${item.color}" data-feature-view="${item.view}"><img class="feature-picture" alt="" src="${previewUrl(item.image)}" data-fallback="${assetUrl(item.image)}" loading="lazy" decoding="async" fetchpriority="low"><span class="feature-tag">${item.label}</span><span class="feature-arrow">${icon('arrow', 14)}</span><div class="feature-body"><h3>${item.title}</h3><p>${item.text}</p></div></button>`).join('')}</div>`;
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
  return `<div class="page-view active" id="homeView">${hero({site,quotes,articles,photos,photoGroups,projects,anime})}${homeContent()}</div>`;
}
function homeContent() {
  return `<div class="page-shell" id="homeContent"><div class="home-layout">${sidebar()}<div class="content-col"><a class="letter-card" href="/daily/"><div><small>每日一篇　/　<span data-letter-author>笺离</span> 撰写　<time data-letter-date></time></small><strong data-letter-title>写给每一位来访者的信</strong><p data-letter-summary>从一个细节开始，每天和你聊一件值得多想一会儿的事。</p></div><img fetchpriority="low" decoding="async" width="140" height="140" loading="lazy" alt=""></a><div class="section-head"><div><div class="section-kicker">A LITTLE OVERVIEW</div><h2 class="section-title">精选切片</h2><p class="section-sub">从最近的作品、文章和观看记录里，挑一些想和你分享的。</p></div><button class="view-all" data-view="articles">查看全部 ${icon('arrow', 13)}</button></div>${features()}<div class="section-head"><div><div class="section-kicker">FROM THE NOTEBOOK</div><h2 class="section-title">最近写下</h2><p class="section-sub">关于创作、生活和那些还没来得及说完的话。</p></div><button class="view-all" data-view="articles">更多文章 ${icon('arrow', 13)}</button></div><div class="content-list">${articles.slice(0, 3).map((item) => articleCard(item)).join('')}</div>${musicLounge()}</div></div></div>`;
}

function articlesView() {
  const resultCount = filteredArticles().length;
  return `<div class="page-view" id="articlesView"><div class="page-inner">${pageHeader('01 / ARTICLES', '把想法写下来，<br><em>它就有了回声。</em>', '九篇写于 2020 年以后的 QQ 空间日志。重新整理过，保留我的经历、偏爱和语气。')}<div class="toolbar"><div class="filter-row" role="group" aria-label="按分类筛选文章">${filterButtons(articleFilters, state.articleFilter, 'article')}</div><div class="search-tools"><span class="result-count" id="articleResultCount" aria-live="polite" aria-atomic="true">${resultCount} / ${articles.length} 篇</span><label class="search-box">${icon('search', 15)}<input id="articleSearch" type="search" placeholder="搜索标题、摘要或正文" aria-label="搜索文章标题、摘要或正文" aria-controls="articleGrid" value="${state.articleQuery}" autocomplete="off" /><kbd aria-hidden="true">/</kbd></label></div></div><div class="article-grid" id="articleGrid" aria-live="polite">${articleGridContent()}</div></div></div>`;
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
  const all = state.photoFilter === '全部';
  const count = all ? `${photoGroups.length} 组 · ${photos.length} 张` : `${groups.length} 组 · ${frames} 张`;
  const cards = groups.map((group) => {
    const preview = group.preview.map((id) => photoById.get(id)).filter(Boolean);
    const framesText = group.items.map((id) => id.replace('light-', '')).join(' · ');
    const serial = String(photoGroups.findIndex((entry) => entry.id === group.id) + 1).padStart(2, '0');
    return `<button class="memory-group" type="button" data-group-id="${group.id}" aria-haspopup="dialog" aria-label="打开《${group.title}》，这一组共 ${group.items.length} 张">
      <span class="memory-mount">
        <span class="memory-collage ${group.layout} count-${preview.length}">${preview.map((item) => `<img class="memory-shot" src="${assetUrl(item.image)}" alt="" loading="lazy" decoding="async" width="${item.width}" height="${item.height}" />`).join('')}<span class="memory-count">${group.items.length} 张</span></span>
        <span class="memory-print-mark"><b>FRAME ${framesText}</b><span>${group.tag}</span></span>
      </span>
      <span class="memory-caption"><span class="memory-index">${serial}</span><span class="memory-title">${group.title}</span><span class="memory-arrow" aria-hidden="true">${icon('arrow', 15)}</span></span>
    </button>`;
  }).join('');
  const empty = `<div class="empty-state"><b>这个分类下暂时没有照片</b>换一个分类，或者回到「全部」看看完整的 ${photos.length} 张。<br><button type="button" data-reset-photos>显示全部光影</button></div>`;
  return `<div class="page-view" id="photosView"><div class="page-inner">${pageHeader('02 / LIGHT NOTES', '把生活按下暂停，<br><em>留下一点光。</em>', '不全是摄影作品。城市、花草、展馆、餐桌、人物，还有路边碰到的小动物——只要当时想留住，就都收进光影记录。')}${film3dSection({ photoGroups, photoById, assetUrl })}<div class="toolbar"><div class="filter-row" role="group" aria-label="按主题筛选光影记录">${filterButtons(photoFilters, state.photoFilter, 'photo')}</div><span class="result-count" id="photoResultCount" aria-live="polite" aria-atomic="true">${count} · 2026.12.26</span></div><div class="memory-grid" id="photoGrid">${cards || empty}</div></div></div>`;
}
function filteredPhotoGroups() { return photoGroups.filter((group) => state.photoFilter === '全部' || group.tag === state.photoFilter); }

function projectsView() {
  const statusOf = (item) => item.download?.href ? '可下载' : (item.download?.status || '开发中');
  const timeline = projects.map((item) => `<li><button class="project-node" type="button" data-project-id="${item.id}" aria-haspopup="dialog" aria-label="查看《${item.title}》档案：${item.type}，${statusOf(item)}"><span class="project-node-no">${item.index}</span><span class="project-node-title">${item.title}</span><span class="project-node-arrow" aria-hidden="true">${icon('arrow', 13)}</span><span class="project-node-meta">${item.type} · ${statusOf(item)}</span></button></li>`).join('');
  const techCount = projects.reduce((total, item) => total + item.stack.length, 0);
  const cards = projects.map((item, index) => {
    const shot = Array.isArray(item.screenshots) ? item.screenshots[0] : null;
    return `<article class="project-card project-card-${index + 1}" data-tilt>
      <div class="project-cover"><img src="${previewUrl(item.cover)}" data-fallback="${assetUrl(item.cover)}" alt="${item.title}真实界面封面" width="${shot?.width || 960}" height="${shot?.height || 600}" loading="lazy" decoding="async" /><span class="project-cover-index" aria-hidden="true">${item.index}</span><span class="project-cover-note">${item.type}</span></div>
      <div class="project-copy"><div class="project-index">${item.index} · PROJECT ARCHIVE</div><span class="project-type">${item.type}</span><h2>${item.title}</h2><p>${item.short}</p><div class="project-footer"><span>${item.role}</span><div class="stack">${item.stack.map((tag) => `<span>${tag}</span>`).join('')}</div><span class="project-open" aria-hidden="true">${icon('arrow', 15)}</span></div></div>
      <button class="project-card-hit" type="button" data-project-id="${item.id}" aria-haspopup="dialog" aria-label="查看《${item.title}》项目详情"></button>
    </article>`;
  }).join('');
  return `<div class="page-view" id="projectsView"><div class="page-inner project-page">${pageHeader('03 / PROJECTS', '把想法做成可以使用的东西，<br><em>再把过程留下来。</em>', '这里不是项目列表，而是一组正在生长的作品档案。打开任意项目，可以查看它的真实背景、使用方式，以及给 Agent 的安装提示。')}${stage3dSection({ projects, assetUrl, previewUrl })}<div class="project-intro-rail"><span>PROJECT STUDIO / JIANLI</span><span>${projects.length} 个真实项目 · ${techCount} 项技术标签</span></div><ol class="project-timeline" aria-label="作品档案时间线">${timeline}</ol><div class="project-showcase">${cards}</div></div></div>`;
}

function animeView() {
  const catalog = anime.map(item => {
    const essay = animeEssays[item.id];
    const review = animeNotes[item.id];
    const action = review ? '读短评' : essay.section ? '读选段' : '读原文';
    const kind = review ? '独立短评' : essay.section ? '年度片单' : '专文';
    const note = review ? review.body[0] : item.note;
    return { ...item, action, kind, note };
  });
  const list = catalog.filter(item => state.animeFilter === '全部' || item.group === state.animeFilter || item.kind === state.animeFilter);
  const cards = list.map(item => `<article class="anime-card">
    <div class="anime-cover"><img src="${assetUrl(item.cover)}" alt="" width="${item.coverWidth}" height="${item.coverHeight}" loading="lazy" decoding="async" />
      <span class="anime-badge ${item.tone}">${item.kind}</span></div>
    <div class="anime-body"><div class="anime-meta"><span>${item.year}</span><i></i><span>${item.format}</span></div>
      <h3 title="${item.originalTitle}">${item.title}</h3><p>${item.note}</p>
      <div class="anime-foot"><span class="anime-genre">${item.kind === '年度片单' ? '2022 片单' : item.kind === '专文' ? '个人日志' : '番剧手记'}</span>
        <button class="anime-source" type="button" data-anime-id="${item.id}" aria-label="《${item.title}》${item.action}" aria-haspopup="dialog">${item.action} ${icon('arrow', 12)}</button>
      </div>
    </div></article>`).join('');
  return `<div class="page-view" id="animeView"><div class="page-inner">
    ${pageHeader('04 / ANIME', '三十部动画，<br><em>慢慢聊。</em>', '有几部写过长文，有几部挤在同一张年度片单里。剩下的，挑个我喜欢的场面，跟你聊上几句。')}
    ${wall3dSection({ list, assetUrl })}
    <div class="toolbar"><div class="filter-row" role="group" aria-label="筛选番剧">${filterButtons(animeFilters, state.animeFilter, 'anime')}</div>
    <span class="result-count" id="animeResultCount" aria-live="polite" aria-atomic="true">${list.length} / ${anime.length} 部</span></div>
    <div class="anime-grid" id="animeGrid">${cards}</div></div></div>`;
}

function openAnime(id, trigger) {
  const item = anime.find(entry => entry.id === id);
  if (!item) return;
  const essay = animeEssays[id];
  if (essay) return openArticle(essay.article, essay.section);
  const review = animeNotes[id];
  if (!review) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'anime-review';
  dialog.setAttribute('aria-labelledby','review-work review-title');
  dialog.innerHTML = `<div class="review-bar"><span>番剧手记　/　${String(anime.indexOf(item)+1).padStart(2,'0')}</span>
    <button class="icon-btn" type="button" aria-label="关闭短评" autofocus>×</button></div>
    <div class="review-scroll" tabindex="0" role="region" aria-label="短评正文">
      <div class="review-cover"><img src="${assetUrl(item.cover)}" width="${item.coverWidth}" height="${item.coverHeight}" alt="">
        <div><span>${item.year}　·　${item.format}</span><h2 id="review-work">${item.title}</h2></div>
      </div>
      <h3 id="review-title">${review.title}</h3>
      ${review.body.map(text=>`<p>${text}</p>`).join('')}
      <button class="review-back" type="button">← 返回片单</button>
    </div>`;
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('button')) dialog.close();
  };
  dialog.onkeydown = e => e.stopPropagation();
  dialog.onclose = () => {
    dialog.remove();
    if (trigger.isConnected) trigger.focus({preventScroll:true});
  };
  document.body.append(dialog);
  dialog.showModal();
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
  return `<div class="drawer-backdrop" id="articleDrawer" role="dialog" aria-modal="true" aria-label="文章阅读"><article class="article-drawer"><span class="drawer-progress" aria-hidden="true"></span><button class="icon-btn close-modal" type="button" data-close="articleDrawer" aria-label="关闭文章">${icon('close')}</button><div id="articleDrawerContent"></div></article></div><div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="照片大图"><button class="icon-btn close-modal" type="button" data-close="lightbox" aria-label="关闭大图">${icon('close')}</button><div class="lightbox-nav"><button class="icon-btn" type="button" id="prevPhoto" aria-label="上一张">${icon('arrow', 19)}</button><button class="icon-btn" type="button" id="nextPhoto" aria-label="下一张">${icon('arrow', 19)}</button></div><figure><img id="lightboxImage" alt="" /><figcaption id="lightboxCaption"></figcaption><span class="lightbox-status" id="lightboxStatus" role="status" aria-live="polite"></span><a class="lightbox-original" id="lightboxOriginal" href="#" target="_blank" rel="noopener noreferrer">查看大图 <span aria-hidden="true">↗</span></a></figure></div><div class="project-modal" id="projectModal" role="dialog" aria-modal="true" aria-labelledby="projectModalTitle"><div class="project-dialog"><button class="icon-btn close-modal" type="button" data-close="projectModal" aria-label="关闭作品详情">${icon('close')}</button><div id="projectModalContent"></div></div></div>`;
}
function floatingTools() {
  return `<div class="floating-tools"><button class="progress-btn" id="backTop" aria-label="返回顶部"><svg width="41" height="41" viewBox="0 0 41 41"><circle cx="20.5" cy="20.5" r="18" fill="none" stroke="currentColor" stroke-opacity=".14" stroke-width="2"/><circle id="progressCircle" cx="20.5" cy="20.5" r="18" fill="none" stroke="var(--mint)" stroke-width="2" stroke-linecap="round" stroke-dasharray="113" stroke-dashoffset="113"/></svg><span class="progress-value" id="progressValue">0%</span></button><button class="icon-btn" id="floatingTheme" aria-label="切换主题">${icon('moon', 16)}</button></div>`;
}
function footer() { return `<footer class="site-footer"><div class="footer-inner"><span>笺离的个人空间 · JIANLI SPACE</span><span>把喜欢的事，做成自己的风景。 © 2026</span><span>Made slowly, updated often.</span></div></footer>`; }

const viewFactories = { home: homeView, articles: articlesView, photos: photosView, projects: projectsView, anime: animeView, picks: picksView };
let renderSequence = 0;

async function renderCurrentView({ silent = false } = {}) {
  const sequence = ++renderSequence;
  const main = document.querySelector('#mainContent');
  if (main && !silent && state.view !== "home") {
    main.setAttribute('aria-busy', 'true');
    main.innerHTML = '<div class="view-loading" role="status"><span class="loading-dot"></span>正在整理这一页…</div>';
  }
  try {
    await loadDataForView(state.view);
  } catch (error) {
    if (sequence !== renderSequence) return;
    if (main) {
      main.removeAttribute('aria-busy');
      main.innerHTML = '<div class="view-error" role="alert"><strong>这一页暂时打不开</strong><span>请稍后重试。</span><button type="button" id="retryView">重新加载</button></div>';
      document.querySelector('#retryView')?.addEventListener('click', () => renderCurrentView());
    }
    console.error('视图加载失败', error);
    return;
  }
  if (sequence !== renderSequence) return;
  const factory = viewFactories[state.view] || homeView;
  if (!main) return;
  const first = main.querySelector('#homeView');
  if (first && state.view === 'home' && !first.querySelector('#homeContent')) {
    first.insertAdjacentHTML('beforeend', homeContent());
  } else {
    main.innerHTML = factory();
  }
  main.removeAttribute('aria-busy');
  main.setAttribute('aria-label', `${routeMeta[state.view]?.label || '当前'} 页面`);
  main.querySelector('.page-view')?.classList.add('active');
  if(state.view==="home") refreshLetter();
  bindCurrentViewEvents();
  renderWallpaperPanel();
}

async function render() {
  // Reuse the pre-rendered hero so its decoded picture stays on screen.
  if (!app.querySelector('#mainContent')) {
    app.innerHTML = `${header()}<main id="mainContent" tabindex="-1"></main>`;
  }
  app.insertAdjacentHTML('afterbegin', `<a class="skip-link" href="#homeContent">跳到主要内容</a>`);
  app.querySelector('#mainContent').insertAdjacentHTML('beforebegin', `${mobileMenu()}${wallpaper()}<div class="route-canvas" aria-hidden="true"><span class="route-canvas-rule"></span><span class="route-canvas-num" id="routeCanvasNum"></span><span class="route-canvas-tag" id="routeCanvasTag"></span></div>`);
  app.insertAdjacentHTML('beforeend', `<div class="sr-status" id="srStatus" role="status" aria-live="polite"></div>${footer()}${modals()}${floatingTools()}`);
  app.removeAttribute('data-warming');
  bindEvents();
  updateRouteCanvas();
  syncNav();
  await renderCurrentView();
  updateThemeIcons();
  const queued = app.querySelector('[data-queued]');
  if (queued) { queued.removeAttribute('data-queued'); queued.click(); }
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
  document.querySelector('#menuToggle')?.setAttribute('aria-label', '关闭菜单');
  menu.querySelector('.mobile-menu-link')?.focus({ preventScroll: true });
}
function closeMobileMenu({ restore = true } = {}) {
  const menu = document.querySelector('#mobileMenu');
  if (!menu) return;
  menu.classList.remove('open');
  menu.hidden = true;
  if (!document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open')) document.body.style.overflow = '';
  document.querySelector('#menuToggle')?.setAttribute('aria-expanded', 'false');
  document.querySelector('#menuToggle')?.setAttribute('aria-label', '打开菜单');
  if (restore) menuTrigger?.focus({ preventScroll: true });
  menuTrigger = null;
}
async function setView(view, updateHash = true) {
  if (!viewFactories[view]) return;
  closeAllModals();
  state.view = view;
  updateRouteCanvas();
  syncNav();
  const viewNames = { home: '首页', articles: '文章', photos: '光影记录', projects: '作品', anime: '番剧', picks: '好物' };
  announce(`已切换到${viewNames[view] || '当前页面'}`);
  if (updateHash && location.hash !== `#/${view}`) history.pushState(null, '', `#/${view}`);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  await renderCurrentView();
  document.querySelector('#siteHeader')?.classList.toggle('on-hero', view === 'home' && window.scrollY < 50);
  closeMobileMenu({ restore: false });
}

function updateThemeIcons() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll('#themeToggle,#floatingTheme,#mobileThemeToggle').forEach((button) => {
    if (!button) return;
    if (button.id === 'mobileThemeToggle') {
      button.querySelector('svg')?.replaceWith(document.createRange().createContextualFragment(icon(dark ? 'sun' : 'moon', 16)));
      const text = button.querySelector('span'); if (text) text.textContent = dark ? '切换到浅色' : '切换到深色';
    } else {
      button.innerHTML = icon(dark ? 'sun' : 'moon', 17);
    }
    button.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    button.setAttribute('aria-pressed', String(dark));
  });
}
function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.classList.add('theme-switching');
  document.body.classList.remove('wp-shutter'); void document.body.offsetWidth; document.body.classList.add('wp-shutter');
  root.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]').content = next === 'dark' ? '#150c16' : '#fff1f7';
  try { localStorage.setItem('jianli-theme', next); } catch {}
  updateThemeIcons();
  announce(next === 'dark' ? '已切换到深色主题' : '已切换到浅色主题');
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
}
function articleBlock(block) {
  if (block.type === 'paragraph') return `<p>${block.text}</p>`;
  if (block.type === 'image') return `<figure class="article-figure"><img src="${assetUrl(block.src)}" alt="${block.alt}"${block.width ? ` width="${block.width}"` : ''}${block.height ? ` height="${block.height}"` : ''} loading="lazy" decoding="async" />${block.caption ? `<figcaption>${block.caption}</figcaption>` : ''}</figure>`;
  if (block.type === 'verse') return `<div class="article-verse">${block.lines.map((line) => `<p class="verse-line">${line}</p>`).join('')}</div>`;
  if (block.type === 'quote') return `<blockquote>${block.text}</blockquote>`;
  return '';
}

let lastTrigger = null;
function rememberTrigger() { lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null; }
function focusModal(id) { const root = document.querySelector(`#${id}`); const target = root?.querySelector('.close-modal'); target?.focus({ preventScroll: true }); }
const articleGridContent = () => {
  const list = filteredArticles();
  if (list.length) return list.map((item) => articleCard(item, true)).join('');
  const query = state.articleQuery.trim();
  const hint = query ? `没有和「${query}」匹配的文章。` : '这个分类下暂时没有文章。';
  return `<div class="empty-state" role="status"><b>没有找到匹配的文章</b>${hint}换个关键词，或者清空筛选条件再试一次。<br><button type="button" data-reset-articles>显示全部文章</button></div>`;
};
async function openArticle(id, sectionHeading) {
  if (!loadedData.has('articles')) {
    const sequence = renderSequence;
    const trigger = document.activeElement;
    announce('正在打开文章');
    try { await loadDataForView('articles'); }
    catch {
      if (sequence === renderSequence && articles.some(item => item.id === id)) location.assign('/articles/' + id + '/');
      return;
    }
    if (sequence !== renderSequence || trigger !== document.activeElement) return;
  }
  const item = articles.find((article) => article.id === id); if (!item) return;
  const sections = item.sections || [];
  const toc = sections.filter((section) => section.heading).map((section) => `<a href="#article-section-${sections.indexOf(section)}">${section.heading}</a>`).join('');
  const body = sections.map((section, index) => `<section class="reader-section" id="article-section-${index}">${section.heading ? `<h3 class="reader-heading level-${section.level || 2}">${section.heading}</h3>` : ''}${section.blocks.map(articleBlock).join('')}</section>`).join('');
  const tags = (item.tags || []).map((tag) => `<span>#${tag}</span>`).join('');
  document.querySelector('#articleDrawerContent').innerHTML = `<div class="drawer-meta">${item.category} · ${item.date} · ${item.readTime} · ${item.wordCount || '—'} 字</div><h2>${item.title}</h2><p class="section-sub">${item.excerpt}</p><div class="article-tags">${tags}</div><div class="reader-layout"><aside class="reader-toc" aria-label="文章目录"><strong>目录 / CONTENTS</strong>${toc}</aside><div class="reader-main"><div class="drawer-cover"><img src="${assetUrl(item.cover)}" alt="${item.title}题图" width="${item.coverWidth || 800}" height="${item.coverHeight || 450}" decoding="async"${item.coverPosition ? ` style="object-position:${item.coverPosition}"` : ''} /></div><div class="article-body">${body}</div><div class="article-source"><p>${item.editionNote || ''}</p><a href="${item.sourceUrl}" target="_blank" rel="noopener noreferrer">QQ空间原文 · ${item.sourceDate} ${icon('external', 12)}</a></div></div></div>`;
  document.querySelector('#articleDrawer').setAttribute('aria-label', `文章阅读：${item.title}`);
  document.querySelectorAll('.reader-toc a').forEach((link) => link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target?.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'start' });
  }));
  rememberTrigger();
  const drawer = document.querySelector('#articleDrawer');
  // Fill the quiet area beside the reader. Keep its actual cover and body intact.
  if (!drawer.querySelector('.reader-scenery')) {
    drawer.insertAdjacentHTML('afterbegin', `<div class="reader-scenery" aria-hidden="true">${scenePicture('articles')}</div>`);
  }
  const panel = drawer.querySelector('.article-drawer');
  if (!panel.querySelector('.reader-mobile')) {
    panel.querySelector('#articleDrawerContent').insertAdjacentHTML('beforebegin', `<div class="reader-mobile" aria-hidden="true">${scenePicture('articles')}</div>`);
  }
  panel.style.setProperty('--read', '0');
  drawer.classList.add('open'); document.body.style.overflow = 'hidden';
  panel.scrollTo({top:0,behavior:'instant'});
  focusModal('articleDrawer');
  if (sectionHeading) {
    const index = sections.findIndex(section => section.heading === sectionHeading);
    const target = panel.querySelector('#article-section-' + index);
    if (target) {
      panel.scrollTo({top:target.getBoundingClientRect().top - panel.getBoundingClientRect().top - 72,behavior:'instant'});
      target.querySelector('h3')?.setAttribute('tabindex', '-1');
      target.querySelector('h3')?.focus({preventScroll:true});
    }
  }
  setupReaderTracking(panel);
}
function setupReaderTracking(panel) {
  const drawer = document.querySelector('#articleDrawer');
  const links = [...drawer.querySelectorAll('.reader-toc a')];
  const sections = [...drawer.querySelectorAll('.reader-section')];
  let queued = false;
  const update = () => {
    queued = false;
    const max = panel.scrollHeight - panel.clientHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, panel.scrollTop / max)) : 0;
    panel.style.setProperty('--read', ratio.toFixed(4));
    const panelTop = panel.getBoundingClientRect().top;
    let current = sections[0]?.id;
    for (const section of sections) { if (section.getBoundingClientRect().top - panelTop <= 150) current = section.id; }
    links.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`));
  };
  panel.onscroll = () => { if (queued) return; queued = true; requestAnimationFrame(update); };
  update();
}
function openPhoto(id) { const item = photoById.get(id); if (!item) return; const group = photoGroups.find((entry) => entry.id === item.groupId); const index = group?.items.indexOf(id) ?? -1; if (!group || index < 0) return; state.photoGroupId = group.id; state.photoIndex = index; rememberTrigger(); showPhoto(); document.querySelector('#lightbox').classList.add('open'); document.body.style.overflow = 'hidden'; focusModal('lightbox'); }
function openPhotoGroup(id) { const group = photoGroups.find((entry) => entry.id === id); if (group?.items.length) openPhoto(group.items[0]); }
function showPhoto() {
  const group = photoGroups.find((entry) => entry.id === state.photoGroupId); if (!group) return;
  const item = photoById.get(group.items[state.photoIndex]); if (!item) return;
  const image = document.querySelector('#lightboxImage');
  const status = document.querySelector('#lightboxStatus');
  image.classList.add('is-loading');
  image.dataset.fallback = assetUrl(item.image);
  image.width = item.width;
  image.height = item.height;
  image.style.backgroundImage = `url("${assetUrl(item.image)}")`;
  image.onload = () => {
    image.classList.remove('is-loading');
    image.style.removeProperty('background-image');
    if (status) status.textContent = image.currentSrc.includes('-thumb.') ? '已显示预览图，点击「查看大图」载入高清版。' : '';
  };
  image.onerror = () => { if (status) status.textContent = '高清图暂时无法显示，可点击「查看大图」重试。'; };
  image.src = assetUrl(item.full); image.alt = item.alt;
  if (status) status.textContent = '正在加载高清图…';
  const frame = group.items[state.photoIndex].replace('light-', '');
  const large = document.querySelector('#lightboxOriginal'); large.href = assetUrl(item.full); large.title = `查看高清大图 · ${item.width} × ${item.height} 像素`;
  document.querySelector('#lightboxCaption').textContent = `${group.title} · ${state.photoIndex + 1} / ${group.items.length} · FRAME ${frame}`;
}
function stepPhoto(direction) { const group = photoGroups.find((entry) => entry.id === state.photoGroupId); if (!group) return; state.photoIndex = (state.photoIndex + direction + group.items.length) % group.items.length; showPhoto(); }
function projectAgentPrompt(item) {
  return item.agentPrompt || `请先打开笺离个人网站的「${item.title}」项目档案，阅读项目说明和最新链接，再根据我的系统环境给出安全的安装与使用步骤。不要编造下载地址，也不要在没有确认的情况下修改本地文件。`;
}
function projectDownloadMarkup(item) {
  const download = item.download;
  if (!download) return '';
  const meta = [download.status, download.checksum].filter(Boolean).join(' · ');
  if (download.href) {
    return `<div class="project-download-block" data-download-state="ready">
      <a class="project-download-link" href="${download.href}" target="_blank" rel="noopener noreferrer" data-download-link aria-label="${download.label} · ${item.title}（在新标签页打开 GitHub Release）">${icon('download', 14)} <span class="project-download-label">${download.label}</span> ${icon('external', 12)}</a>
      ${meta ? `<span class="project-download-meta">${meta}</span>` : ''}
      <span class="project-download-status" role="status" aria-live="polite"></span>
    </div>`;
  }
  return `<div class="project-download-block is-unavailable" data-download-state="unavailable">
    <span class="project-download-link is-disabled" aria-disabled="true">${icon('download', 14)} ${download.label}</span>
    ${meta ? `<span class="project-download-meta">${meta} · 暂无公开下载包，因此不提供下载按钮。可以先复制下方的 Agent 提示词，或到 GitHub 关注后续发布。</span>` : ''}
    <span class="project-download-status" role="status">暂无公开下载地址，不提供占位链接。</span>
  </div>`;
}
function projectGalleryMarkup(item) {
  const screenshots = (Array.isArray(item.screenshots) ? item.screenshots : []).filter((shot) => shot && shot.src);
  if (!screenshots.length) return `<div class="project-screenshot-empty"><span>SCREENSHOT ARCHIVE</span><b>暂无公开界面截图</b><p>当前详情保留真实仓库与项目状态，不使用概念图冒充产品截图。</p></div>`;
  const first = screenshots[0];
  const multiple = screenshots.length > 1;
  return `<div class="project-gallery" data-gallery-count="${screenshots.length}">
    <figure class="project-gallery-main">
      <div class="project-gallery-stage"><img id="projectShotMain" src="${assetUrl(first.src)}" alt="${first.alt || item.title + '界面截图'}" width="${first.width || 960}" height="${first.height || 600}" loading="lazy" decoding="async" /><div class="project-gallery-error" id="projectShotError" hidden>截图暂时无法加载，请稍后再试。</div></div>
      <div class="project-gallery-nav"${multiple ? '' : ' hidden'}><button type="button" id="galleryPrev" aria-label="上一张截图">${icon('arrow', 17)}</button><button type="button" id="galleryNext" aria-label="下一张截图">${icon('arrow', 17)}</button></div>
      <figcaption><span id="projectShotCaption">${first.caption || first.alt || ''}</span><span class="project-gallery-count" id="projectShotCount">第 1 / ${screenshots.length} 张</span></figcaption>
    </figure>
    ${multiple ? `<div class="project-gallery-thumbs" role="group" aria-label="切换项目截图">${screenshots.map((shot, index) => `<button type="button" data-gallery-index="${index}" aria-pressed="${index === 0}" aria-label="查看第 ${index + 1} 张截图：${shot.caption || shot.alt || ''}"><img src="${assetUrl(shot.src)}" alt="" width="${shot.width || 960}" height="${shot.height || 600}" loading="lazy" decoding="async" /></button>`).join('')}</div>` : ''}
  </div>`;
}
function initProjectGallery(item) {
  const root = document.querySelector('#projectModal .project-gallery');
  if (!root) return;
  const screenshots = (Array.isArray(item.screenshots) ? item.screenshots : []).filter((shot) => shot && shot.src);
  if (!screenshots.length) return;
  const main = root.querySelector('#projectShotMain');
  const errorBox = root.querySelector('#projectShotError');
  const caption = root.querySelector('#projectShotCaption');
  const count = root.querySelector('#projectShotCount');
  const thumbs = [...root.querySelectorAll('[data-gallery-index]')];
  let index = 0;
  const show = (next) => {
    index = (next + screenshots.length) % screenshots.length;
    const shot = screenshots[index];
    main.hidden = false; if (errorBox) errorBox.hidden = true;
    main.classList.add('is-loading');
    main.onload = () => {
      main.classList.remove('is-loading');
      main.hidden = false;
      if (errorBox) errorBox.hidden = true;
    };
    main.onerror = () => { main.classList.remove('is-loading'); if (errorBox) errorBox.hidden = false; };
    main.src = assetUrl(shot.src); main.alt = shot.alt || `${item.title}界面截图`;
    if (caption) caption.textContent = shot.caption || shot.alt || '';
    if (count) count.textContent = `第 ${index + 1} / ${screenshots.length} 张`;
    thumbs.forEach((button) => button.setAttribute('aria-pressed', String(Number(button.dataset.galleryIndex) === index)));
  };
  thumbs.forEach((button) => button.addEventListener('click', () => show(Number(button.dataset.galleryIndex))));
  root.querySelector('#galleryPrev')?.addEventListener('click', () => show(index - 1));
  root.querySelector('#galleryNext')?.addEventListener('click', () => show(index + 1));
}
function openProject(id) {
  const item = projects.find((project) => project.id === id);
  if (!item) return;
  const links = (item.links || []).map((link) => `<a class="project-action-link" href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label} ${icon('external', 12)}</a>`).join('');
  const prompt = projectAgentPrompt(item);
  const shot = item.screenshots?.[0];
  const statusText = item.download?.href ? '已发布 · 可下载' : (item.download?.status || '整理中');
  document.querySelector('#projectModalContent').innerHTML = `<div class="project-modal-hero"><div class="project-cover"><img src="${previewUrl(item.cover)}" data-fallback="${assetUrl(item.cover)}" alt="${item.title}真实界面封面" width="${shot?.width || 960}" height="${shot?.height || 600}" decoding="async" /><span class="project-modal-stamp">${item.index} / ${item.type}</span></div></div><div class="project-copy project-detail-copy"><div class="project-index">${item.index} · PROJECT ARCHIVE</div><span class="project-type">${item.type}</span><h2 id="projectModalTitle">${item.title}</h2><p class="project-detail-lead">${item.description}</p><div class="project-detail-grid"><div><span>我的职责</span><b>${item.role}</b></div><div><span>技术方向</span><b>${item.stack.join(' · ')}</b></div><div><span>当前状态</span><b>${statusText}</b></div><div><span>项目编号</span><b>${item.index} / ${String(projects.length).padStart(2, '0')}</b></div></div><p class="media-note">${item.mediaNote}</p>${projectGalleryMarkup(item)}${projectDownloadMarkup(item)}<div class="project-actions">${links}<button type="button" class="project-copy-prompt" data-copy-prompt="${item.id}">${icon('layers', 13)} <span class="copy-label">复制 Agent 提示词</span></button><span class="copy-feedback" role="status" aria-live="polite"></span></div><div class="agent-prompt-box"><div class="agent-prompt-head"><span>AGENT HANDOFF / 可复制指令</span><span>适用于任意 Agent</span></div><pre id="agentPromptText">${prompt}</pre><button type="button" class="prompt-copy-icon" data-copy-prompt="${item.id}" aria-label="复制${item.title}的 Agent 提示词">${icon('spark', 14)}</button></div></div>`;
  initProjectGallery(item);
  document.querySelectorAll('#projectModal [data-copy-prompt]').forEach((button) => button.addEventListener('click', () => copyProjectPrompt(button.dataset.copyPrompt, button)));
  const downloadLink = document.querySelector('#projectModal [data-download-link]');
  const downloadStatus = document.querySelector('#projectModal .project-download-status');
  downloadLink?.addEventListener('click', () => {
    downloadLink.classList.add('is-clicked');
    const label = downloadLink.querySelector('.project-download-label'); if (label) label.textContent = '已请求下载 · 正在打开';
    if (downloadStatus) { downloadStatus.classList.remove('is-error'); downloadStatus.textContent = '已在新标签页打开 GitHub Release 下载地址；若没有开始下载，请检查浏览器下载拦截或再次点击。'; }
    window.setTimeout(() => { if (!downloadLink.isConnected) return; downloadLink.classList.remove('is-clicked'); if (label) label.textContent = item.download.label; }, 3200);
  });
  document.querySelector('#projectModal').setAttribute('aria-label', `作品详情：${item.title}`);
  const dialog = document.querySelector('#projectModal .project-dialog'); dialog.scrollTop = 0;
  if (!dialog.parentElement.querySelector('.studio-scenery')) {
    dialog.insertAdjacentHTML('beforebegin', `<div class="studio-scenery" aria-hidden="true">${scenePicture('projects')}</div>`);
  }
  rememberTrigger();
  document.querySelector('#projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  focusModal('projectModal');
}
async function copyProjectPrompt(id, trigger) {
  const item = projects.find((project) => project.id === id);
  if (!item) return;
  const prompt = projectAgentPrompt(item);
  let ok = true;
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(prompt); else throw new Error('clipboard unavailable');
  } catch {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = prompt;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      ok = document.execCommand('copy');
      textarea.remove();
    } catch { ok = false; }
  }
  const feedback = document.querySelector('#projectModal .copy-feedback');
  const buttons = [...document.querySelectorAll(`#projectModal [data-copy-prompt="${id}"]`)];
  if (ok) {
    buttons.forEach((button) => {
      button.classList.add('is-copied');
      const label = button.querySelector('.copy-label'); if (label) label.textContent = '已复制 ✓';
    });
    if (feedback) { feedback.textContent = `已复制《${item.title}》的 Agent 提示词到剪贴板`; feedback.classList.remove('is-error'); feedback.classList.add('is-visible'); }
    window.setTimeout(() => {
      buttons.forEach((button) => {
        if (!button.isConnected) return;
        button.classList.remove('is-copied');
        const label = button.querySelector('.copy-label'); if (label) label.textContent = '复制 Agent 提示词';
      });
      if (feedback?.isConnected) feedback.classList.remove('is-visible');
    }, 2600);
  } else if (feedback) {
    feedback.textContent = '复制失败：请手动选中上方提示词复制';
    feedback.classList.add('is-error', 'is-visible');
  }
  trigger?.focus({ preventScroll: true });
}
function closeModal(id) {
  document.querySelector(`#${id}`)?.classList.remove('open');
  const panel = document.querySelector('#articleDrawer .article-drawer');
  if (panel) panel.onscroll = null;
  if (!document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open')) {
    document.body.style.overflow = '';
    if (lastTrigger && lastTrigger.isConnected) { lastTrigger.focus({ preventScroll: true }); lastTrigger = null; }
  }
}
function closeAllModals() {
  document.querySelectorAll('.drawer-backdrop.open,.lightbox.open,.project-modal.open').forEach((node) => node.classList.remove('open'));
  const panel = document.querySelector('#articleDrawer .article-drawer'); if (panel) panel.onscroll = null;
  if (!document.querySelector('#mobileMenu.open')) document.body.style.overflow = '';
  lastTrigger = null;
}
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
  syncRecord(track);
  const note = document.querySelector('#musicPreviewNote'); if (note) note.textContent = track.full ? '完整曲目可播放整首。' : '官方试听约 60 秒，达到试听上限后会自动停止。';
  const link = document.querySelector('#musicPlaylistLink'); if (link) { link.href = playlist.shareUrl; link.textContent = `打开《${playlist.title}》完整歌单 ↗`; }
  document.querySelectorAll('#homeMusic .music-pick').forEach((button) => { const active = button.dataset.musicId === id; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
}

function bindEvents() {
  bindWallpaperPointer();
  bindWallpaperFocus();
  const pause = () => document.body.classList.toggle('wp-paused', document.hidden);
  document.addEventListener('visibilitychange', pause);
  pause();
  document.querySelectorAll('#siteHeader [data-view],#mobileMenu [data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelector('#themeToggle')?.addEventListener('click', toggleTheme); document.querySelector('#floatingTheme')?.addEventListener('click', toggleTheme);
  document.querySelector('#menuToggle')?.addEventListener('click', () => { if (document.querySelector('#mobileMenu')?.classList.contains('open')) closeMobileMenu(); else openMobileMenu(); });
  document.querySelector('#mobileMenuClose')?.addEventListener('click', () => closeMobileMenu());
  document.querySelector('#mobileMenu')?.addEventListener('click', (event) => { if (event.target.id === 'mobileMenu') closeMobileMenu(); });
  document.querySelector('#mobileThemeToggle')?.addEventListener('click', toggleTheme);
  document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.close)));
  document.querySelector('#articleDrawer')?.addEventListener('click', (event) => { if (event.target.id === 'articleDrawer') closeModal('articleDrawer'); });
  document.querySelector('#lightbox')?.addEventListener('click', (event) => { if (event.target.id === 'lightbox') closeModal('lightbox'); });
  document.querySelector('#projectModal')?.addEventListener('click', (event) => { if (event.target.id === 'projectModal') closeModal('projectModal'); });
  document.querySelector('#prevPhoto')?.addEventListener('click', () => stepPhoto(-1)); document.querySelector('#nextPhoto')?.addEventListener('click', () => stepPhoto(1));
  document.querySelector('#backTop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: calm.matches ? 'instant' : 'smooth' }));
  const lightbox = document.querySelector('#lightbox');
  let touchX = 0, touchY = 0;
  lightbox?.addEventListener('touchstart', (event) => { const touch = event.changedTouches[0]; touchX = touch.clientX; touchY = touch.clientY; }, { passive: true });
  lightbox?.addEventListener('touchend', (event) => {
    const touch = event.changedTouches[0]; const dx = touch.clientX - touchX; const dy = touch.clientY - touchY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) stepPhoto(dx < 0 ? 1 : -1);
  }, { passive: true });
}
let space3dCleanup = null;
function bindCurrentViewEvents() {
  document.querySelector('#newQuote')?.addEventListener('click', () => { state.quoteIndex = (state.quoteIndex + 1) % quotes.length; const node = document.querySelector('#quoteText'); if (!node) return; node.textContent = quotes[state.quoteIndex]; node.classList.remove('quote-refresh'); void node.offsetWidth; node.classList.add('quote-refresh'); });
  space3dCleanup?.();
  space3dCleanup = null;
  document.querySelectorAll('#mainContent [data-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.view)));
  document.querySelectorAll('#mainContent [data-scroll]').forEach((button) => button.addEventListener('click', () => document.querySelector(`#${button.dataset.scroll}`)?.scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth', block: 'start' })));
  const search = document.querySelector('#articleSearch');
  search?.addEventListener('input', (event) => {
    state.articleQuery = event.target.value;
    const grid = document.querySelector('#articleGrid');
    if (grid) grid.innerHTML = articleGridContent();
    const count = filteredArticles().length;
    const counter = document.querySelector('#articleResultCount');
    if (counter) counter.textContent = `${count} / ${articles.length} 篇`;
    bindDynamicEvents();
  });
  search?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && event.target.value) { event.preventDefault(); state.articleQuery = ''; event.target.value = ''; event.target.dispatchEvent(new Event('input', { bubbles: true })); event.target.focus(); }
  });
  document.querySelectorAll('[data-filter-type]').forEach((button) => button.addEventListener('click', async () => {
    const type = button.dataset.filterType; const value = button.dataset.filter;
    if (type === 'article') state.articleFilter = value;
    if (type === 'photo') state.photoFilter = value;
    if (type === 'anime') state.animeFilter = value;
    await renderCurrentView({ silent: true });
    document.querySelector(`[data-filter-type="${type}"][data-filter="${value}"]`)?.focus({ preventScroll: true });
    if (type === 'article') announce(`已筛选文章：${value}，共 ${filteredArticles().length} 篇`);
    if (type === 'anime') announce(`已筛选番剧：${value}，共 ${document.querySelectorAll('#animeGrid .anime-card').length} 部`);
    if (type === 'photo') announce(`已筛选光影记录：${value}，共 ${filteredPhotoGroups().length} 组`);
  }));
  document.querySelectorAll('[data-feature-view]').forEach((button) => button.addEventListener('click', () => setView(button.dataset.featureView)));
  bindDynamicEvents();
  bindProjectTilt();
  space3dCleanup = initSpace3D?.();
}
function bindDynamicEvents() {
  document.querySelectorAll('[data-reset-articles]').forEach((button) => button.addEventListener('click', () => { state.articleQuery = ''; state.articleFilter = '全部'; renderCurrentView({ silent: true }).then(() => document.querySelector('[data-filter-type="article"][data-filter="全部"]')?.focus({ preventScroll: true })); }));
  document.querySelectorAll('[data-reset-photos]').forEach((button) => button.addEventListener('click', () => { state.photoFilter = '全部'; renderCurrentView({ silent: true }).then(() => document.querySelector('[data-filter-type="photo"][data-filter="全部"]')?.focus({ preventScroll: true })); }));
  document.querySelectorAll('.open-article').forEach((button) => button.addEventListener('click', () => openArticle(button.dataset.id)));
  document.querySelectorAll('[data-anime-id]').forEach(button => button.addEventListener('click', () => openAnime(button.dataset.animeId, button)));
  document.querySelectorAll('[data-group-id]').forEach((button) => button.addEventListener('click', () => openPhotoGroup(button.dataset.groupId)));
  document.querySelectorAll('[data-project-id]').forEach((button) => button.addEventListener('click', () => openProject(button.dataset.projectId)));
  document.querySelectorAll('[data-music-id]').forEach((button) => button.addEventListener('click', () => selectMusic(button.dataset.musicId)));
}
let tiltCleanup = null;
function bindProjectTilt() {
  tiltCleanup?.();
  tiltCleanup = null;
  const cards = [...document.querySelectorAll('.project-showcase .project-card[data-tilt]')];
  if (!cards.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const angles = new WeakMap();
  let frame = 0;
  const apply = () => {
    frame = 0;
    cards.forEach((card) => {
      const data = angles.get(card); if (!data) return;
      card.style.setProperty('--tilt-x', data.x.toFixed(2));
      card.style.setProperty('--tilt-y', data.y.toFixed(2));
    });
  };
  const onMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = (event.clientX - rect.left) / rect.width - .5;
    const ry = (event.clientY - rect.top) / rect.height - .5;
    angles.set(card, { x: rx * -5.5, y: ry * 4.5 });
    card.classList.add('is-tilting');
    if (!frame) frame = requestAnimationFrame(apply);
  };
  const onLeave = (event) => {
    const card = event.currentTarget;
    angles.delete(card);
    card.style.setProperty('--tilt-x', '0'); card.style.setProperty('--tilt-y', '0');
    card.classList.remove('is-tilting');
  };
  cards.forEach((card) => { card.addEventListener('pointermove', onMove, { passive: true }); card.addEventListener('pointerleave', onLeave, { passive: true }); card.addEventListener('pointercancel', onLeave, { passive: true }); });
  tiltCleanup = () => cards.forEach((card) => { card.removeEventListener('pointermove', onMove); card.removeEventListener('pointerleave', onLeave); card.removeEventListener('pointercancel', onLeave); });
}


document.addEventListener('keydown', (event) => {
  const target = event.target;
  const typing = target && (target.matches('input,textarea,select') || target.isContentEditable);
  if (event.key === '/' && !typing && state.view === 'articles' && !document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open,.mobile-menu.open')) {
    const search = document.querySelector('#articleSearch');
    if (search) { event.preventDefault(); search.focus(); search.select(); }
  }
  if (event.key === 'Tab') {
    const modal = document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open,.mobile-menu.open');
    if (modal) {
      const focusables = [...modal.querySelectorAll('button,a,input,[tabindex]:not([tabindex="-1"])')].filter((node) => !node.disabled && node.offsetParent !== null);
      if (focusables.length) { const first = focusables[0], last = focusables[focusables.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } }
    }
  }
  if (event.key === 'Escape') {
    document.querySelectorAll('.drawer-backdrop.open,.lightbox.open,.project-modal.open').forEach((node) => closeModal(node.id));
    if (document.querySelector('#mobileMenu.open')) closeMobileMenu();
  }
  if (document.querySelector('#lightbox.open')) {
    if (event.key === 'ArrowLeft') stepPhoto(-1);
    if (event.key === 'ArrowRight') stepPhoto(1);
  }
});
let lastScrollY = 0;
let scrollQueued = false;
window.addEventListener('scroll', () => { if (scrollQueued) return; scrollQueued = true; requestAnimationFrame(() => { scrollQueued = false; const header = document.querySelector('#siteHeader'); header?.classList.toggle('scrolled', window.scrollY > 30);
  const yNow = window.scrollY;
  if (header) {
    const busy = header.contains(document.activeElement) || Boolean(document.querySelector('.drawer-backdrop.open,.lightbox.open,.project-modal.open,.mobile-menu.open'));
    if (yNow > 180 && yNow > lastScrollY + 8 && !busy) header.classList.add('is-hidden');
    else if (yNow < lastScrollY - 8 || yNow < 80) header.classList.remove('is-hidden');
  }
  lastScrollY = yNow; if (state.view === 'home') header?.classList.toggle('on-hero', window.scrollY < 50); 
  if (!calm.matches && innerWidth > 800 && document.body.classList.contains('atlas-visible')) {
    document.querySelector('.hero-atlas,.wp-panel')?.style.setProperty('--rise', Math.min(22,yNow*.06).toFixed(1)+'px');
  }
  const total = document.documentElement.scrollHeight - window.innerHeight; const progress = total > 0 ? Math.min(100, Math.round(window.scrollY / total * 100)) : 0; const circle = document.querySelector('#progressCircle'); if (circle) circle.style.strokeDashoffset = `${113 - (113 * progress / 100)}`; const value = document.querySelector('#progressValue'); if (value) { value.textContent = `${progress}%`; document.querySelector('#backTop')?.setAttribute('aria-label', `返回顶部，阅读进度 ${progress}%`); } }); }, { passive: true });

let savedTheme = null; try { savedTheme = localStorage.getItem('jianli-theme'); } catch {} if (savedTheme === 'dark' || (!savedTheme && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.dataset.theme = 'dark';
const initialView = location.hash.startsWith('#/') ? location.hash.slice(2) : 'home';
if (['home','articles','photos','projects','anime','picks'].includes(initialView)) state.view = initialView;
await render();
window.addEventListener('hashchange', () => {
  document.querySelector('dialog.anime-review[open]')?.close();
  if (!location.hash.startsWith('#/')) return;
  const next = location.hash.slice(2);
  if (['home','articles','photos','projects','anime','picks'].includes(next) && next !== state.view) setView(next, false);
});


