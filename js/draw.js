/* 描画 マップ 釣り場 取り込み カードの絵 バケツ */
const $=id=>document.getElementById(id);
const cv=$('c'),x=cv.getContext('2d');
const W=180,H=320,HZ=172;
const SKY={asa:['#2b3a78','#f6a66b'],hiru:['#3d95e0','#bfe6ff'],yu:['#3b2a6b','#f07a4a'],yoru:['#060b22','#1c2a5a']};
const SEA={asa:['#3a4f86','#16234a'],hiru:['#1f6fb8','#0d3a6e'],yu:['#5a3d6e','#1d1a3d'],yoru:['#0f1a3a','#050a1a']};
const DARK={asa:.2,hiru:0,yu:.22,yoru:.5};
const stars=Array.from({length:46},()=>[Math.random()*W,Math.random()*(HZ-20),Math.random()*6]);
function px(c,X,Y,w,h){x.fillStyle=c;x.fillRect(X,Y,w,h)}
/* ---------- マップ ---------- */
function drawMap(T,b){
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,SEA[b][1]);g.addColorStop(1,SEA[b][0]);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#ffffff1c';for(let r=0;r<22;r++)for(let i=0;i<4;i++){const xx=((i*53+r*29+T*(4+r%3*2))%(W+20))-10;x.fillRect(xx|0,r*14+4,6,1)}
 /* 砂浜と陸 */
 x.fillStyle='#e6d3a1';x.beginPath();x.moveTo(0,232);x.quadraticCurveTo(50,236,88,276);x.lineTo(88,320);x.lineTo(0,320);x.fill();
 x.fillStyle='#ffffff55';x.beginPath();x.moveTo(0,232);x.quadraticCurveTo(50,236,88,276);x.lineTo(88,279);x.quadraticCurveTo(50,240,0,236);x.fill();
 px('#4f6e3c',88,270,92,50);px('#5f8048',88,270,92,3);
 px('#5b5f68',122,282,58,34);for(let i=128;i<178;i+=10)px('#d8dde6',i,286,1,8);px('#3f434c',88,300,34,8);
 for(let i=0;i<6;i++)px('#3d5a2e',92+i*5,276+(i%2)*6,3,3);
 /* 堤防 */
 px('#6e7686',93,92,14,180);px('#9aa3b5',95,92,10,180);for(let y=98;y<270;y+=10)px('#7b8496',95,y,10,1);
 /* テトラ */
 for(let i=0;i<9;i++){const tx=109+(i%3)*5,ty=186+Math.floor(i/3)*16+(i%3)*4;px('#8c94a3',tx,ty,5,2);px('#8c94a3',tx+2,ty-2,2,6);px('#5f6676',tx+1,ty+2,3,1)}
 /* 赤灯台 上から */
 x.fillStyle='#e03a3e';x.beginPath();x.arc(100,86,7,0,7);x.fill();x.fillStyle='#a8242a';x.beginPath();x.arc(101.5,87.5,5,0,7);x.fill();
 const lit=b!=='hiru';x.fillStyle=lit?'#fff6b0':'#dfe8f0';x.beginPath();x.arc(100,86,2.6,0,7);x.fill();
 /* 時間の暗さ */
 if(DARK[b]){x.fillStyle=`rgba(4,8,28,${DARK[b]})`;x.fillRect(0,0,W,H)}
 if(lit){const a=T*1.4;x.save();x.globalAlpha=b==='yoru'?.22:.12;x.fillStyle='#fff6b0';x.beginPath();x.moveTo(100,86);
  x.lineTo(100+Math.cos(a)*260-Math.sin(a)*22,86+Math.sin(a)*260+Math.cos(a)*22);x.lineTo(100+Math.cos(a)*260+Math.sin(a)*22,86+Math.sin(a)*260-Math.cos(a)*22);x.fill();x.restore();
  x.fillStyle='#fffbe0';x.globalAlpha=.6+.4*Math.sin(T*6);x.beginPath();x.arc(100,86,2,0,7);x.fill();x.globalAlpha=1;
  x.fillStyle='#ffe9a033';x.beginPath();x.arc(170,290,10,0,7);x.fill();px('#ffe9a0',169,289,2,2)}
 /* ポイントの輪 */
 for(const k in PTS){const p=PTS[k].p,k2=((T*0.8)+p[1]/100)%1;x.strokeStyle=here===k?'#ffd21f':'#ffd21fbb';x.lineWidth=1;
  x.globalAlpha=1-k2;x.beginPath();x.arc(p[0],p[1],3+k2*7,0,7);x.stroke();x.globalAlpha=1;px('#ffd21f',p[0]-1,p[1]-1,2,2)}
 /* 歩く */
 if(route.length){const t=route[0],dx=t[0]-pos[0],dy=t[1]-pos[1],d=Math.hypot(dx,dy),sp=0.75;
  if((T*4.5|0)!==SND.lastStep){SND.lastStep=T*4.5|0;sfx.step()}
  if(d<=sp){pos=[t[0],t[1]];route.shift();if(!route.length){arrive();sfx.pon()}}else{pos=[pos[0]+dx/d*sp,pos[1]+dy/d*sp]}}
 const bob=route.length?((T*8|0)%2):0,X=Math.round(pos[0]),Y=Math.round(pos[1]);
 px('#00000055',X-3,Y+3,7,2);px('#2f7bff',X-2,Y+1+bob,5,2);px('#ffd21f',X-2,Y-2+bob,5,3);px('#f6c9a0',X-2,Y-6+bob,5,4);px('#e03a3e',X-3,Y-7+bob,7,2);px('#1b1b2a',X-1,Y-4+bob,1,1);px('#1b1b2a',X+1,Y-4+bob,1,1);
}
/* ---------- 釣り場 ---------- */
/* つりびとの しょうねん うみ(ひだり)を むいている */
function drawBoy(m,b){const X=m[0],Y=m[1],sk='#f6c9a0',bob=st==='wait'?Math.round(Math.sin(performance.now()/400)):0;
 px('#00000044',X-1,Y+14,9,2);
 px('#e9eef5',X,Y+13,3,1);px('#e9eef5',X+4,Y+13,3,1);px(sk,X+1,Y+9,1,4);px(sk,X+5,Y+9,1,4);
 px('#2f7bff',X,Y+6,7,3);px('#ffd21f',X,Y+bob,7,6);px('#e0a800',X+5,Y+bob,2,6);
 px(sk,X-1,Y+2+bob,2,2);
 px(sk,X,Y-6+bob,7,6);px(sk,X+1,Y-7+bob,5,1);
 px('#e03a3e',X,Y-9+bob,7,3);px('#e03a3e',X-3,Y-7+bob,4,1);px('#ff7a7e',X+1,Y-9+bob,3,1);
 px('#1b1b2a',X+1,Y-4+bob,1,2);px('#ff9a9a',X+2,Y-1+bob,1,1);px('#8a4b2a',X+6,Y-6+bob,1,3);
 if(b==='yoru'){x.fillStyle='rgba(8,12,34,.35)';x.fillRect(X-3,Y-9,11,24)}}
