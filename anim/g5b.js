(window.ANIM_PACK=window.ANIM_PACK||{}).g5b=(()=>{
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
V=mk({grade:'五下',code:'1-1',unit:'體積',title:'積木體積',pal:0,ck:'bear',dt:'長×寬×高',stageTitle:'熊熊疊積木',stageSub:'一層幾個 × 幾層',
caps:[[0,'這堆積木，','體積是多少？'],[4,'先數一層：','4×3＝12 個'],[8.5,'疊了 4 層：','12×4＝48'],[12.5,'體積 48 立方公分！','長×寬×高'],[17,'反過來：體積 135，','長 9、寬 5，高？'],[21,'135÷(9×5)','＝135÷45＝3'],[25,'已知體積，','可以反推邊長！'],[29.5,'換你試試：','體積多少？'],[37,'一層×層數，','就是體積！']],
side:[[4.5,'一層 4×3＝12'],[9,'12×4＝48 cm³',1],[13,'長×寬×高'],[21.5,'135÷45＝3']],
tryQ:'長 6、寬 5、高 4 公分的長方體，體積多少？',tryA:[[31.5,'6×5×4'],[33.5,'120 cm³',1]],
stage(t){const s=64,ox=420,oy=1040;const iso=(c,r,h)=>[ox+c*s+r*s*.5,oy-h*s-r*s*.45];const L=t<17?4:0;let k=0;const n=t<4?12:t<8.5?12:48;for(let h=0;h<(t<8.5?1:L);h++)for(let r=2;r>=0;r--)for(let c=0;c<4;c++){const [x,y]=iso(c,r,h);if(t>8.5&&pop(t,8.7+h*.4)<=0)continue;cube3(x,y-s,s,['#8fb3d9','#f27a8a','#9ad08a','#f6a33c'][h])}
 if(t>4&&t<17)tag(1100,700,t<8.5?'4×3＝12':'12×4＝48',44,{sc:pop(t,t<8.5?4.2:8.7),bg:YEL,col:RED});if(t>17){sticker(()=>rr(380,760,540,300,6),'#bfe3f5',{border:12,lw:5});T('9',650,1110,40,INK,{al:'center'});T('5',960,1000,40,INK);T('？',340,920,44,RED,{al:'center'});if(t>21)tag(1100,760,'135÷45＝3',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'1-2':()=>{
V=mk({grade:'五下',code:'1-2',unit:'體積',title:'1 立方公尺',pal:1,ck:'panda',dt:'1 m³',stageTitle:'熊貓的大箱子',stageSub:'邊長 1 公尺的正方體',
caps:[[0,'邊長 1 公尺的正方體，','體積是 1 立方公尺。'],[4,'1 公尺＝100 公分，','一排 100 個 1 cm³'],[8.5,'一層 100×100','＝10000 個'],[12.5,'疊 100 層：','1,000,000 個！'],[17,'1 m³','＝1,000,000 cm³'],[21,'儲藏室 3m×5m×2m：','體積 30 m³'],[25,'單位要先統一，','再相乘！'],[29.5,'換你試試：','換算看看'],[37,'1 立方公尺，','是一百萬立方公分！']],
side:[[4.5,'1 m＝100 cm'],[9,'一層 10000 個'],[17.5,'1 m³＝1,000,000 cm³',1],[21.5,'3×5×2＝30 m³']],
tryQ:'2 立方公尺＝幾立方公分？',tryA:[[31.5,'2×1,000,000'],[33.5,'2,000,000 cm³',1]],
stage(t){cube3(400,720,360,'#bfe3f5');T('1 公尺',580,1140,40,INK,{al:'center'});if(t>4){X.save();X.strokeStyle='rgba(59,53,82,.25)';X.lineWidth=1;for(let i=1;i<20;i++){X.beginPath();X.moveTo(400+i*18,720);X.lineTo(400+i*18,1080);X.stroke();if(t>8.5){X.beginPath();X.moveTo(400,720+i*18);X.lineTo(760,720+i*18);X.stroke()}}X.restore()}
 if(t>8.5)tag(1100,720,'100×100',40,{sc:pop(t,8.7)});if(t>12.5)tag(1100,840,'×100 層',40,{sc:pop(t,12.7)});if(t>17)tag(1100,980,'＝1,000,000 cm³',40,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'1-3':()=>{
V=mk({grade:'五下',code:'1-3',unit:'體積',title:'簡單複合形體',pal:2,ck:'owl',dt:'切割或填補',stageTitle:'貓頭鷹的蛋糕',stageSub:'分開算再相加',
caps:[[0,'下層長方體，','上面疊一個正方體。'],[4,'下層：16×8×4','＝512'],[8.5,'上層：6×6×6','＝216'],[12.5,'512＋216','＝728 cm³！'],[17,'凹進去的形體呢？','先補成完整的！'],[21,'完整的體積','減掉補上的部分。'],[25,'切割相加，','填補扣除！'],[29.5,'換你試試：','體積多少？'],[37,'複合形體，','切開算或補起來扣！']],
side:[[4.5,'下層 512'],[9,'上層 216'],[13,'512＋216＝728',1],[21.5,'填補後扣除']],
tryQ:'10×10×10 的正方體挖掉 2×2×10 的長條，剩多少？',tryA:[[31.5,'1000－40'],[33.5,'960 cm³',1]],
stage(t){X.save();const sx=36,ox=280,oy=1100;const box=(L,W,H,x,y,c)=>{X.fillStyle=c;X.fillRect(x,y-H*sx,L*sx,H*sx);X.fillStyle='rgba(255,255,255,.5)';X.beginPath();X.moveTo(x,y-H*sx);X.lineTo(x+W*sx*.6,y-H*sx-W*sx*.45);X.lineTo(x+L*sx+W*sx*.6,y-H*sx-W*sx*.45);X.lineTo(x+L*sx,y-H*sx);X.fill();X.fillStyle='rgba(0,0,0,.15)';X.beginPath();X.moveTo(x+L*sx,y-H*sx);X.lineTo(x+L*sx+W*sx*.6,y-H*sx-W*sx*.45);X.lineTo(x+L*sx+W*sx*.6,y-W*sx*.45);X.lineTo(x+L*sx,y);X.fill();X.strokeStyle=INK;X.lineWidth=3;X.strokeRect(x,y-H*sx,L*sx,H*sx)};
 box(16,8,4,ox,oy,t>4?'#8fb3d9':'#fde1c4');box(6,6,6,ox+5*sx+(t>8.5&&t<12.5?0:0),oy-4*sx-(t>8.5&&t<12.5?30:0),t>8.5?'#f27a8a':'#fde1c4');X.restore();T('16',ox+8*sx,oy+46,36,INK,{al:'center'});
 if(t>4)tag(1130,720,'512',44,{sc:pop(t,4.2),bg:'#bfe3f5'});if(t>8.5)tag(1130,840,'216',44,{sc:pop(t,8.7),bg:'#f7b6c2'});if(t>12.5)tag(1130,980,'＝728 cm³',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'10-1':()=>{
V=mk({grade:'五下',code:'10-1',unit:'生活中的大單位',title:'公里和公尺',pal:1,ck:'frog',dt:'1 km＝1000 m',stageTitle:'青蛙去旅行',stageSub:'小數點移 3 位',
caps:[[0,'1 公里','＝1000 公尺'],[4,'2566 公尺＝？公里，','÷1000'],[8.5,'小數點往左移 3 位：','2.566 公里'],[12.5,'7.24 公里＝？公尺，','×1000'],[16.5,'小數點往右移 3 位：','7240 公尺'],[21,'位數不夠，','補 0！'],[25,'公尺換公里除，','公里換公尺乘！'],[29.5,'換你試試：','換算看看'],[37,'1 公里＝1000 公尺，','移 3 位！']],
side:[[1,'1 km＝1000 m',1],[9,'2566 m＝2.566 km'],[17,'7.24 km＝7240 m']],
tryQ:'850 公尺＝幾公里？',tryA:[[31.5,'850÷1000'],[33.5,'0.85 公里',1]],
stage(t){const s=t<12.5?(t<8.5?'2566':'2.566'):(t<16.5?'7.24':'7240');const fs=120;T(s,700,880,fs,INK,{al:'center'});T(t<12.5?(t<8.5?'公尺':'公里'):(t<16.5?'公里':'公尺'),700,1000,48,MUT,{al:'center'});if((t>4&&t<8.5)||(t>12.5&&t<16.5)){const l=t<8.5;for(let i=0;i<3;i++)arrowA(l?780-i*70:640+i*70,760,l?710-i*70:710+i*70,760,RED,5,.4);tag(700,660,l?'÷1000':'×1000',44,{bg:YEL,col:RED})}}});

},
'10-2':()=>{
V=mk({grade:'五下',code:'10-2',unit:'生活中的大單位',title:'公噸和公斤',pal:2,ck:'panda',dt:'1 t＝1000 kg',stageTitle:'熊貓秤卡車',stageSub:'和公里公尺一樣換',
caps:[[0,'1 公噸','＝1000 公斤'],[4,'1850 公斤＝？公噸，','÷1000'],[8.5,'＝1.85 公噸',''],[12.5,'6.075 公噸＝？公斤，','×1000'],[16.5,'＝6075 公斤',''],[21,'卡車載重 3.5 公噸，','是 3500 公斤！'],[25,'換法和','公里公尺一樣！'],[29.5,'換你試試：','換算看看'],[37,'1 公噸＝1000 公斤！','']],
side:[[1,'1 t＝1000 kg',1],[9,'1850 kg＝1.85 t'],[17,'6.075 t＝6075 kg'],[21.5,'3.5 t＝3500 kg']],
tryQ:'4200 公斤＝幾公噸？',tryA:[[31.5,'4200÷1000'],[33.5,'4.2 公噸',1]],
stage(t){X.save();rr(300,820,600,200,30);X.fillStyle='#f6a33c';X.fill();rr(900,880,200,140,24);X.fillStyle='#8fb3d9';X.fill();X.restore();[420,780,1000].forEach(x=>{X.beginPath();X.arc(x,1040,50,0,7);X.fillStyle=INK;X.fill()});const lab=t<4?'1 公噸':t<12.5?(t<8.5?'1850 kg':'1.85 t'):t<21?(t<16.5?'6.075 t':'6075 kg'):'3.5 t＝3500 kg';tag(600,920,lab,48,{bg:'#fff'});if(t>8.5&&t<12.5||t>16.5)T('✓',1000,760,60,'#2e9e5b',{al:'center'})}});

},
'10-3':()=>{
V=mk({grade:'五下',code:'10-3',unit:'生活中的大單位',title:'公畝、公頃、平方公里',pal:3,ck:'bunny',dt:'每級 100 倍',stageTitle:'兔兔量農場',stageSub:'面積的大單位',
caps:[[0,'邊長 10 公尺的正方形：','100 m²＝1 公畝'],[4,'邊長 100 公尺：','10000 m²＝1 公頃'],[8.5,'邊長 1 公里：','1 平方公里＝100 公頃'],[12.5,'每一級，','差 100 倍！'],[17,'1850 m²＝？公頃，','÷10000＝0.185'],[21,'84 公畝＝？平方公里，','÷10000＝0.0084'],[25,'先找差幾級，','每級 100 倍！'],[29.5,'換你試試：','換算看看'],[37,'m²→公畝→公頃→km²，','每級 100 倍！']],
side:[[1,'1 公畝＝100 m²'],[4.5,'1 公頃＝100 公畝'],[9,'1 km²＝100 公頃'],[13,'每級 100 倍',1],[17.5,'1850 m²＝0.185 公頃']],
tryQ:'3 公頃＝幾平方公尺？',tryA:[[31.5,'3×10000'],[33.5,'30000 m²',1]],
stage(t){const L=[['m²',90,'#f7b6c2'],['公畝',150,'#fde1c4'],['公頃',220,'#c9e7b5'],['km²',300,'#bfe3f5']];let x=200;L.forEach(([s,w,c],i)=>{const k=pop(t,.3+i*2.5);if(k<=0){x+=w+80;return}X.save();X.translate(x+w/2,1020);X.scale(k,k);rr(-w/2,-w,w,w,10);X.fillStyle=c;X.fill();X.restore();T(s,x+w/2,1080,36,INK,{al:'center'});if(i<3&&t>12.5)T('×100',x+w+40,880,30,RED,{al:'center'});x+=w+80});if(t>17)tag(700,700,t<21?'1850 m²＝0.185 公頃':'84 公畝＝0.0084 km²',40,{sc:pop(t,t<21?17.2:21.2),bg:YEL,col:RED})}});

},
'2-1':()=>{
V=mk({grade:'五下',code:'2-1',unit:'分數的乘法',title:'整數的分數倍',pal:3,ck:'cat',dt:'32×5/8',stageTitle:'小貓分魚乾',stageSub:'先除分母、再乘分子',
caps:[[0,'32 條魚乾的 5/8，','是多少？'],[4,'分成 8 份：','32÷8＝4'],[8.5,'取 5 份：','4×5＝20'],[12.5,'也可以先乘分子：','32×5÷8＝20'],[16.5,'兩種方法','結果一樣！'],[21,'除不盡時：7×2/3','＝7×2÷3＝14/3'],[25,'先乘分子再除分母，','寫成分數！'],[29.5,'換你試試：','算算看'],[37,'整數×分數，','先乘分子再除分母！']],
side:[[4.5,'32÷8＝4'],[9,'4×5＝20'],[13,'32×5÷8＝20'],[17,'兩種一樣',1],[21.5,'7×2/3＝14/3']],
tryQ:'45×7/9＝？',tryA:[[31.5,'45÷9×7'],[33.5,'35',1]],
stage(t){const n=32;for(let i=0;i<n;i++){const g=Math.floor(i/4),c=i%4;const x=280+g*110+(c%2)*44,y=720+Math.floor(c/2)*60;X.save();X.translate(x,y);X.fillStyle=t>8.5&&g<5?'#f6a33c':'#c9c3dc';X.beginPath();X.ellipse(0,0,20,12,0,0,7);X.fill();X.beginPath();X.moveTo(18,0);X.lineTo(30,-10);X.lineTo(30,10);X.fill();X.restore()}
 if(t>4)for(let g=0;g<8;g++){X.save();rr(252+g*110,680,98,140,18);X.strokeStyle=t>8.5&&g<5?RED:'rgba(59,53,82,.3)';X.lineWidth=4;X.stroke();X.restore()}if(t>4&&t<12.5)tag(700,960,t<8.5?'32÷8＝4':'4×5＝20',48,{sc:pop(t,t<8.5?4.2:8.7),bg:YEL,col:RED});if(t>12.5&&t<21)tag(700,960,'32×5÷8＝20',48,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(700,960,'7×2÷3＝14/3',48,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'2-2':()=>{
V=mk({grade:'五下',code:'2-2',unit:'分數的乘法',title:'帶分數與分數×分數',pal:0,ck:'bunny',dt:'面積模型',stageTitle:'兔兔織圍巾',stageSub:'拆開算、畫面積',
caps:[[0,'每天織 1 3/8 公尺，','一星期織多少？'],[4,'拆開：7×1＋7×3/8','分配律'],[8.5,'7＋21/8','＝9 5/8 公尺！'],[12.5,'分數×分數？','2/3×3/4'],[16.5,'畫面積：橫切 3 份取 2，','直切 4 份取 3'],[21,'重疊 6 格，','共 12 格 → 6/12'],[25,'分子×分子、分母×分母：','＝6/12＝1/2'],[29.5,'換你試試：','算算看'],[37,'分數×分數，','分子乘分子、分母乘分母！']],
side:[[4.5,'7×1＋7×3/8'],[9,'＝9 5/8'],[21.5,'重疊 6/12'],[25.5,'分子×分子、分母×分母',1]],
tryQ:'3/5×2/7＝？',tryA:[[31.5,'3×2＝6，5×7＝35'],[33.5,'6/35',1]],
stage(t){if(t<12.5){eq(700,800,['7','×','1 3/8'],64,.5,t,.3,{al:'center'});if(t>4)eq(700,940,['7×1','＋','7×3/8'],52,4.2,t,.3,{al:'center'});if(t>8.5)tag(700,1080,'＝9 5/8',56,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const x0=400,y0=680,W=480,H=420;X.save();rr(x0,y0,W,H,8);X.fillStyle='#fff';X.fill();X.restore();if(t>16.5){X.fillStyle='rgba(143,179,217,.5)';X.fillRect(x0,y0,W,H*2/3)}if(t>18.5){X.fillStyle='rgba(242,122,138,.5)';X.fillRect(x0,y0,W*3/4,H)}X.strokeStyle=INK;X.lineWidth=3;for(let i=1;i<4;i++){if(t>18.5){X.beginPath();X.moveTo(x0+i*W/4,y0);X.lineTo(x0+i*W/4,y0+H);X.stroke()}}for(let j=1;j<3;j++){if(t>16.5){X.beginPath();X.moveTo(x0,y0+j*H/3);X.lineTo(x0+W,y0+j*H/3);X.stroke()}}X.lineWidth=5;X.strokeRect(x0,y0,W,H);if(t>21)tag(1130,820,'6/12',48,{sc:pop(t,21.2)});if(t>25)tag(1130,960,'＝1/2',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'2-3':()=>{
V=mk({grade:'五下',code:'2-3',unit:'分數的乘法',title:'被乘數、乘數和積的關係',pal:1,ck:'frog',dt:'乘數＞1？',stageTitle:'青蛙變變變',stageSub:'乘數決定變大還是變小',
caps:[[0,'7/8×3/4，','比 7/8 大還是小？'],[4,'乘數 3/4 小於 1，','積變小！'],[8.5,'7/8×3/4＜7/8',''],[12.5,'乘數＞1，','積變大。'],[16.5,'乘數＝1，','積不變。'],[21,'不用算，','看乘數就知道！'],[25,'乘數＜1 變小、','＝1 不變、＞1 變大'],[29.5,'換你試試：','填 ＞、＜、＝'],[37,'看乘數和 1 比，','就知道積的大小！']],
side:[[4.5,'乘數＜1：變小',1],[13,'乘數＞1：變大'],[17,'乘數＝1：不變'],[9,'7/8×3/4＜7/8']],
tryQ:'5/6×1 1/2 □ 5/6',tryA:[[31.5,'乘數 1 1/2＞1'],[33.5,'＞',1]],
stage(t){const base=500;const m=t<12.5?.75:t<16.5?1.5:1;fbar(260,760,600,100,8,7,'#8fb3d9');T('7/8',920,820,44,INK,{al:'center'});const w=600*7/8*m;X.save();rr(260,920,w,100,20);X.fillStyle=m<1?'#f27a8a':m>1?'#9ad08a':'#ffd84d';X.fill();X.restore();T('×'+(t<12.5?'3/4':t<16.5?'1 1/2':'1'),260+w+30,985,40,RED);
 const lab=t<12.5?'變小 ＜':t<16.5?'變大 ＞':'不變 ＝';if(t>4)tag(700,1120,lab,48,{sc:pop(t,t<12.5?4.2:t<16.5?12.7:16.7),bg:YEL,col:RED})}});

},
'2-4':()=>{
V=mk({grade:'五下',code:'2-4',unit:'分數的乘法',title:'分數÷整數',pal:2,ck:'mouse',dt:'÷5＝×1/5',stageTitle:'小鼠分起司',stageSub:'除以整數＝乘以它的倒數',
caps:[[0,'3/4 塊起司，','平分給 3 隻小鼠。'],[4,'3/4÷3','每隻多少？'],[8.5,'平分成 3 份，','就是取 1/3！'],[12.5,'3/4×1/3','＝3/12＝1/4'],[17,'■÷5＝■×1/5','除以整數＝乘以倒數'],[21,'1 7/11÷3：','先化假分數 18/11'],[25,'18/11×1/3','＝6/11'],[29.5,'換你試試：','算算看'],[37,'分數÷整數，','乘以整數的倒數！']],
side:[[9,'÷3＝×1/3'],[13,'3/4×1/3＝1/4'],[17.5,'除以整數＝乘以倒數',1],[25.5,'＝6/11']],
tryQ:'4/5÷2＝？',tryA:[[31.5,'4/5×1/2'],[33.5,'2/5',1]],
stage(t){fbar(260,760,880,140,4,3,'#ffd84d');if(t>8.5){X.strokeStyle=RED;X.lineWidth=5;for(let i=1;i<3;i++){X.beginPath();X.moveTo(260,760+i*140/3);X.lineTo(260+880*3/4,760+i*140/3);X.stroke()}X.save();X.fillStyle='rgba(242,122,138,.5)';X.fillRect(260,760,880*3/4,140/3);X.restore()}if(t>12.5)tag(700,1020,'3/4×1/3＝1/4',48,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(700,1140,'18/11×1/3＝6/11',40,{sc:pop(t,25.2)})}});

},
'3-1':()=>{
V=mk({grade:'五下',code:'3-1',unit:'容積',title:'容積與單位換算',pal:3,ck:'pig',dt:'1 mL＝1 cm³',stageTitle:'小豬裝果汁',stageSub:'容器裡能裝多少',
caps:[[0,'容器裡面能裝多少，','叫做容積。'],[4,'1 立方公分的空間，','裝 1 毫升的水。'],[8.5,'1 mL＝1 cm³','＝1 cc'],[12.5,'1 公升＝1000 毫升','＝1000 cm³'],[17,'內部 30×30×30 的容器：','27000 cm³'],[21,'27000 mL','＝27 公升！'],[25,'容積要用','內部的長、寬、高！'],[29.5,'換你試試：','換算看看'],[37,'1 毫升就是','1 立方公分！']],
side:[[9,'1 mL＝1 cm³',1],[13,'1 L＝1000 mL'],[17.5,'30×30×30＝27000'],[21.5,'＝27 L']],
tryQ:'內部長 20、寬 10、高 15 公分的容器，容積幾公升？',tryA:[[31.5,'3000 cm³'],[33.5,'3 公升',1]],
stage(t){if(t<17){cube3(380,820,120,'#bfe3f5');T('1 cm³',440,990,36,INK,{al:'center'});if(t>4){X.save();X.fillStyle='rgba(143,179,217,.8)';X.fillRect(385,870,110,65);X.restore()}if(t>8.5)tag(800,860,'＝1 mL',48,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>12.5)tag(800,1000,'1 L＝1000 mL',40,{sc:pop(t,12.7)})}
 else{cube3(380,700,340,'rgba(191,227,245,.6)');X.save();X.fillStyle='rgba(143,179,217,.8)';X.fillRect(385,760,330,275);X.restore();T('30',550,1100,40,INK,{al:'center'});if(t>17)tag(1100,760,'27000 cm³',44,{sc:pop(t,17.2)});if(t>21)tag(1100,900,'＝27 L',52,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'3-2':()=>{
V=mk({grade:'五下',code:'3-2',unit:'容積',title:'內部容積計算',pal:0,ck:'fox',dt:'扣厚度',stageTitle:'狐狸量水箱',stageSub:'外部尺寸扣掉厚度',
caps:[[0,'厚 2 公分的有蓋箱子，','外部 44×34×32'],[4,'長：兩邊都有板子，','44－2×2＝40'],[8.5,'寬：34－2×2','＝30'],[12.5,'有蓋，高也扣 2 次：','32－2×2＝28'],[16.5,'內部 40×30×28','＝33600 cm³'],[21,'無蓋的話，','高只扣 1 次！'],[25,'長寬扣 2 次厚度，','高看有沒有蓋！'],[29.5,'換你試試：','內部容積？'],[37,'容積用內部尺寸，','記得扣厚度！']],
side:[[4.5,'長 44－4＝40'],[9,'寬 34－4＝30'],[13,'高 32－4＝28'],[17,'40×30×28＝33600',1],[21.5,'無蓋：高扣 1 次']],
tryQ:'厚 1 公分的無蓋箱子，外部 12×12×11，內部容積？',tryA:[[31.5,'10×10×10'],[33.5,'1000 cm³',1]],
stage(t){const x=340,y=700,w=640,h=400,th=40;sticker(()=>rr(x,y,w,h,6),'#c98b52',{border:12,lw:5});X.save();rr(x+th,y+th,w-2*th,h-2*th,4);X.fillStyle='#bfe3f5';X.fill();X.restore();
 if(t>4){arrowA(x,y+h+50,x+th,y+h+50,RED,4,0);arrowA(x+w,y+h+50,x+w-th,y+h+50,RED,4,0);T('2',x+th/2,y+h+100,32,RED,{al:'center'});T('2',x+w-th/2,y+h+100,32,RED,{al:'center'});T('40',x+w/2,y+h+70,40,BLU,{al:'center'})}if(t>12.5){T('28',x+w+40,y+h/2,40,BLU);}if(t>16.5)tag(700,640,'40×30×28＝33600',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'3-3':()=>{
V=mk({grade:'五下',code:'3-3',unit:'容積',title:'水深問題',pal:1,ck:'chick',dt:'水位上升',stageTitle:'小雞丟彈珠',stageSub:'水上升多少，就是物體體積',
caps:[[0,'水缸內部 55×50，','水深 10 公分。'],[4,'放入彈珠，','水位升到 15 公分！'],[8.5,'上升 5 公分，','多出來的水就是彈珠體積。'],[12.5,'55×50×5','＝13750 cm³'],[17,'物體體積','＝長×寬×上升高度'],[21,'反過來：已知體積，','可以求上升多少！'],[25,'水位變化×底面積','＝物體體積'],[29.5,'換你試試：','上升多少？'],[37,'水升多少，','就是物體多大！']],
side:[[9,'上升 5 公分'],[13,'55×50×5＝13750'],[17.5,'底面積×上升高度',1]],
tryQ:'底面 20×10 的水缸，放入 600 cm³ 的石頭，水升高幾公分？',tryA:[[31.5,'600÷(20×10)'],[33.5,'3 公分',1]],
stage(t){const x=360,y=680,w=620,h=440;const lvl=t<4?10:10+5*sm((t-4.5)/1.5);const wy=y+h-lvl/20*h;X.save();rr(x,wy,w,y+h-wy,6);X.fillStyle='rgba(143,179,217,.7)';X.fill();X.restore();X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(x,y);X.lineTo(x,y+h);X.lineTo(x+w,y+h);X.lineTo(x+w,y);X.stroke();
 if(t>4){for(let i=0;i<8;i++){const by=lerp(y-60,y+h-40-(i>3?50:0),sm((t-4)/1.2));X.beginPath();X.arc(x+150+(i%4)*90,by,28,0,7);X.fillStyle=['#f27a8a','#ffd84d','#9ad08a','#f6a33c'][i%4];X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}}
 const y10=y+h-10/20*h;X.save();X.setLineDash([10,8]);X.strokeStyle=INK;X.lineWidth=3;X.beginPath();X.moveTo(x-30,y10);X.lineTo(x+w+30,y10);X.stroke();X.restore();T('10',x-60,y10+12,32,INK,{al:'center'});if(t>6)T('15',x-60,wy+12,32,RED,{al:'center'});if(t>8.5){arrowA(x+w+60,y10,x+w+60,wy,RED,5,0);T('5',x+w+100,(y10+wy)/2+12,40,RED)}if(t>12.5)tag(700,620,'55×50×5＝13750',40,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'3-4':()=>{
V=mk({grade:'五下',code:'3-4',unit:'容積',title:'生活中的容量單位',pal:2,ck:'panda',dt:'1 度水',stageTitle:'熊貓看水費單',stageSub:'公秉、立方公尺、度',
caps:[[0,'水費單上的「度」，','是多少水？'],[4,'1 度水','＝1 立方公尺'],[8.5,'＝1000 公升','＝1 公秉'],[12.5,'40000 公升＝？','40000÷1000'],[16.5,'＝40 立方公尺','＝40 度水！'],[21,'公升換公秉：','除以 1000'],[25,'用位值表換算，','小數點移 3 位！'],[29.5,'換你試試：','換算看看'],[37,'1 度水＝1 立方公尺','＝1000 公升！']],
side:[[4.5,'1 度＝1 m³',1],[9,'＝1000 L＝1 公秉'],[17,'40000 L＝40 度']],
tryQ:'2500 公升＝幾公秉？',tryA:[[31.5,'2500÷1000'],[33.5,'2.5 公秉',1]],
stage(t){cube3(360,740,300,'#bfe3f5');X.save();X.fillStyle='rgba(143,179,217,.8)';X.fillRect(365,800,290,235);X.restore();T('1 m³',510,1110,40,INK,{al:'center'});[['1 度水',4.2,'#ffd84d'],['1000 公升',8.7,'#c9e7b5'],['1 公秉',9.2,'#f7b6c2']].forEach(([s,t0,c],i)=>{if(t>t0)tag(1050,740+i*120,'＝'+s,44,{sc:pop(t,t0),bg:c})});if(t>12.5)tag(1050,1120,'40000 L＝40 度',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'4-1':()=>{
V=mk({grade:'五下',code:'4-1',unit:'小數的乘法',title:'小數×整數',pal:3,ck:'pig',dt:'2.409×7',stageTitle:'小豬的果汁瓶',stageSub:'先當整數乘',
caps:[[0,'2.409×7，','怎麼算？'],[4,'先當整數：','2409×7＝16863'],[8.5,'2.409 是 2409 的 0.001 倍，','積也要 ×0.001'],[12.5,'16863×0.001','＝16.863'],[17,'被乘數有 3 位小數，','積就有 3 位小數！'],[21,'0.45×8：','45×8＝360 → 3.60'],[25,'末尾的 0 可以省略：','3.6'],[29.5,'換你試試：','算算看'],[37,'先當整數乘，','再數小數位數！']],
side:[[4.5,'2409×7＝16863'],[13,'＝16.863'],[17.5,'小數位數一樣',1],[21.5,'0.45×8＝3.6']],
tryQ:'3.125×6＝？',tryA:[[31.5,'3125×6＝18750'],[33.5,'18.75',1]],
stage(t){if(t<21){mcol(860,760,[t<8.5?'2409':'2.409','7'],'×',t<8.5?'16863':'16.863',t,4.2);if(t>8.5)tag(1150,780,'×0.001',40,{sc:pop(t,8.7),col:RED})}else{mcol(860,760,['0.45','8'],'×','3.60',t,21.2);if(t>25)tag(1150,1000,'＝3.6',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'五下',code:'4-3',unit:'小數的乘法',title:'小數×小數',pal:0,ck:'owl',dt:'位數相加',stageTitle:'貓頭鷹數位數',stageSub:'兩個小數位數加起來',
caps:[[0,'1.25×0.32，','怎麼算？'],[4,'先當整數：','125×32＝4000'],[8.5,'1.25 有 2 位，0.32 有 2 位：','共 4 位！'],[12.5,'4000 → 0.4000','＝0.4'],[17,'積的小數位數','＝兩數位數相加'],[21,'位數不夠，','前面補 0！'],[25,'0.3×0.2＝？','3×2＝6 → 0.06'],[29.5,'換你試試：','算算看'],[37,'小數×小數，','位數加起來！']],
side:[[4.5,'125×32＝4000'],[9,'2＋2＝4 位'],[13,'＝0.4'],[17.5,'位數相加',1],[25.5,'0.3×0.2＝0.06']],
tryQ:'2.4×0.15＝？',tryA:[[31.5,'24×15＝360'],[33,'共 3 位'],[34.5,'0.36',1]],
stage(t){if(t<21){mcol(860,760,[t<4?'1.25':'125',t<4?'0.32':'32'],'×',t<8.5?'4000':'0.4000',t,4.2);if(t>8.5)tag(1150,760,'2＋2＝4 位',40,{sc:pop(t,8.7),col:RED});if(t>12.5)tag(1150,1000,'＝0.4',52,{sc:pop(t,12.7),bg:YEL,col:RED})}else{mcol(860,760,['0.3','0.2'],'×','0.06',t,25.2);if(t>21)tag(1150,780,'補 0',40,{sc:pop(t,21.2),col:RED})}}});

},
'4-4':()=>{
V=mk({grade:'五下',code:'4-4',unit:'小數的乘法',title:'積與被乘數的關係・取概數',pal:1,ck:'bear',dt:'估算',stageTitle:'熊熊估一估',stageSub:'乘數和 1 比',
caps:[[0,'8×0.7，','比 8 大還是小？'],[4,'乘數 0.7＜1，','積變小！'],[8.5,'8×0.7＝5.6','＜8'],[12.5,'8×1.3？','乘數＞1，積變大'],[16.5,'＝10.4','＞8'],[21,'數字太長？','先取概數估算！'],[25,'4.515×2.476÷2 ≈','4.52×2.48÷2 ≈ 5.6'],[29.5,'換你試試：','比一比'],[37,'乘數＜1 變小，','＞1 變大！']],
side:[[4.5,'乘數＜1：變小'],[9,'8×0.7＝5.6'],[13,'乘數＞1：變大'],[17,'8×1.3＝10.4'],[21.5,'先取概數估算',1]],
tryQ:'6.5×0.98 □ 6.5',tryA:[[31.5,'0.98＜1'],[33.5,'＜',1]],
stage(t){const m=t<12.5?.7:t<21?1.3:1;const u=90;X.save();rr(260,740,8*u,90,18);X.fillStyle='#8fb3d9';X.fill();X.restore();T('8',260+8*u+40,800,44,INK);if(t>4&&t<21){X.save();rr(260,900,8*u*m,90,18);X.fillStyle=m<1?'#f27a8a':'#9ad08a';X.fill();X.restore();T(t<12.5?'5.6':'10.4',260+8*u*m+40,960,44,RED)}if(t>21)tag(700,1000,'4.52×2.48÷2 ≈ 5.6',44,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'5-1':()=>{
V=mk({grade:'五下',code:'5-1',unit:'大數',title:'億與兆的家族',pal:2,ck:'mouse',dt:'四位一節',stageTitle:'小鼠讀大數',stageSub:'一、萬、億、兆',
caps:[[0,'四百零五億二千三百零七萬五千，','怎麼寫？'],[4,'從右往左，','四位一節！'],[8.5,'億節：405',''],[12.5,'萬節：2307',''],[16.5,'一節：5000',''],[20.5,'合起來：','40523075000'],[25,'一節四位，','空的位要補 0！'],[29.5,'換你試試：','寫寫看'],[37,'四位一節，','一、萬、億、兆！']],
side:[[4.5,'四位一節',1],[9,'億：405'],[13,'萬：2307'],[17,'一：5000'],[21,'40523075000']],
tryQ:'三兆零六億寫成數字？',tryA:[[31.5,'3｜0006｜0000｜0000'],[33.5,'3000600000000',1]],
stage(t){const segs=[['兆',''],['億',t>8.5?'405':''],['萬',t>12.5?'2307':''],['一',t>16.5?'5000':'']];segs.forEach(([l,v],i)=>{const x=230+i*290;X.save();rr(x,720,260,220,30);X.fillStyle=['#ded6f5','#f7b6c2','#bfe3f5','#c9e7b5'][i];X.fill();X.restore();T(l+'節',x+130,780,40,MUT,{al:'center'});if(v)T(v,x+130,890,72,INK,{al:'center'})});if(t>20.5)tag(700,1060,'40523075000',56,{sc:pop(t,20.7),bg:YEL,col:RED})}});

},
'6-1':()=>{
V=mk({grade:'五下',code:'6-1',unit:'小數除以整數',title:'整數÷整數（商是小數）',pal:3,ck:'frog',dt:'補 0 再除',stageTitle:'青蛙量花圃',stageSub:'除不盡就補 0',
caps:[[0,'面積 42 m²，長 8 m，','寬多少？'],[4,'42÷8＝5…2','還有剩！'],[8.5,'點上小數點，','補 0 繼續除。'],[12.5,'20÷8＝2…4，','再補 0'],[16.5,'40÷8＝5，','除盡了！'],[20.5,'42÷8','＝5.25 公尺'],[25,'商的小數點，','對齊被除數的小數點。'],[29.5,'換你試試：','算算看'],[37,'除不盡，','補 0 繼續除！']],
side:[[4.5,'42÷8＝5…2'],[9,'補 0 繼續除',1],[21,'42÷8＝5.25']],
tryQ:'9÷4＝？',tryA:[[31.5,'2…1，補 0'],[33,'10÷4＝2…2'],[34.5,'2.25',1]],
stage(t){ldiv(560,670,58,4200,8,t,.5,3.2,{});if(t>8.5){T('.',560+2*58-3,670+66,66,RED,{al:'center'});T('.',560+2*58-3,670-26,66,RED,{al:'center'})}if(t>20.5)tag(1150,1080,'5.25 公尺',48,{sc:pop(t,20.7),bg:YEL,col:RED})}});

},
'6-2':()=>{
V=mk({grade:'五下',code:'6-2',unit:'小數除以整數',title:'小數÷整數',pal:0,ck:'panda',dt:'小數點對齊',stageTitle:'熊貓包粽子',stageSub:'商的小數點對齊',
caps:[[0,'45.5 公斤糯米，','包 28 串粽子。'],[4,'平均一串？','45.5÷28'],[8.5,'照整數除法做，','商的小數點對齊！'],[13,'一直除到','除盡為止。'],[17.5,'45.5÷28','＝1.625 公斤'],[21.5,'除不盡時，','取概數到指定的位。'],[25.5,'多算一位，','再四捨五入！'],[29.5,'換你試試：','算算看'],[37,'小數÷整數，','小數點對齊！']],
side:[[9,'小數點對齊',1],[18,'45.5÷28＝1.625'],[22,'除不盡：取概數']],
tryQ:'7.2÷6＝？',tryA:[[31.5,'72÷6＝12'],[33.5,'1.2',1]],
stage(t){ldiv(560,690,52,45500,28,t,1,3,{});if(t>8.5){T('.',560+2*52-3,690+56,64,RED,{al:'center'});T('.',560+2*52-3,690-24,64,RED,{al:'center'})}if(t>17.5)tag(1180,1100,'1.625 kg',44,{sc:pop(t,17.7),bg:YEL,col:RED})}});

},
'6-3':()=>{
V=mk({grade:'五下',code:'6-3',unit:'小數除以整數',title:'分數化為小數',pal:1,ck:'cat',dt:'分子÷分母',stageTitle:'小貓變變變',stageSub:'分數就是除法',
caps:[[0,'63/42，','化成小數是多少？'],[4,'先約分：','63/42＝3/2'],[8.5,'分數＝分子÷分母：','3÷2'],[12.5,'＝1.5！',''],[16.5,'3/4＝3÷4','＝0.75'],[21,'1/8＝1÷8','＝0.125'],[25,'除不盡就補 0，','繼續除！'],[29.5,'換你試試：','化成小數'],[37,'分數化小數，','分子÷分母！']],
side:[[4.5,'63/42＝3/2'],[9,'分子÷分母',1],[13,'＝1.5'],[17,'3/4＝0.75'],[21.5,'1/8＝0.125']],
tryQ:'7/20 化成小數？',tryA:[[31.5,'7÷20'],[33.5,'0.35',1]],
stage(t){const F=t<16.5?[[63,42],[3,2]]:t<21?[[3,4]]:[[1,8]];X.save();X.translate(420,860);frac(0,0,...(t<4||t>=16.5?F[0]:F[1]),110,INK);X.restore();if(t>8.5||t>16.5){const s=t<16.5?['3÷2','1.5',8.7,12.7]:t<21?['3÷4','0.75',16.7,17.2]:['1÷8','0.125',21.2,21.7];tag(840,800,'＝'+s[0],52,{sc:pop(t,s[2])});tag(840,960,'＝'+s[1],60,{sc:pop(t,s[3]),bg:YEL,col:RED})}}});

},
'7-1':()=>{
V=mk({grade:'五下',code:'7-1',unit:'表面積',title:'正方體表面積',pal:2,ck:'chick',dt:'×6',stageTitle:'小雞包禮物',stageSub:'6 個一樣的正方形',
caps:[[0,'包一個正方體禮物，','要多少包裝紙？'],[4,'攤開：','6 個一樣的正方形！'],[8.5,'邊長 4 公分：','一面 4×4＝16'],[12.5,'表面積','16×6＝96 cm²'],[17,'反過來：表面積 96，','邊長是多少？'],[21,'96÷6＝16，','4×4＝16 → 邊長 4'],[25,'表面積÷6，','再找邊長！'],[29.5,'換你試試：','表面積多少？'],[37,'正方體表面積，','一面×6！']],
side:[[4.5,'6 個正方形'],[9,'一面 16'],[13,'16×6＝96',1],[21.5,'96÷6＝16 → 4']],
tryQ:'邊長 5 公分的正方體，表面積多少？',tryA:[[31.5,'5×5×6'],[33.5,'150 cm²',1]],
stage(t){const u=110,x0=420,y0=660;if(t<4){cube3(500,800,220,'#ffd84d');return}const cells=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]];cells.forEach(([c,r],i)=>{const k=pop(t,4.2+i*.2);if(k<=0)return;X.save();X.translate(x0+c*u+u/2,y0+r*u+u/2);X.scale(k,k);rr(-u/2+4,-u/2+4,u-8,u-8,10);X.fillStyle=['#f27a8a','#8fb3d9','#9ad08a','#f6a33c','#c9a3e0','#ffd84d'][i];X.fill();if(t>8.5)T('16',0,14,40,'#fff',{al:'center'});X.restore()});if(t>12.5)tag(1000,1040,'16×6＝96 cm²',40,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>21)tag(1000,1150,'96÷6＝16 → 4',36,{sc:pop(t,21.2)})}});

},
'7-2':()=>{
V=mk({grade:'五下',code:'7-2',unit:'表面積',title:'長方體表面積',pal:3,ck:'fox',dt:'三組×2',stageTitle:'狐狸包箱子',stageSub:'三組面，各有兩個',
caps:[[0,'長 16、寬 12、高 10，','表面積多少？'],[4,'上下兩面：','16×12＝192'],[8.5,'前後兩面：','16×10＝160'],[12.5,'左右兩面：','12×10＝120'],[16.5,'(192＋160＋120)×2','＝944 cm²'],[21,'上下是正方形時，','4 個側面一樣大！'],[25,'三組面','各算一次再 ×2！'],[29.5,'換你試試：','表面積多少？'],[37,'(長×寬＋長×高＋寬×高)','×2！']],
side:[[4.5,'上下 192'],[9,'前後 160'],[13,'左右 120'],[17,'(192＋160＋120)×2＝944',1]],
tryQ:'長 5、寬 4、高 3 的長方體，表面積多少？',tryA:[[31.5,'(20＋15＋12)×2'],[33.5,'94 cm²',1]],
stage(t){const x=380,y=820,w=400,h=250,d=220;const F=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],Tp=[[x,y],[x+d*.6,y-d*.45],[x+w+d*.6,y-d*.45],[x+w,y]],R=[[x+w,y],[x+w+d*.6,y-d*.45],[x+w+d*.6,y+h-d*.45],[x+w,y+h]];tri(Tp,t>4?'#8fb3d9':'#fdf0c4',{border:8,lw:4});tri(F,t>8.5?'#f27a8a':'#fde1c4',{border:8,lw:4});tri(R,t>12.5?'#9ad08a':'#f6d0a0',{border:8,lw:4});
 T('16',x+w/2,y+h+50,36,INK,{al:'center'});T('10',x-40,y+h/2+12,36,INK,{al:'center'});T('12',x+w+d*.3+40,y+h-d*.2+30,36,INK);if(t>4)T('192',x+w/2+d*.3,y-d*.22+12,34,'#fff',{al:'center'});if(t>8.5)T('160',x+w/2,y+h/2+12,40,'#fff',{al:'center'});if(t>12.5)T('120',x+w+d*.3,y+h/2-d*.2+12,32,'#fff',{al:'center'});if(t>16.5)tag(700,1180,'(192＋160＋120)×2＝944',40,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'7-3':()=>{
V=mk({grade:'五下',code:'7-3',unit:'表面積',title:'探索表面積',pal:0,ck:'pig',dt:'切一刀、疊一面',stageTitle:'小豬切豆腐',stageSub:'表面積怎麼變',
caps:[[0,'一塊豆腐切一刀，','表面積會怎樣？'],[4,'切開後，','多出兩個新的面！'],[8.5,'切一刀，','多兩個面。'],[12.5,'兩個長方體上下疊，','貼在一起的面看不到了。'],[17,'少了兩個面：','5×4×2＝40'],[21,'疊一面，','少兩個面！'],[25,'體積不變，','表面積會變！'],[29.5,'換你試試：','表面積變多少？'],[37,'切一刀多兩面，','疊一面少兩面！']],
side:[[9,'切一刀：多 2 面',1],[17.5,'少 5×4×2＝40'],[21.5,'疊一面：少 2 面',1]],
tryQ:'邊長 3 的正方體切成兩半，表面積增加多少？',tryA:[[31.5,'多 2 個 3×3'],[33.5,'18',1]],
stage(t){if(t<12.5){const sp=t>4?sm((t-4.2)/1)*80:0;X.save();X.translate(-sp/2,0);cube3(360,780,220,'#fdf0c4');X.restore();if(t>4){X.save();X.translate(sp,0);cube3(580,780,220,'#fdf0c4');X.restore();X.save();X.fillStyle='rgba(242,122,138,.85)';X.fillRect(580-sp/2+sp*.0,780,0,0);X.restore();X.save();rr(580+sp-2,780,10,220,2);X.fillStyle=RED;X.fill();X.restore()}if(t>8.5)tag(1150,800,'多 2 個面',44,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const sp=t<17?80*(1-sm((t-12.7)/1.5)):0;cube3(420,900,0,'#fff');const box=(y,c)=>{X.save();X.translate(0,y);tri([[420,900],[820,900],[820,1000],[420,1000]],c,{border:8,lw:4});tri([[420,900],[520,830],[920,830],[820,900]],c,{border:8,lw:4});tri([[820,900],[920,830],[920,930],[820,1000]],c,{border:8,lw:4});X.restore()};box(0,'#8fb3d9');box(-100-sp,'#f27a8a');if(t>17)tag(1150,800,'少 5×4×2＝40',40,{sc:pop(t,17.2),bg:YEL,col:RED})}}});

},
'8-1':()=>{
V=mk({grade:'五下',code:'8-1',unit:'比率與百分率',title:'認識比率',pal:1,ck:'bunny',dt:'部分÷全部',stageTitle:'兔兔的花園',stageSub:'部分佔全部多少',
caps:[[0,'10 朵花，','有 9 朵紅花。'],[4,'紅花佔全部的','9/10'],[8.5,'比率＝部分÷全部',''],[12.5,'80 朵花，','紅花比率 9/10？'],[16.5,'80×9/10','＝72 朵'],[21,'全部量×比率','＝部分量'],[25,'比率可以用','分數表示！'],[29.5,'換你試試：','比率多少？'],[37,'比率，','部分÷全部！']],
side:[[4.5,'紅花比率 9/10'],[9,'比率＝部分÷全部',1],[17,'80×9/10＝72'],[21.5,'全部×比率＝部分']],
tryQ:'全班 25 人，戴眼鏡 5 人，比率是多少？',tryA:[[31.5,'5÷25'],[33.5,'1/5',1]],
stage(t){for(let i=0;i<10;i++){const x=290+i*100,y=840;const red=i<9;X.strokeStyle='#4caf6e';X.lineWidth=6;X.beginPath();X.moveTo(x,y);X.lineTo(x,y+120);X.stroke();for(let k=0;k<5;k++){X.beginPath();X.arc(x+Math.cos(k*1.26)*22,y+Math.sin(k*1.26)*22,16,0,7);X.fillStyle=red?'#f27a8a':'#ffd84d';X.fill()}X.beginPath();X.arc(x,y,12,0,7);X.fillStyle='#fff';X.fill()}
 if(t>4){X.save();X.translate(700,700);frac(0,0,9,10,64,RED);X.restore()}if(t>8.5&&t<12.5)tag(700,1080,'部分÷全部',48,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>16.5)tag(700,1080,'80×9/10＝72',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'五下',code:'8-2',unit:'比率與百分率',title:'百分率',pal:2,ck:'owl',dt:'%',stageTitle:'貓頭鷹的百格板',stageSub:'100 份中佔幾份',
caps:[[0,'25 題答對 18 題，','答對率多少？'],[4,'比率：18/25',''],[8.5,'分母變成 100：','18/25＝72/100'],[12.5,'100 份中佔 72 份，','寫成 72%！'],[17,'百分率，','分母是 100 的比率。'],[21,'讀作','百分之七十二'],[25,'1＝100%，','全部就是 100%！'],[29.5,'換你試試：','百分率多少？'],[37,'分母變 100，','就是百分率！']],
side:[[4.5,'18/25'],[9,'＝72/100'],[13,'＝72%',1],[25.5,'全部＝100%']],
tryQ:'20 人中有 7 人喜歡數學，百分率是多少？',tryA:[[31.5,'7/20＝35/100'],[33.5,'35%',1]],
stage(t){const u=40,x0=380,y0=660;const n=t<8.5?0:Math.min(72,Math.floor((t-8.7)/.04));for(let i=0;i<100;i++){X.save();rr(x0+(i%10)*u,y0+Math.floor(i/10)*u,u-4,u-4,5);X.fillStyle=i<n?'#f27a8a':'#fff';X.fill();X.restore()}if(t>4)tag(1100,760,'18/25',44,{sc:pop(t,4.2)});if(t>8.5)tag(1100,880,'＝72/100',44,{sc:pop(t,8.7)});if(t>12.5)tag(1100,1010,'＝72%',56,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'8-3':()=>{
V=mk({grade:'五下',code:'8-3',unit:'比率與百分率',title:'比率化成百分率',pal:3,ck:'pig',dt:'三種方法',stageTitle:'小豬換百分率',stageSub:'擴分、約分、除法',
caps:[[0,'比率化成百分率，','有三種情況。'],[4,'分母能變 100：','擴分！3/20＝15/100＝15%'],[9,'先約分再變 100：','12/40＝3/10＝30%'],[13.5,'都不行：','分子÷分母'],[17.5,'14/16＝7/8','＝7÷8＝0.875'],[21.5,'0.875×100%','＝87.5%'],[25.5,'小數×100%，','就是百分率！'],[29.5,'換你試試：','化成百分率'],[37,'不能變 100，','就用除的！']],
side:[[4.5,'① 擴分'],[9.5,'② 先約分'],[14,'③ 分子÷分母'],[22,'0.875＝87.5%',1]],
tryQ:'5/8 化成百分率？',tryA:[[31.5,'5÷8＝0.625'],[33.5,'62.5%',1]],
stage(t){const R=[['3/20 → 15/100','15%',4.2,'#f7b6c2'],['12/40 → 3/10','30%',9.2,'#bfe3f5'],['7/8 → 0.875','87.5%',17.7,'#c9e7b5']];R.forEach(([a,b,t0,c],i)=>{const k=pop(t,t0);if(k<=0)return;X.save();X.translate(700,760+i*150);X.scale(k,k);rr(-460,-60,920,120,40);X.fillStyle=c;X.fill();T(a,-160,16,44,INK,{al:'center'});T('＝'+b,280,16,52,RED,{al:'center'});X.restore()})}});

},
'8-4':()=>{
V=mk({grade:'五下',code:'8-4',unit:'比率與百分率',title:'百分率的應用',pal:0,ck:'panda',dt:'打折加成',stageTitle:'熊貓去買衣服',stageSub:'折數、加成',
caps:[[0,'45 題，答對率 60%，','答對幾題？'],[4,'全部×百分率：','45×0.6＝27 題'],[8.5,'大衣成本 10000 元，','加 4 成當定價。'],[12.5,'10000×1.4','＝14000 元'],[16.5,'再打八五折：','14000×0.85'],[21,'＝11900 元，','賺 1900 元！'],[25,'打幾折乘零點幾，','加幾成乘 1 點幾！'],[29.5,'換你試試：','售價多少？'],[37,'全部×比率，','就是部分！']],
side:[[4.5,'45×0.6＝27'],[13,'加 4 成：×1.4'],[17,'八五折：×0.85'],[21.5,'售價 11900',1]],
tryQ:'定價 800 元打七五折，售價多少？',tryA:[[31.5,'800×0.75'],[33.5,'600 元',1]],
stage(t){if(t<8.5){fbar(260,780,880,110,10,6,'#9ad08a');T('60%',700,960,48,RED,{al:'center'});if(t>4)tag(700,1080,'45×0.6＝27',48,{sc:pop(t,4.2),bg:YEL,col:RED})}
 else{const bars=[['成本',10000,'#8fb3d9',8.7],['定價',14000,'#f27a8a',12.7],['售價',11900,'#9ad08a',16.7]];bars.forEach(([l,v,c,t0],i)=>{if(t<t0)return;const w=v/14000*800*sm((t-t0)/.8);X.save();rr(400,720+i*140,w,100,20);X.fillStyle=c;X.fill();X.restore();T(l,330,785+i*140,40,INK,{al:'center'});T(String(v),420+w,785+i*140,40,INK)});if(t>21)tag(880,1170,'賺 1900 元',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'9-1':()=>{
V=mk({grade:'五下',code:'9-1',unit:'時間的乘除',title:'時間的乘法',pal:1,ck:'fox',dt:'滿 60 進 1',stageTitle:'狐狸跑步',stageSub:'各單位分別乘，再進位',
caps:[[0,'每圈 5 分 40 秒，','跑 5 圈要多久？'],[4,'分別乘：','5 分×5＝25 分'],[8.5,'40 秒×5','＝200 秒'],[12.5,'200 秒超過 60！','200÷60＝3…20'],[16.5,'進 3 分，剩 20 秒：','28 分 20 秒！'],[21,'有人寫 27 分？','200 秒沒有正確進位！'],[25,'秒滿 60 進 1 分，','分滿 60 進 1 時。'],[29.5,'換你試試：','算算看'],[37,'時間乘法，','記得 60 進位！']],
side:[[4.5,'25 分'],[9,'200 秒'],[13,'200 秒＝3 分 20 秒'],[17,'28 分 20 秒',1]],
tryQ:'2 時 35 分 × 4＝？',tryA:[[31.5,'8 時 140 分'],[33,'140 分＝2 時 20 分'],[34.5,'10 時 20 分',1]],
stage(t){const row=(a,b,yy,c)=>{T(a,560,yy,64,c||INK,{al:'right'});T('分',620,yy,44,MUT,{al:'center'});T(b,860,yy,64,c||INK,{al:'right'});T('秒',920,yy,44,MUT,{al:'center'})};row('5','40',760);T('× 5',920,870,56,INK,{al:'right'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(380,900);X.lineTo(960,900);X.stroke();if(t>4&&t<16.5)row(t>4?'25':'',t>8.5?'200':'',1000,BLU);if(t>12.5&&t<16.5)tag(1150,1000,'＝3 分 20 秒',36,{sc:pop(t,12.7),col:RED});if(t>16.5)row('28','20',1000,RED)}});

},
'9-2':()=>{
V=mk({grade:'五下',code:'9-2',unit:'時間的乘除',title:'時間的除法',pal:2,ck:'chick',dt:'換小單位',stageTitle:'小雞開卡丁車',stageSub:'除不盡就換成秒',
caps:[[0,'5 圈花 6 分 15 秒，','平均一圈多久？'],[4,'6 分÷5 除不盡！','換成秒再除'],[8.5,'6 分 15 秒','＝360＋15＝375 秒'],[12.5,'375÷5','＝75 秒'],[16.5,'75 秒','＝1 分 15 秒！'],[21,'兩步驟：','先求經過多久，再除！'],[25,'能整除就分別除，','不能就換小單位。'],[29.5,'換你試試：','算算看'],[37,'除不盡，','換成小單位再除！']],
side:[[4.5,'換成秒'],[9,'375 秒'],[13,'375÷5＝75'],[17,'1 分 15 秒',1]],
tryQ:'4 分 30 秒 ÷ 6＝？',tryA:[[31.5,'270 秒÷6'],[33.5,'45 秒',1]],
stage(t){const k=Math.min(5,Math.floor(t/1.2));for(let i=0;i<5;i++){X.save();X.beginPath();X.ellipse(700,860,360-i*0,170,0,0,7);X.restore()}X.strokeStyle='#c9c3dc';X.lineWidth=40;X.beginPath();X.ellipse(700,860,360,170,0,0,7);X.stroke();X.setLineDash([16,14]);X.strokeStyle='#fff';X.lineWidth=4;X.beginPath();X.ellipse(700,860,360,170,0,0,7);X.stroke();X.setLineDash([]);const a=t*2.2;critter(700+Math.cos(a)*360,860+Math.sin(a)*170-40,.35,'chick',t,'happy');
 if(t>8.5)tag(700,830,'375 秒',48,{sc:pop(t,8.7)});if(t>12.5)tag(700,920,'÷5＝75 秒',40,{sc:pop(t,12.7)});if(t>16.5)tag(700,1110,'＝1 分 15 秒',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'9-3':()=>{
V=mk({grade:'五下',code:'9-3',unit:'時間的乘除',title:'工程與間隔問題',pal:3,ck:'bear',dt:'總量不變',stageTitle:'熊熊的機器人工廠',stageSub:'台數×時數＝總工作量',
caps:[[0,'7 個機器人做 10 小時，','完成一批產品。'],[4,'總工作量：','7×10＝70 份'],[8.5,'改成 5 個機器人？','70÷5＝14 小時'],[12.5,'人少了，','時間變長！'],[17,'間隔問題：公車每 20 分一班，','7 時到 22 時？'],[21,'900÷20＝45 個間隔，','頭尾都有：45＋1'],[25,'共 46 班！',''],[29.5,'換你試試：','要幾小時？'],[37,'總量不變，','台數×時數＝工作量！']],
side:[[4.5,'7×10＝70'],[9,'70÷5＝14 時',1],[21.5,'間隔數＋1＝班次'],[25.5,'46 班']],
tryQ:'4 台機器做 6 小時完成，改用 3 台要幾小時？',tryA:[[31.5,'4×6＝24'],[33,'24÷3'],[34.5,'8 小時',1]],
stage(t){if(t<17){const n=t<8.5?7:5,h=t<8.5?10:14;for(let i=0;i<n;i++){const x=260+i*130;X.save();rr(x,740,100,120,20);X.fillStyle='#8fb3d9';X.fill();X.beginPath();X.arc(x+30,790,12,0,7);X.arc(x+70,790,12,0,7);X.fillStyle='#fff';X.fill();X.restore()}const k=pop(t,t<8.5?4.2:8.7);if(k>0){X.save();rr(260,920,h*60*k,60,20);X.fillStyle=t<8.5?'#9ad08a':'#f6a33c';X.fill();X.restore();T(h+' 小時',280+h*60*k,965,36,INK)}tag(700,1100,t<8.5?'7×10＝70':'70÷5＝14',44,{sc:pop(t,t<8.5?4.2:8.7),bg:YEL,col:RED})}
 else{numline(220,920,1000,7,22,1,{fs:28,big:(v,i)=>i%3===0});for(let i=0;i<46;i++){X.beginPath();X.arc(220+i*1000/45,880,5,0,7);X.fillStyle=t>21?RED:BLU;X.fill()}if(t>21)tag(700,760,'45 個間隔＋1',40,{sc:pop(t,21.2)});if(t>25)tag(700,1080,'46 班',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'9-4':()=>{
V=mk({grade:'五下',code:'9-4',unit:'時間的乘除',title:'時間單位換算',pal:0,ck:'owl',dt:'2.8 小時',stageTitle:'貓頭鷹換時間',stageSub:'小數、分數換成時分',
caps:[[0,'2.8 小時，','是幾小時幾分？'],[4,'整數部分：','2 小時'],[8.5,'0.8 小時＝？分，','0.8×60＝48'],[12.5,'2.8 小時','＝2 小時 48 分！'],[17,'大換小用乘：','×60'],[21,'40 分＝？小時，','40÷60＝2/3 小時'],[25,'小換大用除，','不到 1 用分數表示。'],[29.5,'換你試試：','換算看看'],[37,'大換小乘，','小換大除！']],
side:[[4.5,'2 小時'],[9,'0.8×60＝48'],[13,'2 時 48 分',1],[21.5,'40 分＝2/3 時']],
tryQ:'1.25 小時＝幾小時幾分？',tryA:[[31.5,'0.25×60＝15'],[33.5,'1 小時 15 分',1]],
stage(t){if(t<21){clockf(520,860,200,2,t>8.5?48:0);if(t>8.5){X.save();X.beginPath();X.moveTo(520,860);X.arc(520,860,170,-Math.PI/2,-Math.PI/2+0.8*Math.PI*2);X.closePath();X.fillStyle='rgba(242,122,138,.35)';X.fill();X.restore()}if(t>4)tag(1050,760,'2 小時',44,{sc:pop(t,4.2)});if(t>8.5)tag(1050,880,'0.8×60＝48 分',40,{sc:pop(t,8.7)});if(t>12.5)tag(1050,1020,'2 時 48 分',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{clockf(520,860,200,0,40);X.save();X.beginPath();X.moveTo(520,860);X.arc(520,860,170,-Math.PI/2,-Math.PI/2+Math.PI*4/3);X.closePath();X.fillStyle='rgba(143,179,217,.4)';X.fill();X.restore();tag(1050,860,'40÷60＝2/3 時',40,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
