/* 音 効果音 波の音 BGM */
/* ---------- 音 ---------- */
const SND={ac:null,on:true,bgmT:0,step:0,duck:1,noise:null,surf:null,bg:null};
try{SND.on=localStorage.getItem('trotcha-snd')!=='off'}catch(e){}
function au(){if(SND.ac)return SND.ac;try{const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;const ac=new A();SND.ac=ac;
 SND.m=ac.createGain();SND.m.gain.value=SND.on?1:0;SND.m.connect(ac.destination);
 SND.sfx=ac.createGain();SND.sfx.gain.value=.9;SND.sfx.connect(SND.m);
 SND.bg=ac.createGain();SND.bg.gain.value=.07;SND.bg.connect(SND.m);
 const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;SND.noise=nb;
 /* 波の音 */
 const src=ac.createBufferSource();src.buffer=nb;src.loop=true;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;
 const sg=ac.createGain();sg.gain.value=.1;const lfo=ac.createOscillator();lfo.frequency.value=.11;const lg=ac.createGain();lg.gain.value=.09;
 lfo.connect(lg);lg.connect(sg.gain);src.connect(lp);lp.connect(sg);sg.connect(SND.m);src.start();lfo.start();SND.surf=sg;
 setInterval(bgmTick,90);return ac}catch(e){return null}}
function tone(f,t,dur,type='square',vol=.3,f2){const ac=SND.ac;if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);
 if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(SND.sfx);o.start(t);o.stop(t+dur+.02)}
function nz(t,dur,f1,f2,vol=.4,q=2){const ac=SND.ac;if(!ac)return;const s=ac.createBufferSource();s.buffer=SND.noise;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.Q.value=q;
 bp.frequency.setValueAtTime(f1,t);bp.frequency.exponentialRampToValueAtTime(f2,t+dur);const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);
 s.connect(bp);bp.connect(g);g.connect(SND.sfx);s.start(t,Math.random());s.stop(t+dur+.02)}
const now0=()=>SND.ac?SND.ac.currentTime:0;
const sfx={
 pon(){const t=now0();tone(880,t,.12,'sine',.35,1400)},
 step(){const t=now0();SND.step^=1;tone(SND.step?620:520,t,.05,'square',.08)},
 cast(){const t=now0();nz(t,.45,300,2600,.5,1.2);tone(700,t,.4,'sine',.08,1500)},
 plop(){const t=now0();tone(320,t,.18,'sine',.3,110)},
 bite(strong){const t=now0();const n=strong?22:12;for(let i=0;i<n;i++)nz(t+i*.035,.03,1800,1200,strong?.5:.35,6);if(strong)tone(110,t,.5,'sawtooth',.08,70)},
 miss(){const t=now0();[523,440,349].forEach((f,i)=>tone(f,t+i*.12,.16,'triangle',.18))},
 hook(){const t=now0();nz(t,.09,4000,1500,.5,1);tone(900,t,.12,'square',.12,300)},
 fight(F,r){const t=now0()+.3,n=Math.round(F*(r>=3?26:16));for(let i=0;i<n;i++)nz(t+Math.random()*F,.03,1900,1200,.3,6);if(r>=3)tone(90,t,F,'sawtooth',.06,70)},
 splash(){const t=now0();nz(t,.4,1200,200,.55,.8)},
 lift(){const t=now0();tone(420,t,.35,'sine',.18,980);nz(t,.3,600,2400,.25,1)},
 charge(r,dur){if(r<2)return;const t=now0();tone(160,t,dur,'sawtooth',.05,r>=4?1400:r>=3?900:600);for(let i=0;i<dur*10;i++)tone(600+i*60,t+i*.1,.05,'square',.04)},
 creak(){const t=now0();tone(70,t,1.3,'sawtooth',.07,60);for(let i=0;i<8;i++)nz(t+i*.16,.05,900,700,.15,8)},
 snap(){const t=now0();tone(1400,t,.08,'square',.2,200);nz(t,.15,3000,600,.4,2)},
 toss(){const t=now0();tone(500,t,.25,'sine',.12,1100)},
 count(i){const t=now0(),S=[523,587,659,784,880,1047,1175,1319,1568,1760];tone(S[i%10],t,.18,'square',.16);tone(S[i%10]*2,t+.06,.12,'sine',.08)},
 zap(){const t=now0();nz(t,.25,5000,800,.4,1);tone(1800,t,.3,'square',.06,300)},
 reveal(r){const t=now0(),S=[[392],[523,659],[523,659,784],[523,659,784,1047],[523,659,784,1047,1319,1568]][r];
  S.forEach((f,i)=>tone(f,t+i*.09,.28,'square',.12));if(r>=3)for(let i=0;i<10;i++)tone(2000+Math.random()*2500,t+.4+i*.06,.12,'sine',.05);if(r===0)tone(196,t,.4,'triangle',.15,150)}};
