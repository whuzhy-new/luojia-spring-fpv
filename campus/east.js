(() => {
'use strict';
const el=id=>document.getElementById(id);
const lib=el('stillbox'),data=JSON.parse(el('scenes').textContent);
const photo=el('fullPhoto'),page=photo.parentElement,strip=el('photoStrip'),swap=el('swap');
const pad=n=>String(n).padStart(2,'0');
const buttons=[];
let active=0,old=false,down=null,prior=null;
function display(index,showOld=false){
 active=(data.length+index)%data.length;
 const [key,name,caption,[by,link],before]=data[active];
 old=before&&showOld;
 const src=old?'./first/'+key+'.jpg':'./stills/'+key+'.jpg';
 el('photoError').hidden=true;
 photo.alt=old?name+'，原模型。':name+'。'+caption;
 photo.src=src;
 el('stillName').textContent=name+(old?' · 原模型':'');
 el('stillCount').textContent=pad(active+1)+' / '+pad(data.length);
 el('stillDesc').textContent=old?'这是《珞珈春日》原模型用同一个机位渲染的画面。':caption;
 el('fullLink').href=src;
 el('fullLink').setAttribute('aria-label','查看'+name+'的 1080p 原图');
 el('refLink').textContent=by+' ↗';
 el('refLink').href=link;
 swap.hidden=!before;
 swap.textContent=old?'返回新版':'查看原模型';
 swap.setAttribute('aria-pressed',String(old));
 buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));
 requestAnimationFrame(()=>{
  const b=buttons[active];
  strip.scrollLeft=b.offsetLeft-strip.offsetLeft+(b.offsetWidth-strip.clientWidth)/2;
 });
}
function build(){
 if (buttons.length)return;
 data.forEach(([key,label],idx)=>{
  const b=document.createElement('button'),img=new Image();
  b.type='button';b.setAttribute('aria-label','查看'+label);
  img.alt='';img.src='./shots/'+key+'.jpg';img.width=576;img.height=324;
  b.append(img);strip.append(b);buttons.push(b);
  b.addEventListener('click',()=>display(idx));
 });
}
function open(k,target){
 if(k<0||k>=data.length)return;
 if(!lib.open){prior=target||document.activeElement;lib.showModal();}
 build();display(k);
}
document.querySelectorAll('[data-photo]').forEach(btn=>btn.addEventListener('click',e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 e.preventDefault();open(Number(btn.dataset.photo),btn);
}));
const linked=()=>{
 const key=location.hash.slice(1);
 const i=data.findIndex(a=>'still-'+a[0]===key);
 if(i>=0)open(i,document.querySelector('[data-photo="'+i+'"]'));
};
lib.querySelector('[data-close]').addEventListener('click',()=>lib.close());
lib.addEventListener('click',e=>{
 if(e.target!==lib)return;
 const {left,top,right,bottom}=lib.getBoundingClientRect();
 if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)lib.close();
});
lib.addEventListener('close',()=>{
 down=null;old=false;
 if(location.hash.startsWith('#still-'))history.replaceState(null,'',location.pathname+location.search);
 if(prior&&typeof prior.focus==='function')prior.focus({preventScroll:true});
});
el('afterPhoto').addEventListener('click',()=>display(active+1));
el('beforePhoto').addEventListener('click',()=>display(active-1));
swap.addEventListener('click',()=>display(active,!old));
lib.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 display(e.key==='Home'?0:e.key==='End'?data.length-1:active+(e.key==='ArrowRight'?1:-1));
 if(strip.contains(e.target))buttons[active].focus({preventScroll:true});
});
page.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.pointerType==='mouse'&&e.button!==0||e.target.closest('button'))return;
 down=[e.pointerId,e.clientX,e.clientY];page.setPointerCapture(e.pointerId);
});
page.addEventListener('pointercancel',()=>{down=null;});
page.addEventListener('pointerup',e=>{
 if(!down||down[0]!==e.pointerId)return;
 const dx=e.clientX-down[1],dy=e.clientY-down[2];down=null;
 if(Math.abs(dx)>33&&Math.abs(dx)>1.3*Math.abs(dy))display(active+(dx<0?1:-1));
});
photo.addEventListener('error',()=>el('photoError').hidden=false);
el('photoError').querySelector('button').addEventListener('click',()=>{
 const cur=photo.src;
 el('photoError').hidden=true;
 photo.src=cur.split('?')[0]+'?retry='+Date.now();
});
const movie=el('eastMovie'),film=el('projection');
if(movie){
 const start=el('startFilm');
 const launch=()=>{
  el('poster').hidden=true;film.hidden=false;el('videoErr').hidden=true;
  window.scrollTo({top:0,behavior:'instant'});
  const promise=movie.play();
  if(promise)promise.catch(()=>{if(movie.error)el('videoErr').hidden=false;});
  movie.focus({preventScroll:true});
 };
 start.addEventListener('click',launch);
 const restore=()=>{
  movie.pause();film.hidden=true;el('poster').hidden=false;
  window.scrollTo({top:0,behavior:'instant'});start.focus({preventScroll:true});
 };
 el('leaveFilm').addEventListener('click',restore);
 movie.addEventListener('error',()=>el('videoErr').hidden=false);
 el('againFilm').addEventListener('click',()=>{movie.load();launch();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!film.hidden&&!lib.open&&!document.fullscreenElement)restore();});
 lib.addEventListener('focusin',()=>{if(!movie.paused)movie.pause();});
}
window.addEventListener('hashchange',linked);linked();
})();
