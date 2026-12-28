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
const fish=tex(x=>{
  x.fillStyle="#17494a";x.beginPath();x.moveTo(-34,0);x.lineTo(-76,-32);x.quadraticCurveTo(-69,0,-76,32);x.closePath();x.fill();
  x.fillStyle="#5aa29a";x.beginPath();x.moveTo(-5,-17);x.quadraticCurveTo(14,-48,32,-27);x.quadraticCurveTo(16,-12,-5,-17);x.fill();
  const body=x.createLinearGradient(0,-29,0,29);body.addColorStop(0,"#c5ead3");body.addColorStop(.38,"#65b9a7");body.addColorStop(1,"#286c70");
  x.fillStyle=body;x.beginPath();x.ellipse(-5,0,48,27,0,0,Math.PI*2);x.fill();
  x.fillStyle="#70b8a4";x.beginPath();x.moveTo(-18,10);x.quadraticCurveTo(3,19,17,31);x.quadraticCurveTo(2,35,-14,24);x.closePath();x.fill();
  x.strokeStyle="rgba(226,255,220,.48)";x.lineWidth=2;
  for(let row=0;row<3;row++)for(let col=0;col<5;col++){
    const sx=-30+col*13+(row%2)*6,sy=-12+row*12;
    x.beginPath();x.arc(sx,sy,5,.25,2.7);x.stroke()
  }
  x.strokeStyle="#245d60";x.lineWidth=2.5;
  for(let i=0;i<3;i++){x.beginPath();x.arc(13,-1,12+i*4,-.9,.9);x.stroke()}
  x.fillStyle="#f5f2cb";x.beginPath();x.arc(27,-9,5,0,Math.PI*2);x.fill();
  x.fillStyle="#102d31";x.beginPath();x.arc(29,-9,2.5,0,Math.PI*2);x.fill();
  x.fillStyle="#eaf9d4";x.beginPath();x.arc(-42,-9,2,0,Math.PI*2);x.fill()
});
const frog=tex(x=>{
  x.fillStyle="#27613b";
  for(const [sx,sy,rot]of[[-25,12,-.7],[24,12,.7],[-12,23,-.2],[15,23,.2]]){
    x.save();x.translate(sx,sy);x.rotate(rot);x.beginPath();x.ellipse(0,0,17,8,0,0,Math.PI*2);x.fill();
    for(let toe=0;toe<3;toe++){x.beginPath();x.arc(-11+toe*11,7,3.2,0,Math.PI*2);x.fill()}x.restore()
  }
  const body=x.createRadialGradient(-12,-16,3,0,4,43);body.addColorStop(0,"#9fce63");body.addColorStop(.58,"#5d9c43");body.addColorStop(1,"#285d39");
  x.fillStyle=body;x.beginPath();x.ellipse(0,9,35,25,0,0,Math.PI*2);x.fill();
  x.fillStyle="#7eaf4b";x.beginPath();x.ellipse(0,-12,33,23,0,0,Math.PI*2);x.fill();
  for(const [sx,sy]of[[-19,-23],[19,-23]]){
    x.fillStyle="#568c40";x.beginPath();x.arc(sx,sy,11,0,Math.PI*2);x.fill();
    const eye=x.createRadialGradient(sx-2,sy-3,1,sx,sy,8);eye.addColorStop(0,"#fff9d6");eye.addColorStop(1,"#c8dc86");
    x.fillStyle=eye;x.beginPath();x.arc(sx,sy,7,0,Math.PI*2);x.fill();
    x.fillStyle="#172b20";x.beginPath();x.ellipse(sx+1,sy,2.6,4,0,0,Math.PI*2);x.fill()
  }
  x.strokeStyle="#365b33";x.lineWidth=2;x.beginPath();x.moveTo(-13,0);x.quadraticCurveTo(0,5,13,0);x.stroke();
  for(let i=0;i<18;i++){const a=rnd()*Math.PI*2,r=12+rnd()*17;x.fillStyle="rgba(27,65,39,.32)";x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r-10,1.2+rnd()*1.5,0,Math.PI*2);x.fill()}
});
const rock=tex(x=>{
  x.save();x.beginPath();x.moveTo(-77,27);x.lineTo(-68,-15);x.lineTo(-45,-42);x.lineTo(-12,-56);x.lineTo(17,-48);
  x.lineTo(48,-30);x.lineTo(70,1);x.lineTo(65,32);x.lineTo(37,49);x.lineTo(-35,48);x.closePath();
  const stone=x.createLinearGradient(-24,-54,28,48);stone.addColorStop(0,"#9caaa0");stone.addColorStop(.3,"#596d68");stone.addColorStop(.7,"#354b48");stone.addColorStop(1,"#172e31");
  x.fillStyle=stone;x.fill();x.clip();
  for(let i=0;i<150;i++){const sx=rnd()*150-75,sy=rnd()*100-50;x.fillStyle=rnd()<.55?"rgba(225,237,204,.16)":"rgba(0,17,20,.2)";x.beginPath();x.ellipse(sx,sy,1+rnd()*3,.8+rnd()*2,rnd(),0,Math.PI*2);x.fill()}
  x.strokeStyle="rgba(197,218,191,.32)";x.lineWidth=3;x.beginPath();x.moveTo(-37,-31);x.quadraticCurveTo(-20,-8,-25,10);x.moveTo(15,-37);x.quadraticCurveTo(3,-18,18,-6);x.stroke();
  x.restore();x.strokeStyle="rgba(8,31,31,.6)";x.lineWidth=3;x.stroke()
});
return{pad,piece:[null,lotus,lily],fish,frog,rock};
})();
