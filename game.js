const $=s=>document.querySelector(s),cv=$('#c'),g=cv.getContext('2d'),H=540;
let SV={best:0,coins:0,acc:[],eq:[],music:1,fx:1};
try{Object.assign(SV,JSON.parse(localStorage.getItem('candyland2')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('candyland2',JSON.stringify(SV))}catch(e){}};
const FSRC='assets/face.jpg';const FACE=new Image();let FACEOK=0;FACE.onload=()=>FACEOK=1;FACE.src=FSRC;document.querySelectorAll('.fimg').forEach(i=>i.src=FSRC);
const PAL=['#ff5fa8','#7ad7ff','#ffd24d','#9b7bff','#4fd69c'];
const ACC=[{id:'bow',n:'Pink Bow',e:'🎀'},{id:'crown',n:'Golden Crown',e:'👑'},{id:'shades',n:'Heart Pin',e:'💖'},{id:'wings',n:'Fairy Wings',e:'🦋'},{id:'cape',n:'Candy Cape',e:'✨'}];
/* ---------- audio ---------- */
let AC;const ac=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume()};
function tone(f,d,ty='sine',v=.12,w=0,sl=0){if(!AC)return;const t=AC.currentTime+w,o=AC.createOscillator(),n=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(f*sl,t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n).connect(AC.destination);o.start(t);o.stop(t+d+.05)}
const seq=(a,ty='triangle',gap=.08,v=.12)=>a.forEach((f,i)=>tone(f,.2,ty,v,i*gap));
const FX={click:()=>tone(700,.07,'sine',.1),jump:()=>tone(360,.2,'square',.05,0,2.2),n:()=>seq([988,1319],'triangle',.06),s:()=>seq([784,988,1175],'triangle',.06),g:()=>seq([880,1109,1319,1760],'triangle',.06),'*':()=>seq([1047,1319,1568],'sine',.07),stomp:()=>tone(300,.15,'square',.08,0,.4),hurt:()=>tone(260,.4,'sawtooth',.09,0,.4),win:()=>seq([523,659,784,1047,1319],'triangle',.12,.15),chest:()=>seq([523,659,784,1047,784,1047,1319,1568],'triangle',.09,.14),boom:()=>{tone(120,.4,'sawtooth',.06,0,.3);tone(1500,.3,'sine',.05,.05,.5)},over:()=>seq([392,330,262,196],'sawtooth',.18,.07)};
const sfx=n=>{if(SV.fx&&AC&&FX[n])FX[n]()};
const CH=[[261,329,392],[220,261,329],[174,220,261],[196,247,293]];let mi=0;
setInterval(()=>{if(!SV.music||!AC||AC.state!=='running'||st==='menu'&&0)return;const c=CH[(mi>>3)&3],k=mi&7;tone(c[[0,1,2,1,2,1,2,1][k]]*2,.4,'triangle',.04);if(k==0)tone(c[0]/2,1.4,'sine',.07);if(k==0||k==3||k==6)tone(c[2]*(k==3?4:3),.5,'sine',.025,.02);mi++},250);
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h)};
const ci=(x,y,r)=>{g.moveTo(x+r,y);g.arc(x,y,r,0,7)};
FX.swish=()=>tone(520,.09,'sine',.05,0,1.7);
function cloud(x,y,s,a=.85){g.fillStyle=`rgba(255,255,255,${a})`;g.beginPath();ci(x,y,22*s);ci(x+26*s,y-10*s,28*s);ci(x+56*s,y,22*s);ci(x+28*s,y+6*s,22*s);g.fill()}
function lolly(x,y,r,c){g.fillStyle='#fff';g.fillRect(x-4,y-r*2.4,8,r*2.5);g.fillStyle=c;g.beginPath();g.arc(x,y-r*2.4,r,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=r/5;g.beginPath();for(let a=0;a<12;a+=.3){const q=r*a/12;g.lineTo(x+Math.cos(a)*q,y-r*2.4+Math.sin(a)*q)}g.stroke()}
function star(r){g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.45:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill()}
function castle(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const b=(bx,w,h,c)=>{g.fillStyle=c;g.fillRect(bx,-h,w,h)},cone=(cx,top,w,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(cx-w,top);g.lineTo(cx,top-60);g.lineTo(cx+w,top);g.fill()};
 b(-100,200,150,'#fff0fb');b(-150,50,210,'#e9f4ff');b(100,50,210,'#e9f4ff');b(-35,70,260,'#fff6d9');cone(-125,-210,36,'#ff8fc8');cone(125,-210,36,'#ff8fc8');cone(0,-260,48,'#b27bff');
 g.fillStyle='#ffd24d';g.fillRect(-1,-340,3,40);g.fillRect(2,-340,22,12);g.fillStyle='#ffd966';for(const[wx,wy]of[[-125,-150],[125,-150],[0,-200],[-60,-100],[60,-100]]){g.beginPath();g.arc(wx,wy,8,Math.PI,0);g.fillRect(wx-8,wy,16,16);g.fill()}
 g.fillStyle='#ff9ccd';g.beginPath();g.arc(0,0,22,Math.PI,0);g.fill();g.restore()}

const LW=150,Z0=400,ZM=1800,WN=['Candy Garden','Chocolate River','Marshmallow Clouds','Donut Mountains','Ice Cream Castle'],SKYS=[['#9fe3ff','#ffe3f3'],['#ffd9b8','#ffeef5'],['#b8c8ff','#ffd1ea'],['#ffe0a8','#ffc4e1'],['#a9d8ff','#f3d6ff']],ROAD=['#ffb8d6','#7b4a32','#f6f1ff','#e8a95f','#bfe4ff'],SIDE=['#bff5dc','#d9aa88','#ffd1ea','#ffc4e1','#e6d4ff'];
let st='menu',cx=480,vw=960,hz=184,Yb=486,T=0,R,O=[],D=[],PT=[],FW=[],HT=[],dist=0,pts=0,candies=0,lives=3,v=9,zacc=0,gap=900,dacc=0,shake=0,wld=0,cc=0,jb=0,tz=0;
const Yf=s=>hz+(Yb-hz)*s,sf=z=>Z0/(Z0+z),score=()=>Math.floor(dist)+pts;
function start(){ac();R={lane:0,x:0,y:0,vy:0,sl:0,ph:0,inv:0,hurt:0,sq:0,cheer:0};O=[];D=[];PT=[];dist=0;pts=0;candies=0;lives=3;v=9;zacc=0;gap=900;dacc=0;wld=0;cc=0;jb=0;tz=0;
 for(let z=300;z<ZM;z+=240)deco(z);$('#menu').classList.add('hide');close();$('#hud').classList.remove('hide');if(matchMedia('(pointer:coarse)').matches||'ontouchstart'in window)$('#tc').classList.remove('hide');banner(WN[0]);st='play'}
function banner(t){const b=$('#bn');b.textContent=t;b.classList.remove('show');void b.offsetWidth;b.classList.add('show')}
function deco(z){D.push({sd:Math.random()<.5?-1:1,z,k:Math.random()*5|0,x:LW*2.7+Math.random()*130})}
function line(l,z,n=5){for(let k=0;k<n;k++){O.push({l:l-1,z:z+k*90,t:cc%7==6?'g':cc%3==2?'s':'n',h:0,ph:cc++})}}
function row(z){const r=Math.random(),f=Math.random()*3|0;
 if(r<.6){for(let l=0;l<3;l++){if(l==f){line(l,z);continue}if(Math.random()<.85){const t=v>12&&Math.random()<.35?'t':Math.random()<.5?'b':'h';O.push({l:l-1,z,t,h:0});if(t==='b')for(let k=-1;k<=1;k++)O.push({l:l-1,z:z+k*70,t:'n',h:[45,95,45][k+1],ph:cc++})}}}
 else if(r<.85)line(f,z,8);else{O.push({l:f-1,z,t:'b',h:0});for(let k=-2;k<=2;k++)O.push({l:f-1,z:z+k*70,t:'n',h:[40,80,100,80,40][k+2],ph:cc++})}
 if(Math.random()<.06)O.push({l:f-1,z:z+500,t:'x',h:0})}
function act(k){if(st!=='play')return;const r=R;if(k==='L'&&r.lane>-1){r.lane--;sfx('swish')}else if(k==='R'&&r.lane<1){r.lane++;sfx('swish')}else if(k==='J'){if(r.y<=.5){r.vy=15.5;r.sl=0;sfx('jump')}else jb=9}else if(k==='S'){if(r.y>.5)r.vy=-20;else if(r.sl<=0){r.sl=42;sfx('swish')}}}
function sp(x,y,c,n=10){for(let i=0;i<n;i++){const a=Math.random()*6.3,s=1+Math.random()*4;PT.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.5,l:35,c,r:2+Math.random()*3})}}
const tx=(x,y,t,c='#ffe066')=>PT.push({x,y,vx:0,vy:-1.4,l:45,t,c});
function crash(){lives--;R.inv=100;R.hurt=40;shake=14;sfx('hurt');if(lives<=0)over()}
function over(){st='dead';SV.best=Math.max(SV.best,score());SV.coins+=candies;save();sfx('over');modal(`<img class="av" style="width:90px" src="${FSRC}"><h2>Oh no! 💔</h2><p>Score: <b>${score()}</b> · Best: <b>${SV.best}</b><br>Distance: ${Math.floor(dist)}m · Candies: ${candies}</p><button class="btn" data-a="play">🔄 Run Again</button><button class="btn b" data-a="menu">🏠 Menu</button>`)}
function final(){st='final';FW=[];HT=[];SV.best=Math.max(SV.best,score());SV.coins+=candies;save();modal(`<div style="font-size:44px;margin-bottom:-20px;animation:bob 1.6s infinite">👑</div><img class="av" style="width:150px" src="${FSRC}"><h2>Congratulations, Candy Princess! 🍭</h2><p>You completed your magical adventure!</p><p>You deserve a world full of happiness, sweetness, and beautiful surprises. ❤️</p><p>Final score: <b>${score()}</b></p><button class="btn big" data-a="play">🔁 Play Again</button>`);$('#hud').classList.add('hide');$('#tc').classList.add('hide');sfx('win')}
function collect(o){o.got=1;const s=sf(o.z),X=cx+o.l*LW*s,Y=Yf(s)-(o.h+30)*s;
 if(o.t==='x'){const a=ACC.find(a=>!SV.acc.includes(a.id));pts+=100;if(a){SV.acc.push(a.id);SV.eq.push(a.id)}save();sfx('chest');st='chest';modal(`<div class="rays"></div><h2>Secret Treasure! 🎁</h2><div class="prize">${a?a.e:'💰'}</div><p>${a?'You unlocked <b>'+a.n+'</b>!':'Bonus candy!'}<br>+100 points</p><button class="btn m" data-a="resume">Yay! ✨</button>`);return}
 const val={n:10,s:25,g:50}[o.t];pts+=val;candies++;sfx(o.t);if(o.t=='g')R.cheer=30;sp(X,Y,o.t==='g'?'#ffd24d':PAL[(o.ph||0)%5],o.t==='g'?16:9);tx(X,Y-14,'+'+val)}
