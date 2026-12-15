(() => {
'use strict';
const get = key => document.getElementById(key);
const root = document.documentElement;
const {sample,duration,source,stream,chapters} = window.CUT;
const track = window.TRACK;
const movie = get('movie');
const hero = get('poster');
const cinema = get('cinema');
const watch = get('watch');
const places = get('places');
const route = get('route');
const wide = matchMedia('(orientation: landscape) and (max-height: 35rem)');
const pad = n => String(Math.floor(n)).padStart(2,'0');
const clock = t => pad(t/60) + ':' + pad(t%60);
const watchLabel = sample ? '播放预告' : '播放正片';
let showing = false, chapter = -1, resume = 0, trigger = watch, priorY = 0, priorX = 0;
let pending = null, retryAt = 0, generation = 0, waitTimer;
let player = null, mode = '', stalledAt = 0, recoveryTimer, recoveries = 0;
let resumeAfterDialog = false;
const setTitle = () => {
  watch.querySelector('span').textContent = resume > 0 ? '继续播放' : watchLabel;
  watch.setAttribute('aria-label', (resume ? '从 '+clock(resume)+' 继续播放' : watchLabel)+'，片长 '+duration+' 秒');
};
setTitle();
get('download').href=source;
get('download').download='飞越武大 · 珞珈春日'+(sample?' 样片':'')+' 1080p.mp4';
get('download').querySelector('span').textContent=sample ? '保存预告':'保存影片';
get('logline').textContent=sample?'武汉大学校园飞越 · 70 秒正片渲染中':'武汉大学校园三维飞越短片';
document.querySelectorAll('.runtime').forEach(t=>{
  t.textContent=clock(duration);
  t.dateTime='PT'+duration+'S';
});
get('synopsis').textContent=sample?'11 秒预告包含六段飞行画面。正片正在逐帧渲染，右上方的剧照已更新，能看到行政楼重檐、台阶和两侧树带的最新效果。':'70 秒连续镜头，全高清画面，每秒 24 帧，立体声。';
if(sample) {
  get('journey').textContent='穿过牌坊，从万林艺术博物馆飞向行政楼和九一二操场，再穿过樱花，沿老斋舍飞上樱顶。';
  get('routeNote').textContent='图中为完整飞行路线。点选地标，观看预告中的六段镜头。';
} else get('routeNote').textContent='沿约 2.05 公里的虚拟航线飞越武大。点选地标，从对应镜头开始播放。';
get('production').textContent='以 Blender Cycles 渲染，画面为 1920 × 1080。相机沿三维曲线运动，建筑、树木与人物分层建模，瓦面和运动场使用漫反射材质。弦乐与钢琴主题为本片创作，风声随飞行速度变化。';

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
  picture.src='./shots/'+id+'.jpg?v=11b';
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
update(0);
function finishWaiting() {
  clearTimeout(waitTimer);
  clearTimeout(recoveryTimer);
  get('waiting').hidden=true;
}
function waiting() {
  clearTimeout(waitTimer);
  waitTimer=setTimeout(()=>{
    if(!showing || movie.error || movie.readyState>=3 || !get('problem').hidden || !get('ending').hidden)return;
    get('waiting').hidden=false;
    stalledAt=movie.currentTime;
    clearTimeout(recoveryTimer);
    recoveryTimer=setTimeout(()=>{
      if(showing && !movie.paused && !movie.ended && Math.abs(stalledAt-movie.currentTime)<.04 && mode==='hls') fallback();
    },9400);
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
    if(request!==generation || !showing || err.name==='AbortError') return;
    if(err.name==='NotAllowedError') {
      finishWaiting();
      movie.controls=true;
    } else if(mode==='hls')fallback();
    else fail();
  });
}
function teardown() {
  if(player) { const old=player; player=null; old.destroy(); }
  movie.pause();
  movie.removeAttribute('src');
  movie.load();
}
function fallback() {
  if(!showing || mode!=='hls')return;
  const at=pending ?? (movie.currentTime>0 ? movie.currentTime : retryAt);
  mode='mp4';
  ++generation;
  teardown();
  movie.src=source;
  start(at);
}
function setSource(t) {
  if(mode && (movie.hasAttribute('src')||player) && !movie.error)return;
  const native=stream && movie.canPlayType('application/vnd.apple.mpegurl');
  if(native && mode!=='mp4') {
    mode='hls';
    movie.src=stream;
  } else if(stream && mode!=='mp4' && window.Hls?.isSupported()) {
    mode='hls';
    const h=new window.Hls({startPosition:t,maxBufferLength:12,maxMaxBufferLength:27,maxBufferSize:32000000,enableWorker:true,backBufferLength:18,lowLatencyMode:false});
    player=h;
    h.on(window.Hls.Events.ERROR,(_,issue)=>{
      if(player!==h || !issue.fatal)return;
      if(!showing) { mode='';teardown();return; }
      if(issue.type===window.Hls.ErrorTypes.MEDIA_ERROR && recoveries++===0) h.recoverMediaError();
      else fallback();
    });
    h.loadSource(stream);
    h.attachMedia(movie);
    h.on(window.Hls.Events.MANIFEST_PARSED,()=>{
      if(showing && player===h && movie.paused && !document.querySelector('dialog[open]')) observePlay(movie.play(),generation);
    });
  } else { mode='mp4';movie.src=source; }
}
function layout() {
  const rail=showing && !wide.matches && !root.classList.contains('expanded') ? cinema.getBoundingClientRect().height : 0;
  root.style.setProperty('--rail',Math.ceil(rail+4)+'px');
}
function start(t,origin) {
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
  setSource(t);
  seek();
  waiting();
  if(opening)movie.focus({preventScroll:true});
  // Call play() here to preserve the original user gesture on mobile.
  observePlay(movie.play(),request);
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
  if(mode==='hls')fallback();
  else fail();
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
  mode='';recoveries=0;
  teardown();start(at);
  movie.focus({preventScroll:true});
});
watch.addEventListener('click',()=>start(resume,watch));
document.querySelectorAll('[data-dialog]').forEach(button=>{
  button.addEventListener('click',()=>{
    const dlg=get(button.dataset.dialog);
    resumeAfterDialog=showing && !movie.paused && !movie.ended && get('problem').hidden;
    if(showing)movie.pause();
    if(dlg===route)update(showing?(pending??movie.currentTime):resume);
    dlg.showModal();
    dlg.scrollTop=0;
    dlg.querySelector('[data-close]').focus({preventScroll:true});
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
    if(resumeAfterDialog && showing && !movie.ended && !document.querySelector('dialog[open]')) observePlay(movie.play(),generation);
    resumeAfterDialog=false;
  });
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape' && showing && !document.fullscreenElement && !movie.webkitDisplayingFullscreen && !document.querySelector('dialog[open]'))leave();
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
