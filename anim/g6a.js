(window.ANIM_PACK=window.ANIM_PACK||{}).g6a=(()=>{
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
V=mk({grade:'六上',code:'1-1',unit:'因數與倍數',title:'質數和合數',pal:0,ck:'owl',dt:'只有兩個因數',stageTitle:'貓頭鷹篩數字',stageSub:'數一數因數有幾個',
caps:[[0,'7 的因數：','1 和 7，只有兩個！'],[4,'只有 1 和自己','兩個因數：質數'],[8.5,'8 的因數：1、2、4、8，','超過兩個：合數'],[12.5,'1 只有一個因數，','不是質數也不是合數。'],[17,'21～30 中，','哪些是質數？'],[21,'劃掉 2、3、5 的倍數…','剩下 23、29！'],[25,'2 是唯一的','偶數質數！'],[29.5,'換你試試：','找質數'],[37,'兩個因數是質數，','超過兩個是合數！']],
side:[[4.5,'質數：2 個因數',1],[9,'合數：超過 2 個'],[13,'1 都不是'],[21.5,'23、29']],
tryQ:'31～40 中，哪些是質數？',tryA:[[31.5,'劃掉倍數'],[33.5,'31、37',1]],
stage(t){if(t<17){chips(300,800,t<8.5?[1,7]:[1,2,4,8],t,.5,{gap:130,fs:52,r:56,hl:()=>t>4&&t<8.5});tag(300,680,t<8.5?'7':'8',56,{});if(t>4)tag(900,980,t<8.5?'質數':'合數',56,{sc:pop(t,t<8.5?4.2:8.7),bg:YEL,col:RED});if(t>12.5)tag(500,1100,'1：都不是',44,{sc:pop(t,12.7)})}
 else{for(let i=0;i<10;i++){const v=21+i,x=300+(i%5)*190,y=760+Math.floor(i/5)*200;const pr=v===23||v===29;const out=t>21&&!pr;X.save();X.globalAlpha=out?.3:1;X.beginPath();X.arc(x,y,70,0,7);X.fillStyle=t>21&&pr?YEL:'#fff';X.fill();T(String(v),x,y+20,56,t>21&&pr?RED:INK,{al:'center'});X.restore();if(out){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(x-50,y-50);X.lineTo(x+50,y+50);X.stroke()}}}}});

},
'1-2':()=>{
V=mk({grade:'六上',code:'1-2',unit:'因數與倍數',title:'質因數分解',pal:1,ck:'fox',dt:'短除法',stageTitle:'狐狸拆數字',stageSub:'拆成質數相乘',
caps:[[0,'45，','可以拆成哪些質數相乘？'],[4,'樹狀圖：','45＝5×9'],[8.5,'9 不是質數，','再拆：9＝3×3'],[12.5,'45＝3×3×5',''],[16.5,'短除法：','用質數一直除'],[21,'45÷3＝15，15÷3＝5，','5 是質數，停！'],[25,'左邊和最下面的數','乘起來：3×3×5'],[29.5,'換你試試：','質因數分解'],[37,'拆到全部是質數，','就是質因數分解！']],
side:[[4.5,'45＝5×9'],[9,'9＝3×3'],[13,'45＝3×3×5',1],[17,'短除法']],
tryQ:'60 做質因數分解？',tryA:[[31.5,'2×30、2×15、3×5'],[33.5,'2×2×3×5',1]],
stage(t){if(t<16.5){const nd=(x,y,s,c)=>{X.beginPath();X.arc(x,y,54,0,7);X.fillStyle=c||'#fff';X.fill();T(s,x,y+18,48,INK,{al:'center'})};nd(600,720,'45');if(t>4){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(600,770);X.lineTo(460,850);X.moveTo(600,770);X.lineTo(740,850);X.stroke();nd(460,880,'5',YEL);nd(740,880,'9')}if(t>8.5){X.beginPath();X.moveTo(740,930);X.lineTo(640,1010);X.moveTo(740,930);X.lineTo(840,1010);X.stroke();nd(640,1040,'3',YEL);nd(840,1040,'3',YEL)}if(t>12.5)tag(1150,880,'3×3×5',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{const rows=[['3','45'],['3','15'],['','5']];rows.forEach(([d,n],i)=>{if(t<16.7+i*1.5)return;const y=760+i*110;T(d,520,y,60,RED,{al:'center'});T(n,640,y,60,INK,{al:'center'});if(d){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(560,y-60);X.lineTo(560,y+20);X.lineTo(720,y+20);X.stroke()}});if(t>25)tag(1050,880,'3×3×5',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'1-3':()=>{
V=mk({grade:'六上',code:'1-3',unit:'因數與倍數',title:'最大公因數・互質',pal:2,ck:'bear',dt:'共同質因數',stageTitle:'熊熊找共同',stageSub:'短除法一起除',
caps:[[0,'45 和 60，','最大公因數是多少？'],[4,'45＝3×3×5','60＝2×2×3×5'],[8.5,'共同的質因數：','3 和 5'],[12.5,'3×5','＝15！'],[17,'短除法：','用共同的質數一起除'],[21,'除到沒有共同因數，','左邊相乘：3×5＝15'],[25,'最大公因數是 1，','兩數互質！'],[29.5,'換你試試：','最大公因數？'],[37,'共同質因數相乘，','就是最大公因數！']],
side:[[9,'共同：3、5'],[13,'(45,60)＝15',1],[25.5,'最大公因數 1：互質']],
tryQ:'36 和 48 的最大公因數？',tryA:[[31.5,'2×2×3'],[33.5,'12',1]],
stage(t){if(t<17){const A=['3','3','5'],B=['2','2','3','5'];T('45＝',320,800,52,INK,{al:'center'});T('60＝',320,960,52,INK,{al:'center'});chips(420,785,A,t,4.2,{gap:110,fs:44,r:46,hl:(v,i)=>t>8.5&&(i===0||i===2)});chips(420,945,B,t,4.6,{gap:110,fs:44,r:46,hl:(v,i)=>t>8.5&&i>=2});if(t>12.5)tag(1100,880,'3×5＝15',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{const R=[['3','45','60'],['5','15','20'],['','3','4']];R.forEach(([d,a,b],i)=>{if(t<17.2+i*1.2)return;const y=760+i*110;T(d,480,y,56,RED,{al:'center'});T(a,620,y,56,INK,{al:'center'});T(b,760,y,56,INK,{al:'center'});if(d){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(530,y-56);X.lineTo(530,y+20);X.lineTo(830,y+20);X.stroke()}});if(t>21)tag(1100,880,'3×5＝15',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'1-4':()=>{
V=mk({grade:'六上',code:'1-4',unit:'因數與倍數',title:'最小公倍數',pal:3,ck:'cat',dt:'共同×不共同',stageTitle:'小貓排方磚',stageSub:'短除法求最小公倍數',
caps:[[0,'20 和 36，','最小公倍數是多少？'],[4,'短除法：','先用 2 除'],[8.5,'再用 2 除：','5 和 9'],[12.5,'5 和 9 互質，','停！'],[16.5,'左邊和最下面全乘：','2×2×5×9＝180'],[21,'應用：拼正方形、','重疊的時間 → 最小公倍數'],[25,'切割、平分 →','最大公因數'],[29.5,'換你試試：','最小公倍數？'],[37,'共同的×不共同的，','就是最小公倍數！']],
side:[[17,'[20,36]＝180',1],[21.5,'拼、重疊：公倍數'],[25.5,'切、分：公因數']],
tryQ:'12 和 18 的最小公倍數？',tryA:[[31.5,'2×3×2×3'],[33.5,'36',1]],
stage(t){const R=[['2','20','36'],['2','10','18'],['','5','9']];R.forEach(([d,a,b],i)=>{if(t<4.2+i*4.3&&i>0||t<.5)return;const y=760+i*110;T(d,480,y,56,RED,{al:'center'});T(a,620,y,56,INK,{al:'center'});T(b,760,y,56,INK,{al:'center'});if(d){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(530,y-56);X.lineTo(530,y+20);X.lineTo(830,y+20);X.stroke()}});if(t>16.5){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(480,710);X.lineTo(480,1000);X.lineTo(800,1000);X.stroke();tag(1100,880,'2×2×5×9＝180',40,{sc:pop(t,16.7),bg:YEL,col:RED})}}});

},
'2-1':()=>{
V=mk({grade:'六上',code:'2-1',unit:'分數的除法',title:'最簡分數・同分母除法',pal:0,ck:'mouse',dt:'分子相除',stageTitle:'小鼠量緞帶',stageSub:'裡面有幾個除數',
caps:[[0,'27/63，','化成最簡分數？'],[4,'27 和 63 的','最大公因數 9'],[8.5,'同除以 9：','27/63＝3/7'],[12.5,'6/7÷2/7，','6/7 裡有幾個 2/7？'],[16.5,'6 個 1/7 裡，','有 3 個 2 個 1/7！'],[21,'同分母相除，','分子相除：6÷2＝3'],[25,'5/9÷2/9＝5÷2','＝5/2'],[29.5,'換你試試：','算算看'],[37,'同分母分數相除，','分子相除！']],
side:[[9,'27/63＝3/7'],[17,'6/7 裡有 3 個 2/7'],[21.5,'分子相除',1],[25.5,'5/9÷2/9＝5/2']],
tryQ:'8/11÷4/11＝？',tryA:[[31.5,'8÷4'],[33.5,'2',1]],
stage(t){if(t<12.5){X.save();X.translate(500,860);frac(0,0,t<8.5?27:3,t<8.5?63:7,110,t>8.5?RED:INK);X.restore();if(t>4)tag(1000,860,'÷9',56,{sc:pop(t,4.2),bg:YEL,col:RED})}
 else{fbar(260,780,880,110,7,6,'#f27a8a');if(t>16.5){for(let g=0;g<3;g++){X.strokeStyle=BLU;X.lineWidth=6;X.strokeRect(260+g*2*880/7+4,770,2*880/7-8,130);T(String(g+1),260+(g*2+1)*880/7,960,44,BLU,{al:'center'})}}if(t>21)tag(700,1080,'6÷2＝3',52,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'2-2':()=>{
V=mk({grade:'六上',code:'2-2',unit:'分數的除法',title:'整數÷分數',pal:1,ck:'bunny',dt:'化成同分母',stageTitle:'兔兔切披薩',stageSub:'5 個裡有幾個 1 1/4',
caps:[[0,'5÷1 1/4，','是多少？'],[4,'帶分數化假分數：','1 1/4＝5/4'],[8.5,'整數也化成四分之幾：','5＝20/4'],[12.5,'20/4÷5/4','＝20÷5＝4'],[16.5,'5 裡面有','4 個 1 1/4！'],[21,'3÷2/5？','15/5÷2/5＝15÷2'],[25,'＝15/2','＝7 1/2'],[29.5,'換你試試：','算算看'],[37,'化成同分母，','分子相除！']],
side:[[4.5,'1 1/4＝5/4'],[9,'5＝20/4'],[13,'20÷5＝4',1],[25.5,'3÷2/5＝7 1/2']],
tryQ:'6÷3/4＝？',tryA:[[31.5,'24/4÷3/4'],[33.5,'8',1]],
stage(t){for(let i=0;i<5;i++)fbar(240+i*190,780,170,120,4,4,'#fde1c4');if(t>12.5){for(let g=0;g<4;g++){const x0=240+g*1.25*190;X.save();rr(x0+4,770,1.25*190-14,140,14);X.strokeStyle=['#f27a8a','#8fb3d9','#9ad08a','#f6a33c'][g];X.lineWidth=7;X.stroke();X.restore();T(String(g+1),x0+1.25*95,960,44,RED,{al:'center'})}}if(t>8.5)tag(700,1080,t<12.5?'5＝20/4':'20÷5＝4',48,{sc:pop(t,t<12.5?8.7:12.7),bg:YEL,col:RED})}});

},
'2-3':()=>{
V=mk({grade:'六上',code:'2-3',unit:'分數的除法',title:'異分母除法・顛倒相乘',pal:2,ck:'frog',dt:'乘以倒數',stageTitle:'青蛙找規律',stageSub:'除以分數＝乘以倒數',
caps:[[0,'3/7÷9/13，','分母不一樣怎麼辦？'],[4,'先通分：','39/91÷63/91'],[8.5,'分子相除：','39÷63＝39/63'],[12.5,'仔細看：','3×13 / 7×9'],[16.5,'就是 3/7×13/9！','除數顛倒過來乘'],[21,'除以一個分數，','等於乘以它的倒數！'],[25,'3/7×13/9','＝13/21'],[29.5,'換你試試：','算算看'],[37,'除以分數，','顛倒相乘！']],
side:[[4.5,'先通分'],[13,'3×13 / 7×9'],[17,'＝3/7×13/9'],[21.5,'除以分數＝乘以倒數',1],[25.5,'＝13/21']],
tryQ:'2/5÷3/4＝？',tryA:[[31.5,'2/5×4/3'],[33.5,'8/15',1]],
stage(t){eq(700,780,['3/7','÷','9/13'],64,.5,t,.3,{al:'center'});if(t>4&&t<16.5)eq(700,920,['39/91','÷','63/91'],52,4.2,t,.3,{al:'center'});if(t>16.5){eq(700,920,['3/7','×','13/9'],60,16.7,t,.3,{al:'center',col:i=>i===2?RED:INK});arrowA(820,820,820,880,RED,5,.3)}if(t>25)tag(700,1080,'＝13/21',52,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'2-4':()=>{
V=mk({grade:'六上',code:'2-4',unit:'分數的除法',title:'分數除法應用',pal:3,ck:'pig',dt:'每一單位',stageTitle:'小豬秤木棍',stageSub:'1 公尺重多少',
caps:[[0,'木棍長 3 1/3 公尺，','重 15/8 公斤。'],[4,'1 公尺重多少？','問「公斤/公尺」'],[8.5,'公斤÷公尺：','15/8÷10/3'],[12.5,'15/8×3/10','＝9/16 公斤'],[17,'1 公斤長幾公尺？','公尺÷公斤'],[21,'10/3÷15/8','＝16/9 公尺'],[25,'看問句的單位，','決定誰除以誰！'],[29.5,'換你試試：','算算看'],[37,'問每 1 公尺，','就用公尺當除數！']],
side:[[4.5,'公斤/公尺'],[9,'15/8÷10/3'],[13,'＝9/16 公斤',1],[21.5,'＝16/9 公尺']],
tryQ:'3/4 公斤賣 60 元，1 公斤賣多少元？',tryA:[[31.5,'60÷3/4'],[33.5,'80 元',1]],
stage(t){X.save();rr(260,800,880,70,30);X.fillStyle='#c98b52';X.fill();X.restore();for(let i=1;i<4;i++){X.strokeStyle='rgba(0,0,0,.3)';X.lineWidth=3;X.beginPath();X.moveTo(260+i*264,800);X.lineTo(260+i*264,870);X.stroke()}T('3 1/3 公尺',700,780,40,INK,{al:'center'});T('15/8 公斤',700,940,40,INK,{al:'center'});if(t>4&&t<17){X.save();rr(260,800,264,70,30);X.fillStyle=RED;X.globalAlpha=.4;X.fill();X.restore();T('1 公尺？',392,760,36,RED,{al:'center'})}if(t>8.5&&t<17)tag(700,1080,t<12.5?'15/8÷10/3':'＝9/16 公斤',48,{sc:pop(t,t<12.5?8.7:12.7),bg:YEL,col:RED});if(t>17)tag(700,1080,t<21?'10/3÷15/8':'＝16/9 公尺',48,{sc:pop(t,t<21?17.2:21.2),bg:YEL,col:RED})}});

},
'2-5':()=>{
V=mk({grade:'六上',code:'2-5',unit:'分數的除法',title:'被除數、除數和商的關係',pal:0,ck:'chick',dt:'除數＜1？',stageTitle:'小雞猜大小',stageSub:'除數和 1 比',
caps:[[0,'7/8÷3/4，','比 7/8 大還是小？'],[4,'除數 3/4 小於 1，','商變大！'],[8.5,'7/8÷3/4＝7/6','＞7/8'],[12.5,'除數＞1，','商變小。'],[16.5,'除數＝1，','商不變。'],[21,'和乘法','剛好相反！'],[25,'除以小於 1 的數，','反而變大！'],[29.5,'換你試試：','填 ＞、＜、＝'],[37,'除數＜1 商變大，','除數＞1 商變小！']],
side:[[4.5,'除數＜1：變大',1],[13,'除數＞1：變小'],[17,'除數＝1：不變'],[21.5,'和乘法相反']],
tryQ:'5/6÷1 1/2 □ 5/6',tryA:[[31.5,'除數＞1'],[33.5,'＜',1]],
stage(t){const r=t<12.5?4/3:t<16.5?2/3:1;fbar(260,760,600,100,8,7,'#8fb3d9');T('7/8',920,820,44,INK);const w=600*7/8*r;X.save();rr(260,920,w,100,20);X.fillStyle=r>1?'#9ad08a':r<1?'#f27a8a':'#ffd84d';X.fill();X.restore();T('÷'+(t<12.5?'3/4':t<16.5?'1 1/2':'1'),260+w+30,985,40,RED);if(t>4)tag(700,1120,t<12.5?'變大 ＞':t<16.5?'變小 ＜':'不變 ＝',48,{sc:pop(t,t<12.5?4.2:t<16.5?12.7:16.7),bg:YEL,col:RED})}});

},
'3-1':()=>{
V=mk({grade:'六上',code:'3-1',unit:'數量關係',title:'和不變・差不變',pal:1,ck:'bear',dt:'□＋△＝20',stageTitle:'熊熊分卡片',stageSub:'兩個量的關係',
caps:[[0,'哥哥和弟弟共有 20 張卡片。',''],[4,'哥哥 12 張，','弟弟 8 張。'],[8.5,'哥哥多 1 張，','弟弟就少 1 張！'],[12.5,'和不變：','□＋△＝20'],[17,'爸爸比我大 30 歲，','明年呢？'],[21,'兩人都加 1 歲，','還是差 30！'],[25,'差不變：','□－△＝30'],[29.5,'換你試試：','寫關係式'],[37,'和不變一增一減，','差不變同增同減！']],
side:[[13,'和不變：□＋△＝20',1],[25.5,'差不變：□－△＝30',1]],
tryQ:'姐姐比妹妹多 5 顆糖，妹妹 7 顆，姐姐幾顆？',tryA:[[31.5,'□－7＝5'],[33.5,'12 顆',1]],
stage(t){if(t<17){const a=t<8.5?12:12+Math.min(3,Math.floor((t-8.5)/1)),b=20-a;for(let i=0;i<20;i++){const mine=i<a;X.save();rr(240+(mine?i:i-a)*48,mine?760:940,40,60,8);X.fillStyle=mine?'#8fb3d9':'#f27a8a';X.fill();X.restore()}T('哥 '+a,180,800,36,INK,{al:'center'});T('弟 '+b,180,980,36,INK,{al:'center'});if(t>12.5)tag(700,1120,'□＋△＝20',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{const y=Math.floor((t-17)/1.5);const me=11+y,dad=41+y;X.save();rr(260,760,dad*16,80,20);X.fillStyle='#8fb3d9';X.fill();rr(260,900,me*16,80,20);X.fillStyle='#f27a8a';X.fill();X.restore();T('爸 '+dad,280+dad*16,815,36,INK);T('我 '+me,280+me*16,955,36,INK);if(t>25)tag(700,1100,'□－△＝30',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'3-3':()=>{
V=mk({grade:'六上',code:'3-3',unit:'數量關係',title:'商不變・積不變',pal:2,ck:'panda',dt:'□×△＝A',stageTitle:'熊貓注水',stageSub:'水量多、時間短',
caps:[[0,'每分鐘注水 10 公升，','要 32 分鐘。'],[4,'每分鐘 20 公升：','16 分鐘'],[8.5,'每分鐘 40 公升：','8 分鐘'],[12.5,'10×32＝20×16＝40×8','＝320'],[16.5,'積不變：','□×△＝320'],[21,'一個變 2 倍，','另一個變 1/2！'],[25,'商不變：□÷△＝A，','兩個同時變大變小。'],[29.5,'換你試試：','要幾分鐘？'],[37,'積不變一大一小，','商不變同大同小！']],
side:[[13,'容量 320 公升'],[17,'積不變：□×△＝320',1],[25.5,'商不變：□÷△＝A']],
tryQ:'每分鐘 16 公升，注滿 320 公升要幾分鐘？',tryA:[[31.5,'320÷16'],[33.5,'20 分鐘',1]],
stage(t){grid2(300,680,[260,260],86,[['每分鐘（L）','時間（分）'],['10','32'],['20',t>4?'16':''],['40',t>8.5?'8':'']],{head:1,fs:40,fill:i=>i===0?'#3b3552':'#fff'});if(t>12.5)tag(1100,800,'□×△＝320',48,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21){arrowA(1000,930,1000,1020,RED,5,.3);T('×2',1050,990,36,RED);T('÷2',1180,990,36,BLU)}}});

},
'4-1':()=>{
V=mk({grade:'六上',code:'4-1',unit:'小數的除法',title:'整數÷小數',pal:3,ck:'mouse',dt:'看成幾個 0.01',stageTitle:'小鼠和機器人',stageSub:'化成整數相除',
caps:[[0,'機器人高 3 公尺，','公仔高 0.08 公尺。'],[4,'機器人是公仔的幾倍？','3÷0.08'],[8.5,'3 是 300 個 0.01，','0.08 是 8 個 0.01'],[12.5,'300÷8','＝37.5 倍！'],[17,'被除數和除數','同時乘 100，商不變！'],[21,'2÷0.5＝20÷5','＝4'],[25,'把除數變成整數','再除！'],[29.5,'換你試試：','算算看'],[37,'同時乘 10、100，','變成整數相除！']],
side:[[9,'300 個 0.01'],[13,'300÷8＝37.5',1],[17.5,'同乘 100，商不變'],[21.5,'2÷0.5＝4']],
tryQ:'6÷0.4＝？',tryA:[[31.5,'60÷4'],[33.5,'15',1]],
stage(t){X.save();rr(340,680,160,440,30);X.fillStyle='#8fb3d9';X.fill();X.beginPath();X.arc(390,760,18,0,7);X.arc(450,760,18,0,7);X.fillStyle='#fff';X.fill();X.restore();T('3 m',420,1160,36,INK,{al:'center'});X.save();rr(560,1090,24,30,6);X.fillStyle='#f27a8a';X.fill();X.restore();T('0.08 m',572,1160,30,INK,{al:'center'});
 if(t>8.5)tag(1000,780,'300 ÷ 8',48,{sc:pop(t,8.7)});if(t>12.5)tag(1000,900,'＝37.5 倍',52,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(1000,1040,'2÷0.5＝20÷5＝4',36,{sc:pop(t,21.2)})}});

},
'4-2':()=>{
V=mk({grade:'六上',code:'4-2',unit:'小數的除法',title:'小數÷小數',pal:0,ck:'fox',dt:'除數變整數',stageTitle:'狐狸量銅管',stageSub:'同乘 10，商不變',
caps:[[0,'0.4 公尺的銅管，','重 0.2 公斤。'],[4,'1 公尺重幾公斤？','0.2÷0.4'],[8.5,'同乘 10：','2÷4＝0.5 公斤'],[12.5,'1 公斤長幾公尺？','0.4÷0.2'],[16.5,'同乘 10：4÷2','＝2 公尺'],[21,'直式：除數小數點','往右移，被除數也移！'],[25,'移幾位，','兩邊一樣多！'],[29.5,'換你試試：','算算看'],[37,'除數變整數，','被除數跟著移！']],
side:[[9,'0.2÷0.4＝0.5'],[17,'0.4÷0.2＝2'],[21.5,'小數點一起移',1]],
tryQ:'1.44÷0.12＝？',tryA:[[31.5,'144÷12'],[33.5,'12',1]],
stage(t){X.save();rr(300,760,600,60,30);X.fillStyle='#e0a46a';X.fill();X.restore();T('0.4 m　0.2 kg',600,740,40,INK,{al:'center'});if(t>4&&t<12.5){tag(700,960,t<8.5?'0.2÷0.4':'2÷4＝0.5 kg',48,{sc:pop(t,t<8.5?4.2:8.7),bg:t>8.5?YEL:'#fff',col:t>8.5?RED:INK})}if(t>12.5&&t<21)tag(700,960,t<16.5?'0.4÷0.2':'4÷2＝2 m',48,{sc:pop(t,t<16.5?12.7:16.7),bg:t>16.5?YEL:'#fff',col:t>16.5?RED:INK});if(t>21){T('0.4 ⟶ 4',700,1000,56,INK,{al:'center'});T('0.2 ⟶ 2',700,1100,56,INK,{al:'center'});T('×10',1000,1050,40,RED)}}});

},
'4-3':()=>{
V=mk({grade:'六上',code:'4-3',unit:'小數的除法',title:'小數除法應用',pal:1,ck:'cat',dt:'取概數',stageTitle:'小貓算比例',stageSub:'平均、換算、比率',
caps:[[0,'男生 130 人、女生 120 人，','男生佔多少？'],[4,'部分÷全部：','130÷250'],[8.5,'＝0.52',''],[12.5,'0.52','＝52%'],[16.5,'女生：','100%－52%＝48%'],[21,'除不盡時，','多算一位再四捨五入。'],[25,'平均、換算、比率，','都用除法！'],[29.5,'換你試試：','取到百分位'],[37,'部分÷全部，','就是比率！']],
side:[[4.5,'130÷250'],[13,'＝52%',1],[17,'女生 48%'],[21.5,'多算一位再四捨五入']],
tryQ:'10÷3 取概數到小數第二位？',tryA:[[31.5,'3.333…'],[33.5,'3.33',1]],
stage(t){const u=40;for(let i=0;i<100;i++){X.save();rr(380+(i%10)*u,660+Math.floor(i/10)*u,u-4,u-4,5);X.fillStyle=t>12.5?(i<52?'#8fb3d9':'#f27a8a'):'#fff';X.fill();X.restore()}if(t>4)tag(1050,760,'130÷250',44,{sc:pop(t,4.2)});if(t>8.5)tag(1050,880,'＝0.52＝52%',44,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>16.5)tag(1050,1000,'女 48%',44,{sc:pop(t,16.7),bg:'#f7b6c2'})}});

},
'5-1':()=>{
V=mk({grade:'六上',code:'5-1',unit:'比與比值',title:'比與比值',pal:2,ck:'pig',dt:'前項：後項',stageTitle:'小豬調果汁',stageSub:'兩個量的關係',
caps:[[0,'2 杯果汁、3 杯水，','怎麼表示？'],[4,'寫成比：','2：3'],[8.5,'2 是前項，','3 是後項。'],[12.5,'比值＝前項÷後項：','2÷3＝2/3'],[16.5,'20 點換 3 張券，','6 張券要幾點？'],[21,'6 是 3 的 2 倍，','20×2＝40 點！'],[25,'找倍數關係，','就能求未知量！'],[29.5,'換你試試：','比值是多少？'],[37,'比是前項：後項，','比值是前項÷後項！']],
side:[[4.5,'2：3'],[13,'比值＝2/3',1],[21.5,'20×2＝40 點']],
tryQ:'5：8 的比值是多少？',tryA:[[31.5,'5÷8'],[33.5,'5/8',1]],
stage(t){if(t<16.5){for(let i=0;i<5;i++){const j=i<2;X.save();rr(300+i*150,760,110,170,16);X.fillStyle=j?'#f6a33c':'#bfe3f5';X.fill();X.restore()}if(t>4)tag(700,1040,'2：3',64,{sc:pop(t,4.2),bg:YEL,col:RED});if(t>12.5)tag(1100,1040,'＝2/3',48,{sc:pop(t,12.7)})}
 else{grid2(380,720,[240,240],90,[['點數','券'],['20','3'],[t>21?'40':'？','6']],{head:1,fs:44,fill:i=>i===0?'#3b3552':'#fff'});if(t>21){T('×2',1000,900,48,RED)}}}});

},
'5-2':()=>{
V=mk({grade:'六上',code:'5-2',unit:'比與比值',title:'最簡單整數比・相等的比',pal:3,ck:'owl',dt:'前後項互質',stageTitle:'貓頭鷹化簡比',stageSub:'同乘同除，比值不變',
caps:[[0,'12：18，','可以更簡單嗎？'],[4,'同除以 6：','2：3'],[8.5,'前後項互質，','是最簡單整數比！'],[12.5,'2/3：4/5？','先同乘 15'],[16.5,'10：12','→ 同除 2 → 5：6'],[21,'前後項同乘或同除','（不為 0），比值不變：'],[25,'這些都是','相等的比！'],[29.5,'換你試試：','化成最簡'],[37,'前後項互質，','就是最簡單整數比！']],
side:[[4.5,'12：18＝2：3'],[9,'互質＝最簡',1],[17,'2/3：4/5＝5：6'],[25.5,'相等的比']],
tryQ:'0.6：0.9 化成最簡單整數比？',tryA:[[31.5,'6：9'],[33.5,'2：3',1]],
stage(t){if(t<12.5){tag(700,800,'12：18',64,{});if(t>4){T('÷6',700,920,44,RED,{al:'center'});tag(700,1040,'2：3',64,{sc:pop(t,4.2),bg:YEL,col:RED})}}
 else{eq(700,800,['2/3','：','4/5'],64,12.5,t,.3,{al:'center'});if(t>12.5)T('×15',700,920,40,RED,{al:'center'});if(t>16.5)tag(700,1030,'10：12 ＝ 5：6',52,{sc:pop(t,16.7),bg:YEL,col:RED})}}});

},
'5-3':()=>{
V=mk({grade:'六上',code:'5-3',unit:'比與比值',title:'比的應用',pal:0,ck:'bunny',dt:'十字法',stageTitle:'兔兔量影子',stageSub:'同時的身高和影長',
caps:[[0,'姐姐身高 150，影長 110；','妹妹影長 99，身高？'],[4,'身高：影長','150：110＝？：99'],[8.5,'99÷110','＝9/10'],[12.5,'身高也乘 9/10：','150×9/10＝135'],[16.5,'妹妹','135 公分！'],[21,'知道全體和比，','先算總份數！'],[25,'對齊兩個量，','找倍數關係。'],[29.5,'換你試試：','算算看'],[37,'對齊、找倍數，','比的應用就簡單！']],
side:[[4.5,'150：110＝？：99'],[9,'×9/10'],[13,'150×9/10＝135',1]],
tryQ:'糖和水 2：5，水 40 克，糖幾克？',tryA:[[31.5,'40÷5＝8'],[33.5,'2×8＝16 克',1]],
stage(t){const g=(x,h,sh,c)=>{X.save();rr(x-30,1080-h*2.4,60,h*2.4,24);X.fillStyle=c;X.fill();X.fillStyle='rgba(59,53,82,.25)';X.beginPath();X.moveTo(x-30,1080);X.lineTo(x-30+sh*3,1080);X.lineTo(x-20+sh*3,1100);X.lineTo(x-30,1100);X.fill();X.restore()};g(360,150,110,'#f27a8a');g(840,t>16.5?135:100,99,t>16.5?'#9ad08a':'#ddd');T('150',360,700,36,INK,{al:'center'});T('110',520,1140,32,MUT,{al:'center'});T('99',980,1140,32,MUT,{al:'center'});T(t>16.5?'135':'？',840,730,40,RED,{al:'center'});if(t>8.5)tag(1200,760,'×9/10',44,{sc:pop(t,8.7),bg:YEL,col:RED})}});

},
'6-1':()=>{
V=mk({grade:'六上',code:'6-1',unit:'圓周率與圓周長',title:'圓周率',pal:1,ck:'mouse',dt:'約 3.14',stageTitle:'小鼠滾輪子',stageSub:'圓周長是直徑的幾倍',
caps:[[0,'圓周長和直徑，','有什麼關係？'],[4,'把圓滾一圈…',''],[8.5,'圓周長大約是','直徑的 3 倍多！'],[12.5,'圓周長÷直徑','＝圓周率 ≈ 3.14'],[17,'不管圓多大，','圓周率都一樣！'],[21,'直徑變 2 倍，','圓周長也變 2 倍。'],[25,'半徑 10 是 5 的 2 倍：','周長 62.8 是 31.4 的 2 倍'],[29.5,'換你試試：','幾倍？'],[37,'圓周長÷直徑，','約 3.14！']],
side:[[9,'周長約直徑 3 倍多'],[13,'圓周率 ≈ 3.14',1],[21.5,'直徑 2 倍，周長 2 倍']],
tryQ:'甲圓直徑是乙圓的 3 倍，甲圓周長是乙圓的幾倍？',tryA:[[33.5,'3 倍',1]],
stage(t){const r=90,y=900;const p=t<4?0:Math.min(1,(t-4)/4);const x=300+p*2*Math.PI*r;X.save();X.translate(x,y-r);X.rotate(p*Math.PI*2);X.beginPath();X.arc(0,0,r,0,7);X.fillStyle='#ffd84d';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();X.strokeStyle=RED;X.beginPath();X.moveTo(0,0);X.lineTo(0,r);X.stroke();X.restore();X.strokeStyle=RED;X.lineWidth=8;X.beginPath();X.moveTo(300,y+6);X.lineTo(x,y+6);X.stroke();
 if(t>8.5){for(let i=0;i<3;i++){X.save();rr(300+i*2*r,y+30,2*r-6,30,10);X.fillStyle='#8fb3d9';X.fill();X.restore()}T('直徑×3 多一點',600,y+120,40,BLU,{al:'center'})}if(t>12.5)tag(1150,720,'π ≈ 3.14',52,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'6-2':()=>{
V=mk({grade:'六上',code:'6-2',unit:'圓周率與圓周長',title:'圓周長',pal:2,ck:'chick',dt:'直徑×3.14',stageTitle:'小雞繞花圃',stageSub:'周長和直徑互求',
caps:[[0,'圓周長怎麼算？','直徑×3.14'],[4,'直徑 10 公分：','10×3.14＝31.4'],[8.5,'半徑 5：先×2 變直徑，','5×2×3.14'],[12.5,'反過來：','直徑＝圓周長÷3.14'],[17,'繞花圃 2 圈走 100 步，','一步 47.1 公分'],[21,'一圈：47.1×100÷2','＝2355 公分'],[25,'直徑：2355÷3.14','＝750 公分！'],[29.5,'換你試試：','直徑多少？'],[37,'周長＝直徑×3.14，','直徑＝周長÷3.14！']],
side:[[1,'周長＝直徑×3.14',1],[4.5,'10×3.14＝31.4'],[13,'直徑＝周長÷3.14'],[25.5,'直徑 750 公分']],
tryQ:'圓周長 62.8 公分，直徑多少？',tryA:[[31.5,'62.8÷3.14'],[33.5,'20 公分',1]],
stage(t){const cx=560,cy=880,r=200;X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle='#c9e7b5';X.fill();X.strokeStyle=RED;X.lineWidth=10;X.stroke();X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(cx-r,cy);X.lineTo(cx+r,cy);X.stroke();T('直徑',cx,cy-20,40,BLU,{al:'center'});const a=t*1.2;critter(cx+Math.cos(a)*r,cy+Math.sin(a)*r-30,.3,'chick',t,'happy');
 const L=t<12.5?'直徑×3.14':t<17?'周長÷3.14':t<25?'47.1×100÷2':'2355÷3.14＝750';tag(1100,880,L,40,{bg:YEL,col:RED})}});

},
'6-3':()=>{
V=mk({grade:'六上',code:'6-3',unit:'圓周率與圓周長',title:'扇形周長',pal:3,ck:'fox',dt:'弧長＋2 半徑',stageTitle:'狐狸圍扇形',stageSub:'別忘了兩條半徑',
caps:[[0,'半徑 8、圓心角 90° 的扇形，','周長多少？'],[4,'弧長：圓周長的 1/4','8×2×3.14×1/4＝12.56'],[8.5,'還有兩條半徑！','8×2＝16'],[12.5,'12.56＋16','＝28.56 公分'],[17,'扇形周長','＝弧長＋半徑×2'],[21,'弧長＝圓周長','×圓心角/360'],[25,'複合圖形：','數清楚有幾段弧！'],[29.5,'換你試試：','周長多少？'],[37,'扇形周長，','弧長加兩條半徑！']],
side:[[4.5,'弧長 12.56'],[9,'半徑×2＝16'],[13,'28.56 公分',1],[21.5,'弧長＝周長×角/360']],
tryQ:'半徑 10、圓心角 180° 的半圓，周長多少？',tryA:[[31.5,'31.4＋20'],[33.5,'51.4 公分',1]],
stage(t){const cx=420,cy=1060,r=380;sector(cx,cy,r,-Math.PI/2,0,'#fde1c4');if(t>4){X.strokeStyle=RED;X.lineWidth=12;X.beginPath();X.arc(cx,cy,r,-Math.PI/2,0);X.stroke()}if(t>8.5){X.strokeStyle=BLU;X.lineWidth=12;X.beginPath();X.moveTo(cx+r,cy);X.lineTo(cx,cy);X.lineTo(cx,cy-r);X.stroke()}T('8',cx+r/2,cy+50,40,INK,{al:'center'});if(t>4)tag(1100,760,'弧 12.56',40,{sc:pop(t,4.2),col:RED});if(t>8.5)tag(1100,880,'半徑 8×2',40,{sc:pop(t,8.7),col:BLU});if(t>12.5)tag(1100,1010,'＝28.56',48,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'7-1':()=>{
V=mk({grade:'六上',code:'7-1',unit:'圓面積',title:'圓面積',pal:0,ck:'panda',dt:'半徑×半徑×3.14',stageTitle:'熊貓切披薩',stageSub:'切拼成長方形',
caps:[[0,'圓的面積，','怎麼算？'],[4,'切成很多小扇形，','交錯拼起來…'],[8.5,'變成接近長方形！',''],[12.5,'長＝圓周長的一半，','寬＝半徑'],[16.5,'面積＝半徑×3.14×半徑','＝半徑×半徑×3.14'],[21,'呼拉圈周長 157：','直徑 50，半徑 25'],[25,'25×25×3.14','＝1962.5 cm²'],[29.5,'換你試試：','面積多少？'],[37,'圓面積，','半徑×半徑×3.14！']],
side:[[9,'拼成長方形'],[13,'長＝半周長、寬＝半徑'],[17,'半徑×半徑×3.14',1],[25.5,'1962.5 cm²']],
tryQ:'半徑 10 公分的圓，面積多少？',tryA:[[31.5,'10×10×3.14'],[33.5,'314 cm²',1]],
stage(t){const n=16,r=180;if(t<4){const cx=600,cy=880;for(let i=0;i<n;i++){X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,i*2*Math.PI/n,(i+1)*2*Math.PI/n);X.closePath();X.fillStyle=i<n/2?'#f6a33c':'#8fb3d9';X.fill();X.strokeStyle='#fff';X.lineWidth=2;X.stroke()}return}
 const w=Math.PI*r/(n/2),x0=300,y0=960;for(let i=0;i<n;i++){const up=i%2===0;const bx=x0+Math.floor(i/2)*w+(up?0:w/2);X.save();X.translate(bx+w/2,up?y0:y0-r);X.rotate(up?-Math.PI/2:Math.PI/2);X.beginPath();X.moveTo(0,0);X.arc(0,0,r,-Math.PI/n,Math.PI/n);X.closePath();X.fillStyle=up?'#f6a33c':'#8fb3d9';X.fill();X.strokeStyle='#fff';X.lineWidth=2;X.stroke();X.restore()}
 if(t>12.5){T('半周長',x0+Math.PI*r/2,y0+50,40,RED,{al:'center'});T('半徑',x0-60,y0-r/2,40,BLU,{al:'center'})}if(t>21)tag(1150,760,'25×25×3.14',40,{sc:pop(t,21.2)});if(t>25)tag(1150,880,'＝1962.5',44,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'7-2':()=>{
V=mk({grade:'六上',code:'7-2',unit:'圓面積',title:'扇形面積',pal:1,ck:'bear',dt:'×圓心角/360',stageTitle:'熊熊的扇子',stageSub:'圓面積的幾分之幾',
caps:[[0,'半徑 30、圓心角 60°，','扇形面積？'],[4,'60÷360','＝1/6 圓'],[8.5,'圓面積：30×30×3.14','＝2826'],[12.5,'2826×1/6','＝471 cm²'],[17,'扇形面積','＝圓面積×圓心角/360'],[21,'90° 是 1/4 圓，','120° 是 1/3 圓！'],[25,'先看是','幾分之幾圓！'],[29.5,'換你試試：','面積多少？'],[37,'扇形面積，','圓面積×圓心角/360！']],
side:[[4.5,'60°＝1/6 圓'],[9,'圓面積 2826'],[13,'2826÷6＝471',1],[17.5,'×圓心角/360']],
tryQ:'半徑 10、圓心角 90° 的扇形面積？',tryA:[[31.5,'314×1/4'],[33.5,'78.5 cm²',1]],
stage(t){const cx=560,cy=880,r=250;X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle='#fde1c4';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();for(let i=0;i<6;i++){X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+r*Math.cos(-Math.PI/2+i*Math.PI/3),cy+r*Math.sin(-Math.PI/2+i*Math.PI/3));X.stroke()}sector(cx,cy,r,-Math.PI/2,-Math.PI/6,'#f27a8a');if(t>4)tag(1100,760,'60°＝1/6',44,{sc:pop(t,4.2)});if(t>12.5)tag(1100,900,'2826÷6＝471',40,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'7-3':()=>{
V=mk({grade:'六上',code:'7-3',unit:'圓面積',title:'扇形複合圖形',pal:2,ck:'cat',dt:'扇形減三角形',stageTitle:'小貓的葉子',stageSub:'正方形裡的葉形',
caps:[[0,'邊長 4 的正方形，','中間葉子面積？'],[4,'1/4 圓扇形：','4×4×3.14×1/4＝12.56'],[8.5,'減掉三角形：','4×4÷2＝8'],[12.5,'12.56－8＝4.56，','是半片葉子！'],[16.5,'整片葉子：','4.56×2＝9.12'],[21,'不規則圖形：','扇形減三角形'],[25,'或移動拼湊，','變成完整圖形！'],[29.5,'換你試試：','面積多少？'],[37,'扇形減三角形，','葉形就算出來了！']],
side:[[4.5,'扇形 12.56'],[9,'三角形 8'],[13,'半片 4.56'],[17,'整片 9.12',1]],
tryQ:'邊長 10 的正方形中的葉形面積？',tryA:[[31.5,'(78.5－50)×2'],[33.5,'57',1]],
stage(t){const x0=400,y0=660,s=440;sticker(()=>rr(x0,y0,s,s,4),'#fff',{border:10,lw:5});X.save();X.beginPath();X.rect(x0,y0,s,s);X.clip();if(t>4&&t<12.5){X.beginPath();X.moveTo(x0,y0+s);X.arc(x0,y0+s,s,-Math.PI/2,0);X.closePath();X.fillStyle='rgba(143,179,217,.6)';X.fill()}if(t>8.5&&t<12.5){X.beginPath();X.moveTo(x0,y0+s);X.lineTo(x0,y0);X.lineTo(x0+s,y0+s);X.closePath();X.fillStyle='rgba(242,122,138,.6)';X.fill()}
 X.beginPath();X.arc(x0,y0+s,s,-Math.PI/2,0);X.arc(x0+s,y0,s,Math.PI/2,Math.PI);X.closePath();X.fillStyle=t>12.5?'#9ad08a':'rgba(154,208,138,.35)';X.fill();X.restore();X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x0,y0);X.lineTo(x0+s,y0+s);X.stroke();T('4',x0+s/2,y0+s+50,40,INK,{al:'center'});if(t>16.5)tag(1150,880,'4.56×2＝9.12',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'8-1':()=>{
V=mk({grade:'六上',code:'8-1',unit:'速率',title:'認識速率',pal:3,ck:'frog',dt:'距離÷時間',stageTitle:'青蛙賽跑',stageSub:'同樣時間誰走得遠',
caps:[[0,'台北到新竹 100 公里，','開車 1.25 小時。'],[4,'騎機車要','2.5 小時。'],[8.5,'速率＝距離÷時間',''],[12.5,'汽車：100÷1.25','＝80 公里/時'],[16.5,'機車：100÷2.5','＝40 公里/時'],[21,'固定時間內，','走得越遠越快！'],[25,'時速、分速、秒速，','看時間單位。'],[29.5,'換你試試：','速率多少？'],[37,'速率，','距離÷時間！']],
side:[[9,'速率＝距離÷時間',1],[13,'汽車 80 km/時'],[17,'機車 40 km/時']],
tryQ:'3 小時走 12 公里，時速多少？',tryA:[[31.5,'12÷3'],[33.5,'4 公里/時',1]],
stage(t){const L=260,R=1180;X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(L,820);X.lineTo(R,820);X.moveTo(L,1000);X.lineTo(R,1000);X.stroke();const p1=Math.min(1,t/5),p2=Math.min(1,t/10);X.save();rr(L+(R-L-120)*p1,760,120,56,16);X.fillStyle='#f27a8a';X.fill();rr(L+(R-L-80)*p2,946,80,50,16);X.fillStyle='#8fb3d9';X.fill();X.restore();T('汽車',L-60,800,32,INK,{al:'center'});T('機車',L-60,980,32,INK,{al:'center'});if(t>12.5)tag(1100,700,'80 km/時',40,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>16.5)tag(1100,1080,'40 km/時',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'六上',code:'8-2',unit:'速率',title:'速率、距離、時間',pal:0,ck:'pig',dt:'三兄弟',stageTitle:'小豬開車',stageSub:'知道兩個求第三個',
caps:[[0,'時速 40 公里，','開 4.5 小時。'],[4,'距離＝速率×時間',''],[8.5,'40×4.5','＝180 公里'],[12.5,'距離 180，時速 60，','要幾小時？'],[16.5,'時間＝距離÷速率：','180÷60＝3 小時'],[21,'速率、距離、時間，','知道兩個就能求第三個！'],[25,'用十字格','對齊單位！'],[29.5,'換你試試：','算算看'],[37,'距離＝速率×時間！','']],
side:[[4.5,'距離＝速率×時間',1],[9,'40×4.5＝180'],[17,'時間＝距離÷速率'],[17.5,'180÷60＝3']],
tryQ:'時速 50 公里走 125 公里，要幾小時？',tryA:[[31.5,'125÷50'],[33.5,'2.5 小時',1]],
stage(t){const tri3=[[700,680,'距離','#f7b6c2'],[480,1000,'速率','#bfe3f5'],[920,1000,'時間','#c9e7b5']];X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(700,680);X.lineTo(480,1000);X.lineTo(920,1000);X.closePath();X.stroke();tri3.forEach(([x,y,s,c],i)=>{X.beginPath();X.arc(x,y,90,0,7);X.fillStyle=c;X.fill();T(s,x,y+14,40,INK,{al:'center'})});if(t>8.5&&t<12.5)tag(1150,800,'40×4.5＝180',40,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>16.5)tag(1150,800,'180÷60＝3',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'8-3':()=>{
V=mk({grade:'六上',code:'8-3',unit:'速率',title:'速率單位換算',pal:1,ck:'owl',dt:'兩步換算',stageTitle:'貓頭鷹比快慢',stageSub:'統一單位再比較',
caps:[[0,'甲車 0.3 公里/分，','乙車 4 公尺/秒。'],[4,'單位不同，','先統一！'],[8.5,'距離：0.3 公里','＝300 公尺/分'],[12.5,'時間：1 分＝60 秒，','300÷60＝5 公尺/秒'],[16.5,'5＞4，','甲車比較快！'],[21,'1 時＝60 分','＝3600 秒'],[25,'先換距離，','再換時間！'],[29.5,'換你試試：','換算看看'],[37,'統一單位，','才能比快慢！']],
side:[[9,'0.3 km/分＝300 m/分'],[13,'＝5 m/秒'],[17,'甲車快',1],[21.5,'1 時＝3600 秒']],
tryQ:'72 公里/時＝幾公尺/秒？',tryA:[[31.5,'72000÷3600'],[33.5,'20 公尺/秒',1]],
stage(t){const S=[['0.3 km/分',0],['300 m/分',8.7],['5 m/秒',12.7]];S.forEach(([s,t0],i)=>{if(t<t0)return;tag(500,760+i*130,s,48,{sc:pop(t,t0),bg:i===2?YEL:'#fff',col:i===2?RED:INK})});tag(1000,760,'乙 4 m/秒',44,{});if(t>16.5)tag(1000,1020,'5＞4 甲快',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'9-1':()=>{
V=mk({grade:'六上',code:'9-1',unit:'放大圖與縮圖',title:'放大圖和縮圖',pal:2,ck:'bunny',dt:'對應邊等比',stageTitle:'兔兔放大三角形',stageSub:'邊等比、角不變',
caps:[[0,'三角形 DEF 是 ABC 的','放大圖。'],[4,'AB＝4、DE＝12：','放大 3 倍'],[8.5,'BC＝6，','EF＝6×3＝18'],[12.5,'對應邊都放大 3 倍，','對應角不變！'],[17,'邊長 2 倍，','面積呢？'],[21,'2×2＝4 倍！','面積變 4 倍'],[25,'縮圖也一樣，','邊長同乘一個倍數。'],[29.5,'換你試試：','對應邊多長？'],[37,'放大縮小，','邊等比、角不變！']],
side:[[4.5,'12÷4＝3 倍'],[9,'EF＝18'],[13,'角不變',1],[21.5,'邊 2 倍，面積 4 倍']],
tryQ:'放大 2 倍後，原本 5 公分的邊變多長？',tryA:[[33.5,'10 公分',1]],
stage(t){if(t<17){const u=40;tri([[260,1060],[260+6*u,1060],[260,1060-4*u]],'#f7b6c2');const k=3,v=33;tri([[620,1080],[620+6*v,1080],[620,1080-4*v]].map(([x,y])=>[x+0,y]).map(([x,y],i)=>[620+(x-620)*1.82,1080+(y-1080)*1.82]),'#bfe3f5');T('A',240,1060-4*u-20,32,INK);T('4',230,1060-2*u+12,32,INK,{al:'center'});T('6',260+3*u,1100,32,INK,{al:'center'});if(t>4)T('12',590,1080-4*v*.91+10,36,RED,{al:'center'});if(t>8.5)T('18',620+3*v*1.82,1120,36,RED,{al:'center'});if(t>4)tag(1150,760,'×3',52,{sc:pop(t,4.2),bg:YEL,col:RED})}
 else{gridShape(320,800,60,[[0,0],[1,0],[0,1],[1,1]].slice(0,1),'#f27a8a');gridShape(620,740,60,[[0,0],[1,0],[0,1],[1,1]],'#8fb3d9',17.2,t);if(t>21)tag(1100,860,'面積 4 倍',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'9-2':()=>{
V=mk({grade:'六上',code:'9-2',unit:'放大圖與縮圖',title:'繪製放大圖和縮圖',pal:3,ck:'mouse',dt:'每邊同乘',stageTitle:'小鼠畫縮圖',stageSub:'在方格紙上畫',
caps:[[0,'底 21 的三角形，','畫 1/3 倍縮圖。'],[4,'每條邊都乘 1/3：','21×1/3＝7'],[8.5,'角度照原圖，','不改變！'],[12.5,'方格紙上：','數格子同乘倍數'],[17,'2 倍放大圖：','每段格數 ×2'],[21,'頂點一個一個找，','再連起來！'],[25,'形狀一樣，','大小不同！'],[29.5,'換你試試：','對應邊多長？'],[37,'每邊同乘一個倍數，','角度不變！']],
side:[[4.5,'21×1/3＝7'],[9,'角度不變',1],[17.5,'格數 ×2']],
tryQ:'長 12 公分的邊畫成 1/4 倍縮圖，是幾公分？',tryA:[[31.5,'12×1/4'],[33.5,'3 公分',1]],
stage(t){const u=40,x0=260,y0=640;X.strokeStyle='rgba(59,53,82,.15)';X.lineWidth=2;for(let i=0;i<=24;i++){X.beginPath();X.moveTo(x0+i*u,y0);X.lineTo(x0+i*u,y0+12*u);X.stroke()}for(let j=0;j<=12;j++){X.beginPath();X.moveTo(x0,y0+j*u);X.lineTo(x0+24*u,y0+j*u);X.stroke()}
 const A=[[1,10],[7,10],[1,6]];X.strokeStyle='#f27a8a';X.lineWidth=7;X.beginPath();A.forEach(([a,b],i)=>i?X.lineTo(x0+a*u,y0+b*u):X.moveTo(x0+a*u,y0+b*u));X.closePath();X.stroke();if(t>12.5){const p=Math.min(1,(t-12.7)/4);const B=[[10,11],[22,11],[10,3]];X.strokeStyle='#8fb3d9';X.beginPath();X.moveTo(x0+B[0][0]*u,y0+B[0][1]*u);X.lineTo(x0+lerp(B[0][0],B[1][0],p)*u,y0+B[1][1]*u);if(p>=1){X.lineTo(x0+B[2][0]*u,y0+B[2][1]*u);X.closePath()}X.stroke();if(t>17)tag(1100,620,'×2',44,{sc:pop(t,17.2),bg:YEL,col:RED})}}});

},
'9-3':()=>{
V=mk({grade:'六上',code:'9-3',unit:'放大圖與縮圖',title:'比例尺',pal:0,ck:'fox',dt:'1：400000',stageTitle:'狐狸看地圖',stageSub:'地圖長度：實際長度',
caps:[[0,'地圖上 5 公分，','實際 20 公里。'],[4,'單位要一樣：','20 公里＝2000000 公分'],[8.5,'5：2000000','＝1：400000'],[12.5,'比例尺 1：400000，','地圖 1 公分＝實際 4 公里'],[17,'另一地圖上 7 公分：','7×400000'],[21,'＝2800000 公分','＝28 公里！'],[25,'比例尺可以畫成','線段比例尺。'],[29.5,'換你試試：','實際多遠？'],[37,'比例尺，','地圖長：實際長！']],
side:[[4.5,'換成公分'],[9,'1：400000',1],[13,'1 cm＝4 km'],[21.5,'7 cm＝28 km']],
tryQ:'比例尺 1：50000，地圖上 6 公分，實際幾公里？',tryA:[[31.5,'300000 公分'],[33.5,'3 公里',1]],
stage(t){sticker(()=>rr(280,680,620,440,30),'#e8f5d9',{border:12,lw:5});X.strokeStyle='#8fb3d9';X.lineWidth=14;X.beginPath();X.moveTo(320,1000);X.bezierCurveTo(500,900,600,1060,860,760);X.stroke();X.beginPath();X.arc(380,960,18,0,7);X.arc(800,800,18,0,7);X.fillStyle=RED;X.fill();if(t>8.5)tag(1150,760,'1：400000',44,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>12.5)tag(1150,880,'1 cm＝4 km',40,{sc:pop(t,12.7)});if(t>21)tag(1150,1000,'7 cm＝28 km',40,{sc:pop(t,21.2),bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
