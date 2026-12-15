(() => {
'use strict';
const get = key => document.getElementById(key);
const root = document.documentElement;
const {duration,source,low,bytes,chapters,version} = window.CUT;
const track = window.TRACK;
const movie = get('movie');
const hero = get('poster');
const cinema = get('cinema');
const watch = get('watch');
const places = get('places');
const route = get('route');
const quality = get('quality');
const pickers = Array.from(document.querySelectorAll('.pick'));
const modes = Array.from(quality.querySelectorAll('[data-bitrate]'));
const wide = matchMedia('(orientation: landscape) and (max-height: 35rem)');
const pad = n => String(Math.floor(n)).padStart(2,'0');
const clock = t => pad(t/60) + ':' + pad(t%60);
const files = [source,low];
const names = ['高清','省流'];
const amounts = bytes.map(size=>Number((size/1e6).toFixed(1))+' MB');
let bitrate = navigator.connection?.saveData ? 1 : 0;
let showing = false, chapter = -1, resume = 0, trigger = watch, priorY = 0, priorX = 0;
let pending = null, retryAt = 0, generation = 0, waitTimer, recoveryTimer;
let resumeAfterDialog = false;
let cue = null;
let resumeLogline = get('logline').textContent;
function setTitle() {
  const text=cue?'从此处看':resume>0?'继续播放':'播放全片';
  get('logline').textContent=cue ? cue.name+' · '+clock(cue.time)+' 起' : resumeLogline;
  watch.querySelector('span').textContent=text;
  watch.setAttribute('aria-label',cue?'从 '+clock(cue.time)+' 播放'+cue.name:(resume?'从 '+clock(resume)+' 继续播放':'播放全片')+'，片长 '+duration+' 秒');
}
function setChapterLink() {
  cue=chapters.find(c=>c.id===location.hash.slice(1))||null;
  if(cue)resume=cue.time;
  setTitle();
}
setChapterLink();
function showQuality() {
  const download=get('download');
  download.href=files[bitrate];
  download.download='飞越武大 · 珞珈春日 快速版 '+names[bitrate]+' 1080p.mp4';
  download.querySelector('span').textContent='保存影片 · '+amounts[bitrate];
  download.setAttribute('aria-label','保存'+names[bitrate]+'版，'+amounts[bitrate]);
  pickers.forEach((btn,i)=>{
    btn.querySelector('span').textContent=i?names[bitrate]:bitrate?'省流':'1080p';
    btn.setAttribute('aria-label','选择画质，当前为'+names[bitrate]+' 1080p');
  });
  modes.forEach((btn,i)=>{
    btn.setAttribute('aria-pressed',String(i===bitrate));
    btn.querySelector('.amount').textContent=amounts[i];
  });
  get('alternate').textContent='切换'+names[1-bitrate]+'版';
}
showQuality();

function svg(name,values) {
  const el = document.createElementNS('http://www.w3.org/2000/svg',name);
  for(const [key,value] of Object.entries(values)) el.setAttribute(key,value);
  get('leaders').append(el);
}
get('flight').setAttribute('d',track.line);
get('flightunder').setAttribute('d',track.line);
const chapterUI = chapters.map((item,index)=>{
  const {id,name,time}=item;
  const li=get('cut').content.firstElementChild.cloneNode(true);
  const card=li.querySelector('button');
  const picture=card.querySelector('img');
  picture.src='./shots/'+id+'.jpg?v='+version;
  picture.decoding='async';
  picture.width=532;
  picture.height=300;
  card.querySelector('span').textContent=name;
  const stamp=card.querySelector('time');
  stamp.dateTime='PT'+Number(time.toFixed(3))+'S';
  stamp.textContent=clock(time);
  card.setAttribute('aria-label','从 '+clock(time)+' 播放'+name);
  card.setAttribute('aria-controls','movie');
  card.addEventListener('click',()=>start(time,card));
  places.append(li);
  const [label,left,top,x1,y1]=track.pins[id];
  svg('line',{x1,y1,x2:left*11.4,y2:top*11.4});
  svg('circle',{cx:x1,cy:y1,r:7.9});
  const pin=document.createElement('button');
  pin.type='button';
  pin.className='pin';
  pin.style.setProperty('--x',left+'%');
  pin.style.setProperty('--y',top+'%');
  pin.setAttribute('aria-label','播放'+name+'，'+clock(time));
  pin.setAttribute('aria-controls','movie');
  pin.appendChild(document.createElement('span')).textContent=label;
  pin.addEventListener('click',()=>{
    resumeAfterDialog=false;
    route.close();
    start(time,document.querySelector('[data-dialog="route"]'));
    movie.focus({preventScroll:true});
  });
  get('mapbox').append(pin);
  return [card,pin];
});
function mark(index) {
  if (chapter===index) return;
  if(chapter>=0) chapterUI[chapter].forEach(el=>el.removeAttribute('aria-current'));
  chapter=index;
  if(index>=0) {
    chapterUI[index].forEach(el=>el.setAttribute('aria-current','true'));
    get('nowName').textContent=chapters[index].name;
  }
}
function update(t) {
  t=Math.max(0,Math.min(duration,t||0));
  const index=chapters.reduce((p,c,i)=>t+.01>=c.time ? i : p,0);
  if(showing) mark(index);
  get('elapsed').textContent=clock(t);
  get('elapsed').dateTime='PT'+Math.floor(t)+'S';
  const c=chapters[index], s=(t-c.time+c.origin)*6;
  const i=Math.min(Math.floor(s),track.points.length-2), amount=Math.min(1,Math.max(0,s-i));
  const [ax,ay]=track.points[i], [bx,by]=track.points[i+1];
  get('craft').setAttribute('cx',ax+(bx-ax)*amount);
  get('craft').setAttribute('cy',ay+(by-ay)*amount);
}
update(resume);
function finishWaiting() {
  clearTimeout(waitTimer);
  clearTimeout(recoveryTimer);
  get('waiting').hidden=true;
  get('slower').hidden=true;
}
function waiting() {
  clearTimeout(waitTimer);
  waitTimer=setTimeout(()=>{
    if(!showing || movie.error || movie.readyState>=3 || !get('problem').hidden || !get('ending').hidden)return;
    get('waiting').hidden=false;
    clearTimeout(recoveryTimer);
    if(bitrate===0)recoveryTimer=setTimeout(()=>{
      if(showing && !movie.ended && !get('waiting').hidden && bitrate===0)get('slower').hidden=false;
    },4100);
  },570);
}
function fail() {
  if(!showing)return;
  finishWaiting();
  if(pending===null && movie.currentTime>0)retryAt=movie.currentTime;
  get('ending').hidden=true;
  get('problem').querySelector('p').textContent=movie.error?.code===4?'当前浏览器无法内嵌播放，可以在下方保存影片。':'影片加载失败，请检查网络后重试。';
  get('problem').hidden=false;
}
function seek() {
  if(pending===null || movie.readyState<1 || !showing)return;
  try {
    const target=pending;
    if(Math.abs(movie.currentTime-target)>.015)movie.currentTime=target;
    pending=null;
    update(target);
  } catch {
    // Certain iOS versions only allow a seek once the first segment is available.
  }
}
function observePlay(result,request) {
  if(result && result.catch) result.catch(err=>{
    if(request!==generation || !showing || err.name==='AbortError')return;
    if(err.name==='NotAllowedError') {
      finishWaiting();
      movie.controls=true;
    } else fail();
  });
}
function setSource() {
  const path=files[bitrate];
  if(movie.getAttribute('src')===path && !movie.error)return;
  movie.src=path;
}
function pickQuality(next) {
  if(bitrate===next) {
    if(quality.open)quality.close();
    return;
  }
  const failed=!!movie.error || !get('problem').hidden;
  const playing=showing && (failed || resumeAfterDialog || !movie.paused && !movie.ended);
  const position=pending ?? (failed ? retryAt : movie.currentTime || 0);
  const ended=movie.ended || !get('ending').hidden;
  resumeAfterDialog=false;
  if(quality.open)quality.close();
  bitrate=next;
  showQuality();
  if(showing && !ended) {
    start(position,null,playing);
    if(!quality.open && document.activeElement?.hidden)movie.focus({preventScroll:true});
  }
}
modes.forEach((button,index)=>button.addEventListener('click',()=>pickQuality(index)));
get('slower').addEventListener('click',()=>pickQuality(1));
get('alternate').addEventListener('click',()=>pickQuality(1-bitrate));
function layout() {
  const rail=showing && !wide.matches && !root.classList.contains('expanded') ? cinema.getBoundingClientRect().height : 0;
  root.style.setProperty('--rail',Math.ceil(rail+4)+'px');
}
function start(t,origin,playNow=true) {
  cue=null;
  const request=++generation;
  const opening=!showing;
  if(opening) {
    priorY=window.scrollY;
    priorX=places.scrollLeft;
    trigger=origin||watch;
  }
  showing=true;
  t=Math.max(0,Math.min(t,duration-.05));
  retryAt=t;
  pending=t;
  finishWaiting();
  get('problem').hidden=get('ending').hidden=true;
  root.classList.add('playing');
  hero.hidden=true;
  cinema.hidden=false;
  if(opening || wide.matches)window.scrollTo(0,0);
  update(t);
  setSource();
  seek();
  waiting();
  if(opening)movie.focus({preventScroll:true});
  // Call play() here to preserve the original user gesture on mobile.
  if(playNow)observePlay(movie.play(),request);
  else if(movie.readyState<1)movie.load();
  layout();
}
movie.addEventListener('loadedmetadata',seek);
movie.addEventListener('loadeddata',seek);
movie.addEventListener('canplay',()=>{seek();finishWaiting()});
movie.addEventListener('playing',()=>{
  finishWaiting();get('ending').hidden=get('problem').hidden=true;
});
movie.addEventListener('waiting',waiting);
movie.addEventListener('seeking',()=>{if(!movie.ended)get('ending').hidden=true;waiting()});
movie.addEventListener('seeked',()=>{finishWaiting();if(showing && pending===null)update(movie.currentTime)});
movie.addEventListener('timeupdate',()=>{if(showing && pending===null)update(movie.currentTime)});
movie.addEventListener('error',()=>{
  if(!showing || !movie.error)return;
  fail();
});
movie.addEventListener('ended',()=>{
  if(!showing)return;
  finishWaiting();
  update(duration);
  resume=0;
  get('ending').hidden=false;
});
function leave() {
  if(root.classList.contains('expanded')) {
    root.classList.remove('expanded');
    get('leave').setAttribute('aria-label','返回封面');
    get('fullscreen').focus({preventScroll:true});
    layout();return;
  }
  ++generation;
  finishWaiting();
  showing=false;
  movie.pause();
  resume=movie.ended||movie.error||movie.currentTime>duration-.15 ? 0 : (pending??movie.currentTime);
  if(resume<.18) resume=0;
  pending=null;
  root.classList.remove('playing');
  cinema.hidden=true;
  hero.hidden=false;
  mark(-1);
  setTitle();
  layout();
  places.scrollLeft=priorX;
  window.scrollTo(0,priorY);
  trigger.focus({preventScroll:true});
}
function expand() {
  root.classList.add('expanded');
  get('leave').setAttribute('aria-label','退出全屏');
  movie.focus({preventScroll:true});
  layout();
}
get('fullscreen').addEventListener('click',async()=>{
  try {
    if(movie.webkitEnterFullscreen && movie.readyState>=1)movie.webkitEnterFullscreen();
    else if(movie.requestFullscreen)await movie.requestFullscreen();
    else if(movie.webkitRequestFullscreen)movie.webkitRequestFullscreen();
    else expand();
  } catch {expand()}
});
get('leave').addEventListener('click',leave);
get('again').addEventListener('click',()=>{start(0);movie.focus({preventScroll:true})});
get('retry').addEventListener('click',()=>{
  const at=retryAt;
  ++generation;
  movie.removeAttribute('src');
  start(at);
  movie.focus({preventScroll:true});
});
watch.addEventListener('click',()=>start(resume,watch));
document.querySelectorAll('[data-dialog]').forEach(button=>{
  button.addEventListener('click',()=>{
    const dlg=get(button.dataset.dialog);
    resumeAfterDialog=showing && !movie.paused && !movie.ended && get('problem').hidden;
    if(showing)movie.pause();
    if(dlg===route)update(showing?(pending??movie.currentTime):resume);
    button.setAttribute('aria-expanded','true');
    dlg.showModal();
    dlg.scrollTop=0;
    (dlg===quality ? modes[bitrate] : dlg.querySelector('[data-close]')).focus({preventScroll:true});
  });
});
document.querySelectorAll('dialog').forEach(dlg=>{
  dlg.querySelector('[data-close]').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{
    if(e.target!==dlg)return;
    const b=dlg.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dlg.close();
  });
  dlg.addEventListener('close',()=>{
    document.querySelectorAll('[data-dialog]').forEach(b=>{if(b.dataset.dialog===dlg.id)b.setAttribute('aria-expanded','false')});
    if(resumeAfterDialog && showing && !movie.ended && !document.querySelector('dialog[open]')) observePlay(movie.play(),generation);
    resumeAfterDialog=false;
  });
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape' && showing && !document.fullscreenElement && !movie.webkitDisplayingFullscreen && !document.querySelector('dialog[open]'))leave();
});
window.addEventListener('hashchange',()=>{
  if(!showing) { resume=0; setChapterLink();update(resume); }
});
function orient() {
  if(showing && wide.matches)window.scrollTo(0,0);
  layout();
}
if(wide.addEventListener)wide.addEventListener('change',orient);
else wide.addListener(orient);
window.addEventListener('resize',layout);
if('ResizeObserver' in window)new ResizeObserver(layout).observe(cinema);
})();