function drawLH(lit,T,b){
 px('#9aa1b0',-10,-2,20,5);px('#e03a3e',-6,-64,12,64);px('#a8242a',2,-64,4,64);px('#ff7a7e',-6,-64,1,64);
 px('#2b2b36',-9,-69,18,4);px('#3a3a48',-8,-65,16,1);px(lit?'#fff6b0':'#d8e6f0',-4,-79,8,10);px('#2b2b36',-4,-79,8,1);px('#2b2b36',-1,-79,1,10);
 x.fillStyle='#e03a3e';x.beginPath();x.moveTo(-7,-79);x.lineTo(7,-79);x.lineTo(0,-88);x.fill();px('#2b2b36',-1,-91,2,4);
 if(lit){const a=T*1.4;x.save();x.globalAlpha=b==='yoru'?.28:.14;x.fillStyle='#fff6b0';x.beginPath();x.moveTo(0,-74);
  x.lineTo(Math.cos(a)*300,-74+Math.sin(a)*50-16);x.lineTo(Math.cos(a)*300,-74+Math.sin(a)*50+16);x.fill();x.restore();
  x.globalAlpha=.5+.5*Math.sin(T*6);px('#fffbe0',-2,-76,4,4);x.globalAlpha=1}}
function drawFish(now,T,b){
 const P=PTS[pt];
 let g=x.createLinearGradient(0,0,0,HZ);g.addColorStop(0,SKY[b][0]);g.addColorStop(1,SKY[b][1]);x.fillStyle=g;x.fillRect(0,0,W,HZ);
 if(b==='yoru'||b==='asa')for(const s of stars){x.globalAlpha=b==='asa'?.25:.5+.5*Math.sin(T*2+s[2]);px('#fff',s[0],s[1],1,1)}x.globalAlpha=1;
 const orb={asa:[28,150,'#ffb36b'],hiru:[36,48,'#fff3b0'],yu:[150,146,'#ff8a4a'],yoru:[38,46,'#f2f0d8']}[b];
 x.fillStyle=orb[2];x.beginPath();x.arc(orb[0],orb[1],b==='yoru'?8:11,0,7);x.fill();
 if(b==='yoru'){x.fillStyle=SKY.yoru[0];x.beginPath();x.arc(orb[0]+4,orb[1]-3,7,0,7);x.fill()}
 x.fillStyle=b==='hiru'?'#5c7fa8':'#1a1f3d';x.beginPath();x.moveTo(0,HZ);x.lineTo(0,158);x.lineTo(22,150);x.lineTo(48,160);x.lineTo(70,154);x.lineTo(96,HZ);x.fill();
 g=x.createLinearGradient(0,HZ,0,H);g.addColorStop(0,SEA[b][0]);g.addColorStop(1,SEA[b][1]);x.fillStyle=g;x.fillRect(0,HZ,W,H-HZ);
 x.fillStyle=b==='hiru'?'#bfe6ff55':'#ffffff22';
 for(let r=0;r<14;r++){const y=HZ+6+r*r*0.8,sp=(r+2)*3,len=4+r;for(let i=0;i<6;i++){const xx=((i*41+r*17+T*sp)%(W+30))-15;x.fillRect(xx|0,y|0,len,1)}}
 if(tideNow().nearH){for(let i=0;i<14;i++){const sx=(i*53+((T*7)|0)*31)%W,sy=HZ+8+((i*37)%(H-HZ-20)),tw=Math.sin(T*6+i*1.7);if(tw>.4){x.fillStyle=['#fff','#ffd21f','#a5e4ff','#ff8af0'][i%4];x.fillRect(sx,sy,1,1);if(tw>.8){x.fillRect(sx-1,sy,3,1);x.fillRect(sx,sy-1,1,3)}}}}
 if(b!=='hiru'){x.fillStyle=orb[2]+'55';for(let i=0;i<6;i++){const w=10-i+Math.sin(T*3+i)*2;x.fillRect(orb[0]-w/2,HZ+3+i*4,w,1)}}
 const lit=b!=='hiru';
 if(P.fore!=='beach'){px('#4b5263',92,190,88,16);px('#8a93a6',92,188,88,3);for(let i=96;i<180;i+=12)px('#3a4050',i,193,1,13);px('#2c3140',92,206,88,4);
  const ex=Math.round((1-tideNow().lvl)*16);if(ex>0){px('#3b4640',92,210,88,ex);px('#4f7a4a',92,210+ex-2,88,2)}}
 x.save();x.translate(P.lh[0],P.lh[1]);x.scale(P.lh[2],P.lh[2]);drawLH(lit,T,b);x.restore();
 if(P.fore==='beach'){x.fillStyle=b==='hiru'?'#d9c38e':'#6b6048';x.beginPath();x.moveTo(60,320);x.lineTo(98,262);x.quadraticCurveTo(120,214,180,200);x.lineTo(180,320);x.fill();
  x.strokeStyle='#ffffff66';x.beginPath();x.moveTo(60,320);x.lineTo(98,262);x.quadraticCurveTo(120,214,180,200);x.stroke()}
 if(P.fore==='tetra'){const tp=[[110,226],[134,218],[158,230],[122,246],[148,250],[172,244],[100,262],[134,270],[166,268]];
  for(const [a,c] of tp){x.save();x.translate(a,c);for(let k=0;k<3;k++){x.rotate(2.094);px(b==='hiru'?'#8c94a3':'#4b5160',-2,-1,14,6);px(b==='hiru'?'#6b7282':'#363b48',-2,3,14,2)}px(b==='hiru'?'#a3abb9':'#5a6070',-3,-3,6,6);x.restore()}}
 const fg=b==='hiru'?'#1d2433':'#0a0d18',m=P.man,tip=P.tip;
 drawBoy(m,b);
 if(b==='yoru'){const g2=x.createRadialGradient(m[0]+8,m[1]+12,1,m[0]+8,m[1]+12,26);g2.addColorStop(0,'#ffd97a88');g2.addColorStop(1,'#ffd97a00');x.fillStyle=g2;x.fillRect(m[0]-22,m[1]-16,60,50);
  const A=[m[0]+12,m[1]-3];px(fg,A[0],A[1],7,17);px(fg,A[0]+1,A[1]-6,5,6);px('#ffe9a0',A[0]+5,A[1]+9,3,3);px('#fffbe0',A[0]+2,A[1]-4,2,1)}
 if(st==='hook'){drawHook(now,b,fg,m,tip);return}
 x.strokeStyle=fg;x.lineWidth=1;x.beginPath();x.moveTo(m[0],m[1]+3);x.lineTo(tip[0],tip[1]);x.stroke();
 if(st!=='idle'&&cur){let bx=cur[0],by=cur[1];
  if(st==='cast'){const k=Math.min(1,(now-t0)/450);bx=tip[0]+(tgt[0]-tip[0])*k;by=tip[1]+(tgt[1]-tip[1])*k-Math.sin(k*Math.PI)*40;cur=[bx,by];if(k>=1){st='wait';t0=now;bite=1800+Math.random()*2600;sfx.plop()}}
  if(st==='wait')by+=Math.sin(now/260);
  if(st==='bite')by+=Math.sin(now/40)*2+2;
  x.strokeStyle='#ffffffaa';x.beginPath();x.moveTo(tip[0],tip[1]);x.quadraticCurveTo((tip[0]+bx)/2,Math.max(tip[1],by)+8,bx,by);x.stroke();
  px('#ff3b3b',bx-1,by-3,3,3);px('#fff',bx-1,by,3,2);
  if(st==='wait'&&now-t0>bite){st='bite';t0=now;startBite()}
  if(st==='bite'){const k=((now-t0)%600)/600;x.strokeStyle=ring;x.globalAlpha=1-k;x.lineWidth=2;x.beginPath();x.ellipse(bx,by+2,4+k*16,2+k*6,0,0,7);x.stroke();x.globalAlpha=1;x.lineWidth=1;
   if(now-t0>2600){st='idle';say('にげられた もういちど');setBtn();sfx.miss()}}}
}
/* ---------- 取り込みの演出 ---------- */
let hk=null;
function catchShape(id,X,Y,ang,dark){x.save();x.translate(X,Y);x.rotate(ang);x.fillStyle=dark;
 if(id==='can'){x.fillRect(-2,-4,5,8);x.fillStyle='#c33';x.fillRect(-2,-1,5,2)}
 else if(id==='kaiso'){x.fillStyle='#4f8a3f';for(let i=0;i<4;i++)x.fillRect(-3+i*2,-5+Math.sin(performance.now()/120+i)*1,1.5,10)}
 else if(id==='boot'){x.fillStyle=dark;x.fillRect(-2,-6,4,8);x.fillRect(-2,2,7,3)}
 else if(id==='mug'){x.strokeStyle='#ffd77a';x.lineWidth=1;x.strokeRect(-3,-4,6,8);x.beginPath();x.arc(4,0,2.5,-1.4,1.4);x.stroke()}
 else if(id==='kouika'){x.beginPath();x.ellipse(0,0,7,3.2,0,0,7);x.fill();for(let i=0;i<4;i++)x.fillRect(-12,-1.5+i,6,.8)}
 else if(id==='tako'){x.beginPath();x.arc(0,-2,4,0,7);x.fill();for(let i=0;i<6;i++)x.fillRect(-3+i*1.2,1,.9,5+Math.sin(performance.now()/90+i)*1.5)}
 else if(id==='jokki'){x.strokeStyle='#ffd77a';x.lineWidth=1;x.strokeRect(-3,-4,6,8);x.beginPath();x.arc(4,0,2.5,-1.4,1.4);x.stroke();x.fillStyle='#d2483c';x.fillRect(-2,-1,4,4)}
 else{const L=id==='bora'?11:id==='arakabu'?8:9;x.beginPath();x.ellipse(0,0,L,L*.36,0,0,7);x.fill();
  x.beginPath();x.moveTo(L-1,0);x.lineTo(L+5,-3.5);x.lineTo(L+5,3.5);x.fill();x.beginPath();x.moveTo(-2,-L*.3);x.lineTo(1,-L*.6);x.lineTo(4,-L*.3);x.fill()}
 x.restore()}
