'use strict';
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const body=document.body,panel=byId('profile');
const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('afterglow.'+key)??'null')??fallback}catch{return fallback}};
const save=(key,value)=>{try{localStorage.setItem('afterglow.'+key,JSON.stringify(value))}catch{}};
let still=motionQuery.matches||read('still',false),feedbackTimer;
function message(s,ms=2600){
  clearTimeout(feedbackTimer);byId('feedback').textContent=s;
  feedbackTimer=setTimeout(()=>byId('feedback').textContent='',ms);
}
const arrow=line('M5 19 19 5M6 5h13v13');
Object.assign(icons,{
  all:line('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'),
  focus:line('M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-6 8-6t8 6Z'),
  clear:line('M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'),
  gallery:line('M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM4 18l5-5 4 4 4-6 4 5M10 8a1.5 1.5 0 1 0-3 0 1.5 1.5 0 1 0 3 0'),
  projects:line('M2 6q0-2 2-2h6l2 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2ZM2 10h20'),
  copy:line('M10 9h9q2 0 2 2v8q0 2-2 2h-9q-2 0-2-2v-8q0-2 2-2ZM4 15H3V5q0-2 2-2h9v2'),
  prev:line('M15 5l-7 7 7 7'),next:line('M9 5l7 7-7 7'),close:line('m6 6 12 12M6 18 18 6'),
  move:line('M12 2v20M2 12h20M9 5l3-3 3 3M5 9l-3 3 3 3M9 19l3 3 3-3M19 9l3 3-3 3'),
  edit:line('M4 7h3m5 0h8M4 17h8m5 0h3M12 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M17 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0'),
  check:line('m5 12 5 5L20 6')
});
for(const k of ['name','handle','bio','track','artist'])byId(k).textContent=cfg[k];
byId('avatar').src=one('#account img').src=cfg.avatar;
byId('cover').src=one('.large-art img').src=cfg.cover;
const savedVolume=Number(read('volume',cfg.volume));
audio.volume=clamp((Number.isFinite(savedVolume)?savedVolume:cfg.volume)/100);
audio.src=cfg.audio;
setVolume();playback();startMusic();
  const links=byId('links');links.replaceChildren();
  cfg.links.filter(l=>!l.hidden&&/^https?:\/\//i.test(l.url)).forEach((l,i)=>{
    const a=document.createElement('a');
    a.className='lens';a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';
    a.style.setProperty('--brand',brands[l.platform]||'#e4eeff');
    a.style.setProperty('--i',i+2);
    a.innerHTML=icons[l.platform]||line('m5 19 14-14m-11 0h11v11');
    a.append(document.createTextNode(l.label));
    a.insertAdjacentHTML('beforeend',line('M5 19 19 5M6 5h13v13'));
    a.lastElementChild.classList.add('arrow');
    a.onpointermove=e=>{
      if(still||e.pointerType==='touch')return;
      const r=a.getBoundingClientRect();
      a.style.translate=((e.clientX-r.left)/r.width-.5)*8+'px '+((e.clientY-r.top)/r.height-.5)*7+'px';
    };
    a.onpointerleave=()=>a.style.translate='';
    links.append(a);
  });