function update(){T++;
 if(st==='final'){if(T%22==0){const x=150+Math.random()*(vw-300),y=60+Math.random()*180,h=Math.random()*360;sfx('boom');for(let i=0;i<46;i++){const a=i/46*6.28,s=2+Math.random()*3;FW.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:80,c:`hsl(${h+i*3},100%,65%)`})}}
  if(T%14==0)HT.push({x:Math.random()*vw,y:H+20,s:14+Math.random()*18,v:.6+Math.random(),e:['❤️','⭐','💖','✨'][T%4]});
  FW.forEach(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=.05;f.vx*=.99;f.l--});FW=FW.filter(f=>f.l>0);HT.forEach(h=>h.y-=h.v);HT=HT.filter(h=>h.y>-30);return}
 if(st!=='play')return;const r=R;v=9+Math.min(dist/130,11);dist+=v*.035;tz+=v;
 const w=Math.floor(dist/400);if(w!==wld){if(w>=5){final();return}wld=w;banner(WN[w]);sfx('win')}
 zacc+=v;if(zacc>=gap){zacc=0;gap=v*48+260;row(ZM)}dacc+=v;if(dacc>=240){dacc=0;deco(ZM)}
 r.x+=(r.lane*LW-r.x)*.24;r.y+=r.vy;r.vy-=.95;if(r.y<=0){if(r.vy<-9)r.sq=8;r.y=0;r.vy=0;if(jb>0){jb=0;r.vy=15.5;sfx('jump')}}if(jb>0)jb--;
 r.ph+=.28+(v-9)*.012;if(r.sl>0)r.sl--;if(r.sq>0)r.sq--;if(r.inv>0)r.inv--;if(r.hurt>0)r.hurt--;if(r.cheer>0)r.cheer--;if(shake>0)shake--;
 for(const o of O){o.z-=v;if(o.got||o.hit||o.z>45||o.z<-45)continue;const dx=Math.abs(r.x-o.l*LW);
  if('nsg*x'.includes(o.t)){if(dx<LW*.5&&Math.abs(o.h+18-(r.y+(r.sl>0?18:30)))<52)collect(o);if(st!=='play')return}
  else if(dx<LW*.42&&r.inv<=0&&(o.t==='t'||o.t==='b'&&r.y<48||o.t==='h'&&r.sl<=0&&r.y<90)){o.hit=1;crash();if(st!=='play')return}}
 O=O.filter(o=>o.z>-130&&!o.got);D.forEach(d=>d.z-=v);D=D.filter(d=>d.z>-150);
 PT.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.vy+=.12;q.l--});PT=PT.filter(q=>q.l>0);
 const s=(a,b)=>{const e=$(a);if(e.textContent!==b)e.textContent=b};s('#hs','⭐ '+score());s('#hc','🍬 '+candies);s('#hr','📏 '+Math.floor(dist)+'m');s('#hl','❤️'.repeat(Math.max(0,lives))||'💔');s('#hn','World '+(w+1));$('#bi').style.width=Math.min(100,dist/20)+'%'}
