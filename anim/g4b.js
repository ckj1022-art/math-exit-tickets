(window.ANIM_PACK=window.ANIM_PACK||{}).g4b=(()=>{
let C=null,X=null,S_=1;const W=1920,H=1080;
const F='"Noto Sans TC","Noto Sans CJK TC","PingFang TC","Microsoft JhengHei",sans-serif';
const INK='#3b3552',CREAM='#fff8ec';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const sm=p=>{p=cl(p);return p*p*(3-2*p)};
const eo=p=>1-Math.pow(1-cl(p),3);
const back=p=>{p=cl(p);const c1=1.7,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)};
const pop=(t,t0,d=.5)=>t<t0?0:back((t-t0)/d);
const lerp=(a,b,p)=>a+(b-a)*p;
function rr(x,y,w,h,r){X.beginPath();X.moveTo(x+r,y);X.arcTo(x+w,y,x+w,y+h,r);X.arcTo(x+w,y+h,x,y+h,r);X.arcTo(x,y+h,x,y,r);X.arcTo(x,y,x+w,y,r);X.closePath()}
function T(s,x,y,size,col=INK,o={}){X.save();X.font=`${o.w||900} ${size}px ${F}`;X.textAlign=o.al||'left';X.textBaseline=o.bl||'alphabetic';
 if(o.st){X.lineJoin='round';X.lineWidth=o.st;X.strokeStyle=o.sc||'#fff';X.strokeText(s,x,y)}X.fillStyle=col;X.fillText(s,x,y);X.restore()}
/* 貼紙：先畫白邊+陰影，再畫本體 */
function sticker(path,fill,o={}){X.save();path();X.shadowColor='rgba(60,50,90,.18)';X.shadowBlur=18*S_;X.shadowOffsetY=6*S_;X.lineJoin='round';X.lineWidth=o.border||26;X.strokeStyle='#fff';X.stroke();X.restore();
 X.save();path();X.fillStyle=fill;X.fill();X.lineJoin='round';X.lineWidth=o.lw||6;X.strokeStyle=INK;X.stroke();X.restore()}
function card(x,y,w,h,col){X.save();rr(x,y,w,h,48);X.fillStyle=col;X.fill();X.restore()}
function pill(s,hl,x,y,size,o={}){X.save();X.font=`900 ${size}px ${F}`;const w1=X.measureText(s).width,w2=X.measureText(hl).width,pw=w1+w2+size*1.4;
 const sc=o.sc??1;X.translate(x,y);X.scale(sc,sc);rr(-pw/2,-size*.95,pw,size*1.9,size*.95);X.fillStyle=o.bg||'#2f2a3f';X.fill();
 X.textBaseline='middle';X.fillStyle='#fff';X.fillText(s,-pw/2+size*.7,2);X.fillStyle=o.hc||'#e9e27a';X.fillText(hl,-pw/2+size*.7+w1,2);X.restore()}

function bone(x,y,r,s=1){X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);const P=()=>{X.beginPath();[[-50,-14],[-50,14],[50,-14],[50,14]].forEach(([a,b])=>{X.moveTo(a+19,b);X.arc(a,b,19,0,7)});X.rect(-52,-12,104,24)};
 X.save();P();X.shadowColor='rgba(60,50,90,.18)';X.shadowBlur=12*S_;X.shadowOffsetY=4*S_;X.lineWidth=26;X.lineJoin='round';X.strokeStyle='#fff';X.stroke();X.restore();
 P();X.lineWidth=10;X.strokeStyle=INK;X.stroke();P();X.fillStyle='#f8f2e2';X.fill();X.restore()}
function star(x,y,s,r){X.save();X.translate(x,y);X.rotate(r);X.scale(s,s);sticker(()=>{X.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr_=i%2?22:50;X.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_)}X.closePath()},'#ffd84d',{border:14,lw:5});X.restore()}
/* ===== 通用引擎 ===== */
const PAL=[['#e6f0b9','#d2efe1','#ded6f5','#fde1c4'],['#fde1c4','#d6e9f7','#f9d6dc','#e6f0b9'],['#ded6f5','#fdf0c4','#d2efe1','#f9d6dc'],['#d6e9f7','#f9d6dc','#e6f0b9','#ded6f5']];
const RED='#e0486c',GRN='#3f8a4a',BLU='#4a7fc1',YEL='#ffd84d',MUT='#6b6485';
let V=null;
function tag(x,y,s,size=38,o={}){const sc=o.sc??1;if(sc<=0)return;X.save();X.font=`900 ${size}px ${F}`;const w=X.measureText(s).width+size*1.1;X.translate(x,y);X.scale(sc,sc);sticker(()=>rr(-w/2,-size*.9,w,size*1.8,size*.9),o.bg||'#fff',{border:o.border??12,lw:o.lw??5});T(s,0,size*.36,size,o.col||INK,{al:'center'});X.restore()}
function bub(x,y,s,t0,t,col=RED){const s_=pop(t,t0);if(s_>0)tag(x,y,s,36,{sc:s_,col})}
function dpill(x,y,s,t0,t,size=40){const k=pop(t,t0);if(k<=0)return;X.save();X.font=`900 ${size}px ${F}`;const w=X.measureText(s).width+size*1.4;X.translate(x,y);X.scale(k,k);sticker(()=>rr(-w/2,-size*1.1,w,size*2.2,size*1.1),'#2f2a3f');T(s,0,size*.36,size,'#e9e27a',{al:'center'});X.restore()}
const CAMf=()=>{const v=V;return [[0,1200,800,.55],[3,1200,800,.57],[4.3,1200,840,.74],[v.TT,1200,840,.74],[v.TT+1.4,1200,990,.74],[v.TE,1200,990,.74],[v.TE+1.4,1200,800,.55],[v.D,1200,800,.57]]};
function cam(t){const C_=CAMf();let i=0;while(i<C_.length-2&&t>C_[i+1][0])i++;const a=C_[i],b=C_[i+1],p=sm((t-a[0])/(b[0]-a[0]||1));return [lerp(a[1],b[1],p),lerp(a[2],b[2],p),lerp(a[3],b[3],p)]}
function draw(t){const v=V,P=PAL[v.pal||0];X.fillStyle='#f4f1f8';X.fillRect(0,0,W,H);
 const [cx,cy,z]=cam(t);X.save();X.translate(W/2,H/2);X.scale(z,z);X.translate(-cx,-cy);
 card(60,60,2280,280,P[0]);card(60,380,1420,920,P[1]);card(1520,380,820,920,P[2]);card(60,1340,2280,360,P[3]);
 T(v.title,120,175,54);T(`${v.grade||'三下'} ${v.code}｜${v.unit}`,122,248,32,MUT,{w:700});
 if(v.deco)v.deco(t);
 T(v.stageTitle,120,480,48);if(v.stageSub)T(v.stageSub,122,535,30,MUT,{w:700});
 X.save();rr(60,380,1420,920,48);X.clip();v.stage(t);X.restore();
 sidePanel(v,t);
 T('換你試試',120,1428,46,MUT);{let qs=v.tryDraw&&!/tryDraw\(t\)\{\}/.test(String(v.tryDraw))?44:58;X.font=`900 ${qs}px ${F}`;const qw=X.measureText(v.tryQ).width;if(qw>2150)qs*=2150/qw;T(v.tryQ,120,1512,qs)}
 if(v.tryDraw)v.tryDraw(t);
 (v.tryA||[]).forEach(([t0,s,hl],k,a)=>{const sp=Math.min(440,2160/a.length);const s_=pop(t,t0);if(s_<=0)return;X.save();X.translate(1200+(k-(a.length-1)/2)*sp,1610);X.scale(s_,s_);X.font=`900 40px ${F}`;const w=X.measureText(s).width+56;sticker(()=>rr(-w/2,-44,w,88,44),hl?YEL:'#fff',{border:12,lw:5});T(s,0,15,40,hl?RED:INK,{al:'center'});X.restore()});
 X.restore();
 let ci=0;for(let i=0;i<v.caps.length;i++)if(t>=v.caps[i][0])ci=i;const c=v.caps[ci];X.font=`900 46px ${F}`;const pw=X.measureText(c[1]+c[2]).width+64;const fs=pw>800?Math.max(34,46*800/pw):46;pill(c[1],c[2],W/2,88,fs,{sc:pop(t,c[0],.35)});
 const fe=v.D-1.6;if(t>fe){X.fillStyle=`rgba(244,241,248,${cl((t-fe)/.7)})`;X.fillRect(0,0,W,H)}
}

/* ===== 角色貼紙 ===== */
function critter(x,y,s,kind,t=0,mood='smile',o={}){X.save();X.translate(x,y);X.scale(s*(o.flip?-1:1),s);const bob=Math.sin(t*4+(o.ph||0))*4;X.translate(0,bob);
 const col={bear:'#c98b52',cat:'#f2b36b',bunny:'#f6eef0',chick:'#ffd84d',pig:'#f7b6c2',frog:'#8fd18a',panda:'#fbfaf6',owl:'#b59ad6',fox:'#f08a4b',mouse:'#c9c4d6'}[kind]||'#ccc';
 const SK=(p,c,b=14,lw=5)=>sticker(p,c,{border:b,lw});
 // body
 SK(()=>{X.beginPath();X.ellipse(0,70,58,48,0,0,7)},col);
 if(o.shirt)SK(()=>{X.beginPath();X.ellipse(0,82,52,34,0,0,7)},o.shirt,6,4);
 // ears
 const ear=(ex,ey,rx,ry,rot,c)=>SK(()=>{X.beginPath();X.ellipse(ex,ey,rx,ry,rot,0,7)},c,12,5);
 if(kind==='bunny'){ear(-26,-95,16,48,-.15,col);ear(26,-95,16,48,.15,col)}
 else if(kind==='cat'||kind==='fox'){[-1,1].forEach(d=>SK(()=>{X.beginPath();X.moveTo(d*20,-50);X.lineTo(d*55,-95);X.lineTo(d*62,-35);X.closePath()},col,12,5))}
 else if(kind==='bear'||kind==='panda'||kind==='mouse'){const ec=kind==='panda'?'#3b3552':col,r=kind==='mouse'?30:20;ear(-48,-48,r,r,0,ec);ear(48,-48,r,r,0,ec)}
 else if(kind==='pig'){[-1,1].forEach(d=>SK(()=>{X.beginPath();X.moveTo(d*25,-55);X.lineTo(d*55,-75);X.lineTo(d*55,-35);X.closePath()},col,12,5))}
 else if(kind==='owl'){[-1,1].forEach(d=>SK(()=>{X.beginPath();X.moveTo(d*30,-50);X.lineTo(d*50,-85);X.lineTo(d*62,-30);X.closePath()},col,12,5))}
 else if(kind==='chick'){SK(()=>{X.beginPath();X.ellipse(0,-72,8,16,0,0,7)},col,10,4)}
 // head
 SK(()=>{X.beginPath();X.ellipse(0,-5,66,58,0,0,7)},col);
 if(kind==='panda'){X.fillStyle=INK;[-1,1].forEach(d=>{X.beginPath();X.ellipse(d*24,-10,15,19,d*.4,0,7);X.fill()})}
 if(kind==='frog'){[-1,1].forEach(d=>SK(()=>{X.beginPath();X.arc(d*30,-52,20,0,7)},col,10,5))}
 const ey=kind==='frog'?-52:-10,ex=kind==='frog'?30:24;
 X.fillStyle=kind==='panda'?'#fff':INK;X.strokeStyle=kind==='panda'?'#fff':INK;X.lineWidth=6;X.lineCap='round';
 [-1,1].forEach(d=>{if(mood==='happy'){X.beginPath();X.arc(d*ex,ey+4,9,Math.PI*1.1,Math.PI*1.9);X.stroke()}else if(mood==='think'&&d>0){X.beginPath();X.moveTo(d*ex-9,ey);X.lineTo(d*ex+9,ey);X.stroke()}else{X.beginPath();X.arc(d*ex,ey,8,0,7);X.fill()}});
 X.fillStyle='#f4a3b4';[-1,1].forEach(d=>{X.beginPath();X.ellipse(d*40,14,11,7,0,0,7);X.fill()});
 if(kind==='chick'||kind==='owl'){X.fillStyle='#f39c3c';X.beginPath();X.moveTo(-10,4);X.lineTo(10,4);X.lineTo(0,18);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}
 else if(kind==='pig'){SK(()=>{X.beginPath();X.ellipse(0,14,18,13,0,0,7)},'#f29aab',6,4);X.fillStyle=INK;X.beginPath();X.arc(-6,14,3,0,7);X.arc(6,14,3,0,7);X.fill()}
 else{X.fillStyle=INK;X.beginPath();X.ellipse(0,8,7,5,0,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=4;X.beginPath();if(mood==='sad'){X.arc(0,30,9,Math.PI*1.15,Math.PI*1.85)}else if(mood==='wow'){X.ellipse(0,26,7,9,0,0,7)}else{X.arc(-7,16,7,0.2,Math.PI-.2);X.moveTo(14,16);X.arc(7,16,7,0.2,Math.PI-.2)}X.stroke()}
 if(o.item)o.item();
 X.restore()}
/* ===== 常用教具 ===== */
function fbar(x,y,w,h,n,k,col,o={}){const sw=w/n;sticker(()=>rr(x,y,w,h,14),'#fff',{border:12,lw:5});
 for(let i=0;i<n;i++){const on=i<k||(o.on&&o.on(i));if(on){X.save();rr(x,y,w,h,14);X.clip();X.fillStyle=(o.cols&&o.cols(i))||col;X.fillRect(x+i*sw,y,sw,h);X.restore()}}
 X.strokeStyle=INK;X.lineWidth=4;for(let i=1;i<n;i++){X.beginPath();X.moveTo(x+i*sw,y);X.lineTo(x+i*sw,y+h);X.stroke()}rr(x,y,w,h,14);X.lineWidth=5;X.stroke()}
function pie(x,y,r,n,k,col,o={}){sticker(()=>{X.beginPath();X.arc(x,y,r,0,7)},o.crust||'#fff',{border:14,lw:5});
 if(n===1&&k>=1){X.beginPath();X.arc(x,y,r,0,7);X.fillStyle=col;X.fill()}else for(let i=0;i<n;i++){const a0=-Math.PI/2+i*2*Math.PI/n,a1=a0+2*Math.PI/n;const on=i<k;X.beginPath();X.moveTo(x,y);X.arc(x,y,r*(o.inner||1),a0,a1);X.closePath();if(on){X.fillStyle=(o.cols&&o.cols(i))||col;X.fill()}X.strokeStyle=INK;X.lineWidth=4;X.stroke()}
 X.beginPath();X.arc(x,y,r,0,7);X.lineWidth=5;X.stroke()}
function frac(x,y,a,b,size=48,col=INK){T(String(a),x,y-size*.18,size,col,{al:'center'});X.fillStyle=col;X.fillRect(x-size*.42,y-size*.02,size*.84,size*.09);T(String(b),x,y+size*.88,size,col,{al:'center'})}
function obj(kind,x,y,s=1,o={}){X.save();X.translate(x,y);X.scale(s,s);const SK=(p,c,b=10,lw=4)=>sticker(p,c,{border:b,lw});
 if(kind==='apple'){SK(()=>{X.beginPath();X.arc(-12,4,26,0,7);X.arc(12,4,26,0,7)},'#e8565f');X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(0,-20);X.lineTo(4,-34);X.stroke();SK(()=>{X.beginPath();X.ellipse(16,-30,12,6,-.5,0,7)},'#7cc46f',6,3)}
 else if(kind==='orange'){SK(()=>{X.beginPath();X.arc(0,0,28,0,7)},'#f6a33c');SK(()=>{X.beginPath();X.ellipse(8,-28,10,5,-.4,0,7)},'#7cc46f',6,3)}
 else if(kind==='cookie'){SK(()=>{X.beginPath();X.arc(0,0,28,0,7)},'#d9a066');X.fillStyle='#6b4226';[[-9,-8],[10,-4],[-2,10],[12,12]].forEach(([a,b])=>{X.beginPath();X.arc(a,b,4,0,7);X.fill()})}
 else if(kind==='candy'){SK(()=>{X.beginPath();X.moveTo(-26,0);X.lineTo(-42,-14);X.lineTo(-42,14);X.closePath();X.moveTo(26,0);X.lineTo(42,-14);X.lineTo(42,14);X.closePath()},o.c||'#f7b6c2',8,4);SK(()=>{X.beginPath();X.ellipse(0,0,26,20,0,0,7)},o.c||'#f7b6c2',8,4)}
 else if(kind==='egg'){SK(()=>{X.beginPath();X.ellipse(0,0,20,26,0,0,7)},'#fff4dc')}
 else if(kind==='ball'){SK(()=>{X.beginPath();X.arc(0,0,26,0,7)},o.c||'#8fb3d9');X.strokeStyle=INK;X.lineWidth=3;X.beginPath();X.moveTo(-26,0);X.quadraticCurveTo(0,12,26,0);X.stroke()}
 else if(kind==='book'){SK(()=>rr(-26,-32,52,64,6),o.c||'#8fb3d9');X.fillStyle='#fff';X.fillRect(-16,-20,32,6)}
 else if(kind==='box'){SK(()=>rr(-30,-30,60,60,8),o.c||'#e0a46a');X.strokeStyle=INK;X.lineWidth=3;X.beginPath();X.moveTo(-30,-6);X.lineTo(30,-6);X.stroke()}
 else if(kind==='sq'){SK(()=>rr(-26,-26,52,52,8),o.c||'#8fb3d9')}
 else if(kind==='ci'){SK(()=>{X.beginPath();X.arc(0,0,27,0,7)},o.c||'#f7b6c2')}
 else if(kind==='tri'){SK(()=>{X.beginPath();X.moveTo(0,-30);X.lineTo(30,24);X.lineTo(-30,24);X.closePath()},o.c||'#ffd84d')}
 else if(kind==='heart'){SK(()=>{X.beginPath();X.moveTo(0,26);X.bezierCurveTo(-40,0,-26,-32,0,-12);X.bezierCurveTo(26,-32,40,0,0,26);X.closePath()},o.c||'#f27a8a')}
 else if(kind==='dot'){SK(()=>{X.beginPath();X.arc(0,0,16,0,7)},o.c||'#8fb3d9',8,4)}
 else if(kind==='flower'){SK(()=>{X.beginPath();for(let i=0;i<5;i++){const a=i*1.2566;X.moveTo(Math.cos(a)*16+14,Math.sin(a)*16);X.arc(Math.cos(a)*16,Math.sin(a)*16,14,0,7)}},o.c||'#f7b6c2',8,4);SK(()=>{X.beginPath();X.arc(0,0,9,0,7)},'#ffd84d',4,3)}
 X.restore()}
function clockf(x,y,r,h,m,o={}){sticker(()=>{X.beginPath();X.arc(x,y,r,0,7)},o.bg||'#fff',{border:16,lw:6});
 for(let i=0;i<60;i++){const a=i/60*2*Math.PI,l=i%5?r*.06:r*.12;X.strokeStyle=INK;X.lineWidth=i%5?2:5;X.beginPath();X.moveTo(x+Math.sin(a)*(r*.92),y-Math.cos(a)*(r*.92));X.lineTo(x+Math.sin(a)*(r*.92-l),y-Math.cos(a)*(r*.92-l));X.stroke()}
 for(let i=1;i<=12;i++){const a=i/12*2*Math.PI;T(String(i),x+Math.sin(a)*r*.7,y-Math.cos(a)*r*.7+r*.08,r*.2,INK,{al:'center'})}
 const ha=((h%12)+m/60)/12*2*Math.PI,ma=m/60*2*Math.PI;X.lineCap='round';X.strokeStyle=INK;X.lineWidth=r*.07;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(ha)*r*.48,y-Math.cos(ha)*r*.48);X.stroke();
 X.strokeStyle=o.mc||RED;X.lineWidth=r*.045;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(ma)*r*.74,y-Math.cos(ma)*r*.74);X.stroke();
 if(o.s!=null){const sa=o.s/60*2*Math.PI;X.strokeStyle=BLU;X.lineWidth=3;X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(sa)*r*.82,y-Math.cos(sa)*r*.82);X.stroke()}
 X.fillStyle=INK;X.beginPath();X.arc(x,y,r*.06,0,7);X.fill()}