const projects=[
 ['Veloce Launcher','veloce-launcher','Python',solid('M1 4h6l5 10 5-10h6L12 22Z')],
 ['Hermes MCP','hermes-telegram-mcp','Python',icons.telegram],
 ['Leeeee','leeeee','HTML','<svg viewBox="0 0 48 48"><use href="#star"/></svg>']
];
one('#projects .title').insertAdjacentHTML('beforeend',arrow);
for(const [title,slug,lang,symbol] of projects){
  const link=document.createElement('a');
  link.href='https://github.com/lor4ici-cmyk/'+slug;link.target='_blank';link.rel='noopener noreferrer';
  link.innerHTML='<b>'+symbol+'</b><span><strong>'+title+'</strong><small>'+lang+'</small></span>'+arrow;
  byId('repos').append(link);
}
for(const [id,key] of [['gallery','gallery'],['projects','projects'],['contact','discord']]){
  one('#'+id+' .label').insertAdjacentHTML('afterbegin',icons[key]);
}
let localTime=read('localTime',false);
function tickClock(){
  const timeZone=localTime?Intl.DateTimeFormat().resolvedOptions().timeZone:'Asia/Tokyo';
  const date=new Date();
  byId('city').innerHTML=icons.pin+(localTime?'Local time':'Tokyo');
  byId('tz').textContent=localTime?'LOCAL':'JST';
  byId('hours').textContent=date.toLocaleTimeString('en-GB',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  byId('date').textContent=date.toLocaleDateString('en-US',{timeZone,weekday:'long',month:'short',day:'numeric'});
}
byId('zone').onclick=()=>{localTime=!localTime;save('localTime',localTime);tickClock()};
function scheduleClock(){
  if(!document.hidden)tickClock();
  setTimeout(scheduleClock,60020-Date.now()%60000);
}
scheduleClock();
const copy=byId('copy'),statusText=byId('state'),discord=byId('discord');
copy.innerHTML=icons.copy;
copy.onclick=async()=>{
  try{
    await navigator.clipboard.writeText(cfg.discordLoginFallback);
    copy.innerHTML=icons.check;message('Ник скопирован');setTimeout(()=>copy.innerHTML=icons.copy,1400);
  }catch{
    const range=document.createRange();range.selectNodeContents(one('#account strong'));
    const selection=getSelection();selection.removeAllRanges();selection.addRange(range);
    message('Ник выделен. Нажми Ctrl + C.');
  }
};
let live=false,request=null;
function hidePresence(){
  live=false;request?.abort();request=null;
  statusText.textContent='Status hidden';statusText.style.removeProperty('--dot');
  discord.textContent='Check status';discord.setAttribute('aria-pressed','false');
}
async function presence(){
  if(!live||request||document.hidden||body.dataset.view!=='all')return;
  const controller=request=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),7000);
  try{
    const r=await fetch('https://api.lanyard.rest/v1/users/'+encodeURIComponent(cfg.discordUserID),{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!r.ok)throw Error();
    const d=(await r.json()).data;
    if(controller!==request)return;
    const [label,dot]={online:['Online','#79ffc0'],offline:['Offline','#b8bfd5'],idle:['Idle','#ffcf7e'],dnd:['Do not disturb','#ff6f94']}[d.discord_status];
    statusText.textContent=label;statusText.style.setProperty('--dot',dot);
  }catch{
    if(controller===request){hidePresence();statusText.textContent='Unavailable';message('Статус Discord сейчас недоступен.')}
  }finally{clearTimeout(timeout);if(controller===request)request=null}
}
discord.onclick=()=>{
  if(live)return hidePresence();
  live=true;statusText.textContent='Checking…';discord.textContent='Hide status';
  discord.setAttribute('aria-pressed','true');presence();
};
setInterval(presence,30000);
const scenes=[['dusk','Sakura Bay','Сумерки в бухте'],['summer','Summer Day','Летний день у горы Фудзи'],['night','Midnight Express','Ночной поезд в горах']];
const viewer=byId('viewer');
let scene=read('scene',0),current=1;
if(!scenes[scene])scene=0;
function balanceArt(){
  const spare=[2,0,1].find(i=>i!==current&&i!==scene);
  const el=byId('time');
  ['dusk-card','day-card','night-card'].forEach((name,i)=>el.classList.toggle(name,i===spare));
}
function choose(i){
  scene=i;balanceArt();body.dataset.scene=scenes[i][0];save('scene',scene);
  all('#sky img').forEach((el,k)=>el.classList.toggle('selected',k===scene));
  all('#themes button').forEach((el,k)=>el.setAttribute('aria-pressed',k===scene));
  byId('apply').textContent=i===current?'Selected':'Set wallpaper';
  byId('apply').disabled=i===current;
}
function showPhoto(i){
  current=(i+scenes.length)%scenes.length;balanceArt();
  const [file,label,description]=scenes[current];
  for(const image of all('#photo img,#viewer img')){
    image.src='assets/'+file+'.png';image.alt=description;
    image.style.objectPosition=current===1?'75% center':'center';
    if(!still)image.animate([{opacity:.5},{opacity:1}],{duration:320});
  }
  byId('count').textContent='0'+(current+1)+' / 03';
  one('#viewer strong').textContent=label;
  all('#dots button').forEach((el,k)=>el.setAttribute('aria-pressed',k===current));
  byId('apply').textContent=scene===current?'Selected':'Set wallpaper';byId('apply').disabled=scene===current;
}
function control(target,title,icon,action){
  const el=document.createElement('button');el.title=title;el.setAttribute('aria-label',title);
  el.innerHTML=icon;el.onclick=action;byId(target).append(el);return el;
}
scenes.forEach(([file,label],i)=>{
  control('dots',label,'',()=>showPhoto(i));
  control('themes',label,'<img alt="" src="assets/'+file+'.png">',()=>choose(i));
});
choose(scene);showPhoto((scene+1)%3);
one('#photo span').innerHTML=icons.full;
for(const [key,step] of [['prev',-1],['next',1],['back',-1],['forward',1]]){
  const b=byId(key);b.innerHTML=step<0?icons.prev:icons.next;b.onclick=()=>showPhoto(current+step);
}
byId('photo').onclick=()=>viewer.showModal();
byId('apply').onclick=()=>{choose(current);viewer.close()};
byId('close').innerHTML=icons.close;byId('close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
for(const el of [byId('photo'),one('#viewer img')]){
  let start;
  el.addEventListener('touchstart',e=>start=e.touches[0].clientX,{passive:true});
  el.addEventListener('touchend',e=>{
    const delta=e.changedTouches[0].clientX-start;
    if(Math.abs(delta)>32){if(e.cancelable)e.preventDefault();showPhoto(current-Math.sign(delta))}
  },{passive:false});
}
let editing=false;
let idleTimer;
function wake(){
  body.classList.remove('idle');
  clearTimeout(idleTimer);
  if(body.dataset.view==='clear')idleTimer=setTimeout(()=>body.classList.add('idle'),2600);
}
for(const event of ['pointermove','pointerdown','keydown','focusin'])document.addEventListener(event,wake);
function view(mode){
  if(editing)editMode(false);
  body.dataset.view=mode;wake();
  all('#layouts button').forEach(el=>el.setAttribute('aria-pressed',el.dataset.mode===mode));
  if(mode==='all')presence();
}
for(const [mode,label] of [['all','Все виджеты'],['focus','Только профиль и плеер'],['clear','Только обои']]){
  control('layouts',label,icons[mode],()=>view(mode)).dataset.mode=mode;
}
view('all');
const defaults=['time','gallery','projects','contact'];
let order=read('order',defaults.slice());
if(!Array.isArray(order)||order.length!==4||!defaults.every(k=>order.includes(k)))order=defaults.slice();
let chosen=null,drag=null;
function place(){
  order.forEach((key,i)=>byId(i<2?'left':'right').append(byId(key)));
  save('order',order);
}
function pick(key){
  chosen=key;
  for(const name of defaults){
    const el=byId(name);
    el.classList.toggle('chosen',name===chosen);
    el.lastElementChild.setAttribute('aria-pressed',name===chosen);
  }
}
function swap(a,b){
  const i=order.indexOf(a),j=order.indexOf(b);
  [order[i],order[j]]=[order[j],order[i]];
  place();pick(null);
}
function editMode(value){
  if(value&&body.dataset.view!=='all')view('all');
  editing=value;body.classList.toggle('editing',value);pick(null);
  byId('edit').setAttribute('aria-pressed',value);
  byId('edit').innerHTML=value?icons.check+'Done':icons.edit+'<span>Edit layout</span>';
  byId('edit').title=value?'Готово':'Настроить виджеты';
  byId('reset').hidden=!editing;
  all('.widget').forEach(w=>{for(const child of w.children)child.inert=value&&!child.matches('.handle')});
  if(value)message('Перетащи виджет или выбери два, чтобы поменять их местами.',4000);
  else message('',0);
}
for(const key of defaults){
  const el=byId(key);
  const handle=control(key,'Переместить '+el.dataset.label,icons.move+'<span>'+el.dataset.label+'</span>',e=>{
    if(e.detail&&handle.dataset.dragged==='yes')return;
    if(chosen&&chosen!==key)swap(chosen,key);
    else pick(chosen?null:key);
  });
  handle.className='handle';
  handle.onpointerdown=e=>{
    if(!editing||e.button!==0)return;
    handle.dataset.dragged='no';handle.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,key};
  };
  handle.onpointermove=e=>{
    if(!drag||drag.key!==key)return;
    const x=e.clientX-drag.x,y=e.clientY-drag.y;
    if(Math.hypot(x,y)<6&&handle.dataset.dragged==='no')return;
    handle.dataset.dragged='yes';
    el.classList.add('moving');el.style.translate=x+'px '+y+'px';
    const target=document.elementsFromPoint(e.clientX,e.clientY).find(n=>n.matches('.widget:not(.moving)'));
    drag.target=target?.id;
    all('.widget').forEach(n=>n.classList.toggle('drop',n===target));
  };
  handle.onpointercancel=handle.onpointerup=e=>{
    const target=drag?.target;drag=null;
    el.style.translate='';el.classList.remove('moving');
    all('.drop').forEach(n=>n.classList.remove('drop'));
    if(target&&e.type==='pointerup')swap(key,target);
  };
}
place();editMode(false);
byId('edit').onclick=()=>editMode(!editing);
byId('reset').onclick=()=>{order=defaults.slice();place();pick(null);message('Раскладка восстановлена')};
document.addEventListener('keydown',e=>{
  if(viewer.open){
    if(e.key==='ArrowRight')showPhoto(current+1);
    if(e.key==='ArrowLeft')showPhoto(current-1);
  }else if(e.key==='Escape'){
    if(editing)editMode(false);else if(body.dataset.view!=='all')view('all');
  }
});
const particles=byId('particles'),dust=particles.getContext('2d');
let flecks=[],mx=0,my=0,raf=0;
function size(){
  const ratio=Math.min(1.5,devicePixelRatio);
  particles.width=innerWidth*ratio;particles.height=innerHeight*ratio;
  dust.setTransform(ratio,0,0,ratio,0,0);
  flecks=Array.from({length:Math.min(84,Math.ceil(innerWidth/16))},()=>({
    x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.45+Math.random()**3*2.85,phase:Math.random()*Math.PI*2
  }));
}
size();addEventListener('resize',size);
function draw(t){
  dust.clearRect(0,0,innerWidth,innerHeight);
  for(const f of flecks){
    const y=((f.y+t*(6+f.r*5)+my*7*f.r+30)%(innerHeight+20))-10;
    const x=f.x+Math.sin(f.phase+t*.4)*36+mx*6*f.r;
    dust.save();dust.translate(x,y);
    dust.globalAlpha=.54+.30*Math.sin(t*.72+f.phase);
    dust.fillStyle='#fffbec';
    if(scene===0&&f.r>1.3){
      dust.rotate(t*.86+f.phase);dust.scale(f.r,Math.abs(Math.cos(t*.8+f.phase))*f.r+.22);
      dust.fillStyle='#ffd2ed';
      dust.beginPath();dust.moveTo(-2.3,0);
      dust.bezierCurveTo(-1,-1.3,1.9,-1.7,2.4,-.4);dust.lineTo(1.85,0);
      dust.bezierCurveTo(2.4,.2,2.9,1.5,.4,1.2);dust.closePath();dust.fill();
    }else{
      dust.beginPath();dust.arc(0,0,f.r*.8,0,Math.PI*2);dust.fill();
    }
    dust.restore();
  }
}
function tick(t){
  raf=requestAnimationFrame(tick);
  if(t-previous<40)return;
  previous=t;draw(t/1000);
  if(playerVisible&&!audio.paused&&body.dataset.view!=="clear"){updateBars();paintWave()}
}
function sync(){
  cancelAnimationFrame(raf);
  if(still||document.hidden)return;
  raf=requestAnimationFrame(tick);
}
function freezeAvatar(){
  for(const img of all('#account img,#avatar')){
    const parent=img.parentElement;
    parent.querySelector('.frozen')?.remove();
    if(!still||!img.naturalWidth)continue;
    const frame=document.createElement('canvas');
    frame.className='frozen';frame.width=img.naturalWidth;frame.height=img.naturalHeight;
    frame.getContext('2d').drawImage(img,0,0);
    parent.append(frame);
  }
}
for(const img of all('#account img,#avatar'))img.addEventListener('load',freezeAvatar);
function setMotion(value){
  still=value;body.classList.toggle('still',value);freezeAvatar();
  btn(byId('motion'),value?'play':'pause',value?'Включить эффекты':'Остановить эффекты');
  if(value){
    dust.clearRect(0,0,innerWidth,innerHeight);
    resetMotion();panel.querySelectorAll('.ring').forEach(e=>e.remove());
    all('#links a').forEach(a=>a.style.translate='');
  }
  sync();playback();
}
motionQuery.onchange=e=>setMotion(e.matches);
byId('motion').onclick=()=>{setMotion(!still);save('still',still)};
document.addEventListener('visibilitychange',()=>{sync();if(!document.hidden){presence();tickClock();refreshPlayer()}});
function gaze(x,y){
  roxy.style.setProperty('--turn',x*2.4+'deg');
  roxy.style.setProperty('--dy',y*1.3+'px');
  roxy.style.setProperty('--ex',x*.82+'px');roxy.style.setProperty('--ey',y*.55+'px');
}
function resetMotion(){
  mx=my=0;panel.style.transform='';gaze(0,0);
  byId('sky').style.removeProperty('--px');byId('sky').style.removeProperty('--py');
}
document.addEventListener('pointerleave',resetMotion);
document.addEventListener('pointermove',e=>{
  if(still||e.pointerType==='touch')return;
  mx=2*e.clientX/innerWidth-1;my=2*e.clientY/innerHeight-1;
  const r=body.classList.contains('welcoming')||body.dataset.view==='clear'?null:roxy.getBoundingClientRect();
  byId('sky').style.setProperty('--px',-mx*9+'px');
  byId('sky').style.setProperty('--py',-my*6+'px');
  if(!r)return;
  gaze(clamp((e.clientX-r.left-r.width*.18)/280,-1,1),clamp((e.clientY-r.top-r.height*.4)/215,-1,1));
});
function blink(){
  if(document.hidden||still||body.classList.contains('welcoming'))return;
  roxy.classList.add('blink');setTimeout(()=>roxy.classList.remove('blink'),135);
}
function blinkLoop(){
  blink();if(Math.random()<.18)setTimeout(blink,290);
  setTimeout(blinkLoop,2900+Math.random()*4000);
}
setTimeout(blinkLoop,2800);
roxy.onclick=()=>{
  const heart=roxy.querySelector('.reaction');
  if(still){heart.style.opacity='1';setTimeout(()=>heart.style.opacity='',750);return}
  blink();
  heart.animate([{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'translate(4px,-12px) scale(1.1)',offset:.3},{opacity:0,transform:'translate(12px,-38px) scale(.8)'}],{duration:930,easing:'ease-out'});
  roxy.animate([{translate:'0'},{translate:'0 -6px'},{translate:'0 1px'},{translate:'0'}],{duration:440});
};
panel.addEventListener('pointerdown',e=>{
  if(still||e.target.closest('input,.scrub'))return;
  const rect=panel.getBoundingClientRect(),ring=document.createElement('span');
  ring.className='ring';ring.style.left=e.clientX-rect.left+'px';ring.style.top=e.clientY-rect.top+'px';
  panel.append(ring);ring.onanimationend=()=>ring.remove();
});
setMotion(still);
new ResizeObserver(resizeWave).observe(wave);
new IntersectionObserver(([entry])=>{
  playerVisible=entry.isIntersecting;
  if(playerVisible){resizeWave();refreshPlayer()}
}).observe(player);