/* ---------- drawing ---------- */
function quad(x1,x2,z1,z2,c){const a=sf(z1),b=sf(z2);g.fillStyle=c;g.beginPath();g.moveTo(cx+x1*a,Yf(a));g.lineTo(cx+x2*a,Yf(a));g.lineTo(cx+x2*b,Yf(b));g.lineTo(cx+x1*b,Yf(b));g.fill()}
function drawCandy(o){const t=o.t;g.translate(0,-o.h-18+Math.sin(T*.08+o.z*.01)*4);const hg=g.createRadialGradient(0,0,2,0,0,32);hg.addColorStop(0,'rgba(255,255,255,.65)');hg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hg;g.beginPath();g.arc(0,0,32,0,7);g.fill();g.scale(1.3,1.3);
 if(t==='n'){g.fillStyle=PAL[o.ph%5];g.beginPath();g.moveTo(-19,-8);g.lineTo(-8,0);g.lineTo(-19,8);g.moveTo(19,-8);g.lineTo(8,0);g.lineTo(19,8);g.fill();g.beginPath();g.arc(0,0,11,0,7);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.arc(-4,-4,4,0,7);g.fill()}
 else if(t==='s'){g.rotate(Math.sin(T*.05)*.25);lolly(0,26,11,'#b27bff')}
 else if(t==='g'){g.shadowColor='#ffe066';g.shadowBlur=18;g.fillStyle='#ffd24d';g.beginPath();g.arc(0,0,14,0,7);g.fill();g.shadowBlur=0;g.strokeStyle='#ffb300';g.lineWidth=3;g.beginPath();g.arc(0,0,9,0,7);g.stroke()}
 else{g.shadowColor='#ffe066';g.shadowBlur=16;g.fillStyle='#c0763a';rr(-24,-6,48,30,6);g.fill();g.fillStyle='#e29a55';g.beginPath();g.arc(0,-6,24,Math.PI,0);g.fill();g.shadowBlur=0;g.fillStyle='#ffd24d';g.fillRect(-4,-8,8,12);g.fillRect(-24,2,48,4)}}