function dial(x,y,r,maxG,g,o={}){// 秤面
 sticker(()=>rr(x-r*1.15,y-r*1.15,r*2.3,r*2.6,r*.35),o.body||'#f28c8c',{border:18,lw:6});
 sticker(()=>{X.beginPath();X.arc(x,y,r,0,7)},'#fff',{border:8,lw:5});
 const step=o.small||10,big=o.big||100,lab=o.lab||1000;for(let v=0;v<maxG;v+=step){const a=v/maxG*2*Math.PI;const L=v%lab===0,B=v%big===0,K=v%1000===0&&maxG>1000;const l=L?r*.17:B?r*.11:r*.055;X.strokeStyle=K?RED:INK;X.lineWidth=L?5:B?3.5:2;X.beginPath();X.moveTo(x+Math.sin(a)*r*.95,y-Math.cos(a)*r*.95);X.lineTo(x+Math.sin(a)*(r*.95-l),y-Math.cos(a)*(r*.95-l));X.stroke()}
 (o.labels||[]).forEach(([v,s])=>{const a=v/maxG*2*Math.PI;T(s,x+Math.sin(a)*r*.64,y-Math.cos(a)*r*.64+r*.06,r*(o.lfs||.14),(v%1000===0&&maxG>1000)?RED:INK,{al:'center'})});
 if(o.unit)T(o.unit,x,y+r*.42,r*.13,MUT,{al:'center'});
 if(g!=null){const a=g/maxG*2*Math.PI;X.strokeStyle=RED;X.lineWidth=r*.035;X.lineCap='round';X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.sin(a)*r*.88,y-Math.cos(a)*r*.88);X.stroke()}
 X.fillStyle=INK;X.beginPath();X.arc(x,y,r*.06,0,7);X.fill();
 sticker(()=>rr(x-r*.9,y-r*1.38,r*1.8,r*.2,r*.1),'#d9d4e6',{border:8,lw:4})}
function blk(kind,x,y,s=1,col='#8fb3d9'){// 百格板 h / 十條 t / 一個 o
 const u=22*s;if(kind==='h'){sticker(()=>rr(x,y,u*10,u*10,6),col,{border:10,lw:4});X.strokeStyle='rgba(59,53,82,.35)';X.lineWidth=2;for(let i=1;i<10;i++){X.beginPath();X.moveTo(x+i*u,y);X.lineTo(x+i*u,y+u*10);X.moveTo(x,y+i*u);X.lineTo(x+u*10,y+i*u);X.stroke()}}
 else if(kind==='t'){sticker(()=>rr(x,y,u,u*10,6),col,{border:10,lw:4});X.strokeStyle='rgba(59,53,82,.35)';X.lineWidth=2;for(let i=1;i<10;i++){X.beginPath();X.moveTo(x,y+i*u);X.lineTo(x+u,y+i*u);X.stroke()}}
 else sticker(()=>rr(x,y,u,u,5),col,{border:8,lw:4})}
/* 長除法：逐步出現 */
function ldivSteps(dd,dv){const ds=String(dd).split('').map(Number);let cur=0,started=false,q='',rows=[];
 for(let i=0;i<ds.length;i++){cur=cur*10+ds[i];const qd=Math.floor(cur/dv);if(qd>0||started){started=true;q+=qd;const prod=qd*dv;rows.push({col:i,prod,rem:cur-prod,cur});cur=cur-prod}else q+=' '}
 return {q,rows,rem:cur}}
function ldiv(x,y,dw,dd,dv,t,t0,dt=1.6,o={}){// x,y = 被除數第一位左上
 const S=String(dd),L=S.length,{q,rows}=ldivSteps(dd,dv),fs=dw*1.15;
 T(String(dv),x-dw*.5,y+fs,fs,INK,{al:'right'});X.strokeStyle=INK;X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(x-dw*.25,y+fs*1.25);X.quadraticCurveTo(x-dw*.05,y+fs*.4,x-dw*.2,y-fs*.2);X.lineTo(x+L*dw+dw*.2,y-fs*.2);X.stroke();
 S.split('').forEach((c,i)=>T(c,x+i*dw+dw/2,y+fs,fs,INK,{al:'center'}));
 let ry=y+fs;rows.forEach((r,k)=>{const ts=t0+k*dt;if(t<ts)return;const p=sm((t-ts)/.5);
  // 商
  X.globalAlpha=p;T(q[r.col],x+r.col*dw+dw/2,y-fs*.38,fs,RED,{al:'center'});
  const ps=String(r.prod),py=ry+fs*1.15;if(t>ts+.4){ps.split('').forEach((c,j)=>T(c,x+(r.col-ps.length+1+j)*dw+dw/2,py,fs,BLU,{al:'center'}));
   X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x+(r.col-ps.length+1)*dw,py+fs*.25);X.lineTo(x+(r.col+1)*dw,py+fs*.25);X.stroke()}
  if(t>ts+.9){let rs=String(r.rem),end=r.col;if(k<rows.length-1){const nx=rows[k+1];rs=String(nx.cur);end=nx.col}
   if(rs!=='0'||k===rows.length-1||String(rows[k+1].cur).length>1){rs.split('').forEach((c,j)=>T(c,x+(end-rs.length+1+j)*dw+dw/2,py+fs*1.15,fs,k===rows.length-1?GRN:INK,{al:'center'}))}else T(rs,x+end*dw+dw/2,py+fs*1.15,fs,INK,{al:'center'})}
  X.globalAlpha=1;ry=py+fs*1.15});
 return {q:q.trim(),rows}}
function mrow(s,x,y,t0,t,size=56,col=INK,al='left'){const p=sm((t-t0)/.5);if(p<=0)return;X.globalAlpha=p;T(s,x,y+(1-p)*20,size,col,{al});X.globalAlpha=1}
function numline(x,y,w,a,b,step,o={}){const n=Math.round((b-a)/step);X.strokeStyle=INK;X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(x-20,y);X.lineTo(x+w+30,y);X.stroke();
 for(let i=0;i<=n;i++){const v=a+i*step,px=x+i*w/n,big=o.big?o.big(v,i):true;X.lineWidth=big?5:3;X.beginPath();X.moveTo(px,y-(big?18:10));X.lineTo(px,y+(big?18:10));X.stroke();if(big&&o.lab!==false)T(o.fmt?o.fmt(v,i):String(+v.toFixed(2)),px,y+62,o.fs||36,INK,{al:'center'})}}
function arrowA(x0,y0,x1,y1,col=RED,lw=6,h=1){X.strokeStyle=col;X.fillStyle=col;X.lineWidth=lw;X.lineCap='round';const mx=(x0+x1)/2,my=Math.min(y0,y1)-h*60;X.beginPath();X.moveTo(x0,y0);X.quadraticCurveTo(mx,my,x1,y1);X.stroke();const a=Math.atan2(y1-my,x1-mx);X.beginPath();X.moveTo(x1,y1);X.lineTo(x1-Math.cos(a-.5)*18,y1-Math.sin(a-.5)*18);X.lineTo(x1-Math.cos(a+.5)*18,y1-Math.sin(a+.5)*18);X.closePath();X.fill()}
function grid2(x,y,cw,rh,rows,o={}){// 無框表格：交錯底色
 rows.forEach((r,i)=>{let cx=x;const ry=y+i*rh;const vis=o.vis?o.vis(i):1;if(vis<=0)return;X.save();X.globalAlpha=cl(vis);rr(x,ry,cw.reduce((a,b)=>a+b,0),rh-8,18);X.fillStyle=(o.fill&&o.fill(i))||(i===0&&o.head?'#3b3552':'#fff');X.fill();
  r.forEach((c,j)=>{T(String(c),cx+cw[j]/2,ry+rh*.62,o.fs||36,(i===0&&o.head)?'#fff':((o.col&&o.col(i,j))||INK),{al:'center'});cx+=cw[j]});X.restore()})}
/* 算式：'7/8' 自動畫成分數，逐項出現 */
function eqw(it,size){if(/^\d+\/\d+$/.test(it)){const [a,b]=it.split('/');return size*(.62*Math.max(a.length,b.length)+.5)}X.font=`900 ${size}px ${F}`;return X.measureText(it).width+size*.25}
function eq(x,y,items,size,t0,t,dt=.45,o={}){let tw=0;items.forEach(it=>tw+=eqw(it,size));let cx=o.al==='center'?x-tw/2:x;
 items.forEach((it,i)=>{const w=eqw(it,size),p=t0==null?1:sm((t-t0-i*dt)/.4);const col=(o.col&&o.col(i))||INK;if(p>0){X.globalAlpha=p;
  if(/^\d+\/\d+$/.test(it)){const [a,b]=it.split('/');frac(cx+w/2,y-size*.3+(1-p)*16,a,b,size*.9,col)}else T(it,cx+w/2,y+(1-p)*16,size,col,{al:'center'});X.globalAlpha=1}cx+=w})}
function objGrid(kind,cx,cy,n,cols,gap,s=1,o={}){const rows=Math.ceil(n/cols);for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols;const rc=Math.min(cols,n-r*cols);obj(kind,cx+(c-(rc-1)/2)*gap,cy+(r-(rows-1)/2)*gap,s,o)}}
function plate(x,y,w=200,col='#fff'){sticker(()=>{X.beginPath();X.ellipse(x,y,w/2,w*.16,0,0,7)},col,{border:12,lw:5})}
function bag(x,y,s,label,col='#f6d58a',sc=1){if(sc<=0)return;X.save();X.translate(x,y);X.scale(s*sc,s*sc);sticker(()=>{X.beginPath();X.moveTo(-70,-60);X.lineTo(70,-60);X.quadraticCurveTo(95,70,60,90);X.lineTo(-60,90);X.quadraticCurveTo(-95,70,-70,-60);X.closePath()},col,{border:14,lw:5});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(-50,-60);X.lineTo(-30,-80);X.lineTo(30,-80);X.lineTo(50,-60);X.stroke();if(label)T(label,0,40,56,INK,{al:'center'});X.restore()}
function ruler(x,y,cm,ppc,o={}){sticker(()=>rr(x-30,y,cm*ppc+60,130,18),o.bg||'#f6e7a8',{border:12,lw:5});
 for(let i=0;i<=cm*10;i++){const px=x+i*ppc/10,L=i%10===0?50:i%5===0?34:20;X.strokeStyle=INK;X.lineWidth=i%10===0?4:2;X.beginPath();X.moveTo(px,y);X.lineTo(px,y+L);X.stroke();if(i%10===0)T(String(i/10),px,y+100,36,INK,{al:'center'})}}
function cupRow(x,y,n,full,drunk,t0d,t,col='#f6a33c',w=86,gap=112,h=170){for(let i=0;i<n;i++){const cx=x+i*gap;const d=i>=full-drunk&&i<full;const lift=d&&t>t0d?sm((t-t0d-(i-full+drunk)*.25)/.4):0;X.save();X.globalAlpha*=d?1-lift*.65:1;
 sticker(()=>rr(cx,y-lift*30,w,h,20),'#fff',{border:12,lw:5});if(i<full){X.save();rr(cx,y-lift*30,w,h,20);X.clip();X.fillStyle=col;X.fillRect(cx,y-lift*30+26,w,h);X.restore();rr(cx,y-lift*30,w,h,20);X.strokeStyle=INK;X.lineWidth=5;X.stroke()}X.restore()}}
function compass(px,py,qx,qy,L=300,o={}){const mx=(px+qx)/2,my=(py+qy)/2,d=Math.hypot(qx-px,qy-py);const h=Math.sqrt(Math.max(0,L*L-d*d/4));const nx=-(qy-py)/d||0,ny=(qx-px)/d||-1;const hx=mx+nx*h*(o.flip?-1:1),hy=my-Math.abs(ny*h);
 X.lineCap='round';[[px,py,'#9aa3b5'],[qx,qy,'#f6c66b']].forEach(([x,y,c])=>{X.strokeStyle='#fff';X.lineWidth=30;X.beginPath();X.moveTo(hx,hy);X.lineTo(x,y);X.stroke();X.strokeStyle=INK;X.lineWidth=20;X.beginPath();X.moveTo(hx,hy);X.lineTo(x,y);X.stroke();X.strokeStyle=c;X.lineWidth=12;X.beginPath();X.moveTo(hx,hy);X.lineTo(x,y);X.stroke()});
 sticker(()=>{X.beginPath();X.arc(hx,hy,22,0,7)},'#f27a8a',{border:10,lw:5});sticker(()=>rr(hx-8,hy-60,16,40,6),'#f27a8a',{border:8,lw:4})}
