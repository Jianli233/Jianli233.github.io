import {feed,first,latest,readCache,remember,art} from '../src/daily-feed.js?v=art2'
const $=s=>document.querySelector(s),root=document.documentElement
const noteHeading='写完之后，我还想和你聊两句'
const requested=new URLSearchParams(location.search).get('date')
const note=$('#notice'),more=$('#more')
let current, before='', listed=new Set()
function save(k,v){try{localStorage.setItem(k,v)}catch{}}
function text(tag,value,container){
 const node=document.createElement(tag);node.textContent=value;container.append(node);return node
}
function theme(){ $('#theme').textContent=root.dataset.theme==='dark'?'日读':'夜读' }
theme()
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';save('jianli-theme',root.dataset.theme);theme()}
function large(on){root.classList.toggle('big',on);$('#size').setAttribute('aria-pressed',String(on));progress()}
try{large(localStorage.getItem('jl-big')==='1')}catch{}
$('#size').onclick=()=>{large(!root.classList.contains('big'));save('jl-big',root.classList.contains('big')?'1':'0')}
$('#share').onclick=async()=>{
 const url=new URL('?date='+current.date,location.href).href
 try{await navigator.clipboard.writeText(url);$('#share').textContent='已复制';setTimeout(()=>$('#share').textContent='复制本篇链接',2200)}
 catch{window.prompt('复制这篇文章的链接',url)}
}
function progress(){
 const rect=$('#letter').getBoundingClientRect()
 $('#progress').style.width=Math.min(100,Math.max(0,100*(75-rect.top)/Math.max(1,rect.height-innerHeight+95)))+'%'
}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress)
function show(a){
 current=a;document.title=a.title+' · 每日一篇 · 笺离'
 $('#letter').hidden=false
 $('h1').textContent=a.title
 $('time').dateTime=a.date;$('time').textContent=a.date.replaceAll('-','.')
 $('#sign').textContent=a.date;$('#tag').textContent=a.tag
 $('#byline').textContent=(a.author||'笺离')+' 撰写';$('#sender').textContent=a.author||'笺离'
 $('#minutes').textContent='约 '+Math.ceil(a.paragraphs.join('').length/310)+' 分钟'
 const drawing=$('#drawing'),src=art(a)
 $('#picture').hidden=!src
 if(src){
  drawing.alt=a.imageAlt
  drawing.onload=()=>{progress();if(location.hash==='#afterword' && $('#afterword'))$('#afterword').scrollIntoView()}
  if(drawing.src!==src)drawing.src=src
 }else drawing.removeAttribute('src')
 $('#body').replaceChildren();$('#sources').replaceChildren()
 a.paragraphs.forEach(p=>{
  if(p===noteHeading){
   text('h2',p,$('#body')).id='afterword'
  }else{
   text('p',p,$('#body'))
  }
 })
 if(location.hash==='#afterword' && $('#afterword'))$('#afterword').scrollIntoView()
 if(a.sources.length)text('h2','延伸阅读',$('#sources'))
 a.sources.forEach(({url,label})=>{if(/^https:\/\//.test(url)){const link=text('a',label,text('p','',$('#sources')));link.href=url;link.rel='noreferrer';link.target='_blank'}})
 progress()
}
function addRows(rows){
 for(const row of rows){
  if(listed.has(row.date))continue
  listed.add(row.date)
  const link=text('a','',$('#list'));link.href='?date='+row.date
  text('span',row.title,link);text('time',row.date,link)
  if(row.date===current?.date)link.setAttribute('aria-current','page')
 }
}
async function archive(){
 more.disabled=true
 try{
 const page=await feed('/archive'+(before?'?before='+before:''))
 addRows(page)
 before=page.at(-1)?.date;more.hidden=page.length<60;more.textContent='更早的文章'
 }catch{
 if(!listed.size)addRows([current,first].filter(Boolean))
 more.hidden=false;more.textContent='重新获取往期'
 }finally{more.disabled=false}
}
more.onclick=archive
async function start(){
 let cached=readCache()
 if(cached?.date===first.date && !cached.paragraphs.includes(noteHeading))cached=first
 const preview=requested?requested===first.date?first:cached?.date===requested?cached:null:cached||first
 if(preview){show(preview);note.textContent=""}
 try{
 let a=requested?await feed('/article?date='+encodeURIComponent(requested)):await latest()
 if(!current||JSON.stringify(a)!==JSON.stringify(current))show(a)
 note.textContent='';remember(a)
 }catch(err){
 note.textContent=current?'暂时无法更新，正在显示已保存的文章。':err.message==='404'?'这一天没有收录文章。':'取信失败。'
 if(requested)text('a','查看最新一篇',note).href='./'
 else text('button','重新取信',note).onclick=()=>location.reload()
 }
 await archive()
 if(location.hash==='#archive')$('#archive').scrollIntoView()
}
start()
