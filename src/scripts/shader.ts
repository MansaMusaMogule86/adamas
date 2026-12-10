// ADAMAS signature shader — "Liquid platinum": a slow mirror-metal surface lit sapphire.
// Adapted from Scrolltide "Cobalt Chrome" (slug mercury-cobalt, shader / Metal), retrieved via the Scrolltide MCP.
// See docs/SCROLLTIDE_COMPONENT_REGISTRY.md. Changes from the retrieved React component:
//  - React wrapper removed (vanilla TS); unused library functions and the blur pass dropped
//  - palette retuned to obsidian / midnight / sapphire / platinum / silver white; slower 28s loop
//  - DPR capped at 1, ~30fps, low-power context, pause when the tab is hidden, context loss handled
// Budget and safety rules live in docs/MOTION_SYSTEM.md.
//  - renders only while on screen and while the tab is visible
//  - reduced motion: one static frame, no loop
//  - WebGL2 missing / context lost: canvas stays transparent and the CSS fallback shows through

const PERIOD = 28; // seconds per seamless loop
const VERT = `#version 300 es
void main(){float x=float((gl_VertexID&1)<<2);float y=float((gl_VertexID&2)<<1);gl_Position=vec4(x-1.,y-1.,0.,1.);}`;
const FRAG = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 u_resolution;
uniform float u_progress;
out vec4 fragColor;

#define PAL_0 vec3(0.012, 0.020, 0.031)
#define PAL_1 vec3(0.027, 0.078, 0.149)
#define PAL_2 vec3(0.000, 0.420, 1.000)
#define PAL_3 vec3(0.300, 0.520, 0.900)
#define PAL_4 vec3(0.788, 0.808, 0.839)
#define LOOP_RADIUS 0.50
#define SCALE 1.10
#define WARP 1.60
#define RELIEF 2.20
#define BAND_FREQ 3.0
#define HORIZON 0.15
#define HORIZON_SHARP 9.0
#define HIGHLIGHT 0.35
#define EDGE_DARK 0.35
#define EXPOSURE 1.0
#define GRAIN 0.030
#define DITHER_LEVELS 64.0
#define TAU 6.283185307179586

uint hashU(uvec4 v){
  uint h=v.x*0x9E3779B1u;
  h^=v.y+0x85EBCA6Bu+(h<<6)+(h>>2);
  h^=v.z+0xC2B2AE35u+(h<<6)+(h>>2);
  h^=v.w+0x27D4EB2Fu+(h<<6)+(h>>2);
  h^=h>>15;h*=0x2C1B3C6Du;h^=h>>12;h*=0x297A2D39u;h^=h>>15;
  return h;
}
float hash41(vec4 p){return float(hashU(uvec4(ivec4(p)+0x8000)))*(1./4294967296.);}
float hash21(vec2 p){return hash41(vec4(p,0.,0.));}