/* BGM ぼうけんの テーマ 8しょうせつ ループ  こうかおんより ちいさく */
const MEL=[[72,0,76,79,84,0,79,76],[74,0,79,0,83,81,79,0],[76,0,72,76,81,0,79,77],[77,0,81,0,79,77,76,74],
 [76,79,84,0,83,81,79,0],[74,0,77,79,81,0,79,0],[77,81,84,81,79,77,76,74],[79,0,0,0,74,76,79,0]];
const CH=[[48,0],[43,0],[45,1],[41,0],[48,0],[43,0],[41,0],[43,0]];
const mf=n=>440*2**((n-69)/12);let stepN=0,nextT=0;
function vo(type,f,t,dur,vol,dest){const ac=SND.ac,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dest);o.start(t);o.stop(t+dur+.05)}
function bgmTick(){const ac=SND.ac;if(!ac||!SND.on||!SND.surf)return;const k=bandNow(),night=k==='yoru';
 const base={asa:.15,hiru:.16,yu:.15,yoru:.11}[k],tense=mode==='fish'&&(st==='bite'||st==='hook');
 SND.surf.gain.setTargetAtTime((tense?.55:1)*base*.7,ac.currentTime,.6);
 const lv=(tense?.15:mode==='fish'&&st==='wait'?.45:mode==='fish'?.8:1)*(night?.75:1)*.07;SND.bg.gain.setTargetAtTime(lv,ac.currentTime,.4);
 const bpm=night?84:108,sp=60/bpm/2;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;
 while(nextT<ac.currentTime+.3){const t=nextT,bar=Math.floor(stepN/8)%8,p=stepN%8,[root,minor]=CH[bar],tones=minor?[0,3,7,12]:[0,4,7,12];
  const m=MEL[bar][p];if(m)vo(night?'sine':'square',mf(m),t,sp*1.6,night?.5:.32,SND.bg);
  vo('triangle',mf(root+24+tones[p%4]),t,sp*.9,.25,SND.bg);
  if(p===0||p===4)vo('triangle',mf(root),t,sp*3.5,.6,SND.bg);if(p===6)vo('triangle',mf(root+7),t,sp*1.5,.45,SND.bg);
  if(!night){if(p===0||p===4){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(SND.bg);o.start(t);o.stop(t+.2)}
   if(p%2===1){const s2=ac.createBufferSource(),hp=ac.createBiquadFilter(),g=ac.createGain();s2.buffer=SND.noise;hp.type='highpass';hp.frequency.value=7000;g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);s2.connect(hp);hp.connect(g);g.connect(SND.bg);s2.start(t,Math.random());s2.stop(t+.06)}}
  nextT+=sp;stepN++}}
function setSnd(v){SND.on=v;try{localStorage.setItem('trotcha-snd',v?'on':'off')}catch(e){}if(SND.m)SND.m.gain.setTargetAtTime(v?1:0,SND.ac.currentTime,.05);$('snd').setAttribute('aria-pressed',v)}
document.addEventListener('pointerdown',()=>{const ac=au();if(ac&&ac.state==='suspended')ac.resume()},{capture:true});
$('snd').onclick=()=>{au();setSnd(!SND.on)};setSnd(SND.on);
