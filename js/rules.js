// Board points, lines and move/capture rules (unchanged from the original game)
const P=[];
for(const[y,xs]of[[-2,[0,2,4]],[-1,[1,2,3]],[0,[0,1,2,3,4]],[1,[0,1,2,3,4]],[2,[0,1,2,3,4]],[3,[0,1,2,3,4]],[4,[0,1,2,3,4]],[5,[1,2,3]],[6,[0,2,4]]])for(const x of xs)P.push([x,y]);
const id=(x,y)=>P.findIndex(p=>p[0]===x&&p[1]===y);
const E=P.map(()=>new Set()),edge=(a,b)=>{E[a].add(b);E[b].add(a)};
for(let y=0;y<5;y++)for(let x=0;x<5;x++){const a=id(x,y);if(x<4)edge(a,id(x+1,y));if(y<4)edge(a,id(x,y+1));if((x+y)%2===0&&y<4){if(x<4)edge(a,id(x+1,y+1));if(x>0)edge(a,id(x-1,y+1))}}
for(const[far,near,apex]of[[-2,-1,0],[6,5,4]])for(const[fx,nx]of[[0,1],[2,2],[4,3]]){edge(id(2,apex),id(nx,near));edge(id(nx,near),id(fx,far))}
for(const y of[-2,-1,5,6]){const r=P.filter(p=>p[1]===y).map(p=>id(...p));edge(r[0],r[1]);edge(r[1],r[2])}
const J=P.map((a,i)=>{const out=[];for(const m of E[i])for(const t of E[m]){const dx=P[m][0]-a[0],dy=P[m][1]-a[1],ex=P[t][0]-P[m][0],ey=P[t][1]-P[m][1];if(dx*ey===dy*ex&&dx*ex+dy*ey>0)out.push([m,t])}return out});

function jumps(b,from,me,path,cap,out){
 for(const[m,t]of J[from])if(b[m]===3-me&&!b[t]){
  b[from]=0;b[m]=0;b[t]=me;
  const mv={path:[...path,t],cap:[...cap,m]};out.push(mv);jumps(b,t,me,mv.path,mv.cap,out);
  b[t]=0;b[m]=3-me;b[from]=me}}
function moves(b,me){const out=[];for(let i=0;i<P.length;i++)if(b[i]===me){jumps(b,i,me,[i],[],out);for(const t of E[i])if(!b[t])out.push({path:[i,t],cap:[]})}return out}
function apply(b,mv,me){const n=b.slice();n[mv.path[0]]=0;for(const c of mv.cap)n[c]=0;n[mv.path[mv.path.length-1]]=me;return n}