float vnoise4(vec4 x){
  vec4 i=floor(x),f=fract(x);
  vec4 u=f*f*f*(f*(f*6.-15.)+10.);
  float a0=mix(hash41(i),hash41(i+vec4(1,0,0,0)),u.x);
  float a1=mix(hash41(i+vec4(0,1,0,0)),hash41(i+vec4(1,1,0,0)),u.x);
  float a2=mix(hash41(i+vec4(0,0,1,0)),hash41(i+vec4(1,0,1,0)),u.x);
  float a3=mix(hash41(i+vec4(0,1,1,0)),hash41(i+vec4(1,1,1,0)),u.x);
  float b0=mix(hash41(i+vec4(0,0,0,1)),hash41(i+vec4(1,0,0,1)),u.x);
  float b1=mix(hash41(i+vec4(0,1,0,1)),hash41(i+vec4(1,1,0,1)),u.x);
  float b2=mix(hash41(i+vec4(0,0,1,1)),hash41(i+vec4(1,0,1,1)),u.x);
  float b3=mix(hash41(i+vec4(0,1,1,1)),hash41(i+vec4(1,1,1,1)),u.x);
  return mix(mix(mix(a0,a1,u.y),mix(a2,a3,u.y),u.z),mix(mix(b0,b1,u.y),mix(b2,b3,u.y),u.z),u.w)*2.-1.;
}
const mat2 FBM_ROT=mat2(.8,.6,-.6,.8);
float fbmL(vec2 p,vec2 loop,int octaves){
  vec4 q=vec4(p,loop);float amp=.5,sum=0.,norm=0.;
  for(int i=0;i<4;i++){
    if(i>=octaves)break;
    sum+=amp*vnoise4(q);norm+=amp;
    q=vec4(FBM_ROT*q.xy,q.zw)*2.+19.19;amp*=.5;
  }
  return sum/max(norm,1e-5);
}
vec3 ramp5(float t,vec3 c0,vec3 c1,vec3 c2,vec3 c3,vec3 c4,float s1,float s2,float s3,float s4){
  t=clamp(t,0.,1.);
  vec3 c=mix(c0,c1,smoothstep(0.,s1,t));
  c=mix(c,c2,smoothstep(s1,s2,t));
  c=mix(c,c3,smoothstep(s2,s3,t));
  return mix(c,c4,smoothstep(s3,s4,t));
}
float bayer2(vec2 a){a=mod(floor(a),2.);return fract(a.x/2.+a.y*a.y*.75);}
#define bayer4(a) (bayer2(.5*(a))*.25+bayer2(a))
#define bayer8(a) (bayer4(.5*(a))*.25+bayer2(a))
vec3 tonemap(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}

float height(vec2 p,vec2 loop){
  vec2 q=vec2(fbmL(p,loop,2),fbmL(p+vec2(4.1,2.3),loop,2));
  return fbmL(p+WARP*q,loop,3);
}
void main(){
  vec2 fc=gl_FragCoord.xy;
  vec2 p=(fc-.5*u_resolution)/u_resolution.y*SCALE+vec2(164.61,85.87);
  float a=TAU*fract(u_progress);
  vec2 loop=vec2(cos(a),sin(a))*LOOP_RADIUS;
  float e=1.5/u_resolution.y*SCALE;
  float h=height(p,loop),hx=height(p+vec2(e,0.),loop),hy=height(p+vec2(0.,e),loop);
  vec3 n=normalize(vec3((h-hx)*RELIEF,(h-hy)*RELIEF,e*2.));
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float env=.5+.5*r.y;
  env+=sin(r.x*BAND_FREQ+h*4.)*.08;
  float horizon=exp(-pow((r.y-HORIZON)*HORIZON_SHARP,2.));
  vec3 col=ramp5(env,PAL_0,PAL_1,PAL_2,PAL_3,PAL_4,.25,.5,.72,.9);
  col+=PAL_4*horizon*HIGHLIGHT;
  col*=mix(1.,n.z,EDGE_DARK);
  col=tonemap(col*EXPOSURE);
  col=clamp(col+(hash21(floor(fc))-.5)*GRAIN,0.,1.);
  col=clamp(floor(col*DITHER_LEVELS+bayer8(fc)-.5+.5)/DITHER_LEVELS,0.,1.);
  fragColor=vec4(col,1.);
}`;

export function mountSignatureShader(canvas: HTMLCanvasElement): () => void {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: false });
  if (!gl) return () => {};

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  let prog: WebGLProgram | null = null, vao: WebGLVertexArrayObject | null = null;
  let uR: WebGLUniformLocation | null = null, uT: WebGLUniformLocation | null = null;

  const init = (): boolean => {
    const vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    prog = gl.createProgram()!;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    uR = gl.getUniformLocation(prog, 'u_resolution'); uT = gl.getUniformLocation(prog, 'u_progress');
    return true;
  };
  if (!init()) return () => {};

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, visible = false, lost = false, last = 0, disposed = false;
  const t0 = performance.now();

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };
  const draw = (now: number) => {
    resize();
    gl.uniform2f(uR, canvas.width, canvas.height);
    gl.uniform1f(uT, reduce.matches ? 0.35 : (((now - t0) / 1000) % PERIOD) / PERIOD);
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
    if (!lost) { gl.deleteVertexArray(vao); gl.deleteProgram(prog); }
  };
  return dispose;
}