function obj(o){const s=sf(o.z);if(s<.17||o.got)return;g.save();g.globalAlpha=Math.min(1,(s-.17)*7);g.translate(cx+o.l*LW*s,Yf(s));g.scale(s,s);const t=o.t;
 if('nsgx'.includes(t)){g.fillStyle='rgba(90,30,110,.18)';g.beginPath();g.ellipse(0,0,22,6,0,0,7);g.fill();drawCandy(o)}
 else{g.fillStyle='rgba(90,30,110,.22)';g.beginPath();g.ellipse(0,2,t==='t'?70:62,12,0,0,7);g.fill();
  if(t==='b'){for(const q of[-1,1]){g.fillStyle='#fff';g.fillRect(q*40-6,-50,12,50);g.fillStyle='#ff4d6d';for(let i=0;i<50;i+=20)g.fillRect(q*40-6,-50+i,12,10)}g.fillStyle='#ff8fc8';rr(-50,-42,100,14,6);g.fill();g.fillStyle='#fff';for(let i=-40;i<40;i+=24)g.fillRect(i,-42,10,14)}
  else if(t==='h'){for(const q of[-1,1]){g.fillStyle='#fff';g.fillRect(q*58-6,-84,12,84);g.fillStyle='#ff4d6d';for(let i=0;i<84;i+=24)g.fillRect(q*58-6,-84+i,12,12)}for(let i=0;i<4;i++){g.fillStyle=PAL[i];g.fillRect(-66+i*33,-84,33,28)}g.strokeStyle='#fff';g.lineWidth=3;rr(-66,-84,132,28,6);g.stroke()}
  else{const gr=g.createLinearGradient(0,-108,0,0);gr.addColorStop(0,'#ffb3d9');gr.addColorStop(1,'#ff5fa8');g.fillStyle=gr;rr(-62,-108,124,108,12);g.fill();g.fillStyle='#ffd24d';g.fillRect(-62,-58,124,8);g.fillStyle='#fff';rr(-66,-114,132,22,11);g.fill();for(let i=0;i<5;i++){g.beginPath();g.ellipse(-52+i*26,-92,9,12,0,0,7);g.fill()}g.fillStyle='#ff2d55';g.beginPath();ci(0,-124,9);g.fill();g.strokeStyle='#4fd69c';g.lineWidth=3;g.beginPath();g.moveTo(0,-133);g.quadraticCurveTo(8,-142,16,-140);g.stroke()}}
 g.restore()}
