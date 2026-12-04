/* 画面と操作 移動 投げる カード バケツ おしまい ずかん 表示 */
function onWall(p){return p[0]===100&&p[1]<=ROOT[1]}
function goTo(k){if(mode!=='map'||(here===k&&!route.length))return;const t=PTS[k].p;route=[];
 if(!(onWall(pos)&&onWall(t))&&!(pos[0]===ROOT[0]&&pos[1]===ROOT[1]))route.push(ROOT.slice());route.push(t.slice());
 here=null;$('sheet').classList.remove('on');say('あるいて いどうちゅう…');renderPins();setBtn()}
function arrive(){here=Object.keys(PTS).find(k=>PTS[k].p[0]===pos[0]&&PTS[k].p[1]===pos[1])||null;
 if(here){const tt=todayTides();$('shName').textContent=PTS[here].n;$('shHint').textContent=PTS[here].h;$('sheet').classList.add('on');if(mode==='map')say('ここで つる を おしてね')}renderPins();setBtn()}
function renderPins(){$('pins').innerHTML=mode!=='map'?'':Object.entries(PTS).map(([k,p])=>
 `<button class="pin${p.lb?' lb':''}${here===k?' here':''}" data-k="${k}" style="left:${p.p[0]/W*100}%;top:${p.p[1]/H*100}%" aria-label="${p.n}へ いどう"><span>${p.n}</span></button>`).join('')}
$('pins').addEventListener('click',e=>{const b=e.target.closest('.pin');if(b){sfx.pon();goTo(b.dataset.k)}});
function canCast(p){const f=PTS[pt].fore;if(p[1]<HZ+8)return false;
 if(f==='beach')return !(p[0]>95&&p[1]>198)&&!(p[0]>60&&p[1]>262);
 if(f==='tetra')return !(p[0]>90&&p[1]<280);return !(p[0]>90&&p[1]<212)}
