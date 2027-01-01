(()=>{
  'use strict';
  const KEY='__BOLTREX_VISUAL_DEMO__';
  if(window[KEY] && window[KEY].cleanup) window[KEY].cleanup();
  const scriptURL=(document.currentScript && document.currentScript.src) || location.href;
  const logoURL=new URL('assets/boltrex-logo.jpg',scriptURL).href;
  const host=document.createElement('div');
  host.id='boltrex-visual-demo-host';
  (document.body||document.documentElement).appendChild(host);
  const shadow=host.attachShadow({mode:'open'});
  shadow.innerHTML=`
  <style>
    :host{all:initial}
    *{box-sizing:border-box}
    .logo{position:fixed;left:calc(100vw - 100px);top:52vh;width:76px;height:76px;border-radius:50%;z-index:2147483646;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;filter:drop-shadow(0 0 7px #00dfff) drop-shadow(0 0 17px #00aaff);}
    .logo:before{content:"";position:absolute;inset:-7px;border-radius:50%;background:conic-gradient(from 0deg,#00eaff,#fff,#006bff,#00f0ff,#fff,#00eaff);animation:orbit 3.2s linear infinite;filter:blur(1px);z-index:-2}
    .logo:after{content:"";position:absolute;inset:-13px;border-radius:50%;background:conic-gradient(#00eaff,#176bff,#00eaff,#fff,#00eaff);filter:blur(12px);opacity:.8;z-index:-3;animation:orbit 5s linear infinite reverse}
    .logo img{width:100%;height:100%;display:block;object-fit:contain;border-radius:50%;border:2px solid rgba(130,238,255,.9);background:#02040a;pointer-events:none}
    @keyframes orbit{to{transform:rotate(360deg)}}
    .fx{position:fixed;inset:0;z-index:2147483645;pointer-events:none;overflow:hidden}
    .frame{position:absolute;inset:7px;border:2px solid rgba(255,30,35,.9);border-radius:8px;box-shadow:inset 0 0 12px #ff1010,inset 0 0 28px rgba(255,0,0,.5),0 0 12px #ff1717,0 0 27px rgba(255,0,0,.65);animation:devilPulse .7s ease-in-out infinite alternate}
    .frame:before{content:"";position:absolute;inset:-5px;border:5px solid transparent;border-radius:12px;background:linear-gradient(115deg,#ff0808,#ff6a00,#a00000,#ff2020,#ff8a00,#ff0808) border-box;mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);mask-composite:exclude;opacity:.85;filter:blur(3px);animation:heat .9s linear infinite}
    .frame:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,40,0,.22),transparent);background-size:220% 100%;animation:heat 1.3s linear infinite}
    @keyframes devilPulse{from{opacity:.72;filter:brightness(.9)}to{opacity:1;filter:brightness(1.5)}}
    @keyframes heat{to{background-position:220% 0;transform:translateZ(0)}}
    .core{position:absolute;left:50%;top:50%;width:min(52vw,260px);height:min(52vw,260px);transform:translate(-50%,-50%);display:grid;place-items:center}
    .sigil{position:absolute;inset:10%;border:1px solid rgba(255,45,20,.65);clip-path:polygon(50% 0,95% 28%,82% 88%,50% 100%,18% 88%,5% 28%);filter:drop-shadow(0 0 9px #ff2400);animation:inferno 2.1s ease-in-out infinite alternate}
    .sigil.two{inset:22%;border-color:rgba(255,135,40,.8);transform:rotate(18deg);animation-duration:1.6s}
    .energy{position:absolute;width:34%;height:34%;border-radius:50%;background:radial-gradient(circle,rgba(255,240,210,.95) 0,rgba(255,80,0,.85) 13%,rgba(255,0,0,.35) 42%,transparent 72%);filter:blur(2px);box-shadow:0 0 30px 12px rgba(255,25,0,.5);animation:coreBeat .65s ease-in-out infinite alternate}
    .word{position:absolute;top:calc(50% + min(30vw,145px));left:50%;transform:translateX(-50%);font:800 11px/1.3 system-ui,sans-serif;letter-spacing:4px;color:#ffd8c8;text-shadow:0 0 9px #ff2b00,0 0 20px #ff0800;white-space:nowrap}
    .ember{position:absolute;width:3px;height:3px;border-radius:50%;background:#ff5b1a;box-shadow:0 0 8px 2px #ff2600;animation:rise var(--t) linear infinite;left:var(--x);top:105%;opacity:0}
    @keyframes inferno{to{transform:rotate(22deg) scale(1.08);filter:drop-shadow(0 0 18px #ff1800)}}
    @keyframes coreBeat{to{transform:scale(1.35);filter:brightness(1.7)}}
    @keyframes rise{0%{transform:translate3d(0,0,0) scale(.4);opacity:0}12%{opacity:1}100%{transform:translate3d(var(--dx),-115vh,0) scale(1.5);opacity:0}}
    .result{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font:900 clamp(12px,3vw,17px)/1 system-ui,sans-serif;letter-spacing:2px;color:#ffe4dc;text-shadow:0 0 8px #ff2b0a,0 0 20px #ff1600;opacity:0;animation:resultIn .22s ease-out forwards;white-space:nowrap}
    @keyframes resultIn{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
    @media(prefers-reduced-motion:reduce){.logo:before,.logo:after,.frame,.frame:before,.frame:after,.sigil,.energy,.ember{animation-duration:3s}}
  </style>
  <div class="logo" role="button" aria-label="Start BOLTREX visual demo" tabindex="0"><img alt="BOLTREX Eagle logo"></div>`;
  const logo=shadow.querySelector('.logo'),img=shadow.querySelector('img');
  img.src=logoURL;
  img.onerror=()=>{img.style.display='none';logo.style.background='radial-gradient(circle,#142331,#02040a)';logo.title='BOLTREX logo asset could not load';};
  let busy=false,dragging=false,moved=false,startX=0,startY=0,baseX=0,baseY=0,raf=0,fx=null,dead=false;
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  function point(e){return {x:e.clientX,y:e.clientY}}
  logo.addEventListener('pointerdown',e=>{if(dead)return;dragging=true;moved=false;startX=e.clientX;startY=e.clientY;const r=logo.getBoundingClientRect();baseX=r.left;baseY=r.top;logo.style.cursor='grabbing';try{logo.setPointerCapture(e.pointerId)}catch(_){};});
  logo.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)+Math.abs(dy)>7)moved=true;if(!moved)return;cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{logo.style.left=clamp(baseX+dx,6,innerWidth-82)+'px';logo.style.top=clamp(baseY+dy,6,innerHeight-82)+'px';});});
  const endDrag=()=>{dragging=false;logo.style.cursor='grab';};
  logo.addEventListener('pointerup',endDrag);logo.addEventListener('pointercancel',endDrag);
  function makeFX(){
    fx=document.createElement('div');fx.className='fx';
    fx.innerHTML='<div class="frame"></div><div class="core"><div class="sigil"></div><div class="sigil two"></div><div class="energy"></div></div><div class="word">BOLTREX · INFERNO VFX</div>';
    for(let i=0;i<34;i++){const p=document.createElement('i');p.className='ember';p.style.setProperty('--x',(Math.random()*100)+'%');p.style.setProperty('--dx',((Math.random()-.5)*180)+'px');p.style.setProperty('--t',(1.2+Math.random()*2.4)+'s');p.style.animationDelay=(-Math.random()*3)+'s';fx.appendChild(p)}
    shadow.appendChild(fx);
  }
  function run(){if(dead||busy||dragging||moved)return;busy=true;makeFX();const start=performance.now();const finish=()=>{if(!fx)return;fx.innerHTML='<div class="frame"></div><div class="result">DEMO COMPLETE</div>';setTimeout(()=>{if(fx){fx.remove();fx=null}busy=false},2000)};const tick=now=>{if(!busy||!fx)return;if(now-start>=5000){finish();return}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  logo.addEventListener('click',run);
  logo.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();run()}});
  function cleanup(){if(dead)return;dead=true;cancelAnimationFrame(raf);if(fx)fx.remove();host.remove();delete window[KEY]}
  window[KEY]={cleanup,version:'1.0.0-visual-demo'};
})();
