// ADAMAS signature shader — "Facet field": slow sapphire light moving across crystalline facets.
// Original code (no third-party shader source). Budget and safety rules live in docs/MOTION_SYSTEM.md.
//  - renders only while on screen and while the tab is visible
//  - DPR capped, ~30fps, single full-screen triangle, no textures
//  - reduced motion: one static frame, no loop
//  - WebGL missing / context lost: canvas stays transparent and the CSS fallback shows through

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t;
vec2 h(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*r)/r.y;
  vec2 q=uv*2.6+vec2(t*.02,0.);
  vec2 i=floor(q),f=fract(q);
  float d1=8.,d2=8.;vec2 id=vec2(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 g=vec2(float(x),float(y));vec2 o=h(i+g);
    o=.5+.38*sin(t*.22+6.2831*o);
    float d=length(g+o-f);
    if(d<d1){d2=d1;d1=d;id=i+g;}else if(d<d2){d2=d;}
  }
  float edge=1.-smoothstep(0.,.05,d2-d1);
  float k=h(id).x;
  float sheen=pow(.5+.5*sin(k*6.2831+t*.35+uv.x*1.8-uv.y),7.);
  vec3 col=mix(vec3(.012,.02,.031),vec3(.027,.078,.149),k);
  col+=vec3(0.,.42,1.)*sheen*.22;
  col+=vec3(0.,.75,1.)*edge*.28;
  col+=vec3(.79,.81,.84)*edge*sheen*.35;
  col*=smoothstep(1.5,.15,length(uv-vec2(.45,.05)));
  gl_FragColor=vec4(col,1.);
}`;

export function mountFacetShader(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false });
  if (!gl) return () => {};

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  let prog: WebGLProgram | null = null, buf: WebGLBuffer | null = null;
  let uR: WebGLUniformLocation | null = null, uT: WebGLUniformLocation | null = null;

  const init = (): boolean => {
    const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    prog = gl.createProgram()!;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    uR = gl.getUniformLocation(prog, 'r'); uT = gl.getUniformLocation(prog, 't');
    return true;
  };
  if (!init()) return () => {};

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, visible = false, lost = false, last = 0, disposed = false;
  const t0 = performance.now();

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };
  const draw = (now: number) => {
    resize();
    gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform1f(uT, reduce.matches ? 12 : (now - t0) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add('is-live');
  };
  const loop = (now: number) => {
    raf = 0;
    if (!visible || lost || disposed || document.hidden) return;
    if (now - last >= 33) { last = now; draw(now); }
    if (!reduce.matches) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible && !lost && !disposed && !document.hidden) raf = requestAnimationFrame(loop); };
  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? kick() : stop(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (reduce.matches && visible && !lost) { last = 0; kick(); } });
  ro.observe(canvas);
  const onVis = () => (document.hidden ? stop() : kick());
  const onLost = (e: Event) => { e.preventDefault(); lost = true; stop(); canvas.classList.remove('is-live'); };
  const onRestored = () => { lost = !init(); if (!lost) kick(); };
  const onMotion = () => { last = 0; kick(); };
  document.addEventListener('visibilitychange', onVis);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  reduce.addEventListener('change', onMotion);

  const dispose = () => {
    if (disposed) return;
    disposed = true; stop(); io.disconnect(); ro.disconnect();
    document.removeEventListener('visibilitychange', onVis);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
    reduce.removeEventListener('change', onMotion);
    if (!lost) { gl.deleteBuffer(buf); gl.deleteProgram(prog); }
  };
  return dispose;
}