function fmt(t){const d=JT(t);return `${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
function showCard(o,instant){
 const f=FISH[o.fi],c=$('card'),now=JT(),m=now.getMonth()+1,ct=JT(o.t);
 c.className='tc r'+f.r+(o.fv?' fv':'');c.style.setProperty('--rc',RC[f.r]);
 const sky=CARDSKY[o.band]||CARDSKY.hiru;
 let shun='',live='';
 if(f.sn){const inS=f.sn.includes(m),left=Math.min(...f.sn.map(x=>(x-m+12)%12));
  shun=`<b>しゅん</b> ${SEASON(f.sn[1])} ${f.sn[0]}〜${f.sn[2]}がつが ピーク`;
  live=inS?'いまが しゅん! いま つりに いけば ほんものの うみでも ねらえる':`つぎの しゅんまで あと${left}かげつ いまは きせつはずれの いっぴき`;
  c.dataset.shun=inS?'1':''}else{shun='<b>しゅん</b> なし';live='きせつに かんけいなく うみは いつも なにかを かえしてくる';c.dataset.shun=''}
 const mq=Array(8).fill(f.en).join('　');
 c.innerHTML=`<div class="tc-in" style="--sky:${sky[0]};--sea:${sky[1]}"><div class="sea"></div>
 <div class="cl" style="left:-10%;top:30%;width:60%;height:8%"></div><div class="cl" style="right:-8%;top:38%;width:50%;height:6%"></div>
 <div class="mq" style="top:0"><span>${mq}　${mq}</span></div>
 <div class="tt" style="font-size:${Math.min(11.5,50/(f.n.length+(f.sub?3:0))).toFixed(1)}cqw">${f.n}${f.sub?`<small>${f.sub}</small>`:''}</div>
 <div class="mq rv" style="top:17.5%"><span>${mq}　${mq}</span></div>
 ${f.img?`<img class="art" src="${f.img}" alt="${f.n}">`:'<canvas class="art" width="64" height="40"></canvas>'}
 <span class="bb" style="left:3%;top:5%">ふかさ ${f.dep}</span>
 ${o.cm?`<span class="bb" style="left:17%;top:14.5%">${o.cm}cm</span>`:''}
 <span class="bb s" style="left:31%;top:3.2%">${SEASON(ct.getMonth()+1)} ${BANDS[o.band].n}</span>
 <div class="rk">${now&&c.dataset.shun?'<span class="bb">しゅんの さかな</span>':''}${RAR[f.r].n}</div>
 <div class="lg">TROLL<br>FISHING<br>GACHA</div>
 <div class="tx">${shun}<br>${live}<br><b>くらし</b> ${f.eco}</div>
 <div class="aj">${f.aj}</div></div>
 <div class="meta"><span>${o.fv?'<i class="kr">キラ</i>':''}No.${String(o.fi+1).padStart(3,'0')} ${o.sc>=0?SIZE[o.sc]+f.n:''}</span><span>${PTS[o.pt].n} ${fmt(o.t)}</span></div>`;
 const cv2=c.querySelector('canvas.art');if(cv2)art(cv2,o,true);
 stageReveal(f.r,instant,o.fv)}
let rvT=[];
function stageReveal(r,instant,fv){
 const ov=$('ov'),fl=$('flip'),rt=$('rtext');rvT.forEach(clearTimeout);rvT=[];
 ov.className='ov on r'+r;fl.className='flip'+(instant?' open now':'');rt.className='rtext';$('burst').innerHTML='';
 const glow=['#8a94a6','#ffffff','#4fc3f7','#ffd21f','#ff8af0'][r];fl.style.setProperty('--glow',glow);fl.style.setProperty('--g',0);
 ov.style.setProperty('--ray',glow);rt.style.setProperty('--rt',glow);rt.textContent=(fv?'キラ ':'')+RAR[r].n+(r>=4?'!!':r>=2||fv?'!':'');if(fv)ov.classList.add('fv');
 if(instant){ov.classList.add('opened');$('close').className='';$('close').textContent='もどる';$('close').focus();return}
 $('close').className='';$('close').textContent='めくる';
 const pre=[650,550,1150,1900,3000][r];let opened=false;
 if(r>=1)fl.style.setProperty('--s',[0,.5,1.4,2.4,3.4][r]);
 rvT.push(setTimeout(()=>{if(r>=1)fl.classList.add('shake');if(r>=2)ov.classList.add('charge');sfx.charge(r,pre/1000)},450));
 const steps=r>=2?6:2;for(let i=1;i<=steps;i++)rvT.push(setTimeout(()=>fl.style.setProperty('--g',(i/steps)*[6,14,28,44,64][r]),450+pre*i/steps*.9));
 if(r===4)[.45,.75].forEach(k=>rvT.push(setTimeout(()=>{const fs=$('flash');fs.className='flash';void fs.offsetWidth;fs.className='flash on';sfx.zap()},450+pre*k)));
 const open=()=>{if(opened)return;opened=true;rvT.forEach(clearTimeout);rvT=[];fl.classList.remove('shake');fl.classList.add('open');ov.classList.remove('charge');ov.classList.add('opened');
  burst(fv?Math.max(r,3):r,fv);sfx.reveal(fv?Math.max(r,2):r);if(fv)sfx.zap();if(r>=3||fv){const fs=$('flash');fs.className='flash';void fs.offsetWidth;fs.className='flash on'}
  if(r>=2||fv){rt.className='rtext';void rt.offsetWidth;rt.className='rtext on'}
  if(navigator.vibrate)try{navigator.vibrate(r>=3?[120,60,120]:r>=1?60:20)}catch(e){}
  $('close').textContent='にっきに しまう'};
 rvT.push(setTimeout(open,450+pre));
 $('stage').onclick=()=>{if(!opened)open()};REV.open=open;REV.opened=()=>opened}
const REV={open:null,opened:()=>true};
function burst(r,fv){const b=$('burst');if(r===0){return}if(fv)r=Math.max(r,3);
 const n=[0,14,26,46,80][r],cols=fv?['#ff5f6d','#ffc371','#47e891','#4fc3f7','#b26bff','#fff']:[[],['#fff','#cfd8e3'],['#4fc3f7','#fff','#a5e4ff'],['#ffd21f','#fff3a8','#fff','#ffb300'],['#ff5f6d','#ffc371','#47e891','#4fc3f7','#b26bff','#fff']][r];
 let h='';for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,d=(r>=3?150:100)+Math.random()*(r>=3?180:90),conf=r===4&&i%2;
  h+=`<span class="pt" style="--dx:${(Math.cos(a)*d).toFixed(0)}px;--dy:${(Math.sin(a)*d+(conf?140:0)).toFixed(0)}px;--c:${cols[i%cols.length]};--w:${conf?6:4+Math.random()*5|0}px;--h:${conf?10:4+Math.random()*5|0}px;--br:${conf?'1px':'50%'};--rot:${(Math.random()*720-360)|0}deg;--d:${(conf?1.8:.8)+Math.random()*.6}s"></span>`}
 b.innerHTML=h}
function closeCard(){rvT.forEach(clearTimeout);$('ov').className='ov';sfx.pon();if(pendEnd){pendEnd=false;setTimeout(startCount,300)}}
$('close').onclick=()=>{if(!REV.opened()&&REV.open){REV.open();return}closeCard()};
$('ov').addEventListener('click',e=>{if(e.target===$('ov')&&REV.opened())closeCard()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('ov').classList.contains('on'))closeCard()});

/* ---------- 日誌 ---------- */
/* ---------- バケツ ---------- */
const CAP=10;let BK=[],HOME=[],REL=0,pendEnd=false,LOCK=0,CNT=null;
try{BK=JSON.parse(localStorage.getItem('trotcha-bucket')||'[]');HOME=JSON.parse(localStorage.getItem('trotcha-home')||'[]');REL=+(localStorage.getItem('trotcha-rel')||0);LOCK=+(localStorage.getItem('trotcha-lock')||0)}catch(e){}
function persist(){try{localStorage.setItem('trotcha-bucket',JSON.stringify(BK));localStorage.setItem('trotcha-home',JSON.stringify(HOME.slice(-400)));localStorage.setItem('trotcha-rel',String(REL));localStorage.setItem('trotcha-lock',String(LOCK))}catch(e){}}
const isFish=o=>{const f=FISH[o.fi];return !!f&&f.r>=1&&f.id!=='jokki'};
const fishN=()=>BK.length;
function updBk(){$('bkn').textContent=`${fishN()}/${CAP}`;$('bkbtn').classList.toggle('full',fishN()>=CAP)}
function save(o){BK.push(o);persist();updBk();if(fishN()>=CAP)pendEnd=true}
function openBucket(rel){bkOn=true;releasing=rel?performance.now():0;$('bkv').classList.add('on');$('bkc2').textContent=`${fishN()}/${CAP}`;
 $('bkt').textContent=rel?'さかなたちが うみへ かえっていく…':BK.length?'さかなを タップすると カードが みれます':'まだ なにも つれていません';
 $('bkx').hidden=!!rel;$('bkx').textContent='とじる';$('bkT').textContent='バケツの なか';
 SW=BK.map((o,i)=>{const f=FISH[o.fi],n=f.cm?(o.cm-f.cm[0])/(f.cm[1]-f.cm[0]):.5;
  if(isFish(o)){const a=Math.random()*7,d=Math.random()*80;return{o,f,fish:1,x:150+Math.cos(a)*d,y:150+Math.sin(a)*d,a:Math.random()*7,sp:.35+Math.random()*.35,ph:Math.random()*7,L:14+n*18}}
  const a=i*2.399+.6,d=124+(i%3)*7;return{o,f,fish:0,x:150+Math.cos(a)*d,y:150+Math.sin(a)*d,a:a*3,L:0}});
 requestAnimationFrame(drawBucket)}
function closeBucket(){bkOn=false;$('bkv').classList.remove('on')}
bc.addEventListener('click',e=>{if(releasing||CNT)return;const r=bc.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*300,Y=(e.clientY-r.top)/r.height*300;
 let best=null,bd=26;for(const s of SW){const d=Math.hypot(s.x-X,s.y-Y);if(d<bd){bd=d;best=s}}if(best){sfx.pon();showCard(best.o,true)}});
$('bkbtn').onclick=()=>{sfx.pon();openBucket(false)};$('bkx').onclick=()=>{sfx.pon();if(CNT&&!CNT.done){CNT.skip=1;return}closeBucket()};
/* おしまい */
function summary(){const fs=BK.filter(isFish),cans=BK.filter(o=>FISH[o.fi].r===0).length,jk=BK.filter(o=>FISH[o.fi].id==='jokki').length;
 const big=fs.slice().sort((a,b)=>b.cm-a.cm)[0],rare=BK.slice().sort((a,b)=>FISH[b.fi].r-FISH[a.fi].r)[0];
 let t=`さかな ${fs.length}ひき`;if(big)t+=`\nいちばん おおきい ${FISH[big.fi].n} ${big.cm}cm`;if(rare&&FISH[rare.fi].r>=2)t+=`\nいちばんの おたから ${FISH[rare.fi].n}`;
 if(cans)t+=`\nハズレ ${cans}こ`;if(jk)t+=`\nビアジョッキ ${jk}こ!`;return{t,n:fs.length,cans}}
/* ---------- たまいれの ように かぞえる ---------- */
const SLOT=i=>[34+(i%5)*58,i<5?28:66];
const toScr=s=>[150+(s.x-150)*.62,205+(s.y-150)*.62];
function startCount(){if(CNT)return;st='idle';cur=null;openBucket(false);
 CNT={t0:performance.now()+900,gap:780,dur:520,land:-1,done:false,sum:summary()};$('bkT').textContent='かぞえるよ!';$('bkc2').textContent='';$('bkt').textContent='ひとつずつ だして いくよ';$('bkx').textContent='とばす';sfx.reveal(1)}
function countFrame(g,now){const C=CNT;
 for(let i=0;i<10;i++){const [X,Y]=SLOT(i);g.fillStyle='#0003';g.beginPath();g.ellipse(X,Y+4,24,12,0,0,7);g.fill();g.strokeStyle='#ffffff55';g.setLineDash([3,3]);g.beginPath();g.ellipse(X,Y,24,14,0,0,7);g.stroke();g.setLineDash([])}
 if(C.skip&&!C.done){SW.forEach((s,i)=>{s.taken=1;s.landed=1});C.land=SW.length-1;C.skip=0;C.fin=now}
 SW.forEach((s,i)=>{const st0=C.t0+i*C.gap;if(now<st0&&!s.landed)return;
  if(!s.taken){s.taken=1;s.from=toScr(s);sfx.toss()}
  const k=s.landed?1:Math.min(1,(now-st0)/C.dur),[X,Y]=SLOT(i),f=s.from||[X,Y];
  const px2=f[0]+(X-f[0])*k,py2=f[1]+(Y-f[1])*k-Math.sin(Math.PI*k)*70;
  if(k>=1&&!s.landed){s.landed=1;C.land=i;const o=s.o,F=FISH[o.fi];$('bkc2').textContent=`${i+1}!`;$('bkc2').className='';void $('bkc2').offsetWidth;$('bkc2').className='pop';
   $('bkt').textContent=`${o.sc>=0?SIZE[o.sc]:''}${F.n}${o.cm?' '+o.cm+'cm':''}`;sfx.count(i);if(i===SW.length-1)C.fin=now}
  g.save();g.translate(px2,py2);g.scale(.8,.8);g.translate(-px2,-py2);
  const tmp=Object.assign({},s,{x:px2,y:py2,a:s.fish?0:s.a,L:s.fish?Math.min(s.L,26):0});s.fish?drawSwimmer(g,tmp,now):drawItem(g,tmp);g.restore()});
 if(C.fin&&!C.done&&now-C.fin>1100){C.done=true;finishCount()}}
function finishCount(){const S=CNT.sum;HOME.push(...BK);BK=[];persist();updBk();renderZukan();
 sfx.reveal(3);$('bkT').textContent='ぜんぶで '+SW.length+'こ!';$('bkc2').textContent='';$('bkt').textContent='ずかんに のりました';$('bkx').textContent='とじる';
 setTimeout(()=>{closeBucket();CNT=null;
  $('endT').textContent='きょうの つりは おしまい';
  $('endS').textContent=S.t+'\n\n'+goodText()+'\nほんものの あかとうだいも おなじ しおです\nまた きてね';
  $('endB').innerHTML='<button class="main" data-k="back">マップに もどる</button>';$('endv').classList.add('on');if(mode==='fish')enterMap();tick()},1600)}
function goodText(){const T=tideNow(),H=goodH();if(!H)return '';const d=JT(H.t);
 if(T.nearH)return `いまは フィーバータイム!\nまんちょう ${hmJ(H.t)}${H.ap?' (めやす)':''} の まえご は カードが キラキラ`;
 return `つぎの フィーバータイムは\n${d.getMonth()+1}がつ${d.getDate()}にち ${hmJ(H.t-90*6e4)}〜${hmJ(H.t+90*6e4)}\n(まんちょう ${hmJ(H.t)}${H.ap?' めやす':''}) カードが ぜんぶ キラキラに なるよ`}
function nextAim(){const T=tideNow(),h=T.nh,d=JT(h.t),mm=Math.round((h.t-Date.now())/6e4);
 return `つぎの ねらいめは まんちょう\n${d.getMonth()+1}がつ${d.getDate()}にち ${hmJ(h.t)}${h.ap?' (めやす)':''}\nあと ${Math.floor(mm/60)}じかん${mm%60}ふん  ${T.nm}`}
function openEnd(full){const S=summary();$('endT').textContent=full?'バケツが いっぱい!':'きょうは おしまい?';
 $('endS').textContent=S.t+'\n\n'+nextAim()+'\n\nうみに ながしますか?\nもって かえりますか?';
 $('endB').innerHTML=`<button class="main" data-k="rel">うみに ながす</button><button class="sub" data-k="home">もって かえる</button>${full?'':'<button class="sub" data-k="no">まだ つる</button>'}`;
 $('endv').classList.add('on');sfx.reveal(1)}
$('endB').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;sfx.pon();
 if(k==='back'){$('endv').classList.remove('on');return}
 if(k==='no'){$('endv').classList.remove('on');return}
 if(k==='again'){BK=[];persist();updBk();renderZukan();$('endv').classList.remove('on');closeBucket();if(mode==='fish')enterMap();return}
 const S=summary();$('endv').classList.remove('on');
 const finish=msg=>{$('endT').textContent='きょうの つりは おしまい';$('endS').textContent=msg+'\n\n'+nextAim()+'\nほんものの あかとうだいも おなじ しおです';$('endB').innerHTML='<button class="main" data-k="again">また つりに いく</button>';$('endv').classList.add('on');renderZukan()};
 if(k==='rel'){REL+=S.n;HOME.push(...BK.filter(o=>!isFish(o)));persist();openBucket(true);sfx.splash();
  setTimeout(()=>{closeBucket();finish(`${S.n}ひき うみに かえしました${S.cans?`\nあきかんは ${S.cans}こ もちかえって すてました`:''}\nまたね`)},2400)}
 else{HOME.push(...BK);persist();finish(`${S.n}ひき いえに もって かえりました\nずかんに のりました${S.cans?`\nあきかんも ${S.cans}こ もちかえりました`:''}`)}});
/* ずかん */
function renderZukan(){const el=$('zk');
 el.innerHTML=FISH.map((f,i)=>{const got=HOME.filter(o=>o.fi===i);return got.length?`<button data-i="${i}">${got.some(o=>o.fv)?'<i class="kr">キラ</i>':''}${f.img?`<img src="${f.img}" alt="">`:`<canvas width="64" height="40"></canvas>`}<span>${f.n}</span><small>${got.length}${f.r>=1&&f.id!=='jokki'?'ひき':'こ'}${f.cm?' さいだい'+Math.max(...got.map(o=>o.cm))+'cm':''}</small></button>`
  :`<button disabled><span style="font-size:22px">？</span><span>？？？</span><small>No.${String(i+1).padStart(3,'0')}</small></button>`}).join('');
 el.querySelectorAll('button[data-i]').forEach(b=>{const i=+b.dataset.i,c=b.querySelector('canvas'),best=HOME.filter(o=>o.fi===i).sort((a,b)=>((b.fv||0)-(a.fv||0))*1000+(b.cm||0)-(a.cm||0))[0];if(c)art(c,best,true)});
 $('rel').textContent=REL?`うみに かえした さかな ${REL}ひき`:''}
$('zk').addEventListener('click',e=>{const b=e.target.closest('button[data-i]');if(!b)return;const i=+b.dataset.i;const best=HOME.filter(o=>o.fi===i).sort((a,b)=>((b.fv||0)-(a.fv||0))*1000+(b.cm||0)-(a.cm||0))[0];if(best)showCard(best,true)});
/* ---------- 画面切り替え ---------- */
function say(s){$('msg').textContent=s}
function setBtn(){const a=$('act');a.classList.toggle('pull',mode==='fish'&&st==='bite');a.disabled=false;
 if(mode==='map'){if(route.length){a.textContent='いどうちゅう…';a.disabled=true}else if(here)a.textContent='ここで つる';else a.textContent='ポイントを タップ',a.disabled=true}
 else{a.textContent=st==='bite'?'ひく!':st==='idle'?'なげる':st==='hook'?'とりこみちゅう…':'まってる…';a.disabled=st==='hook'}
 $('back').hidden=mode!=='fish';$('place').textContent=mode==='map'?'あかとうだい マップ':PTS[pt].n}
function enterFish(){if(!here)return;sfx.pon();mode='fish';pt=here;st='idle';cur=null;$('sheet').classList.remove('on');renderPins();say('うみを タップして なげよう');setBtn();tick()}
function enterMap(){mode='map';st='idle';cur=null;say('つりばしょを タップして えらぼう');renderPins();arrive();tick()}
$('act').onclick=()=>{if(mode==='map'){enterFish();return}
 if(st==='bite')pull();else if(st==='idle')cast([20+Math.random()*60,225+Math.random()*50])};
$('back').onclick=enterMap;
cv.addEventListener('pointerdown',e=>{if(mode!=='fish')return;const r=cv.getBoundingClientRect(),p=[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];
 if(st==='bite'){pull();return}if(canCast(p))cast([Math.max(6,Math.min(W-6,p[0])),Math.min(H-8,p[1])])});

function untilMorning(){const d=new Date(),t=new Date(d);t.setHours(5,0,0,0);if(t<=d)t.setDate(t.getDate()+1);const mm=Math.round((t-d)/60000);return `${Math.floor(mm/60)}じかん${mm%60}ふん`}
const WD=['にち','げつ','か','すい','もく','きん','ど'];
function tick(){const d=JT(),k=bandNow();

 setBtn();$('clock').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');
 $('date').textContent=`${d.getMonth()+1}/${d.getDate()}(${WD[d.getDay()]})`;$('bandName').textContent=BANDS[k].n;
 const TD=tideNow(),nx=TD.n,tt=todayTides();
 $('tideSt').textContent=`${TD.nm} ${TD.st} つぎの ${nx.k==='H'?'まんちょう':'かんちょう'} ${hmJ(nx.t)}`;
 $('tides').textContent=`きょうの まんちょう ${tt.H.join(' ')}  かんちょう ${tt.L.join(' ')}${tt.ap?' (めやす)':''}`;
 const h=[],GH=goodH();if(TD.nearH)h.push(`フィーバータイム! つれた カードが ぜんぶ キラキラ ${hmJ(GH.t+90*6e4)}まで`);else if(GH)h.push(`つぎの フィーバータイムは ${hmJ(GH.t-90*6e4)}ごろから カードが キラキラに なるよ`);if(mode==='fish'){if(BANDS[k].hint)h.push(BANDS[k].hint);if(TD.nearL)h.push('かんちょう ごみが みえやすい');if(WX.rain)h.push('あめ ボラが よってくる')}
 $('boost').innerHTML=h.join('<br>')}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 document.querySelectorAll('.tabs button').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on)});
 ['zk','td','hw'].forEach(t=>$('tab-'+t).hidden=b.dataset.t!==t)});