function ringAt(X,Y,k,c){x.strokeStyle=c;x.globalAlpha=Math.max(0,1-k);x.beginPath();x.ellipse(X,Y,3+k*14,1.5+k*5,0,0,7);x.stroke();x.globalAlpha=1}
function drawFail(now,b,fg,m,tip){
 const e=(now-t0)/1000,h1=.3,c0=cur,butt=[m[0],m[1]+3],ty=hk.fail,once=(k,fn)=>{if(!hk[k]){hk[k]=1;fn()}};
 let tp=tip.slice(),bend=0,cp=c0.slice(),slack=0,hookUp=false,sh=0,rings=false,end;
 if(e<h1){const k=e/h1;tp=[tip[0]+4*k,tip[1]-12*k];sh=1.5}
 else if(ty==='snag'){const F=1.4;end=h1+F+1.1;
  if(e<h1+F){once('m1',()=>{say('うごかない… ねがかり!');sfx.creak()});bend=13+Math.sin(e*40)*.6;tp=[tip[0]-bend*.55,tip[1]-6+bend];sh=.5}
  else{const k=Math.min(1,(e-h1-F)/.5);once('m2',()=>{say('ねがかり… いとが きれた');sfx.snap()});tp=[tip[0],tip[1]-8+Math.sin(k*22)*(1-k)*5];slack=2}}
 else if(ty==='bait'){end=h1+1.5;const k=Math.min(1,(e-h1)/.7),ek=1-(1-k)**3;
  once('m1',()=>say('あれ… かるい'));tp=[tip[0]+2*k,tip[1]-12*k];cp=[c0[0]+(tp[0]-c0[0])*ek,c0[1]+(tp[1]+16-c0[1])*ek-Math.sin(Math.PI*k)*14];hookUp=true;
  if(k>=1)once('m2',()=>{say('エサだけ とられた…');sfx.miss()})}
 else{const F=1;end=h1+F+1.1;
  if(e<h1+F){once('m1',()=>{say('よせている…');sfx.fight(F,1)});const pw=.55+.45*Math.sin(e*9),jt=(Math.random()-.5)*(.6+pw*1.6);bend=3+11*pw;tp=[tip[0]-bend*.55+jt,tip[1]-6+bend+jt];
   cp=[c0[0]+Math.sin(e*3.2)*5,c0[1]];rings=true}
  else{const k=Math.min(1,(e-h1-F)/.5);once('m2',()=>{say('ばれた… にげられた');sfx.splash();sfx.miss()});tp=[tip[0],tip[1]-8+Math.sin(k*22)*(1-k)*5];slack=1}}
 cv.style.transform=sh?`translate(${((Math.random()-.5)*sh*2).toFixed(1)}px,${((Math.random()-.5)*sh*2).toFixed(1)}px)`:'';
 x.strokeStyle=fg;x.lineWidth=1.4;x.beginPath();x.moveTo(butt[0],butt[1]);x.quadraticCurveTo((butt[0]+tp[0])/2+bend*.15,(butt[1]+tp[1])/2-4-bend*.35,tp[0],tp[1]);x.stroke();x.lineWidth=1;
 x.strokeStyle='#ffffffcc';x.beginPath();x.moveTo(tp[0],tp[1]);
 if(slack===2){x.quadraticCurveTo(tp[0]-3+Math.sin(e*5)*2,tp[1]+8,tp[0]-2+Math.sin(e*4)*3,tp[1]+16)}
 else if(slack===1){x.quadraticCurveTo((tp[0]+c0[0])/2,Math.max(tp[1],c0[1])+18,c0[0],c0[1])}
 else x.lineTo(cp[0],cp[1]);x.stroke();
 if(rings){const k=(now/500)%1;ringAt(cp[0],cp[1]+1,k,'#ffffff');ringAt(cp[0],cp[1]+1,(k+.5)%1,'#ffffff')}
 if(ty==='snag'&&!slack){x.fillStyle='#ffffff88';px('#ffffff88',cp[0]-1,cp[1],3,1)}
 if(hookUp){x.strokeStyle='#d6dde8';x.beginPath();x.moveTo(cp[0],cp[1]);x.lineTo(cp[0],cp[1]+4);x.arc(cp[0]-1.5,cp[1]+4,1.5,0,Math.PI);x.stroke()}
 if(end&&e>end){hk=null;st='idle';cur=null;cv.style.transform='';setBtn();setTimeout(()=>{if(st==='idle'&&mode==='fish')say('うみを タップして なげよう')},1600)}}