function decoDraw(d){const s=sf(d.z);if(s<.17)return;const w=Math.min(wld,4),k=d.k;g.save();g.globalAlpha=Math.min(1,(s-.17)*7);g.translate(cx+d.sd*d.x*s,Yf(s));g.scale(s*1.6,s*1.6);
 if(w==0)lolly(0,0,22+k*2,PAL[k]);
 else if(w==1){g.fillStyle='#fff';g.fillRect(-6,-90,12,90);g.fillStyle='#ff4d6d';for(let i=0;i<90;i+=24)g.fillRect(-6,-90+i,12,12);g.strokeStyle='#ff4d6d';g.lineWidth=12;g.beginPath();g.arc(-14,-90,14,Math.PI,Math.PI*2);g.stroke()}
 else if(w==2){g.fillStyle='#fff';g.beginPath();ci(0,-18,22);ci(0,-52,18);ci(0,-78,13);g.fill();g.fillStyle='#ffb3d9';g.beginPath();ci(-6,-54,3);ci(6,-20,3);g.fill()}
 else if(w==3){g.fillStyle='#f0b46c';g.beginPath();g.arc(0,-40,38,0,7);g.fill();g.fillStyle=PAL[k];g.beginPath();g.arc(0,-40,32,Math.PI*1.1,Math.PI*1.9);g.lineTo(0,-40);g.fill();g.fillStyle=SIDE[3];g.beginPath();g.arc(0,-40,11,0,7);g.fill()}
 else{g.fillStyle='#e8a95f';g.beginPath();g.moveTo(-18,-50);g.lineTo(18,-50);g.lineTo(0,0);g.fill();g.fillStyle=PAL[k];g.beginPath();ci(0,-62,24);g.fill();g.fillStyle='#fff';g.beginPath();ci(-8,-70,6);g.fill();g.fillStyle='#ff2d55';g.beginPath();ci(0,-90,6);g.fill()}
 g.restore()}
