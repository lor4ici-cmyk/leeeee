(() => {
  const panel = document.querySelector('#profile');

  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('width',0);
  svg.setAttribute('height',0);
  svg.style.position = 'absolute';
  svg.setAttribute('aria-hidden','true');
  document.body.append(svg);

  // The R/G channels encode the normal of a rounded rectangle. The
  // curved lip bends rays inward, the flatter centre gently magnifies.
  function lens(w,h,r,lip) {
    const canvas = document.createElement('canvas');
    canvas.width=w; canvas.height=h;
    const ctx = canvas.getContext('2d');
    const map = ctx.createImageData(w,h);
    const pixels = map.data;
    const clamp = (x,limit) => Math.max(-limit,Math.min(x,limit));
    for(let y=0,i=0;y<h;y++) {
      const v=y+.5-h/2, dy=v-clamp(v,h/2-r);
      for(let x=0;x<w;x++,i+=4) {
        const u=x+.5-w/2, dx=u-clamp(u,w/2-r);
        const length=Math.sqrt(dx*dx+dy*dy);
        const t=Math.max(0,Math.min(1,(r-length)/lip));
        const bend=length ? (1-t)**2 * (1+1.6*t)/length : 0;
        pixels[i]=127.5-120*(dx*bend+.065*u*2/w);
        pixels[i+1]=127.5-120*(dy*bend+.065*v*2/h);
        pixels[i+3]=255;
      }
    }
    ctx.putImageData(map,0,0);
    return canvas.toDataURL();
  }

  let serial=0; const definitions = new Map();
  function install(el) {
    const w=el.offsetWidth,h=el.offsetHeight;
    if(!w||!h) return;
    const big=el===panel||el.matches('.widget,#player');
    const r=Math.min(w/2,h/2,parseFloat(getComputedStyle(el).borderTopLeftRadius)||16);
    const key=[w,h,r,big,el===panel].join('-');
    if(el.dataset.lens===key) return;
    el.dataset.lens=key;
    let filter=definitions.get(key);
    if(!filter) {
      filter=document.createElementNS(ns,'filter');
      filter.id='lens-'+(serial++);
      filter.setAttribute('color-interpolation-filters','sRGB');
      const depth=big?Math.min(36,w*.076):12;
      filter.innerHTML=`<feGaussianBlur in="SourceGraphic" stdDeviation="${big?10:2.4}" result="soft"/>
        <feImage x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="normals"/>
        <feDisplacementMap in="soft" in2="normals" scale="${depth*2}" xChannelSelector="R" yChannelSelector="G"/>`;
      if(el===panel){
        // Two adjacent refractions split the warm and cool components along the rim.
        const first=filter.querySelector('feDisplacementMap');
        first.setAttribute('result','base');
        const second=first.cloneNode();
        second.setAttribute('scale',depth*2+5);
        second.setAttribute('result','offset');
        filter.append(second);
        filter.insertAdjacentHTML('beforeend',`
          <feColorMatrix in="base" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cool"/>
          <feColorMatrix in="offset" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="warm"/>
          <feComposite in="cool" in2="warm" operator="arithmetic" k2="1" k3="1"/>`);
      }
      filter.querySelector('feImage').setAttribute('href',lens(w,h,r,Math.min(r,big?29:11)));
      svg.append(filter);
      definitions.set(key,filter);
    }
    el.style.setProperty('--lens','url(#'+filter.id+')');
  }
  let timer;
  const observer = new ResizeObserver(entries=>{
    for(const entry of entries) dirty.add(entry.target);
    clearTimeout(timer);
    timer=setTimeout(()=>{
      dirty.forEach(install);
      dirty.clear();
      for(const [key,filter] of definitions) {
        if(!document.querySelector('[data-lens="'+key+'"]')) {
          filter.remove(); definitions.delete(key);
        }
      }
    },85);
  });
  const dirty=new Set();
  const watch=()=>[...document.querySelectorAll('.lens')].forEach(el=>observer.observe(el));
  new MutationObserver(watch).observe(document.querySelector('#links'),{childList:true});
  watch();

  // Damped movement gives the reflection inertia without distorting type.
  let tx=.23,ty=.08,x=tx,y=ty,frame=0;
  function paint() {
    x+=(tx-x)*.14; y+=(ty-y)*.14;
    panel.style.setProperty('--gx',x*100+'%');
    panel.style.setProperty('--gy',y*100+'%');
    panel.style.setProperty('--light',Math.atan2(y-.5,x-.5)+'rad');
    frame=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(paint):0;
  }
  function aim(a,b) {
    if(document.body.classList.contains("still"))return;
    tx=a;ty=b;
    if(!frame) frame=requestAnimationFrame(paint);
  }
  panel.addEventListener('pointermove',e=>{
    const rect=panel.getBoundingClientRect();
    aim((e.clientX-rect.left)/rect.width,(e.clientY-rect.top)/rect.height);
    const link=e.target.closest('#links a,#player');
    if(link) {
      const box=link.getBoundingClientRect();
      link.style.setProperty('--spot',e.clientX-box.left+'px');
    }
  });
  panel.addEventListener('pointerleave',()=>aim(.23,.08));
  // A tap briefly compresses the lens, then the rim springs back.
  let pulseFrame;
  panel.addEventListener('pointerdown',e=>{
    if(document.body.classList.contains("still"))return;
    const lensFilter=definitions.get(panel.dataset.lens);
    if(!lensFilter)return;
    const [warp,red]=lensFilter.querySelectorAll('feDisplacementMap');
    const bend=v=>{warp.setAttribute('scale',v);red?.setAttribute('scale',v+5)};
    const base=Number(warp.dataset.base ||= warp.getAttribute('scale'));
    cancelAnimationFrame(pulseFrame);
    const start=performance.now();
    function pulse(now) {
      const t=Math.max(0,(now-start)/1000);
      if(t>=.62){bend(base);return}
      bend(base*(1+.56*Math.sin(18*t)*Math.exp(-7*t)));
      pulseFrame=requestAnimationFrame(pulse);
    }
    pulseFrame=requestAnimationFrame(pulse);
  });
  panel.addEventListener('pointerdown',e=>{
    if(document.body.classList.contains("still"))return;
    const el=e.target.closest('#links a,#play');
    if(el)el.animate([{scale:'1'},{scale:'.946 1.055',offset:.22},{scale:'1.022 .976',offset:.56},{scale:'1'}],{duration:420,easing:'ease-out'});
  });
})();

