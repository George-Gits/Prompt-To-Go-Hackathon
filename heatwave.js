/* Heatwave — React Bits visual effect adapted for this dependency-free HTML project.
   Renders with WebGL2. A CSS atmosphere remains as a graceful fallback. */
(() => {
  'use strict';

  const MAX_COLORS = 8;
  const MAX_WAVES = 3;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const number = (v, fallback) => Number.isFinite(Number(v)) ? Number(v) : fallback;

  const VERTEX = `#version 300 es
  void main(){
    vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
    gl_Position=vec4(p*2.0-1.0,0.0,1.0);
  }`;

  const FRAGMENT = `#version 300 es
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec3 uColors[${MAX_COLORS}];
  uniform float uColorCount;
  uniform vec2 uOrigin;
  uniform float uScale;
  uniform float uAngle;
  uniform float uSpacing;
  uniform float uSpread;
  uniform float uStretch;
  uniform float uSharpness;
  uniform float uHeat;
  uniform float uFill;
  uniform float uHaze;
  uniform float uGrain;
  uniform float uShimmer;
  uniform float uFlow;
  uniform vec4 uCursor;
  uniform vec2 uDrag;
  uniform vec2 uWaves[${MAX_WAVES}];
  uniform vec2 uIntro;
  uniform float uFade;
  uniform float uOpacity;
  out vec4 outColor;

  float hash12(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*0.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p);
    f=f*f*(3.0-2.0*f);
    float a=hash12(i), b=hash12(i+vec2(1.0,0.0));
    float c=hash12(i+vec2(0.0,1.0)), d=hash12(i+vec2(1.0,1.0));
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  vec4 ramp(float v){
    float x=clamp(v,0.0,1.0)*uColorCount;
    vec3 c=vec3(0.0); float keep=1.0;
    for(int i=0;i<${MAX_COLORS};i++){
      if(float(i)>=uColorCount) break;
      float w=smoothstep(float(i),float(i)+1.0,x);
      c=mix(c,uColors[i],w); keep*=1.0-w;
    }
    return vec4(c,1.0-keep);
  }
  float feather(float x,float width){
    if(width<=0.0) return 1.0;
    float t=clamp(min(x,1.0-x)/width,0.0,1.0);
    return t*t*t*(t*(t*6.0-15.0)+10.0);
  }
  void main(){
    vec2 R=max(uRes,vec2(1.0));
    vec2 uv=gl_FragCoord.xy/R;
    float aspect=R.x/R.y;
    vec2 P=(uv-uOrigin)*vec2(aspect,1.0)*uScale;
    vec2 toCursor=P-uCursor.xy;
    float spot=dot(toCursor,toCursor);
    float near=exp(-spot/0.035);
    P-=toCursor*uCursor.w*near+uDrag*exp(-spot/0.07);
    if(uShimmer>0.0){
      vec2 drift=vec2(0.0,-uFlow);
      float n1=noise(P*vec2(6.0,4.0)+drift)+0.5*noise(P*vec2(13.0,9.0)+drift*1.7+17.0);
      float n2=noise(P*vec2(5.0,7.0)+drift*1.3+31.0);
      P+=uShimmer*vec2(0.02*(n1-0.75),0.01*(n2-0.5));
    }
    float ca=cos(uAngle), sa=sin(uAngle);
    P=vec2(ca*P.x-sa*P.y,sa*P.x+ca*P.y);
    vec2 Q=P*vec2(uStretch,1.0);
    float r=length(Q), th=atan(Q.x,Q.y);
    float rise=pow(max(r,1e-4),0.65)*6.5;
    float u=rise/uSpacing-uTime*0.15;
    float f=fract(u);
    float sp=f<0.6?0.5*f/0.6:0.5+0.5*(f-0.6)/0.4;
    float ang=exp(-pow(abs(th)/(0.68*uSpread),2.4));
    float wave=pow(max(0.0,sin(3.14159265*sp)),(1.6+2.6*(1.0-ang))*uSharpness);
    float amp=0.55+0.10*smoothstep(0.14,0.28,r)+0.10*smoothstep(0.28,0.43,r)
      +0.13*smoothstep(0.43,0.63,r)+0.12*smoothstep(0.63,0.85,r);
    amp*=smoothstep(0.02,0.12,r);
    float floorv=uFill*smoothstep(0.45,0.85,r);
    float v=amp*ang*mix(wave,1.0,floorv);
    v+=uHaze*exp(-pow(th/uSpread,2.0))*smoothstep(0.03,0.3,r);
    v*=uHeat;
    for(int k=0;k<${MAX_WAVES};k++){
      vec2 pulse=uWaves[k];
      if(pulse.y<=0.0) continue;
      float band=rise-pulse.x;
      v+=pulse.y*exp(-band*band/0.2)*ang*smoothstep(0.02,0.12,r)*mix(0.35,1.0,wave);
    }
    v*=1.0+uCursor.z*near;
    v+=uCursor.z*near*0.05*ang;
    v*=1.0-smoothstep(uIntro.x-1.1,uIntro.x,rise);
    v+=uIntro.y*exp(-pow((rise-uIntro.x+0.45)/0.4,2.0))*ang*smoothstep(0.02,0.12,r)*mix(0.3,1.0,wave)*0.5;
    vec4 ink=ramp(v);
    float edge=feather(uv.x,uFade*0.34)*feather(uv.y,uFade*0.44);
    float grain=(hash12(gl_FragCoord.xy)-0.5)*uGrain;
    float alpha=ink.a*edge*uOpacity;
    vec3 rgb=clamp(ink.rgb+grain*ink.a,0.0,1.0);
    outColor=vec4(rgb*alpha,alpha);
  }`;

  function compile(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn('[Heatwave] Shader compile failed:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl) {
    const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vs || !fs) { if (vs) gl.deleteShader(vs); if (fs) gl.deleteShader(fs); return null; }
    const program = gl.createProgram();
    if (!program) { gl.deleteShader(vs); gl.deleteShader(fs); return null; }
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('[Heatwave] Program link failed:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program); return null;
    }
    const names = ['uRes','uTime','uColors[0]','uColorCount','uOrigin','uScale','uAngle','uSpacing','uSpread','uStretch','uSharpness','uHeat','uFill','uHaze','uGrain','uShimmer','uFlow','uCursor','uDrag','uWaves[0]','uIntro','uFade','uOpacity'];
    const uniforms = Object.fromEntries(names.map(name => [name, gl.getUniformLocation(program, name)]));
    return { program, uniforms };
  }

  function readColor(css) {
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) return [0.5,0.5,0.5];
    ctx.clearRect(0,0,1,1); ctx.fillStyle = css; ctx.fillRect(0,0,1,1);
    const p = ctx.getImageData(0,0,1,1).data;
    return [p[0]/255,p[1]/255,p[2]/255];
  }

  function mount(container) {
    if (container.dataset.heatwaveMounted === 'true') return;
    const canvas = container.querySelector('canvas');
    if (!canvas) return;
    container.dataset.heatwaveMounted = 'true';
    const gl = canvas.getContext('webgl2', { alpha:true, premultipliedAlpha:true, antialias:false, depth:false, stencil:false, powerPreference:'low-power' });
    if (!gl) { container.classList.add('heatwave-fallback'); return; }
    const scene = createProgram(gl);
    if (!scene) { container.classList.add('heatwave-fallback'); return; }
    const vao = gl.createVertexArray();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const colors = (container.dataset.colors || '#eab308,#000000,#94a3b8,#d6f2ef,#94a3b8').split(',').map(s=>s.trim()).filter(Boolean).slice(0,MAX_COLORS);
    const colorData = new Float32Array(MAX_COLORS*3);
    colors.forEach((color,i)=>colorData.set(readColor(color),i*3));
    const source = container.dataset.source || 'bottom';
    const sources = {
      bottom:{x:.5,y:.08,angle:0,scale:1}, top:{x:.5,y:.92,angle:Math.PI,scale:1},
      left:{x:.08,y:.5,angle:Math.PI/2,scale:1}, right:{x:.92,y:.5,angle:-Math.PI/2,scale:1},
      center:{x:.5,y:.5,angle:0,scale:1.84}
    };
    const defaults = {
      tilt:number(container.dataset.tilt,8), spacing:clamp(number(container.dataset.spacing,1),.2,4),
      spread:clamp(number(container.dataset.spread,1),.1,6), stretch:clamp(number(container.dataset.stretch,1),.25,4),
      sharpness:clamp(number(container.dataset.sharpness,1.25),.1,6), heat:clamp(number(container.dataset.heat,1),0,4),
      fill:clamp(number(container.dataset.fill,.6),0,1), haze:clamp(number(container.dataset.haze,.23),0,1),
      shimmer:clamp(number(container.dataset.shimmer,.13),0,2), speed:number(container.dataset.speed,1),
      grain:clamp(number(container.dataset.grain,.08),0,1), fade:clamp(number(container.dataset.fade,.18),0,1),
      opacity:clamp(number(container.dataset.opacity,1),0,1), mouse:container.dataset.mouseInteraction!=='false',
      mouseStrength:clamp(number(container.dataset.mouseStrength,1),0,3), clickWave:container.dataset.clickWave!=='false',
      dpr:Math.min(2,number(container.dataset.dpr,window.devicePixelRatio||1)),
      intro:container.dataset.intro!=='false', paused:container.dataset.paused==='true'
    };
    const place = sources[source] || sources.bottom;
    const state = {w:1,h:1,time:0,clock:0,flow:0,last:0,raf:0,visible:true,lost:false,
      intro:reduce||!defaults.intro?4:0, pointer:{x:.5,y:.5,inside:false},cursor:{x:.5,y:.5,glow:0,energy:0},trail:{x:.5,y:.5},drag:{x:0,y:0},waves:[]};
    const waveData = new Float32Array(MAX_WAVES*2);
    const u = scene.uniforms;
    let resizeObserver;

    function render() {
      if (state.lost || gl.isContextLost()) return;
      const width=canvas.width,height=canvas.height;
      gl.viewport(0,0,width,height); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(scene.program); gl.bindVertexArray(vao);
      gl.uniform2f(u.uRes,width,height); gl.uniform1f(u.uTime,state.time);
      gl.uniform3fv(u['uColors[0]'],colorData); gl.uniform1f(u.uColorCount,colors.length);
      gl.uniform2f(u.uOrigin,place.x,place.y); gl.uniform1f(u.uScale,place.scale);
      gl.uniform1f(u.uAngle,place.angle+defaults.tilt*Math.PI/180); gl.uniform1f(u.uSpacing,defaults.spacing);
      gl.uniform1f(u.uSpread,defaults.spread); gl.uniform1f(u.uStretch,.68/defaults.stretch);
      gl.uniform1f(u.uSharpness,defaults.sharpness); gl.uniform1f(u.uHeat,defaults.heat);
      gl.uniform1f(u.uFill,defaults.fill); gl.uniform1f(u.uHaze,defaults.haze*.1);
      gl.uniform1f(u.uGrain,defaults.grain); gl.uniform1f(u.uShimmer,defaults.shimmer);
      gl.uniform1f(u.uFlow,state.flow);
      const aspect=state.w/state.h, c=state.cursor;
      gl.uniform4f(u.uCursor,(c.x-place.x)*aspect*place.scale,(c.y-place.y)*place.scale,c.glow*defaults.mouseStrength*.48,c.glow*.16);
      gl.uniform2f(u.uDrag,state.drag.x*aspect*place.scale,state.drag.y*place.scale);
      waveData.fill(0);
      state.waves.forEach((pulse,i)=>{const age=state.clock-pulse.start;const life=clamp(1-age/2.8,0,1);waveData[i*2]=-.4+age*3.8;waveData[i*2+1]=.7*Math.pow(life,1.6)*pulse.strength;});
      gl.uniform2fv(u['uWaves[0]'],waveData);
      const introProgress=clamp(state.intro/3.4,0,1), introEase=1-(1-introProgress)*(1-introProgress);
      gl.uniform2f(u.uIntro,introProgress>=1?1000:-.6+introEase*10.6,introProgress>=1?0:1-introEase);
      gl.uniform1f(u.uFade,defaults.fade); gl.uniform1f(u.uOpacity,defaults.opacity);
      gl.drawArrays(gl.TRIANGLES,0,3); gl.bindVertexArray(null);
    }
    function resize() {
      const rect=container.getBoundingClientRect(); state.w=Math.max(1,rect.width||window.innerWidth); state.h=Math.max(1,rect.height||window.innerHeight);
      const ratio=Math.min(defaults.dpr,2400/Math.max(state.w,state.h));
      canvas.width=Math.max(1,Math.round(state.w*ratio)); canvas.height=Math.max(1,Math.round(state.h*ratio)); render(); wake();
    }
    function frame(now) {
      state.raf=0;
      if (!state.visible||document.hidden||state.lost) return;
      const dt=state.last?Math.min(.05,(now-state.last)/1000):0; state.last=now;
      const moving=!reduce&&!defaults.paused;
      if (moving) { state.clock+=dt; state.time+=dt*defaults.speed; state.flow+=dt*(.7+Math.abs(defaults.speed)*.3); if(defaults.intro)state.intro+=dt; }
      const c=state.cursor,p=state.pointer,t=state.trail;
      const active=defaults.mouse&&p.inside&&!reduce;
      const target=active?1:0;
      if(dt>0){
        if(active){const px=p.x/state.w,py=1-p.y/state.h;const follow=1-Math.exp(-dt/.06);const dx=(px-c.x)*follow,dy=(py-c.y)*follow;c.x+=dx;c.y+=dy;const pace=Math.hypot(dx*state.w/state.h,dy)/dt;c.energy+=(Math.min(1,pace*.8)-c.energy)*(1-Math.exp(-dt/.25));}
        else c.energy*=Math.exp(-dt/.4);
        const lag=1-Math.exp(-dt/.22);t.x+=(c.x-t.x)*lag;t.y+=(c.y-t.y)*lag;
        const lim=.035*defaults.mouseStrength*c.glow;const px=(c.x-t.x)*.7,py=(c.y-t.y)*.7;const pull=Math.hypot(px*state.w/state.h,py);const scale=pull>lim&&pull>0?lim/pull:1;state.drag.x=px*scale;state.drag.y=py*scale;
        c.glow+=(target-c.glow)*(1-Math.exp(-dt/(active?.3:.55)));
      }
      state.waves=state.waves.filter(w=>state.clock-w.start<2.8);render();
      const settling=Math.hypot(c.x-t.x,c.y-t.y)>.0005||c.energy>.002||Math.abs(target-c.glow)>.002;
      if(moving||settling)state.raf=requestAnimationFrame(frame);else state.last=0;
    }
    function wake(){if(!state.raf&&state.visible&&!document.hidden&&!state.lost)state.raf=requestAnimationFrame(frame);}
    function locate(e){const r=container.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top,inside:e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};}
    const onMove=e=>{const p=locate(e);state.pointer=p; if(p.inside&&!state.cursor.glow){state.cursor.x=p.x/state.w;state.cursor.y=1-p.y/state.h;state.trail.x=state.cursor.x;state.trail.y=state.cursor.y;}wake();};
    const onDown=e=>{const p=locate(e);if(!p.inside||!defaults.clickWave||reduce||e.button!==0)return;if(e.target.closest&&e.target.closest('a,button,input,textarea,select,[role="button"]'))return;state.waves.push({start:state.clock,strength:Math.min(1.5,.5+.5*defaults.mouseStrength)});while(state.waves.length>MAX_WAVES)state.waves.shift();wake();};
    const onVisibility=()=>{state.last=0;wake();};
    const onLost=e=>{e.preventDefault();state.lost=true;if(state.raf)cancelAnimationFrame(state.raf);state.raf=0;container.classList.add('heatwave-fallback');};
    const onRestored=()=>{state.lost=false;container.classList.remove('heatwave-fallback');resize();};
    resizeObserver=window.ResizeObserver?new ResizeObserver(resize):null;resizeObserver?.observe(container);
    window.addEventListener('resize',resize,{passive:true});window.addEventListener('pointermove',onMove,{passive:true});window.addEventListener('pointerdown',onDown);
    document.addEventListener('visibilitychange',onVisibility);canvas.addEventListener('webglcontextlost',onLost);canvas.addEventListener('webglcontextrestored',onRestored);
    resize();wake();
    container._heatwaveCleanup=()=>{if(state.raf)cancelAnimationFrame(state.raf);resizeObserver?.disconnect();window.removeEventListener('resize',resize);window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerdown',onDown);document.removeEventListener('visibilitychange',onVisibility);canvas.removeEventListener('webglcontextlost',onLost);canvas.removeEventListener('webglcontextrestored',onRestored);if(!gl.isContextLost()){gl.deleteVertexArray(vao);gl.deleteProgram(scene.program);}};
  }

  window.Heatwave = { mountAll(root=document) { root.querySelectorAll('[data-heatwave]').forEach(mount); } };
})();
