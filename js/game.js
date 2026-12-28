// Board drawing, animation, turns and UI
const $=id=>document.getElementById(id);
const NS="http://www.w3.org/2000/svg",svg=$("board");
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const XY=i=>[P[i][0]*60,P[i][1]*60];
function make(tag,attrs,parent=svg){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent.append(e);return e}
const img=(href,size,parent)=>make("image",{href,x:-size/2,y:-size/2,width:size,height:size},parent);

/* ---------- static board: water currents and lily pads ---------- */
const paths=make("g",{class:"art"});
E.forEach((set,i)=>set.forEach(j=>{if(j<=i)return;const[x1,y1]=XY(i),[x2,y2]=XY(j),a={x1,y1,x2,y2,"stroke-linecap":"round"};
  make("line",{...a,stroke:"#021b1c","stroke-width":9,opacity:.5},paths);
  make("line",{...a,stroke:"#7cf5d8","stroke-width":4,opacity:.45},paths);
  make("line",{...a,stroke:"#eafffa","stroke-width":2,opacity:.85,class:"flow"},paths)}));
const nodes=P.map((p,i)=>{const[x,y]=XY(i),g=make("g",{transform:`translate(${x} ${y})`});
  make("ellipse",{cx:4,cy:7,rx:22,ry:20,fill:"#001214",opacity:.45,class:"art"},g);
  img(ART.pad,47,g).setAttribute("transform",`rotate(${(i*67)%360})`);
  return{g,mark:make("g",{class:"art"},g),piece:make("g",{class:"art"},g)}});
const fxLayer=make("g",{class:"art"});
P.forEach((p,i)=>{const[cx,cy]=XY(i),h=make("circle",{cx,cy,r:26,class:"hit",tabindex:0,role:"button"});
  h.onclick=()=>tap(i);h.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();tap(i)}};nodes[i].hit=h});

/* ---------- state ---------- */
let b,turn,over,sel,chain,quiet,last,history,start,paused=false,busy=false,game=0;
const type=p=>$("s"+p).value;
const human=()=>type(turn)==="human";
const count=p=>b.filter(v=>v===p).length;
const name=p=>["","Lotus","Golden lily"][p]+" ("+$("s"+p).selectedOptions[0].text+")";
const say=t=>$("status").textContent=t;
const snapshot=()=>({b:b.slice(),turn,quiet,last:last.slice()});

function targets(){if(sel===null||!human()||over)return[];
  if(chain)return J[sel].filter(([m,t])=>b[m]===3-turn&&!b[t]).map(x=>x[1]);
  return moves(b,turn).filter(m=>m.path.length===2&&m.path[0]===sel).map(m=>m.path[1])}

function ring(parent,r,color,cls,delay){const c=make("circle",{r,fill:"none",stroke:color,"stroke-width":2.6,class:cls},parent);if(delay)c.style.animationDelay=delay+"s"}
function draw(){const goals=targets();
  nodes.forEach((n,i)=>{const v=b[i],goal=goals.includes(i);
    n.mark.textContent="";n.piece.textContent="";
    if(last.includes(i))make("circle",{r:25,fill:"none",stroke:"#ffffff","stroke-width":1.4,opacity:.55,"stroke-dasharray":"3 4"},n.mark);
    if(goal){make("circle",{r:21,fill:"#5ff5ff",opacity:.28},n.mark);ring(n.mark,21,"#ffe27a","");ring(n.mark,24,"#8ff8ff","ripple");ring(n.mark,24,"#ffe27a","ripple",.7)}
    if(i===sel){make("circle",{r:25,fill:"#ffe27a",opacity:.3},n.mark);ring(n.mark,26,"#ffe27a","ripple");ring(n.mark,26,"#fff","ripple",.7)}
    if(v){const lift=i===sel;
      make("ellipse",{cx:2,cy:lift?9:4,rx:15,ry:12,fill:"#001a10",opacity:.45},n.piece);
      img(ART.piece[v],lift?48:39,n.piece).setAttribute("transform",lift?"translate(0 -7)":"")}
    n.hit.setAttribute("aria-label",`Point ${i+1}, ${v?name(v):goal?"can move here":"empty"}`)});
  for(const p of[1,2]){$("n"+p).textContent=count(p)+"/16";$("card"+p).classList.toggle("on",!over&&turn===p)}
  $("undo").disabled=!history.length&&!chain}