// A pair of specular highlights coalesces as the pointer crosses the gaps.
(() => {
  const panel=document.querySelector('#profile'),links=document.querySelector('#links');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',0);svg.setAttribute('height',0);svg.style.position='absolute';
  svg.innerHTML='<defs><filter id="join" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="7"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 10 -2.6"/></filter></defs>';
  document.body.append(svg);
  const gleam=document.createElement('span');gleam.className='gleam';panel.prepend(gleam);
  const droplets=document.createElement('span');droplets.className='meniscus';droplets.innerHTML='<i></i><i></i>';
  function attach(){if(!droplets.isConnected)links.prepend(droplets)}
  attach();new MutationObserver(attach).observe(links,{childList:true});
  let x=0,y=0,tx=0,ty=0,left=0,top=0,frame=0;
  function paint(){
    x+=(tx-x)*.18;y+=(ty-y)*.18;
    gleam.style.setProperty('--x',x+'px');gleam.style.setProperty('--y',y+'px');
    droplets.firstElementChild.style.transform='translate('+(tx-left)+'px,'+(ty-top)+'px)';
    droplets.lastElementChild.style.transform='translate('+(x-left)+'px,'+(y-top)+'px)';
    frame=Math.abs(tx-x)+Math.abs(ty-y)>.4?requestAnimationFrame(paint):0;
  }
  panel.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||document.body.classList.contains('still'))return;
    const rect=panel.getBoundingClientRect(),box=links.getBoundingClientRect();
    tx=e.clientX-rect.x;ty=e.clientY-rect.y;left=box.x-rect.x;top=box.y-rect.y;
    if(!frame)frame=requestAnimationFrame(paint);
  });
})();