function drawR(){const r=R;if(r.inv>0&&T%6<3)return;const t=T,k=1.4,air=r.y>3,sl=r.sl>0,ph=r.ph,eq=id=>SV.eq.includes(id)&&SV.acc.includes(id),bob=air?0:Math.abs(Math.sin(ph))*-3,L1=Math.sin(ph)*(air?0:9),lift=air?6:0,OL='rgba(110,45,125,.45)';
 g.fillStyle='rgba(90,30,110,'+(.3-Math.min(.2,r.y/600))+')';g.beginPath();g.ellipse(cx+r.x,Yb+2,32-r.y*.08,8,0,0,7);g.fill();
 g.save();g.translate(cx+r.x,Yb-r.y);g.rotate((r.lane*LW-r.x)*.0016+(sl?-.28:0));g.scale(k*(r.sq>0?1.08:1),k*(sl?.62:r.sq>0?.92:1));g.translate(0,bob);
 const au=g.createRadialGradient(0,-32,5,0,-32,48);au.addColorStop(0,r.cheer>0?'rgba(255,230,120,.7)':'rgba(255,170,220,.35)');au.addColorStop(1,'rgba(255,170,220,0)');g.fillStyle=au;g.beginPath();g.arc(0,-32,48,0,7);g.fill();
 if(eq('wings')){const f=Math.sin(t*.25)*5;g.fillStyle='rgba(200,240,255,.9)';g.strokeStyle='#fff';g.lineWidth=1.5;for(const q of[-1,1]){g.beginPath();g.ellipse(q*24,-34,9+f*.5,24,q*.5,0,7);g.fill();g.stroke()}}
 if(eq('cape')){g.fillStyle='#ff6fb8';g.beginPath();g.moveTo(-14,-30);g.lineTo(14,-30);g.lineTo(20+Math.sin(t*.2)*3,-2);g.lineTo(-20-Math.sin(t*.2)*3,-2);g.fill()}
 const hg=g.createLinearGradient(0,-62,0,-10);hg.addColorStop(0,'#4a2c26');hg.addColorStop(1,'#1d1214');g.fillStyle=hg;g.beginPath();g.moveTo(-20,-52);g.bezierCurveTo(-31,-40,-29,-22-lift,-23,-9-lift);g.lineTo(23,-9-lift);g.bezierCurveTo(29,-22-lift,31,-40,20,-52);g.fill();
 g.lineCap='round';g.lineWidth=5.5;g.strokeStyle='#ffd9c2';const a=air?5:Math.max(0,L1)*.5,b=air?3:Math.max(0,-L1)*.5;g.beginPath();g.moveTo(-5,-9);g.lineTo(-5,-3-a);g.moveTo(5,-9);g.lineTo(5,-3-b);g.stroke();
 for(const[fx,fy]of[[-5,-3-a],[5,-3-b]]){g.fillStyle='#fff';g.beginPath();g.ellipse(fx,fy+1,7,4.2,0,0,7);g.fill();g.lineWidth=1.2;g.strokeStyle=OL;g.stroke();g.fillStyle='#ff7eb6';g.fillRect(fx-6,fy+2.6,12,1.8)}
 const sg=g.createLinearGradient(0,-20,0,-4);sg.addColorStop(0,'#ff8fc8');sg.addColorStop(1,'#b27bff');g.fillStyle=sg;g.beginPath();g.moveTo(-9,-19);g.lineTo(9,-19);g.lineTo(18,-6);g.quadraticCurveTo(0,0,-18,-6);g.closePath();g.fill();g.strokeStyle=OL;g.lineWidth=1.4;g.stroke();
 g.fillStyle='rgba(255,255,255,.8)';g.beginPath();ci(-8,-10,1.8);ci(0,-8,1.8);ci(8,-10,1.8);ci(-3,-14,1.6);ci(5,-15,1.6);g.fill();g.fillStyle='#fff';rr(-9,-29,18,12,5);g.fill();g.stroke();g.fillStyle='#ffd24d';g.fillRect(-9.5,-19,19,3);
 const arm=(x0,hx,hy,w)=>{const mx=x0+(hx-x0)*.42,my=-25+(hy+25)*.42;g.lineWidth=5;g.strokeStyle='#ffd9c2';g.beginPath();g.moveTo(x0,-25);g.lineTo(hx,hy);g.stroke();g.lineWidth=7;g.strokeStyle='#fff';g.beginPath();g.moveTo(x0,-25);g.lineTo(mx,my);g.stroke();g.fillStyle='#ffd9c2';g.beginPath();ci(hx,hy,3.4);g.fill();if(w){g.lineWidth=2.4;g.strokeStyle='#ffd24d';g.beginPath();g.arc(x0+(hx-x0)*.8,-25+(hy+25)*.8,3.2,0,7);g.stroke()}};
 if(r.cheer>0){const w=Math.sin(t*.4)*3;arm(-9,-18,-44+w);arm(9,18,-44-w,1)}else if(air)arm(-9,-17,-32),arm(9,17,-32,1);else arm(-9,-16,-14+L1*.5),arm(9,16,-14-L1*.5,1);
 g.save();g.translate(0,-45);g.shadowColor='rgba(120,50,150,.4)';g.shadowBlur=8;g.fillStyle='#fff';g.beginPath();g.arc(0,0,21.5,0,7);g.fill();g.shadowBlur=0;
 g.save();g.beginPath();g.arc(0,0,19.5,0,7);g.clip();if(FACEOK)g.drawImage(FACE,-19.5,-19.5,39,39);else{g.fillStyle='#ffd9c2';g.fillRect(-20,-20,40,40)}if(r.hurt>0){g.fillStyle='rgba(255,70,90,.4)';g.fillRect(-20,-20,40,40)}g.restore();
 const rg=g.createLinearGradient(-20,-20,20,20);rg.addColorStop(0,'#ffb3dc');rg.addColorStop(1,'#ffd24d');g.lineWidth=2.5;g.strokeStyle=rg;g.beginPath();g.arc(0,0,21.5,0,7);g.stroke();g.restore();
 if(eq('bow')){g.fillStyle='#ff4d9a';g.beginPath();g.moveTo(-13,-60);g.lineTo(-23,-67);g.lineTo(-23,-54);g.moveTo(-13,-60);g.lineTo(-3,-67);g.lineTo(-3,-54);g.fill();g.fillStyle='#ffb3d9';g.beginPath();ci(-13,-60,3.2);g.fill()}
 if(eq('crown')){g.fillStyle='#ffd24d';g.beginPath();g.moveTo(-10,-63);g.lineTo(-12,-77);g.lineTo(-6,-70);g.lineTo(0,-80);g.lineTo(6,-70);g.lineTo(12,-77);g.lineTo(10,-63);g.fill();g.fillStyle='#ff4d6d';g.beginPath();ci(0,-69,2.2);g.fill()}
 if(eq('shades')){g.fillStyle='#ff4d9a';g.beginPath();g.moveTo(19,-52);g.bezierCurveTo(10,-62,26,-66,19,-57);g.bezierCurveTo(12,-66,28,-62,19,-52);g.fill()}
 if(r.cheer>0){g.fillStyle='#ffe066';for(let i=0;i<3;i++){g.save();g.translate(-22+i*22,-74+Math.sin(t*.2+i)*4);star(4.5);g.restore()}}
 g.restore()}
