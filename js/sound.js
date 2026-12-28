// Small synthesized sounds, so no audio files are needed
const SOUND=(()=>{
let ac=null,on=true,musicOn=false,musicBus=null,musicTimer=0,chord=0;
const chords=[[130.81,164.81,196,261.63],[110,130.81,164.81,220],[87.31,110,130.81,174.61],[98,123.47,146.83,196]];
function audio(){try{ac=ac||new AudioContext();if(ac.state==="suspended")ac.resume()}catch(e){return null}return ac}
function ready(){return on?audio():null}
function tone(f1,f2,dur,vol,delay=0){const a=ready();if(!a)return;const t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();
  o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
  o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)}
function splash(){const a=ready();if(!a)return;const len=a.sampleRate*.35,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
  const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;f.type="bandpass";f.frequency.value=1100;g.gain.value=.5;s.connect(f).connect(g).connect(a.destination);s.start()}
function playChord(){
  if(!musicOn||!ac||!musicBus)return;
  const t=ac.currentTime;
  for(const [i,f]of chords[chord++%chords.length].entries()){
    const o=ac.createOscillator(),g=ac.createGain(),vol=i===3 ? 0.035 : 0.055;
    o.type="sine";o.frequency.value=f;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+2.8);
    g.gain.setValueAtTime(vol,t+6.6);g.gain.exponentialRampToValueAtTime(.0001,t+9);
    o.connect(g).connect(musicBus);o.start(t);o.stop(t+9.1);
    o.onended=()=>{o.disconnect();g.disconnect()}
  }
  musicTimer=setTimeout(playChord,8000)
}
function toggleMusic(){
  musicOn=!musicOn;const a=audio();if(!a)return musicOn;
  if(!musicBus){musicBus=a.createGain();musicBus.gain.value=.0001;musicBus.connect(a.destination)}
  musicBus.gain.cancelScheduledValues(a.currentTime);
  musicBus.gain.setTargetAtTime(musicOn ? 0.14 : 0.0001,a.currentTime,.7);
  if(musicOn)playChord();else{clearTimeout(musicTimer);musicTimer=0}
  return musicOn
}
addEventListener("pointerdown",ready,{once:true});
return{plop:()=>tone(520,190,.16,.18),splash,win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.35,.14,i*.14)),toggle:()=>(on=!on),toggleMusic};
})();
