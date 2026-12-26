(window.ANIM_PACK=window.ANIM_PACK||{}).g4a=(()=>{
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
V=mk({grade:'四上',code:'1-1',unit:'一億以內的數',title:'十萬以內的數',pal:0,ck:'owl',dt:'萬',stageTitle:'貓頭鷹的定位板',stageSub:'每一位只能放 0～9',
caps:[[0,'4 個萬、6 個百、3 個一，','是多少？'],[4,'放上定位板：','萬 4、千 0、百 6、十 0、一 3'],[9,'沒有的位，','要寫 0！'],[12.5,'40603','讀作四萬零六百零三'],[17,'63536 的兩個 3，','一樣大嗎？'],[21,'千位的 3 是 3000，','十位的 3 是 30！'],[25,'同一個數字，','在不同位意思不一樣。'],[29.5,'換你試試：','表示多少？'],[37,'看它在哪一位，','就知道多大！']],
side:[[5,'10 個一萬＝十萬'],[9.5,'沒有的位寫 0',1],[21.5,'千位 3＝3000，十位 3＝30']],
tryQ:'85274 中的「5」在哪一位？表示多少？',tryA:[[31.5,'千位'],[33.5,'5000',1]],
stage(t){const L=['萬','千','百','十','一'];if(t<17){pvBoard(260,700,L,t<4?[]:[4,t>9?0:'',6,t>9?0:'',3],{hl:t>9&&t<12.5?1:null});if(t>12.5)tag(700,1050,'40603：四萬零六百零三',44,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{pvBoard(260,700,L,[6,3,5,3,6],{hl:t>21?(t<23?1:3):null});if(t>21){tag(470,1020,'3000',44,{sc:pop(t,21.2),col:RED});tag(750,1020,'30',44,{sc:pop(t,22),col:BLU})}}}});

},
'1-2':()=>{
V=mk({grade:'四上',code:'1-2',unit:'一億以內的數',title:'一億以內的數',pal:1,ck:'panda',dt:'億',stageTitle:'熊貓讀大數',stageSub:'每 4 位一組',
caps:[[0,'50620408，','怎麼讀？'],[4,'從個位往左，','每 4 位分一組。'],[8.5,'左邊一組是「萬」：','5062 萬'],[13,'再讀右邊：','零四百零八'],[17,'五千零六十二萬','零四百零八'],[21,'10 個一千萬，','就是一億！'],[25,'沒有的位，','寫數字時要補 0。'],[29.5,'換你試試：','怎麼寫？'],[37,'4 位一組，','先讀幾萬！']],
side:[[5,'每 4 位一組'],[9,'先讀「幾萬」',1],[21.5,'10 個千萬＝一億']],
tryQ:'4 個千萬、6 個十萬、3 個千和 9 個一，寫成數字是多少？',tryA:[[31.5,'4060 萬'],[33,'3009'],[34.5,'40603009',1]],
stage(t){const D='50620408'.split('');const gap=t>4?sm((t-4)/.6)*60:0;D.forEach((d,i)=>{const x=260+i*110+(i>=4?gap:0);X.save();rr(x,700,96,150,20);X.fillStyle=i<4?(t>8.5?'#f7b6c2':'#fff'):(t>13?'#bfe3f5':'#fff');X.fill();X.restore();T(d,x+48,805,90,INK,{al:'center'})});
 if(t>8.5)T('萬',260+4*110+gap/2-12,920,44,RED,{al:'center'});if(t>17)tag(700,1060,'五千零六十二萬零四百零八',44,{sc:pop(t,17.2),bg:YEL,col:RED});if(t>21)tag(700,1170,'10 個一千萬＝1 億',38,{sc:pop(t,21.2)})}});

},
'1-3':()=>{
V=mk({grade:'四上',code:'1-3',unit:'一億以內的數',title:'數的大小比較',pal:2,ck:'cat',dt:'＞',stageTitle:'小貓比大數',stageSub:'先比位數',
caps:[[0,'875306 和 1203140，','哪個大？'],[4,'先數位數：','6 位和 7 位'],[8.5,'位數多的','比較大！'],[12.5,'位數一樣，','從最高位開始比。'],[17,'用 1、0、4、7、5、9，','排最大的六位數。'],[21,'大的放高位：','975410'],[25,'最小的呢？','0 不能放最前面：104579'],[29.5,'換你試試：','比一比'],[37,'先比位數，','再從最高位比！']],
side:[[5,'先比位數'],[9,'位數多的大',1],[21.5,'最大：975410'],[25.5,'最小：104579']],
tryQ:'4806529 和 4860152，哪個比較大？',tryA:[[31.5,'位數一樣'],[33,'從高位比：萬位 0＜6'],[34.5,'4860152 大',1]],
stage(t){if(t<17){[['875306',700],['1203140',860]].forEach(([s,y],k)=>{s.split('').forEach((d,i)=>{const x=1100-(s.length-i)*90;X.save();rr(x,y,80,120,16);X.fillStyle=t>4?(k?'#bfe3f5':'#f7b6c2'):'#fff';X.fill();X.restore();T(d,x+40,y+88,64,INK,{al:'center'})});if(t>4)T(s.length+' 位',1180,y+85,40,RED)});if(t>8.5)tag(700,1100,'1203140 比較大',44,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const S=t<21?'104759':t<25?'975410':'104579';S.split('').forEach((d,i)=>{sticker(()=>rr(240+i*160,720,130,170,22),t<21?'#fff':t<25?'#f7b6c2':'#bfe3f5',{border:12,lw:5});T(d,305+i*160,840,100,INK,{al:'center'})});if(t>21)tag(700,1060,t<25?'最大 975410':'最小 104579',52,{sc:pop(t,t<25?21.2:25.2),bg:YEL,col:RED})}}});

},
'1-4':()=>{
V=mk({grade:'四上',code:'1-4',unit:'一億以內的數',title:'大數的加減',pal:3,ck:'bear',dt:'萬',stageTitle:'熊熊算大數',stageSub:'用「萬」當單位',
caps:[[0,'2840000＋650000，','好多 0！'],[4,'用「萬」當單位：','284 萬＋65 萬'],[8.5,'284＋65＝349，','是 349 萬！'],[12.5,'349 萬','＝3490000'],[16.5,'出生 74520 人，','死亡 196300 人。'],[21,'出生比死亡少幾人？','大減小！'],[25,'196300－74520','＝121780 人'],[29.5,'換你試試：','算算看'],[37,'很多 0 的大數，','用萬來算！']],
side:[[5,'用萬當單位'],[9,'284 萬＋65 萬＝349 萬',1],[25.5,'196300－74520＝121780']],
tryQ:'5200000－1800000＝？（用萬來算）',tryA:[[31.5,'520 萬－180 萬'],[33,'＝340 萬'],[34.5,'3400000',1]],
stage(t){if(t<16.5){T('2840000 ＋ 650000',700,700,60,INK,{al:'center'});if(t>4){eq(700,840,['284 萬','＋','65 萬'],64,4.2,t,.3,{al:'center'})}if(t>8.5)eq(700,960,['＝','349 萬'],64,8.7,t,.3,{al:'center',col:i=>RED});if(t>12.5)tag(700,1090,'＝3490000',52,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{pwBar(240,720,1000,[{v:196300,c:'#bfe3f5',l:'死亡 196300'}]);pwBar(240,850,1000*74520/196300+4,[{v:1,c:'#f7b6c2',l:'74520'}]);if(t>21){X.save();rr(240+1000*74520/196300+4,850,1000*(1-74520/196300)-4,60,14);X.fillStyle='#ffd84d';X.fill();X.restore();T('少多少？',240+1000*.69,893,34,INK,{al:'center'})}T('出生',180,893,32,MUT,{al:'right'});eq(700,1080,['196300','－','74520','＝','121780'],52,25.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'10-1':()=>{
V=mk({grade:'四上',code:'10-1',unit:'統計圖',title:'象形統計圖',pal:3,ck:'bear',dt:'圖例',stageTitle:'熊熊的果園',stageSub:'先看每個圖案表示多少',
caps:[[0,'圖案代表數量，','怎麼讀？'],[4,'先看圖例：','大圓 100、小圓 10'],[8.5,'甲：3 個大圓、2 個小圓，','300＋20＝320'],[13,'乙：2 大 5 小，','200＋50＝250'],[17,'丙：4 大 1 小，','410！'],[21,'丙最多，','乙最少。'],[25,'甲比乙多','320－250＝70'],[29.5,'換你試試：','幾本？'],[37,'先看標題和圖例，','再數一數！']],
side:[[5,'先看圖例',1],[9,'甲 320'],[13.5,'乙 250'],[17.5,'丙 410']],
tryQ:'大圓 10 本、小圓 1 本，2 個大圓 3 個小圓是幾本？',tryA:[[31.5,'20＋3'],[33.5,'23 本',1]],
stage(t){const rows=[['甲',3,2,320,8.5],['乙',2,5,250,13],['丙',4,1,410,17]];T('果園收成（顆）',700,660,40,INK,{al:'center'});if(t>4){sticker(()=>{X.beginPath();X.arc(1080,720,26,0,7)},'#f27a8a',{border:8,lw:4});T('100',1130,732,30,INK);sticker(()=>{X.beginPath();X.arc(1250,720,14,0,7)},'#f6c66b',{border:6,lw:3});T('10',1280,732,30,INK)}
 rows.forEach(([n,a,b,v,t0],i)=>{const y=820+i*120;T(n,260,y+14,44,INK,{al:'center'});for(let k=0;k<a;k++)sticker(()=>{X.beginPath();X.arc(360+k*80,y,30,0,7)},'#f27a8a',{border:8,lw:4});for(let k=0;k<b;k++)sticker(()=>{X.beginPath();X.arc(360+a*80+k*46,y,16,0,7)},'#f6c66b',{border:6,lw:3});if(t>t0)tag(1100,y,v+' 顆',40,{sc:pop(t,t0+.2),bg:(t>21&&(i===2||i===1))?YEL:'#fff',col:(t>21&&i===2)?RED:INK})})}});

},
'10-2':()=>{
V=mk({grade:'四上',code:'10-2',unit:'統計圖',title:'長條圖',pal:0,ck:'owl',dt:'長條',stageTitle:'貓頭鷹的借書統計',stageSub:'長條的高度表示數量',
caps:[[0,'長條圖','怎麼看？'],[4,'橫軸是項目，','縱軸是數量。'],[8.5,'每 2 本一刻度，','中間一條線是 1 本。'],[13,'故事書最高：','14 本'],[17,'畫長條圖：','標題→橫軸→縱軸→畫條'],[21.5,'畫 9 本，','畫到縱軸 9 的刻度！'],[25.5,'長條越高，','數量越多！'],[29.5,'換你試試：','每小格幾本？'],[37,'先看刻度，','再讀長條！']],
side:[[5,'橫軸：項目；縱軸：數量'],[9,'先看每小格多少',1],[17.5,'畫圖四步驟']],
tryQ:'縱軸每大格 10 人，中間分成 5 小格，每小格是幾人？',tryA:[[31.5,'10÷5'],[33.5,'2 人',1]],
stage(t){barChart(320,1160,900,460,['故事','漫畫','科普','字典'],[14,10,6,t>21.5?9:0],16,2,t,4.2);if(t>13&&t<17)tag(500,640,'14 本',40,{bg:YEL,col:RED});if(t>21.5){X.strokeStyle=RED;X.lineWidth=4;X.setLineDash([10,8]);const y=1160-9/16*460;X.beginPath();X.moveTo(320,y);X.lineTo(1150,y);X.stroke();X.setLineDash([])}}});

},
'10-3':()=>{
V=mk({grade:'四上',code:'10-3',unit:'統計圖',title:'折線圖',pal:1,ck:'frog',dt:'↗',stageTitle:'青蛙量氣溫',stageSub:'看資料怎麼變化',
caps:[[0,'一天的氣溫，','怎麼變化？'],[4,'點連成線：','折線圖'],[8.5,'線往上：','增加；往下：減少'],[12.5,'8 時 16℃，10 時 20℃，','上升 4℃'],[16.5,'越陡，','變化越大！'],[21,'資料都很大時，','用 ≈ 省略下面。'],[25,'從 115 開始，','變化看更清楚！'],[29.5,'換你試試：','上升幾度？'],[37,'往上增加、往下減少，','越陡變化越大！']],
side:[[9,'上升＝增加，下降＝減少'],[13,'16→20：上升 4℃'],[17,'越陡變化越大',1],[21.5,'≈ 省略用不到的部分']],
tryQ:'12 時 24℃，14 時 21℃，上升還是下降？幾度？',tryA:[[31.5,'下降'],[33.5,'3℃',1]],
stage(t){if(t<21)lineChart(320,1160,860,460,['6','8','10','12','14','16'],[[14,16,20,24,21,18]],10,26,2,t,4.2);else lineChart(320,1160,860,460,['一','二','三','四','五'],[[118,121,125,122,128]],115,130,5,t,21.2,{zig:true});
 if(t>12.5&&t<21)tag(700,640,'16→20：上升 4℃',40,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'10-4':()=>{
V=mk({grade:'四上',code:'10-4',unit:'統計圖',title:'複雜的統計圖',pal:2,ck:'cat',dt:'圖例',stageTitle:'小貓比兩班',stageSub:'兩組資料畫在一起',
caps:[[0,'兩班的資料，','怎麼一起比？'],[4,'複長條圖：','兩種顏色。'],[8.5,'先看圖例：','藍色甲班、橘色乙班'],[12.5,'每一項並排，','一眼就能比！'],[17,'複折線圖：','兩條線一起看。'],[21.5,'兩條線相交，','表示數量一樣！'],[25.5,'7 月兩地','氣溫一樣。'],[29.5,'換你試試：','看哪個顏色？'],[37,'先看圖例，','再比較！']],
side:[[9,'先看圖例',1],[13,'並排一眼比較'],[22,'相交＝一樣多']],
tryQ:'圖例藍色是甲班、橘色是乙班，要找乙班的資料看哪種顏色？',tryA:[[31.5,'看圖例'],[33.5,'橘色',1]],
stage(t){if(t<17){barChart(320,1160,860,440,['跳繩','跑步','游泳'],[[12,8],[9,13],[6,7]],14,2,t,4.2);if(t>8.5){X.fillStyle='#8fb3d9';X.fillRect(980,640,30,30);T('甲班',1020,665,30,INK);X.fillStyle='#f6a33c';X.fillRect(1110,640,30,30);T('乙班',1150,665,30,INK)}}
 else{lineChart(320,1160,860,440,['5月','6月','7月','8月','9月'],[[24,27,30,31,28],[21,25,30,33,30]],20,34,2,t,17.2);if(t>21.5){const x=320+2*215,y=1160-(30-20)/14*440;X.strokeStyle=YEL;X.lineWidth=6;X.beginPath();X.arc(x,y,24,0,7);X.stroke();tag(x,y-80,'一樣',36,{sc:pop(t,21.7),bg:YEL,col:RED})}}}});

},
'2-1':()=>{
V=mk({grade:'四上',code:'2-1',unit:'整數的乘法',title:'四位數乘一位數',pal:0,ck:'fox',dt:'×',stageTitle:'狐狸的繪本店',stageSub:'從個位乘起，滿十進位',
caps:[[0,'一套繪本 1538 元，','買 4 套多少？'],[4,'直式：','從個位乘起。'],[8,'8×4＝32，','寫 2 進 3。'],[12,'3×4＋3＝15，','寫 5 進 1。'],[16,'5×4＋1＝21，','1×4＋2＝6'],[20.5,'答案','6152 元！'],[24.5,'整千乘一位數：','3000×4＝12000'],[29.5,'換你試試：','2085×7'],[37,'每一位乘完，','記得加進位！']],
side:[[5,'從個位乘起'],[9,'滿十進位',1],[21,'1538×4＝6152'],[25,'整千：先乘再補 0']],
tryQ:'2085×7＝？',tryA:[[31.5,'5×7＝35 進 3'],[33,'…'],[34.5,'14595',1]],
stage(t){vmul(520,720,1538,4,t,20.5,1,{fs:80});const steps=[[8,'8×4＝32'],[12,'3×4＋3＝15'],[16,'5×4＋1＝21'],[18,'1×4＋2＝6']];let s=null;steps.forEach(([t0,x])=>{if(t>t0)s=x});if(s&&t<24.5)tag(1100,800,s,40);if(t>24.5)tag(1100,980,'3000×4＝12000',40,{sc:pop(t,24.7),bg:YEL,col:RED})}});

},
'2-2':()=>{
V=mk({grade:'四上',code:'2-2',unit:'整數的乘法',title:'二位數乘二位數',pal:1,ck:'chick',dt:'26×13',stageTitle:'小雞排隊',stageSub:'先乘個位，再乘十位',
caps:[[0,'30×50，','先不看 0！'],[4,'3×5＝15，','再補 2 個 0：1500'],[8.5,'26×13：','每列 26 人，13 列。'],[12.5,'先乘個位 3：','26×3＝78'],[16.5,'再乘十位 1（其實是 10）：','26×10＝260'],[21,'十位的那一行，','往左移一格！'],[25,'78＋260＝338，','共 338 人！'],[29.5,'換你試試：','算算看'],[37,'個位一行、十位一行，','再相加！']],
side:[[5,'30×50＝1500'],[13,'26×3＝78'],[17,'26×10＝260'],[25.5,'78＋260＝338',1]],
tryQ:'34×21＝？',tryA:[[31.5,'34×1＝34'],[33,'34×20＝680'],[34.5,'714',1]],
stage(t){if(t<8.5){eq(700,760,['30','×','50'],90,null,t,0,{al:'center'});if(t>4){eq(700,920,['3×5＝15','→','1500'],64,4.2,t,.4,{al:'center',col:i=>i===2?RED:INK})}}
 else vmul(560,700,26,13,t,12.5,4.2,{fs:80})}});

},
'2-3':()=>{
V=mk({grade:'四上',code:'2-3',unit:'整數的乘法',title:'三四位數乘二位數',pal:2,ck:'pig',dt:'245×36',stageTitle:'小豬的爆米花',stageSub:'分別乘個位和十位',
caps:[[0,'一盒 245 公克，','36 盒多重？'],[4,'245×6：','1470'],[8.5,'245×30：','7350（往左一格）'],[13,'1470＋7350','＝8820 公克'],[17,'四位數也一樣：','1385×24'],[21,'1385×4＝5540，','1385×20＝27700'],[25,'相加：','33240 元'],[29.5,'換你試試：','算算看'],[37,'先乘個位，再乘十位，','最後相加！']],
side:[[5,'245×6＝1470'],[9,'245×30＝7350'],[13.5,'相加＝8820',1],[25.5,'1385×24＝33240']],
tryQ:'312×25＝？',tryA:[[31.5,'312×5＝1560'],[33,'312×20＝6240'],[34.5,'7800',1]],
stage(t){if(t<17)vmul(540,680,245,36,t,4.2,4.4,{fs:70});else vmul(500,680,1385,24,t,18,3.6,{fs:70})}});

},
'3-1':()=>{
V=mk({grade:'四上',code:'3-1',unit:'角度',title:'量角器的認識',pal:3,ck:'owl',dt:'1°',stageTitle:'貓頭鷹的量角器',stageSub:'半圓平分 180 小格',
caps:[[0,'量角器上的數字，','怎麼看？'],[4,'半圓平分成 180 小格，','1 小格是 1 度。'],[8.5,'有外圈、內圈，','兩組數字！'],[12.5,'邊對齊內圈的 0，','就讀內圈。'],[17,'這個角：','50°'],[21,'同一條邊指著 35 和 145，','讀哪個？'],[25,'角比直角小，','是 35°！'],[29.5,'換你試試：','幾度？'],[37,'從哪圈的 0 開始，','就讀哪一圈！']],
side:[[5,'1 小格＝1 度（1°）'],[13,'對齊哪圈的 0 就讀哪圈',1],[25.5,'比直角小 → 35°']],
tryQ:'角的一邊對齊外圈 0，另一邊指著外圈 120，是幾度？',tryA:[[31.5,'讀外圈'],[33.5,'120°',1]],
stage(t){const cx=700,cy=1060,r=400;protractor(cx,cy,r,{hlOut:t>8.5&&t<12.5,hlIn:t>12.5&&t<21});
 if(t>12.5&&t<21)angleAt(cx,cy,0,50,120,{c:BLU,len:r*.98,lab:t>17?'50°':''});if(t>=21){angleAt(cx,cy,0,35,120,{c:RED,len:r*.98,lab:t>25?'35°':''});if(t<25)tag(cx+260,700,'35？145？',40)}}});

},
'3-2':()=>{
V=mk({grade:'四上',code:'3-2',unit:'角度',title:'量角和畫角',pal:0,ck:'bear',dt:'銳直鈍',stageTitle:'熊熊量角',stageSub:'三步驟',
caps:[[0,'量角三步驟：',''],[4,'1. 中心點','對準頂點。'],[7.5,'2. 0 刻度線','對準一邊。'],[11,'3. 從 0 數到','另一邊：70°'],[15,'比 90° 小，銳角；','90° 是直角。'],[19,'比 90° 大、比 180° 小，','是鈍角！'],[23,'三角板的角：','30°、45°、60°、90°'],[26.5,'45°＋30°','＝75°！'],[29.5,'換你試試：','什麼角？'],[37,'中心對頂點，','0 線對一邊！']],
side:[[5,'中心點對頂點'],[8,'0 線對一邊'],[15.5,'銳角＜90°＜鈍角',1],[27,'45°＋30°＝75°']],
tryQ:'95° 的角是什麼角？　130° 呢？',tryA:[[31.5,'95° 比 90° 大'],[33.5,'都是鈍角',1]],
stage(t){if(t<15){const cx=560,cy=1080;angleAt(cx,cy,0,70,90,{c:INK,len:440,lab:t>11?'70°':''});if(t>4){const p=sm((t-4.2)/1);X.save();X.globalAlpha=.85;protractor(lerp(1100,cx,p),lerp(700,cy,p),360);X.restore()}}
 else if(t<23){[[40,'銳角','#bfe3f5'],[90,'直角','#fde1c4'],[130,'鈍角','#f7b6c2']].forEach(([a,n,c],i)=>{if(t<15+i*1.3)return;const cx=300+i*400,cy=1020;angleAt(cx,cy,0,a,70,{len:220,fill:c,lab:a+'°',lfs:34});T(n,cx+60,1110,40,INK,{al:'center'})})}
 else{const cx=560,cy=1080;angleAt(cx,cy,0,45,150,{len:420,fill:'rgba(143,179,217,.45)',lab:'45°',lc:BLU});angleAt(cx,cy,45,75,220,{len:420,fill:'rgba(224,72,108,.35)',lab:'30°'});if(t>26.5)tag(1150,800,'45°＋30°＝75°',48,{sc:pop(t,26.7),bg:YEL,col:RED})}}});

},
'3-3':()=>{
V=mk({grade:'四上',code:'3-3',unit:'角度',title:'旋轉角',pal:1,ck:'cat',dt:'360°',stageTitle:'小貓轉指針',stageSub:'轉一圈是 360°',
caps:[[0,'指針轉一圈，','是幾度？'],[4,'一圈是 360°，','叫做周角。'],[8.5,'鐘面 12 大格，','1 大格是 30°！'],[12.5,'從 12 轉到 4：','4×30＝120°'],[17,'從 9 順時針轉到 2：','5 大格＝150°'],[21.5,'逆時針呢？','7 大格＝210°'],[25.5,'150＋210','＝360°！'],[29.5,'換你試試：','轉幾度？'],[37,'1 大格 30°，','數格子乘 30！']],
side:[[5,'一圈 360°'],[9,'1 大格＝30°',1],[13,'12→4：120°'],[26,'順＋逆＝360°']],
tryQ:'指針從 3 順時針轉到 9，轉了幾度？',tryA:[[31.5,'6 大格'],[33,'6×30'],[34.5,'180°',1]],
sfx:[[4.3,'whoosh']],
stage(t){const cx=560,cy=900,r=260;clockf(cx,cy,r,0,0,{mc:'rgba(0,0,0,0)'});let a0=0,a1=0,ccw=false;if(t>4&&t<8.5){a1=360*sm((t-4.3)/2.5)}else if(t>=8.5&&t<17){a1=t<12.5?30:120*sm((t-12.7)/1.2)}else if(t>=17){a0=270;a1=t<21.5?270+150*sm((t-17.3)/1.2):270+150;if(t>21.5)ccw=true}
 if(a1!==a0){X.fillStyle=ccw?'rgba(74,127,193,.3)':'rgba(224,72,108,.3)';X.beginPath();X.moveTo(cx,cy);const s=(a0-90)*Math.PI/180,e=(a1-90)*Math.PI/180;if(ccw)X.arc(cx,cy,r*.9,s,e,true);else X.arc(cx,cy,r*.9,s,e);X.closePath();X.fill()}
 X.strokeStyle=RED;X.lineWidth=12;X.lineCap='round';const ang=(a1-90)*Math.PI/180;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+Math.cos(ang)*r*.8,cy+Math.sin(ang)*r*.8);X.stroke();
 const lab=t<8.5?'360°':t<12.5?'1 大格＝30°':t<17?'120°':t<21.5?'順時針 150°':'逆時針 210°';if(t>4)tag(1120,880,lab,48,{bg:YEL,col:RED})}});

},
'3-4':()=>{
V=mk({grade:'四上',code:'3-4',unit:'角度',title:'角的合成與分解',pal:2,ck:'frog',dt:'＋°',stageTitle:'青蛙拼角',stageSub:'角可以加，也可以減',
caps:[[0,'兩個角拼在一起，','變多大？'],[4,'85°＋42°','＝127°'],[8.5,'大角拿掉小角：','127°－42°＝85°'],[13,'直線上的角，','合起來是 180°！'],[17,'∠A＝135°，','∠B＝180°－135°＝45°'],[21.5,'直角裡的角，','合起來是 90°。'],[25.5,'一個是 35°，','另一個 90°－35°＝55°'],[29.5,'換你試試：','求角度'],[37,'用 180 或 90，','減掉知道的角！']],
side:[[5,'85°＋42°＝127°'],[13.5,'直線上合起來 180°',1],[22,'直角裡合起來 90°']],
tryQ:'直線上兩個角，一個是 72°，另一個是幾度？',tryA:[[31.5,'180－72'],[33.5,'108°',1]],
stage(t){const cx=600,cy=1060;if(t<13){angleAt(cx,cy,0,85,90,{len:380,fill:'rgba(143,179,217,.45)',lab:'85°',lc:BLU});if(t>4)angleAt(cx,cy,85,127,140,{len:380,fill:'rgba(246,166,60,.45)',lab:'42°',lc:'#c27a1a'});if(t>4)tag(1150,760,t<8.5?'85°＋42°＝127°':'127°－42°＝85°',40,{bg:YEL,col:RED})}
 else if(t<21.5){X.strokeStyle=INK;X.lineWidth=7;X.beginPath();X.moveTo(220,cy);X.lineTo(1000,cy);X.stroke();angleAt(cx,cy,135,180,90,{len:2,fill:'rgba(224,72,108,.35)',lab:t>17?'45°':'∠B'});angleAt(cx,cy,0,135,130,{len:380,fill:'rgba(143,179,217,.35)',lab:'135°',lc:BLU});if(t>17)tag(1150,780,'180°－135°＝45°',40,{bg:YEL,col:RED})}
 else{angleAt(cx,cy,0,90,60,{len:380,fill:'rgba(0,0,0,0)'});angleAt(cx,cy,0,35,150,{len:380,fill:'rgba(143,179,217,.4)',lab:'35°',lc:BLU});angleAt(cx,cy,35,90,110,{len:2,fill:'rgba(224,72,108,.35)',lab:t>25.5?'55°':'?'});X.strokeStyle=INK;X.lineWidth=4;X.strokeRect(cx,cy-40,40,40)}}});

},
'4-1':()=>{
V=mk({grade:'四上',code:'4-1',unit:'整數的除法',title:'四位數除以一位數',pal:3,ck:'panda',dt:'÷',stageTitle:'熊貓裝饅頭',stageSub:'從最高位除起',
caps:[[0,'3148 個饅頭，','每 6 個裝一袋。'],[4,'千位 3 不夠除 6，','看前兩位 31！'],[8.5,'31÷6 商 5，','寫在百位。'],[13,'一位一位往下除…','商 524 餘 4'],[17,'524 袋，','剩 4 個。'],[21,'4027÷5：','百位 0 不夠除，商寫 0！'],[25.5,'商 805 餘 2，','中間的 0 不能漏！'],[29.5,'換你試試：','算算看'],[37,'不夠除的位，','商寫 0！']],
side:[[5,'千位不夠，看前兩位'],[13.5,'3148÷6＝524…4'],[22,'不夠除，商寫 0',1],[26,'4027÷5＝805…2']],
tryQ:'6035÷5＝？',tryA:[[31.5,'60÷5＝12'],[33,'3÷5 不夠，商 0'],[34.5,'1207',1]],
stage(t){if(t<21)ldiv(420,640,56,3148,6,t,8.6,1.4);else ldiv(420,640,56,4027,5,t,21.5,1.3);if(t>4&&t<8.5){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.arc(420+56,600,58,0,7);X.stroke()}}});

},
'4-2':()=>{
V=mk({grade:'四上',code:'4-2',unit:'整數的除法',title:'二位數除以二位數',pal:0,ck:'fox',dt:'試商',stageTitle:'狐狸試商',stageSub:'用整十來估商',
caps:[[0,'130 元，每枝筆 20 元，','買幾枝？'],[4,'20 的幾倍最接近 130？','20×6＝120'],[8.5,'130÷20＝6 餘 10，','買 6 枝！'],[13,'78÷23：','23 想成 20。'],[17,'78 裡有幾個 20？','先試 3！'],[21,'23×3＝69，','78－69＝9'],[25,'餘數 9 比 23 小，','商 3 餘 9 ✓'],[29.5,'換你試試：','試商'],[37,'乘回去太大減 1，','餘數太大加 1！']],
side:[[5,'用乘法估商'],[13.5,'23 想成 20'],[25.5,'78÷23＝3…9',1]],
tryQ:'92÷19＝？（19 想成 20）',tryA:[[31.5,'試 4：19×4＝76'],[33,'92－76＝16＜19'],[34.5,'4 餘 16',1]],
stage(t){if(t<13){for(let i=1;i<=7;i++){const s=pop(t,4.2+i*.25);if(s<=0)continue;tag(240+i*130,760,'20×'+i,32,{sc:s,bg:i===6?YEL:'#fff'});T(String(20*i),240+i*130,850,34,i*20>130?RED:INK,{al:'center'})}T('130',1180,850,40,BLU);if(t>8.5)tag(700,1020,'130÷20＝6 餘 10',48,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{tag(700,700,'78÷23',64);if(t>13)T('23 ≈ 20',700,820,44,MUT,{al:'center'});if(t>17)eq(700,940,['20×3＝60','→','試 3'],48,17.2,t,.3,{al:'center'});if(t>21)eq(700,1050,['23×3＝69','，','78－69＝9'],48,21.2,t,.3,{al:'center'});if(t>25)tag(700,1160,'商 3 餘 9',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'四上',code:'4-3',unit:'整數的除法',title:'三位數除以二位數',pal:1,ck:'chick',dt:'商幾位',stageTitle:'小雞做蛋糕',stageSub:'先看前兩位夠不夠除',
caps:[[0,'210÷40，','商從哪一位寫？'],[4,'前兩位 21 不夠除 40，','商寫在個位。'],[8.5,'210÷40＝5 餘 10，','商是一位數。'],[13,'418÷38：','前兩位 41 夠除！'],[17,'商從十位開始：','41÷38＝1'],[21,'移下 8：38÷38＝1，','商 11！'],[25,'商是','二位數。'],[29.5,'換你試試：','商幾位？'],[37,'前兩位夠不夠除，','決定商的位數！']],
side:[[5,'前兩位不夠 → 商一位數'],[13.5,'前兩位夠 → 商二位數',1],[22,'418÷38＝11']],
tryQ:'756÷21 的商是幾位數？是多少？',tryA:[[31.5,'75 夠除 21'],[33,'二位數'],[34.5,'36',1]],
stage(t){if(t<13){ldiv(480,660,60,210,40,t,6,2);if(t>4&&t<6){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.ellipse(480+60,620,80,50,0,0,7);X.stroke()}}else ldiv(480,660,60,418,38,t,17,4)}});

},
'4-4':()=>{
V=mk({grade:'四上',code:'4-4',unit:'整數的除法',title:'四位數除以二位數',pal:2,ck:'owl',dt:'驗算',stageTitle:'貓頭鷹分期付款',stageSub:'除完記得驗算',
caps:[[0,'6820 元分 20 期付，','每期多少？'],[4,'前兩位 68 夠除 20：','商從百位開始。'],[8.5,'一位一位除下去…','341 元！'],[13,'驗算：','20×341＝6820 ✓'],[17,'2490÷27＝92 餘 6，','對嗎？'],[21,'除數×商＋餘數：','27×92＋6'],[25,'＝2484＋6＝2490，','對了！'],[29.5,'換你試試：','驗算'],[37,'除數×商＋餘數，','＝被除數！']],
side:[[5,'看前兩位或前三位'],[9,'6820÷20＝341'],[21.5,'除數×商＋餘數＝被除數',1]],
tryQ:'1500÷32＝46 餘 28，怎麼驗算？',tryA:[[31.5,'32×46＝1472'],[33,'1472＋28'],[34.5,'＝1500 ✓',1]],
stage(t){if(t<17){ldiv(420,640,56,6820,20,t,5,1.6);if(t>13)tag(1100,1080,'20×341＝6820 ✓',40,{sc:pop(t,13.2),bg:YEL,col:GRN})}else{tag(700,720,'2490÷27＝92 餘 6',52);eq(700,880,['27×92','＋','6'],60,21.2,t,.3,{al:'center'});eq(700,1000,['＝','2484','＋','6','＝','2490'],56,25.2,t,.25,{al:'center',col:i=>i===5?GRN:INK})}}});

},
'5-1':()=>{
V=mk({grade:'四上',code:'5-1',unit:'公里',title:'認識公里',pal:3,ck:'bunny',dt:'1 km',stageTitle:'兔兔去郊遊',stageSub:'1 公里＝1000 公尺',
caps:[[0,'很遠的距離，','用什麼單位？'],[4,'1 公里，','寫成 1 km。'],[8,'1 公里','＝1000 公尺！'],[12,'操場一圈 250 公尺，','跑幾圈是 1 公里？'],[16,'1000÷250＝4，','跑 4 圈！'],[20,'甲到乙 85、乙到丙 64、','丙到丁 47 公里。'],[24.5,'經過幾段就加起來：','85＋64＋47＝196 公里'],[29.5,'換你試試：','還要走多遠？'],[37,'很遠的距離，','用公里！']],
side:[[5,'公里 km'],[8.5,'1 公里＝1000 公尺',1],[16.5,'跑 4 圈＝1 公里'],[25,'甲到丁 196 公里']],
tryQ:'全程 196 公里，已經走了 85 公里，還要走幾公里？',tryA:[[31.5,'196－85'],[33.5,'111 公里',1]],
sfx:[[12.3,'run',4,.8]],
stage(t){if(t<20){X.save();X.lineWidth=40;X.strokeStyle='#f6a37a';X.beginPath();rr(300,700,800,300,150);X.stroke();X.lineWidth=4;X.strokeStyle='#fff';X.stroke();X.restore();
  if(t>12){const p=Math.min(4,(t-12.3)/.8);const a=p%1;let x,y;const L=2*(500)+Math.PI*300,d=a*L;if(d<500){x=450+d;y=700}else if(d<500+Math.PI*150){const k=(d-500)/150;x=950+Math.sin(k)*150;y=850-Math.cos(k)*150}else if(d<1000+Math.PI*150){x=950-(d-500-Math.PI*150);y=1000}else{const k=(d-1000-Math.PI*150)/150;x=450-Math.sin(k)*150;y=850+Math.cos(k)*150}critter(x,y-40,.4,'bunny',t,'happy');T('第 '+Math.min(4,Math.floor(p)+1)+' 圈',700,860,48,RED,{al:'center'})}
  if(t>4&&t<12)tag(700,850,t<8?'1 km':'1 公里＝1000 公尺',52,{bg:YEL,col:RED});if(t>16)tag(700,1120,'250×4＝1000',44,{sc:pop(t,16.2)})}
 else{const X0=[240,560,860,1160];['甲','乙','丙','丁'].forEach((n,i)=>{sticker(()=>{X.beginPath();X.arc(X0[i],820,40,0,7)},'#fff',{border:10,lw:4});T(n,X0[i],834,40,INK,{al:'center'})});[85,64,47].forEach((v,i)=>{X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(X0[i]+40,820);X.lineTo(X0[i+1]-40,820);X.stroke();T(v+' 公里',(X0[i]+X0[i+1])/2,780,34,BLU,{al:'center'})});eq(700,1040,['85','＋','64','＋','47','＝','196'],56,24.7,t,.25,{al:'center',col:i=>i===6?RED:INK})}}});

},
'5-2':()=>{
V=mk({grade:'四上',code:'5-2',unit:'公里',title:'公里公尺公分的換算',pal:0,ck:'mouse',dt:'×1000',stageTitle:'小鼠的換算表',stageSub:'1 公里＝1000 公尺＝100000 公分',
caps:[[0,'3075 公尺，','是幾公里幾公尺？'],[4,'千位是公里：','3 公里'],[8,'後三位是公尺：','075 → 75 公尺'],[12,'3075 公尺＝','3 公里 75 公尺'],[16,'公尺要占三位，','不夠補 0！'],[20,'3 公里是幾公分？','先換公尺。'],[24,'3000 公尺×100，','＝300000 公分！'],[29.5,'換你試試：','怎麼換？'],[37,'公里→公尺×1000，','公尺→公分×100！']],
side:[[5,'千位＝公里'],[12.5,'3075 公尺＝3 公里 75 公尺'],[16.5,'公尺占三位，補 0',1],[24.5,'1 公里＝100000 公分']],
tryQ:'5 公里 8 公尺是幾公尺？',tryA:[[31.5,'5000＋8'],[33.5,'5008 公尺（公尺補成 008）',1]],
stage(t){if(t<20){pvBoard(360,680,['公里','公尺','公尺','公尺'],['3','0','7','5'],{cols:['#f7b6c2','#bfe3f5','#bfe3f5','#bfe3f5'],w:150});if(t>4)tag(435,960,'3 公里',40,{sc:pop(t,4.2),col:'#c2456a'});if(t>8)tag(760,960,'075 → 75 公尺',40,{sc:pop(t,8.2),col:BLU});if(t>12)tag(700,1100,'3 公里 75 公尺',52,{sc:pop(t,12.2),bg:YEL,col:RED})}
 else{[['3 公里',20.2],['× 1000',21.5],['3000 公尺',22.5],['× 100',24.2],['300000 公分',25]].forEach(([s,t0],i)=>{const s_=pop(t,t0);if(s_<=0)return;tag(700,690+i*105,s,i%2?36:48,{sc:s_,bg:i===4?YEL:'#fff',col:i===4?RED:(i%2?MUT:INK)})})}}});

},
'5-3':()=>{
V=mk({grade:'四上',code:'5-3',unit:'公里',title:'公里和公尺的加減',pal:1,ck:'cat',dt:'km｜m',stageTitle:'小貓的路程表',stageSub:'公里對公里、公尺對公尺',
caps:[[0,'2 公里 650 公尺＋1 公里 480 公尺','＝？'],[4,'公尺先加：','650＋480＝1130'],[8.5,'公里：','2＋1＝3'],[12.5,'3 公里 1130 公尺，','1000 公尺換 1 公里！'],[16.5,'＝4 公里','130 公尺'],[20.5,'5 公里－2 公里 350 公尺：','0 不夠減 350！'],[24.5,'借 1 公里＝1000 公尺：','4 公里 1000 公尺'],[27,'再減：','2 公里 650 公尺'],[29.5,'換你試試：','算算看'],[37,'公尺滿 1000 進位，','不夠就借 1000！']],
side:[[5,'公尺對公尺加'],[13,'滿 1000 公尺換 1 公里',1],[17,'＝4 公里 130 公尺'],[27.5,'＝2 公里 650 公尺']],
tryQ:'3 公里 200 公尺－1 公里 700 公尺＝？',tryA:[[31.5,'借 1 公里'],[33,'2 公里 1200 公尺－1 公里 700 公尺'],[34.5,'1 公里 500 公尺',1]],
stage(t){const tbl=(rows,cols)=>{T('公里',520,650,36,'#c2456a',{al:'center'});T('公尺',820,650,36,BLU,{al:'center'});rows.forEach(([a,b,op,c],i)=>{const y=740+i*110;if(op)T(op,380,y,56,INK,{al:'center'});T(a,520,y,64,c||INK,{al:'center'});T(b,820,y,64,c||INK,{al:'center'})})};
 if(t<20.5){const R=[['2','650'],['1','480','＋']];if(t>4)R.push([t>8.5?'3':'','1130','',RED]);tbl(R);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(360,875);X.lineTo(960,875);X.stroke();if(t>12.5){arrowA(790,1000,560,1000,RED,5,.6);tag(700,1130,'＝4 公里 130 公尺',48,{sc:pop(t,16.7),bg:YEL,col:RED})}}
 else{const R=[[t>24.5?'4':'5',t>24.5?'1000':'0',null,t>24.5?RED:INK],['2','350','－']];if(t>27)R.push(['2','650','',RED]);tbl(R);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(360,875);X.lineTo(960,875);X.stroke()}}});

},
'6-1':()=>{
V=mk({grade:'四上',code:'6-1',unit:'三角形',title:'三角形',pal:2,ck:'owl',dt:'△',stageTitle:'貓頭鷹數三角形',stageSub:'大的小的都要數',
caps:[[0,'三條直線圍起來，','是三角形。'],[4,'3 個頂點、','3 條邊、3 個角。'],[8.5,'大三角形裡','畫一條線…'],[12.5,'有幾個三角形？','左邊一個、右邊一個…'],[16.5,'合起來的大的','也要算！'],[20.5,'一共','3 個三角形！'],[24.5,'再多畫一條線呢？','1＋2＋3＝6 個！'],[29.5,'換你試試：','數一數'],[37,'單獨的、合起來的，','都要數！']],
side:[[5,'3 頂點、3 邊、3 角'],[17,'合起來的也要算',1],[21,'一條線：3 個'],[25,'兩條線：6 個']],
tryQ:'大三角形從頂點畫 3 條線到底邊，共有幾個三角形？',tryA:[[31.5,'1＋2＋3＋4'],[33.5,'10 個',1]],
stage(t){const A=[700,620],B=[300,1120],C=[1100,1120];const lines=t<24.5?[700]:[600,820];
 tri([A,B,C],'#fde1c4');if(t>8.5)lines.forEach(x=>{X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(A[0],A[1]);X.lineTo(x,1120);X.stroke()});
 if(t>12.5&&t<24.5){const hl=t<14.5?[A,B,[700,1120]]:t<16.5?[A,[700,1120],C]:[A,B,C];X.save();X.fillStyle='rgba(255,216,77,.55)';X.beginPath();hl.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath();X.fill();X.restore()}
 if(t>20.5)tag(1150,760,t<24.5?'3 個':'6 個',56,{bg:YEL,col:RED})}});

},
'6-2':()=>{
V=mk({grade:'四上',code:'6-2',unit:'三角形',title:'以邊分類三角形',pal:3,ck:'cat',dt:'等腰',stageTitle:'小貓量三角形',stageSub:'看邊一不一樣長',
caps:[[0,'三角形的邊，','可以怎麼分？'],[4,'3 條邊一樣長：','正三角形！'],[8.5,'正三角形的 3 個角，','都是 60°。'],[12.5,'15 公分繩子圍正三角形：','每邊 15÷3＝5'],[17,'2 條邊一樣長：','等腰三角形。'],[21,'一樣長的邊叫腰，','另一條叫底邊。'],[25,'兩個底角','一樣大！'],[29.5,'換你試試：','周長多少？'],[37,'看邊的長短，','分出三角形！']],
side:[[5,'正三角形：3 邊一樣'],[9,'3 個角都 60°'],[17.5,'等腰：2 邊一樣（腰）'],[25.5,'兩個底角一樣大',1]],
tryQ:'等腰三角形腰長 6 公分、底邊 4 公分，周長多少？',tryA:[[31.5,'6＋6＋4'],[33.5,'16 公分',1]],
stage(t){if(t<17){const s=320,cx=600,cy=1080,h=s*Math.sqrt(3)/2;tri([[cx,cy-h*1.4],[cx-s*.7,cy],[cx+s*.7,cy]],'#ffd84d');if(t>4){T('5',cx-s*.45,cy-h*.7,44,RED,{al:'center'});T('5',cx+s*.45,cy-h*.7,44,RED,{al:'center'});T('5',cx,cy+50,44,RED,{al:'center'})}if(t>8.5)T('60°',cx,cy-h*1.15,32,BLU,{al:'center'}),T('60°',cx-s*.5,cy-20,32,BLU,{al:'center'}),T('60°',cx+s*.5,cy-20,32,BLU,{al:'center'});if(t>12.5)tag(1150,860,'15÷3＝5',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{const cx=600,cy=1100;tri([[cx,620],[cx-240,cy],[cx+240,cy]],'#9ad08a');if(t>21){T('腰',cx-170,850,40,RED,{al:'center'});T('腰',cx+170,850,40,RED,{al:'center'});T('底邊',cx,cy+50,40,BLU,{al:'center'})}if(t>25){angleAt(cx-240,cy,0,63,60,{len:2,fill:'rgba(74,127,193,.35)'});angleAt(cx+240,cy,117,180,60,{len:2,fill:'rgba(74,127,193,.35)'});tag(1150,880,'底角一樣大',44,{sc:pop(t,25.2),bg:YEL,col:RED})}}}});

},
'6-3':()=>{
V=mk({noC:true,grade:'四上',code:'6-3',unit:'三角形',title:'以角分類三角形',pal:0,ck:'bear',dt:'銳直鈍',stageTitle:'熊熊看角分類',stageSub:'看最大的那個角',
caps:[[0,'三角形的角，','可以怎麼分？'],[4,'3 個角都是銳角：','銳角三角形。'],[8.5,'有 1 個直角：','直角三角形。'],[12.5,'有 1 個鈍角：','鈍角三角形。'],[16.5,'30°、40°、110°，','有鈍角！'],[20.5,'所以是','鈍角三角形。'],[24.5,'90°、45°、45°：','等腰直角三角形！'],[29.5,'換你試試：','什麼三角形？'],[37,'看最大的角，','就能分類！']],
side:[[5,'銳角三角形'],[9,'直角三角形'],[13,'鈍角三角形'],[25,'等腰直角：45°、45°、90°',1]],
tryQ:'三個角是 70°、60°、50° 的三角形，是什麼三角形？',tryA:[[31.5,'都比 90° 小'],[33.5,'銳角三角形',1]],
stage(t){const T3=[[[300,1060],[500,700],[620,1060],'#bfe3f5','銳角',4],[[700,1060],[700,720],[980,1060],'#fde1c4','直角',8.5],[[1020,1060],[1100,900],[1380,1060],'#f7b6c2','鈍角',12.5]];
 if(t<24.5){T3.forEach(([a,b,c,col,n,t0],i)=>{if(t<t0)return;tri([a,b,c],(t>16.5&&i===2)?YEL:col,{border:10,lw:5});T(n+'三角形',(a[0]+c[0])/2,1130,34,INK,{al:'center'})});if(t>8.5){X.strokeStyle=RED;X.lineWidth=4;X.strokeRect(700,1020,40,40)}if(t>16.5)tag(1050,720,'30°、40°、110°',40,{sc:pop(t,16.7)})}
 else{tri([[520,1080],[520,700],[900,1080]],'#9ad08a');X.strokeStyle=RED;X.lineWidth=4;X.strokeRect(520,1030,50,50);T('45°',800,1060,36,BLU,{al:'center'});T('45°',545,790,36,BLU,{al:'center'});T('腰',470,900,36,RED,{al:'center'});T('腰',710,1130,36,RED,{al:'center'});tag(1150,880,'等腰直角三角形',44,{sc:pop(t,24.7),bg:YEL,col:RED})}}});

},
'6-4':()=>{
V=mk({grade:'四上',code:'6-4',unit:'三角形',title:'繪製三角形',pal:1,ck:'panda',dt:'畫',stageTitle:'熊貓畫三角形',stageSub:'用三角板和量角器',
caps:[[0,'怎麼畫出','標準的三角形？'],[4,'直角三角形：','先畫一條邊。'],[7.5,'用三角板的直角，','畫出另一條邊。'],[11,'把兩端連起來，','完成！'],[14.5,'等腰三角形：從一點','畫兩條一樣長的腰。'],[18.5,'正三角形：','先畫一條 4 公分的邊。'],[22,'兩端量出 60°，','畫出兩條邊。'],[26,'交在一點，','正三角形完成！'],[29.5,'換你試試：','量幾度？'],[37,'先畫一邊，','再量角或量長！']],
side:[[5,'直角：用三角板'],[15,'等腰：兩條腰一樣長'],[22.5,'正三角形：兩端畫 60°',1]],
tryQ:'畫邊長 6 公分的正三角形，兩端要量幾度？',tryA:[[31.5,'正三角形每個角'],[33.5,'60°',1]],
stage(t){const ln=(a,b,p,c=INK)=>{X.strokeStyle=c;X.lineWidth=7;X.lineCap='round';X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(lerp(a[0],b[0],p),lerp(a[1],b[1],p));X.stroke()};
 if(t<18.5){const A=[260,1080],B=[620,1080],C=[260,720];ln(A,B,sm((t-4.2)/1));if(t>7.5){X.save();X.globalAlpha=t<11?.6:0;tri([[A[0]-4,A[1]+4],[A[0]-4,A[1]-300],[A[0]+180,A[1]+4]],'#bfe3f5',{border:6,lw:3});X.restore();ln(A,C,sm((t-7.8)/1))}if(t>11)ln(C,B,sm((t-11.2)/1),RED);
  if(t>14.5){const P=[1000,700];ln(P,[820,1080],sm((t-14.7)/1));ln(P,[1180,1080],sm((t-15.5)/1));if(t>16.8)ln([820,1080],[1180,1080],sm((t-16.8)/.8),RED);T('5',870,880,36,RED,{al:'center'});T('5',1130,880,36,RED,{al:'center'})}}
 else{const A=[460,1080],B=[940,1080],C=[700,1080-480*Math.sqrt(3)/2];ln(A,B,sm((t-18.7)/1));T('4 公分',700,1130,36,INK,{al:'center'});if(t>22){angleAt(A[0],A[1],0,60,70,{len:2,lab:'60°',lfs:32});angleAt(B[0],B[1],120,180,70,{len:2,lab:'60°',lfs:32});ln(A,C,sm((t-22.5)/1.2));ln(B,C,sm((t-23.5)/1.2))}if(t>26)tag(1150,760,'正三角形',48,{sc:pop(t,26.2),bg:YEL,col:RED})}}});

},
'6-5':()=>{
V=mk({grade:'四上',code:'6-5',unit:'三角形',title:'全等三角形',pal:2,ck:'frog',dt:'全等',stageTitle:'青蛙疊三角形',stageSub:'完全疊合就是全等',
caps:[[0,'兩個三角形，','能完全疊在一起嗎？'],[4,'移過去、轉一轉，','疊上去！'],[9,'完全疊合：','形狀、大小都一樣。'],[12.5,'這叫做','全等圖形！'],[16.5,'翻面再疊，','也可以！'],[20.5,'疊在一起的點、邊、角，','叫做「對應」。'],[24.5,'A 對 D，∠A＝40°，','∠D 也是 40°！'],[29.5,'換你試試：','邊長多少？'],[37,'對應邊一樣長，','對應角一樣大！']],
side:[[9.5,'形狀大小都一樣＝全等'],[17,'可以移動、旋轉、翻面'],[25,'對應邊、對應角相等',1]],
tryQ:'△ABC 和 △DEF 全等，A 對 D、B 對 E，AB＝7 公分，DE＝？',tryA:[[31.5,'AB 對應 DE'],[33.5,'7 公分',1]],
sfx:[[4.3,'whoosh'],[16.8,'whoosh']],
stage(t){const base=[[0,0],[300,0],[80,-220]];const draw=(x,y,rot,flip,col,lab)=>{const P=base.map(([a,b])=>{a*=flip;const c=Math.cos(rot),s=Math.sin(rot);return [x+a*c-b*s,y+a*s+b*c]});tri(P,col);if(lab)lab.forEach((l,i)=>T(l,P[i][0]+(i===2?0:(i?30:-30)),P[i][1]+(i===2?-20:40),36,INK,{al:'center'}))};
 draw(300,1000,0,1,'rgba(143,179,217,.9)',['A','B','C']);if(t<16.5){const p=sm((t-4.3)/2.5);draw(lerp(900,300,p),lerp(950,1000,p),lerp(.8,0,p),1,'rgba(246,166,60,.75)',p>=1?null:['D','E','F']);if(t>9)tag(1100,760,'完全疊合！',44,{sc:pop(t,9.2),bg:YEL,col:RED})}
 else{const p=sm((t-16.8)/2);draw(lerp(1100,900,p),1000,0,lerp(-1,1,p)||.01,'rgba(246,166,60,.85)',['D','E','F']);if(t>24.5){T('40°',340,975,30,RED,{al:'center'});T('40°',940,975,30,RED,{al:'center'})}}}});

},
'7-1':()=>{
V=mk({grade:'四上',code:'7-1',unit:'小數',title:'認識二位小數',pal:3,ck:'chick',dt:'0.01',stageTitle:'小雞的百格板',stageSub:'1 張平分成 100 格',
caps:[[0,'1 張平分成 100 格，','1 格是多少？'],[4,'1 格是 1/100 張，','記作 0.01 張。'],[8.5,'0.01 讀作','「零點零一」。'],[12.5,'塗了 23 格：','0.23 張'],[16.5,'100 個 0.01，','就是 1！'],[20.5,'小數點右邊第二位，','叫百分位。'],[24.5,'4 個 1、2 個 0.1、9 個 0.01：','4.29'],[29.5,'換你試試：','是多少？'],[37,'十分位記 0.1，','百分位記 0.01！']],
side:[[5,'1/100＝0.01'],[13,'23 格＝0.23'],[17,'100 個 0.01＝1'],[21,'第二位：百分位',1]],
tryQ:'3 個 1、0 個 0.1、7 個 0.01 合起來是多少？',tryA:[[31.5,'十分位寫 0'],[33.5,'3.07',1]],
sfx:[[12.7,'run',23,.05]],
stage(t){if(t<20.5){const u=46,x0=240,y0=640;const n=t<4?0:t<12.5?1:t<16.5?Math.min(23,Math.floor((t-12.7)/.05)+1):100;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10;X.save();rr(x0+c*u,y0+r*u,u-4,u-4,6);X.fillStyle=i<n?(n===100?'#9ad08a':'#f27a8a'):'#fff';X.fill();X.restore()}
  tag(1100,800,t<12.5?'0.01 張':t<16.5?'0.23 張':'1 張',56,{bg:YEL,col:RED})}
 else{pvBoard(300,700,['個位','十分位','百分位'],t>24.5?['4','2','9']:[],{w:220});X.fillStyle=RED;X.beginPath();X.arc(530,880,14,0,7);X.fill();if(t>24.5)tag(700,1050,'4.29',60,{sc:pop(t,24.7),bg:YEL,col:RED})}}});

},
'7-2':()=>{
V=mk({grade:'四上',code:'7-2',unit:'小數',title:'長度與小數',pal:0,ck:'cat',dt:'0.01 m',stageTitle:'小貓量跳繩',stageSub:'1 公分＝0.01 公尺',
caps:[[0,'45 公分，','是幾公尺？'],[4,'1 公尺＝100 公分，','1 公分＝0.01 公尺。'],[8.5,'45 公分','＝0.45 公尺'],[12.5,'1 公尺 25 公分','＝1.25 公尺！'],[17,'0.8 和 0.79，','哪個大？'],[21,'0.8 寫成 0.80，','比十分位：8＞7'],[25,'所以','0.8＞0.79！'],[29.5,'換你試試：','幾公尺？'],[37,'先比整數，再比十分位、','百分位！']],
side:[[5,'1 公分＝0.01 公尺'],[13,'1 公尺 25 公分＝1.25 公尺'],[25.5,'0.80＞0.79',1]],
tryQ:'2 公尺 6 公分是幾公尺？',tryA:[[31.5,'6 公分＝0.06 公尺'],[33.5,'2.06 公尺',1]],
stage(t){if(t<17){const u=8;X.save();rr(220,720,100*u,70,18);X.fillStyle='#8fb3d9';X.fill();X.restore();if(t>8.5){X.save();rr(220,720,45*u,70,18);X.fillStyle='#f27a8a';X.fill();X.restore();T('45 公分',220+22*u,770,32,'#fff',{al:'center'})}T('1 公尺',620,690,34,INK,{al:'center'});if(t>8.5)tag(700,900,'0.45 公尺',52,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>12.5)tag(700,1050,'1 公尺 25 公分＝1.25 公尺',44,{sc:pop(t,12.7)})}
 else{[['0.80',700],['0.79',880]].forEach(([s,y],k)=>{s.split('').forEach((d,i)=>{X.save();rr(400+i*130,y,110,140,20);X.fillStyle=(t>21&&i===2)?YEL:'#fff';X.fill();X.restore();T(d,455+i*130,y+105,90,(k===0&&i===3&&t<21)?'#c9c4d6':INK,{al:'center'})})});if(t>25)tag(1150,860,'0.8＞0.79',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'7-3':()=>{
V=mk({grade:'四上',code:'7-3',unit:'小數',title:'小數的加減',pal:1,ck:'frog',dt:'對齊',stageTitle:'青蛙的直式',stageSub:'小數點對齊',
caps:[[0,'2.45＋1.7，','怎麼對齊？'],[4,'小數點對齊！','1.7 補成 1.70'],[8.5,'從百分位算起：','5＋0＝5'],[12,'4＋7＝11，','寫 1 進 1'],[15.5,'2＋1＋1＝4，','答案 4.15'],[19.5,'9－4.36：','9 寫成 9.00'],[23.5,'不夠減要借：','百分位 10－6＝4…'],[26.5,'答案','4.64'],[29.5,'換你試試：','算算看'],[37,'小數點對齊，','補 0 好算！']],
side:[[5,'小數點對齊',1],[16,'2.45＋1.70＝4.15'],[27,'9.00－4.36＝4.64']],
tryQ:'5.2－1.87＝？',tryA:[[31.5,'5.20－1.87'],[33.5,'3.33',1]],
stage(t){const col=(s,y,c)=>{const [a,b]=s.split('.');T(a,620,y,80,c,{al:'right'});X.fillStyle=c;X.beginPath();X.arc(642,y-10,10,0,7);X.fill();T(b,664,y,80,c)};
 if(t<19.5){col('2.45',760,INK);col(t>4?'1.70':'1.7',870,INK);T('＋',470,870,70,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(440,900);X.lineTo(820,900);X.stroke();if(t>4)T('0',740,870,80,RED,{al:'center'});const r=t<8.5?'':t<12?'  .  5':t<15.5?'.15':'4.15';if(t>15.5)col('4.15',1000,RED);else if(t>12)T('.15',650,1000,80,RED);else if(t>8.5)T('5',740,1000,80,RED,{al:'center'});X.save();X.setLineDash([8,8]);X.strokeStyle=RED;X.lineWidth=3;X.beginPath();X.moveTo(642,660);X.lineTo(642,1040);X.stroke();X.restore()}
 else{col('9.00',760,INK);col('4.36',870,INK);T('－',470,870,70,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(440,900);X.lineTo(820,900);X.stroke();if(t>23.5){T('8',560,670,40,RED,{al:'center'});T('9',690,670,40,RED,{al:'center'});T('10',760,670,40,RED,{al:'center'})}if(t>26.5)col('4.64',1000,RED)}}});

},
'8-1':()=>{
V=mk({grade:'四上',code:'8-1',unit:'整數四則計算',title:'加減兩步驟的併式',pal:2,ck:'pig',dt:'（ ）',stageTitle:'小豬的零用錢',stageSub:'由左而右，括號先算',
caps:[[0,'有 60 元，用掉 25 元，','媽媽又給 10 元。'],[4,'寫成一個算式：','60－25＋10'],[8.5,'只有加減，','由左而右算！'],[12.5,'60－25＝35，','35＋10＝45 元'],[16.5,'定價 40 元便宜 5 元，','付 50 元找回？'],[21,'要先算售價：','用括號（40－5）'],[25,'50－（40－5）','＝50－35＝15 元'],[29.5,'換你試試：','列一個算式'],[37,'要先算的，','加上括號！']],
side:[[5,'60－25＋10'],[9,'只有加減：由左而右',1],[21.5,'括號裡先算'],[25.5,'50－(40－5)＝15']],
tryQ:'有 100 元，買 35 元和 28 元的東西，剩幾元？用一個算式。',tryA:[[31.5,'100－(35＋28)'],[33,'100－63'],[34.5,'37 元',1]],
stage(t){if(t<16.5){eq(700,760,['60','－','25','＋','10'],80,4.2,t,.25,{al:'center'});if(t>12.5){eq(700,900,['＝','35','＋','10'],64,12.7,t,.25,{al:'center'});eq(700,1020,['＝','45'],72,14,t,.3,{al:'center',col:i=>RED})}if(t>8.5&&t<12.5)arrowA(480,820,920,820,RED,5,.3)}
 else{eq(700,760,['50','－','（40－5）'],80,21.2,t,.3,{al:'center',col:i=>i===2?RED:INK});if(t>25){eq(700,900,['＝','50','－','35'],64,25.2,t,.25,{al:'center'});eq(700,1020,['＝','15'],72,26.5,t,.3,{al:'center',col:i=>RED})}}}});

},
'8-2':()=>{
V=mk({grade:'四上',code:'8-2',unit:'整數四則計算',title:'乘除兩步驟的併式',pal:3,ck:'mouse',dt:'×÷',stageTitle:'小鼠買糖果',stageSub:'只有乘除，由左而右',
caps:[[0,'一盒 8 顆，每顆 5 元，','買 3 盒多少？'],[4,'5×8×3，','由左而右算。'],[8.5,'5×8＝40，','40×3＝120 元'],[12.5,'210÷7÷5','怎麼算？'],[16.5,'由左而右：','210÷7＝30，30÷5＝6'],[21,'也等於','210÷（7×5）＝210÷35＝6'],[25,'連續除兩個數，','等於除以它們的積！'],[29.5,'換你試試：','一樣嗎？'],[37,'只有乘除，','由左而右算！']],
side:[[5,'5×8×3＝120'],[17,'210÷7÷5＝6'],[25.5,'連除＝除以積',1]],
tryQ:'120÷4÷3 和 120÷(4×3) 一樣嗎？',tryA:[[31.5,'30÷3＝10'],[33,'120÷12＝10'],[34.5,'一樣',1]],
stage(t){if(t<12.5){eq(700,760,['5','×','8','×','3'],80,4.2,t,.25,{al:'center'});if(t>8.5){eq(700,900,['＝','40','×','3'],64,8.7,t,.25,{al:'center'});eq(700,1020,['＝','120'],72,10,t,.3,{al:'center',col:i=>RED})}}
 else{eq(700,740,['210','÷','7','÷','5'],72,12.7,t,.2,{al:'center'});if(t>16.5)eq(700,860,['＝','30','÷','5','＝','6'],60,16.7,t,.25,{al:'center',col:i=>i===5?RED:INK});if(t>21)eq(700,990,['210','÷','（7×5）','＝','6'],60,21.2,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>25)tag(700,1120,'連除＝除以積',44,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'8-3':()=>{
V=mk({grade:'四上',code:'8-3',unit:'整數四則計算',title:'先乘後加減',pal:0,ck:'bear',dt:'先×',stageTitle:'熊熊的計算規則',stageSub:'先乘後加減',
caps:[[0,'30＋60×2，','先算哪個？'],[4,'有加減也有乘，','先算乘！'],[8.5,'60×2＝120，','30＋120＝150'],[12.5,'不是 90×2＝180 喔！',''],[16.5,'每份 20 元＋5 元，','買 3 份。'],[20.5,'要先加，','就用括號：（20＋5）×3'],[24.5,'25×3','＝75 元'],[29.5,'換你試試：','先算哪個？'],[37,'先乘除後加減，','括號最優先！']],
side:[[5,'先乘後加減',1],[9,'30＋60×2＝150'],[21,'要先加減就加括號'],[25,'(20＋5)×3＝75']],
tryQ:'100－8×9＝？',tryA:[[31.5,'先算 8×9＝72'],[33,'100－72'],[34.5,'28',1]],
stage(t){if(t<16.5){eq(700,760,['30','＋','60×2'],80,null,t,0,{al:'center',col:i=>i===2&&t>4?RED:INK});if(t>8.5){eq(700,900,['＝','30','＋','120'],64,8.7,t,.25,{al:'center'});eq(700,1020,['＝','150'],72,10,t,.3,{al:'center',col:i=>RED})}if(t>12.5)tag(1150,1100,'不是 180 ✗',40,{sc:pop(t,12.7),col:RED})}
 else{eq(700,760,['（20＋5）','×','3'],80,20.7,t,.3,{al:'center',col:i=>i===0?RED:INK});if(t>24.5){eq(700,900,['＝','25','×','3'],64,24.7,t,.25,{al:'center'});eq(700,1020,['＝','75'],72,26,t,.3,{al:'center',col:i=>RED})}}}});

},
'8-4':()=>{
V=mk({grade:'四上',code:'8-4',unit:'整數四則計算',title:'先除後加減',pal:1,ck:'bunny',dt:'先÷',stageTitle:'兔兔分糖果',stageSub:'先除後加減',
caps:[[0,'20＋45÷5，','先算哪個？'],[4,'有加也有除，','先算除！'],[8.5,'45÷5＝9，','20＋9＝29'],[12.5,'60 顆糖，平分給','4 個男生和 2 個女生。'],[17,'要先加人數：','60÷（4＋2）'],[21.5,'60÷6','＝10 顆'],[25,'沒有括號的話，','60÷4＋2 就錯了！'],[29.5,'換你試試：','算算看'],[37,'先除後加減，','要先加就加括號！']],
side:[[5,'先除後加減',1],[9,'20＋45÷5＝29'],[18,'60÷(4＋2)＝10']],
tryQ:'90－36÷4＝？',tryA:[[31.5,'先算 36÷4＝9'],[33,'90－9'],[34.5,'81',1]],
stage(t){if(t<12.5){eq(700,760,['20','＋','45÷5'],80,null,t,0,{al:'center',col:i=>i===2&&t>4?RED:INK});if(t>8.5){eq(700,900,['＝','20','＋','9'],64,8.7,t,.25,{al:'center'});eq(700,1020,['＝','29'],72,10,t,.3,{al:'center',col:i=>RED})}}
 else{for(let i=0;i<6;i++)critter(300+i*150,1130,.4,i<4?'bear':'bunny',t,'smile',{ph:i});eq(700,760,['60','÷','（4＋2）'],80,17.2,t,.3,{al:'center',col:i=>i===2?RED:INK});if(t>21.5)eq(700,900,['＝','60÷6','＝','10'],64,21.7,t,.25,{al:'center',col:i=>i===3?RED:INK});if(t>25)tag(1150,980,'60÷4＋2 ✗',40,{sc:pop(t,25.2),col:RED})}}});

},
'8-5':()=>{
V=mk({grade:'四上',code:'8-5',unit:'整數四則計算',title:'四則混合',pal:2,ck:'owl',dt:'約定',stageTitle:'貓頭鷹的規則表',stageSub:'計算的約定',
caps:[[0,'加減乘除都有，','怎麼算？'],[4,'1. 有括號，','先算括號。'],[8,'2. 只有加減或乘除，','由左而右。'],[12,'3. 混合時，','先乘除後加減！'],[16,'60－36÷4：','先除 36÷4＝9，60－9＝51'],[20.5,'100－（36÷4）','和 100－36÷4，一樣嗎？'],[24.5,'本來就先除，','括號不改變答案！'],[29.5,'換你試試：','一樣嗎？'],[37,'括號加在後算的地方，','答案才會變！']],
side:[[5,'括號先算'],[9,'同級由左而右'],[13,'先乘除後加減',1],[25,'加在先算處：答案不變']],
tryQ:'(100－36)÷4 和 100－36÷4 一樣嗎？',tryA:[[31.5,'64÷4＝16'],[33,'100－9＝91'],[34.5,'不一樣',1]],
stage(t){if(t<16){[['1. 括號先算','#f7b6c2',4],['2. 同級由左而右','#bfe3f5',8],['3. 先乘除後加減','#ffd84d',12]].forEach(([s,c,t0],i)=>{const k=pop(t,t0);if(k<=0)return;X.save();X.translate(700,720+i*150);X.scale(k,k);rr(-380,-55,760,110,40);X.fillStyle=c;X.fill();T(s,0,18,52,INK,{al:'center'});X.restore()})}
 else if(t<20.5){eq(700,760,['60','－','36÷4'],80,null,t,0,{al:'center',col:i=>i===2?RED:INK});eq(700,900,['＝','60','－','9','＝','51'],64,16.5,t,.25,{al:'center',col:i=>i===5?RED:INK})}
 else{eq(700,760,['100','－','（36÷4）','＝','91'],60,20.7,t,.25,{al:'center',col:i=>i===4?RED:INK});eq(700,900,['100','－','36÷4','＝','91'],60,21.7,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>24.5)tag(700,1060,'一樣！',52,{sc:pop(t,24.7),bg:YEL,col:RED})}}});

},
'9-1':()=>{
V=mk({grade:'四上',code:'9-1',unit:'分數',title:'真分數假分數帶分數',pal:3,ck:'pig',dt:'1 3/4',stageTitle:'小豬喝果汁',stageSub:'超過 1 的分數',
caps:[[0,'5 個 1/4 杯，','是多少杯？'],[4,'4 個 1/4 是 1 杯，','還多 1 個 1/4。'],[8.5,'寫成假分數：','5/4 杯'],[12.5,'也可以寫成帶分數：','1 又 1/4 杯'],[17,'分子比分母小：','真分數'],[21,'分子比分母大或相等：','假分數'],[25,'整數和真分數合起來：','帶分數'],[29.5,'換你試試：','哪一種？'],[37,'真分數、假分數、','帶分數！']],
side:[[9,'5/4＝1 又 1/4'],[17.5,'真分數：分子＜分母'],[21.5,'假分數：分子≧分母',1],[25.5,'帶分數：整數＋真分數']],
tryQ:'9/9、3/8、2 又 1/3 各是哪一種分數？',tryA:[[31.5,'9/9 假分數'],[33,'3/8 真分數'],[34.5,'2 又 1/3 帶分數',1]],
stage(t){if(t<17){const cup=(x,f)=>{sticker(()=>rr(x-70,680,140,240,24),'#fff',{border:12,lw:5});X.save();rr(x-70,680,140,240,24);X.clip();X.fillStyle='#f6a33c';X.fillRect(x-70,680+240*(1-f),140,240*f);X.restore();X.strokeStyle=INK;X.lineWidth=3;for(let i=1;i<4;i++){X.beginPath();X.moveTo(x-70,680+i*60);X.lineTo(x-40,680+i*60);X.stroke()}};cup(400,1);cup(650,.25);if(t>8.5){X.save();X.translate(1050,790);frac(0,0,5,4,90,RED);X.restore()}if(t>12.5){T('1',980,1040,90,BLU,{al:'center'});X.save();X.translate(1070,1000);frac(0,0,1,4,64,BLU);X.restore()}}
 else{[['真分數','3/8','#bfe3f5',17],['假分數','7/4','#f7b6c2',21],['帶分數','2 1/3','#ffd84d',25]].forEach(([n,v,c,t0],i)=>{const k=pop(t,t0);if(k<=0)return;X.save();X.translate(300+i*400,860);X.scale(k,k);rr(-160,-170,320,340,36);X.fillStyle=c;X.fill();T(n,0,-110,44,INK,{al:'center'});if(v.includes(' ')){const [a,b]=v.split(' ');T(a,-50,40,80,INK,{al:'center'});const [p,q]=b.split('/');frac(30,20,p,q,64)}else{const [p,q]=v.split('/');frac(0,20,p,q,80)}X.restore()})}}});

},
'9-2':()=>{
V=mk({grade:'四上',code:'9-2',unit:'分數',title:'假分數和帶分數的互換',pal:0,ck:'fox',dt:'互換',stageTitle:'狐狸的換算機',stageSub:'幾個 1、剩下多少',
caps:[[0,'2 又 2/3，','是幾個 1/3？'],[4,'2 個 1，','是 6 個 1/3。'],[8.5,'再加 2 個 1/3：','8/3'],[12.5,'帶分數→假分數：','整數換成單位分數。'],[16.5,'23/5 換帶分數？','23 裡有幾個 5？'],[20.5,'4 個 5 是 20，','剩 3。'],[24.5,'23/5','＝4 又 3/5！'],[29.5,'換你試試：','換換看'],[37,'假分數看分子有幾個分母，','剩下的當分數！']],
side:[[9,'2 又 2/3＝8/3'],[21,'23÷5＝4 餘 3'],[25,'23/5＝4 又 3/5',1]],
tryQ:'17/4 換成帶分數；1 又 3/5 換成假分數。',tryA:[[31.5,'4 又 1/4'],[33.5,'8/5',1]],
stage(t){if(t<16.5){for(let k=0;k<3;k++){const n=k<2?3:2;const lit=k<2?(t>4?3:3):(t>8.5?2:2);fbar(230+k*330,760,300,90,3,n,k<2?'#8fb3d9':'#f27a8a')}if(t>8.5){X.save();X.translate(700,1000);frac(0,0,8,3,90,RED);X.restore()}}
 else{const g=t<20.5?0:4;for(let i=0;i<23;i++){const grp=Math.floor(i/5);const x=220+(i%5)*50+grp*270,y=760;obj('dot',x,y,.9,{c:grp<g?'#8fb3d9':(grp===4?'#f27a8a':'#ddd')})}if(t>20.5)for(let k=0;k<4;k++)T('1',320+k*270,860,44,BLU,{al:'center'});if(t>24.5){T('4',620,1060,100,BLU,{al:'center'});X.save();X.translate(740,1020);frac(0,0,3,5,80,RED);X.restore()}}}});

},
'9-3':()=>{
V=mk({grade:'四上',code:'9-3',unit:'分數',title:'同分母分數的加減',pal:1,ck:'cat',dt:'3/5＋4/5',stageTitle:'小貓的緞帶',stageSub:'分母不變，分子加減',
caps:[[0,'3/5＋4/5，','怎麼算？'],[4,'分母不變，','分子相加：7/5'],[8.5,'7/5 是假分數，','換成 1 又 2/5！'],[13,'3－2/5，','怎麼減？'],[17,'3 拿出一個 1，','換成 5/5！'],[21,'變成 2 又 5/5','－2/5'],[25,'＝2 又 3/5！',''],[29.5,'換你試試：','算算看'],[37,'不夠減，','借 1 換成假分數！']],
side:[[5,'分母不變，分子相加'],[9,'7/5＝1 又 2/5'],[17.5,'借 1＝5/5',1],[25.5,'3－2/5＝2 又 3/5']],
tryQ:'2 又 1/4－3/4＝？',tryA:[[31.5,'換成 1 又 5/4'],[33,'1 又 5/4－3/4'],[34.5,'1 又 2/4',1]],
stage(t){if(t<13){fbar(260,700,500,80,5,3,'#f27a8a');fbar(260,820,500,80,5,4,'#8fb3d9');T('3/5',830,755,44,INK);T('4/5',830,875,44,INK);if(t>4){fbar(260,960,500,80,5,5,'#f27a8a',{cols:i=>i<3?'#f27a8a':'#8fb3d9'});fbar(800,960,500,80,5,2,'#8fb3d9')}if(t>8.5)tag(700,1130,'7/5＝1 又 2/5',48,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{for(let k=0;k<3;k++){fbar(240+k*340,780,300,90,5,5,k===2&&t>17?'#ffd84d':'#9ad08a',{cols:i=>(k===2&&t>21&&i<2)?'#eee':(k===2&&t>17?'#ffd84d':'#9ad08a')})}if(t>17)T('5/5',1030,920,44,RED,{al:'center'});if(t>21)T('－2/5',1030,980,40,BLU,{al:'center'});if(t>25)tag(700,1120,'2 又 3/5',56,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'9-4':()=>{
V=mk({grade:'四上',code:'9-4',unit:'分數',title:'分數的整數倍',pal:2,ck:'chick',dt:'×4',stageTitle:'小雞的麵粉',stageSub:'分子×整數，分母不變',
caps:[[0,'2/5×4，','是多少？'],[4,'4 個 2/5：','2/5＋2/5＋2/5＋2/5'],[8.5,'分子 2×4＝8，','分母不變：8/5'],[12.5,'8/5','＝1 又 3/5'],[16.5,'1 又 1/3×2？','兩種算法！'],[20.5,'換假分數：4/3×2','＝8/3＝2 又 2/3'],[24.5,'或分開乘：1×2＝2、1/3×2＝2/3，','合起來 2 又 2/3'],[29.5,'換你試試：','算算看'],[37,'分子乘整數，','分母不變！']],
side:[[9,'分子×整數，分母不變',1],[13,'2/5×4＝8/5＝1 又 3/5'],[25,'1 又 1/3×2＝2 又 2/3']],
tryQ:'3/7×3＝？',tryA:[[31.5,'分子 3×3＝9'],[33,'9/7'],[34.5,'1 又 2/7',1]],
stage(t){if(t<16.5){for(let k=0;k<4;k++){const s=pop(t,4.2+k*.3);if(s<=0)continue;fbar(230+k*270,760,240,70,5,2,['#f27a8a','#8fb3d9','#9ad08a','#ffd84d'][k])}if(t>8.5)eq(700,960,['2×4','／','5','＝','8/5'],60,8.7,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>12.5)tag(700,1100,'8/5＝1 又 3/5',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{tag(700,700,'1 又 1/3 × 2',56);if(t>20.5)tag(700,860,'4/3×2＝8/3＝2 又 2/3',40,{sc:pop(t,20.7),col:BLU});if(t>24.5)tag(700,1000,'1×2＋1/3×2＝2 又 2/3',40,{sc:pop(t,24.7),col:'#c2456a'})}}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