function drawHook(now,b,fg,m,tip){
 if(hk.fail){drawFail(now,b,fg,m,tip);return}
 const e=(now-t0)/1000,F=hk.F,h1=.3,f1=h1+F,l1=f1+.75,heavy=hk.id==='tako'||hk.id==='jokki',strong=hk.r>=3||heavy;
 const jumper=['haze','kisu','bora','arakabu'].includes(hk.id),c0=cur,butt=[m[0],m[1]+3];
 let tp=tip.slice(),bend=0,cp=c0.slice(),under=true,ang=0,sh=0;
 if(e<h1){const k=e/h1;tp=[tip[0]+4*k,tip[1]-12*k];sh=1.5}
 else if(e<f1){const k=(e-h1)/F,pw=(.55+.45*Math.sin(e*(heavy?4.5:9)))*(strong?1.45:1)*(hk.r===0?.35:1),jt=(Math.random()-.5)*(.6+pw*1.6);
  if(!hk.fm){hk.fm=1;say(hk.r===0?'かるい…?':heavy?'おもい… さおが ひきこまれる!':strong?'さおが ひきこまれる!':'よせている…')}
  bend=3+11*pw;tp=[tip[0]-bend*.55+jt,tip[1]-6+bend+jt];sh=strong?pw*1.4:0;
  cp=[c0[0]+Math.sin(e*3.2)*5+(tip[0]-c0[0])*k*.3,c0[1]+(tip[1]+40-c0[1])*k*.25];
  if(jumper){const js=.3*F,jd=.6,jk=(e-h1-js)/jd;
   if(jk>0&&jk<1){under=false;cp=[cp[0]+jk*7,cp[1]-28*Math.sin(Math.PI*jk)];ang=(jk-.5)*2.2;if(!hk.j){hk.j=1;hk.jx=[cp[0],c0[1]];sfx.splash();say('はねた!')}}
   else if(jk>=1&&!hk.l){hk.l=1;sfx.splash()}}
  if(hk.id==='kouika'&&e-h1>.4*F&&!hk.ink){hk.ink=now;hk.ip=cp.slice();say('すみを はいた!')}}
 else{const k=Math.min(1,(e-f1)/.75),ek=1-(1-k)**3;tp=[tip[0]+2*k,tip[1]-12*k];bend=4*(1-k);under=false;
  if(!hk.up){hk.up=1;say('ぬきあげ!');sfx.lift();hk.ux=cp.slice()}
  const s0=hk.ux||c0,top=[tp[0],tp[1]+16];cp=[s0[0]+(top[0]-s0[0])*ek,s0[1]+(top[1]-s0[1])*ek-Math.sin(Math.PI*k)*20];ang=Math.PI/2+Math.sin(e*14)*.35*(1-k*.5)}
 if(!under)hk.last=cp.slice();
 cv.style.transform=sh?`translate(${((Math.random()-.5)*sh*2).toFixed(1)}px,${((Math.random()-.5)*sh*2).toFixed(1)}px)`:'';
 /* 墨 */
 if(hk.ink){const k=(now-hk.ink)/1400;if(k<1){x.fillStyle='#05060a';x.globalAlpha=.7*(1-k);x.beginPath();x.arc(hk.ip[0],hk.ip[1]+2,4+k*22,0,7);x.fill();x.globalAlpha=1}}
 /* 竿 しなり */
 x.strokeStyle=fg;x.lineWidth=1.4;x.beginPath();x.moveTo(butt[0],butt[1]);x.quadraticCurveTo((butt[0]+tp[0])/2+bend*.15,(butt[1]+tp[1])/2-4-bend*.35,tp[0],tp[1]);x.stroke();x.lineWidth=1;
 /* 糸 張る */
 x.strokeStyle='#ffffffcc';x.beginPath();x.moveTo(tp[0],tp[1]);x.lineTo(cp[0],cp[1]);x.stroke();
 if(under){const k=((now/500)%1);ringAt(cp[0],cp[1]+1,k,'#ffffff');ringAt(cp[0],cp[1]+1,(k+.5)%1,'#ffffff');
  x.fillStyle='#ffffffaa';for(let i=0;i<3;i++)x.fillRect(cp[0]-4+Math.random()*8,cp[1]-1-Math.random()*4,1,1)}
 if(hk.jx){const k=(e-h1-.3*F)/.9;if(k>0&&k<1){ringAt(hk.jx[0],hk.jx[1],k,'#ffffff');x.fillStyle='#ffffffcc';for(let i=0;i<6;i++){const a=i/6*Math.PI,d=k*12;x.fillRect(hk.jx[0]+Math.cos(a)*d,hk.jx[1]-Math.sin(a)*d*1.4+k*k*10,1,1)}}}
 if(!under)catchShape(hk.id,cp[0],cp[1],ang,b==='yoru'?'#a9bbd4':'#16202f');
 /* 終わり 光って カードへ */
 if(e>=l1){const k=(e-l1)/.3;x.fillStyle='#fff';x.globalAlpha=Math.max(0,1-k);x.fillRect(0,0,W,H);x.globalAlpha=1;
  if(!hk.shown){hk.shown=1;cv.style.transform='';st='idle';cur=null;save(res);showCard(res);say('うみを タップして なげよう');setBtn()}}}
