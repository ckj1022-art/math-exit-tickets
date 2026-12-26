(window.ANIM_PACK=window.ANIM_PACK||{}).g5a=(()=>{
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
V=mk({grade:'五上',code:'1-1',unit:'多位小數',title:'認識多位小數',pal:0,ck:'mouse',dt:'0.001',stageTitle:'小鼠的定位板',stageSub:'千分位、萬分位',
caps:[[0,'1 平分成 1000 份，','1 份是 0.001。'],[4,'0.001 記在','千分位（小數點後第三位）'],[8.5,'10 個 0.001＝0.01，','1000 個 0.001＝1'],[12.5,'35 個 0.001','＝0.035'],[17,'再往右：','萬分位、十萬分位'],[21,'3.0625：','6 在百分位、5 在萬分位'],[25,'位置不同，','表示的大小就不同！'],[29.5,'換你試試：','填填看'],[37,'小數點後第三位，','是千分位！']],
side:[[1,'1÷1000＝0.001'],[5,'第三位：千分位',1],[13,'35 個 0.001＝0.035'],[17.5,'第四位：萬分位']],
tryQ:'4.256 的千分位數字是多少？表示幾個 0.001？',tryA:[[31.5,'第三位是 6'],[33.5,'6 個 0.001',1]],
stage(t){const labs=['個位','.','十分位','百分位','千分位','萬分位'];const d=t<12.5?['0','.','0','0','1','']:t<21?['0','.','0','3','5','']:['3','.','0','6','2','5'];pvBoard(170,660,labs,d,{w:175,h:230,hl:t<17?4:t<21?5:null,df:96});
 if(t>8.5&&t<12.5)tag(700,1060,'1000 個 0.001＝1',48,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>12.5&&t<17)tag(700,1060,'35 個 0.001＝0.035',48,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(700,1060,'5 在萬分位：5 個 0.0001',44,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'1-2':()=>{
V=mk({grade:'五上',code:'1-2',unit:'多位小數',title:'小數的大小比較',pal:1,ck:'owl',dt:'由高位比',stageTitle:'貓頭鷹比小數',stageSub:'從最高位一位一位比',
caps:[[0,'0.2016 和 0.19875，','哪個大？'],[4,'位數多，','不一定比較大！'],[8.5,'小數點對齊，','從最高位比起。'],[12.5,'個位都是 0，','十分位：2＞1'],[16.5,'所以','0.2016＞0.19875！'],[21,'3.45 和 3.4500？','後面的 0 可以省略。'],[25,'第一個不一樣的位，','決定誰大！'],[29.5,'換你試試：','比一比'],[37,'對齊小數點，','從高位一位一位比！']],
side:[[9,'小數點對齊'],[13,'十分位 2＞1',1],[17,'0.2016＞0.19875'],[21.5,'3.45＝3.4500']],
tryQ:'5.307 和 5.37，哪個大？',tryA:[[31.5,'十分位都是 3'],[33,'百分位 0＜7'],[34.5,'5.37 大',1]],
stage(t){const A='0.2016',B='0.19875';const fs=80,dw=56,x=620;[A,B].forEach((s,r)=>{const y=r?940:800;for(let i=0;i<s.length;i++){const hl=t>12.5&&i===2;if(hl){X.save();rr(x+i*dw-6,y-70,dw+12,92,16);X.fillStyle=YEL;X.fill();X.restore()}T(s[i],x+i*dw+dw/2,y,fs,hl?RED:INK,{al:'center'})}});
 if(t>8.5){X.save();X.setLineDash([10,8]);X.strokeStyle=BLU;X.lineWidth=4;X.beginPath();X.moveTo(x+dw*1.5,700);X.lineTo(x+dw*1.5,990);X.stroke();X.restore()}if(t>16.5)tag(560,1100,'0.2016＞0.19875',48,{sc:pop(t,16.7),bg:YEL,col:RED});if(t>21)tag(1100,1080,'3.45＝3.4500',36,{sc:pop(t,21.2)})}});

},
'1-3':()=>{
V=mk({grade:'五上',code:'1-3',unit:'多位小數',title:'多位小數的加減',pal:2,ck:'pig',dt:'小數點對齊',stageTitle:'小豬算直式',stageSub:'小數點對齊、滿 10 進 1',
caps:[[0,'4.327＋5.683，','怎麼算？'],[4,'直式：','小數點要對齊！'],[8.5,'從最右邊算，','滿 10 進 1。'],[12.5,'答案 10.010，','末尾的 0 可省略＝10.01'],[17,'減法也一樣：','8.5－2.736'],[21,'8.5 寫成 8.500，','空位補 0 再減！'],[25,'8.500－2.736','＝5.764'],[29.5,'換你試試：','算算看'],[37,'小數點對齊，','位數不夠就補 0！']],
side:[[5,'小數點對齊',1],[13,'4.327＋5.683＝10.01'],[21.5,'空位補 0'],[25.5,'8.5－2.736＝5.764']],
tryQ:'12.4－3.875＝？',tryA:[[31.5,'12.400－3.875'],[33.5,'8.525',1]],
stage(t){if(t<17){dcol(720,760,['4.327','5.683'],'＋','10.010',t,8.7);if(t>12.5)tag(1150,1060,'＝10.01',44,{sc:pop(t,12.7),bg:YEL,col:RED})}else{dcol(720,760,[t>21?'8.500':'8.5','2.736'],'－','5.764',t,25.2);if(t>21)tag(1150,780,'補 0',40,{sc:pop(t,21.2),col:RED})}}});

},
'1-4':()=>{
V=mk({grade:'五上',code:'1-4',unit:'多位小數',title:'小數取概數',pal:3,ck:'bear',dt:'四捨五入',stageTitle:'熊熊取概數',stageSub:'看下一位決定捨或入',
caps:[[0,'7.6 取到個位，','是多少？'],[4,'看下一位：','十分位是 6'],[8.5,'6 是 5～9，','要進位 → 8'],[12.5,'3.142 取到百分位？','看千分位 2'],[16.5,'2 是 0～4，','捨去 → 3.14'],[20.5,'數線上看：','3.142 比較靠近 3.14'],[25,'0～4 捨去，','5～9 進位！'],[29.5,'換你試試：','取概數'],[37,'四捨五入，','看下一位就對了！']],
side:[[5,'看下一位'],[9,'7.6→8'],[17,'3.142→3.14'],[25.5,'0～4 捨，5～9 入',1]],
tryQ:'2.685 用四捨五入法取到十分位？',tryA:[[31.5,'看百分位 8'],[33,'進位'],[34.5,'2.7',1]],
stage(t){if(t<12.5){numline(260,900,900,7,8,.1,{big:(v,i)=>i%5===0,fs:36});const px=260+.6*900;X.beginPath();X.arc(px,900,16,0,7);X.fillStyle=RED;X.fill();T('7.6',px,830,44,RED,{al:'center'});if(t>8.5){arrowA(px,860,1160,860,RED,5,.6);tag(1160,740,'→ 8',48,{sc:pop(t,8.7),bg:YEL,col:RED})}}
 else{numline(260,900,900,3.14,3.15,.001,{big:(v,i)=>i%5===0,fs:30,fmt:v=>v.toFixed(3)});const px=260+.2*900;X.beginPath();X.arc(px,900,16,0,7);X.fillStyle=RED;X.fill();T('3.142',px,830,44,RED,{al:'center'});if(t>16.5){arrowA(px,860,260,860,BLU,5,.5);tag(260,740,'→ 3.14',44,{sc:pop(t,16.7),bg:YEL,col:RED})}}}});

},
'10-1':()=>{
V=mk({grade:'五上',code:'10-1',unit:'柱體、錐體和球',title:'柱體和錐體',pal:1,ck:'mouse',dt:'兩底面／一頂點',stageTitle:'小鼠分形體',stageSub:'柱子和尖尖的',
caps:[[0,'這些形體，','怎麼分類？'],[4,'上下兩個全等的底面，','像柱子：柱體！'],[8.5,'只有一個底面','和一個尖尖的頂點：錐體！'],[12.5,'底面是多邊形：','角柱、角錐'],[17,'底面是圓形：','圓柱、圓錐'],[21,'鉛筆盒：','長方體，是四角柱！'],[25,'看底面形狀，','決定名字！'],[29.5,'換你試試：','是哪一種？'],[37,'兩個底面是柱體，','一個頂點是錐體！']],
side:[[4.5,'柱體：2 個全等底面'],[9,'錐體：1 底面＋1 頂點'],[13,'多邊形：角柱、角錐'],[17.5,'圓形：圓柱、圓錐',1]],
tryQ:'冰淇淋甜筒的形狀，是什麼形體？',tryA:[[33.5,'圓錐',1]],
stage(t){const cyl=(x,y)=>{X.save();X.fillStyle='#8fb3d9';X.fillRect(x-80,y-120,160,240);X.beginPath();X.ellipse(x,y+120,80,26,0,0,7);X.fill();X.fillStyle='#bfe3f5';X.beginPath();X.ellipse(x,y-120,80,26,0,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.beginPath();X.moveTo(x-80,y-120);X.lineTo(x-80,y+120);X.ellipse(x,y+120,80,26,0,Math.PI,0,true);X.lineTo(x+80,y-120);X.stroke();X.restore()};
 const cone=(x,y)=>{X.save();X.fillStyle='#f27a8a';X.beginPath();X.moveTo(x,y-140);X.lineTo(x-90,y+120);X.ellipse(x,y+120,90,28,0,Math.PI,0,true);X.closePath();X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.restore()};
 const prism=(x,y)=>{X.save();cube3(x-90,y-60,140,'#9ad08a');X.restore()};const pyr=(x,y)=>tri([[x-100,y+100],[x+60,y+130],[x+110,y+80],[x,y-130]],'#f6a33c');
 const L=[[cyl,0],[prism,0],[cone,1],[pyr,1]];L.forEach(([f,k],i)=>{const sort=t>8.5;const x=sort?(k?820+(i-2)*240:300+i*240):300+i*240;f(x,860)});if(t>4){tag(420,660,'柱體',44,{sc:pop(t,4.2),bg:'#bfe3f5'})}if(t>8.5)tag(940,660,'錐體',44,{sc:pop(t,8.7),bg:'#f7b6c2'})}});

},
'10-2':()=>{
V=mk({grade:'五上',code:'10-2',unit:'柱體、錐體和球',title:'角柱和角錐的構成要素',pal:2,ck:'owl',dt:'n＋2、2n、3n',stageTitle:'貓頭鷹數一數',stageSub:'面、頂點、邊',
caps:[[0,'四角柱：','有幾個面、頂點、邊？'],[4,'面：2 個底面＋4 個側面','＝6'],[8.5,'頂點：4×2＝8',''],[12.5,'邊：4×3＝12',''],[16.5,'n 角柱：','面 n＋2、頂點 2n、邊 3n'],[21,'n 角錐：','面 n＋1、頂點 n＋1、邊 2n'],[25,'三角錐：','4 面、4 頂點、6 邊'],[29.5,'換你試試：','數數看'],[37,'找到規律，','不用一個一個數！']],
side:[[4.5,'四角柱 6 面'],[9,'8 頂點'],[13,'12 邊'],[17,'角柱：n＋2、2n、3n',1],[21.5,'角錐：n＋1、n＋1、2n']],
tryQ:'六角柱有幾條邊？',tryA:[[31.5,'6×3'],[33.5,'18 條',1]],
stage(t){if(t<21){cube3(380,760,260,'#bfe3f5');const V=[[380,760],[640,760],[640,1020],[380,1020],[510,643],[770,643],[770,903]];if(t>8.5&&t<12.5)V.forEach(p=>{X.beginPath();X.arc(...p,14,0,7);X.fillStyle=RED;X.fill()});grid2(950,680,[160,110],78,[['四角柱',''],['面','6'],['頂點','8'],['邊','12']].map((r,i)=>i===0||t>[0,4,8.5,12.5][i]?r:[r[0],'']),{head:1,fs:34,fill:i=>i===0?'#3b3552':'#fff'})}
 else{tri([[360,1040],[700,1080],[820,980],[560,660]],'#f6a33c');X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(560,660);X.lineTo(700,1080);X.stroke();grid2(950,680,[160,110],78,[['三角錐',''],['面','4'],['頂點','4'],['邊','6']],{head:1,fs:34,fill:i=>i===0?'#3b3552':'#fff'})}}});

},
'10-3':()=>{
V=mk({grade:'五上',code:'10-3',unit:'柱體、錐體和球',title:'面與面的關係',pal:3,ck:'pig',dt:'垂直、平行',stageTitle:'小豬看箱子',stageSub:'相鄰垂直、相對平行',
caps:[[0,'長方體的上面和前面，','是什麼關係？'],[4,'相鄰的兩個面，','互相垂直！'],[8.5,'像牆壁和地板，','成 90°。'],[12.5,'上面和下面呢？','相對的兩個面'],[16.5,'互相平行！','永遠不會相交。'],[21,'柱體：兩個底面平行，','底面和側面垂直。'],[25,'長方體有 3 組','互相平行的面！'],[29.5,'換你試試：','判斷看看'],[37,'相鄰垂直，','相對平行！']],
side:[[4.5,'相鄰兩面：垂直',1],[13,'相對兩面：平行',1],[21.5,'柱體兩底面平行'],[25.5,'長方體 3 組平行面']],
tryQ:'長方體的左面和右面，是什麼關係？',tryA:[[31.5,'相對的兩面'],[33.5,'互相平行',1]],
stage(t){const x=420,y=820,w=400,h=260,d=180;const F=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],Tp=[[x,y],[x+d,y-d*.7],[x+w+d,y-d*.7],[x+w,y]],R=[[x+w,y],[x+w+d,y-d*.7],[x+w+d,y+h-d*.7],[x+w,y+h]];
 const hl=t<12.5?[1,1,0]:t<21?[0,1,0]:[0,0,0];tri(F,t>4&&t<12.5?'#f27a8a':'#fde1c4',{border:8,lw:4});tri(Tp,t>4?'#8fb3d9':'#fdf0c4',{border:8,lw:4});tri(R,'#f6d0a0',{border:8,lw:4});
 if(t>12.5&&t<21){X.save();X.globalAlpha=.8;tri(F.map(([a,b])=>[a,b+h]).map(([a,b],i)=>[[x,y+h],[x+d,y+h-d*.7],[x+w+d,y+h-d*.7],[x+w,y+h]][i]),'#8fb3d9',{border:8,lw:4});X.restore();T('平行',x+w+d+80,y+h/2-60,44,RED)}
 if(t>4&&t<12.5){X.strokeStyle=INK;X.lineWidth=3;X.strokeRect(x+20,y+20,30,30);tag(x+w+d+60,y+40,'垂直',44,{sc:pop(t,4.2),bg:YEL,col:RED})}}});

},
'10-4':()=>{
V=mk({grade:'五上',code:'10-4',unit:'柱體、錐體和球',title:'柱體和錐體的展開圖',pal:0,ck:'frog',dt:'攤平',stageTitle:'青蛙拆盒子',stageSub:'沿邊剪開，攤在桌上',
caps:[[0,'正方體沿著邊剪開，','會變成什麼？'],[4,'攤平！','這叫展開圖。'],[8.5,'十字形：','6 個正方形'],[12.5,'摺回去，','剛好圍成正方體！'],[17,'正方體的展開圖，','共有 11 種！'],[21,'角柱展開：','2 個底面＋長方形側面'],[25,'圓柱展開：','2 個圓＋1 個長方形！'],[29.5,'換你試試：','能不能摺？'],[37,'展開圖摺回去，','要剛好圍成形體！']],
side:[[4.5,'展開圖：攤平的圖形'],[9,'十字形 6 個正方形'],[17.5,'正方體展開圖 11 種',1],[25.5,'圓柱：2 圓＋1 長方形']],
tryQ:'6 個正方形排成一長條，能摺成正方體嗎？',tryA:[[31.5,'會重疊'],[33.5,'不能',1]],
stage(t){const u=110,x0=480,y0=640;if(t<21){const cells=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];cells.forEach(([c,r],i)=>{const k=t<4?0:pop(t,4.2+i*.25);if(t<4){if(i===0)cube3(560,780,200,'#9ad08a');return}if(k<=0)return;X.save();X.translate(x0+c*u+u/2,y0+r*u+u/2);X.scale(k,k);rr(-u/2+4,-u/2+4,u-8,u-8,10);X.fillStyle=['#f27a8a','#8fb3d9','#9ad08a','#f6a33c','#c9a3e0','#ffd84d'][i];X.fill();X.restore()});if(t>17)tag(1150,760,'11 種',52,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{sticker(()=>rr(380,760,600,240,6),'#bfe3f5',{border:10,lw:5});[[680,680],[680,1080]].forEach(([x,y],i)=>{if(t<25&&i>=0){}sticker(()=>{X.beginPath();X.arc(x,y,76,0,7)},'#8fb3d9',{border:10,lw:5})});if(t>25)tag(1180,880,'2 圓＋1 長方形',38,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'10-5':()=>{
V=mk({grade:'五上',code:'10-5',unit:'柱體、錐體和球',title:'球',pal:1,ck:'bear',dt:'切面都是圓',stageTitle:'熊熊切西瓜',stageSub:'從哪裡看都是圓',
caps:[[0,'球，從哪個方向看，','都是圓形！'],[4,'把球切開，','切面都是圓形。'],[8.5,'通過球心切開，','切面最大！'],[12.5,'球心到球面：半徑，','穿過球心：直徑'],[17,'直徑 10 公分，','半徑 5 公分。'],[21,'3 顆球排一排，','長度＝直徑×3'],[25,'球剛好放進盒子：','盒子寬＝直徑！'],[29.5,'換你試試：','多長？'],[37,'球的切面是圓，','過球心最大！']],
side:[[4.5,'切面都是圓'],[9,'過球心切面最大',1],[13,'直徑＝半徑×2'],[21.5,'排一排：直徑×顆數']],
tryQ:'4 顆直徑 6 公分的球排一排，長幾公分？',tryA:[[31.5,'6×4'],[33.5,'24 公分',1]],
stage(t){if(t<21){const cx=600,cy=870,r=220;const g=X.createRadialGradient(cx-70,cy-80,20,cx,cy,r);g.addColorStop(0,'#c9f0b5');g.addColorStop(1,'#4caf6e');X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle=g;X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();if(t>4){const yy=t<8.5?cy-120:cy;const rr2=Math.sqrt(r*r-(yy-cy)**2);X.beginPath();X.ellipse(cx,yy,rr2,rr2*.28,0,0,7);X.fillStyle='#f27a8a';X.fill();X.stroke()}if(t>12.5){X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(cx-r,cy);X.lineTo(cx+r,cy);X.stroke();X.beginPath();X.arc(cx,cy,10,0,7);X.fillStyle=INK;X.fill();T('直徑',cx,cy+90,40,BLU,{al:'center'})}if(t>17)tag(1100,800,'直徑 10 → 半徑 5',40,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{for(let i=0;i<3;i++){X.beginPath();X.arc(380+i*220,860,110,0,7);X.fillStyle=['#f27a8a','#8fb3d9','#9ad08a'][i];X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke()}arrowA(270,1010,930,1010,RED,5,0);tag(600,1100,'直徑×3',44,{sc:pop(t,21.4),bg:YEL,col:RED})}}});

},
'2-1':()=>{
V=mk({grade:'五上',code:'2-1',unit:'因數與公因數',title:'整除',pal:0,ck:'frog',dt:'餘數是 0',stageTitle:'青蛙分糖果',stageSub:'商是整數、沒有餘數',
caps:[[0,'54 顆糖，','每 6 顆一包。'],[4,'54÷6＝9，','剛好分完！'],[8.5,'商是整數、餘數是 0，','叫做整除。'],[12.5,'54 可以被 6','整除！'],[16.5,'50÷6 呢？','＝8…2'],[20.5,'還剩 2 顆，','不能整除。'],[25,'餘數是 0，','才是整除！'],[29.5,'換你試試：','能整除嗎？'],[37,'沒有餘數，','就是整除！']],
side:[[5,'54÷6＝9'],[9,'餘數 0＝整除',1],[17,'50÷6＝8…2'],[21,'有餘數：不能整除']],
tryQ:'72 可以被 8 整除嗎？',tryA:[[31.5,'72÷8＝9'],[33.5,'可以，餘數是 0',1]],
stage(t){const n=t<16.5?54:50,k=Math.floor(n/6),r=n%6;for(let g=0;g<9;g++){const x=280+(g%5)*190,y=700+Math.floor(g/5)*220;const full=g<k;const sh=pop(t,1+g*.25);if(sh<=0)continue;X.save();rr(x-80,y-70,160,140,30);X.fillStyle=full?'rgba(255,255,255,.85)':'rgba(255,255,255,.4)';X.fill();X.restore();const m=full?6:(g===k?r:0);for(let i=0;i<m;i++){X.beginPath();X.arc(x-50+(i%3)*50,y-25+Math.floor(i/3)*50,20,0,7);X.fillStyle=['#f27a8a','#8fb3d9','#9ad08a','#f6a33c','#c9a3e0','#ffd84d'][i];X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}}
 if(t>8.5&&t<16.5)tag(1180,1060,'54÷6＝9 餘 0',40,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>16.5)tag(1180,1060,'50÷6＝8…2',40,{sc:pop(t,16.7),bg:'#fff',col:RED})}});

},
'2-2':()=>{
V=mk({grade:'五上',code:'2-2',unit:'因數與公因數',title:'因數',pal:1,ck:'cat',dt:'一對一對找',stageTitle:'小貓排方陣',stageSub:'12 個能排成幾種長方形',
caps:[[0,'12 個方塊，','能排成哪些長方形？'],[4,'1×12','一排 12 個'],[8,'2×6、3×4，','也可以！'],[12,'1、2、3、4、6、12，','都是 12 的因數！'],[16.5,'能整除 12 的數，','就是 12 的因數。'],[20.5,'一對一對找：','1 和 12、2 和 6、3 和 4'],[25,'找到兩數接近時，','就找完了！'],[29.5,'換你試試：','找因數'],[37,'因數一對一對找，','不會漏掉！']],
side:[[4.5,'1×12'],[8.5,'2×6、3×4'],[12.5,'12 的因數：1、2、3、4、6、12',1],[21,'一對一對找']],
tryQ:'18 的因數有哪些？',tryA:[[31.5,'1×18、2×9、3×6'],[33.5,'1、2、3、6、9、18',1]],
stage(t){const S=[[12,1,4],[6,2,8],[4,3,9.5]];const u=40;let y=660;S.forEach(([a,b,t0],i)=>{if(t<t0||t>12&&false)return;gridShape(260,y,u,Array.from({length:a*b},(_,j)=>[j%a,Math.floor(j/a)]),['#f27a8a','#8fb3d9','#9ad08a'][i],t0,t,{dt:.02});T(a+'×'+b,260+a*u+60,y+b*u/2+14,40,INK);y+=b*u+50});
 if(t>12)chips(300,1060,[1,2,3,4,6,12],t,12.2,{gap:100,hl:()=>1,fs:40,r:42});if(t>20.5){[[0,5],[1,4],[2,3]].forEach(([a,b],i)=>{if(t<20.7+i*.5)return;X.strokeStyle=['#f27a8a','#8fb3d9','#9ad08a'][i];X.lineWidth=5;X.beginPath();const x0=300+a*100,x1=300+b*100;X.moveTo(x0,1110);X.quadraticCurveTo((x0+x1)/2,1180+i*40,x1,1110);X.stroke()})}}});

},
'2-3':()=>{
V=mk({grade:'五上',code:'2-3',unit:'因數與公因數',title:'公因數和最大公因數',pal:2,ck:'bunny',dt:'共同的因數',stageTitle:'兔兔找共同點',stageSub:'兩個數共同的因數',
caps:[[0,'12 和 18，','有哪些共同的因數？'],[4,'12 的因數：','1、2、3、4、6、12'],[8,'18 的因數：','1、2、3、6、9、18'],[12,'共同的：1、2、3、6，','叫做公因數。'],[16.5,'其中最大的 6，','是最大公因數！'],[21,'應用：12 顆蘋果、18 顆梨，','最多分給幾人？'],[25.5,'分得一樣多：','最多 6 人！'],[29.5,'換你試試：','找最大公因數'],[37,'公因數中最大的，','就是最大公因數！']],
side:[[12.5,'公因數：1、2、3、6'],[17,'最大公因數：6',1],[26,'最多分給 6 人']],
tryQ:'16 和 24 的最大公因數是多少？',tryA:[[31.5,'公因數 1、2、4、8'],[33.5,'8',1]],
stage(t){const A=[1,2,3,4,6,12],B=[1,2,3,6,9,18],C=[1,2,3,6];T('12',230,760,52,INK,{al:'center'});T('18',230,920,52,INK,{al:'center'});chips(340,745,A,t,4.2,{gap:100,fs:40,r:42,hl:v=>t>12&&C.includes(v)});chips(340,905,B,t,8.2,{gap:100,fs:40,r:42,hl:v=>t>12&&C.includes(v)});
 if(t>16.5){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(740,745,54,0,7);X.stroke();X.beginPath();X.arc(640,905,54,0,7);X.stroke();tag(700,1090,'最大公因數 6',48,{sc:pop(t,16.7),bg:YEL,col:RED})}}});

},
'3-1':()=>{
V=mk({grade:'五上',code:'3-1',unit:'倍數與公倍數',title:'倍數',pal:3,ck:'chick',dt:'6、12、18…',stageTitle:'小雞跳格子',stageSub:'一次跳 6 格',
caps:[[0,'小雞一次跳 6 格，','會停在哪些數？'],[4,'6、12、18、24…','都是 6 的倍數！'],[8.5,'6 的 1 倍、2 倍、3 倍…，','6×1、6×2、6×3'],[13,'倍數有無限多個，','數不完！'],[17,'最小的倍數，','是它自己：6'],[21,'48 是 6 的倍數嗎？','48÷6＝8，是！'],[25,'能被 6 整除的數，','就是 6 的倍數。'],[29.5,'換你試試：','找倍數'],[37,'倍數一直乘下去，','無限多個！']],
side:[[5,'6、12、18、24…'],[13.5,'倍數無限多',1],[17.5,'最小倍數是自己'],[21.5,'48÷6＝8 → 是']],
tryQ:'7 的倍數，前 4 個是什麼？',tryA:[[31.5,'7×1、7×2、7×3、7×4'],[33.5,'7、14、21、28',1]],
stage(t){const k=Math.min(5,Math.floor((t-1)/.8));numline(200,920,1080,0,36,6,{fs:36});hops(200,920,1080,0,36,6,[0,6,12,18,24,30,36].slice(0,k+2),t,1,.8,{h:90});critter(200+Math.max(0,k+1)*180,800,.42,'chick',t,'happy');if(t>8.5)for(let i=1;i<=6;i++)T('×'+i,200+(i-.5)*180,790,32,RED,{al:'center'});if(t>13)tag(1180,1080,'…無限多',40,{sc:pop(t,13.2),bg:YEL,col:RED})}});

},
'3-2':()=>{
V=mk({grade:'五上',code:'3-2',unit:'倍數與公倍數',title:'判別 2、5、10 的倍數',pal:0,ck:'fox',dt:'看個位',stageTitle:'狐狸看個位',stageSub:'只看個位就知道',
caps:[[0,'735 是 2 的倍數嗎？','看個位就好！'],[4,'個位 0、2、4、6、8：','2 的倍數'],[8.5,'735 個位是 5，','不是 2 的倍數。'],[12.5,'個位 0 或 5：','5 的倍數'],[16.5,'735 個位 5，','是 5 的倍數！'],[20.5,'個位 0：','10 的倍數'],[24.5,'個位是 0 的數，','同時是 2、5、10 的倍數！'],[29.5,'換你試試：','判斷看看'],[37,'判別 2、5、10 的倍數，','看個位！']],
side:[[5,'2：個位 0,2,4,6,8'],[13,'5：個位 0,5'],[21,'10：個位 0'],[25,'個位 0 → 都是',1]],
tryQ:'840 是 2、5、10 的倍數嗎？',tryA:[[31.5,'個位是 0'],[33.5,'都是！',1]],
stage(t){const n=t<20.5?'735':'840';const fs=140;for(let i=0;i<3;i++){const hl=i===2&&t>2;if(hl){X.save();rr(520+i*110-10,640,120,170,24);X.fillStyle=YEL;X.fill();X.restore()}T(n[i],520+i*110+50,780,fs,hl?RED:INK,{al:'center'})}
 const rows=[['2 的倍數',4,t<20.5?'✗':'✓'],['5 的倍數',12.5,'✓'],['10 的倍數',20.5,t<20.5?'✗':'✓']];rows.forEach(([s,t0,m],i)=>{if(t<t0)return;tag(500,920+i*90,s,36,{sc:pop(t,t0+.2)});if(t>t0+1.5||(i===0&&t>8.5))T(m,700,940+i*90,52,m==='✓'?'#2e9e5b':RED,{al:'center'})})}});

},
'3-3':()=>{
V=mk({grade:'五上',code:'3-3',unit:'倍數與公倍數',title:'公倍數和最小公倍數',pal:1,ck:'panda',dt:'共同的倍數',stageTitle:'熊貓等公車',stageSub:'4 分一班和 6 分一班',
caps:[[0,'甲車 4 分一班，乙車 6 分一班，','幾分後同時到？'],[4,'4 的倍數：','4、8、12、16、20、24'],[8.5,'6 的倍數：','6、12、18、24'],[12.5,'共同的 12、24…','叫做公倍數。'],[16.5,'最小的 12，','是最小公倍數！'],[21,'12 分後，','兩車第一次同時到！'],[25,'公倍數有無限多個，','最小的最重要。'],[29.5,'換你試試：','找最小公倍數'],[37,'公倍數中最小的，','是最小公倍數！']],
side:[[13,'公倍數：12、24…'],[17,'最小公倍數：12',1],[21.5,'12 分後同時到']],
tryQ:'6 和 8 的最小公倍數是多少？',tryA:[[31.5,'6、12、18、24'],[33,'8、16、24'],[34.5,'24',1]],
stage(t){numline(200,780,1080,0,24,2,{fs:30,big:(v,i)=>i%2===0});numline(200,980,1080,0,24,2,{fs:30,big:(v,i)=>i%2===0});T('甲',150,790,40,'#f27a8a',{al:'center'});T('乙',150,990,40,BLU,{al:'center'});const px=v=>200+v/24*1080;
 [4,8,12,16,20,24].forEach((v,i)=>{if(t<4+i*.3)return;X.beginPath();X.arc(px(v),780,18,0,7);X.fillStyle=(t>12.5&&v%6===0)?RED:'#f27a8a';X.fill()});[6,12,18,24].forEach((v,i)=>{if(t<8.5+i*.3)return;X.beginPath();X.arc(px(v),980,18,0,7);X.fillStyle=(t>12.5&&v%4===0)?RED:BLU;X.fill()});
 if(t>12.5){X.save();X.setLineDash([10,8]);X.strokeStyle=RED;X.lineWidth=4;[12,24].forEach(v=>{X.beginPath();X.moveTo(px(v),740);X.lineTo(px(v),1020);X.stroke()});X.restore()}if(t>16.5)tag(px(12),680,'最小公倍數 12',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'4-1':()=>{
V=mk({grade:'五上',code:'4-1',unit:'擴分約分通分',title:'用分數表示整數相除',pal:2,ck:'bear',dt:'3÷4＝3/4',stageTitle:'熊熊分大餅',stageSub:'被除數÷除數＝分數',
caps:[[0,'3 個大餅，','平分給 4 人。'],[4,'每個餅切成 4 份，','每人每個拿 1 份。'],[9,'每人拿 3 份 1/4，','＝3/4 個！'],[13,'3÷4＝3/4',''],[17,'被除數當分子，','除數當分母！'],[21,'2 個大餅分給 5 人：','2÷5＝2/5 個'],[25,'除不盡，','用分數表示！'],[29.5,'換你試試：','每人幾個？'],[37,'整數相除，','可以寫成分數！']],
side:[[9.5,'每人 3/4 個'],[13.5,'3÷4＝3/4',1],[17.5,'分子＝被除數'],[18,'分母＝除數'],[21.5,'2÷5＝2/5']],
tryQ:'5 公升果汁平分給 6 人，每人幾公升？',tryA:[[31.5,'5÷6'],[33.5,'5/6 公升',1]],
stage(t){const cols=['#f27a8a','#8fb3d9','#9ad08a','#f6a33c'];for(let i=0;i<3;i++){const x=320+i*330,y=780;if(t<4)pie(x,y,130,1,1,'#fde1c4');else{X.save();for(let k=0;k<4;k++){X.beginPath();X.moveTo(x,y);X.arc(x,y,130,-Math.PI/2+k*Math.PI/2,-Math.PI/2+(k+1)*Math.PI/2);X.closePath();X.fillStyle=t>9&&k===0?cols[0]:'#fde1c4';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke()}X.restore()}}
 if(t>9){X.save();X.translate(700,1030);frac(0,0,3,4,70,RED);X.restore();T('每人',560,1050,40,INK,{al:'center'});T('個',830,1050,40,INK,{al:'center'})}if(t>13)tag(1000,1030,'3÷4＝3/4',44,{sc:pop(t,13.2),bg:YEL,col:RED});if(t>21)tag(1000,1150,'2÷5＝2/5',40,{sc:pop(t,21.2)})}});

},
'4-2':()=>{
V=mk({grade:'五上',code:'4-2',unit:'擴分約分通分',title:'擴分',pal:3,ck:'owl',dt:'同乘',stageTitle:'貓頭鷹切蛋糕',stageSub:'切得更細，大小不變',
caps:[[0,'3/5 擴分成','分母 10？'],[4,'每一份再切成 2 份，','總份數 ×2'],[8.5,'塗色的也 ×2：','3×2＝6'],[12.5,'3/5＝6/10！','大小不變。'],[16.5,'分子分母同乘一個數，','叫做擴分。'],[21,'3/5＝9/15＝12/20，','可以一直擴分。'],[25,'乘的數要大於 1，','而且分子分母一樣！'],[29.5,'換你試試：','擴分看看'],[37,'分子分母同乘，','分數大小不變！']],
side:[[5,'每份切 2 份'],[13,'3/5＝6/10',1],[17,'分子分母同乘'],[21.5,'＝9/15＝12/20']],
tryQ:'2/7 擴分成分母 21 是多少？',tryA:[[31.5,'7×3＝21'],[33,'2×3＝6'],[34.5,'6/21',1]],
stage(t){fbar(260,720,880,110,5,3,'#f27a8a');const sp=t>4;fbar(260,900,880,110,sp?10:5,sp?6:3,'#8fb3d9');X.save();X.translate(1240,775);frac(0,0,3,5,56);X.restore();X.save();X.translate(1240,955);frac(0,0,t>8.5?6:3,t>4?10:5,56,t>12.5?RED:INK);X.restore();
 if(t>12.5)tag(700,1100,'3/5 ＝ 6/10',52,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(700,1210,'＝9/15＝12/20',40,{sc:pop(t,21.2)})}});

},
'4-3':()=>{
V=mk({grade:'五上',code:'4-3',unit:'擴分約分通分',title:'約分',pal:0,ck:'pig',dt:'同除',stageTitle:'小豬整理披薩',stageSub:'用公因數去除',
caps:[[0,'14/24，','可以變簡單嗎？'],[4,'14 和 24 的公因數：','1、2'],[8.5,'分子分母同除以 2：','14/24＝7/12'],[12.5,'分子分母同除一個公因數，','叫做約分。'],[17,'7/12 還能約嗎？','7 和 12 只有公因數 1'],[21,'不能再約分的，','叫最簡分數！'],[25,'用最大公因數去除，','一次就約到最簡！'],[29.5,'換你試試：','約成最簡分數'],[37,'約分用公因數除，','約到最簡！']],
side:[[9,'14/24＝7/12'],[13,'分子分母同除'],[21.5,'7/12 是最簡分數',1],[25.5,'除以最大公因數最快']],
tryQ:'18/30 約成最簡分數？',tryA:[[31.5,'最大公因數 6'],[33.5,'3/5',1]],
stage(t){fbar(260,720,880,110,24,14,'#f6a33c');fbar(260,900,880,110,12,7,'#9ad08a');X.save();X.translate(1240,775);frac(0,0,14,24,52);X.restore();if(t>8.5){X.save();X.translate(1240,955);frac(0,0,7,12,52,RED);X.restore()}
 if(t>8.5){T('÷2',700,860,40,RED,{al:'center'})}if(t>21)tag(700,1100,'7/12 最簡分數',48,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'4-4':()=>{
V=mk({grade:'五上',code:'4-4',unit:'擴分約分通分',title:'通分和分數的大小比較',pal:1,ck:'chick',dt:'化成同分母',stageTitle:'小雞比果汁',stageSub:'通分後比分子',
caps:[[0,'2/3 和 3/4，','哪個多？'],[4,'分母不同，','先通分！'],[8.5,'找 3 和 4 的公倍數：','12'],[12.5,'2/3＝8/12，','3/4＝9/12'],[16.5,'8＜9，','所以 2/3＜3/4！'],[21,'化成相同分母，','叫做通分。'],[25,'用最小公倍數當分母，','數字最小！'],[29.5,'換你試試：','比一比'],[37,'通分後比分子，','分子大的就大！']],
side:[[9,'公分母 12'],[13,'2/3＝8/12'],[13.5,'3/4＝9/12'],[17,'2/3＜3/4',1]],
tryQ:'5/6 和 7/9，哪個大？',tryA:[[31.5,'通分母 18'],[33,'15/18 和 14/18'],[34.5,'5/6 大',1]],
stage(t){const tt=t>12.5;fbar(260,740,880,100,tt?12:3,tt?8:2,'#f27a8a');fbar(260,900,880,100,tt?12:4,tt?9:3,'#8fb3d9');X.save();X.translate(1240,790);frac(0,0,tt?8:2,tt?12:3,52);X.restore();X.save();X.translate(1240,950);frac(0,0,tt?9:3,tt?12:4,52);X.restore();
 if(t>8.5&&t<12.5)tag(700,1100,'3 和 4 → 12',44,{sc:pop(t,8.7)});if(t>16.5)tag(700,1100,'2/3 ＜ 3/4',52,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'5-1':()=>{
V=mk({grade:'五上',code:'5-1',unit:'多邊形與扇形',title:'認識多邊形',pal:2,ck:'fox',dt:'邊＝角＝頂點',stageTitle:'狐狸的圖形卡',stageSub:'三條以上直線邊圍成',
caps:[[0,'三條以上直線邊，','圍成的圖形是多邊形。'],[4,'五邊形：','5 條邊、5 個角、5 個頂點'],[8.5,'邊數＝角數','＝頂點數！'],[12.5,'有彎曲的邊、','沒有圍起來，都不是。'],[17,'每條邊一樣長、','每個角一樣大……'],[21,'就是正多邊形！','正三角形、正方形…'],[25,'長方形邊不一樣長，','不是正多邊形。'],[29.5,'換你試試：','判斷看看'],[37,'邊數＝角數＝頂點數，','正多邊形邊角都相等！']],
side:[[5,'五邊形：5 邊 5 角'],[9,'邊數＝角數＝頂點數',1],[21.5,'正多邊形：邊等、角等'],[25.5,'長方形不是正多邊形']],
tryQ:'菱形四邊一樣長，是正多邊形嗎？',tryA:[[31.5,'四個角不一定一樣大'],[33.5,'不是',1]],
stage(t){if(t<12.5){const P=ngon(560,870,230,5);tri(P,'#bfe3f5');if(t>4)P.forEach(([x,y],i)=>{if(t<4.2+i*.3)return;X.beginPath();X.arc(x,y,18,0,7);X.fillStyle=RED;X.fill()});if(t>8.5)tag(1100,870,'5＝5＝5',48,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else if(t<17){sticker(()=>{X.beginPath();X.moveTo(300,1000);X.lineTo(600,1000);X.quadraticCurveTo(620,760,450,720);X.closePath()},'#f7b6c2',{border:12,lw:5});X.strokeStyle=INK;X.lineWidth=8;X.beginPath();X.moveTo(800,1000);X.lineTo(1000,720);X.lineTo(1200,1000);X.stroke();T('✗',450,1100,64,RED,{al:'center'});T('✗',1000,1100,64,RED,{al:'center'})}
 else{[3,4,5,6].forEach((n,i)=>{const k=pop(t,17.2+i*.3);if(k<=0)return;X.save();X.translate(300+i*290,850);X.scale(k,k);tri(ngon(0,0,120,n),['#f27a8a','#8fb3d9','#9ad08a','#f6a33c'][i]);X.restore()});if(t>25){tri([[560,1020],[860,1020],[860,1150],[560,1150]],'#ded6f5');T('✗',960,1110,56,RED,{al:'center'})}}}});

},
'5-2':()=>{
V=mk({grade:'五上',code:'5-2',unit:'多邊形與扇形',title:'三角形的邊長關係',pal:3,ck:'bear',dt:'兩邊和＞第三邊',stageTitle:'熊熊圍三角形',stageSub:'三根吸管圍得起來嗎？',
caps:[[0,'3、5、9 公分的吸管，','能圍成三角形嗎？'],[4,'把 3 和 5 立起來…','碰不到！'],[8.5,'3＋5＝8＜9，','圍不起來！'],[12.5,'換成 3、5、7：','3＋5＝8＞7，可以！'],[17,'任意兩邊的和，','要大於第三邊。'],[21,'兩邊 3 和 6，','第三邊在哪個範圍？'],[25,'大於 6－3＝3，','小於 6＋3＝9！'],[29.5,'換你試試：','能不能圍？'],[37,'兩邊和＞第三邊，','才圍得成三角形！']],
side:[[9,'3＋5＜9：不能'],[13,'3＋5＞7：可以'],[17.5,'兩邊和＞第三邊',1],[25.5,'差＜第三邊＜和']],
tryQ:'4、6、10 公分能圍成三角形嗎？',tryA:[[31.5,'4＋6＝10'],[33,'不大於 10'],[34.5,'不能',1]],
stage(t){const u=80,bx=300,by=1040;if(t<12.5){const L=9;X.strokeStyle='#8fb3d9';X.lineWidth=18;X.lineCap='round';X.beginPath();X.moveTo(bx,by);X.lineTo(bx+L*u,by);X.stroke();const b=t<4?0:sm((t-4)/1.5)*1.2;X.strokeStyle='#f27a8a';X.beginPath();X.moveTo(bx,by);X.lineTo(bx+Math.cos(b)*3*u,by-Math.sin(b)*3*u);X.stroke();X.beginPath();X.strokeStyle='#9ad08a';X.moveTo(bx+L*u,by);X.lineTo(bx+L*u-Math.cos(b)*5*u,by-Math.sin(b)*5*u);X.stroke();T('9',bx+L*u/2,by+60,40,INK,{al:'center'});if(t>8.5)tag(700,700,'3＋5＝8＜9',48,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const A=[bx,by],B=[bx+7*u,by],C=[bx+(9+49-25)/14*u,by-Math.sqrt(9-((9+49-25)/14)**2)*u];tri([A,B,C],'#c9e7b5');T('7',bx+3.5*u,by+60,40,INK,{al:'center'});T('3',(A[0]+C[0])/2-40,(A[1]+C[1])/2,40,INK,{al:'center'});T('5',(B[0]+C[0])/2+40,(B[1]+C[1])/2,40,INK,{al:'center'});if(t>21)tag(1100,760,'3＜第三邊＜9',40,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'5-3':()=>{
V=mk({grade:'五上',code:'5-3',unit:'多邊形與扇形',title:'三角形和四邊形的內角和',pal:0,ck:'owl',dt:'180°、360°',stageTitle:'貓頭鷹撕三角',stageSub:'三個角拼起來',
caps:[[0,'三角形三個角，','加起來是幾度？'],[4,'撕下三個角，','拼在一起！'],[8.5,'剛好拼成一直線：','180°！'],[12.5,'兩角 60° 和 70°，','第三角＝180－60－70＝50°'],[17,'四邊形呢？','畫一條對角線！'],[21,'分成 2 個三角形：','180×2＝360°'],[25,'任一四邊形，','內角和都是 360°！'],[29.5,'換你試試：','求第四個角'],[37,'三角形 180°，','四邊形 360°！']],
side:[[9,'三角形內角和 180°',1],[13,'180－60－70＝50°'],[21.5,'四邊形＝2 個三角形'],[25.5,'四邊形內角和 360°',1]],
tryQ:'四邊形三個角是 90°、80°、100°，第四個角？',tryA:[[31.5,'360－90－80－100'],[33.5,'90°',1]],
stage(t){if(t<17){const A=[300,1040],B=[1000,1040],C=[520,700];tri([A,B,C],'#fde1c4');const cols=['#f27a8a','#8fb3d9','#9ad08a'];const p=sm((t-4.2)/2.5);[[A,Math.atan2(C[1]-A[1],C[0]-A[0]),0],[B,-Math.PI,Math.atan2(C[1]-B[1],C[0]-B[0])],[C,Math.atan2(A[1]-C[1],A[0]-C[0]),Math.atan2(B[1]-C[1],B[0]-C[0])]].forEach(([P,a0,a1],i)=>{let s=a0<a1?[a0,a1]:[a1,a0];if(i===0)s=[a0,0];X.save();X.fillStyle=cols[i];X.beginPath();X.moveTo(P[0],P[1]);X.arc(P[0],P[1],70,s[0],s[1]);X.closePath();X.fill();X.restore()});
  if(t>4){const cx=1130,cy=880;let a=Math.PI;const ang=[Math.atan2(-(C[1]-A[1]),C[0]-A[0]),Math.PI-Math.atan2(-(C[1]-B[1]),-(C[0]-B[0])+0)];const aA=Math.atan2(A[1]-C[1],C[0]-A[0]);const angA=Math.atan2(340,220),angB=Math.atan2(340,480),angC=Math.PI-angA-angB;[angA,angC,angB].forEach((g,i)=>{X.save();X.globalAlpha=p;X.fillStyle=[cols[0],cols[2],cols[1]][i];X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,110,-a,-a+g);X.closePath();X.fill();X.restore();a-=g});X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(cx-140,cy);X.lineTo(cx+140,cy);X.stroke();if(t>8.5)tag(cx,980,'180°',48,{sc:pop(t,8.7),bg:YEL,col:RED})}}
 else{const P=[[320,1040],[1000,1060],[1100,720],[480,700]];tri(P,'#bfe3f5');if(t>17.5){X.save();X.setLineDash([14,10]);X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(320,1040);X.lineTo(1100,720);X.stroke();X.restore()}if(t>21)tag(700,1160,'180°×2＝360°',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'5-4':()=>{
V=mk({grade:'五上',code:'5-4',unit:'多邊形與扇形',title:'扇形與圓心角',pal:1,ck:'pig',dt:'圓心角',stageTitle:'小豬切披薩',stageSub:'兩條半徑和一段圓弧',
caps:[[0,'切下一塊披薩，','這個形狀叫扇形。'],[4,'兩條半徑和一段圓弧','圍成扇形。'],[8.5,'兩條半徑夾的角，','叫圓心角。'],[12.5,'1/6 圓的扇形：','360÷6＝60°'],[17,'圓心角 90°：','90÷360＝1/4 圓'],[21,'圓心角÷360','＝幾分之幾圓'],[25,'360×幾分之幾','＝圓心角'],[29.5,'換你試試：','圓心角幾度？'],[37,'一整圓 360°，','扇形看圓心角！']],
side:[[4.5,'扇形：2 半徑＋1 圓弧'],[9,'圓心角'],[13,'1/6 圓＝60°'],[17.5,'90°＝1/4 圓'],[21.5,'圓心角÷360',1]],
tryQ:'1/3 圓的扇形，圓心角是幾度？',tryA:[[31.5,'360÷3'],[33.5,'120°',1]],
stage(t){const cx=560,cy=880,r=250;const n=t<17?6:4;X.save();X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle='#fde1c4';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();for(let i=0;i<n;i++){X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+r*Math.cos(-Math.PI/2+i*2*Math.PI/n),cy+r*Math.sin(-Math.PI/2+i*2*Math.PI/n));X.stroke()}X.restore();
 const out=t>1?sm((t-1)/1)*60:0;const a0=-Math.PI/2,a1=a0+2*Math.PI/n,am=(a0+a1)/2;sector(cx+Math.cos(am)*out,cy+Math.sin(am)*out,r,a0,a1,'#f27a8a');if(t>8.5){X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.arc(cx+Math.cos(am)*out,cy+Math.sin(am)*out,60,a0,a1);X.stroke()}
 if(t>12.5&&t<17)tag(1100,800,'360÷6＝60°',44,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>17)tag(1100,800,'90÷360＝1/4',44,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'6-1':()=>{
V=mk({grade:'五上',code:'6-1',unit:'異分母分數加減',title:'異分母分數的加法',pal:2,ck:'cat',dt:'先通分',stageTitle:'小貓喝果汁',stageSub:'通分後分子相加',
caps:[[0,'1/2＋1/3，','是多少？'],[4,'分母不同，','先通分！'],[8.5,'公分母 6：','1/2＝3/6，1/3＝2/6'],[12.5,'3/6＋2/6','＝5/6！'],[17,'帶分數：1 1/2＋2 2/3','整數加整數：3'],[21,'分數：3/6＋4/6＝7/6','＝1 1/6'],[25,'3＋1 1/6','＝4 1/6！'],[29.5,'換你試試：','算算看'],[37,'先通分，再相加，','記得約分、進位！']],
side:[[9,'公分母 6'],[13,'1/2＋1/3＝5/6',1],[21.5,'7/6＝1 1/6'],[25.5,'＝4 1/6']],
tryQ:'1/4＋2/3＝？',tryA:[[31.5,'3/12＋8/12'],[33.5,'11/12',1]],
stage(t){if(t<17){const s=t>8.5;fbar(260,720,880,100,s?6:2,s?3:1,'#f27a8a');fbar(260,860,880,100,s?6:3,s?2:1,'#8fb3d9');if(t>12.5)fbar(260,1020,880,100,6,5,'#9ad08a',{cols:i=>i<3?'#f27a8a':'#8fb3d9'});X.save();X.translate(1240,770);frac(0,0,s?3:1,s?6:2,48);X.restore();X.save();X.translate(1240,910);frac(0,0,s?2:1,s?6:3,48);X.restore();if(t>12.5){X.save();X.translate(1240,1070);frac(0,0,5,6,52,RED);X.restore()}}
 else{eq(700,780,['1 1/2','＋','2 2/3'],56,17.2,t,.3,{al:'center'});if(t>21)eq(700,920,['3/6','＋','4/6','＝','7/6'],48,21.2,t,.2,{al:'center',col:i=>i===4?RED:INK});if(t>25)tag(700,1080,'3＋1 1/6＝4 1/6',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'6-2':()=>{
V=mk({grade:'五上',code:'6-2',unit:'異分母分數加減',title:'異分母分數的減法',pal:3,ck:'frog',dt:'不夠減借 1',stageTitle:'青蛙吃蛋糕',stageSub:'通分後分子相減',
caps:[[0,'3/4－1/2，','是多少？'],[4,'通分：','1/2＝2/4'],[8.5,'3/4－2/4','＝1/4！'],[13,'3 1/4－1 1/2？','先通分：3 1/4－1 2/4'],[17.5,'1/4 不夠減 2/4，','從 3 借 1！'],[21.5,'3 1/4＝2 5/4，','2 5/4－1 2/4'],[25.5,'＝1 3/4！',''],[29.5,'換你試試：','算算看'],[37,'先通分，','不夠減就借 1！']],
side:[[9,'3/4－1/2＝1/4',1],[13.5,'先通分'],[18,'不夠減：借 1',1],[26,'＝1 3/4']],
tryQ:'2 1/3－1 1/2＝？',tryA:[[31.5,'2 2/6－1 3/6'],[33,'1 8/6－1 3/6'],[34.5,'5/6',1]],
stage(t){if(t<13){fbar(260,760,880,110,4,3,'#f6a33c');fbar(260,920,880,110,4,t>4?2:0,'#8fb3d9');if(t<4)fbar(260,920,880,110,2,1,'#8fb3d9');T('－',200,975,56,INK,{al:'center'});if(t>8.5)tag(700,1100,'＝1/4',56,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{for(let i=0;i<3;i++){const brk=t>17.5&&i===2;if(brk)fbar(260+i*230,760,200,180,4,4,'#f27a8a');else{X.save();rr(260+i*230,760,200,180,20);X.fillStyle='#f27a8a';X.fill();X.restore()}}fbar(950,760,200,180,4,1,'#f27a8a');if(t>17.5)T('借 1 → 4/4',720,720,36,RED,{al:'center'});if(t>21.5)tag(700,1040,'2 5/4－1 2/4',48,{sc:pop(t,21.7)});if(t>25.5)tag(700,1160,'＝1 3/4',52,{sc:pop(t,25.7),bg:YEL,col:RED})}}});

},
'6-3':()=>{
V=mk({grade:'五上',code:'6-3',unit:'異分母分數加減',title:'分數的應用',pal:0,ck:'panda',dt:'剩多少',stageTitle:'熊貓的油漆桶',stageSub:'看清楚加還是減',
caps:[[0,'有 3 1/2 桶油漆，','用掉 1 1/3 桶。'],[4,'剩幾桶？','拿走 → 用減法'],[8.5,'通分：','3 3/6－1 2/6'],[12.5,'＝2 1/6 桶！',''],[16.5,'合起來用加，','拿走、比較用減。'],[21,'3 個披薩分給 4 人，','每人 3/4 個'],[25,'再多吃 1/6 個？','3/4＋1/6＝11/12 個'],[29.5,'換你試試：','共幾公斤？'],[37,'先判斷加或減，','再通分計算！']],
side:[[4.5,'拿走：減法'],[13,'剩 2 1/6 桶',1],[17,'合起來加，拿走減'],[25.5,'3/4＋1/6＝11/12']],
tryQ:'米 2 1/4 公斤，再買 1 2/3 公斤，共幾公斤？',tryA:[[31.5,'2 3/12＋1 8/12'],[33.5,'3 11/12 公斤',1]],
stage(t){if(t<16.5){for(let i=0;i<4;i++){const x=280+i*240,full=i<3?1:.5,used=i===0?1:(i===1?1/3:0);const gone=t>4?used:0;sticker(()=>rr(x,700,180,260,24),'#fff',{border:10,lw:5});X.save();const h=250*full;rr(x+5,955-h,170,h,18);X.fillStyle=t>4&&gone>0?'rgba(143,179,217,.3)':'#8fb3d9';X.fill();if(gone>0&&gone<1&&t>4){rr(x+5,955-h,170,h*(1-gone),18);X.fillStyle='#8fb3d9';X.fill()}X.restore()}
  if(t>8.5)tag(700,1060,'3 3/6－1 2/6',44,{sc:pop(t,8.7)});if(t>12.5)tag(700,1170,'＝2 1/6 桶',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{for(let i=0;i<3;i++)pie(320+i*300,800,120,4,t>21?3:4,'#f6a33c',{crust:'#fde1c4'});if(t>21)tag(700,1000,'每人 3/4 個',44,{sc:pop(t,21.2)});if(t>25)tag(700,1120,'3/4＋1/6＝11/12',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'7-1':()=>{
V=mk({grade:'五上',code:'7-1',unit:'線對稱圖形',title:'認識線對稱圖形',pal:1,ck:'bunny',dt:'對摺疊合',stageTitle:'兔兔摺愛心',stageSub:'對摺後完全疊合',
caps:[[0,'沿一條直線對摺，','兩邊能完全疊合嗎？'],[4,'愛心對摺：','完全疊合！'],[8.5,'這種圖形叫','線對稱圖形！'],[12.5,'摺線叫做','對稱軸。'],[17,'有幾條對稱軸？','長方形：2 條'],[21,'正方形：4 條，','正三角形：3 條'],[25,'正 n 邊形，','有 n 條對稱軸！'],[29.5,'換你試試：','幾條對稱軸？'],[37,'對摺能疊合，','就是線對稱圖形！']],
side:[[9,'線對稱圖形',1],[13,'摺線＝對稱軸'],[17.5,'長方形 2 條'],[21.5,'正方形 4 條'],[25.5,'正 n 邊形 n 條']],
tryQ:'正六邊形有幾條對稱軸？',tryA:[[31.5,'正 n 邊形 n 條'],[33.5,'6 條',1]],
stage(t){const heart=(sx)=>{X.beginPath();X.moveTo(0,120);X.bezierCurveTo(-200*sx,-20,-120*sx,-180,0,-70);X.lineTo(0,120)};if(t<17){const f=t>4&&t<8.5?Math.cos(sm((t-4)/1.5)*Math.PI):1;X.save();X.translate(560,880);X.scale(1.4,1.4);sticker(()=>heart(1),'#f27a8a',{border:10,lw:4});X.save();X.scale(f,1);sticker(()=>heart(-1),'#f7b6c2',{border:10,lw:4});X.restore();X.restore();if(t>12.5){X.save();X.setLineDash([14,10]);X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(560,640);X.lineTo(560,1100);X.stroke();X.restore();tag(800,700,'對稱軸',40,{sc:pop(t,12.7),col:BLU})}}
 else{const sh=[[()=>{rr(-150,-90,300,180,4)},'#8fb3d9',[[0,-130,0,130],[-190,0,190,0]]],[()=>{rr(-110,-110,220,220,4)},'#9ad08a',[[0,-150,0,150],[-150,0,150,0],[-130,-130,130,130],[-130,130,130,-130]]],[()=>{const P=ngon(0,20,130,3);X.beginPath();P.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.closePath()},'#f6a33c',ngon(0,20,170,3).map(([x,y])=>[x,y,-x*.5,20-(y-20)*.5])]];sh.forEach(([f,c,L],i)=>{if(t<17+i*2)return;X.save();X.translate(300+i*380,880);sticker(f,c,{border:10,lw:4});X.setLineDash([10,8]);X.strokeStyle=RED;X.lineWidth=4;L.forEach(([a,b,c2,d],j)=>{if(t<17.5+i*2+j*.4)return;X.beginPath();X.moveTo(a,b);X.lineTo(c2,d);X.stroke()});X.restore();T(['2 條','4 條','3 條'][i],300+i*380,1120,40,RED,{al:'center'})})}}});

},
'7-2':()=>{
V=mk({grade:'五上',code:'7-2',unit:'線對稱圖形',title:'對稱點、對稱邊和對稱角',pal:2,ck:'mouse',dt:'對稱點',stageTitle:'小鼠找對應',stageSub:'對摺後疊在一起的部分',
caps:[[0,'對摺後疊在一起的點，','叫對稱點。'],[4,'B 和 D 疊在一起：','B、D 是對稱點！'],[8.5,'疊在一起的邊：','對稱邊，長度一樣。'],[12.5,'疊在一起的角：','對稱角，大小一樣。'],[17,'把 B、D 連起來，','和對稱軸互相垂直！'],[21.5,'B、D 到對稱軸','距離一樣！'],[25.5,'對稱軸平分','對稱點的連線。'],[29.5,'換你試試：','找對稱點'],[37,'對稱點連線，','被對稱軸垂直平分！']],
side:[[5,'B 和 D 是對稱點'],[9,'對稱邊等長'],[13,'對稱角相等'],[17.5,'連線⊥對稱軸',1],[22,'距離相等']],
tryQ:'等腰三角形的對稱軸，把底邊分成怎樣的兩段？',tryA:[[31.5,'對稱軸垂直平分底邊'],[33.5,'一樣長的兩段',1]],
stage(t){const A=[700,640],B=[480,880],C=[700,1120],D=[920,880];tri([A,B,C,D],'#ded6f5');X.save();X.setLineDash([14,10]);X.strokeStyle=BLU;X.lineWidth=5;X.beginPath();X.moveTo(700,590);X.lineTo(700,1170);X.stroke();X.restore();[['A',A,0,-40],['B',B,-50,10],['C',C,0,60],['D',D,50,10]].forEach(([s,p,dx,dy])=>T(s,p[0]+dx,p[1]+dy,44,INK,{al:'center'}));
 if(t>4){[B,D].forEach(p=>{X.beginPath();X.arc(p[0],p[1],16,0,7);X.fillStyle=RED;X.fill()})}if(t>8.5&&t<17){X.strokeStyle='#f27a8a';X.lineWidth=10;X.beginPath();X.moveTo(...A);X.lineTo(...B);X.moveTo(...A);X.lineTo(...D);X.stroke()}if(t>12.5&&t<17){angleAt(B[0],B[1],-Math.atan2(A[1]-B[1],A[0]-B[0]),-Math.atan2(C[1]-B[1],C[0]-B[0]),60,{col:'#9ad08a'})}
 if(t>17){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(...B);X.lineTo(...D);X.stroke();X.strokeStyle=INK;X.lineWidth=3;X.strokeRect(700,850,30,30);if(t>21.5){T('一樣長',590,835,34,RED,{al:'center'});T('一樣長',810,835,34,RED,{al:'center'})}}}});

},
'7-3':()=>{
V=mk({grade:'五上',code:'7-3',unit:'線對稱圖形',title:'繪製線對稱圖形',pal:3,ck:'chick',dt:'距離一樣',stageTitle:'小雞補另一半',stageSub:'在方格紙上畫',
caps:[[0,'只有一半，','怎麼畫出另一半？'],[4,'看每個點','離對稱軸幾格。'],[8.5,'這個點離軸 2 格，','另一邊也離 2 格！'],[13,'一個點一個點找，','再連起來。'],[17.5,'完成！','兩邊完全對稱。'],[21.5,'對稱點的連線','和對稱軸垂直。'],[25.5,'數格子，','距離要一樣！'],[29.5,'換你試試：','對稱點在哪？'],[37,'先找對稱點，','再連起來！']],
side:[[5,'數離對稱軸幾格'],[9,'另一邊相同距離',1],[13.5,'找點再連線']],
tryQ:'一點在對稱軸左邊 3 格，對稱點在哪？',tryA:[[31.5,'右邊同一列'],[33.5,'右邊 3 格',1]],
stage(t){const u=60,x0=340,y0=640,ax=x0+6*u;X.strokeStyle='rgba(59,53,82,.15)';X.lineWidth=2;for(let i=0;i<=12;i++){X.beginPath();X.moveTo(x0+i*u,y0);X.lineTo(x0+i*u,y0+8*u);X.stroke()}for(let j=0;j<=8;j++){X.beginPath();X.moveTo(x0,y0+j*u);X.lineTo(x0+12*u,y0+j*u);X.stroke()}X.save();X.setLineDash([12,8]);X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(ax,y0-20);X.lineTo(ax,y0+8*u+20);X.stroke();X.restore();
 const L=[[0,1],[-2,3],[-4,3],[-2,5],[-3,7],[0,6]];const P=L.map(([a,b])=>[ax+a*u,y0+b*u]),Q=L.map(([a,b])=>[ax-a*u,y0+b*u]);X.strokeStyle='#f27a8a';X.lineWidth=8;X.lineJoin='round';X.beginPath();P.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke();
 const n=t<13?(t>8.5?2:0):Math.min(6,2+Math.floor((t-13)/.6));for(let i=0;i<n;i++){X.beginPath();X.arc(...Q[i],12,0,7);X.fillStyle=RED;X.fill()}if(t>8.5&&t<13){X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(...P[1]);X.lineTo(...Q[1]);X.stroke();T('2 格',ax-60,y0+3*u-14,30,RED,{al:'center'});T('2 格',ax+60,y0+3*u-14,30,RED,{al:'center'})}
 if(t>17.5){X.strokeStyle='#8fb3d9';X.lineWidth=8;X.beginPath();Q.forEach((p,i)=>i?X.lineTo(...p):X.moveTo(...p));X.stroke()}}});

},
'7-4':()=>{
V=mk({grade:'五上',code:'7-4',unit:'線對稱圖形',title:'線對稱圖形的應用',pal:0,ck:'cat',dt:'剪紙',stageTitle:'小貓剪窗花',stageSub:'對摺、剪一半、打開',
caps:[[0,'紙對摺，','畫半個愛心。'],[4,'沿線剪下來…',''],[8.5,'打開！','一個完整的愛心！'],[12.5,'摺線，','就是對稱軸！'],[17,'也可以拼：','把圖形放在對稱位置'],[21.5,'左邊一塊，','右邊對應也放一塊。'],[25.5,'拼好後，','沿對稱軸對摺要疊合！'],[29.5,'換你試試：','打開是什麼？'],[37,'剪紙對摺，','摺線就是對稱軸！']],
side:[[9,'打開是完整圖形'],[13,'摺線＝對稱軸',1],[17.5,'放在對稱位置拼']],
tryQ:'對摺後剪出半個圓，打開是什麼？',tryA:[[33.5,'一個完整的圓',1]],
stage(t){const open=t>8.5?sm((t-8.5)/1):0;X.save();X.translate(560,880);sticker(()=>rr(0,-220,260,440,10),'#fdf0c4',{border:8,lw:4});X.save();X.scale(-open||-.001,1);sticker(()=>rr(0,-220,260,440,10),'#fdf0c4',{border:8,lw:4});X.restore();
 const half=(s)=>{X.beginPath();X.moveTo(0,130);X.bezierCurveTo(200*s,10,140*s,-170,0,-70);X.closePath()};if(t>2&&t<8.5){X.strokeStyle=RED;X.lineWidth=5;X.setLineDash([12,8]);half(1);X.stroke();X.setLineDash([])}if(t>8.5){X.fillStyle='#f27a8a';half(1);X.fill();X.save();X.scale(open,1);half(-1);X.fill();X.restore()}if(t>12.5){X.setLineDash([14,10]);X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(0,-240);X.lineTo(0,240);X.stroke();X.setLineDash([])}X.restore();
 if(t>17){X.save();X.setLineDash([12,8]);X.strokeStyle=BLU;X.lineWidth=5;X.beginPath();X.moveTo(1150,660);X.lineTo(1150,1100);X.stroke();X.restore();sticker(()=>rr(980,720,120,120,10),'#9ad08a',{border:8,lw:4});if(t>21.5)sticker(()=>rr(1200,720,120,120,10),'#9ad08a',{border:8,lw:4});tri([[1020,920],[1100,1060],[1020,1060]],'#8fb3d9');if(t>21.5)tri([[1280,920],[1200,1060],[1280,1060]],'#8fb3d9')}}});

},
'8-1':()=>{
V=mk({grade:'五上',code:'8-1',unit:'整數四則運算',title:'連除與除以兩數之積',pal:1,ck:'bear',dt:'a÷b÷c',stageTitle:'熊熊分餅乾',stageSub:'分兩次，還是一次分',
caps:[[0,'24 片餅乾，','先平分 2 盒，每盒再分 3 人。'],[4,'24÷2÷3','＝12÷3＝4'],[8.5,'一共分給幾人？','2×3＝6 人'],[12.5,'24÷(2×3)','＝24÷6＝4'],[16.5,'結果一樣！','a÷b÷c＝a÷(b×c)'],[21,'800÷25÷4？','先算 25×4＝100'],[25,'800÷100','＝8，好快！'],[29.5,'換你試試：','算算看'],[37,'連除兩數，','等於除以兩數的積！']],
side:[[5,'24÷2÷3＝4'],[13,'24÷(2×3)＝4'],[17,'a÷b÷c＝a÷(b×c)',1],[25.5,'800÷(25×4)＝8']],
tryQ:'630÷7÷9＝？',tryA:[[31.5,'630÷(7×9)'],[33,'630÷63'],[34.5,'10',1]],
stage(t){for(let b=0;b<2;b++){sticker(()=>rr(260+b*520,700,460,300,30),'#fde1c4',{border:10,lw:5});for(let p=0;p<3;p++){X.save();rr(290+b*520+p*145,740,130,220,20);X.fillStyle=t>4?['#f7b6c2','#bfe3f5','#c9e7b5'][p]:'rgba(255,255,255,.4)';X.fill();X.restore();for(let i=0;i<4;i++){X.beginPath();X.arc(325+b*520+p*145+(i%2)*60,800+Math.floor(i/2)*90,24,0,7);X.fillStyle='#c98b52';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}}}
 if(t>4&&t<12.5)tag(700,1100,'24÷2÷3＝4',48,{sc:pop(t,4.2)});if(t>12.5&&t<21)tag(700,1100,'24÷(2×3)＝4',48,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(700,1100,t<25?'800÷(25×4)':'800÷100＝8',48,{sc:pop(t,t<25?21.2:25.2),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'五上',code:'8-2',unit:'整數四則運算',title:'多步驟問題',pal:2,ck:'pig',dt:'a－b－c',stageTitle:'小豬的零用錢',stageSub:'連減＝減去兩數的和',
caps:[[0,'有 500 元，','買 173 元和 127 元的東西。'],[4,'500－173－127','可以怎麼算？'],[8.5,'173＋127＝300，','先合起來！'],[12.5,'500－(173＋127)','＝500－300＝200'],[16.5,'a－b－c','＝a－(b＋c)'],[21,'多步驟問題：','先想每一步算什麼'],[25,'用括號寫成','一個算式！'],[29.5,'換你試試：','算算看'],[37,'連減兩數，','等於減去兩數的和！']],
side:[[9,'173＋127＝300'],[13,'500－300＝200'],[17,'a－b－c＝a－(b＋c)',1],[25.5,'用括號寫一個算式']],
tryQ:'1000－268－332＝？',tryA:[[31.5,'1000－(268＋332)'],[33,'1000－600'],[34.5,'400',1]],
stage(t){pwBar(260,760,900,[{v:173,c:'#f27a8a',l:'173'},{v:127,c:'#8fb3d9',l:'127'},{v:200,c:'#c9e7b5',l:t>12.5?'200':'？'}],'',{h:130});T('500 元',710,730,40,INK,{al:'center'});if(t>8.5){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(260,910);X.quadraticCurveTo(530,990,800,910);X.stroke();T('300',530,1010,44,RED,{al:'center'})}if(t>12.5)tag(1000,1080,'500－300＝200',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'8-3':()=>{
V=mk({grade:'五上',code:'8-3',unit:'整數四則運算',title:'分配律',pal:3,ck:'owl',dt:'(a＋b)×c',stageTitle:'貓頭鷹排座位',stageSub:'兩塊合成一塊算',
caps:[[0,'85×19＋85×31，','怎麼算比較快？'],[4,'兩塊長方形：','寬都是 85'],[8.5,'拼起來！','長 19＋31＝50'],[12.5,'85×(19＋31)','＝85×50＝4250'],[17,'分配律：','a×c＋b×c＝(a＋b)×c'],[21,'413×999？','999＝1000－1'],[25,'413×1000－413','＝412587'],[29.5,'換你試試：','用分配律'],[37,'拆成整千整百，','分配律算得快！']],
side:[[9,'19＋31＝50'],[13,'85×50＝4250'],[17.5,'a×c＋b×c＝(a＋b)×c',1],[25.5,'413×999＝412587']],
tryQ:'25×36＋25×64＝？',tryA:[[31.5,'25×(36＋64)'],[33,'25×100'],[34.5,'2500',1]],
stage(t){const gap=t>8.5?0:(t>4?60*(1-sm((t-4.2)/4)):60);if(t<21){sticker(()=>rr(260,720,19*14,200,8),'#f27a8a',{border:10,lw:5});sticker(()=>rr(260+19*14+gap,720,31*14,200,8),'#8fb3d9',{border:10,lw:5});T('19',260+19*7,700,40,INK,{al:'center'});T('31',260+19*14+gap+31*7,700,40,INK,{al:'center'});T('85',220,830,40,INK,{al:'center'});if(t>8.5)T('50',260+25*14,980,44,RED,{al:'center'});if(t>12.5)tag(700,1100,'85×50＝4250',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{eq(700,820,['413','×','999'],64,21,t,.2,{al:'center'});eq(700,960,['413×1000','－','413'],52,21.6,t,.3,{al:'center',col:i=>i===2?BLU:INK});if(t>25)tag(700,1100,'＝412587',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'8-4':()=>{
V=mk({grade:'五上',code:'8-4',unit:'整數四則運算',title:'平均問題',pal:0,ck:'chick',dt:'移多補少',stageTitle:'小雞分積木',stageSub:'移多補少，一樣多',
caps:[[0,'4、6、8 個積木，','怎麼變一樣多？'],[4,'從 8 拿 2 個','給 4！'],[8.5,'都是 6 個！','平均數是 6。'],[12.5,'平均＝總和÷份數：','(4＋6＋8)÷3＝6'],[17,'反過來：','總和＝平均×份數'],[21,'3 人平均 20 元，','共 60 元。'],[25,'知道平均，','可以反推缺的數！'],[29.5,'換你試試：','求平均'],[37,'移多補少，','平均＝總和÷份數！']],
side:[[9,'平均數 6'],[13,'平均＝總和÷份數',1],[17.5,'總和＝平均×份數'],[21.5,'20×3＝60']],
tryQ:'5、9、10 的平均是多少？',tryA:[[31.5,'(5＋9＋10)÷3'],[33,'24÷3'],[34.5,'8',1]],
stage(t){const mv=t>4?sm((t-4.2)/2):0;const H=[4,6,8];const u=70;for(let c=0;c<3;c++){const n=H[c];for(let i=0;i<8;i++){let show=i<n;let x=360+c*300,y=1060-i*u;if(c===2&&i>=6){x=lerp(x,360,mv);y=lerp(y,1060-(i-2)*u,mv);}if(!show)continue;cube3(x-u/2,y-u,u,['#f27a8a','#8fb3d9','#9ad08a'][c===2&&i>=6&&mv>.5?2:c])}T(['4','6','8'][c],360+c*300+10,1120,40,INK,{al:'center'})}
 if(t>8.5){X.save();X.setLineDash([12,8]);X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(280,1060-6*u-u*.45);X.lineTo(1050,1060-6*u-u*.45);X.stroke();X.restore();T('6',1080,1060-6*u-u*.3,44,RED)}if(t>12.5)tag(1150,760,'(4＋6＋8)÷3＝6',36,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'9-1':()=>{
V=mk({grade:'五上',code:'9-1',unit:'面積',title:'平行四邊形的面積',pal:1,ck:'fox',dt:'底×高',stageTitle:'狐狸剪拼',stageSub:'剪下三角形，移到另一邊',
caps:[[0,'平行四邊形的面積，','怎麼算？'],[4,'沿著高剪下三角形…',''],[8.5,'移到另一邊：','變成長方形！'],[12.5,'長方形的長＝底，','寬＝高'],[16.5,'面積＝底×高！','10×7＝70 cm²'],[21,'每條邊都能當底，','但高要對應這條底！'],[25,'底和高互相垂直，','才是一對。'],[29.5,'換你試試：','面積多少？'],[37,'平行四邊形，','底×高！']],
side:[[9,'剪拼成長方形'],[13,'長＝底、寬＝高'],[17,'面積＝底×高',1],[21.5,'底和高要對應']],
tryQ:'底 12 公分、高 5 公分的平行四邊形面積？',tryA:[[31.5,'12×5'],[33.5,'60 cm²',1]],
stage(t){const u=60,x0=300,y0=1040,s=3*u,b=10*u,h=7*u;const mv=t>4.5?sm((t-4.5)/3):0;sticker(()=>{X.beginPath();X.moveTo(x0+s,y0-h);X.lineTo(x0+s+b,y0-h);X.lineTo(x0+b,y0);X.lineTo(x0+s,y0);X.closePath()},'#bfe3f5',{border:12,lw:5});sticker(()=>{X.beginPath();X.moveTo(x0+mv*b,y0);X.lineTo(x0+s+mv*b,y0-h);X.lineTo(x0+s+mv*b,y0);X.closePath()},t>4?'#f6a33c':'#bfe3f5',{border:12,lw:5});
 if(t>4){X.save();X.setLineDash([12,8]);X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(x0+s,y0-h);X.lineTo(x0+s,y0);X.stroke();X.restore()}T('底 10',x0+s+b/2-mv*s/2,y0+56,40,INK,{al:'center'});T('高 7',x0+s-70,y0-h/2,40,RED,{al:'center'});if(t>16.5)tag(1100,700,'10×7＝70 cm²',44,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'9-2':()=>{
V=mk({grade:'五上',code:'9-2',unit:'面積',title:'三角形的面積',pal:2,ck:'bunny',dt:'底×高÷2',stageTitle:'兔兔拼三角形',stageSub:'兩個一樣的三角形',
caps:[[0,'三角形的面積，','怎麼算？'],[4,'複製一個一樣的，','轉一轉拼起來…'],[8.5,'變成平行四邊形！','面積＝底×高'],[12.5,'三角形是它的一半：','底×高÷2'],[16.5,'底 8、高 5：','8×5÷2＝20'],[21,'同底等高的三角形，','面積相等！'],[25,'高不變，底 3 倍，','面積也 3 倍！'],[29.5,'換你試試：','面積多少？'],[37,'三角形，','底×高÷2！']],
side:[[9,'2 個拼成平行四邊形'],[13,'底×高÷2',1],[17,'8×5÷2＝20'],[21.5,'同底等高面積相等']],
tryQ:'底 12、高 9 的三角形面積？',tryA:[[31.5,'12×9÷2'],[33.5,'54',1]],
stage(t){const u=70,x0=320,y0=1040;const A=[x0,y0],B=[x0+8*u,y0],C=[x0+2*u,y0-5*u];if(t<21){tri([A,B,C],'#f27a8a');const rot=t>4?sm((t-4.2)/3):0;const cx=x0+5*u,cy=y0-2.5*u;X.save();X.translate(lerp(cx+520,cx,rot),cy);X.rotate(Math.PI*rot);X.globalAlpha=t>4?1:0;tri([[A[0]-cx,A[1]-cy],[B[0]-cx,B[1]-cy],[C[0]-cx,C[1]-cy]],'rgba(143,179,217,.85)');X.restore();X.save();X.setLineDash([12,8]);X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(C[0],C[1]);X.lineTo(C[0],y0);X.stroke();X.restore();T('8',x0+4*u,y0+56,40,INK,{al:'center'});T('5',C[0]-30,y0-2.5*u,40,RED,{al:'center'});if(t>16.5)tag(1150,700,'8×5÷2＝20',44,{sc:pop(t,16.7),bg:YEL,col:RED})}
 else{[[x0+1*u],[x0+4*u],[x0+7*u]].forEach(([cx],i)=>{if(t<21.2+i*.4)return;tri([[x0,y0],[x0+3*u,y0],[cx,y0-5*u]].map(([x,y])=>[x+i*0,y]),['#f27a8a','#8fb3d9','#9ad08a'][i])});X.strokeStyle=RED;X.setLineDash([12,8]);X.lineWidth=4;X.beginPath();X.moveTo(x0-40,y0-5*u);X.lineTo(x0+9*u,y0-5*u);X.stroke();X.setLineDash([]);tag(1150,760,'同底等高',44,{sc:pop(t,21.5),bg:YEL,col:RED})}}});

},
'9-3':()=>{
V=mk({grade:'五上',code:'9-3',unit:'面積',title:'梯形的面積',pal:3,ck:'cat',dt:'(上底＋下底)×高÷2',stageTitle:'小貓拼梯形',stageSub:'兩個一樣的梯形',
caps:[[0,'梯形的面積，','怎麼算？'],[4,'複製一個，','倒過來拼！'],[8.5,'變成平行四邊形：','底＝上底＋下底'],[12.5,'梯形是一半：','(上底＋下底)×高÷2'],[17,'上底 4、下底 6、高 5：','(4＋6)×5÷2＝25'],[21.5,'梯形轉了方向，','先找互相平行的兩邊！'],[25.5,'平行的兩邊是上下底，','垂直距離是高。'],[29.5,'換你試試：','面積多少？'],[37,'梯形：(上底＋下底)','×高÷2！']],
side:[[9,'底＝上底＋下底'],[13,'(上底＋下底)×高÷2',1],[17.5,'(4＋6)×5÷2＝25'],[22,'先找平行的兩邊']],
tryQ:'上底 3、下底 7、高 4 的梯形面積？',tryA:[[31.5,'(3＋7)×4÷2'],[33.5,'20',1]],
stage(t){const u=60,x0=260,y0=1040,h=5*u;const P=[[x0,y0],[x0+6*u,y0],[x0+4*u,y0-h],[x0,y0-h]];tri(P,'#f27a8a');T('下底 6',x0+3*u,y0+56,36,INK,{al:'center'});T('上底 4',x0+2*u,y0-h-24,36,INK,{al:'center'});T('高 5',x0-60,y0-h/2,36,RED,{al:'center'});
 if(t>4){const r=sm((t-4.2)/3);const cx=x0+5*u,cy=y0-h/2;X.save();X.translate(lerp(cx+500,x0+7*u,r),cy);X.rotate(Math.PI*r);tri(P.map(([x,y])=>[x-(x0+3*u)+0,y-cy]).map(([x,y])=>[x-2*u*0,y]),'rgba(143,179,217,.85)');X.restore()}
 if(t>8.5)T('6＋4＝10',x0+5*u,y0+110,36,RED,{al:'center'});if(t>17)tag(1150,700,'(4＋6)×5÷2＝25',38,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'9-4':()=>{
V=mk({grade:'五上',code:'9-4',unit:'面積',title:'複合圖形的面積',pal:0,ck:'panda',dt:'分割或相減',stageTitle:'熊貓的小房子',stageSub:'長方形＋三角形',
caps:[[0,'小房子圖形，','面積多少？'],[4,'分成兩塊：','長方形＋三角形'],[8.5,'長方形 8×5＝40',''],[12.5,'三角形 8×3÷2＝12',''],[16.5,'40＋12','＝52！'],[21,'不好分割時，','用減的！'],[25,'大長方形 10×8，','減掉挖掉的部分。'],[29.5,'換你試試：','面積多少？'],[37,'分割相加，','或大減小！']],
side:[[5,'長方形＋三角形'],[9,'8×5＝40'],[13,'8×3÷2＝12'],[17,'40＋12＝52',1],[21.5,'也可以大減小']],
tryQ:'10×8 的長方形挖掉底 4、高 3 的三角形，剩下面積？',tryA:[[31.5,'80－6'],[33.5,'74',1]],
stage(t){const u=60,x0=340,y0=1060;sticker(()=>rr(x0,y0-5*u,8*u,5*u,4),t>8.5?'#8fb3d9':'#fde1c4',{border:12,lw:5});tri([[x0,y0-5*u],[x0+8*u,y0-5*u],[x0+4*u,y0-8*u]],t>12.5?'#f27a8a':'#fde1c4');if(t>4){X.save();X.setLineDash([12,8]);X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(x0,y0-5*u);X.lineTo(x0+8*u,y0-5*u);X.stroke();X.restore()}
 T('8',x0+4*u,y0+50,36,INK,{al:'center'});T('5',x0-36,y0-2.5*u,36,INK,{al:'center'});T('3',x0+4*u+26,y0-6.5*u,36,INK);if(t>8.5)T('40',x0+4*u,y0-2.5*u+14,52,'#fff',{al:'center'});if(t>12.5)T('12',x0+4*u,y0-5.8*u,40,'#fff',{al:'center'});if(t>16.5)tag(1150,780,'40＋12＝52',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
