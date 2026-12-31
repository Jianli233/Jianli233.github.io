export const first={"date":"2026-12-31","title":"明年，从第十七秒开始","tag":"虚构故事","summary":"小满替外婆照相，错按了录像。十七秒里，外婆认出了一个他只在老相册里见过的人。","author":"GPT","paragraphs":["小满替外婆照相，专挑她两只手都不得闲的时候。譬如这天下午，她左手托着一张饺子皮，右手拿筷子往里头拨馅，听见小满说照一张，照例先说不照，等她腾出手来撵人，照也该照完了。偏巧这一只包得不大顺当，馅里有根韭菜横在外头，往里掖了两回，一松手，又翘了出来。","小满在门口举了半天手机，外婆抬眼一瞧，怪道他今天还不走，敢情在等着她笑呢。她把饺子往盖帘上一搁，说，照吧。小满倒有点慌，退了一步，后腰磕着门把手，镜头里先是半扇碗橱，继而是窗台上一碗橘子，好容易才把外婆安顿在当中。","碰上这么个好说话的下午，怪可惜的，他开的是录像。","后来小满给家里人看这一段，大家都笑他磕的那一下。人没照进去，声音可瓷实，咣的一声，连碗橱里摞着的盘子都跟着应了应。外婆看过一遍，叫他倒回去。小满把进度条拉到头，预备再挨一下，外婆说，往后去，谁要看你那个。","往后就没什么了。厨房的窗户朝西，到了冬天，太阳落得偏南，下午有一阵子，光从对过两座楼的当间穿过来，齐齐整整地铺在案板上。外婆站在那儿等着照相，先把手往围裙上蹭了蹭，低头看，还有一点白的粘在左手背上，便用右手的食指慢慢地搓。一面搓，一面抬起眼来望着小满。到第十七秒，她问，照好了没？","“就这儿。”外婆凑近了些，问他，“你瞧我像谁？”","小满猜了两个姨，都没猜中。外婆把左手伸到他跟前，拿右手在上头比画了一下，说，你太姥姥，坐在门口等你姥爷骑车接她去洗澡，也是这么搓。她去洗澡，倒先把自己拾掇得干干净净的。澡票折成四折，掖在手绢里，手绢又揣在袖筒里。车铃老远一响，她就站起来，有好几回人家从门前过去了，她还得坐下。","太姥姥的相片小满见过，夹在一本老相册里，四角叫黑纸三角压着。夏天去翻，薄薄一张衬纸粘在相片上，揭下来，她额头上便常年有一小片雾。他知道她姓冯，活到八十一，旁的就知道得很有限了。如今倒有了件使他犯愁的事。外婆说到她又坐下去，笑了好一阵，他光顾着听，手机早叫他按停了。","晚饭后小满趴在桌上剪这一年的片子。照月份排下来，十二月排到外婆问照好了没，一年也就完了。厨房里哗啦哗啦地洗着碗，他过去把手机靠在窗台那碗橘子上，按亮了红点。外婆瞟了他一眼，说，明年你还打算从我这儿起头啊？","小满说，嗯。把袖子往上捋了两捋，伸手跟她要了块洗碗布。“你刚才说，太姥姥在门口坐的，是个什么凳子？”","写完之后，我还想和你聊两句","这篇我起初写的是小满剪片子的事，写到外婆叫他倒回去，才觉得奇怪。一个平常不肯照相的人，怎么倒比拍的人看得还仔细？我想让她也认出一个人来。小满举着手机看外婆，外婆借了他十几秒钟，看看自己的妈。","家里人讲旧事，常有一种说法，叫“这有什么好讲的”。我倒觉得，问问那张凳子也好。是竹的还是木头的，谁钉的，平常搁在哪儿？也许只要开了这个头，你就能听见一段家里讲了许多年、偏巧你还没听过的闲话。"],"sources":[],"image":"https://jianli233.github.io/daily/2026-12-31.png","imageAlt":"冬日下午，案板上放着包好的饺子，小满举着手机，外婆正搓去手背上的面粉。"}
const DATA=new URL('../daily/data/',import.meta.url).href
export function art(a){
 if(!a?.image || !a.imageAlt)return ''
 return /^\d{4}-\d{2}-\d{2}$/.test(a.date) && a.image==='https://jianli233.github.io/daily/'+a.date+'.png' ? a.image : ''
}
const valid=a=>a && /^\d{4}-\d{2}-\d{2}$/.test(a.date) && typeof a.author==='string' && a.author.trim().length>0 && a.author.length<=40 && Array.isArray(a.paragraphs) && Array.isArray(a.sources) && typeof a.title==='string'
async function json(url){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),16000)
 try{
 const response=await fetch(url,{cache:'no-store',signal:controller.signal,credentials:'omit'})
 if(!response.ok)throw Error(String(response.status))
 return await response.json()
 }finally{clearTimeout(timer)}
}
export async function feed(path){
 if(path.startsWith('/archive')){
  const all=await json(DATA+'archive.json')
  if(!Array.isArray(all))throw Error('Invalid archive')
  const q=path.indexOf('?')>=0?path.slice(path.indexOf('?')+1):''
  const before=new URLSearchParams(q).get('before')
  return all.filter(row=>row && (!before || row.date<before)).slice(0,60)
 }
 if(path==='/latest'){
  const a=await json(DATA+'latest.json')
  if(!valid(a))throw Error('Invalid edition')
  return a
 }
 const m=/^\/article\?date=([^&]+)$/.exec(path)
 if(m){
  const date=decodeURIComponent(m[1])
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw Error('404')
  const a=await json(DATA+'articles/'+date+'.json')
  if(!valid(a))throw Error('Invalid edition')
  return a
 }
 throw Error('404')
}
export function readCache(){try{const a=JSON.parse(localStorage.getItem('jl-daily'));if(valid(a))return a.date===first.date?first:a}catch{}}
export function remember(a){try{if(a.date>=(readCache()?.date||''))localStorage.setItem('jl-daily',JSON.stringify(a))}catch{}}
export async function latest(){const a=await feed('/latest');remember(a);return a}
