// Built-in AI
function score(b,me){let s=0;for(let i=0;i<P.length;i++)if(b[i]){const v=100+(E[i].size);s+=b[i]===me?v:-v}return s}
function nega(b,me,d,al,be){
 const list=moves(b,me);if(!list.length)return -100000-d;
 if(!d)return score(b,me);
 list.sort((x,y)=>y.cap.length-x.cap.length);
 for(const m of list){const v=-nega(apply(b,m,me),3-me,d-1,-be,-al);if(v>al)al=v;if(al>=be)break}
 return al}
function ai(b,me,depth){let best=-1e9,pick=[];for(const m of moves(b,me)){const v=-nega(apply(b,m,me),3-me,depth-1,-1e9,-best+1);if(v>best){best=v;pick=[m]}else if(v===best)pick.push(m)}return pick[Math.floor(Math.random()*pick.length)]}

