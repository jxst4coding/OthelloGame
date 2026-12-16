const AU=(()=>{let c,mg,sg,started=false,ci=0;const on={m:true,s:true},vol={m:.4,s:.6};
function ctx(){if(!c){c=new(window.AudioContext||window.webkitAudioContext)();mg=c.createGain();sg=c.createGain();mg.connect(c.destination);sg.connect(c.destination);apply()}
 if(c.state==='suspended')c.resume();return c}
function apply(){if(!c)return;mg.gain.setTargetAtTime(on.m?vol.m*.5:0,c.currentTime,.1);sg.gain.setTargetAtTime(on.s?vol.s:0,c.currentTime,.05)}
function tone(f,d,type='sine',v=.3,to=f,dl=0){if(!c)return;const t=c.currentTime+dl,o=c.createOscillator(),g=c.createGain();
 o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d);
 o.connect(g);g.connect(sg);o.start(t);o.stop(t+d+.05)}
const chords=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,329.6]];
function pad(){const t=c.currentTime,d=10;chords[ci++%4].forEach((f,k)=>{const o=c.createOscillator(),g=c.createGain();
 o.frequency.value=f*(k?1:.5);o.detune.value=k*5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+4);g.gain.linearRampToValueAtTime(0,t+d+1);
 o.connect(g);g.connect(mg);o.start(t);o.stop(t+d+1.1)})}
const S={place:()=>tone(300,.12,'triangle',.4,150),ai:()=>tone(240,.14,'triangle',.4,120),flip:()=>{tone(700,.08,'square',.1,1100);tone(900,.08,'square',.1,500,.05)},
 fire:()=>{tone(150,.6,'sawtooth',.18,900);tone(1200,.5,'square',.06,200,.1)},hit:()=>{tone(120,.35,'sine',.7,35);tone(300,.15,'square',.2,60)},
 wave:()=>tone(400,.7,'sine',.3,60,.05),win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.4,'triangle',.4,f,i*.15)),
 lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,.45,'sawtooth',.15,f*.97,i*.2)),draw:()=>[440,440,392].forEach((f,i)=>tone(f,.35,'triangle',.3,f,i*.2))};
return{start(){ctx();if(!started){started=true;pad();setInterval(pad,8000)}},
 play(n){if(c&&on.s)S[n]&&S[n]()},setOn(k,v){on[k]=v;apply()},setVol(k,v){vol[k]=+v;apply()}}})();
