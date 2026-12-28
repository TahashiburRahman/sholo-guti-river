// River shader: depth gradient, flowing swell, caustics and shimmer
(()=>{
const FRAG=`precision mediump float;uniform vec2 r;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
float caustic(vec2 p){vec2 q=p+vec2(fbm(p+t*.11),fbm(p-t*.09+4.))*1.6;float a=1.-abs(n(q*1.7+t*.15)*2.-1.),b=1.-abs(n(q*2.3-t*.13)*2.-1.);return pow(a*b,5.);}
void main(){vec2 p=gl_FragCoord.xy/min(r.x,r.y);vec2 f=p*3.+vec2(t*.03,t*.11);
float d=fbm(f+fbm(f*.7)*1.5);vec3 c=mix(vec3(.01,.11,.14),vec3(.02,.33,.29),smoothstep(.25,.75,d));
c=mix(c,vec3(.05,.46,.40),smoothstep(.62,.9,fbm(f*1.6-t*.05))*.6);
c+=vec3(.35,.85,.70)*caustic(p*4.5)*.28;
float w=sin((p.y*26.+fbm(p*5.)*9.)+t*1.3);c+=vec3(.10,.22,.22)*smoothstep(.93,1.,w)*.5;
c+=vec3(.8,1.,.95)*step(.985,n(p*60.+vec2(t*.6,t*.9)))*smoothstep(.55,.8,fbm(p*3.-t*.1))*.35;
vec2 u=gl_FragCoord.xy/r;c*=1.-.45*length((u-.5)*vec2(1.,.8));gl_FragColor=vec4(c,1.);}`;
const cv=document.getElementById("water"),gl=cv.getContext("webgl");
if(!gl)return; // the CSS gradient stays as a fallback
const pr=gl.createProgram();
for(const[type,src]of[[gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],[gl.FRAGMENT_SHADER,FRAG]]){
  const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))return console.error(gl.getShaderInfoLog(sh));
  gl.attachShader(pr,sh)}
gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const ur=gl.getUniformLocation(pr,"r"),ut=gl.getUniformLocation(pr,"t");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
function paint(ms){const w=Math.round(cv.clientWidth*.8),h=Math.round(cv.clientHeight*.8); // soft water needs fewer pixels
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
  gl.uniform2f(ur,w,h);gl.uniform1f(ut,ms/1000);gl.drawArrays(gl.TRIANGLES,0,3);
  if(!still)requestAnimationFrame(paint)}
requestAnimationFrame(paint);if(still)addEventListener("resize",()=>requestAnimationFrame(paint));
})();