/* ---------- カードの絵 ---------- */
function art(c,o,clear){
 const g=c.getContext('2d'),f=FISH[o.fi],P=PTS[o.pt];
 if(!clear){let gr=g.createLinearGradient(0,0,0,40);gr.addColorStop(0,'#2a7cc0');gr.addColorStop(1,'#0b2547');g.fillStyle=gr;g.fillRect(0,0,64,40);
 g.fillStyle='#ffffff18';for(let i=0;i<5;i++)g.fillRect(i*14+3,2+i%2*3,6,1);
 g.fillStyle=P.fore==='beach'?'#c9b27a':'#3b4250';g.beginPath();g.moveTo(0,40);for(let i=0;i<=64;i+=8)g.lineTo(i,35+Math.sin(i*1.7)*2);g.lineTo(64,40);g.fill();
 g.fillStyle='#ffffff66';[[8,10],[52,8],[56,20]].forEach(([a,b])=>{g.beginPath();g.arc(a,b,1.2,0,7);g.fill()})}
 const fish=(L,Hh,col,back,extra)=>{const cx=30,cy=20;g.save();g.beginPath();g.ellipse(cx,cy,L/2,Hh/2,0,0,7);g.fillStyle=col;g.fill();g.clip();
  g.fillStyle=back;g.fillRect(0,0,64,cy-Hh*.12);extra&&extra(cx,cy);g.restore();
  g.fillStyle=back;g.beginPath();g.moveTo(cx+L/2-2,cy);g.lineTo(cx+L/2+8,cy-Hh*.6);g.lineTo(cx+L/2+6,cy);g.lineTo(cx+L/2+8,cy+Hh*.6);g.fill();
  g.beginPath();g.moveTo(cx-4,cy-Hh/2+1);g.lineTo(cx+2,cy-Hh/2-4);g.lineTo(cx+8,cy-Hh/2+1);g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(cx-L/2+5,cy-1,1.8,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(cx-L/2+4.6,cy-1,1,0,7);g.fill()};
 if(f.id==='haze')fish(32,11,'#c8ad7a','#7a6040',(a,b)=>{g.fillStyle='#5a4630';for(let i=0;i<9;i++)g.fillRect(a-12+i*3,b-3+(i%3)*2,1.5,1.5)});
 if(f.id==='kisu')fish(40,8,'#f4e6da','#d6b8a0',(a,b)=>{g.fillStyle='#e8c9b4';g.fillRect(a-18,b,36,1)});
 if(f.id==='bora')fish(40,11,'#c3ccd6','#4d5b6a',(a,b)=>{g.fillStyle='#7d8a98';for(let i=0;i<3;i++)g.fillRect(a-18,b-1+i*2.5,36,.8)});
 if(f.id==='arakabu'){fish(32,14,'#d6633f','#8e2f1f',(a,b)=>{g.fillStyle='#9a3a24';for(let i=0;i<7;i++)g.fillRect(a-12+i*4,b-2+(i%2)*4,2.5,2)});
  g.fillStyle='#8e2f1f';for(let i=0;i<5;i++){g.beginPath();g.moveTo(20+i*4,14);g.lineTo(22+i*4,9);g.lineTo(24+i*4,14);g.fill()}}
 if(f.id==='kouika'){g.fillStyle='#e2c2a2';g.beginPath();g.ellipse(36,20,16,10,0,0,7);g.fill();g.fillStyle='#a7795a';g.beginPath();g.ellipse(36,20,13,7.5,0,0,7);g.fill();
  g.fillStyle='#6e4a34';for(let i=0;i<6;i++)g.fillRect(28+i*3.5,14,1.5,6);g.fillStyle='#a7795a';g.fillRect(17,17,7,6);
  g.strokeStyle='#a7795a';g.lineWidth=1.3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(18,18+i);g.quadraticCurveTo(10,16+i*2,5,14+i*3);g.stroke()}
  g.fillStyle='#fff';g.beginPath();g.arc(21,18,1.6,0,7);g.fill();g.fillStyle='#000';g.fillRect(20.5,17.5,1,1)}
 const octo=(cx,cy,s)=>{g.strokeStyle='#d2483c';g.lineWidth=2.4*s;for(let i=0;i<8;i++){const a=(i-3.5)*.32;g.beginPath();g.moveTo(cx+a*8*s,cy+4*s);
  g.quadraticCurveTo(cx+a*20*s,cy+12*s,cx+a*24*s+Math.sin(i)*3*s,cy+16*s);g.stroke()}
  g.fillStyle='#d2483c';g.beginPath();g.ellipse(cx,cy-2*s,9*s,9*s,0,0,7);g.fill();g.fillStyle='#ef7a6c';g.beginPath();g.ellipse(cx-3*s,cy-6*s,3*s,2*s,0,0,7);g.fill();
  g.fillStyle='#fff';g.fillRect(cx-5*s,cy-1*s,3*s,3*s);g.fillRect(cx+2*s,cy-1*s,3*s,3*s);g.fillStyle='#000';g.fillRect(cx-4*s,cy,1.5*s,1.5*s);g.fillRect(cx+3*s,cy,1.5*s,1.5*s)};
 if(f.id==='tako')octo(32,16,1);
 if(f.id==='kaiso'){for(let i=0;i<6;i++){g.strokeStyle=i%2?'#3f7d3a':'#6aa84f';g.lineWidth=3;g.beginPath();g.moveTo(22+i*4,36);g.quadraticCurveTo(16+i*5,20,26+i*3,4);g.stroke()}}
 if(f.id==='boot'){g.fillStyle='#2f3a4a';g.fillRect(24,6,12,24);g.fillRect(24,26,20,8);g.fillStyle='#e8b923';g.fillRect(24,6,12,3);g.fillStyle='#4a5a70';g.fillRect(26,10,2,18)}
 if(f.id==='mug'){g.fillStyle='#ffd77a33';g.fillRect(20,8,22,26);g.strokeStyle='#ffd77a';g.lineWidth=1.5;g.strokeRect(20,8,22,26);g.beginPath();g.moveTo(42,13);g.quadraticCurveTo(51,14,50,21);g.quadraticCurveTo(49,28,42,28);g.stroke();
  g.strokeStyle='#ffffffcc';g.lineWidth=.8;g.beginPath();g.moveTo(20,8);g.lineTo(25,12);g.lineTo(23,16);g.moveTo(36,8);g.lineTo(33,13);g.lineTo(37,15);g.stroke()}
 if(f.id==='can'){g.fillStyle='#9aa3ad';g.fillRect(25,9,14,24);g.fillStyle='#c9d1da';g.fillRect(27,9,3,24);g.fillStyle='#c33';g.fillRect(25,16,14,7);
  g.fillStyle='#6d757f';g.beginPath();g.ellipse(32,9,7,2,0,0,7);g.fill()}
 if(f.id==='jokki'){octo(28,22,.62);g.fillStyle='#ffd77a33';g.fillRect(18,8,22,26);g.strokeStyle='#ffd77a';g.lineWidth=1.5;g.strokeRect(18,8,22,26);
  g.beginPath();g.moveTo(40,13);g.quadraticCurveTo(49,14,48,21);g.quadraticCurveTo(47,28,40,28);g.stroke();
  g.strokeStyle='#ffffffcc';g.lineWidth=.8;g.beginPath();g.moveTo(18,8);g.lineTo(23,12);g.lineTo(21,16);g.moveTo(34,8);g.lineTo(31,13);g.lineTo(35,15);g.stroke();
  g.fillStyle='#fff6';g.fillRect(21,10,2,20)}
}
const bc=$('bkc'),bg=bc.getContext('2d');let SW=[],bkOn=false,releasing=0;
const FCOL={haze:['#c8ad7a','#7a6040'],kisu:['#f2e4d8','#cdb29c'],bora:['#b9c4ce','#4d5b6a'],arakabu:['#d6633f','#8e2f1f'],kouika:['#b08362','#6e4a34'],tako:['#d2483c','#a3322a']};
function drawBucket(now){if(!bkOn)return;const g=bg,T=now/1000;g.setTransform(2,0,0,2,0,0);
 g.fillStyle='#8d929b';g.fillRect(0,0,300,300);g.fillStyle='#7d828b';for(let i=0;i<120;i++){g.fillRect((i*73)%300,(i*151)%300,2,2)}
 if(CNT){g.save();g.translate(150,205);g.scale(.62,.62);g.translate(-150,-150)}
 g.fillStyle='#0004';g.beginPath();g.arc(154,156,112,0,7);g.fill();
 g.fillStyle='#2f7bff';g.beginPath();g.arc(150,150,112,0,7);g.fill();g.fillStyle='#cfe3ff';g.beginPath();g.arc(150,150,106,0,7);g.fill();
 const wg=g.createRadialGradient(140,135,10,150,150,102);wg.addColorStop(0,'#7cc8e6');wg.addColorStop(1,'#2b6f9a');g.fillStyle=wg;g.beginPath();g.arc(150,150,102,0,7);g.fill();
 g.save();g.beginPath();g.arc(150,150,102,0,7);g.clip();
 g.strokeStyle='#ffffff33';g.lineWidth=1.5;for(let i=0;i<5;i++){const r=((T*14+i*22)%110);g.globalAlpha=1-r/110;g.beginPath();g.arc(150,150,r,0,7);g.stroke()}g.globalAlpha=1;g.restore();
 const rl=releasing?(now-releasing)/1000:0;
 for(const s of SW){if(s.taken)continue;if(!s.fish){drawItem(g,s);continue}
  if(releasing){const dx=s.x-150,dy=s.y-150,d=Math.hypot(dx,dy)||1;s.a=Math.atan2(dy,dx);s.x+=dx/d*(1.5+rl*2);s.y+=dy/d*(1.5+rl*2)}
  else{s.a+=(Math.random()-.5)*.12;const nx=s.x+Math.cos(s.a)*s.sp,ny=s.y+Math.sin(s.a)*s.sp;
   if(Math.hypot(nx-150,ny-150)>98-s.L*.5){s.a=Math.atan2(150-s.y,150-s.x)+(Math.random()-.5)}else{s.x=nx;s.y=ny}}
  const out=Math.hypot(s.x-150,s.y-150)>102;if(releasing&&out)continue;
  drawSwimmer(g,s,now)}
 if(CNT){g.restore();countFrame(g,now)}
 requestAnimationFrame(drawBucket)}