function tally(n){let s='';const m=['','一','丅','下','止','正'];while(n>=5){s+='正';n-=5}return s+m[n]}
/* ===== 二年級起常用 ===== */
function coin(x,y,v,s=1){X.save();X.translate(x,y);X.scale(s,s);if(v===100){sticker(()=>rr(-60,-32,120,64,10),'#9ad0e8',{border:10,lw:4});T('100',0,14,34,INK,{al:'center'})}else if(v===500||v===1000){sticker(()=>rr(-60,-32,120,64,10),v===500?'#e8b08a':'#b8d8a8',{border:10,lw:4});T(String(v),0,14,30,INK,{al:'center'})}else{const r=v===50?34:v===10?30:v===5?26:22;sticker(()=>{X.beginPath();X.arc(0,0,r,0,7)},v===50?'#f6d36b':'#e7c48a',{border:8,lw:4});T(String(v),0,r*.38,r*.95,INK,{al:'center'})}X.restore()}
/* 整數直式：逐位出現，含進位、借位 */
function vcalc(x,y,a,b,op,t,t0,dt=1.2,o={}){const fs=o.fs||70,dw=fs*.75,A=String(a),B=String(b),R=String(op==='＋'?a+b:a-b),L=Math.max(A.length,B.length,R.length);
 const col=(s,yy,c,show=s.length)=>{for(let i=0;i<s.length;i++){if(s.length-i>show)continue;T(s[i],x+(L-s.length+i)*dw+dw/2,yy,fs,c,{al:'center'})}};
 col(A,y,INK);col(B,y+fs*1.15,INK);T(op,x-dw*.6,y+fs*1.15,fs,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-dw*1.1,y+fs*1.4);X.lineTo(x+L*dw+10,y+fs*1.4);X.stroke();
 const n=t<t0?0:Math.min(R.length,Math.floor((t-t0)/dt)+1);
 // 進位、借位記號
 let carry=0,borrow=0;for(let k=0;k<L;k++){const ia=A.length-1-k,ib=B.length-1-k,da=ia>=0?+A[ia]:0,db=ib>=0?+B[ib]:0;const cx=x+(L-1-k)*dw+dw/2;
  if(op==='＋'){const s=da+db+carry;if(k<n&&s>=10&&k+1<L){T('1',cx-dw,y-fs*.95,fs*.5,RED,{al:'center'})}carry=s>=10?1:0}
  else{let d=da-borrow;if(d<db&&k<n){T(String(d+10),cx,y-fs*.95,fs*.5,RED,{al:'center'});X.strokeStyle=RED;X.lineWidth=4;if(ia-1>=0){const px=cx-dw;X.beginPath();X.moveTo(px-dw*.3,y-fs*.35);X.lineTo(px+dw*.3,y-fs*.15);X.stroke();T(String(+A[ia-1]-1-(0)),px,y-fs*.95,fs*.5,RED,{al:'center'})}}borrow=d<db?1:0}}
 col(R,y+fs*2.45,RED,n)}
/* 線段圖：全部與部分 */
function pwBar(x,y,w,parts,tot,o={}){let cx=x;const S=parts.reduce((a,p)=>a+p.v,0);parts.forEach(p=>{const pw=w*p.v/S;X.save();X.globalAlpha*=p.a??1;rr(cx,y,pw-4,o.h||60,14);X.fillStyle=p.c;X.fill();X.restore();if(p.l)T(p.l,cx+pw/2,y+(o.h||60)/2+14,36,INK,{al:'center'});cx+=pw});
 if(tot){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x,y-20);X.lineTo(x,y-40);X.lineTo(x+w-4,y-40);X.lineTo(x+w-4,y-20);X.stroke();T(tot,x+w/2,y-55,38,INK,{al:'center'})}}
function balance(cx,cy,tilt,L,R,o={}){sticker(()=>{X.beginPath();X.moveTo(cx-60,cy+200);X.lineTo(cx+60,cy+200);X.lineTo(cx,cy);X.closePath()},'#c9c4d6',{border:12,lw:5});
 X.save();X.translate(cx,cy);X.rotate(tilt);sticker(()=>rr(-(o.w||380),-14,(o.w||380)*2,28,14),'#e0a46a',{border:12,lw:5});
 [[-(o.w||380)+60,L],[(o.w||380)-60,R]].forEach(([x,f])=>{X.save();X.translate(x,0);X.rotate(-tilt);sticker(()=>rr(-90,-24,180,24,10),'#d9d4e6',{border:8,lw:4});if(f)f();X.restore()});X.restore()}
function hops(x,y,w,a,b,step,marks,t,t0,dt=.5,o={}){numline(x,y,w,a,b,step,{fs:o.fs||32,big:o.big});const px=v=>x+(v-a)/(b-a)*w;
 for(let i=0;i<marks.length-1;i++){if(t<t0+i*dt)break;const p=sm((t-t0-i*dt)/(dt*.8));const x0=px(marks[i]),x1=px(marks[i+1]);X.save();X.strokeStyle=o.c||RED;X.lineWidth=5;X.beginPath();X.moveTo(x0,y-14);X.quadraticCurveTo((x0+x1)/2,y-14-(o.h||70),lerp(x0,x1,p),lerp(y-14,y-14,p)-Math.sin(p*Math.PI)*0);X.stroke();X.restore();if(p>=1&&o.lab)T(o.lab,(x0+x1)/2,y-(o.h||70)-10,28,o.c||RED,{al:'center'})}}
function mk(o){const d={D:42,TT:29.5,TE:37,sfx:[],grade:'三下'};const v=Object.assign(d,o);if(!v.deco){const k=v.ck||'bear',dt=v.dt||'';v.deco=t=>{critter(2200,200,.8,k,t,'smile');if(dt)tag(1950,190,dt,44)}}
 const st=v.stage;v.stage=t=>{st(t);if(v.ck&&!v.noC)critter(v.cx||1330,v.cy||1160,v.cs||.8,v.ck,t,v.mood?v.mood(t):'smile')};return v}
function gridShape(x,y,u,cells,col,t0,t,o={}){cells.forEach(([a,b],i)=>{const s=t0==null?1:pop(t,t0+i*(o.dt||.08),.3);if(s<=0)return;X.save();X.translate(x+a*u+u/2,y+b*u+u/2);X.scale(s,s);rr(-u/2+3,-u/2+3,u-6,u-6,8);X.fillStyle=col;X.fill();if(o.num){T(String(i+1),0,u*.15,u*.4,INK,{al:'center'})}X.restore()})}
function groups(kind,n,per,x,y,gw,t,t0,dt=.4,o={}){for(let g=0;g<n;g++){const s=pop(t,t0+g*dt);if(s<=0)continue;const gx=x+(g%(o.cols||n))*gw,gy=y+Math.floor(g/(o.cols||n))*(o.rh||170);X.save();X.globalAlpha*=Math.min(1,s);rr(gx-gw/2+10,gy-70,gw-20,140,30);X.fillStyle='rgba(255,255,255,.7)';X.fill();X.restore();
 const c=Math.min(per,o.pc||4);for(let i=0;i<per;i++)obj(kind,gx+((i%c)-(c-1)/2)*(o.sp||40),gy+(Math.floor(i/c)-(Math.ceil(per/c)-1)/2)*(o.sp||40),(o.s||.7)*Math.min(1,s),{c:o.c});if(o.lab&&s>=1)T(o.lab(g),gx,gy+105,34,RED,{al:'center'})}}
/* ===== 四年級起 ===== */
function pvBoard(x,y,labs,digs,o={}){const w=o.w||130,h=o.h||200;labs.forEach((l,i)=>{X.save();rr(x+i*(w+10),y,w,h,24);X.fillStyle=(o.cols&&o.cols[i])||['#f7b6c2','#bfe3f5','#c9e7b5','#fde1c4','#ded6f5','#fdf0c4','#f7b6c2','#bfe3f5'][i%8];if(o.hl===i)X.fillStyle=YEL;X.fill();X.restore();T(l,x+i*(w+10)+w/2,y+44,o.lf||28,MUT,{al:'center'});if(digs&&digs[i]!=null&&digs[i]!=='')T(String(digs[i]),x+i*(w+10)+w/2,y+h-40,o.df||80,o.hl===i?RED:INK,{al:'center'})})}
function vmul(x,y,a,b,t,t0,dt=1.6,o={}){const fs=o.fs||60,dw=fs*.72;const A=String(a),B=String(b),Bd=B.split('').reverse();const rows=Bd.map((d,i)=>String(a*+d)+'0'.repeat(i));const R=String(a*b);const L=Math.max(A.length,B.length+1,R.length,...rows.map(r=>r.length));
 const put=(s,yy,c)=>s.split('').forEach((ch,i)=>T(ch,x+(L-s.length+i)*dw+dw/2,yy,fs,c,{al:'center'}));
 put(A,y,INK);put(B,y+fs*1.15,INK);T('×',x-dw*.4,y+fs*1.15,fs,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-dw,y+fs*1.4);X.lineTo(x+L*dw+10,y+fs*1.4);X.stroke();
 let yy=y+fs*2.5;if(rows.length===1){if(t>t0){X.globalAlpha=sm((t-t0)/.5);put(R,yy,RED);X.globalAlpha=1}return}
 rows.forEach((r,i)=>{if(t<t0+i*dt)return;X.globalAlpha=sm((t-t0-i*dt)/.5);const shown=i>0?r.slice(0,-i)+'':r;put(r,yy+i*fs*1.15,i?BLU:'#c2456a');if(i>0){for(let k=0;k<i;k++){T('0',x+(L-1-k)*dw+dw/2,yy+i*fs*1.15,fs,'#c9c4d6',{al:'center'})}}X.globalAlpha=1});
 const ty=yy+rows.length*fs*1.15;if(t>t0+rows.length*dt){X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-dw,ty-fs*.85);X.lineTo(x+L*dw+10,ty-fs*.85);X.stroke();X.globalAlpha=sm((t-t0-rows.length*dt)/.5);put(R,ty+fs*.25,RED);X.globalAlpha=1}}
function angleAt(cx,cy,a1,a2,r,o={}){const R=o.len||r*2.2;X.strokeStyle=o.c||INK;X.lineWidth=o.lw||7;X.lineCap='round';[a1,a2].forEach(a=>{X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(-a*Math.PI/180)*R,cy+Math.sin(-a*Math.PI/180)*R);X.stroke()});
 X.fillStyle=o.fill||'rgba(224,72,108,.25)';X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,-a2*Math.PI/180,-a1*Math.PI/180);X.closePath();X.fill();if(o.lab){const m=(a1+a2)/2*Math.PI/180;T(o.lab,cx+Math.cos(-m)*(r+50),cy+Math.sin(-m)*(r+50)+14,o.lfs||40,o.lc||RED,{al:'center'})}}
function protractor(cx,cy,r,o={}){X.save();X.beginPath();X.moveTo(cx-r,cy);X.arc(cx,cy,r,Math.PI,0);X.closePath();X.fillStyle='rgba(255,255,255,.85)';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();
 for(let d=0;d<=180;d++){const a=Math.PI+d*Math.PI/180,L=d%10===0?r*.1:d%5===0?r*.07:r*.04;X.lineWidth=d%10===0?3:1.2;X.beginPath();X.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);X.lineTo(cx+Math.cos(a)*(r-L),cy+Math.sin(a)*(r-L));X.stroke();
  if(d%10===0){T(String(d),cx+Math.cos(a)*(r*.82),cy+Math.sin(a)*(r*.82)+8,r*.06,o.hlOut?RED:INK,{al:'center',w:700});T(String(180-d),cx+Math.cos(a)*(r*.66),cy+Math.sin(a)*(r*.66)+8,r*.05,o.hlIn?BLU:MUT,{al:'center',w:700})}}
 X.fillStyle=RED;X.beginPath();X.arc(cx,cy,8,0,7);X.fill();X.restore()}
function barChart(x,y,w,h,cats,vals,max,step,t,t0,o={}){const n=cats.length,bw=w/n;X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x,y-h);X.lineTo(x,y);X.lineTo(x+w,y);X.stroke();
 for(let v=0;v<=max;v+=step){const yy=y-v/max*h;X.strokeStyle='rgba(59,53,82,.15)';X.lineWidth=2;X.beginPath();X.moveTo(x,yy);X.lineTo(x+w,yy);X.stroke();T(String(v),x-16,yy+10,26,MUT,{al:'right',w:700})}
 cats.forEach((c,i)=>{const p=t0==null?1:sm((t-t0-i*.3)/.6);const vs=Array.isArray(vals[i])?vals[i]:[vals[i]];const cw=bw*.6/vs.length;vs.forEach((v,j)=>{const bh=v/max*h*p;X.save();rr(x+i*bw+bw*.2+j*cw,y-bh,cw-4,bh,8);X.fillStyle=(o.cols||['#8fb3d9','#f6a33c'])[j%2];X.fill();X.restore()});T(c,x+i*bw+bw/2,y+40,28,INK,{al:'center'})})}
function lineChart(x,y,w,h,cats,series,mn,mx,step,t,t0,o={}){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x,y-h);X.lineTo(x,y);X.lineTo(x+w,y);X.stroke();for(let v=mn;v<=mx;v+=step){const yy=y-(v-mn)/(mx-mn)*h;X.strokeStyle='rgba(59,53,82,.15)';X.lineWidth=2;X.beginPath();X.moveTo(x,yy);X.lineTo(x+w,yy);X.stroke();T(String(v),x-14,yy+9,24,MUT,{al:'right',w:700})}
 if(o.zig){X.strokeStyle=RED;X.lineWidth=3;X.beginPath();X.moveTo(x-12,y-10);X.lineTo(x+12,y-20);X.lineTo(x-12,y-30);X.lineTo(x+12,y-40);X.stroke()}
 const dx=w/(cats.length-1||1);cats.forEach((c,i)=>T(c,x+i*dx,y+36,24,INK,{al:'center'}));
 series.forEach((s,k)=>{const p=t0==null?1:sm((t-t0-k*.8)/2);const col=(o.cols||[RED,BLU])[k];X.strokeStyle=col;X.lineWidth=6;X.beginPath();s.forEach((v,i)=>{if(i/(s.length-1)>p+1e-6)return;const px=x+i*dx,py=y-(v-mn)/(mx-mn)*h;i?X.lineTo(px,py):X.moveTo(px,py)});X.stroke();s.forEach((v,i)=>{if(i/(s.length-1)>p+1e-6)return;X.fillStyle=col;X.beginPath();X.arc(x+i*dx,y-(v-mn)/(mx-mn)*h,9,0,7);X.fill()})})}
function tri(P,fill,o={}){sticker(()=>{X.beginPath();P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath()},fill,{border:o.border||14,lw:o.lw||6})}
/* ===== 五年級起 ===== */
// 直式（字串版，可含小數點）：rows=['4.327','5.683'], op='＋', res='10.010'，依小數點對齊
function dcol(x,y,rows,op,res,t,t0,o={}){const fs=o.fs||64,dw=fs*.62;const sp=s=>{const i=s.indexOf('.');return i<0?[s,'']:[s.slice(0,i),s.slice(i+1)]};const all=[...rows,res||''].map(sp);const R=Math.max(...all.map(a=>a[1].length));
 const put=(s,yy,c,a)=>{const [ip,fp]=sp(s);X.save();X.globalAlpha*=a==null?1:a;for(let i=0;i<ip.length;i++)T(ip[i],x-(ip.length-i)*dw+dw/2,yy,fs,c,{al:'center'});if(fp||s.includes('.'))T('.',x+dw*.15,yy,fs,c,{al:'center'});for(let i=0;i<fp.length;i++)T(fp[i],x+dw*.3+i*dw+dw/2,yy,fs,c,{al:'center'});X.restore()};
 rows.forEach((s,i)=>put(s,y+i*fs*1.15,INK));T(op,x-dw*(o.opw||5),y+(rows.length-1)*fs*1.15,fs,INK,{al:'center'});const ly=y+(rows.length-1)*fs*1.15+fs*.3;X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-dw*(o.opw||5)-dw*.5,ly);X.lineTo(x+dw*.3+R*dw+dw*.3,ly);X.stroke();if(res&&t>t0)put(res,ly+fs*1.05,o.rc||RED,sm((t-t0)/.6))}
