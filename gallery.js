(() => {
'use strict';
const data=[
 [
  "gate",
  "武大牌坊",
  13,
  "镜头从八一路靠近牌坊，迎面是从右向左题写的“國立武漢大學”。"
 ],
 [
  "avenue",
  "自强大道",
  180,
  "校车驶过自强大道，镜头沿着林荫道上升。"
 ],
 [
  "wanlin",
  "万林艺术博物馆",
  401,
  "从树冠上方靠近万林，沿折面的外墙掠向露台。"
 ],
 [
  "hall",
  "行政楼",
  599,
  "七扇顶层窗下是红色校名。石阶从两侧折向操场，树冠一直伸到看台边。"
 ],
 [
  "field",
  "九一二操场",
  692,
  "转过弯道，沿着跑道和草坪之间的白线低飞。"
 ],
 [
  "science",
  "老理学院",
  796,
  "掠过树梢，老理学院的圆顶从绿瓦间露出来。"
 ],
 [
  "cherry",
  "樱花大道",
  976,
  "沿着狮子山下的樱花大道，迎着午后的阳光向西飞。"
 ],
 [
  "dorm",
  "老斋舍",
  1072,
  "从中间的券门进入老斋舍，顺着石阶向上。"
 ],
 [
  "tower",
  "老图书馆",
  1339,
  "贴着老图书馆的檐角转弯，近处能看见瓦垄的起伏。"
 ],
 [
  "lake",
  "远望东湖",
  1678,
  "回望樱顶，老斋舍和老图书馆后面是东湖。"
 ]
]
;
const el=id=>document.getElementById(id);
const version=window.CUT.version||'11b';
const dlg=el('stillbox'), photo=el('fullPhoto'), strip=el('photoStrip'), page=photo.parentElement;
const buttons=[];
const pad=n=>String(n).padStart(2,'0');
let active=3, sourceIndex=3, down=null;
function display(k) {
 active=(k+data.length)%data.length;
 const [id,title,frame,caption]=data[active];
 const src='./stills/'+id+'.jpg?v='+version;
 photo.alt=title+'。'+caption;
 el('photoError').hidden=true;
 photo.src=src;
 el('stillName').textContent=title;
 el('fullLink').href=src;
 el('fullLink').setAttribute('aria-label','查看'+title+'的 1080p 原图');
 el('stillCount').textContent=pad(active+1)+' / '+pad(data.length);
 el('stillDesc').textContent=caption;
 const t=Math.floor(frame/24);
 el('photoTime').textContent='正片 '+pad(Math.floor(t/60))+':'+pad(t%60)+' · 1080p';
 buttons.forEach((b,j)=>b.setAttribute('aria-current',String(j===active)));
 requestAnimationFrame(()=>{
  const b=buttons[active];
  strip.scrollLeft=b.offsetLeft-strip.offsetLeft+(b.offsetWidth-strip.clientWidth)/2;
 });
}
function first() {
 if(buttons.length)return;
 data.forEach(([id,name],idx)=>{
  const b=document.createElement('button'), img=new Image();
  b.type='button';b.setAttribute('aria-label','查看'+name+'剧照');
  img.alt='';img.src='./shots/'+id+'.jpg?v='+version;img.width=532;img.height=300;
  b.append(img);strip.append(b);buttons.push(b);
  b.addEventListener('click',()=>display(idx));
 });
}
function linked(){
 const hash=location.hash.slice(1);
 const k=data.findIndex(([id])=>'still-'+id===hash);
 const section=data.findIndex(([id])=>id===hash);
 if(k<0 && (!window.CUT.sample || section<0))return;
 if(document.querySelector('dialog[open]') && !dlg.open)return;
 sourceIndex=k>=0?k:section;
 if(!dlg.open)el('openStills').click();
 else display(sourceIndex);
}
el('openStills').addEventListener('click',()=>{
 first();display(sourceIndex);
});
el('afterPhoto').addEventListener('click',()=>display(active+1));
el('beforePhoto').addEventListener('click',()=>display(active-1));
dlg.addEventListener('keydown',e=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
 e.preventDefault();
 display(e.key==='Home'?0:e.key==='End'?data.length-1:active+(e.key==='ArrowRight'?1:-1));
 if(strip.contains(e.target))buttons[active].focus({preventScroll:true});
});
dlg.addEventListener('close',()=>{down=null;sourceIndex=active});
page.addEventListener('pointerdown',e=>{
 if(!e.isPrimary || e.pointerType==='mouse' && e.button!==0 || e.target.closest('button'))return;
 down=[e.pointerId,e.clientX,e.clientY];page.setPointerCapture(e.pointerId);
});
page.addEventListener('pointercancel',()=>{down=null});
page.addEventListener('pointerup',e=>{
 if(!down || down[0]!==e.pointerId)return;
 const dx=e.clientX-down[1],dy=e.clientY-down[2];down=null;
 if(Math.abs(dx)>33 && Math.abs(dx)>1.3*Math.abs(dy))display(active+(dx<0?1:-1));
});
photo.addEventListener('error',()=>el('photoError').hidden=false);
el('photoError').querySelector('button').addEventListener('click',()=>display(active));
window.addEventListener('hashchange',linked);
linked();
})();