function drawSwimmer(g,s,now){const c=FCOL[s.f.id]||['#ccc','#888'],L=s.L,w=Math.sin(now/120+s.ph)*.35;g.save();g.translate(s.x,s.y);g.rotate(s.a);
 g.fillStyle='#0003';g.beginPath();g.ellipse(3,4,L*.55,L*.2,0,0,7);g.fill();
 if(s.f.id==='tako'){g.strokeStyle=c[0];g.lineWidth=2.6;for(let i=0;i<8;i++){const a=i/8*7+w*.4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(Math.cos(a)*L*.5,Math.sin(a)*L*.5,Math.cos(a+.5)*L*.8,Math.sin(a+.5)*L*.8);g.stroke()}
  g.fillStyle=c[0];g.beginPath();g.arc(0,0,L*.32,0,7);g.fill();g.fillStyle='#ef7a6c';g.beginPath();g.arc(-L*.08,-L*.08,L*.12,0,7);g.fill()}
 else if(s.f.id==='kouika'){g.fillStyle='#e2c2a2';g.beginPath();g.ellipse(0,0,L*.55,L*.3,0,0,7);g.fill();g.fillStyle=c[0];g.beginPath();g.ellipse(0,0,L*.45,L*.2,0,0,7);g.fill();
  g.strokeStyle=c[1];g.lineWidth=1;for(let i=-2;i<=2;i++){g.beginPath();g.moveTo(L*.45,i*1.5);g.lineTo(L*.75,i*2+w*2);g.stroke()}}
 else{g.fillStyle=c[0];g.beginPath();g.moveTo(-L*.5,0);g.lineTo(-L*.85,-L*.22+w*3);g.lineTo(-L*.85,L*.22+w*3);g.fill();
  g.beginPath();g.ellipse(0,0,L*.5,L*.17,0,0,7);g.fill();g.fillStyle=c[1];g.beginPath();g.ellipse(-L*.02,0,L*.4,L*.06,0,0,7);g.fill();
  g.fillStyle='#111';g.fillRect(L*.32,-L*.12,1.6,1.6);g.fillRect(L*.32,L*.12-1.6,1.6,1.6)}
 g.restore()}