/* ---------- animation ---------- */
function tween(ms,step){return new Promise(res=>{if(calm){step(1);return res()}const t0=performance.now();
  const f=now=>{const k=Math.min(1,(now-t0)/ms);step(k);k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)})}
function splash(i){SOUND.splash();if(calm)return;const[x,y]=XY(i),g=make("g",{},fxLayer);
  const drops=Array.from({length:14},(_,k)=>({el:make("circle",{r:1.5+Math.random()*2.5,fill:"#d7fffa"},g),a:k*.45,d:18+Math.random()*24}));
  const rings=[0,1].map(()=>make("circle",{cx:x,cy:y,fill:"none",stroke:"#e8fffb","stroke-width":2},g));
  tween(560,k=>{drops.forEach(o=>{o.el.setAttribute("cx",x+Math.cos(o.a)*o.d*k);o.el.setAttribute("cy",y+Math.sin(o.a)*o.d*k-26*Math.sin(Math.PI*k))});
    rings.forEach((r,n)=>r.setAttribute("r",10+(30+n*14)*k));g.setAttribute("opacity",1-k)}).then(()=>g.remove())}
// one hop: a high arc for a capture, a low glide for a step
async function hop(from,to,v,captured){const[x1,y1]=XY(from),[x2,y2]=XY(to),g=make("g",{},fxLayer);
  const shadow=make("ellipse",{rx:14,ry:11,fill:"#001a10",opacity:.4},g),flyer=img(ART.piece[v],39,g),height=captured===undefined?8:52;
  nodes[from].piece.textContent="";nodes[to].piece.style.visibility="hidden";
  await tween(captured===undefined?300:430,k=>{const x=x1+(x2-x1)*k,y=y1+(y2-y1)*k,up=Math.sin(Math.PI*k);
    shadow.setAttribute("cx",x);shadow.setAttribute("cy",y+5);
    flyer.setAttribute("transform",`translate(${x} ${y-height*up}) scale(${1+.35*up})`)});
  g.remove();nodes[to].piece.style.visibility="";
  captured===undefined?SOUND.plop():splash(to)}

/* ---------- turns ---------- */
function finish(title,text,winner){over=true;sel=null;chain=false;$("end").hidden=true;say(title);draw();
  $("winTitle").textContent=title;$("winText").textContent=text;$("winArt").hidden=!winner;if(winner)$("winArt").src=ART.piece[winner];
  if(winner)SOUND.win();$("win").showModal()}
function done(captured){history.push(start);quiet=captured?0:quiet+1;sel=null;chain=false;$("end").hidden=true;turn=3-turn;
  const tally=()=>`Lotus ${count(1)} · Golden lily ${count(2)}`;
  if(!moves(b,turn).length)return finish(name(3-turn)+" wins!",tally(),3-turn);
  if(quiet>=100){const a=count(1),c=count(2),w=a===c?0:a>c?1:2;return finish(w?name(w)+" wins on pieces!":"Draw",tally(),w)}
  next()}
// apply a single step or jump on screen and on the board
async function step(from,to,p){const jump=J[from].find(([m,t])=>t===to&&b[m]===3-p),g=game;
  b[to]=p;b[from]=0;if(jump)b[jump[0]]=0;last=[from,to];sel=null;draw();
  await hop(from,to,p,jump&&jump[0]);
  return g===game?{captured:!!jump}:null}
async function tap(i){if(over||busy||!human())return;
  if(!targets().includes(i)){if(!chain&&b[i]===turn){sel=i;draw()}return}
  busy=true;const res=await step(sel,i,turn);if(!res)return;busy=false;
  if(!res.captured)return done(false);
  sel=i;chain=true;
  if(!targets().length)return done(true);
  $("end").hidden=false;say("Jump again, or press End turn.");draw()}
