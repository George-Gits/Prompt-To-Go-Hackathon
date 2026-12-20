/* ScrollExpand — scroll-driven framed-media reveal, adapted from React Bits for vanilla JS. */
(() => {
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  const smoothstep=(a,b,x)=>{const t=clamp((x-a)/(b-a||1e-6),0,1);return t*t*(3-2*t);};
  function mount(root){
    if(root.dataset.scrollExpandMounted==='true')return;
    const track=root.querySelector('.scroll-expand__track');
    const stage=root.querySelector('.scroll-expand__stage');
    const frame=root.querySelector('.scroll-expand__frame');
    const media=root.querySelector('.scroll-expand__media');
    if(!track||!stage||!frame||!media)return;
    root.dataset.scrollExpandMounted='true';
    const title=root.querySelector('.scroll-expand__title');
    const overlay=root.querySelector('.scroll-expand__overlay');
    const scrim=root.querySelector('.scroll-expand__scrim');
    const hint=root.querySelector('.scroll-expand__hint');
    const cfg={
      startWidth:number(root.dataset.startWidth,62),startHeight:number(root.dataset.startHeight,60),
      startRadius:number(root.dataset.startRadius,24),endRadius:number(root.dataset.endRadius,0),
      mediaZoom:number(root.dataset.mediaZoom,1.35),scrollDistance:number(root.dataset.scrollDistance,1.2),
      holdDistance:number(root.dataset.holdDistance,.35),smoothing:number(root.dataset.smoothing,.1),
      overlayScrim:number(root.dataset.overlayScrim,.45),enabled:root.dataset.enabled!=='false'
    };
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stageH=window.innerHeight,current=0,target=0,raf=0,running=false;
    const measure=()=>{
      stageH=Math.max(1,window.innerHeight);
      stage.style.height=`${stageH}px`;
      track.style.height=`${stageH*(reduced?1:1+Math.max(0,cfg.scrollDistance)+Math.max(0,cfg.holdDistance))}px`;
      root.style.setProperty('--se-title-size',`${clamp(root.clientWidth*.075,28,104)}px`);
    };
    const read=()=>{
      if(!cfg.enabled||reduced)return 1;
      const span=stageH*Math.max(.01,cfg.scrollDistance);
      return clamp(-track.getBoundingClientRect().top/span,0,1);
    };
    const apply=p=>{
      const e=smoothstep(0,1,p);
      const w=cfg.startWidth+(100-cfg.startWidth)*e;
      const h=cfg.startHeight+(100-cfg.startHeight)*e;
      const ix=Math.max(0,(100-w)/2),iy=Math.max(0,(100-h)/2);
      const radius=cfg.startRadius+(cfg.endRadius-cfg.startRadius)*e;
      frame.style.clipPath=`inset(${iy}% ${ix}% ${iy}% ${ix}% round ${radius}px)`;
      media.style.transform=`scale(${cfg.mediaZoom+(1-cfg.mediaZoom)*e})`;
      if(scrim)scrim.style.opacity=String(cfg.overlayScrim*e);
      if(title){const out=smoothstep(.4,.88,p);title.style.opacity=String(1-out);title.style.transform=`translate3d(0,${-28*out}px,0) scale(${1+.06*out})`;}
      if(hint){const gone=smoothstep(0,.12,p);hint.style.opacity=String(1-gone);hint.style.transform=`translate3d(0,${8*gone}px,0)`;}
      if(overlay){const inside=smoothstep(.68,1,p);overlay.style.opacity=String(inside);overlay.style.transform=`translate3d(0,${18*(1-inside)}px,0)`;}
      root.dataset.progress=p.toFixed(3);
    };
    const tick=()=>{
      const k=cfg.smoothing<=0||reduced?1:1-Math.exp(-1/(60*cfg.smoothing));
      current+=(target-current)*k;
      if(Math.abs(target-current)<.0004){current=target;running=false;}
      apply(current);raf=running?requestAnimationFrame(tick):0;
    };
    const kick=()=>{if(running)return;running=true;if(!raf)raf=requestAnimationFrame(tick);};
    const onScroll=()=>{target=read();if(cfg.smoothing<=0||reduced){current=target;apply(current);return;}kick();};
    const onResize=()=>{measure();target=read();current=target;apply(current);};
    measure();target=read();current=target;apply(current);
    window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onResize,{passive:true});
    const ro=window.ResizeObserver?new ResizeObserver(onResize):null;ro?.observe(root);
    const onMediaError=()=>root.classList.add('scroll-expand--image-unavailable');
    if(media.tagName==='IMG'){
      media.addEventListener('error',onMediaError,{once:true});
      if(media.complete&&!media.naturalWidth)onMediaError();
    }
    if(media.tagName==='VIDEO'){media.muted=true;media.loop=true;media.playsInline=true;const play=media.play();if(play?.catch)play.catch(()=>{});}
    root._scrollExpandCleanup=()=>{if(raf)cancelAnimationFrame(raf);window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onResize);ro?.disconnect();media.removeEventListener('error',onMediaError);};
  }
  window.ScrollExpand={mountAll(root=document){root.querySelectorAll('[data-scroll-expand]').forEach(mount);}};
  function number(v,f){const n=Number(v);return Number.isFinite(n)?n:f;}
})();
