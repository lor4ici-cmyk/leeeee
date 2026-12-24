'use strict';
const byId=id=>document.getElementById(id);
const line=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const solid=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="'+d+'"/></svg>';
const icons={
  github:solid('M12 1C5.9 1 1 5.94 1 12c0 4.86 3.15 8.98 7.52 10.44.55.1.75-.24.75-.53v-2.05c-3.06.66-3.7-1.3-3.7-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.99 1.68 2.58 1.2 3.2.91.1-.71.39-1.2.7-1.47-2.44-.28-5-1.22-5-5.44 0-1.2.42-2.18 1.13-2.94-.12-.28-.49-1.4.11-2.9 0 0 .92-.29 3.03 1.13a10.58 10.58 0 0 1 5.5 0c2.1-1.42 3.02-1.13 3.02-1.13.6 1.5.23 2.62.11 2.9.71.76 1.13 1.74 1.13 2.94 0 4.23-2.57 5.16-5.02 5.43.4.34.75 1 .75 2.04v3.03c0 .3.2.64.76.53A11 11 0 0 0 12 1Z'),
  telegram:solid('M2.1 10.5 20.7 3c1.3-.5 2 .12 1.73 1.7L19 20.25c-.2 1.06-1.07 1.3-2 .64l-7.08-5.23c-.82-.6-.75-1.13.06-1.89l7.46-6.92q.64-.79-.36-.3L7.4 12.69a2 2 0 0 1-1.76.24l-3.45-1.1q-1.88-.62-.09-1.33Z'),
  roblox:solid('M5 0 24 5 19 24 0 19ZM10.4 9.2 9.2 13.6 13.6 14.8 14.8 10.4Z'),
  twitch:solid('M1 5 5 1h18v13l-6 6h-5l-4 4v-4H1ZM6 3v13h4v3l3-3h4l4-4V3Zm5 3h2v6h-2zm5 0h2v6h-2z'),
  steam:solid('M12 1A11 11 0 0 0 1.1 10.5l5.8 2.4a3.3 3.3 0 0 1 1.9-.5l2.7-4a4.6 4.6 0 1 1 4.6 5l-4.1 3a3.55 3.55 0 0 1-7 .4l-3.6-1.5A11 11 0 1 0 12 1zm4.1 4.6a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 1 0 0-6.4zm0 .8a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 1 0 0-4.8zM6.3 17.4l1.48.6a2.15 2.15 0 0 0 1.65-4l-1.54-.64a2.7 2.7 0 1 1-1.59 4.04Z'),
  anilist:solid('m1 20 7-17h5l7 17h-5l-1.3-3.7H7.2L6 20Zm7.4-7.4h4L10.5 7zM16 3h4v12h3v5h-2Z'),
  discord:solid('M5 4 9 3l.7 1.5h4.6L15 3l4 1q4 5 4 13-2.5 2-6 3l-1.2-2 2.4-1.3-.6-.4q-5.6 2.4-11.2 0l-.6.4L8.2 18 7 20q-3.5-1-6-3Q1 9 5 4zm3.25 6a2 2.35 0 1 0 .01 0zm7.5 0a2 2.35 0 1 0 .01 0z'),
  pin:line('M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'),
  clock:line('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2'),
  full:line('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6'),
  exit:line('M10 4v6H4m10-6v6h6M4 14h6v6m4 0v-6h6'),
  play:solid('M7 4q0-2 2-1l12 8q1.5 1 0 2L9 21q-2 1-2-1Z'),
  pause:solid('M5 4h5v16H5zM14 4h5v16h-5z'),
  loud:line('M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8m3-11q7 7 0 14'),
  quiet:line('M3 9h4l5-5v16l-5-5H3ZM16 10l5 5m0-5-5 5')
};
const brands={github:'#eef1ff',telegram:'#44c8ff',twitch:'#c798ff',roblox:'#ff8888',steam:'#54c5ff',anilist:'#ffad72'};
const btn=(el,icon,title)=>{el.innerHTML=icons[icon];el.title=title;el.setAttribute('aria-label',title)};
const audio=byId('audio'), player=byId('player'), roxy=byId('roxy'), root=document.documentElement;
const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(n,hi));
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const full=byId('full');
function fullscreen(){btn(full,document.fullscreenElement?'exit':'full',document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран')}
fullscreen();full.hidden=!document.fullscreenEnabled;
full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen()}catch{full.hidden=true}};
document.addEventListener('fullscreenchange',fullscreen);
// Waveform and eight measured energy bands follow the local audio clock.
const seek=byId('seek'),volume=byId('volume'),wave=byId('wave'),ctx=wave.getContext('2d');
const time=v=>Math.floor(v/60)+':'+String(Math.floor(v%60)).padStart(2,'0');
const length=()=>Number.isFinite(audio.duration)?audio.duration:(cfg?.audio===mediaData.audio?mediaData.duration:0);
let previous=0;
// Cache bar geometry and draw just two paths per frame, one per colour.
const peak=Math.max(1,...mediaData.wave);
let surface=null,playerVisible=true;
function resizeWave(){
  const scale=Math.min(2,devicePixelRatio);
  const w=Math.round(wave.clientWidth*scale),h=Math.round(wave.clientHeight*scale);
  if(!w||!h){surface=null;return}
  if(surface&&surface.scale===scale&&surface.w===w&&surface.h===h)return;
  wave.width=w;wave.height=h;
  const samples=mediaData.wave,count=Math.max(1,Math.min(samples.length,Math.floor(w/(scale*3.5))));
  const levels=Array.from({length:count},(_,i)=>{
    const a=cfg.audio===mediaData.audio?samples[Math.floor(i*samples.length/count)]/peak:.32;
    return .1+.79*a;
  });
  surface={scale,w,h,count,levels,stride:w/count};
  paintWave();
}
function paintWave(){
  if(!surface||!playerVisible||document.hidden)return;
  const {scale,w,h,count,levels,stride}=surface;
  const fraction=audio.currentTime/(length()||1);
  const position=count*fraction;
  const moving=!still&&!audio.paused;
  const key=moving?position:Math.floor(position);
  if(surface.last===key&&surface.moving===moving)return;
  surface.last=key;surface.moving=moving;
  ctx.clearRect(0,0,w,h);
  const played=new Path2D(),remaining=new Path2D();
  for(let i=0;i<count;i++){
    const distance=Math.abs(i-position);
    const amp=moving&&distance<32?Math.exp(-distance*.3)*.35:0;
    const size=Math.max(2*scale,h*Math.min(.99,levels[i]+amp));
    const path=i/count<=fraction?played:remaining;
    path.roundRect(i*stride,(h-size)/2,stride*.55,size,scale);
  }
  ctx.fillStyle='#c2faff';ctx.fill(played);
  ctx.fillStyle='#dfedffa3';ctx.fill(remaining);
}
let lastTime='',lastDuration=-1;
function timeline(){
  if(!playerVisible||document.hidden)return;
  const duration=length(),v=audio.currentTime;
  const stamp=time(v);
  if(duration!==lastDuration||stamp!==lastTime){
    if(duration!==lastDuration){
      seek.max=duration||1;seek.disabled=!duration;
      byId('length').textContent=duration?time(duration):'–:––';
      lastDuration=duration;
    }
    byId('elapsed').textContent=stamp;
    seek.setAttribute('aria-valuetext',stamp+' / '+time(duration));
    lastTime=stamp;
  }
  seek.value=v;
  if(still||audio.paused)paintWave();
}
seek.oninput=()=>{audio.currentTime=+seek.value;timeline()};
audio.onloadedmetadata=audio.ontimeupdate=audio.onseeked=timeline;
const meters=byId('meters'),spectrum=byId('spectrum');
meters.innerHTML='<i></i>'.repeat(8);spectrum.innerHTML='<i></i>'.repeat(40);
const bars=[...meters.children,...spectrum.children];
const transforms=Array.from({length:10},(_,v)=>'scaleY('+(v ? .08+.92*(v/9)**1.7 : .13)+')');
const levelsShown=new Int8Array(bars.length).fill(-1);
const mobilePlayer=matchMedia('(max-width:570px)');
let lastBand=-2;
function updateBars(force=false){
  if(!playerVisible||document.hidden)return;
  const start=mobilePlayer.matches?8:0;
  const end=player.classList.contains('expanded')?bars.length:8;
  if(start>=end)return;
  const n=audio.paused||still||cfg.audio!==mediaData.audio?-1:Math.floor(audio.currentTime*20);
  if(!force&&n===lastBand)return;
  lastBand=n;
  for(let i=start;i<end;i++){
    const k=i<8?i:Math.abs(19-(i-8));
    const offset=i<8?0:Math.floor(k/8);
    const v=n<0?0:+mediaData.bands[Math.max(0,n-offset)*8+k%8]||0;
    if(levelsShown[i]===v)continue;
    levelsShown[i]=v;
    bars[i].style.transform=transforms[v];
  }
}
mobilePlayer.addEventListener('change',()=>updateBars(true));
function refreshPlayer(){
  timeline();updateBars(true);paintWave();
}
function playback(){
  player.classList.toggle('playing',!audio.paused);
  btn(byId('play'),audio.paused?'play':'pause',audio.paused?'Воспроизвести':'Пауза');
  refreshPlayer();
}
audio.onplay=audio.onpause=playback;
// Request audible playback once. Only retry after a genuine interaction if blocked.
// An explicit play/pause always takes priority, including during a slow load.
function startMusic(){
  const retry=new AbortController();
  const stop=()=>retry.abort();
  const options={signal:retry.signal};
  audio.addEventListener('playing',stop,options);
  audio.addEventListener('pause',stop,options);
  async function attempt(){
    if(retry.signal.aborted||!audio.paused)return;
    try{await audio.play();stop()}
    catch(error){
      if(error.name!=='NotAllowedError')stop();
    }
  }
  function interact(event){
    if(!event.isTrusted||event.target.closest?.('#play,#mute,#volume,#introMusic'))return;
    if(event.type==='keydown'&&(event.repeat||event.ctrlKey||event.metaKey||event.altKey||
       ['Escape','Shift','Tab','Control','Alt','Meta'].includes(event.key)))return;
    attempt();
  }
  document.addEventListener('click',interact,options);
  document.addEventListener('keydown',interact,options);
  byId('play').onclick=async()=>{
    stop();
    if(!audio.paused)return audio.pause();
    try{await audio.play()}catch{message('Не удалось открыть локальный трек.')}
  };
  attempt();
}
function setVolume(){
  const v=audio.muted?0:Math.round(audio.volume*100);
  volume.value=v;volume.style.setProperty('--vol',v+'%');
  btn(byId('mute'),v?'loud':'quiet',v?'Выключить звук':'Включить звук');
}
volume.oninput=()=>{
  audio.muted=false;audio.volume=+volume.value/100;setVolume();
  try{localStorage.setItem('afterglow.volume',volume.value)}catch{}
};
byId('mute').onclick=()=>{if(!audio.volume){audio.volume=.34;audio.muted=false}else audio.muted=!audio.muted;setVolume()};
const artwork=byId('artwork');
function expanded(v){
  player.classList.toggle('expanded',v);updateBars(true);artwork.setAttribute('aria-expanded',v);
  artwork.title=v?'Свернуть плеер':'Развернуть плеер';artwork.setAttribute('aria-label',artwork.title);
  artwork.querySelector('span').innerHTML=icons[v?'exit':'full'];
  if(v)setTimeout(()=>player.scrollIntoView({block:'nearest',behavior:still?'instant':'smooth'}),520);
}
expanded(false);artwork.onclick=()=>expanded(!player.classList.contains('expanded'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')expanded(false)});
