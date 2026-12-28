// Small synthesized sounds, so no audio files are needed
const SOUND=(()=>{
let ac=null,on=true;
function ready(){if(!on)return null;try{ac=ac||new AudioContext();if(ac.state==="suspended")ac.resume()}catch(e){return null}return ac}
function tone(f1,f2,dur,vol,delay=0){const a=ready();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();
  o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)}
function splash(){const a=ready();if(!a)return;const len=a.sampleRate*.35,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;f.type="bandpass";f.frequency.value=1100;g.gain.value=.5;s.connect(f).connect(g).connect(a.destination);s.start()}
addEventListener("pointerdown",ready,{once:true});
return{plop:()=>tone(520,190,.16,.18),splash,win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.35,.14,i*.14)),toggle:()=>(on=!on)};
})();
