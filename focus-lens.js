/*
 * FocusLens — vanilla-JavaScript integration of the React Bits FocusLens.
 * The existing 88 Windows & Doors project is a static HTML/CSS/JS site, so
 * this file preserves the supplied WebGL2 shader and pointer/keyboard model
 * without adding a separate React runtime or build step.
 */
(() => {
  'use strict';

  const FRAGMENT = `#version 300 es
precision highp float;
uniform sampler2D photo;
uniform vec2 center;
uniform vec2 rangeUV;
uniform float bend;
uniform float split;
out vec4 color;
uniform float diameter;
void main(){
 vec2 d = gl_FragCoord.xy / diameter * 2.0 - 1.0;
 d.y *= -1.0;
 float r=length(d);
 float fringe=smoothstep(0.52,1.0,r);
 float lip=smoothstep(0.86,1.0,r);
 vec2 delta=d*rangeUV;
 vec2 p=center+delta*(1.0+bend*(0.14*fringe+0.38*lip*lip));
 vec2 chroma=delta*split*(0.022*fringe+0.091*lip);
 vec3 tex=vec3(texture(photo,p+chroma).r,texture(photo,p).g,texture(photo,p-chroma).b);
 float azimuth=dot(d,vec2(-0.49,-0.87));
 float light=pow(abs(azimuth),6.0);
 float crescent=exp(-abs(r-0.978)*100.0);
 float fleck=smoothstep(0.68,0.98,azimuth)*(1.0-smoothstep(0.0,1.0,abs(r-0.905)*16.0));
 tex*=1.0-0.21*lip;
 tex=mix(tex,vec3(0.91,0.965,1.0),min(1.0,crescent*(0.44+light)+0.4*fleck+fringe*max(0.0,azimuth)*0.065));
 color=vec4(tex,1.0);
}`;

  const VERTEX = `#version 300 es
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function compileShader(gl, type, source) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.error('[FocusLens] Shader compilation failed:', gl.getShaderInfoLog(shader));
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  function createProgram(gl) {
    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT);
    if (!vertex || !fragment) {
      if (vertex) gl.deleteShader(vertex);
      if (fragment) gl.deleteShader(fragment);
      return null;
    }
    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      return null;
    }
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[FocusLens] Program link failed:', gl.getProgramInfoLog(program));
      gl.deleteProgram(program);
      return null;
    }
    return program;
  }

  function createMagnifier(canvas, image) {
    let gl;
    try {
      gl = canvas.getContext('webgl2', { antialias: false, depth: false, alpha: false, powerPreference: 'low-power' });
    } catch (error) {
      console.warn('[FocusLens] WebGL2 context unavailable; using CSS lens fallback.', error);
      return null;
    }
    if (!gl) return null;

    const program = createProgram(gl);
    if (!program) return null;
    const texture = gl.createTexture();
    const vao = gl.createVertexArray();
    if (!texture || !vao) {
      if (texture) gl.deleteTexture(texture);
      if (vao) gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      return null;
    }

    gl.useProgram(program);
    gl.bindVertexArray(vao);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    try {
      // Lens imagery is stored locally under /assets/focus-lens, avoiding CORS taint.
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    } catch (error) {
      console.warn('[FocusLens] Could not upload image texture; using CSS lens fallback.', error);
      gl.deleteTexture(texture);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      return null;
    }
    if (gl.getError() !== gl.NO_ERROR) {
      gl.deleteTexture(texture);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      return null;
    }

    const uniforms = {
      photo: gl.getUniformLocation(program, 'photo'),
      center: gl.getUniformLocation(program, 'center'),
      extent: gl.getUniformLocation(program, 'rangeUV'),
      diameter: gl.getUniformLocation(program, 'diameter'),
      bend: gl.getUniformLocation(program, 'bend'),
      split: gl.getUniformLocation(program, 'split')
    };
    gl.uniform1i(uniforms.photo, 0);

    return {
      dispose() {
        gl.deleteTexture(texture);
        gl.deleteVertexArray(vao);
        gl.useProgram(null);
        gl.deleteProgram(program);
      },
      draw(x, y, rangeX, rangeY, size, curve, dispersion) {
        const pixelSize = Math.ceil(size * Math.min(2, window.devicePixelRatio || 1));
        if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
          canvas.width = pixelSize;
          canvas.height = pixelSize;
          gl.viewport(0, 0, pixelSize, pixelSize);
        }
        gl.useProgram(program);
        gl.bindVertexArray(vao);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.uniform2f(uniforms.center, x, y);
        gl.uniform2f(uniforms.extent, rangeX, rangeY);
        gl.uniform1f(uniforms.diameter, pixelSize);
        gl.uniform1f(uniforms.bend, curve);
        gl.uniform1f(uniforms.split, dispersion);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
  }

  function mount(host) {
    if (!host || host.dataset.focusLensMounted === 'true') return;
    const image = host.querySelector('.focus-lens__photo');
    const lens = host.querySelector('.focus-lens__glass');
    const canvas = host.querySelector('.focus-lens__canvas');
    const badge = host.querySelector('.focus-lens__badge');
    if (!image || !lens || !canvas) return;
    host.dataset.focusLensMounted = 'true';

    const options = {
      zoom: Math.max(1, Number(host.dataset.zoom) || 2.4),
      diameter: Math.max(40, Number(host.dataset.diameter) || 150),
      refraction: Number.isFinite(Number(host.dataset.refraction)) ? Number(host.dataset.refraction) : 0.8,
      dispersion: Number.isFinite(Number(host.dataset.dispersion)) ? Number(host.dataset.dispersion) : 0.42,
      softness: Number.isFinite(Number(host.dataset.softness)) ? Number(host.dataset.softness) : 0.18
    };
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = false;
    let pinned = false;
    let raf = 0;
    let last = 0;
    let glass = null;
    let width = host.clientWidth;
    let height = host.clientHeight;
    let x = 0.5;
    let y = 0.5;
    const pointer = { x: 0.5, y: 0.5 };
    let resizeObserver = null;

    const isVisible = () => pinned || active;
    const setVisible = () => {
      host.dataset.visible = String(isVisible());
      host.setAttribute('aria-pressed', String(pinned));
      if (badge) badge.querySelector('.focus-lens__badge-icon')?.setAttribute('data-pinned', String(pinned));
    };
    const notifyPin = () => {
      const point = pinned ? { x: pointer.x, y: pointer.y } : null;
      host.dispatchEvent(new CustomEvent('focuslens:pinchange', { bubbles: true, detail: point }));
    };

    const paint = now => {
      raf = 0;
      if (!isVisible() || !width || !height || !image.naturalWidth || !image.naturalHeight) {
        last = 0;
        return;
      }
      const dt = last ? Math.min(64, now - last) : 0;
      const easing = !last || reducedMotion.matches || options.softness <= 0
        ? 1
        : 1 - Math.exp(-dt / (225 * options.softness));
      last = now;
      x += (pointer.x - x) * easing;
      y += (pointer.y - y) * easing;

      const scale = Math.max(1, options.zoom);
      const fit = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const imageWidth = fit * image.naturalWidth;
      const imageHeight = fit * image.naturalHeight;
      const size = Math.max(1, Math.min(options.diameter, Math.min(width, height) * 0.92));
      const radius = size * 0.5;
      const cx = clamp(x * width, radius + 2, width - radius - 2);
      const cy = clamp(y * height, radius + 2, height - radius - 2);
      const u = clamp(0.5 + ((x - 0.5) * width) / imageWidth, radius / (imageWidth * scale), 1 - radius / (imageWidth * scale));
      const v = clamp(0.5 + ((y - 0.5) * height) / imageHeight, radius / (imageHeight * scale), 1 - radius / (imageHeight * scale));

      lens.style.width = `${size}px`;
      lens.style.translate = `${cx - radius}px ${cy - radius}px`;
      if (glass) {
        glass.draw(u, v, radius / (imageWidth * scale), radius / (imageHeight * scale), size, options.refraction, options.dispersion);
      } else {
        lens.style.backgroundSize = `${imageWidth * scale}px ${imageHeight * scale}px`;
        lens.style.backgroundPosition = `${radius - u * imageWidth * scale}px ${radius - v * imageHeight * scale}px`;
      }
      if (Math.abs(x - pointer.x) * width + Math.abs(y - pointer.y) * height > 0.05) raf = requestAnimationFrame(paint);
    };

    const wake = () => {
      if (!raf && isVisible()) raf = requestAnimationFrame(paint);
    };
    const load = () => {
      if (!image.naturalWidth) return;
      glass?.dispose();
      glass = createMagnifier(canvas, image);
      canvas.hidden = !glass;
      host.dataset.renderer = glass ? 'webgl2' : 'css-fallback';
      lens.style.backgroundImage = glass ? 'none' : `url(${JSON.stringify(image.currentSrc || image.src)})`;
      if (badge) {
        const mode = badge.querySelector('.focus-lens__mode');
        if (mode) mode.textContent = glass ? 'WEBGL2' : 'FALLBACK';
      }
      wake();
    };
    const lost = event => {
      event.preventDefault();
      glass = null;
      canvas.hidden = true;
      host.dataset.renderer = 'css-fallback';
      if (badge) {
        const mode = badge.querySelector('.focus-lens__mode');
        if (mode) mode.textContent = 'FALLBACK';
      }
      lens.style.backgroundImage = `url(${JSON.stringify(image.currentSrc || image.src)})`;
      wake();
    };
    const updatePointer = event => {
      if (pinned) return;
      const rect = host.getBoundingClientRect();
      pointer.x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      pointer.y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
      active = true;
      setVisible();
      wake();
    };
    const leave = () => {
      active = false;
      setVisible();
    };
    const pin = next => {
      pinned = next;
      setVisible();
      notifyPin();
      wake();
    };

    host.addEventListener('pointerenter', updatePointer);
    host.addEventListener('pointermove', updatePointer);
    host.addEventListener('pointerdown', updatePointer);
    host.addEventListener('pointerleave', leave);
    host.addEventListener('pointercancel', leave);
    host.addEventListener('click', () => {
      if (pinned) active = false;
      pin(!pinned);
    });
    host.addEventListener('focus', () => {
      if (host.matches(':focus-visible')) {
        active = true;
        setVisible();
        wake();
      }
    });
    host.addEventListener('blur', leave);
    host.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if (pinned) pin(false);
        leave();
        return;
      }
      const step = event.shiftKey ? 0.15 : 0.04;
      const moves = {
        ArrowLeft: [-step, 0], ArrowRight: [step, 0],
        ArrowUp: [0, -step], ArrowDown: [0, step]
      };
      const delta = moves[event.key];
      if (!delta) return;
      event.preventDefault();
      pointer.x = clamp(pointer.x + delta[0], 0, 1);
      pointer.y = clamp(pointer.y + delta[1], 0, 1);
      if (pinned) notifyPin();
      active = true;
      setVisible();
      wake();
    });

    if ('ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(() => {
        width = host.clientWidth;
        height = host.clientHeight;
        wake();
      });
      resizeObserver.observe(host);
    } else {
      window.addEventListener('resize', () => {
        width = host.clientWidth;
        height = host.clientHeight;
        wake();
      }, { passive: true });
    }

    image.addEventListener('load', load);
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', load);
    host.dataset.renderer = 'loading';
    setVisible();
    if (image.complete && image.naturalWidth) load();

    host.focusLensDestroy = () => {
      cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      image.removeEventListener('load', load);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', load);
      glass?.dispose();
      host.dataset.focusLensMounted = 'false';
    };
  }

  function mountAll(root = document) {
    root.querySelectorAll('[data-focus-lens]').forEach(mount);
  }

  window.FocusLens = { mount, mountAll };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => mountAll(), { once: true });
  } else {
    mountAll();
  }
})();