function drawFinal(){const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2b1055');gr.addColorStop(1,'#ff8fd0');g.fillStyle=gr;g.fillRect(-2000,-2000,5000,5000);g.fillStyle='#fff';for(let i=0;i<60;i++){g.globalAlpha=.4+.5*Math.sin(T*.05+i);g.fillRect((i*149)%vw,(i*83)%360,2,2)}g.globalAlpha=1;
 g.fillStyle='#4a2a78';g.beginPath();g.ellipse(vw/2,H+30,vw*.7,110,0,0,7);g.fill();castle(vw/2,H-60,1.15);
 for(const f of FW){g.globalAlpha=Math.min(1,f.l/40);g.fillStyle=f.c;g.beginPath();g.arc(f.x,f.y,2.5,0,7);g.fill()}g.globalAlpha=1;
 for(const h of HT){g.font=h.s+'px serif';g.fillText(h.e,h.x+Math.sin(h.y*.03)*12,h.y)}}

function draw(){const dpr=devicePixelRatio||1,ww=innerWidth,hh=innerHeight;if(cv.width!==(ww*dpr|0)||cv.height!==(hh*dpr|0)){cv.width=ww*dpr;cv.height=hh*dpr}
 vw=Math.max(640,Math.min(1400,ww/hh*H));const SC=Math.min(ww/vw,hh/H),ox=(ww-vw*SC)/2,oy=(hh-H*SC)/2;cx=vw/2;g.setTransform(1,0,0,1,0,0);
 if(st==='menu')return g.clearRect(0,0,cv.width,cv.height);
 const w=Math.min(wld,4),fin=st==='final',sk=g.createLinearGradient(0,0,0,cv.height);sk.addColorStop(0,fin?'#2b1055':SKYS[w][0]);sk.addColorStop(1,fin?'#ff8fd0':SKYS[w][1]);g.fillStyle=sk;g.fillRect(0,0,cv.width,cv.height);
 g.setTransform(SC*dpr,0,0,SC*dpr,ox*dpr,oy*dpr);if(fin){drawFinal();return}
 if(shake>0)g.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);
 const lg=g.createRadialGradient(vw*.8,70,0,vw*.8,70,420);lg.addColorStop(0,'rgba(255,255,235,.95)');lg.addColorStop(1,'rgba(255,255,235,0)');g.fillStyle=lg;g.fillRect(-300,0,vw+600,H);
 for(let i=0;i<4;i++)cloud(((i*330-tz*.03*(1+i%2))%(vw+400)+vw+400)%(vw+400)-150,40+i*26%90,1+i%2*.4);
 g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(-300,hz+4);for(let x=-300;x<=vw+300;x+=30)g.lineTo(x,hz-34-Math.sin(x*.012+tz*.0004)*20-Math.sin(x*.03)*8);g.lineTo(vw+300,hz+4);g.fill();
 if(w==4)castle(cx,hz+6,.7);
 const sd=g.createLinearGradient(0,hz,0,H+200);sd.addColorStop(0,SIDE[w]);sd.addColorStop(1,'#fff');g.fillStyle=sd;g.fillRect(-400,hz,vw+800,H+400);
 quad(-225,225,-90,40000,ROAD[w]);const off=tz%160;
 for(let i=-1;i<14;i++){const z1=Math.max(-90,i*160-off),z2=Math.max(-90,i*160-off+160);if(z2<=z1)continue;const ix=Math.floor(tz/160)+i;
  if(ix&1)quad(-225,225,z1,z2,'rgba(255,255,255,.13)');quad(225,258,z1,z2,ix&1?'#ff6fae':'#fff');quad(-258,-225,z1,z2,ix&1?'#ff6fae':'#fff');
  if(!(ix&1)){quad(-LW/2-3,-LW/2+3,z1,z2,'rgba(255,255,255,.75)');quad(LW/2-3,LW/2+3,z1,z2,'rgba(255,255,255,.75)')}}
 D.slice().sort((a,b)=>b.z-a.z).forEach(decoDraw);O.slice().sort((a,b)=>b.z-a.z).forEach(obj);
 const fg=g.createLinearGradient(0,hz-2,0,hz+140);fg.addColorStop(0,SKYS[w][1]);fg.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=fg;g.fillRect(-400,hz-2,vw+800,142);
 drawR();
 for(const q of PT){g.globalAlpha=Math.min(1,q.l/20);if(q.t){g.font='bold 24px Fredoka,sans-serif';g.fillStyle=q.c;g.strokeStyle='rgba(150,50,150,.6)';g.lineWidth=4;g.strokeText(q.t,q.x-14,q.y);g.fillText(q.t,q.x-14,q.y)}else{g.fillStyle=q.c;g.beginPath();g.arc(q.x,q.y,q.r,0,7);g.fill()}}g.globalAlpha=1;
 g.setTransform(1,0,0,1,0,0);const W2=cv.width,H2=cv.height,vg=g.createRadialGradient(W2/2,H2/2,Math.min(W2,H2)*.35,W2/2,H2/2,Math.max(W2,H2)*.75);vg.addColorStop(0,'rgba(255,200,240,0)');vg.addColorStop(1,'rgba(150,60,170,.3)');g.fillStyle=vg;g.fillRect(0,0,W2,H2)}