async function playAI(p,g){
  if(paused){busy=false;return say("Paused.")}
  try{const list=moves(b,p);let m;
    if(type(p)==="mine")m=list[await custom($("c"+p).value,b.slice(),p,list)];else m=ai(b,p,type(p)==="easy"?1:4);
    if(g!==game)return;
    if(!m)throw Error("returned an invalid move number");
    let captured=false;
    for(let k=1;k<m.path.length;k++){const res=await step(m.path[k-1],m.path[k],p);if(!res)return;captured=captured||res.captured}
    last=[m.path[0],m.path[m.path.length-1]];busy=false;done(captured)
  }catch(x){if(g!==game)return;busy=false;finish("AI code error",name(p)+": "+x.message+". Fix the code, then restart.",0)}}
function next(){start=snapshot();draw();const p=turn,g=game;
  if(human())return say(name(p)+": your turn");
  if(paused)return say("Paused.");
  busy=true;say(name(p)+" is thinking…");setTimeout(()=>{if(g===game)playAI(p,g)},500)}

function stop(){game++;busy=false;chain=false;sel=null;over=false;$("end").hidden=true;fxLayer.textContent="";nodes.forEach(n=>n.piece.style.visibility="")}
function restore(s){b=s.b.slice();turn=s.turn;quiet=s.quiet;last=s.last.slice()}
function reset(){stop();b=P.map(p=>p[1]<2?1:p[1]>2?2:0);turn=1;quiet=0;last=[];history=[];next()}
function undo(){
  if(chain){stop();restore(start);return next()}   // cancel a half finished jump
  if(!history.length)return;
  const anyHuman=type(1)==="human"||type(2)==="human";
  stop();let s;do s=history.pop();while(anyHuman&&type(s.turn)!=="human"&&history.length);
  restore(s);if(!anyHuman)setPaused(true);next()}
function setPaused(v){paused=v;$("pause").textContent=v?"Resume":"Pause"}

/* ---------- controls ---------- */
const SAMPLE=`// board: 37 points (0 empty, 1 or 2). me: your number.
// moves: [{path:[from,...,to], cap:[captured]}]
// points: [[x,y], ...] for each point.
// Return the index of the move you choose.
function move(board, me, moves, points) {
  let best = 0;
  moves.forEach((m, i) => { if (m.cap.length > moves[best].cap.length) best = i; });
  return best;
}`;
const PROMPT=`Write a JavaScript function for Sholo Guti (16 beads): function move(board, me, moves, points). board is an array of 37 points (0 empty, 1 or 2 beads). points[i] is [x,y]: x 0-4, y -2 to 6, player 1 starts at low y. me is your number. moves is the list of legal moves, each {path:[from,...,to], cap:[captured points]}. Return the index of the best move within 1 second. Plain code only, helper functions allowed. Avoid leaving beads where they can be captured.`;
for(const p of[1,2]){
  for(const[v,n]of[["human","Human"],["easy","Easy AI"],["hard","Smart AI"],["mine","My AI"]])$("s"+p).add(new Option(n,v));
  let saved=null;try{saved=localStorage.getItem("g"+p)}catch(e){}
  $("c"+p).value=saved||SAMPLE;
  $("c"+p).oninput=()=>{try{localStorage.setItem("g"+p,$("c"+p).value)}catch(e){}};
  $("s"+p).onchange=()=>reset();
  $("av"+p).src=ART.piece[p]}
$("s2").value="hard";
$("new").onclick=reset;
$("undo").onclick=undo;
$("end").onclick=()=>{if(chain&&!busy)done(true)};
$("sound").onclick=()=>$("sound").textContent=SOUND.toggle()?"🔊 Sound":"🔇 Muted";
$("help").onclick=()=>$("rules").showModal();
$("rulesClose").onclick=()=>$("rules").close();
$("again").onclick=()=>{$("win").close();reset()};
$("winClose").onclick=()=>$("win").close();
$("pause").onclick=()=>{setPaused(!paused);if(over||human())return;if(paused)say("Paused.");else if(!busy)next()};
$("copy").onclick=async()=>{try{await navigator.clipboard.writeText(PROMPT);$("copy").textContent="Copied"}catch(e){const t=$("prompt");t.hidden=false;t.value=PROMPT;t.select()}};
reset();