// 等角立方塊
function cube3(x,y,s,col,o={}){X.save();X.fillStyle=col;X.fillRect(x,y,s,s);X.fillStyle='rgba(255,255,255,.45)';X.beginPath();X.moveTo(x,y);X.lineTo(x+s*.5,y-s*.45);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s,y);X.closePath();X.fill();X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.moveTo(x+s,y);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s*1.5,y+s*.55);X.lineTo(x+s,y+s);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=2;X.strokeRect(x,y,s,s);X.beginPath();X.moveTo(x,y);X.lineTo(x+s*.5,y-s*.45);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s*1.5,y+s*.55);X.lineTo(x+s,y+s);X.moveTo(x+s,y);X.lineTo(x+s*1.5,y-s*.45);X.stroke();X.restore()}
// 一排圓點數字（因數、倍數）：chips
function chips(x,y,arr,t,t0,o={}){const g=o.gap||120;arr.forEach((v,i)=>{const k=pop(t,t0+i*(o.dt||.25));if(k<=0)return;X.save();X.translate(x+i*g,y);X.scale(k,k);X.beginPath();X.arc(0,0,o.r||48,0,7);X.fillStyle=(o.hl&&o.hl(v,i))?YEL:(o.bg||'#fff');X.fill();T(String(v),0,o.fs?o.fs*.36:16,o.fs||44,(o.hl&&o.hl(v,i))?RED:INK,{al:'center'});X.restore()})}
function ngon(cx,cy,r,n,rot=-Math.PI/2){return Array.from({length:n},(_,i)=>[cx+r*Math.cos(rot+i*2*Math.PI/n),cy+r*Math.sin(rot+i*2*Math.PI/n)])}
function sector(cx,cy,r,a0,a1,fill){sticker(()=>{X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,a0,a1);X.closePath()},fill,{border:12,lw:5})}
// 乘法直式（靠右對齊，小數點不佔整格）
function mcol(x,y,rows,op,res,t,t0,o={}){const fs=o.fs||64,dw=fs*.62;const wid=s=>s.split('').reduce((a,c)=>a+(c==='.'?dw*.35:dw),0);
 const put=(s,yy,c,a)=>{let cx=x;X.save();X.globalAlpha*=a==null?1:a;for(let i=s.length-1;i>=0;i--){const w=s[i]==='.'?dw*.35:dw;T(s[i],cx-w/2,yy,fs,c,{al:'center'});cx-=w}X.restore()};
 const W=Math.max(...rows.map(wid),wid(res||''));rows.forEach((s,i)=>put(s,y+i*fs*1.15,INK));T(op,x-W-dw*.8,y+(rows.length-1)*fs*1.15,fs,INK,{al:'center'});const ly=y+(rows.length-1)*fs*1.15+fs*.3;X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-W-dw*1.3,ly);X.lineTo(x+dw*.3,ly);X.stroke();if(res&&t>t0)put(res,ly+fs*1.05,o.rc||RED,sm((t-t0)/.6))}

const mixT=s=>s.split(/(\d+\/\d+)/).filter(x=>x!=='');
function mixW(s,z,fr){X.font=`900 ${z}px ${F}`;return (fr?mixT(s):[s]).reduce((a,k)=>a+(fr&&/^\d+\/\d+$/.test(k)?z*.72*(.62*Math.max(...k.split('/').map(q=>q.length))+.42):X.measureText(k).width),0)}
function mixD(s,x,y,z,fr,col){(fr?mixT(s):[s]).forEach(k=>{const w=mixW(k,z,fr);if(fr&&/^\d+\/\d+$/.test(k)){const [a,b]=k.split('/');frac(x+w/2,y,a,b,z*.72,col)}else T(k,x,y+z*.36,z,col);x+=w})}
function sidePanel(v,t){T('重點',1570,482,52);const it=v.side||[],n=it.length;if(!n)return;const gap=22,top=530,h=Math.min(200,(735-(n-1)*gap)/n),bx=1555,bw=750,mw=bw-72,fr=!/[日月年時]/.test(v.unit||'');
 it.forEach(([t0,s0,hl],k)=>{const p=pop(t,t0);if(p<=0)return;const s=String(s0),cy=top+k*(h+gap)+h/2;let ls=[s],z=62;const w1=mixW(s,z,fr);if(w1>mw){z*=mw/w1;if(z<46){const cs=[...s.matchAll(/[，；、。：＝→ ]/g)].map(m=>m.index+(/[＝→]/.test(m[0])?0:1)).filter(i=>i>2&&i<s.length-1);if(cs.length){const c=cs.reduce((a,b)=>Math.max(mixW(s.slice(0,a),40,fr),mixW(s.slice(a),40,fr))<=Math.max(mixW(s.slice(0,b),40,fr),mixW(s.slice(b),40,fr))?a:b);const l2=[s.slice(0,c).trim(),s.slice(c).trim()];const lh=fr&&/\d\/\d/.test(s)?1.75:1.3;const z2=Math.min(56,h*.86/(2*lh),...l2.map(q=>40*mw/mixW(q,40,fr)));if(z2>z){ls=l2;z=z2;ls.lh=lh}}}}
  X.save();X.translate(bx+bw/2,cy);X.scale(p,p);X.translate(-bx-bw/2,-cy);rr(bx,cy-h/2,bw,h,34);X.fillStyle=hl?YEL:'#fff';X.fill();ls.forEach((q,i)=>mixD(q,bx+36,cy+(i-(ls.length-1)/2)*z*(ls.lh||1.3),z,fr,INK));X.restore()})}

