/* 全体 状態 抽選 毎フレームの ループ 起動
   よみこむ じゅんばん data.js → draw.js → sound.js → ui.js → main.js
   どの ファイルも ふつうの script なので 上の ファイルの なまえが そのまま つかえる
   ロードの とちゅうで うごく コードは 上の ファイルの ものだけを つかうこと */
/* ---------- 状態 ---------- */
let mode='map',here=null,pos=[150,296],route=[],pt=null;
let st='idle',t0=0,tgt=null,cur=null,ring='#fff',bite=0,res=null;
/* ---------- 抽選 ---------- */
function startBite(){
 const k=bandNow(),B=BANDS[k],P=PTS[pt];
 const TD=tideNow(),TM=[1,1,1,1,1];
 const w=FISH.map((f,i)=>P.w[i]*B.m[f.r]*TM[f.r]*(WX.rain&&f.id==='bora'?1.5:1)*((k==='asa'||k==='yoru')&&f.id==='kouika'?1.6:1));
 const fi=pick(w),f=FISH[fi],sc=f.cm?pick(B.sz):-1;
 const cm=f.cm?Math.round(f.cm[0]+(f.cm[1]-f.cm[0])*(sc/3+Math.random()/3)):0;
 res={fi,sc,cm,pt,band:k,t:Date.now(),fv:TD.nearH?1:0};
 if(Math.random()<(P.fore==='tetra'?.2:.1)){const fw={tetra:[6,2,2],beach:[1,6,3],wall:[3,4,3]}[P.fore];res.fail=['snag','bait','bara'][pick(fw)];
  ring='#ffffff';say('アタリ!');setBtn();if(navigator.vibrate)try{navigator.vibrate(40)}catch(e){}return}
 let hr=f.r;if(hr<3&&Math.random()<.18)hr++;
 ring=hr>=4?'#ff8af0':hr===3?'#ffd21f':hr===2?'#4fc3f7':'#ffffff';
 say(hr>=3?'つよい ひき!':'アタリ!');setBtn();sfx.bite(hr>=3);
 if(navigator.vibrate)try{navigator.vibrate(hr>=3?[60,40,60]:40)}catch(e){}}
function cast(p){if(st!=='idle')return;if(fishN()>=CAP){startCount();return}tgt=p;cur=PTS[pt].tip.slice();st='cast';t0=performance.now();say('アタリを まってる…');setBtn();sfx.cast()}
function pull(){if(st!=='bite')return;const f=FISH[res.fi];st='hook';t0=performance.now();
 if(res.fail){hk={fail:res.fail,r:1,id:''};say('フッキング!');setBtn();sfx.hook();if(navigator.vibrate)try{navigator.vibrate([60,60,40])}catch(e){}return}
 hk={F:[.5,1.1,1.5,2.1,2.8][f.r],id:f.id,r:f.r};say('フッキング!');setBtn();sfx.hook();sfx.fight(hk.F,f.r);
 if(navigator.vibrate)try{navigator.vibrate(f.r>=3?[90,60,50,60,50,60,50,60,50]:[70,60,40,60,40])}catch(e){}}
/* ---------- 起動 ---------- */
getWx();setInterval(getWx,30*60*1000);
function loop(now){const b=bandNow(),T=now/1000;x.setTransform(1,0,0,1,0,0);if(mode==='map')drawMap(T,b);else drawFish(now,T,b);requestAnimationFrame(loop)}
say('つりばしょを タップして えらぼう');renderPins();renderZukan();updBk();setBtn();tick();setInterval(tick,10000);requestAnimationFrame(loop);
/* オフラインでも あそべるように サービスワーカーを とうろく つかえない ばしょでは なにもしない */
if('serviceWorker' in navigator)try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