function drawItem(g,s){g.save();g.translate(s.x,s.y);g.rotate(s.a);g.fillStyle='#0003';g.beginPath();g.arc(2,3,10,0,7);g.fill();
 if(s.f.id==='kaiso'){for(let i=0;i<5;i++){g.strokeStyle=i%2?'#3f7d3a':'#5c9a46';g.lineWidth=4;g.beginPath();g.moveTo(-8+i*4,8);g.quadraticCurveTo(-14+i*5,-2,-6+i*4,-12);g.stroke()}}
 else if(s.f.id==='boot'){g.fillStyle='#2f3a4a';g.fillRect(-6,-12,10,16);g.fillRect(-6,2,16,7);g.fillStyle='#e8b923';g.fillRect(-6,-12,10,3)}
 else if(s.f.id==='mug'){g.fillStyle='#ffd77a33';g.strokeStyle='#ffd77a';g.lineWidth=1.5;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();g.beginPath();g.arc(13,0,5,-1.5,1.5);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.moveTo(-6,-6);g.lineTo(0,0);g.lineTo(-2,6);g.stroke()}
 else if(s.f.id==='can'){g.fillStyle='#b7bfc8';g.fillRect(-12,-5,24,10);g.fillStyle='#c33';g.fillRect(-4,-5,8,10);g.fillStyle='#8c949e';g.beginPath();g.ellipse(12,0,2.5,5,0,0,7);g.fill()}
 else{g.fillStyle='#ffd77a55';g.strokeStyle='#ffd77a';g.lineWidth=1.5;g.beginPath();g.arc(0,0,11,0,7);g.fill();g.stroke();g.beginPath();g.arc(13,0,5,-1.5,1.5);g.stroke();
  g.fillStyle='#d2483c';g.beginPath();g.arc(0,0,5,0,7);g.fill()}
 g.restore()}
