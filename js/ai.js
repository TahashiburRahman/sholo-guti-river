// Built-in AI and the runner for your own AI code
function score(b,me){let s=0;for(let i=0;i<P.length;i++)if(b[i]){const v=100+(E[i].size);s+=b[i]===me?v:-v}return s}
function nega(b,me,d,al,be){
 const list=moves(b,me);if(!list.length)return -100000-d;
 if(!d)return score(b,me);
 list.sort((x,y)=>y.cap.length-x.cap.length);
 for(const m of list){const v=-nega(apply(b,m,me),3-me,d-1,-be,-al);if(v>al)al=v;if(al>=be)break}
 return al}
function ai(b,me,depth){let best=-1e9,pick=[];for(const m of moves(b,me)){const v=-nega(apply(b,m,me),3-me,depth-1,-1e9,-best+1);if(v>best){best=v;pick=[m]}else if(v===best)pick.push(m)}return pick[Math.floor(Math.random()*pick.length)]}

function custom(code,b,me,list){return new Promise((res,rej)=>{
 const src=code+"\nonmessage=e=>{try{const d=e.data;postMessage({c:move(d.b,d.me,d.l,d.p)})}catch(x){postMessage({err:x.message})}}";
 const url=URL.createObjectURL(new Blob([src],{type:"text/javascript"}));const w=new Worker(url);
 const end=()=>{clearTimeout(t);w.terminate();URL.revokeObjectURL(url)};
 const t=setTimeout(()=>{end();rej(Error("took more than 2 seconds"))},2000);
 w.onmessage=e=>{end();e.data.err?rej(Error(e.data.err)):res(e.data.c)};
 w.onerror=e=>{e.preventDefault();end();rej(Error(e.message||"code could not run"))};
 w.postMessage({b,me,l:list,p:P})})}

