// Procedural textures: lily pad, pink lotus, golden water lily
const ART=(()=>{
function tex(draw){const c=document.createElement("canvas");c.width=c.height=192;const x=c.getContext("2d");x.translate(96,96);draw(x);return c.toDataURL()}
let k=11;const rnd=()=>(k=k*16807%2147483647)/2147483647;
const pad=tex(x=>{
  const g=x.createRadialGradient(-20,-24,6,0,0,90);g.addColorStop(0,"#8fd05a");g.addColorStop(.6,"#3f9140");g.addColorStop(1,"#1d5a2c");
  x.beginPath();x.moveTo(0,0);x.arc(0,0,88,-.95,-.95+Math.PI*2-.45);x.closePath();x.fillStyle=g;x.fill();
  x.lineWidth=4;x.strokeStyle="#b6e27a";x.stroke();x.save();x.clip();
  for(let i=0;i<13;i++){const a=-.7+i*.45;x.strokeStyle="rgba(215,255,170,.42)";x.lineWidth=2.4;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(Math.cos(a+.2)*45,Math.sin(a+.2)*45,Math.cos(a)*86,Math.sin(a)*86);x.stroke()}
  for(let i=0;i<420;i++){x.fillStyle=rnd()<.5?"rgba(255,255,200,.13)":"rgba(0,30,0,.17)";x.beginPath();x.arc(rnd()*180-90,rnd()*180-90,rnd()*2.4+.5,0,7);x.fill()}
  x.restore()});
function petals(x,count,len,wid,c1,c2,turn){for(let i=0;i<count;i++){x.save();x.rotate(i*Math.PI*2/count+turn);
  const g=x.createLinearGradient(0,0,0,-len);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;
  x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-wid,-len*.35,-wid*.6,-len*.8,0,-len);x.bezierCurveTo(wid*.6,-len*.8,wid,-len*.35,0,0);x.fill();
  x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=2;x.stroke();x.restore()}}
function heart(x,c1,c2){const g=x.createRadialGradient(-6,-6,2,0,0,22);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.beginPath();x.arc(0,0,19,0,7);x.fill();
  for(let i=0;i<14;i++){const a=i*.45;x.fillStyle=c2;x.beginPath();x.arc(Math.cos(a)*13,Math.sin(a)*13,2.8,0,7);x.fill()}}
const lotus=tex(x=>{x.shadowColor="rgba(255,90,160,.9)";x.shadowBlur=10;
  petals(x,8,92,38,"#b51e5f","#ff8fbd",0);x.shadowBlur=0;petals(x,8,70,30,"#d83a7c","#ffc1d8",.39);petals(x,6,46,22,"#f0639a","#ffe6ef",0);heart(x,"#fff3a8","#d98a12")});
const lily=tex(x=>{x.shadowColor="rgba(255,190,40,.9)";x.shadowBlur=10;
  petals(x,12,92,22,"#a85a00","#ffce3a",0);x.shadowBlur=0;petals(x,12,68,19,"#c97800","#ffe278",.26);petals(x,8,46,17,"#e59a10","#fff3bd",0);heart(x,"#8a4b12","#2b1402")});
return{pad,piece:[null,lotus,lily]};
})();