const SPECS={
'1-1':()=>{
V=mk({grade:'四下',code:'1-1',unit:'多位數的乘與除',title:'乘以三位數',pal:0,ck:'owl',dt:'365×218',stageTitle:'貓頭鷹的乘法塔',stageSub:'個位、十位、百位分別乘',
caps:[[0,'365×218，','乘數有三位！'],[4,'先乘個位 8：','365×8＝2920'],[9,'再乘十位 1：','365×10＝3650'],[14,'最後乘百位 2：','365×200＝73000'],[19,'每一層對齊','所乘的位！'],[23,'三層加起來：','79570'],[29.5,'換你試試：','算算看'],[37,'一位一層，','對齊再相加！']],
side:[[5,'×8＝2920'],[10,'×10＝3650'],[15,'×200＝73000'],[23.5,'合計 79570',1]],
tryQ:'124×312＝？',tryA:[[31.5,'248＋1240＋37200'],[33.5,'38688',1]],
stage(t){vmul(520,640,365,218,t,4.2,5,{fs:62})}});

},
'1-2':()=>{
V=mk({grade:'四下',code:'1-2',unit:'多位數的乘與除',title:'末幾位為 0 的乘法',pal:1,ck:'fox',dt:'0',stageTitle:'狐狸數 0',stageSub:'先乘前面，再補 0',
caps:[[0,'600×300，','好多 0！'],[4,'先遮住 0：','6×3＝18'],[8.5,'兩個數共有','4 個 0。'],[12.5,'補上 4 個 0：','180000！'],[17,'2400×50：','24×5＝120'],[21.5,'共有 3 個 0，','補上：120000'],[25.5,'0 的個數','數清楚！'],[29.5,'換你試試：','算算看'],[37,'先乘 0 前面的數，','再補 0！']],
side:[[5,'先乘 0 前面的數'],[9,'數一數共幾個 0'],[13,'600×300＝180000',1],[22,'2400×50＝120000']],
tryQ:'350×400＝？',tryA:[[31.5,'35×4＝140'],[33,'補 3 個 0'],[34.5,'140000',1]],
stage(t){const big=(s,y,hl)=>{X.save();X.font=`900 80px ${F}`;const w=X.measureText(s).width;X.restore();T(s,700,y,80,INK,{al:'center'})};
 if(t<17){T('600 × 300',700,760,90,INK,{al:'center'});if(t>4){X.fillStyle='rgba(255,216,77,.6)';X.fillRect(480,690,140,90);X.fillRect(820,690,140,90)}if(t>4)eq(700,900,['6','×','3','＝','18'],64,4.2,t,.25,{al:'center'});if(t>8.5)tag(700,1010,'共 4 個 0',44,{sc:pop(t,8.7)});if(t>12.5)tag(700,1130,'180000',60,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{T('2400 × 50',700,760,90,INK,{al:'center'});eq(700,900,['24','×','5','＝','120'],64,17.2,t,.25,{al:'center'});if(t>21.5)tag(700,1060,'120 ＋ 000 → 120000',48,{sc:pop(t,21.7),bg:YEL,col:RED})}}});

},
'1-3':()=>{
V=mk({grade:'四下',code:'1-3',unit:'多位數的乘與除',title:'除以三位數',pal:2,ck:'pig',dt:'試商',stageTitle:'小豬試商',stageSub:'除數看成整百',
caps:[[0,'1924÷236，','商是多少？'],[4,'236 看成 200：','1924 裡大約有幾個 200？'],[9,'約 9 個？','試 9：236×9＝2124'],[13,'2124 比 1924 大，','太大了！商減 1'],[17,'試 8：236×8＝1888，','1924－1888＝36'],[21.5,'36 比 236 小，','商 8 餘 36 ✓'],[25.5,'太大減 1，','餘數太大加 1！'],[29.5,'換你試試：','試商'],[37,'看成整百來試，','再調整！']],
side:[[5,'236 看成 200'],[13.5,'乘回去太大 → 商減 1',1],[22,'1924÷236＝8…36']],
tryQ:'1500÷312＝？',tryA:[[31.5,'312 看成 300'],[33,'試 4：312×4＝1248'],[34.5,'4 餘 252',1]],
stage(t){tag(700,700,'1924 ÷ 236',64);if(t>4)T('236 ≈ 200',700,820,44,MUT,{al:'center'});if(t>9)eq(700,940,['236×9＝2124'],52,9.2,t,.3,{al:'center',col:()=>t>13?RED:INK});if(t>13)T('✗ 太大',1050,950,40,RED);if(t>17)eq(700,1060,['236×8＝1888','，','餘 36'],52,17.2,t,.3,{al:'center',col:i=>i===2?GRN:INK});if(t>21.5)tag(700,1170,'商 8 餘 36',48,{sc:pop(t,21.7),bg:YEL,col:RED})}});

},
'1-4':()=>{
V=mk({grade:'四下',code:'1-4',unit:'多位數的乘與除',title:'末幾位為 0 的除法',pal:3,ck:'bear',dt:'劃掉 0',stageTitle:'熊熊劃掉 0',stageSub:'同時去掉一樣多個 0',
caps:[[0,'3800÷200，','怎麼算比較快？'],[4,'兩個數末尾都有 0，','同時劃掉 2 個！'],[8.5,'變成 38÷2，','＝19'],[12.5,'商不變！','3800÷200＝19'],[17,'7200÷90：','各劃掉 1 個 0。'],[21,'720÷9','＝80'],[25,'去掉的 0 要','一樣多！'],[29.5,'換你試試：','算算看'],[37,'同時去掉一樣多的 0，','商不變！']],
side:[[5,'同時劃掉一樣多的 0',1],[9,'38÷2＝19'],[21.5,'720÷9＝80']],
tryQ:'5600÷700＝？',tryA:[[31.5,'劃掉 2 個 0'],[33,'56÷7'],[34.5,'8',1]],
stage(t){const strike=(x,y,w)=>{X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(x,y+10);X.lineTo(x+w,y-50);X.stroke()};
 if(t<17){T('3800 ÷ 200',700,780,96,INK,{al:'center'});if(t>4){strike(540,780,110);strike(830,780,110)}if(t>8.5)eq(700,940,['38','÷','2','＝','19'],72,8.7,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>12.5)tag(700,1080,'商不變！',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{T('7200 ÷ 90',700,780,96,INK,{al:'center'});if(t>17.5){strike(600,780,52);strike(880,780,52)}eq(700,940,['720','÷','9','＝','80'],72,21.2,t,.25,{al:'center',col:i=>i===4?RED:INK})}}});

},
'10-1':()=>{
V=mk({grade:'四下',code:'10-1',unit:'體積',title:'認識體積',pal:2,ck:'mouse',dt:'佔多少空間',stageTitle:'小鼠的積木盒',stageSub:'物體佔空間的大小',
caps:[[0,'哪一個','比較大？'],[4,'物體佔空間的大小，','叫做體積。'],[8.5,'用一樣的小積木堆，','數一數！'],[12.5,'左邊 8 個，','右邊 6 個。'],[16.5,'8＞6，','左邊體積比較大！'],[20.5,'形狀不一樣，','體積可能一樣！'],[25,'積木個數一樣，','體積就一樣。'],[29.5,'換你試試：','比一比'],[37,'體積：','佔空間的大小！']],
side:[[5,'體積＝佔空間的大小',1],[13,'8 個＞6 個'],[21,'形狀不同，體積可能相同']],
tryQ:'一個用 12 個積木堆、一個用 10 個積木堆，哪個體積大？',tryA:[[31.5,'12＞10'],[33.5,'12 個那個',1]],
stage(t){const cube=(x,y,s,c)=>{X.save();X.fillStyle=c;X.beginPath();X.moveTo(x,y);X.lineTo(x+s,y);X.lineTo(x+s,y+s);X.lineTo(x,y+s);X.closePath();X.fill();X.fillStyle='rgba(255,255,255,.45)';X.beginPath();X.moveTo(x,y);X.lineTo(x+s*.35,y-s*.35);X.lineTo(x+s*1.35,y-s*.35);X.lineTo(x+s,y);X.closePath();X.fill();X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.moveTo(x+s,y);X.lineTo(x+s*1.35,y-s*.35);X.lineTo(x+s*1.35,y+s*.65);X.lineTo(x+s,y+s);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=2;X.strokeRect(x,y,s,s);X.restore()};
 const s=80,A=t<20.5?[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]]:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]],B=t<20.5?[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]]:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]];
 A.slice().sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([c,r],i)=>{if(t>8.5||t<4)cube(280+c*s,1000-r*s-s,s,'#8fb3d9')});B.slice().sort((a,b)=>b[1]-a[1]||a[0]-b[0]).forEach(([c,r])=>{if(t>8.5||t<4)cube(900+c*s,1000-r*s-s,s,'#f27a8a')});
 if(t>=4&&t<8.5){sticker(()=>rr(280,840,320,160,20),'#8fb3d9',{border:10,lw:5});sticker(()=>rr(900,840,240,160,20),'#f27a8a',{border:10,lw:5})}
 if(t>12.5&&t<20.5){T('8 個',440,1070,44,INK,{al:'center'});T('6 個',1020,1070,44,INK,{al:'center'})}if(t>16.5&&t<20.5)tag(700,700,'8＞6',52,{sc:pop(t,16.7),bg:YEL,col:RED});if(t>20.5){T('6 個',520,1070,44,INK,{al:'center'});T('6 個',1020,1070,44,INK,{al:'center'});tag(760,700,'體積一樣！',48,{sc:pop(t,21),bg:YEL,col:RED})}}});

},
'10-2':()=>{
V=mk({grade:'四下',code:'10-2',unit:'體積',title:'立體堆疊',pal:3,ck:'pig',dt:'看不見的',stageTitle:'小豬疊方塊',stageSub:'藏在下面的也要數',
caps:[[0,'這堆積木，','有幾個？'],[4,'上面看得到 1 個，','下面藏了好幾個！'],[8.5,'一層一層數：','底層 3×2＝6 個'],[13,'上層 2 個，','共 8 個！'],[17.5,'看不見的積木，','也要數進去。'],[21.5,'從上面看、前面看，','形狀不一樣！'],[25.5,'分層數，','不漏數！'],[29.5,'換你試試：','有幾個？'],[37,'一層一層數，','看不見的也要算！']],
side:[[9,'底層 6 個'],[13.5,'上層 2 個'],[14,'共 8 個',1],[18,'看不見的也要算']],
tryQ:'底層 3×3＝9 個，上面再疊 4 個，共幾個？',tryA:[[31.5,'9＋4'],[33.5,'13 個',1]],
stage(t){const s=90,iso=(c,r,h)=>[560+c*s-r*s*.5,960-h*s+r*s*.45-0];const cube=(c,r,h,col,a=1)=>{const [x,y]=iso(c,r,h);X.save();X.globalAlpha=a;X.fillStyle=col;X.fillRect(x,y,s,s);X.fillStyle='rgba(255,255,255,.45)';X.beginPath();X.moveTo(x,y);X.lineTo(x+s*.5,y-s*.45);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s,y);X.closePath();X.fill();X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.moveTo(x+s,y);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s*1.5,y+s*.55);X.lineTo(x+s,y+s);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=2;X.strokeRect(x,y,s,s);X.restore()};
 const bottom=[];for(let r=1;r>=0;r--)for(let c=0;c<3;c++)bottom.push([c,r]);const lift=t>8.5&&t<13?sm((t-8.7)/.8)*140:t>=13&&t<17.5?140*(1-sm((t-13)/.8)):0;
 bottom.forEach(([c,r])=>cube(c,r,0,t>8.5?'#8fb3d9':'#c9c3dc'));[[0,1],[1,1]].forEach(([c,r])=>{const [x,y]=iso(c,r,1);X.save();X.translate(0,-lift);cube(c,r,1,t>13?'#f27a8a':'#c9c3dc');X.restore()});
 if(t>8.5)tag(1150,900,'底層 6',40,{sc:pop(t,8.7)});if(t>13)tag(1150,780,'上層 2',40,{sc:pop(t,13.2)});if(t>13.5)tag(1150,1020,'共 8 個',48,{sc:pop(t,13.7),bg:YEL,col:RED})}});

},
'10-3':()=>{
V=mk({grade:'四下',code:'10-3',unit:'體積',title:'立方公分',pal:0,ck:'fox',dt:'cm³',stageTitle:'狐狸的方糖',stageSub:'1 立方公分的正方體',
caps:[[0,'體積的單位，','是什麼？'],[4,'邊長 1 公分的正方體，','體積 1 立方公分。'],[8.5,'寫成','1 cm³'],[12.5,'長 4、寬 3、高 2，','用 1 cm³ 方糖排…'],[16.5,'一層 4×3＝12 個，','2 層！'],[20.5,'12×2＝24，','體積 24 cm³！'],[25,'一顆方糖，','大約 1 cm³。'],[29.5,'換你試試：','體積多少？'],[37,'數有幾個 1 cm³，','就是體積！']],
side:[[5,'1 立方公分＝1 cm³',1],[17,'一層 12 個'],[21,'12×2＝24 cm³']],
tryQ:'長 5、寬 2、高 3 公分的長方體，用 1 cm³ 積木排，共幾 cm³？',tryA:[[31.5,'一層 5×2＝10'],[33,'10×3'],[34.5,'30 cm³',1]],
stage(t){const s=70,iso=(c,r,h)=>[460+c*s+r*s*.5,980-h*s-r*s*.45];const cube=(c,r,h,col)=>{const [x,y]=iso(c,r,h);X.save();X.fillStyle=col;X.fillRect(x,y,s,s);X.fillStyle='rgba(255,255,255,.5)';X.beginPath();X.moveTo(x,y);X.lineTo(x+s*.5,y-s*.45);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s,y);X.closePath();X.fill();X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.moveTo(x+s,y);X.lineTo(x+s*1.5,y-s*.45);X.lineTo(x+s*1.5,y+s*.55);X.lineTo(x+s,y+s);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=2;X.strokeRect(x,y,s,s);X.restore()};
 if(t<12.5){X.save();X.translate(-100,-60);X.scale(2,2);X.translate(-230,-500);cube(0,0,0,'#fdf0c4');X.restore();T('1 公分',560,1060,34,INK,{al:'center'});if(t>8.5)tag(1000,860,'1 cm³',56,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const n=Math.min(24,Math.floor((t-12.7)/.12)+1);let k=0;for(let h=0;h<2;h++)for(let r=2;r>=0;r--)for(let c=0;c<4;c++){if(k++<n)cube(c,r,h,h?'#f27a8a':'#8fb3d9')}if(t>16.5)tag(1150,760,'4×3＝12',40,{sc:pop(t,16.7)});if(t>20.5)tag(1150,900,'12×2＝24 cm³',44,{sc:pop(t,20.7),bg:YEL,col:RED})}}});

},
'2-1':()=>{
V=mk({grade:'四下',code:'2-1',unit:'四邊形',title:'垂直和平行',pal:0,ck:'chick',dt:'⊥ ∥',stageTitle:'小雞的鐵軌',stageSub:'相交成直角，永不相交',
caps:[[0,'兩條直線','有什麼關係？'],[4,'相交成直角，','互相垂直！'],[8.5,'用 ⊥ 表示，','4 個角都是 90°。'],[12.5,'兩條直線','都垂直於同一條線…'],[17,'它們永遠不會相交，','叫做平行！'],[21,'用 ∥ 表示。','像鐵軌一樣。'],[25,'平行線之間的距離','處處相等！'],[29.5,'換你試試：','其他角幾度？'],[37,'垂直：成直角；','平行：不相交！']],
side:[[5,'相交成直角＝垂直'],[9,'4 個角都 90°'],[17.5,'永不相交＝平行',1],[25.5,'平行線距離處處相等']],
tryQ:'兩線相交，一個角是 90°，其他 3 個角是幾度？',tryA:[[31.5,'垂直'],[33.5,'都是 90°',1]],
stage(t){const ln=(a,b,c=INK,w=8)=>{X.strokeStyle=c;X.lineWidth=w;X.lineCap='round';X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()};
 if(t<12.5){ln([250,900],[1100,900]);const p=sm((t-4.2)/1);ln([680,900-320*p],[680,900+260*p],RED);if(t>8.5){[[680,900,0],[680,900,1],[680,900,2],[680,900,3]].forEach(([x,y,k])=>{X.strokeStyle=BLU;X.lineWidth=4;const dx=k%2?-1:1,dy=k<2?-1:1;X.strokeRect(x+(dx<0?-40:0),y+(dy<0?-40:0),40,40)});tag(1050,700,'⊥ 垂直',48,{bg:YEL,col:RED})}}
 else{ln([300,1120],[1100,1120]);ln([450,620],[450,1150],RED);ln([900,620],[900,1150],RED);if(t>17)tag(680,700,'∥ 平行',48,{sc:pop(t,17.2),bg:YEL,col:RED});if(t>25){for(let y=720;y<=1020;y+=150){X.strokeStyle=BLU;X.lineWidth=3;X.setLineDash([8,8]);X.beginPath();X.moveTo(450,y);X.lineTo(900,y);X.stroke();X.setLineDash([])}}}}});

},
'2-2':()=>{
V=mk({grade:'四下',code:'2-2',unit:'四邊形',title:'認識各類四邊形',pal:1,ck:'cat',dt:'四邊形',stageTitle:'小貓的四邊形家族',stageSub:'鄰邊、對邊、對角線',
caps:[[0,'四邊形有','哪些部分？'],[4,'相鄰的邊：鄰邊；','相對的邊：對邊。'],[8.5,'連接不相鄰的頂點：','對角線，有 2 條。'],[13,'一組對邊平行：','梯形'],[17,'兩組對邊平行：','平行四邊形'],[21,'四邊等長的平行四邊形：','菱形'],[25,'有直角的：','長方形、正方形'],[29.5,'換你試試：','有幾條？'],[37,'看邊和角，','分出四邊形！']],
side:[[5,'鄰邊、對邊、對角'],[9,'對角線 2 條'],[13.5,'梯形：一組平行'],[17.5,'平行四邊形：兩組平行',1]],
tryQ:'四邊形有幾條對角線？正方形的對角線一樣長嗎？',tryA:[[31.5,'2 條'],[33.5,'一樣長',1]],
stage(t){if(t<13){const P=[[300,700],[900,680],[1000,1080],[260,1060]];tri(P,'#fde1c4');if(t>4){X.strokeStyle=BLU;X.lineWidth=12;X.beginPath();X.moveTo(300,700);X.lineTo(900,680);X.stroke();X.strokeStyle=RED;X.beginPath();X.moveTo(1000,1080);X.lineTo(260,1060);X.stroke()}if(t>8.5){X.strokeStyle='#9ad08a';X.lineWidth=6;X.setLineDash([12,8]);X.beginPath();X.moveTo(300,700);X.lineTo(1000,1080);X.moveTo(900,680);X.lineTo(260,1060);X.stroke();X.setLineDash([])}}
 else{const S=[['梯形',[[0,0],[160,0],[220,180],[-60,180]],'#f7b6c2',13],['平行四邊形',[[40,0],[260,0],[220,180],[0,180]],'#bfe3f5',17],['菱形',[[110,0],[220,110],[110,220],[0,110]],'#ffd84d',21],['長方形',[[0,20],[240,20],[240,180],[0,180]],'#9ad08a',25]];S.forEach(([n,P,c,t0],i)=>{const k=pop(t,t0);if(k<=0)return;X.save();X.translate(220+i*300,700);X.scale(k,k);tri(P,c,{border:10,lw:5});X.restore();T(n,330+i*300,980,36,INK,{al:'center'})})}}});

},
'2-3':()=>{
V=mk({grade:'四下',code:'2-3',unit:'四邊形',title:'分割四邊形',pal:2,ck:'frog',dt:'剪開',stageTitle:'青蛙剪四邊形',stageSub:'沿對角線剪開',
caps:[[0,'沿對角線剪開，','會得到什麼？'],[4,'得到','2 個三角形！'],[8.5,'平行四邊形剪開，','兩個三角形疊得起來嗎？'],[13,'轉一轉，','完全疊合：全等！'],[17,'長方形、正方形、菱形','也一樣全等。'],[21,'梯形剪開呢？','兩個三角形不全等！'],[25,'因為梯形','兩組對邊不都平行。'],[29.5,'換你試試：','全等嗎？'],[37,'平行四邊形家族，','剪開都全等！']],
side:[[5,'剪開得 2 個三角形'],[13.5,'平行四邊形：全等',1],[21.5,'梯形：不全等']],
tryQ:'菱形沿一條對角線剪開，兩個三角形全等嗎？',tryA:[[31.5,'菱形是平行四邊形'],[33.5,'全等',1]],
sfx:[[4.3,'whoosh'],[13.2,'whoosh']],
stage(t){if(t<21){const sp=sm((t-4.3)/.8)*50,rot=sm((t-13.2)/1.5);const T1=[[300,1060],[1100,680],[500,680]],T2=[[300,1060],[900,1060],[1100,680]];tri(T1.map(([x,y])=>[x-sp,y-sp]),'#bfe3f5');const c2=[(300+900+1100)/3,(1060+1060+680)/3],c1=[(300+1100+500)/3-sp,(1060+680+680)/3-sp];X.save();X.translate(lerp(c2[0]+sp,c1[0],rot),lerp(c2[1]+sp,c1[1],rot));X.rotate(rot*Math.PI);tri(T2.map(([x,y])=>[x-c2[0],y-c2[1]]),'rgba(246,166,60,.8)');X.restore();if(t>13)tag(1200,1000,'全等！',48,{sc:pop(t,14.8),bg:YEL,col:RED})}
 else{tri([[300,1060],[1000,1060],[800,700]],'#f7b6c2');tri([[300,1060],[800,700],[450,700]],'#c9e7b5');tag(1150,760,'不全等',48,{sc:pop(t,21.3),col:RED})}}});

},
'3-1':()=>{
V=mk({grade:'四下',code:'3-1',unit:'概數',title:'生活中的概數',pal:3,ck:'bunny',dt:'大約',stageTitle:'兔兔看新聞',stageSub:'不需要很精確的時候',
caps:[[0,'「操場大約有 300 人」，','是剛好 300 嗎？'],[4,'不一定！','這是概數。'],[8.5,'大約、左右、','多、將近…'],[12.5,'都是','概數的說法。'],[17,'「一本書 125 元」','是準確的數。'],[21,'價錢、成績，','需要準確！'],[25,'人數、距離，','常用概數。'],[29.5,'換你試試：','是概數嗎？'],[37,'不需要很精確時，','就用概數！']],
side:[[5,'概數：大約的數'],[9,'大約、左右、多、將近',1],[21.5,'價錢要準確']],
tryQ:'「地球到月球將近 40 萬公里」的 40 萬是概數嗎？',tryA:[[31.5,'有「將近」'],[33.5,'是概數',1]],
stage(t){const words=['大約','左右','多','將近'];if(t<17){tag(700,720,'操場大約有 300 人',52);if(t>8.5)words.forEach((w,i)=>tag(330+i*240,900,w,48,{sc:pop(t,8.7+i*.3),bg:YEL,col:RED}));for(let i=0;i<14;i++)critter(240+i*70,1120,.25,['bear','cat','bunny','pig'][i%4],t,'smile',{ph:i})}
 else{tag(450,780,'書 125 元',48);tag(950,780,'準確',44,{bg:'#bfe3f5'});if(t>25){tag(450,980,'約 2 萬人',48);tag(950,980,'概數',44,{bg:YEL,col:RED})}}}});

},
'3-2':()=>{
V=mk({grade:'四下',code:'3-2',unit:'概數',title:'無條件進入法',pal:0,ck:'pig',dt:'進 1',stageTitle:'小豬買箱子',stageSub:'後面不是 0 就進 1',
caps:[[0,'6370 取到千位，','用無條件進入法？'],[4,'看千位後面：','370，不是 0！'],[8.5,'千位就進 1：','6 → 7'],[12.5,'後面都變 0：','7000'],[16.5,'什麼時候用？','裝箱、買票！'],[21,'213 人坐車，每車 50 人，','需要幾輛？'],[25,'4 輛不夠，','要進 1：5 輛！'],[29.5,'換你試試：','取到百位'],[37,'不是 0 就進 1，','後面全變 0！']],
side:[[5,'看要取的位後面'],[9,'不是 0 就進 1',1],[13,'6370 → 7000'],[25.5,'坐車、裝箱用進入法']],
tryQ:'4201 用無條件進入法取到百位是多少？',tryA:[[31.5,'百位後面 01 不是 0'],[33,'2 → 3'],[34.5,'4300',1]],
stage(t){if(t<16.5){const D=t<12.5?['6','3','7','0']:['7','0','0','0'];D.forEach((d,i)=>{X.save();rr(380+i*170,700,150,200,26);X.fillStyle=i===0?'#f7b6c2':(t>4&&t<12.5?YEL:'#fff');X.fill();X.restore();T(d,455+i*170,840,120,i===0&&t>8.5?RED:INK,{al:'center'})});T('千位',455,950,34,MUT,{al:'center'});if(t>8.5&&t<12.5)tag(455,640,'＋1',40,{col:RED})}
 else{for(let b=0;b<5;b++){const s=pop(t,21.2+b*.3);if(s<=0)continue;X.save();X.translate(270+b*220,880);X.scale(s,s);sticker(()=>rr(-90,-60,180,120,24),b<4?'#f6c66b':'#f27a8a',{border:10,lw:4});T(b<4?'50 人':'13 人',0,14,36,INK,{al:'center'});X.restore()}if(t>25)tag(700,1080,'要 5 輛車',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'3-3':()=>{
V=mk({grade:'四下',code:'3-3',unit:'概數',title:'無條件捨去法',pal:1,ck:'mouse',dt:'捨去',stageTitle:'小鼠裝盒子',stageSub:'後面全部捨去',
caps:[[0,'4386 取到百位，','用無條件捨去法？'],[4,'百位後面：','86，不管多少…'],[8.5,'全部捨去，','變成 0！'],[12.5,'4386','→ 4300'],[16.5,'什麼時候用？','能裝滿幾盒！'],[21,'87 顆蘋果，每盒 10 顆，','能裝滿幾盒？'],[25,'剩下 7 顆裝不滿，','捨去：8 盒！'],[29.5,'換你試試：','取到千位'],[37,'不管後面多少，','全部捨去！']],
side:[[5,'看要取的位後面'],[9,'全部捨去變 0',1],[13,'4386 → 4300'],[25.5,'裝滿幾盒用捨去法']],
tryQ:'7999 用無條件捨去法取到千位是多少？',tryA:[[31.5,'999 全部捨去'],[33.5,'7000',1]],
stage(t){if(t<16.5){const D=t<12.5?['4','3','8','6']:['4','3','0','0'];D.forEach((d,i)=>{X.save();rr(380+i*170,700,150,200,26);X.fillStyle=i===1?'#bfe3f5':(t>4&&i>1&&t<12.5?'#ddd':'#fff');X.fill();X.restore();T(d,455+i*170,840,120,INK,{al:'center'})});T('百位',625,950,34,MUT,{al:'center'})}
 else{for(let b=0;b<9;b++){X.save();rr(230+b*120,800,100,100,18);X.fillStyle=b<8?'#f6c66b':'#eee';X.fill();X.restore();if(b<8)objGrid('apple',280+b*120,850,10,5,16,.25);else objGrid('apple',280+b*120,850,7,4,18,.25)}if(t>25)tag(700,1060,'裝滿 8 盒',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'3-4':()=>{
V=mk({grade:'四下',code:'3-4',unit:'概數',title:'四捨五入法',pal:2,ck:'owl',dt:'4 捨 5 入',stageTitle:'貓頭鷹的數線',stageSub:'看下一位：0～4 捨、5～9 入',
caps:[[0,'3482 取到千位，','用四捨五入法？'],[4,'看千位的下一位：','百位是 4。'],[8.5,'0～4 捨去：','3000！'],[12.5,'3682 呢？','百位是 6。'],[16.5,'5～9 進 1：','4000！'],[21,'在數線上看：','比較靠近哪一個？'],[25,'3482 靠近 3000，','3682 靠近 4000！'],[29.5,'換你試試：','取到百位'],[37,'看下一位，','四捨五入！']],
side:[[5,'看下一位'],[9,'0～4 捨去'],[17,'5～9 進 1',1],[25.5,'看靠近哪一個']],
tryQ:'5749 用四捨五入法取到百位？',tryA:[[31.5,'十位是 4'],[33,'捨去'],[34.5,'5700',1]],
stage(t){if(t<21){const D=(t<12.5?'3482':'3682').split('');D.forEach((d,i)=>{X.save();rr(380+i*170,700,150,200,26);X.fillStyle=i===1&&t>4?YEL:'#fff';X.fill();X.restore();T(d,455+i*170,840,120,INK,{al:'center'})});if(t>8.5)tag(700,1030,t<12.5?'→ 3000':t<16.5?'?':'→ 4000',56,{sc:pop(t,t<12.5?8.7:16.7),bg:YEL,col:RED})}
 else{numline(240,900,960,3000,4000,100,{fs:26,big:(v,i)=>i%5===0});[[3482,'#bfe3f5'],[3682,'#f7b6c2']].forEach(([v,c],i)=>{const x=240+(v-3000)/1000*960;tag(x,800+i*0,String(v),36,{sc:pop(t,21.2+i*.4),bg:c});if(t>25)arrowA(x,840,i?1200:240,870,i?RED:BLU,4,.4)})}}});

},
'3-5':()=>{
V=mk({grade:'四下',code:'3-5',unit:'概數',title:'應用概數做估算',pal:3,ck:'fox',dt:'估算',stageTitle:'狐狸估一估',stageSub:'先取概數再計算',
caps:[[0,'23860＋15490，','大約是多少？'],[4,'取到千位（四捨五入）：','24000＋15000'],[8.5,'＝39000，','大約 39000！'],[12.5,'估算很快，','檢查答案也好用！'],[17,'帶 1000 元，','買 298 元和 512 元的東西。'],[21,'用進入法估：','300＋600＝900'],[25,'估大一點也夠，','錢一定夠！'],[29.5,'換你試試：','大約多少？'],[37,'先取概數，','再快速計算！']],
side:[[5,'先取概數'],[9,'約 39000',1],[21.5,'估大一點看夠不夠']],
tryQ:'4890－2130 大約是多少？（取到千位）',tryA:[[31.5,'5000－2000'],[33.5,'約 3000',1]],
stage(t){if(t<17){eq(700,760,['23860','＋','15490'],70,null,t,0,{al:'center'});if(t>4)eq(700,890,['24000','＋','15000'],70,4.2,t,.3,{al:'center',col:()=>BLU});if(t>8.5)tag(700,1030,'≈ 39000',60,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{coin(380,800,1000,1.6);tag(760,760,'298 元',44);tag(1060,760,'512 元',44);if(t>21){tag(760,880,'≈ 300',40,{col:BLU});tag(1060,880,'≈ 600',40,{col:BLU});tag(900,1040,'300＋600＝900＜1000 ✓',44,{sc:pop(t,22),bg:YEL,col:GRN})}}}});

},
'4-1':()=>{
V=mk({grade:'四下',code:'4-1',unit:'數量規律',title:'圖形的規律',pal:0,ck:'chick',dt:'○△△',stageTitle:'小雞排圖形',stageSub:'找出一組有幾個',
caps:[[0,'○△△○△△…','第 20 個是什麼？'],[4,'一組是 ○△△，','3 個一組！'],[8.5,'20÷3＝6 餘 2，','6 組多 2 個。'],[13,'餘 2：','一組的第 2 個是 △！'],[17,'越排越多的圖形：','1、4、9、16…'],[21.5,'第 n 個是','n×n 個！'],[25.5,'第 6 個是','36 個！'],[29.5,'換你試試：','第幾個是什麼？'],[37,'找出一組，','用除法看餘數！']],
side:[[5,'3 個一組'],[9,'20÷3＝6 餘 2'],[13.5,'看餘數找位置',1],[22,'正方形：n×n']],
tryQ:'★●●●★●●●…第 25 個是什麼？',tryA:[[31.5,'4 個一組'],[33,'25÷4＝6 餘 1'],[34.5,'★',1]],
stage(t){if(t<17){const K=['ci','tri','tri'];const n=Math.min(20,Math.floor((t-1)/.15));for(let i=0;i<20;i++){if(i>=n)continue;const x=190+(i%10)*110,y=720+Math.floor(i/10)*130;obj(K[i%3],x,y,.9,{c:i%3?'#ffd84d':'#f7b6c2'})}if(t>4)for(let g=0;g<6;g++){const i0=g*3,x=190+(i0%10)*110-45,y=720+Math.floor(i0/10)*130;}eq(700,1020,['20','÷','3','＝','6','餘','2'],60,8.7,t,.2,{al:'center',col:i=>i===6?RED:INK});if(t>13){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(190+9*110,850,52,0,7);X.stroke()}}
 else{[1,2,3,4].forEach((k,i)=>{const s=pop(t,17.2+i*.5);if(s<=0)return;const u=26;for(let a=0;a<k;a++)for(let b=0;b<k;b++)sticker(()=>rr(220+i*270+a*u,960-k*u+b*u,u-4,u-4,4),'#9ad08a',{border:4,lw:2});T(String(k*k),260+i*270,1040,40,RED,{al:'center'})});if(t>21.5)tag(1150,720,'n × n',48,{sc:pop(t,21.7),bg:YEL,col:RED})}}});

},
'4-2':()=>{
V=mk({grade:'四下',code:'4-2',unit:'數量規律',title:'數字的規律',pal:1,ck:'panda',dt:'數表',stageTitle:'熊貓的數表',stageSub:'往右、往下各加多少',
caps:[[0,'每列 5 個數，從 1 寫起，','32 在哪？'],[4,'往右一格：','加 1'],[8.5,'往下一格：','加 5'],[12.5,'32÷5＝6 餘 2，','前 6 列寫滿。'],[17,'餘 2：','第 7 列第 2 個！'],[21,'整除呢？35÷5＝7，','在第 7 列最後一個。'],[25,'找出規律，','就能推出位置！'],[29.5,'換你試試：','在第幾列？'],[37,'看每列幾個，','用除法找位置！']],
side:[[5,'往右 ＋1'],[9,'往下 ＋5'],[17.5,'32 在第 7 列第 2 個',1]],
tryQ:'每列 6 個數從 1 寫起，50 在第幾列第幾個？',tryA:[[31.5,'50÷6＝8 餘 2'],[33.5,'第 9 列第 2 個',1]],
stage(t){for(let i=1;i<=35;i++){const r=Math.floor((i-1)/5),c=(i-1)%5;const x=280+c*110,y=640+r*78;X.save();rr(x,y,96,68,14);X.fillStyle=i===32&&t>17?YEL:(t>12.5&&t<17&&i<=30?'#bfe3f5':'#fff');X.fill();X.restore();T(String(i),x+48,y+48,34,i===32&&t>17?RED:INK,{al:'center'})}
 if(t>4&&t<8.5)arrowA(330,630,440,630,RED,4,.5);if(t>8.5&&t<12.5){X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(320,700);X.lineTo(320,760);X.stroke();T('＋5',260,740,30,RED,{al:'center'})}
 if(t>12.5)eq(1080,760,['32','÷','5','＝','6','餘','2'],44,12.7,t,.2,{al:'center',col:i=>i===6?RED:INK});if(t>17)tag(1080,880,'第 7 列第 2 個',40,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'4-3':()=>{
V=mk({grade:'四下',code:'4-3',unit:'數量規律',title:'奇偶數的規律',pal:2,ck:'cat',dt:'奇＋奇',stageTitle:'小貓配對',stageSub:'兩兩一組看剩不剩',
caps:[[0,'奇數＋奇數，','是奇數還是偶數？'],[4,'奇數兩兩配對，','會剩 1 個。'],[8.5,'兩個奇數合起來，','剩下的又配成一對！'],[12.5,'奇數＋奇數','＝偶數！'],[16.5,'偶數＋偶數','＝偶數'],[20.5,'奇數＋偶數','＝奇數'],[24.5,'減法也一樣！',''],[29.5,'換你試試：','奇數還是偶數？'],[37,'看剩不剩一個，','就知道奇偶！']],
side:[[13,'奇＋奇＝偶',1],[17,'偶＋偶＝偶'],[21,'奇＋偶＝奇']],
tryQ:'35＋48 的答案是奇數還是偶數？',tryA:[[31.5,'奇數＋偶數'],[33.5,'奇數',1]],
stage(t){const pairs=(x,n,col,lone)=>{for(let i=0;i<n;i++){const r=Math.floor(i/2),c=i%2;obj('dot',x+c*50,720+r*55,1,{c:col})}};
 if(t<16.5){const m=sm((t-8.7)/1);pairs(300,5,'#f7b6c2');pairs(lerp(700,360,0),3,'#bfe3f5');T('5',325,1060,44,INK,{al:'center'});T('3',725,1060,44,INK,{al:'center'});if(t>8.5){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.arc(300,940,30,0,7);X.stroke();X.beginPath();X.arc(700,830,30,0,7);X.stroke();arrowA(330,940,670,840,RED,4,.6)}if(t>12.5)tag(1100,880,'5＋3＝8 偶數',44,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{[['偶＋偶＝偶','#bfe3f5',16.5],['奇＋偶＝奇','#f7b6c2',20.5],['奇－奇＝偶','#ffd84d',24.5]].forEach(([s,c,t0],i)=>{const k=pop(t,t0);if(k<=0)return;X.save();X.translate(700,740+i*150);X.scale(k,k);rr(-280,-55,560,110,40);X.fillStyle=c;X.fill();T(s,0,18,56,INK,{al:'center'});X.restore()})}}});

},
'5-1':()=>{
V=mk({grade:'四下',code:'5-1',unit:'小數乘法',title:'一位小數乘以整數',pal:3,ck:'frog',dt:'0.6×4',stageTitle:'青蛙的果汁',stageSub:'先當整數乘，再點小數點',
caps:[[0,'0.6×4，','是多少？'],[4,'4 個 0.6：','6 個 0.1 有 4 份。'],[8.5,'24 個 0.1，','就是 2.4！'],[12.5,'直式：先當整數','6×4＝24'],[16.5,'被乘數有 1 位小數，','從右邊數 1 位點上。'],[20.5,'1.7×6：','17×6＝102 → 10.2'],[25,'小數有幾位，','積就數幾位！'],[29.5,'換你試試：','算算看'],[37,'先當整數乘，','再數位數點小數點！']],
side:[[5,'4 個 0.6'],[9,'24 個 0.1＝2.4'],[17,'數 1 位點小數點',1],[21,'1.7×6＝10.2']],
tryQ:'3.4×5＝？',tryA:[[31.5,'34×5＝170'],[33,'數 1 位'],[34.5,'17.0＝17',1]],
stage(t){if(t<12.5){for(let k=0;k<4;k++)fbar(240+k*260,760,230,70,10,6,['#f27a8a','#8fb3d9','#9ad08a','#ffd84d'][k]);T('0.6',355,880,36,INK,{al:'center'});T('0.6',615,880,36,INK,{al:'center'});T('0.6',875,880,36,INK,{al:'center'});T('0.6',1135,880,36,INK,{al:'center'});if(t>8.5)tag(700,1040,'24 個 0.1＝2.4',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const a=t<20.5?['0.6','4','2.4']:['1.7','6','10.2'];T(a[0],760,740,80,INK,{al:'right'});T('× '+a[1],760,850,80,INK,{al:'right'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(520,880);X.lineTo(780,880);X.stroke();if(t>(t<20.5?14:22))T(a[2],760,980,80,RED,{al:'right'});if(t>16.5)tag(1080,980,'數 1 位',40,{sc:pop(t,16.7)})}}});

},
'5-2':()=>{
V=mk({grade:'四下',code:'5-2',unit:'小數乘法',title:'二位小數乘以整數',pal:0,ck:'pig',dt:'0.36×7',stageTitle:'小豬的零錢',stageSub:'從右邊數 2 位',
caps:[[0,'0.36×7，','是多少？'],[4,'當整數算：','36×7＝252'],[8.5,'0.36 有 2 位小數，','從右邊數 2 位！'],[12.5,'252 → 2.52',''],[16.5,'1.25×4：','125×4＝500'],[21,'數 2 位：','5.00＝5'],[25,'末尾的 0，','可以省略！'],[29.5,'換你試試：','算算看'],[37,'小數有 2 位，','積就數 2 位！']],
side:[[5,'36×7＝252'],[9,'數 2 位',1],[13,'0.36×7＝2.52'],[21.5,'1.25×4＝5']],
tryQ:'0.45×8＝？',tryA:[[31.5,'45×8＝360'],[33,'數 2 位：3.60'],[34.5,'3.6',1]],
stage(t){const a=t<16.5?['0.36','7','252','2.52']:['1.25','4','500','5.00'];T(a[0],780,740,90,INK,{al:'right'});T('× '+a[1],780,860,90,INK,{al:'right'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(480,890);X.lineTo(800,890);X.stroke();const t1=t<16.5?4.3:16.8,t2=t<16.5?12.5:21.2;if(t>t1&&t<t2)T(a[2],780,1000,90,BLU,{al:'right'});if(t>t2)T(a[3],780,1000,90,RED,{al:'right'});if(t>(t<16.5?8.5:21)){arrowA(770,1050,690,1050,RED,4,.4);arrowA(690,1050,640,1050,RED,4,.4)}if(t>25)tag(1100,1000,'5.00＝5',44,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'5-3':()=>{
V=mk({grade:'四下',code:'5-3',unit:'小數乘法',title:'小數計算的應用',pal:1,ck:'bear',dt:'罐子',stageTitle:'熊熊的果醬',stageSub:'先想先乘還是先加',
caps:[[0,'空罐 0.25 公斤，','裝了 0.86 公斤果醬。'],[4,'一罐重：','0.25＋0.86＝1.11 公斤'],[9,'買 3 罐，','共多重？'],[13,'1.11×3','＝3.33 公斤'],[17,'一個算式：','(0.25＋0.86)×3＝3.33'],[22,'也可以分開算：','0.25×3＋0.86×3'],[26,'0.75＋2.58','＝3.33，一樣！'],[29.5,'換你試試：','共多少元？'],[37,'先想清楚步驟，','再列式！']],
side:[[5,'一罐＝1.11 公斤'],[13.5,'1.11×3＝3.33'],[17.5,'(0.25＋0.86)×3',1]],
tryQ:'一枝筆 12.5 元，買 4 枝，付 100 元，找回多少？',tryA:[[31.5,'12.5×4＝50'],[33,'100－50'],[34.5,'50 元',1]],
stage(t){for(let k=0;k<(t>9?3:1);k++){sticker(()=>rr(260+k*240,700,180,220,30),'#f7b6c2',{border:12,lw:5});sticker(()=>rr(250+k*240,670,200,50,16),'#e0a46a',{border:8,lw:4});T('果醬',350+k*240,820,36,INK,{al:'center'})}
 if(t>4)eq(1100,780,['0.25','＋','0.86','＝','1.11'],40,4.2,t,.2,{al:'center',col:i=>i===4?RED:INK});if(t>13)eq(1100,880,['1.11','×','3','＝','3.33'],40,13.2,t,.2,{al:'center',col:i=>i===4?RED:INK});if(t>17)tag(700,1050,'(0.25＋0.86)×3＝3.33',44,{sc:pop(t,17.2),bg:YEL,col:RED});if(t>22)tag(700,1170,'0.75＋2.58＝3.33',40,{sc:pop(t,22.2)})}});

},
'6-1':()=>{
V=mk({grade:'四下',code:'6-1',unit:'周長與面積',title:'長方形正方形的周長',pal:2,ck:'mouse',dt:'(長＋寬)×2',stageTitle:'小鼠繞花圃',stageSub:'長方形、正方形的周長公式',
caps:[[0,'長 16、寬 9 的長方形，','周長多少？'],[4,'繞一圈：','16＋9＋16＋9'],[8.5,'一組長＋寬，','有 2 組！'],[12.5,'(16＋9)×2','＝50 公分'],[17,'正方形 4 邊一樣長：','邊長×4'],[21,'邊長 7 公分：','7×4＝28 公分'],[25,'周長公式','記起來！'],[29.5,'換你試試：','周長多少？'],[37,'長方形 (長＋寬)×2，','正方形 邊長×4！']],
side:[[9,'長方形：(長＋寬)×2',1],[13,'(16＋9)×2＝50'],[17.5,'正方形：邊長×4'],[21.5,'7×4＝28']],
tryQ:'長 12、寬 8 公分的長方形，周長多少？',tryA:[[31.5,'(12＋8)×2'],[33.5,'40 公分',1]],
stage(t){if(t<17){sticker(()=>rr(300,700,640,360,8),'#c9e7b5',{border:14,lw:6});T('16',620,680,40,INK,{al:'center'});T('9',980,895,40,INK,{al:'center'});if(t>8.5){X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(300,700);X.lineTo(940,700);X.lineTo(940,1060);X.stroke();X.strokeStyle=BLU;X.beginPath();X.moveTo(940,1060);X.lineTo(300,1060);X.lineTo(300,700);X.stroke()}if(t>12.5)tag(1150,880,'(16＋9)×2＝50',40,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{sticker(()=>rr(400,680,380,380,8),'#ffd84d',{border:14,lw:6});['7','7','7','7'].forEach((s,i)=>T(s,[590,820,590,360][i],[660,880,1110,880][i],40,INK,{al:'center'}));if(t>21)tag(1100,880,'7×4＝28',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'6-2':()=>{
V=mk({grade:'四下',code:'6-2',unit:'周長與面積',title:'長方形正方形的面積',pal:3,ck:'cat',dt:'cm²',stageTitle:'小貓鋪地磚',stageSub:'1 平方公分的正方形',
caps:[[0,'面積怎麼量？','用小正方形！'],[4,'邊長 1 公分的正方形，','面積 1 平方公分。'],[8.5,'寫成','1 cm²'],[12.5,'長 7、寬 4：','一排 7 個，4 排。'],[16.5,'7×4＝28，','面積 28 cm²！'],[20.5,'長方形面積','＝長×寬'],[24.5,'正方形面積','＝邊長×邊長'],[29.5,'換你試試：','面積多少？'],[37,'長×寬，','就是面積！']],
side:[[5,'1 平方公分＝1 cm²'],[17,'7×4＝28 cm²'],[21,'長方形：長×寬',1],[25,'正方形：邊長×邊長']],
tryQ:'邊長 9 公分的正方形，面積是多少？',tryA:[[31.5,'9×9'],[33.5,'81 cm²',1]],
sfx:[[12.7,'run',28,.08]],
stage(t){const u=80,x0=320,y0=660;if(t<12.5){sticker(()=>rr(500,720,120,120,4),'#f27a8a',{border:12,lw:5});T('1 公分',560,700,32,INK,{al:'center'});if(t>8.5)tag(900,780,'1 cm²',56,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const n=Math.min(28,Math.floor((t-12.7)/.08)+1);for(let i=0;i<28;i++){if(i>=n)continue;const r=Math.floor(i/7),c=i%7;X.save();rr(x0+c*u+2,y0+r*u+2,u-4,u-4,6);X.fillStyle=r%2?'#bfe3f5':'#8fb3d9';X.fill();X.restore()}T('7',x0+3.5*u,y0-20,40,INK,{al:'center'});T('4',x0-30,y0+2*u+14,40,INK,{al:'center'});if(t>16.5)tag(1180,800,'7×4＝28 cm²',44,{sc:pop(t,16.7),bg:YEL,col:RED});if(t>20.5)tag(1180,920,'長×寬',44,{sc:pop(t,20.7)});if(t>24.5)tag(1180,1040,'邊長×邊長',40,{sc:pop(t,24.7)})}}});

},
'6-3':()=>{
V=mk({grade:'四下',code:'6-3',unit:'周長與面積',title:'周長和面積的關係',pal:0,ck:'bunny',dt:'16 公分',stageTitle:'兔兔圍菜園',stageSub:'周長一樣，面積一樣嗎？',
caps:[[0,'周長都是 16 公分，','面積一樣嗎？'],[4,'長 7、寬 1：','面積 7'],[8.5,'長 6、寬 2：','面積 12'],[13,'長 5、寬 3：','面積 15'],[17.5,'長 4、寬 4：','面積 16，最大！'],[22,'周長相等，','面積不一定相等！'],[26,'長和寬越接近，','面積越大。'],[29.5,'換你試試：','哪個最大？'],[37,'周長一樣，','正方形面積最大！']],
side:[[18,'正方形面積最大',1],[22.5,'周長同，面積不一定同'],[26.5,'長寬越接近越大']],
tryQ:'周長 20 公分的長方形（邊長是整數），面積最大是多少？',tryA:[[31.5,'5×5'],[33.5,'25 cm²',1]],
stage(t){const S=[[7,1,4],[6,2,8.5],[5,3,13],[4,4,17.5]];const u=60;let k=0;S.forEach((s,i)=>{if(t>s[2])k=i});const [a,b]=S[k];for(let i=0;i<a*b;i++){const r=Math.floor(i/a),c=i%a;X.save();rr(260+c*u+2,660+r*u+2,u-4,u-4,6);X.fillStyle='#9ad08a';X.fill();X.restore()}X.strokeStyle='#c98b52';X.lineWidth=10;X.strokeRect(260,660,a*u,b*u);
 grid2(800,650,[110,110,160],80,[['長','寬','面積'],...S.filter(s=>t>s[2]).map(([a,b])=>[a,b,a*b])],{head:1,fs:34,fill:i=>i===0?'#3b3552':(i===4?YEL:'#fff')})}});

},
'6-4':()=>{
V=mk({grade:'四下',code:'6-4',unit:'周長與面積',title:'認識平方公尺',pal:1,ck:'panda',dt:'m²',stageTitle:'熊貓量教室',stageSub:'1 平方公尺有多大？',
caps:[[0,'教室地板，','用 cm² 太小了！'],[4,'邊長 1 公尺的正方形，','面積 1 平方公尺。'],[8.5,'寫成','1 m²'],[12.5,'1 公尺＝100 公分，','一排 100 個 1 cm²…'],[17,'有 100 排！','100×100＝10000'],[21,'1 m²','＝10000 cm²！'],[25,'教室長 8 公尺、寬 7 公尺：','56 m²'],[29.5,'換你試試：','幾 m²？'],[37,'大面積，','用平方公尺！']],
side:[[9,'1 平方公尺＝1 m²'],[21.5,'1 m²＝10000 cm²',1],[25.5,'8×7＝56 m²']],
tryQ:'長 12 公尺、寬 9 公尺的操場，面積是幾平方公尺？',tryA:[[31.5,'12×9'],[33.5,'108 m²',1]],
stage(t){if(t<25){sticker(()=>rr(320,640,480,480,6),'#bfe3f5',{border:14,lw:6});T('1 公尺',560,625,34,INK,{al:'center'});if(t>12.5){X.strokeStyle='rgba(59,53,82,.25)';X.lineWidth=1;for(let i=1;i<100;i++){X.beginPath();X.moveTo(320+i*4.8,640);X.lineTo(320+i*4.8,1120);X.stroke();if(t>17){X.beginPath();X.moveTo(320,640+i*4.8);X.lineTo(800,640+i*4.8);X.stroke()}}}
  if(t>8.5)tag(1100,760,'1 m²',56,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>17)tag(1100,900,'100×100',44,{sc:pop(t,17.2)});if(t>21)tag(1100,1020,'＝10000 cm²',44,{sc:pop(t,21.2),bg:YEL,col:RED})}
 else{for(let r=0;r<7;r++)for(let c=0;c<8;c++){X.save();rr(300+c*70,680+r*62,66,58,6);X.fillStyle=(r+c)%2?'#c9e7b5':'#9ad08a';X.fill();X.restore()}tag(1100,880,'8×7＝56 m²',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'6-5':()=>{
V=mk({grade:'四下',code:'6-5',unit:'周長與面積',title:'複合圖形的面積',pal:2,ck:'fox',dt:'切一切',stageTitle:'狐狸切圖形',stageSub:'切成長方形再加起來',
caps:[[0,'L 形的面積，','怎麼算？'],[4,'切一刀，','變成 2 個長方形！'],[8.5,'上面 4×3＝12，','下面 8×3＝24'],[13,'12＋24','＝36 cm²'],[17,'也可以用大減小：','補成大長方形！'],[21,'8×6＝48，','缺角 4×3＝12'],[25,'48－12','＝36 cm²，一樣！'],[29.5,'換你試試：','面積多少？'],[37,'切開加起來，','或補起來減掉！']],
side:[[5,'切成長方形'],[13.5,'12＋24＝36',1],[25.5,'48－12＝36']],
tryQ:'一個 10×8 的長方形挖掉 3×2 的小長方形，剩下面積？',tryA:[[31.5,'80－6'],[33.5,'74 cm²',1]],
stage(t){const u=70,x0=300,y0=680;const L=()=>{X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+4*u,y0);X.lineTo(x0+4*u,y0+3*u);X.lineTo(x0+8*u,y0+3*u);X.lineTo(x0+8*u,y0+6*u);X.lineTo(x0,y0+6*u);X.closePath()};
 if(t>17){X.save();X.setLineDash([12,10]);X.strokeStyle=RED;X.lineWidth=5;X.strokeRect(x0,y0,8*u,6*u);X.restore();X.save();rr(x0+4*u,y0,4*u,3*u,0);X.fillStyle='rgba(224,72,108,.15)';X.fill();X.restore()}
 sticker(L,'#fde1c4',{border:14,lw:6});T('4',x0+2*u,y0-16,34,INK,{al:'center'});T('8',x0+4*u,y0+6*u+46,34,INK,{al:'center'});T('6',x0-30,y0+3*u+10,34,INK,{al:'center'});T('3',x0+4*u+26,y0+1.5*u+10,34,INK,{al:'center'});
 if(t>4&&t<17){X.strokeStyle=BLU;X.lineWidth=6;X.setLineDash([12,10]);X.beginPath();X.moveTo(x0,y0+3*u);X.lineTo(x0+4*u,y0+3*u);X.stroke();X.setLineDash([]);if(t>8.5){T('12',x0+2*u,y0+1.5*u+16,44,BLU,{al:'center'});T('24',x0+4*u,y0+4.5*u+16,44,BLU,{al:'center'})}}
 if(t>13&&t<17)tag(1150,880,'12＋24＝36',44,{sc:pop(t,13.2),bg:YEL,col:RED});if(t>21)tag(1150,820,'48－12',44,{sc:pop(t,21.2)});if(t>25)tag(1150,940,'＝36 cm²',48,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'7-1':()=>{
V=mk({grade:'四下',code:'7-1',unit:'等值分數',title:'等值分數',pal:3,ck:'owl',dt:'1/2＝2/4',stageTitle:'貓頭鷹的披薩',stageSub:'大小一樣，寫法不同',
caps:[[0,'1/2 和 2/4，','一樣大嗎？'],[4,'半個披薩','是 1/2。'],[8.5,'切成 4 片，','2 片也是一半：2/4！'],[12.5,'切成 8 片，','4 片：4/8！'],[16.5,'1/2＝2/4＝4/8，','叫做等值分數。'],[21,'分子分母','同時乘一樣的數！'],[25,'2/3＝4/6，','分子分母都 ×2'],[29.5,'換你試試：','等於多少？'],[37,'分子分母同乘同除，','大小不變！']],
side:[[17,'1/2＝2/4＝4/8',1],[21.5,'分子分母同乘一個數'],[25.5,'2/3＝4/6']],
tryQ:'3/4＝（　）/12？',tryA:[[31.5,'4×3＝12'],[33,'3×3＝9'],[34.5,'9/12',1]],
stage(t){const n=t<8.5?2:t<12.5?4:8;[2,4,8].forEach((m,i)=>{if(m>n)return;const x=300+i*360;pie(x,840,150,m,m/2,['#f27a8a','#8fb3d9','#9ad08a'][i],{crust:'#fde1c4'});X.save();X.translate(x,1080);frac(0,0,m/2,m,64,INK);X.restore()});if(t>16.5){T('＝',480,1100,64,RED,{al:'center'});T('＝',840,1100,64,RED,{al:'center'})}
 if(t>21)tag(700,640,t<25?'分子分母同 ×2':'2/3 ＝ 4/6',44,{sc:pop(t,t<25?21.2:25.2),bg:YEL,col:RED})}});

},
'7-2':()=>{
V=mk({grade:'四下',code:'7-2',unit:'等值分數',title:'異分母分數的比較與加減',pal:0,ck:'chick',dt:'通分',stageTitle:'小雞比蛋糕',stageSub:'先化成相同分母',
caps:[[0,'3/4 和 5/8，','哪個大？'],[4,'分母不一樣，','先化成一樣！'],[8.5,'3/4＝6/8，','分子分母都 ×2'],[12.5,'6/8 和 5/8：','6＞5'],[16.5,'所以','3/4＞5/8！'],[21,'1/2＋1/4？','1/2＝2/4'],[25,'2/4＋1/4','＝3/4！'],[29.5,'換你試試：','比一比'],[37,'分母不同，','先用等值分數化成一樣！']],
side:[[5,'先化成相同分母'],[9,'3/4＝6/8'],[17,'3/4＞5/8',1],[25.5,'1/2＋1/4＝3/4']],
tryQ:'2/3 和 5/6 哪個大？',tryA:[[31.5,'2/3＝4/6'],[33,'4/6＜5/6'],[34.5,'5/6 大',1]],
stage(t){if(t<21){fbar(260,700,880,90,t<8.5?4:8,t<8.5?3:6,'#f27a8a');fbar(260,860,880,90,8,5,'#8fb3d9');X.save();X.translate(1220,745);frac(0,0,t<8.5?3:6,t<8.5?4:8,52,t>8.5?RED:INK);X.restore();X.save();X.translate(1220,905);frac(0,0,5,8,52);X.restore();if(t>16.5)tag(700,1080,'3/4＞5/8',56,{sc:pop(t,16.7),bg:YEL,col:RED})}
 else{fbar(260,720,880,90,4,2,'#f27a8a');fbar(260,860,880,90,4,1,'#8fb3d9');if(t>25)fbar(260,1000,880,90,4,3,'#9ad08a',{cols:i=>i<2?'#f27a8a':'#8fb3d9'});T('1/2＝2/4',1250,770,36,INK,{al:'center'});T('1/4',1250,910,36,INK,{al:'center'});if(t>25)T('3/4',1250,1050,44,RED,{al:'center'})}}});

},
'7-3':()=>{
V=mk({grade:'四下',code:'7-3',unit:'等值分數',title:'分數和小數的互換',pal:1,ck:'mouse',dt:'7/10＝0.7',stageTitle:'小鼠的換算尺',stageSub:'分母是 10、100',
caps:[[0,'7/10，','可以寫成小數嗎？'],[4,'1/10＝0.1，','7/10 是 7 個 0.1。'],[8.5,'7/10','＝0.7'],[12.5,'分母 100 呢？','1/100＝0.01'],[17,'23/100','＝0.23'],[21,'1/2 怎麼換？','先化成 5/10！'],[25,'5/10','＝0.5'],[29.5,'換你試試：','換成小數'],[37,'分母化成 10 或 100，','就能換小數！']],
side:[[5,'1/10＝0.1'],[9,'7/10＝0.7'],[17.5,'23/100＝0.23'],[25.5,'1/2＝5/10＝0.5',1]],
tryQ:'3/4 換成小數是多少？（先化成分母 100）',tryA:[[31.5,'3/4＝75/100'],[33.5,'0.75',1]],
stage(t){if(t<12.5){fbar(260,740,880,100,10,7,'#f6a33c');T('7/10',700,920,56,INK,{al:'center'});if(t>8.5)tag(700,1060,'＝0.7',56,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else if(t<21){const u=40;for(let i=0;i<100;i++){X.save();rr(460+(i%10)*u,660+Math.floor(i/10)*u,u-3,u-3,4);X.fillStyle=i<23&&t>17?'#f27a8a':'#fff';X.fill();X.restore()}if(t>17)tag(1150,860,'23/100＝0.23',44,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{fbar(260,740,880,100,2,1,'#9ad08a');if(t>23)fbar(260,880,880,100,10,5,'#9ad08a');if(t>25)tag(700,1080,'1/2＝5/10＝0.5',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'7-4':()=>{
V=mk({grade:'四下',code:'7-4',unit:'等值分數',title:'分數數線',pal:2,ck:'frog',dt:'數線',stageTitle:'青蛙跳數線',stageSub:'0 到 1 平分成幾份',
caps:[[0,'數線上，','分數住在哪？'],[4,'0 到 1 平分成 4 份，','每格 1/4。'],[8.5,'1/4、2/4、3/4，','4/4＝1！'],[12.5,'超過 1 呢？','第 5 格是 5/4！'],[17,'5/4 也是','1 又 1/4。'],[21,'青蛙每次跳 1/4，','跳 7 次到哪？'],[25,'7/4','＝1 又 3/4！'],[29.5,'換你試試：','第幾格？'],[37,'數格子，','就知道分數！']],
side:[[5,'每格 1/4'],[9,'4/4＝1'],[13,'第 5 格＝5/4',1],[25.5,'7/4＝1 又 3/4']],
tryQ:'0 到 1 平分成 3 份，第 4 格是多少？',tryA:[[31.5,'每格 1/3'],[33,'4/3'],[34.5,'1 又 1/3',1]],
stage(t){const x0=220,w=1000,y=960,n=8;numline(x0,y,w,0,2,.25,{lab:false});for(let i=0;i<=n;i++){const x=x0+i*w/n;if(i%4===0)T(String(i/4),x,y+62,40,INK,{al:'center'});else if(t>4){X.save();X.translate(x,y+70);frac(0,0,i,4,34,i>4?RED:INK);X.restore()}}
 if(t>21){const k=Math.min(7,Math.floor((t-21.2)/.5));for(let i=0;i<k;i++){const a=x0+i*w/n,b=a+w/n;X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(a,y-14);X.quadraticCurveTo((a+b)/2,y-84,b,y-14);X.stroke()};critter(x0+k*w/n,y-120,.45,'frog',t,'happy')}
 if(t>17&&t<21)tag(x0+5*w/n,780,'5/4＝1 又 1/4',40,{bg:YEL,col:RED})}});

},
'8-1':()=>{
V=mk({grade:'四下',code:'8-1',unit:'簡化計算',title:'加與減的簡化計算',pal:3,ck:'pig',dt:'湊整',stageTitle:'小豬湊整百',stageSub:'交換順序、湊成整百',
caps:[[0,'398＋275＋602，','怎麼算比較快？'],[4,'398 和 602','湊成 1000！'],[8.5,'交換順序：','398＋602＋275'],[12.5,'1000＋275','＝1275！'],[17,'加 198？','想成加 200 再減 2！'],[21,'456＋198＝','456＋200－2＝654'],[25,'找好算的組合，','又快又準！'],[29.5,'換你試試：','算算看'],[37,'湊整百、整千，','計算更輕鬆！']],
side:[[5,'398＋602＝1000'],[13,'1000＋275＝1275',1],[21.5,'＋198＝＋200－2']],
tryQ:'537＋299＝？（用簡化計算）',tryA:[[31.5,'537＋300－1'],[33.5,'836',1]],
stage(t){if(t<17){const items=[['398',0],['275',1],['602',2]];const p=sm((t-8.7)/1);items.forEach(([s,i])=>{const pos=i===0?0:i===2?lerp(2,1,p):lerp(1,2,p);tag(380+pos*300,780,s,64,{bg:i===1?'#fff':'#ffd84d'})});if(t>4){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(380,850);X.quadraticCurveTo(530+(t>8.5?0:150),950,380+(t>8.5?300:600),850);X.stroke();T('1000',530+(t>8.5?0:150),970,40,RED,{al:'center'})}if(t>12.5)tag(700,1100,'1000＋275＝1275',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{tag(700,740,'456 ＋ 198',60);if(t>21){eq(700,900,['456','＋','200','－','2'],60,21.2,t,.25,{al:'center',col:i=>i>=2?BLU:INK});tag(700,1050,'＝654',56,{sc:pop(t,22.6),bg:YEL,col:RED})}}}});

},
'8-2':()=>{
V=mk({grade:'四下',code:'8-2',unit:'簡化計算',title:'乘與除的簡化計算',pal:0,ck:'owl',dt:'25×4',stageTitle:'貓頭鷹的好朋友數',stageSub:'25×4、125×8、5×2',
caps:[[0,'25×37×4，','怎麼算比較快？'],[4,'好朋友數：','25×4＝100！'],[8.5,'交換順序：','25×4×37'],[12.5,'100×37','＝3700！'],[17,'還有：','125×8＝1000、5×2＝10'],[21.5,'125×9×8＝','1000×9＝9000'],[25.5,'先算好算的組合，','又快又準！'],[29.5,'換你試試：','算算看'],[37,'找好朋友數，','先乘起來！']],
side:[[5,'25×4＝100'],[13,'25×37×4＝3700',1],[17.5,'125×8＝1000'],[22,'5×2＝10']],
tryQ:'5×46×2＝？',tryA:[[31.5,'5×2＝10'],[33,'10×46'],[34.5,'460',1]],
stage(t){if(t<17){const p=sm((t-8.7)/1);tag(380,780,'25',64,{bg:YEL});tag(lerp(680,980,p),780,'37',64);tag(lerp(980,680,p),780,'4',64,{bg:YEL});T('×',530,800,56,INK,{al:'center'});T('×',830,800,56,INK,{al:'center'});if(t>4)tag(530,920,'25×4＝100',40,{sc:pop(t,4.2),col:RED});if(t>12.5)tag(700,1080,'100×37＝3700',52,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{[['25×4','100','#f7b6c2'],['125×8','1000','#bfe3f5'],['5×2','10','#c9e7b5']].forEach(([a,b,c],i)=>{const k=pop(t,17.2+i*.4);if(k<=0)return;X.save();X.translate(300+i*400,820);X.scale(k,k);rr(-170,-90,340,180,36);X.fillStyle=c;X.fill();T(a,0,-10,48,INK,{al:'center'});T('＝'+b,0,60,44,RED,{al:'center'});X.restore()});if(t>21.5)tag(700,1080,'125×9×8＝9000',48,{sc:pop(t,21.7),bg:YEL,col:RED})}}});

},
'9-1':()=>{
V=mk({grade:'四下',code:'9-1',unit:'時間的計算',title:'日、時、分、秒的換算',pal:1,ck:'owl',dt:'1 日＝24 時',stageTitle:'貓頭鷹的時間尺',stageSub:'日、時、分、秒怎麼換',
caps:[[0,'1 日有幾小時？','24 小時！'],[4,'1 小時＝60 分，','1 分＝60 秒。'],[8.5,'2 日 5 時＝？時，','2×24＋5＝53 時'],[13,'150 分＝？時？分，','150÷60＝2…30'],[17.5,'150 分＝','2 時 30 分！'],[21.5,'大單位換小單位：乘','小單位換大單位：除'],[25.5,'記住進位的數：','24、60、60'],[29.5,'換你試試：','換換看'],[37,'日換時乘 24，','時換分乘 60！']],
side:[[1,'1 日＝24 時',1],[4.5,'1 時＝60 分'],[5,'1 分＝60 秒'],[9,'2 日 5 時＝53 時'],[18,'150 分＝2 時 30 分']],
tryQ:'200 秒＝？分？秒',tryA:[[31.5,'200÷60＝3…20'],[33.5,'3 分 20 秒',1]],
stage(t){const L=[['日','#f7b6c2'],['時','#bfe3f5'],['分','#c9e7b5'],['秒','#fde1c4']];L.forEach(([s,c],i)=>{const k=pop(t,.5+i*.5);if(k<=0)return;X.save();X.translate(300+i*300,760);X.scale(k,k);rr(-90,-80,180,160,40);X.fillStyle=c;X.fill();T(s,0,26,72,INK,{al:'center'});X.restore();if(i<3&&t>2+i*.6){arrowA(300+i*300+90,700,300+(i+1)*300-90,700,RED,5,.5);T(['×24','×60','×60'][i],450+i*300,650,34,RED,{al:'center'})}});
 if(t>8.5&&t<13)tag(700,1000,'2 日 5 時＝2×24＋5＝53 時',40,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>13){tag(700,960,'150÷60＝2 … 30',44,{sc:pop(t,13.2)});if(t>17.5)tag(700,1080,'2 時 30 分',52,{sc:pop(t,17.7),bg:YEL,col:RED})}}});

},
'9-2':()=>{
V=mk({grade:'四下',code:'9-2',unit:'時間的計算',title:'時間量的加減',pal:2,ck:'bunny',dt:'60 分進 1 時',stageTitle:'兔兔的練琴時間',stageSub:'同單位對齊算',
caps:[[0,'練琴 1 時 40 分，','再練 35 分？'],[4,'分和分加：','40＋35＝75 分'],[8.5,'75 分超過 60，','進 1 時！'],[12.5,'75 分＝1 時 15 分，','共 2 時 15 分！'],[17,'3 時 10 分－1 時 25 分？','10 分不夠減 25！'],[21.5,'借 1 時＝60 分：','70－25＝45 分'],[25.5,'2－1＝1 時，','答 1 時 45 分！'],[29.5,'換你試試：','算算看'],[37,'時間加減，','60 進位、借 1 當 60！']],
side:[[9,'滿 60 分進 1 時',1],[13,'1:40＋0:35＝2:15'],[22,'借 1 時＝60 分',1],[26,'3:10－1:25＝1:45']],
tryQ:'2 時 50 分＋1 時 25 分＝？',tryA:[[31.5,'50＋25＝75 分'],[33,'進 1 時'],[34.5,'4 時 15 分',1]],
stage(t){const g=(r,a,b,c,yy,col)=>{T(a,560,yy,64,col||INK,{al:'right'});T('時',620,yy,44,MUT,{al:'center'});T(b,820,yy,64,col||INK,{al:'right'});T('分',880,yy,44,MUT,{al:'center'});if(r)T(r,400,yy,64,INK,{al:'center'})};
 if(t<17){g('',' 1','40','',760);g('＋','','35','',870);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(380,900);X.lineTo(920,900);X.stroke();if(t>4&&t<12.5)g('',' 1','75','',1000,BLU);if(t>8.5&&t<12.5)tag(1100,1000,'75＝60＋15',38,{sc:pop(t,8.7),col:RED});if(t>12.5)g('',' 2','15','',1000,RED)}
 else{g('',' 3','10','',760);g('－',' 1','25','',870);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(380,900);X.lineTo(920,900);X.stroke();if(t>21.5){T('2',520,680,40,RED,{al:'center'});T('70',780,680,40,RED,{al:'center'});X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(500,760);X.lineTo(560,720);X.moveTo(760,760);X.lineTo(830,720);X.stroke()}if(t>21.5)g('','','45','',1000,RED);if(t>25.5)T('1',560,1000,64,RED,{al:'right'})}}});

},
'9-3':()=>{
V=mk({grade:'四下',code:'9-3',unit:'時間的計算',title:'兩時刻間的時間',pal:3,ck:'cat',dt:'經過多久',stageTitle:'小貓看電影',stageSub:'從開始到結束',
caps:[[0,'電影 9:40 開始，','11:15 結束。'],[4,'演了多久？','用時間線來算！'],[8.5,'9:40 到 10:00，','20 分'],[12.5,'10:00 到 11:00，','1 時'],[16.5,'11:00 到 11:15，','15 分'],[20.5,'20 分＋1 時＋15 分','＝1 時 35 分！'],[25,'也可以直式：','11:15－9:40＝1:35'],[29.5,'換你試試：','經過多久？'],[37,'先湊到整點，','再加起來！']],
side:[[9,'到整點：20 分'],[13,'1 時'],[17,'15 分'],[21,'共 1 時 35 分',1]],
tryQ:'8:45 到 10:20，經過多久？',tryA:[[31.5,'15 分＋1 時＋20 分'],[33.5,'1 時 35 分',1]],
stage(t){const x0=240,x1=1220,y=880,px=m=>x0+(m-580)/(675-580)*(x1-x0);X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(x0,y);X.lineTo(x1,y);X.stroke();[[580,'9:40'],[600,'10:00'],[660,'11:00'],[675,'11:15']].forEach(([m,s])=>{X.lineWidth=4;X.beginPath();X.moveTo(px(m),y-16);X.lineTo(px(m),y+16);X.stroke();T(s,px(m),y+64,34,INK,{al:'center'})});
 clockf(px(580),700,90,9,40);clockf(px(675),700,90,11,15);
 [[580,600,'20 分',8.5,'#f27a8a'],[600,660,'1 時',12.5,'#8fb3d9'],[660,675,'15 分',16.5,'#9ad08a']].forEach(([a,b,s,t0,c])=>{if(t<t0)return;const p=sm((t-t0)/.8);X.save();rr(px(a),y-30,(px(b)-px(a))*p,24,10);X.fillStyle=c;X.fill();X.restore();if(p>=1)T(s,(px(a)+px(b))/2,y+130,36,RED,{al:'center'})});
 if(t>20.5)tag(730,1090,'1 時 35 分',52,{sc:pop(t,20.7),bg:YEL,col:RED})}});

},
'9-4':()=>{
V=mk({grade:'四下',code:'9-4',unit:'時間的計算',title:'時刻與時間量的計算',pal:0,ck:'bear',dt:'幾點結束',stageTitle:'熊熊去郊遊',stageSub:'時刻＋時間量＝時刻',
caps:[[0,'8:50 出發，','走了 1 時 25 分。'],[4,'幾點到達？','時刻＋時間量！'],[8.5,'分：50＋25＝75，','滿 60 進 1 時'],[12.5,'時：8＋1＋1＝10，','分剩 15'],[16.5,'到達時間','10:15！'],[20.5,'倒過來：10:15 到達，','走了 1 時 25 分，幾點出發？'],[25,'10:15－1:25','＝8:50！'],[29.5,'換你試試：','幾點結束？'],[37,'時刻加減時間量，','得到新時刻！']],
side:[[5,'時刻＋時間量＝時刻',1],[9,'75 分→1 時 15 分'],[17,'到達 10:15'],[25.5,'10:15－1:25＝8:50']],
tryQ:'下午 2:40 開始，上了 50 分，幾點下課？',tryA:[[31.5,'40＋50＝90 分'],[33,'進 1 時剩 30 分'],[34.5,'下午 3:30',1]],
stage(t){clockf(380,820,170,8,50);T('出發',380,1060,40,INK,{al:'center'});const p=sm((t-4)/1.5);if(t>4){arrowA(580,820,880,820,RED,6,.6);T('＋1 時 25 分',730,700,40,RED,{al:'center'})}if(t>16.5){clockf(1080,820,170,10,15);T('到達',1080,1060,40,INK,{al:'center'});tag(1080,1150,'10:15',48,{sc:pop(t,16.7),bg:YEL,col:RED})}
 if(t>8.5&&t<16.5)tag(730,960,t<12.5?'50＋25＝75 分':'8＋1＋1＝10 時',40,{bg:'#fff'})}});

},
'9-5':()=>{
V=mk({grade:'四下',code:'9-5',unit:'時間的計算',title:'跨日的時間',pal:1,ck:'panda',dt:'過了午夜',stageTitle:'熊貓搭夜車',stageSub:'跨過 24 時（午夜）',
caps:[[0,'晚上 22:30 出發，','早上 6:10 到達。'],[4,'過了午夜！','分成兩段算。'],[8.5,'22:30 到 24:00，','1 時 30 分'],[13,'0:00 到 6:10，','6 時 10 分'],[17.5,'1:30＋6:10','＝7 時 40 分！'],[22,'24 時制：','晚上 10 點＝22 點'],[26,'跨日就以','24:00 為界！'],[29.5,'換你試試：','坐了多久？'],[37,'跨日時間，','先算到午夜再加！']],
side:[[5,'以 24:00 分兩段',1],[9,'1 時 30 分'],[13.5,'6 時 10 分'],[18,'共 7 時 40 分']],
tryQ:'晚上 21:20 睡覺，早上 6:50 起床，睡了多久？',tryA:[[31.5,'2:40＋6:50'],[33.5,'9 時 30 分',1]],
stage(t){const x0=220,x1=1240,y=900,px=h=>x0+(h-22)/(30.5-22)*(x1-x0);X.save();rr(x0,y-120,px(24)-x0,100,20);X.fillStyle='#3b3552';X.fill();rr(px(24),y-120,x1-px(24),100,20);X.fillStyle='#fde1c4';X.fill();X.restore();T('夜晚',(x0+px(24))/2,y-55,36,'#fff',{al:'center'});T('凌晨到早上',(px(24)+x1)/2,y-55,36,INK,{al:'center'});
 X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(x0,y);X.lineTo(x1,y);X.stroke();[[22.5,'22:30'],[24,'24:00\n(0:00)'],[30.17,'6:10']].forEach(([h,s])=>{X.lineWidth=4;X.beginPath();X.moveTo(px(h),y-14);X.lineTo(px(h),y+14);X.stroke();s.split('\n').forEach((l,j)=>T(l,px(h),y+56+j*40,32,h===24?RED:INK,{al:'center'}))});
 [[22.5,24,'1 時 30 分',8.5,'#8fb3d9'],[24,30.17,'6 時 10 分',13,'#f6a33c']].forEach(([a,b,s,t0,c])=>{if(t<t0)return;const p=sm((t-t0)/.8);X.save();rr(px(a),y+150,(px(b)-px(a))*p,24,10);X.fillStyle=c;X.fill();X.restore();if(p>=1)T(s,(px(a)+px(b))/2,y+220,36,RED,{al:'center'})});
 if(t>17.5)tag(730,700,'1:30＋6:10＝7 時 40 分',44,{sc:pop(t,17.7),bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