/* ---------- UI ---------- */
const M=$('#modal'),MC=$('#mc');function modal(h){MC.innerHTML=h;M.classList.remove('hide')}function close(){M.classList.add('hide')}
const A={close,play(){start()},
 ward(){modal(`<h2>Wardrobe 🎀</h2><p>Grab secret treasure chests while running to unlock outfits, then tap to wear!<br>Best score: <b>${SV.best}</b></p><div>${ACC.map(a=>`<button class="chip ${SV.acc.includes(a.id)?SV.eq.includes(a.id)?'on':'':'lk'}" data-a="eq" data-v="${a.id}" title="${a.n}">${a.e}</button>`).join('')}</div><button class="btn b" data-a="close">Back</button>`)},
 eq(id){const i=SV.eq.indexOf(id);i<0?SV.eq.push(id):SV.eq.splice(i,1);save();A.ward()},
 set(){modal(`<h2>⚙️ Settings</h2><button class="btn b" data-a="mus">🎵 Music: ${SV.music?'ON':'OFF'}</button><br><button class="btn b" data-a="fxt">✨ Effects: ${SV.fx?'ON':'OFF'}</button><br><button class="btn m" data-a="close">Done</button>`)},
 mus(){SV.music^=1;save();A.set()},fxt(){SV.fx^=1;save();A.set()},
 snd(){const o=SV.music||SV.fx;SV.music=SV.fx=o?0:1;save();$('#snd').textContent=o?'🔇':'🔊'},
 help(){modal(`<h2>How to Play ❓</h2><p>🏃‍♀️ Run through 5 candy worlds without stopping!<br>🖥️ <b>Switch lane:</b> ← → or A / D<br>⬆️ <b>Jump:</b> ↑ / W / Space · ⬇️ <b>Slide:</b> ↓ / S<br>📱 <b>Phone:</b> swipe or use the buttons<br>🍬 Candy +10 · 🍭 +25 · 🟡 Golden +50<br>🚧 Jump low fences, slide under gates, dodge cakes!<br>🎁 Rare chests unlock outfits</p><button class="btn m" data-a="close">Got it!</button>`)},
 pause(){if(st==='play'){st='pause';modal(`<h2>Paused ⏸</h2><button class="btn m" data-a="resume">▶ Resume</button><br><button class="btn" data-a="play">🔄 Restart</button><br><button class="btn b" data-a="menu">🏠 Menu</button>`)}},
 resume(){close();if(st==='pause'||st==='chest')st='play'},
 menu(){close();st='menu';$('#hud').classList.add('hide');$('#tc').classList.add('hide');$('#menu').classList.remove('hide')}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;ac();sfx('click');A[b.dataset.a]&&A[b.dataset.a](b.dataset.v)});
const km={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'J',KeyW:'J',Space:'J',ArrowDown:'S',KeyS:'S'};
addEventListener('keydown',e=>{ac();if(km[e.code]){if(st==='play')e.preventDefault();if(!e.repeat)act(km[e.code])}if((e.code==='KeyP'||e.code==='Escape')&&!e.repeat){st==='play'?A.pause():st==='pause'&&A.resume()}});
addEventListener('blur',()=>{if(st==='play')A.pause()});
[['#bl','L'],['#br','R'],['#bj','J'],['#bs','S']].forEach(([id,k])=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();ac();act(k)}));
let sx0,sy0;cv.addEventListener('pointerdown',e=>{ac();sx0=e.clientX;sy0=e.clientY});
cv.addEventListener('pointermove',e=>{if(sx0==null)return;const dx=e.clientX-sx0,dy=e.clientY-sy0;if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)){act(dx>0?'R':'L');sx0=e.clientX;sy0=e.clientY}else if(Math.abs(dy)>32){act(dy<0?'J':'S');sx0=e.clientX;sy0=e.clientY}});
['pointerup','pointercancel'].forEach(n=>cv.addEventListener(n,()=>sx0=null));
for(let i=0;i<24;i++){const s=document.createElement('span');s.className='fl';s.textContent=['🍭','🍬','⭐','🍩','🧁','🍫','✨','🍦'][i%8];s.style.cssText=`left:${Math.random()*96}%;font-size:${22+Math.random()*34}px;animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*14}s`;$('#menu').appendChild(s)}
$('#snd').textContent=SV.music||SV.fx?'🔊':'🔇';
let last=performance.now(),acc=0;
(function loop(n){acc+=Math.min(n-last,100);last=n;while(acc>=16.67){update();acc-=16.67}draw();requestAnimationFrame(loop)})(last);
