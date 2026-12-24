(() => {
  const gate=byId('gate'),enter=byId('enter'),music=byId('introMusic');
  const main=document.querySelector('main');
  byId('signatureName').textContent=cfg.name;
  music.querySelector('img').src=cfg.cover;
  music.querySelector('strong').textContent=cfg.track;
  music.querySelector('small').textContent=cfg.artist;
  const life=new AbortController();
  const options={signal:life.signal};
  function showState(){
    music.querySelector('.miniPlay').innerHTML=icons[audio.paused?'play':'pause'];
    const label=(audio.paused?'Воспроизвести':'Приостановить')+' '+cfg.track;
    music.title=label;music.setAttribute('aria-label',label);
  }
  audio.addEventListener('play',showState,options);
  audio.addEventListener('pause',showState,options);
  music.onclick=()=>byId('play').click();
  showState();
  function open(){
    if(gate.inert)return;
    gate.inert=true;
    life.abort();
    function reveal(){
      gate.hidden=true;
      body.classList.remove('welcoming');
      window.scrollTo(0,0);
      main.focus({preventScroll:true});
      refreshPlayer();
    }
    if(still){reveal();return}
    gate.classList.add('leaving');
    gate.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'scale(1.09)'}],
      {duration:350,easing:'cubic-bezier(.52,0,.4,1)',fill:'forwards'}).finished.then(reveal,reveal);
  }
  enter.onclick=open;
  document.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.repeat&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&e.target===body){
      e.preventDefault();open();
    }
  },options);
})();
