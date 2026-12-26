(window.ANIM_PACK=window.ANIM_PACK||{}).g6b=(()=>{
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
V=mk({grade:'六下',code:'1-1',unit:'分數小數四則',title:'小數四則與公式反推',pal:0,ck:'fox',dt:'a－b－c',stageTitle:'狐狸算得快',stageSub:'連減＝減去總和',
caps:[[0,'6.5－0.42－1.58，','怎麼算快？'],[4,'0.42＋1.58','＝2，湊整！'],[8.5,'6.5－(0.42＋1.58)','＝6.5－2＝4.5'],[12.5,'連減＝','減去所有減數的和'],[17,'公式反推：三角形面積 24，','底 8，高多少？'],[21,'底×高÷2＝24，','高＝24×2÷8'],[25,'＝6！','三角形要先乘 2'],[29.5,'換你試試：','算算看'],[37,'連減可以先加，','公式可以反推！']],
side:[[4.5,'0.42＋1.58＝2'],[9,'＝4.5',1],[13,'a－b－c＝a－(b＋c)'],[25.5,'高＝24×2÷8＝6']],
tryQ:'10－3.7－1.3＝？',tryA:[[31.5,'10－(3.7＋1.3)'],[33.5,'5',1]],
stage(t){if(t<17){eq(700,800,['6.5','－','0.42','－','1.58'],64,.5,t,.2,{al:'center',col:i=>t>4&&(i===2||i===4)?BLU:INK});if(t>4){X.strokeStyle=BLU;X.lineWidth=5;X.beginPath();X.moveTo(700,860);X.quadraticCurveTo(800,930,930,860);X.stroke();T('2',815,960,44,BLU,{al:'center'})}if(t>8.5)tag(700,1080,'6.5－2＝4.5',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{tri([[340,1060],[860,1060],[560,700]],'#bfe3f5');X.save();X.setLineDash([12,8]);X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(560,700);X.lineTo(560,1060);X.stroke();X.restore();T('8',600,1110,40,INK,{al:'center'});T('？',520,900,48,RED,{al:'center'});if(t>21)tag(1100,880,'24×2÷8＝6',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'1-2':()=>{
V=mk({grade:'六下',code:'1-2',unit:'分數小數四則',title:'分數四則混合計算',pal:1,ck:'owl',dt:'先乘除後加減',stageTitle:'貓頭鷹排順序',stageSub:'括號、乘除、加減',
caps:[[0,'9/14÷1 4/5＋3/7，','先算哪個？'],[4,'先乘除，','後加減！'],[8.5,'9/14÷9/5','＝9/14×5/9＝5/14'],[12.5,'5/14＋3/7','＝5/14＋6/14'],[16.5,'＝11/14！',''],[21,'有括號，','先算括號！'],[25,'同級運算，','由左到右。'],[29.5,'換你試試：','算算看'],[37,'括號→乘除→加減，','順序不能亂！']],
side:[[4.5,'先乘除後加減',1],[9,'＝5/14'],[17,'＝11/14'],[21.5,'括號最先']],
tryQ:'1/2＋3/4×2/3＝？',tryA:[[31.5,'先算 3/4×2/3＝1/2'],[33.5,'1',1]],
stage(t){eq(700,780,['9/14','÷','1 4/5','＋','3/7'],60,.5,t,.2,{al:'center',col:i=>t>4&&i<3?RED:INK});if(t>4){X.save();rr(380,700,420,130,20);X.strokeStyle=RED;X.lineWidth=5;X.stroke();X.restore();T('①',590,680,40,RED,{al:'center'})}if(t>8.5)tag(700,940,'5/14 ＋ 3/7',48,{sc:pop(t,8.7)});if(t>12.5)tag(700,1060,'5/14＋6/14',44,{sc:pop(t,12.7)});if(t>16.5)tag(1150,1060,'＝11/14',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'1-3':()=>{
V=mk({grade:'六下',code:'1-3',unit:'分數小數四則',title:'小數分數混合計算',pal:2,ck:'bear',dt:'乘除換分數',stageTitle:'熊熊換一換',stageSub:'加減可換小數、乘除換分數',
caps:[[0,'1.8÷2 2/5，','小數和分數混在一起！'],[4,'乘除時，','一律換成分數！'],[8.5,'1.8＝9/5，','2 2/5＝12/5'],[12.5,'9/5÷12/5','＝9/12＝3/4'],[17,'加減時：','0.25＋3/8'],[21,'3/8＝0.375，','0.25＋0.375＝0.625'],[25,'常見分數，','記住它的小數！'],[29.5,'換你試試：','算算看'],[37,'乘除換分數，','加減看情況！']],
side:[[4.5,'乘除換分數',1],[9,'1.8＝9/5'],[13,'＝3/4'],[21.5,'3/8＝0.375']],
tryQ:'0.6×5/9＝？',tryA:[[31.5,'3/5×5/9'],[33.5,'1/3',1]],
stage(t){if(t<17){eq(700,800,['1.8','÷','2 2/5'],64,.5,t,.3,{al:'center'});if(t>8.5)eq(700,940,['9/5','÷','12/5'],60,8.7,t,.3,{al:'center',col:()=>BLU});if(t>12.5)tag(700,1090,'＝3/4',56,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{grid2(380,720,[180,200],80,[['分數','小數'],['1/4','0.25'],['1/2','0.5'],['3/8','0.375'],['3/4','0.75']],{head:1,fs:40,fill:i=>i===0?'#3b3552':(i===3&&t>21?YEL:'#fff')});if(t>21)tag(1100,880,'＝0.625',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'1-4':()=>{
V=mk({grade:'六下',code:'1-4',unit:'分數小數四則',title:'簡化計算',pal:3,ck:'pig',dt:'提出相同乘數',stageTitle:'小豬找好朋友',stageSub:'結合律、分配律',
caps:[[0,'4 1/3×0.2＋1 2/3×0.2，','怎麼算快？'],[4,'兩項都乘 0.2：','提出來！'],[8.5,'(4 1/3＋1 2/3)×0.2',''],[12.5,'4 1/3＋1 2/3＝6，','湊成整數！'],[16.5,'6×0.2','＝1.2'],[21,'全是加法，','先湊整！'],[25,'有相同乘數，','用分配律！'],[29.5,'換你試試：','簡化計算'],[37,'湊整、提出相同乘數，','算得又快又準！']],
side:[[4.5,'相同乘數 0.2'],[9,'分配律',1],[13,'＝6'],[17,'6×0.2＝1.2']],
tryQ:'2.5×3 3/4＋2.5×6 1/4＝？',tryA:[[31.5,'2.5×10'],[33.5,'25',1]],
stage(t){eq(700,780,['4 1/3×0.2','＋','1 2/3×0.2'],54,.5,t,.3,{al:'center'});if(t>8.5)eq(700,920,['(4 1/3＋1 2/3)','×','0.2'],54,8.7,t,.3,{al:'center',col:i=>i===2?RED:INK});if(t>12.5)tag(700,1050,'6 × 0.2',52,{sc:pop(t,12.7)});if(t>16.5)tag(1100,1050,'＝1.2',56,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'2-1':()=>{
V=mk({grade:'六下',code:'2-1',unit:'速率的應用',title:'平均速率',pal:0,ck:'bunny',dt:'總距離÷總時間',stageTitle:'兔兔騎單車',stageSub:'去和回的平均',
caps:[[0,'時速 18 公里，','A 到 B 騎 2 小時。'],[4,'單程：18×2','＝36 公里'],[8.5,'回程花 3 小時，','原路回來。'],[12.5,'總距離 72 公里，','總時間 5 小時'],[16.5,'平均速率','＝72÷5＝14.4 公里/時'],[21,'不是兩個速率','相加除以 2！'],[25,'平均速率＝','總距離÷總時間'],[29.5,'換你試試：','平均速率？'],[37,'平均速率，','總距離÷總時間！']],
side:[[4.5,'單程 36 km'],[13,'總 72 km、5 時'],[17,'72÷5＝14.4',1],[21.5,'不是速率相加÷2']],
tryQ:'去程 2 小時、回程 2 小時，單程 60 公里，平均速率？',tryA:[[31.5,'120÷4'],[33.5,'30 公里/時',1]],
stage(t){const A=300,B=1100,y=860;X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(A,y);X.lineTo(B,y);X.stroke();tag(A,y+70,'A',40,{});tag(B,y+70,'B',40,{});const p=t<8.5?Math.min(1,t/4):1-Math.min(1,(t-8.5)/4);critter(A+(B-A)*p,y-60,.4,'bunny',t,'happy');T('36 km',(A+B)/2,y-40,40,INK,{al:'center'});if(t>4)tag(500,700,'去 2 時',36,{});if(t>8.5)tag(900,700,'回 3 時',36,{});if(t>16.5)tag(700,1080,'72÷5＝14.4',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'2-2':()=>{
V=mk({grade:'六下',code:'2-2',unit:'速率的應用',title:'相離、相遇問題',pal:1,ck:'mouse',dt:'速率相加',stageTitle:'兩隻小鼠相遇',stageSub:'相向而行',
caps:[[0,'相距 1800 公尺，','兩人相向走。'],[4,'速率 65 和 85 公尺/分，','每分鐘靠近多少？'],[8.5,'65＋85','＝150 公尺'],[12.5,'1800÷150','＝12 分鐘相遇！'],[17,'相背而行（相離）：','距離也是每分增加 150'],[21,'相向、相背：','速率相加'],[25,'同方向：','速率相減！'],[29.5,'換你試試：','幾分後相遇？'],[37,'相遇相離，','速率相加！']],
side:[[9,'每分靠近 150'],[13,'1800÷150＝12',1],[21.5,'相向相背：相加'],[25.5,'同向：相減']],
tryQ:'相距 900 公尺，速率 40 和 50 公尺/分相向而行，幾分後相遇？',tryA:[[31.5,'900÷90'],[33.5,'10 分',1]],
stage(t){const A=260,B=1140,y=880;X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(A,y);X.lineTo(B,y);X.stroke();const p=t<12.5?Math.min(1,Math.max(0,(t-1)/11)):1;const m=A+(B-A)*65/150;const xa=A+(m-A)*p,xb=B-(B-m)*p;critter(xa,y-60,.4,'mouse',t,'happy');critter(xb,y-60,.4,'mouse',t,'smile');T('1800 m',700,y+70,40,INK,{al:'center'});if(t>8.5)tag(700,720,'65＋85＝150',40,{sc:pop(t,8.7)});if(t>12.5)tag(700,1080,'12 分鐘',48,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'2-3':()=>{
V=mk({grade:'六下',code:'2-3',unit:'速率的應用',title:'追趕問題',pal:2,ck:'fox',dt:'速率差',stageTitle:'狐狸追車',stageSub:'先跑的距離÷速率差',
caps:[[0,'乙車 12 公尺/秒，','先跑 6 秒。'],[4,'乙先跑了：','12×6＝72 公尺'],[8.5,'甲車 16 公尺/秒，','每秒追近 16－12＝4'],[12.5,'72÷4','＝18 秒追上！'],[17,'追上時間','＝相差距離÷速率差'],[21,'同方向，','速率相減！'],[25,'先算差多遠，','再看每秒追多少。'],[29.5,'換你試試：','幾秒追上？'],[37,'追趕問題，','距離差÷速率差！']],
side:[[4.5,'先跑 72 m'],[9,'每秒追 4 m'],[13,'72÷4＝18 秒',1],[17.5,'距離差÷速率差']],
tryQ:'弟弟先走 100 公尺，速率 50；哥哥速率 70，幾分追上？',tryA:[[31.5,'100÷20'],[33.5,'5 分',1]],
stage(t){const y1=780,y2=980,x0=260,sc=3.2;X.strokeStyle=INK;X.lineWidth=5;[y1,y2].forEach(y=>{X.beginPath();X.moveTo(x0,y);X.lineTo(1300,y);X.stroke()});const s=t<4?Math.min(6,t*1.5):6+Math.max(0,Math.min(18,(t-8.5)*2));const xb=x0+12*s*sc*.5,xa=x0+Math.max(0,s-6)*16*sc*.5;X.save();rr(xb,y1-50,90,46,14);X.fillStyle='#8fb3d9';X.fill();rr(xa,y2-50,90,46,14);X.fillStyle='#f27a8a';X.fill();X.restore();T('乙',xb+45,y1-14,30,'#fff',{al:'center'});T('甲',xa+45,y2-14,30,'#fff',{al:'center'});if(t>4&&t<12.5)tag(700,1100,'72 m',44,{});if(t>12.5)tag(700,1100,'72÷4＝18 秒',48,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'2-4':()=>{
V=mk({grade:'六下',code:'2-4',unit:'速率的應用',title:'流水問題',pal:3,ck:'panda',dt:'順加逆減',stageTitle:'熊貓划船',stageSub:'水流會幫忙或阻擋',
caps:[[0,'船速 12 公里/時，','水速 2 公里/時。'],[4,'順流：水推著船，','12＋2＝14'],[8.5,'逆流：水擋著船，','12－2＝10'],[12.5,'逆流 5 小時：','10×5＝50 公里'],[17,'順流速率＝船速＋水速',''],[21,'逆流速率＝船速－水速',''],[25,'順加逆減，','記清楚！'],[29.5,'換你試試：','要幾小時？'],[37,'順流加水速，','逆流減水速！']],
side:[[4.5,'順流 14'],[9,'逆流 10'],[13,'10×5＝50',1],[17.5,'順＝船＋水'],[21.5,'逆＝船－水']],
tryQ:'船速 15、水速 3，順流 90 公里要幾小時？',tryA:[[31.5,'90÷18'],[33.5,'5 小時',1]],
stage(t){X.save();rr(220,780,1060,240,20);X.fillStyle='#bfe3f5';X.fill();X.restore();for(let i=0;i<6;i++){const x=260+((t*120+i*180)%1000);arrowA(x,900,x+80,900,'#8fb3d9',4,.1)}const dir=t<8.5?1:-1;const bx=dir>0?300+((t*90)%800):1100-((t*60)%800);X.save();X.translate(bx,860);X.beginPath();X.moveTo(-70,0);X.lineTo(70,0);X.lineTo(50,30);X.lineTo(-50,30);X.closePath();X.fillStyle='#c98b52';X.fill();X.restore();critter(bx,800,.35,'panda',t,'happy');tag(700,700,t<8.5?'順流 12＋2＝14':'逆流 12－2＝10',44,{bg:YEL,col:RED});if(t>12.5)tag(700,1100,'10×5＝50 km',44,{sc:pop(t,12.7)})}});

},
'3-1':()=>{
V=mk({grade:'六下',code:'3-1',unit:'柱體',title:'柱體體積',pal:0,ck:'cat',dt:'底面積×柱高',stageTitle:'小貓的蛋糕',stageSub:'底面一層一層往上疊',
caps:[[0,'梯形柱，','體積多少？'],[4,'底面是梯形：','(7＋13)×6÷2＝60'],[8.5,'一層 60，','疊 4 層高'],[12.5,'60×4','＝240 cm³'],[17,'柱體體積','＝底面積×柱高'],[21,'圓柱也一樣：','半徑×半徑×3.14×高'],[25,'先找兩個全等的底面，','再乘高！'],[29.5,'換你試試：','體積多少？'],[37,'柱體體積，','底面積×柱高！']],
side:[[4.5,'底面積 60'],[13,'60×4＝240',1],[17.5,'底面積×柱高'],[21.5,'圓柱：r×r×3.14×h']],
tryQ:'底面半徑 5、高 10 的圓柱體積？',tryA:[[31.5,'5×5×3.14×10'],[33.5,'785 cm³',1]],
stage(t){const n=t<8.5?1:Math.min(4,1+Math.floor((t-8.5)/.8));for(let k=0;k<n;k++){const oy=1040-k*60;X.save();X.translate(0,oy);tri([[340,0],[860,0],[740,-180*0.5],[480,-180*.5]].map(([x,y])=>[x,y]),['#f7b6c2','#fde1c4','#c9e7b5','#bfe3f5'][k],{border:8,lw:4});X.restore()}if(t>4)tag(1100,760,'底面積 60',40,{sc:pop(t,4.2)});if(t>12.5)tag(1100,900,'60×4＝240',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'3-2':()=>{
V=mk({grade:'六下',code:'3-2',unit:'柱體',title:'複合柱體・空心柱',pal:1,ck:'bear',dt:'大減小',stageTitle:'熊熊的水泥管',stageSub:'空心的部分要扣掉',
caps:[[0,'水泥管：外直徑 12、','內直徑 6、高 15'],[4,'底面是圓環：','大圓減小圓'],[8.5,'(6×6－3×3)×3.14','＝27×3.14'],[12.5,'×高 15：','27×3.14×15'],[16.5,'＝1271.7 cm³',''],[21,'複合柱體：','底面積相加×柱高'],[25,'空心柱：','(大底－小底)×柱高'],[29.5,'換你試試：','體積多少？'],[37,'空心柱，','大底面積減小底面積！']],
side:[[4.5,'圓環＝大圓－小圓'],[9,'27×3.14'],[17,'1271.7 cm³',1],[25.5,'(大底－小底)×高']],
tryQ:'外半徑 5、內半徑 4、高 10 的空心圓柱體積？',tryA:[[31.5,'(25－16)×3.14×10'],[33.5,'282.6 cm³',1]],
stage(t){const cx=560,cy=860;X.beginPath();X.arc(cx,cy,240,0,7);X.fillStyle='#c9c3dc';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();X.beginPath();X.arc(cx,cy,120,0,7);X.fillStyle=t>4?'#fff':'#c9c3dc';X.fill();X.stroke();if(t>4){X.strokeStyle=BLU;X.lineWidth=5;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx+240,cy);X.stroke();X.strokeStyle=RED;X.beginPath();X.moveTo(cx,cy);X.lineTo(cx,cy-120);X.stroke();T('6',cx+180,cy-14,36,BLU,{al:'center'});T('3',cx+24,cy-60,36,RED)}if(t>8.5)tag(1100,780,'(36－9)×3.14',40,{sc:pop(t,8.7)});if(t>16.5)tag(1100,920,'×15＝1271.7',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'3-3':()=>{
V=mk({grade:'六下',code:'3-3',unit:'柱體',title:'柱體表面積',pal:2,ck:'chick',dt:'2 底＋側面',stageTitle:'小雞拆紙盒',stageSub:'側面攤開是長方形',
caps:[[0,'三角柱攤開：','2 個三角形＋側面'],[4,'兩個底面：','16×15÷2×2＝240'],[8.5,'側面是大長方形：','長＝底面周長'],[12.5,'(17＋17＋16)×18','＝900'],[16.5,'240＋900','＝1140 cm²'],[21,'表面積＝','底面積×2＋側面積'],[25,'側面長＝底面周長，','寬＝柱高！'],[29.5,'換你試試：','表面積多少？'],[37,'兩個底＋一個大側面，','就是表面積！']],
side:[[4.5,'兩底 240'],[9,'側長＝底周長'],[13,'側面 900'],[17,'共 1140',1]],
tryQ:'底面半徑 1、高 5 的圓柱表面積？',tryA:[[31.5,'2×3.14＋6.28×5'],[33.5,'37.68',1]],
stage(t){sticker(()=>rr(300,800,800,200,4),t>8.5?'#bfe3f5':'#eef',{border:10,lw:5});X.strokeStyle=INK;X.lineWidth=3;[300+272,300+544].forEach(x=>{X.beginPath();X.moveTo(x,800);X.lineTo(x,1000);X.stroke()});tri([[300+272,800],[300+544,800],[300+408,660]],t>4?'#f27a8a':'#fde1c4');tri([[300+272,1000],[300+544,1000],[300+408,1140]],t>4?'#f27a8a':'#fde1c4');T('17',436,780,32,INK,{al:'center'});T('17',708,780,32,INK,{al:'center'});T('16',986,780,32,INK,{al:'center'});T('18',270,910,32,INK,{al:'center'});if(t>12.5)T('900',700,920,52,'#3b3552',{al:'center'});if(t>16.5)tag(1000,1120,'1140',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'4-1':()=>{
V=mk({grade:'六下',code:'4-1',unit:'基準量與比較量',title:'基準量與比較量',pal:3,ck:'bunny',dt:'當作 1 的量',stageTitle:'兔兔比身高',stageSub:'誰是基準量',
caps:[[0,'伊芙 140 公分，哥哥 175 公分。',''],[4,'哥哥是伊芙的幾倍？','伊芙當作「1」'],[8.5,'伊芙是基準量，','哥哥是比較量。'],[12.5,'比較量÷基準量：','175÷140＝1.25 倍'],[17,'反過來：','基準量×比值＝比較量'],[21,'140×1.25','＝175 ✓'],[25,'「是誰的幾倍」，','「誰」就是基準量！'],[29.5,'換你試試：','幾倍？'],[37,'基準量當作 1，','比較量÷基準量＝比值！']],
side:[[9,'基準量＝當作 1',1],[13,'175÷140＝1.25'],[17.5,'基準量×比值＝比較量']],
tryQ:'弟弟 30 公斤，爸爸 75 公斤，爸爸是弟弟的幾倍？',tryA:[[31.5,'75÷30'],[33.5,'2.5 倍',1]],
stage(t){X.save();rr(300,1060-140*2.6,120,140*2.6,30);X.fillStyle='#f27a8a';X.fill();rr(560,1060-175*2.6,120,175*2.6,30);X.fillStyle='#8fb3d9';X.fill();X.restore();T('伊芙 140',360,1110,34,INK,{al:'center'});T('哥哥 175',620,1110,34,INK,{al:'center'});if(t>8.5){tag(360,640,'基準量 1',32,{sc:pop(t,8.7),bg:YEL});tag(620,560,'比較量',32,{sc:pop(t,9)})}if(t>12.5)tag(1050,780,'175÷140＝1.25',40,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(1050,920,'140×1.25＝175',36,{sc:pop(t,21.2)})}});

},
'4-2':()=>{
V=mk({grade:'六下',code:'4-2',unit:'基準量與比較量',title:'兩量之和・成本加成',pal:0,ck:'pig',dt:'×(1＋幾成)',stageTitle:'小豬賣彩色筆',stageSub:'成本加二成當定價',
caps:[[0,'成本加二成作定價，','定價 360 元。'],[4,'成本當作 1，','加二成：1＋0.2＝1.2'],[8.5,'成本×1.2','＝360'],[12.5,'□×1.2＝360，','□＝360÷1.2'],[16.5,'＝300 元！',''],[21,'兩量之和：','基準量×(1＋倍數)'],[25,'先找基準量，','再列式！'],[29.5,'換你試試：','成本多少？'],[37,'加成：','×(1＋幾成)！']],
side:[[4.5,'1＋0.2＝1.2'],[13,'□＝360÷1.2'],[17,'成本 300',1],[21.5,'基準量×(1＋倍數)']],
tryQ:'成本加三成後定價 650 元，成本多少？',tryA:[[31.5,'650÷1.3'],[33.5,'500 元',1]],
stage(t){const u=600;X.save();rr(300,760,u,100,20);X.fillStyle='#8fb3d9';X.fill();rr(300,920,u,100,20);X.fillStyle='#8fb3d9';X.fill();rr(300+u+8,920,u*.2,100,20);X.fillStyle='#f6a33c';X.fill();X.restore();T(t>16.5?'成本 300':'成本 □',300+u/2,825,40,'#fff',{al:'center'});T('1',300+u/2,985,40,'#fff',{al:'center'});T('0.2',300+u*1.1+8,985,32,'#fff',{al:'center'});T('定價 360',300+u*0.6,1080,40,INK,{al:'center'});if(t>12.5)tag(1150,760,'360÷1.2',44,{sc:pop(t,12.7)});if(t>16.5)tag(1150,880,'＝300 元',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'4-3':()=>{
V=mk({grade:'六下',code:'4-3',unit:'基準量與比較量',title:'兩量之差',pal:1,ck:'owl',dt:'×(倍數－1)',stageTitle:'貓頭鷹比兩數',stageSub:'相差幾份',
caps:[[0,'甲是乙的 4 倍，','相差 186。'],[4,'畫線段：乙 1 份，','甲 4 份'],[8.5,'相差 4－1＝3 份',''],[12.5,'3 份是 186，','1 份＝186÷3'],[16.5,'＝62，','乙是 62！'],[21,'兩量之差：','基準量×(倍數－1)'],[25,'相差幾份，','就除以幾！'],[29.5,'換你試試：','求乙'],[37,'兩量之差，','相差幾份就除幾份！']],
side:[[9,'相差 3 份'],[13,'186÷3'],[17,'乙＝62',1],[21.5,'基準量×(倍數－1)']],
tryQ:'甲是乙的 3 倍，相差 50，乙是多少？',tryA:[[31.5,'50÷(3－1)'],[33.5,'25',1]],
stage(t){const u=180;X.save();for(let i=0;i<4;i++){rr(300+i*u,760,u-8,90,16);X.fillStyle=t>8.5&&i>0?'#f27a8a':'#8fb3d9';X.fill()}rr(300,920,u-8,90,16);X.fillStyle='#8fb3d9';X.fill();X.restore();T('甲',250,815,40,INK,{al:'center'});T('乙',250,975,40,INK,{al:'center'});if(t>8.5){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(300+u,740);X.quadraticCurveTo(300+2.5*u,680,300+4*u-8,740);X.stroke();T('186',300+2.5*u,690,40,RED,{al:'center'})}if(t>16.5)T('62',300+u/2-4,980,44,'#fff',{al:'center'});if(t>12.5)tag(980,1080,'186÷3＝62',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'5-1':()=>{
V=mk({grade:'六下',code:'5-1',unit:'怎樣解題',title:'和差問題・平均問題',pal:2,ck:'cat',dt:'(和－差)÷2',stageTitle:'小貓分牛奶',stageSub:'大小兩杯',
caps:[[0,'兩杯共 700 毫升，','大杯多 120。'],[4,'把多的 120 拿掉…','剩 580'],[8.5,'兩杯一樣多：','580÷2＝290'],[12.5,'小杯 290，','大杯 290＋120＝410'],[17,'小數＝(和－差)÷2',''],[21,'要變一樣多：','給出相差量的一半！'],[25,'120÷2＝60，','大杯倒 60 給小杯。'],[29.5,'換你試試：','各多少？'],[37,'和差問題，','先扣掉差再平分！']],
side:[[4.5,'700－120＝580'],[9,'÷2＝290'],[13,'小 290、大 410',1],[17.5,'小數＝(和－差)÷2']],
tryQ:'兩數和 50、差 10，較小的數？',tryA:[[31.5,'(50－10)÷2'],[33.5,'20',1]],
stage(t){const cup=(x,h,c)=>{sticker(()=>{X.beginPath();X.moveTo(x-90,700);X.lineTo(x+90,700);X.lineTo(x+70,1060);X.lineTo(x-70,1060);X.closePath()},'#fff',{border:10,lw:5});X.save();X.beginPath();X.moveTo(x-90+20*(1-h)*0,1060-360*h);X.lineTo(x+90,1060-360*h);X.lineTo(x+70,1060);X.lineTo(x-70,1060);X.closePath();X.fillStyle=c;X.fill();X.restore()};cup(420,410/450,'#f6d58a');cup(800,290/450,'#f6d58a');if(t>4){X.save();X.fillStyle='rgba(242,122,138,.6)';X.fillRect(335,1060-360*410/450,170,360*120/450);X.restore();T('120',420,700-20,40,RED,{al:'center'})}if(t>8.5){T('290',420,1030,40,INK,{al:'center'});T('290',800,1030,40,INK,{al:'center'})}if(t>12.5)tag(1150,860,'(700－120)÷2',38,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'5-2':()=>{
V=mk({grade:'六下',code:'5-2',unit:'怎樣解題',title:'年齡問題',pal:3,ck:'bear',dt:'年齡差不變',stageTitle:'熊熊和爺爺',stageSub:'差永遠不變',
caps:[[0,'爺爺 64 歲、小惠 8 歲，','幾年後爺爺是小惠的 5 倍？'],[4,'年齡差：64－8','＝56，永遠不變！'],[8.5,'5 倍時：差＝4 份',''],[12.5,'1 份＝56÷4','＝14 歲'],[16.5,'小惠 14 歲時：','14－8＝6 年後！'],[21,'驗算：爺爺 70，','70÷14＝5 ✓'],[25,'差÷(倍數－1)','＝小的年齡'],[29.5,'換你試試：','幾年後？'],[37,'年齡差不變，','是解題關鍵！']],
side:[[4.5,'差 56 不變',1],[9,'差＝4 份'],[13,'1 份＝14'],[17,'6 年後']],
tryQ:'媽媽 36 歲、我 6 歲，幾年後媽媽是我的 3 倍？',tryA:[[31.5,'30÷2＝15'],[33.5,'9 年後',1]],
stage(t){const u=140;X.save();for(let i=0;i<5;i++){rr(300+i*u,760,u-8,90,16);X.fillStyle=t>8.5&&i>0?'#f6a33c':'#8fb3d9';X.fill()}rr(300,920,u-8,90,16);X.fillStyle='#8fb3d9';X.fill();X.restore();T('爺爺',240,815,34,INK,{al:'center'});T('小惠',240,975,34,INK,{al:'center'});if(t>8.5){T('差 56＝4 份',300+3*u,720,40,RED,{al:'center'})}if(t>12.5)T('14',300+u/2-4,980,44,'#fff',{al:'center'});if(t>16.5)tag(980,1080,'14－8＝6 年',44,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'5-3':()=>{
V=mk({grade:'六下',code:'5-3',unit:'怎樣解題',title:'雞兔同籠（假設法）',pal:0,ck:'chick',dt:'假設全部一樣',stageTitle:'小雞買點心',stageSub:'先假設全部是雞排',
caps:[[0,'雞排 32 元、薯條 26 元，','共 11 份 310 元。'],[4,'假設全部是雞排：','32×11＝352'],[8.5,'多算了：','352－310＝42'],[12.5,'一份雞排換薯條，','少 32－26＝6 元'],[16.5,'42÷6＝7，','薯條 7 份！'],[21,'雞排 11－7','＝4 份'],[25,'驗算：4×32＋7×26','＝310 ✓'],[29.5,'換你試試：','各幾份？'],[37,'先假設全部一樣，','再看差多少換幾份！']],
side:[[4.5,'全雞排 352'],[9,'多 42'],[13,'每換一份差 6'],[17,'薯條 7、雞排 4',1]],
tryQ:'雞兔共 10 隻，腳 28 隻，兔有幾隻？',tryA:[[31.5,'全雞 20 腳，差 8'],[33.5,'8÷2＝4 隻',1]],
stage(t){const k=t<16.5?0:7;for(let i=0;i<11;i++){const fry=i>=11-k;const x=260+i*92;X.save();rr(x,780,80,100,16);X.fillStyle=fry?'#ffd84d':'#c98b52';X.fill();X.restore();T(fry?'薯':'雞',x+40,845,32,'#fff',{al:'center'})}if(t>4)tag(500,1000,'32×11＝352',40,{sc:pop(t,4.2)});if(t>8.5)tag(900,1000,'多 42',40,{sc:pop(t,8.7),col:RED});if(t>16.5)tag(700,1120,'42÷6＝7',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'5-4':()=>{
V=mk({grade:'六下',code:'5-4',unit:'怎樣解題',title:'組合問題',pal:1,ck:'mouse',dt:'相加、相乘',stageTitle:'小鼠排數字',stageSub:'選一種加、搭配乘',
caps:[[0,'用 0、2、3、4、6、9 排二位奇數，','數字不重複。'],[4,'個位要奇數：','3 或 9，2 種'],[8.5,'十位：不能 0，','也不能和個位一樣'],[12.5,'剩 4 種可選！',''],[16.5,'2×4','＝8 個！'],[21,'選一種：相加；','搭配：相乘'],[25,'不可重複，','每次少一個選擇！'],[29.5,'換你試試：','有幾種？'],[37,'先排有限制的位，','再相乘！']],
side:[[4.5,'個位 2 種'],[13,'十位 4 種'],[17,'2×4＝8',1],[21.5,'搭配：相乘']],
tryQ:'3 件上衣、4 條褲子，有幾種穿法？',tryA:[[31.5,'3×4'],[33.5,'12 種',1]],
stage(t){chips(300,720,[0,2,3,4,6,9],t,.3,{gap:130,fs:48,r:50,hl:v=>t>4&&(v===3||v===9)});X.save();rr(420,860,180,200,24);X.fillStyle='#bfe3f5';X.fill();rr(640,860,180,200,24);X.fillStyle=t>4?'#f7b6c2':'#fff';X.fill();X.restore();T('十位',510,1100,32,MUT,{al:'center'});T('個位',730,1100,32,MUT,{al:'center'});if(t>4)T('2 種',730,980,44,RED,{al:'center'});if(t>12.5)T('4 種',510,980,44,BLU,{al:'center'});if(t>16.5)tag(1100,960,'2×4＝8',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'6-1':()=>{
V=mk({grade:'六下',code:'6-1',unit:'圓形圖',title:'圓形百分圖',pal:2,ck:'panda',dt:'合起來 100%',stageTitle:'熊貓畫圓形圖',stageSub:'各部分的百分率',
caps:[[0,'圓形百分圖：','整個圓是 100%'],[4,'135÷360','＝0.375'],[8.5,'＝37.5%',''],[12.5,'部分÷全部，','化成百分率。'],[17,'各部分加起來','剛好 100%！'],[21,'圓周分成 100 格，','一格 1%'],[25,'看扇形大小，','就知道佔多少！'],[29.5,'換你試試：','百分率多少？'],[37,'圓形百分圖，','全部是 100%！']],
side:[[4.5,'135÷360＝0.375'],[9,'＝37.5%',1],[17.5,'合計 100%']],
tryQ:'90÷360 用百分率表示？',tryA:[[31.5,'0.25'],[33.5,'25%',1]],
stage(t){const cx=560,cy=880,r=240;const P=[[.375,'#f27a8a','37.5%'],[.25,'#8fb3d9','25%'],[.2,'#9ad08a','20%'],[.175,'#ffd84d','17.5%']];let a=-Math.PI/2;P.forEach(([p,c,l],i)=>{const k=i===0?1:(t>17?1:0);if(!k&&i>0){return}const a1=a+p*Math.PI*2;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,a,a1);X.closePath();X.fillStyle=c;X.fill();X.strokeStyle='#fff';X.lineWidth=4;X.stroke();if(t>(i?17:8.5)){const m=(a+a1)/2;T(l,cx+Math.cos(m)*r*.62,cy+Math.sin(m)*r*.62+14,36,INK,{al:'center'})}a=a1});X.beginPath();X.arc(cx,cy,r,0,7);X.strokeStyle=INK;X.lineWidth=4;X.stroke();if(t>17)tag(1100,880,'合計 100%',44,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'6-2':()=>{
V=mk({grade:'六下',code:'6-2',unit:'圓形圖',title:'圓形圖圓心角',pal:3,ck:'pig',dt:'360°×比率',stageTitle:'小豬的火鍋店',stageSub:'百分率換成圓心角',
caps:[[0,'進貨 720 包肉，','牛肉 288 包。'],[4,'牛肉比率：288÷720','＝40%'],[8.5,'圓心角＝360°×比率',''],[12.5,'360×0.4','＝144°'],[17,'豬肉 25%：','360×0.25＝90°'],[21,'所有圓心角','加起來 360°！'],[25,'先算比率，','再乘 360！'],[29.5,'換你試試：','圓心角幾度？'],[37,'圓心角，','360°×比率！']],
side:[[4.5,'40%'],[9,'圓心角＝360°×比率',1],[13,'144°'],[17.5,'25%＝90°']],
tryQ:'佔 30% 的部分，圓心角是幾度？',tryA:[[31.5,'360×0.3'],[33.5,'108°',1]],
stage(t){const cx=560,cy=880,r=240;X.beginPath();X.arc(cx,cy,r,0,7);X.fillStyle='#fde1c4';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();const a0=-Math.PI/2;if(t>4)sector(cx,cy,r,a0,a0+.4*Math.PI*2,'#f27a8a');if(t>17)sector(cx,cy,r,a0+.4*Math.PI*2,a0+.65*Math.PI*2,'#8fb3d9');if(t>12.5){angleAt(cx,cy,-(a0),-(a0+.4*Math.PI*2),60,{col:RED});tag(1100,800,'144°',52,{sc:pop(t,12.7),bg:YEL,col:RED})}if(t>17)tag(1100,940,'豬 90°',40,{sc:pop(t,17.2)})}});

},
'6-3':()=>{
V=mk({grade:'六下',code:'6-3',unit:'圓形圖',title:'知道全部求部分',pal:0,ck:'frog',dt:'總量×比率',stageTitle:'青蛙調查血型',stageSub:'從圓形圖找人數',
caps:[[0,'全班 20 人：A 型 90°、','AB 型 36°、B 型 20%'],[4,'圓心角換百分率：','90°＝25%，36°＝10%'],[8.5,'O 型：100%－25%－10%－20%','＝45%'],[12.5,'人數＝總量×比率：','20×45%'],[16.5,'＝9 人！',''],[21,'先統一成百分率，','再乘總量。'],[25,'部分量＝','全部量×比率'],[29.5,'換你試試：','幾人？'],[37,'知道全部，','總量×比率求部分！']],
side:[[4.5,'90°＝25%、36°＝10%'],[9,'O 型 45%'],[13,'20×45%'],[17,'9 人',1]],
tryQ:'全校 400 人，喜歡籃球佔 15%，有幾人？',tryA:[[31.5,'400×0.15'],[33.5,'60 人',1]],
stage(t){const cx=560,cy=880,r=240;const P=[[.25,'#f27a8a','A'],[.1,'#8fb3d9','AB'],[.2,'#9ad08a','B'],[.45,'#ffd84d','O']];let a=-Math.PI/2;P.forEach(([p,c,l],i)=>{const a1=a+p*Math.PI*2;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r,a,a1);X.closePath();X.fillStyle=i===3&&t<8.5?'#eee':c;X.fill();X.strokeStyle='#fff';X.lineWidth=4;X.stroke();const m=(a+a1)/2;T(l+(t>4||i===2?' '+Math.round(p*100)+'%':''),cx+Math.cos(m)*r*.62,cy+Math.sin(m)*r*.62+14,32,INK,{al:'center'});a=a1});if(t>12.5)tag(1100,800,'20×45%',44,{sc:pop(t,12.7)});if(t>16.5)tag(1100,930,'＝9 人',52,{sc:pop(t,16.7),bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
