(window.ANIM_PACK=window.ANIM_PACK||{}).g2a=(()=>{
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
V=mk({grade:'二上',code:'1-1',unit:'200 以內的數',title:'數到 200',pal:0,ck:'chick',dt:'200',stageTitle:'小雞數數',stageSub:'一個一個數、十個十個數',
caps:[[0,'數字一直往後數，','可以數到多少？'],[4,'一個一個數：','每次多 1'],[9,'十個十個數：','每次多 10'],[14,'198、199，','下一個是 200！'],[19,'往回數：','每次少 1'],[23.5,'108 讀作','一百零八'],[29.5,'換你試試：','下一個是多少？'],[37,'先看差多少，','再照著數下去！']],
side:[[5,'一個一個數：多 1'],[10,'十個十個數：多 10'],[15,'199 再多 1 是 200',1],[24.5,'中間有 0 要讀「零」']],
tryQ:'130、140、150、（　）、（　），接下來是哪兩個數？',tryA:[[31.5,'每次多 10'],[33,'160、170',1]],
sfx:[[4.5,'run',5,.5],[9.5,'run',5,.5],[14.5,'chime']],
mood:t=>t>14?'happy':'smile',
stage(t){if(t<19){const a=t<9?[93,94,95,96,97,98]:t<14?[110,120,130,140,150,160]:[195,196,197,198,199,200];const t0=t<9?4.3:t<14?9.3:14.3;
  a.forEach((v,i)=>{const s=pop(t,t0+i*.5);if(s>0)tag(220+i*190,760,String(v),56,{sc:s,bg:v===200?YEL:'#fff',col:v===200?RED:INK})});
  for(let i=0;i<5;i++)if(t>t0+i*.5+.4)T(t<9?'＋1':'＋10',315+i*190,880,34,RED,{al:'center'});
  if(t>14)blk('h',350,960,.9,'#8fb3d9'),blk('h',600,960,.9,'#8fb3d9'),T('2 個百＝200',1000,1060,48,RED,{al:'center'})}
 else{const a=[150,149,148,147];a.forEach((v,i)=>{const s=pop(t,19.3+i*.5);if(s>0)tag(260+i*200,740,String(v),56,{sc:s})});for(let i=0;i<3;i++)if(t>19.8+i*.5)T('－1',360+i*200,860,34,BLU,{al:'center'});
  if(t>23.5){const s=pop(t,23.5);X.save();X.translate(700,1020);X.scale(s,s);tag(0,0,'108',72,{bg:YEL});T('一百「零」八',0,120,52,RED,{al:'center'});X.restore()}}}});

},
'1-2':()=>{
V=mk({grade:'二上',code:'1-2',unit:'200 以內的數',title:'幾個百幾個十幾個一',pal:1,ck:'bear',dt:'百十一',stageTitle:'熊熊的積木',stageSub:'百位、十位、個位',
caps:[[0,'大積木、長條、小方塊，','各代表多少？'],[4,'10 個一，','是 1 個十。'],[8.5,'10 個十，','是 1 個百。'],[13,'1 個百、3 個十、7 個一，','是 137。'],[18.5,'14 個一，','滿 10 換成 1 個十！'],[23.5,'12 個十，','是 120。'],[29.5,'換你試試：','是多少？'],[37,'滿 10 就換位，','寫在定位板上！']],
side:[[5,'10 個一＝1 個十'],[9.5,'10 個十＝1 個百'],[14.5,'1 百 3 十 7 一＝137',1],[24.5,'12 個十＝120']],
tryQ:'1 個百、0 個十、6 個一是多少？',tryA:[[31.5,'百位 1、十位 0、個位 6'],[33.5,'106',1]],
sfx:[[4.3,'run',10,.1],[9,'pop'],[19,'run',4,.2]],
stage(t){const G='#9ad08a';
 if(t<13){for(let i=0;i<10;i++){const p=t<4?0:sm((t-4.2-i*.1)/.3);blk('o',240+i*30*(1-p),620+i*22*p,1)}if(t>5.5)blk('t',560,620,1,G),T('＝1 個十',640,740,40,INK);
  if(t>8.5){for(let i=0;i<10;i++)blk('t',240+i*30,880,1,G);T('→',600,1000,60,INK);blk('h',680,880,1,'#8fb3d9');T('1 個百',1060,1000,44,RED)}}
 else if(t<18.5){blk('h',220,640,1,'#8fb3d9');for(let i=0;i<3;i++)blk('t',500+i*34,640,1,G);for(let i=0;i<7;i++)blk('o',650+(i%4)*30,800+Math.floor(i/4)*30,1);
  [['百位','1','#f7b6c2'],['十位','3','#bfe3f5'],['個位','7','#c9e7b5']].forEach(([n,d,c],i)=>{const s=pop(t,13.5+i*.4);if(s<=0)return;X.save();X.translate(400+i*230,1050);X.scale(s,s);rr(-100,-80,200,170,26);X.fillStyle=c;X.fill();T(n,0,-35,32,MUT,{al:'center'});T(d,0,60,80,INK,{al:'center'});X.restore()})}
 else if(t<23.5){const p=sm((t-20)/.8);for(let i=0;i<14;i++){const tgt=i<10;const x=240+i*44,y=700;blk('o',tgt?lerp(x,700,p):lerp(x,800+(i-10)*40,p),tgt?lerp(y,700+i*22,p):lerp(y,900,p),1)}if(p>=1){blk('t',700,700,1,G);}if(t>21)T('14 個一＝1 個十和 4 個一',700,1120,44,RED,{al:'center'})}
 else{for(let i=0;i<12;i++)blk('t',220+i*40,640,1,G);const p=sm((t-24.5)/.6);if(p>0){X.save();X.globalAlpha=p;X.strokeStyle=RED;X.lineWidth=5;rr(212,632,400,236,20);X.stroke();X.restore();T('10 個十＝100',410,920,36,RED,{al:'center'});T('＋20',700,920,36,RED,{al:'center'});tag(500,1060,'120',64,{bg:YEL,col:RED,sc:pop(t,25.5)})}}}});

},
'1-3':()=>{
V=mk({grade:'二上',code:'1-3',unit:'200 以內的數',title:'使用錢幣',pal:2,ck:'pig',dt:'100 元',stageTitle:'小豬的錢包',stageSub:'先數 100 元，再數 10 元、1 元',
caps:[[0,'錢包裡有多少錢？','怎麼數最快？'],[4,'先數 100 元：','100'],[8,'再數 10 元：','110、120、130'],[12.5,'最後數 1 元：','131…135'],[17,'一共','135 元！'],[20.5,'買 128 元的玩具，','怎麼付剛好？'],[25,'1 張 100、2 個 10、','8 個 1 元！'],[29.5,'換你試試：','怎麼付？'],[37,'大的先數，','再數小的！']],
side:[[5,'先數 100 元'],[9,'再數 10 元'],[13,'最後數 1 元'],[18,'共 135 元',1]],
tryQ:'買 165 元的書，用 100 元、10 元、1 元怎麼付剛好？',tryA:[[31.5,'1 張 100 元'],[33,'6 個 10 元'],[34.5,'5 個 1 元',1]],
sfx:[[4.3,'pop'],[8.3,'run',3,.6],[12.8,'run',5,.4],[25.3,'run',11,.15]],
stage(t){if(t<20.5){coin(300,700,100,1.3);for(let i=0;i<3;i++)coin(520+i*90,700,10,1.3);for(let i=0;i<5;i++)coin(830+i*70,700,1,1.3);
  const steps=[[4,300,'100'],[8,520,'110'],[8.6,610,'120'],[9.2,700,'130'],[12.5,830,'131'],[12.9,900,'132'],[13.3,970,'133'],[13.7,1040,'134'],[14.1,1110,'135']];
  steps.forEach(([t0,x,s])=>{if(t>t0)T(s,x,820,s==='135'?44:34,s==='135'?RED:INK,{al:'center'})});if(t>17)tag(700,1000,'共 135 元',64,{sc:pop(t,17),bg:YEL,col:RED})}
 else{sticker(()=>rr(220,620,260,200,30),'#bfe3f5',{border:12,lw:5});T('玩具',350,710,44,INK,{al:'center'});T('128 元',350,780,40,RED,{al:'center'});
  if(t>25){coin(620,720,100,1.2);for(let i=0;i<2;i++)coin(800+i*80,720,10,1.2);for(let i=0;i<8;i++)coin(560+i*70,900,1,1.1);T('100＋20＋8＝128',720,1080,52,RED,{al:'center'})}}}});

},
'1-4':()=>{
V=mk({grade:'二上',code:'1-4',unit:'200 以內的數',title:'比大小',pal:3,ck:'cat',dt:'＞ ＜',stageTitle:'小貓比大小',stageSub:'先比百位，再比十位、個位',
caps:[[0,'164 和 139，','誰比較大？'],[4,'先比百位：','都是 1，一樣。'],[8,'再比十位：','6＞3'],[12,'所以','164＞139'],[16,'開口朝向','大的數！'],[20.5,'97 元和 135 元，','哪個便宜？'],[25,'97 只有十位，','97＜135，比較便宜！'],[29.5,'換你試試：','比一比'],[37,'先比百位，','再比十位、個位！']],
side:[[5,'先比百位'],[9,'再比十位'],[13,'164＞139',1],[26,'97 元比較便宜']],
tryQ:'在 □ 填入 ＞ 或 ＜：　173 □ 168　　120 □ 102',tryA:[[31.5,'173＞168'],[33.5,'120＞102',1]],
stage(t){const card=(x,y,s,hl)=>{X.save();rr(x,y,330,170,30);X.fillStyle='#fff';X.fill();X.restore();if(hl>=0){X.save();rr(x+20+hl*100,y+18,96,134,20);X.fillStyle=YEL;X.fill();X.restore()}s.split('').forEach((c,i)=>T(c,x+68+i*100+(3-s.length)*100,y+122,100,INK,{al:'center'}))};
 if(t<20.5){const hl=t<4?-1:t<8?0:t<12?1:-1;card(260,650,'164',hl);card(800,650,'139',hl);if(t>12){const s=pop(t,12);X.save();X.translate(680,735);X.scale(s,s);T('＞',0,40,120,RED,{al:'center'});X.restore()}
  if(t>16){X.save();X.globalAlpha=sm((t-16)/.4);T('開口',560,980,44,RED,{al:'center'});arrowA(560,1000,350,1000,RED,5,.5);T('大的那邊',800,1060,40,MUT,{al:'center'});X.restore()}}
 else{[[300,'97 元','#c9e7b5'],[800,'135 元','#f7b6c2']].forEach(([x,s,c],i)=>{sticker(()=>rr(x-150,680,300,220,30),c,{border:12,lw:5});T(s,x,820,64,INK,{al:'center'})});if(t>25){T('＜',550,820,100,RED,{al:'center'});tag(300,980,'比較便宜',40,{bg:YEL,col:RED,sc:pop(t,25.5)})}}}});

},
'10-1':()=>{
V=mk({grade:'二上',code:'10-1',unit:'容量與重量',title:'容量的比較（一）',pal:2,ck:'frog',dt:'容量',stageTitle:'青蛙的水杯',stageSub:'容器裝滿的水量叫容量',
caps:[[0,'哪一杯的水','比較多？'],[4,'容器能裝滿的水量，','叫做容量。'],[8,'杯子一樣，','水面越高越多！'],[12.5,'甲裝滿倒進乙，','乙還沒滿。'],[17,'所以','乙的容量比較大！'],[21,'滿出來呢？','甲的容量比較大！'],[25.5,'也可以倒進','一樣的杯子比。'],[29.5,'換你試試：','誰的容量大？'],[37,'看水面，','或倒倒看！']],
side:[[5,'裝滿的水量＝容量'],[9,'一樣的杯子比水面'],[17.5,'倒不滿 → 另一個大',1],[22,'滿出來 → 原來的大']],
tryQ:'把水壺裝滿倒進水桶，水桶還沒滿，誰的容量大？',tryA:[[31.5,'倒不滿'],[33.5,'水桶大',1]],
sfx:[[13,'whoosh'],[21.3,'whoosh']],
stage(t){const cup=(x,y,w,h,f,lab)=>{sticker(()=>rr(x-w/2,y-h,w,h,20),'#fff',{border:12,lw:5});X.save();rr(x-w/2,y-h,w,h,20);X.clip();X.fillStyle='#8fc3ec';X.fillRect(x-w/2,y-h*f,w,h*f);X.restore();rr(x-w/2,y-h,w,h,20);X.strokeStyle=INK;X.lineWidth=5;X.stroke();if(lab)T(lab,x,y+60,40,INK,{al:'center'})};
 if(t<12.5){cup(450,1000,180,300,.8,'甲');cup(850,1000,180,300,.55,'乙');if(t>8)tag(450,620,'水比較多',36,{sc:pop(t,8.2),bg:YEL,col:RED})}
 else if(t<21){const p=sm((t-13)/2);cup(450,1000,160,260,1-p,'甲');cup(850,1000,220,320,p*.75,'乙');if(t>17)tag(850,600,'乙容量大',40,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{const p=sm((t-21.3)/2);cup(450,1000,220,320,1-p*.8,'甲');cup(850,1000,150,220,Math.min(1,p*1.2),'乙');if(p>.8){X.fillStyle='#8fc3ec';X.beginPath();X.ellipse(850,1010,140,18,0,0,7);X.fill()}if(t>24)tag(450,600,'甲容量大',40,{sc:pop(t,24),bg:YEL,col:RED})}}});
},
'10-2':()=>{
V=mk({grade:'二上',code:'10-2',unit:'容量與重量',title:'容量的比較（二）',pal:3,ck:'bunny',dt:'幾杯',stageTitle:'兔兔量水壺',stageSub:'用一樣大的杯子倒',
caps:[[0,'兩個水壺，','怎麼比容量？'],[4,'用一樣大的杯子，','把水倒出來。'],[8,'甲倒出','7 杯。'],[12.5,'乙倒出','5 杯。'],[16.5,'7＞5，','甲的容量比較大！'],[21,'差幾杯？','7－5＝2 杯'],[25,'杯數多的，','容量大！'],[29.5,'換你試試：','排排看'],[37,'用一樣的杯子，','數杯數比！']],
side:[[5,'用一樣大的杯子'],[17,'杯數多 → 容量大',1],[22,'7－5＝2 杯']],
tryQ:'甲 8 杯、乙 6 杯、丙 9 杯，從容量大到小排排看。',tryA:[[31.5,'9＞8＞6'],[33.5,'丙＞甲＞乙',1]],
sfx:[[8.2,'run',7,.3],[12.7,'run',5,.3]],
stage(t){const cup=(x,y)=>{sticker(()=>rr(x-28,y-60,56,60,10),'#8fc3ec',{border:8,lw:4})};
 sticker(()=>rr(240,650,170,260,40),'#f7b6c2',{border:12,lw:5});T('甲',325,800,48,INK,{al:'center'});sticker(()=>rr(240,960,170,200,40),'#c9e7b5',{border:12,lw:5});T('乙',325,1075,48,INK,{al:'center'});
 const n1=t<8?0:Math.min(7,Math.floor((t-8.2)/.3)+1),n2=t<12.5?0:Math.min(5,Math.floor((t-12.7)/.3)+1);for(let i=0;i<n1;i++)cup(500+i*90,840);for(let i=0;i<n2;i++)cup(500+i*90,1100);
 if(n1)T(n1+' 杯',1170,820,44,INK);if(n2)T(n2+' 杯',1170,1080,44,INK);if(t>16.5)tag(1000,660,'甲容量大',40,{sc:pop(t,16.7),bg:YEL,col:RED});
 if(t>21){X.save();X.strokeStyle=RED;X.lineWidth=5;rr(500+5*90-38,760,2*90-4,100,16);X.stroke();X.restore();T('多 2 杯',500+6*90,730,34,RED,{al:'center'})}}});
},
'10-3':()=>{
V=mk({grade:'二上',code:'10-3',unit:'容量與重量',title:'重量的比較',pal:0,ck:'bear',dt:'天平',stageTitle:'熊熊的天平',stageSub:'往下沉的比較重',
caps:[[0,'哪個比較重？','掂一掂！'],[4,'差不多重時，','用天平比。'],[8,'天平往下沉的','那一邊比較重！'],[12.5,'兩邊一樣高，','表示一樣重。'],[17,'一塊黏土','捏扁了。'],[21,'分成 3 小塊，','重量會變嗎？'],[25,'沒加、沒拿走，','重量不變！'],[29.5,'換你試試：','哪邊重？'],[37,'看天平，','往下沉的比較重！']],
side:[[9,'往下沉 → 比較重',1],[13,'一樣高 → 一樣重'],[25.5,'形狀變，重量不變']],
tryQ:'天平左邊放蘋果，右邊放橘子，右邊往下沉，誰比較重？',tryA:[[31.5,'右邊往下沉'],[33.5,'橘子比較重',1]],
stage(t){let tilt=0;if(t>8&&t<12.5)tilt=-.18*sm((t-8.2)/.8);const R=t<12.5?()=>obj('apple',0,-55,1.4):()=>obj('orange',0,-55,1.4);
 if(t<17)balance(700,800,tilt,()=>{obj('ball',0,-55,1.6,{c:'#8fb3d9'})},R);
 else{const p=sm((t-21.2)/.8);balance(700,800,0,()=>{if(p<1)sticker(()=>{X.beginPath();X.ellipse(0,-50,70,lerp(40,20,sm((t-17.3)/1)),0,0,7)},'#f27a8a',{border:10,lw:4});else for(let i=0;i<3;i++)sticker(()=>{X.beginPath();X.arc(-50+i*50,-40,24,0,7)},'#f27a8a',{border:8,lw:4})},()=>obj('box',0,-55,1.5));if(t>25)tag(700,1100,'一樣重',48,{sc:pop(t,25.2),bg:YEL,col:RED})}
 if(t>8&&t<12.5)tag(320,1000,'往下沉 → 重',40,{sc:pop(t,8.6),bg:YEL,col:RED});if(t>12.5&&t<17)tag(700,1100,'一樣高 → 一樣重',40,{sc:pop(t,12.7)})}});
},
'10-4':()=>{
V=mk({grade:'二上',code:'10-4',unit:'容量與重量',title:'用積木比重量',pal:1,ck:'pig',dt:'積木',stageTitle:'小豬秤文具',stageSub:'用一樣的積木當單位',
caps:[[0,'膠水和剪刀，','誰比較重？'],[4,'膠水和','6 個積木一樣重。'],[9,'剪刀和','9 個積木一樣重。'],[14,'9＞6，','剪刀比較重！'],[18,'重多少？','9－6＝3 個積木'],[22,'用不同大小的東西，','不能直接比個數！'],[26,'單位要一樣，','才能比。'],[29.5,'換你試試：','誰重？'],[37,'用一樣的單位，','數個數比重量！']],
side:[[5,'膠水＝6 個積木'],[10,'剪刀＝9 個積木'],[15,'積木多 → 比較重',1],[23,'單位要一樣']],
tryQ:'用同一種積木量：鉛筆盒 12 個、水壺 15 個，誰重？重幾個積木？',tryA:[[31.5,'水壺比較重'],[33.5,'重 3 個積木',1]],
sfx:[[4.3,'run',6,.2],[9.3,'run',9,.2]],
stage(t){const blocks=n=>()=>{for(let i=0;i<n;i++)sticker(()=>rr(-75+(i%3)*50,-70-Math.floor(i/3)*44,44,40,6),'#ffd84d',{border:6,lw:3})};
 if(t<9){const n=t<4?0:Math.min(6,Math.floor((t-4.3)/.2)+1);balance(700,820,0,()=>{sticker(()=>rr(-30,-110,60,100,14),'#bfe3f5',{border:10,lw:4});T('膠水',0,-50,24,INK,{al:'center'})},blocks(n))}
 else if(t<22){const n=Math.min(9,Math.floor((t-9.3)/.2)+1);balance(700,820,0,()=>{sticker(()=>{X.beginPath();X.ellipse(-20,-50,30,40,.5,0,7);X.ellipse(20,-50,30,40,-.5,0,7)},'#f27a8a',{border:10,lw:4});T('剪刀',0,-40,24,INK,{al:'center'})},blocks(n));
  tag(300,1080,'膠水 6 個',36);tag(700,1080,'剪刀 9 個',36,{bg:t>14?YEL:'#fff',col:t>14?RED:INK});if(t>18)tag(1100,1080,'重 3 個',36,{sc:pop(t,18.2),col:RED})}
 else{balance(700,820,0,()=>{for(let i=0;i<4;i++)sticker(()=>rr(-70+(i%2)*70,-100-Math.floor(i/2)*60,60,56,8),'#9ad08a',{border:8,lw:4})},()=>{for(let i=0;i<4;i++)sticker(()=>rr(-60+(i%4)*32,-50,28,24,5),'#ffd84d',{border:5,lw:3})});tag(700,1080,'大小不同，不能比個數！',40,{sc:pop(t,22.3),col:RED})}}});
},
'10-5':()=>{
V=mk({grade:'二上',code:'10-5',unit:'容量與重量',title:'重量的遞移律',pal:2,ck:'cat',dt:'排順序',stageTitle:'動物蹺蹺板',stageSub:'兩兩比較，再排順序',
caps:[[0,'小熊、小貓、兔子，','誰最重？'],[4,'小熊和小貓比：','小熊比較重。'],[9,'小貓和兔子比：','小貓比較重。'],[14,'所以小熊','比兔子重！'],[18,'排排看：','小熊＞小貓＞兔子'],[22.5,'不用真的比，','也能知道！'],[26,'找出每次','比較重的那一個。'],[29.5,'換你試試：','誰最重？'],[37,'兩兩比較，','就能排出順序！']],
side:[[5,'小熊＞小貓'],[10,'小貓＞兔子'],[15,'所以小熊＞兔子',1],[19,'小熊＞小貓＞兔子']],
tryQ:'鳳梨比蘋果重，蘋果比橘子重，誰最重？誰最輕？',tryA:[[31.5,'鳳梨＞蘋果＞橘子'],[33.5,'鳳梨最重、橘子最輕',1]],
sfx:[[4.3,'click'],[9.3,'click']],
stage(t){if(t<14){const pair=t<9?[['bear','小熊'],['cat','小貓']]:[['cat','小貓'],['bunny','兔子']];const tilt=-.15*sm((t-(t<9?4.3:9.3))/.8);balance(700,860,tilt,()=>critter(0,-95,.55,pair[0][0],t,'happy'),()=>critter(0,-95,.5,pair[1][0],t,'smile',{ph:1}),{w:400});T(pair[0][1],380,1150,38,INK,{al:'center'});T(pair[1][1],1020,1150,38,INK,{al:'center'})}
 else{[['bear','小熊'],['cat','小貓'],['bunny','兔子']].forEach(([k,n],i)=>{const s=pop(t,14.2+i*.4);if(s<=0)return;critter(330+i*370,880,.9*s,k,t,'happy',{ph:i});T(n,330+i*370,1080,40,INK,{al:'center'})});if(t>18){T('＞',515,900,80,RED,{al:'center'});T('＞',885,900,80,RED,{al:'center'})}if(t>14.5&&t<18)tag(700,640,'小熊比兔子重',44,{bg:YEL,col:RED})}}});
},
'2-1':()=>{
V=mk({grade:'二上',code:'2-1',unit:'二位數的直式加減',title:'加法直式',pal:0,ck:'frog',dt:'＋',stageTitle:'青蛙的直式',stageSub:'個位對個位，十位對十位',
caps:[[0,'27＋36，','用直式怎麼算？'],[4,'個位對個位，','十位對十位。'],[8,'先算個位：','7＋6＝13'],[12,'寫 3，','進 1 到十位！'],[16,'十位：2＋3＋1＝6，','答案 63'],[20.5,'70＋50：','十位 7＋5＝12'],[25,'十位滿 10，','進 1 到百位，是 120！'],[29.5,'換你試試：','48＋35＝？'],[37,'從個位算起，','滿 10 要進位！']],
side:[[5,'個位、十位對齊'],[13,'滿 10 進 1',1],[17,'27＋36＝63'],[26,'70＋50＝120']],
tryQ:'48＋35＝？用直式算算看。',tryA:[[31.5,'8＋5＝13，進 1'],[33,'4＋3＋1＝8'],[34.5,'83',1]],
sfx:[[8.3,'pop'],[12.3,'pop'],[16.3,'chime'],[25.3,'chime']],
stage(t){if(t<20.5){vcalc(420,720,27,36,'＋',t,9,7.2);if(t>8&&t<12)tag(1000,760,'7＋6＝13',44,{sc:pop(t,8.2)});if(t>12&&t<16)tag(1000,760,'寫 3，進 1',44,{sc:pop(t,12.2),col:RED})}
 else{vcalc(420,720,70,50,'＋',t,22,3);if(t>25)tag(1000,800,'十位滿 10 → 百位 1',40,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'2-2':()=>{
V=mk({grade:'二上',code:'2-2',unit:'二位數的直式加減',title:'減法直式',pal:1,ck:'fox',dt:'－',stageTitle:'狐狸的直式',stageSub:'個位不夠減，向十位借 1',
caps:[[0,'42－17，','用直式怎麼算？'],[4,'先算個位：','2 不夠減 7！'],[8,'向十位借 1，','個位變 12。'],[12,'12－7＝5，','十位剩 3。'],[16,'3－1＝2，','答案 25'],[20.5,'驗算：','25＋17＝42 ✓'],[25,'80－36：','個位 0 也要借！'],[29.5,'換你試試：','63－28＝？'],[37,'借了以後，','十位記得少 1！']],
side:[[5,'從個位開始減'],[9,'不夠減，借 1 當 10',1],[17,'42－17＝25'],[21,'答案＋減數＝被減數']],
tryQ:'63－28＝？用直式算，再用加法驗算。',tryA:[[31.5,'13－8＝5'],[33,'5－2＝3'],[34.5,'35（35＋28＝63）',1]],
sfx:[[8.3,'pop'],[16.3,'chime'],[21,'chime']],
stage(t){if(t<25){vcalc(420,720,42,17,'－',t,8,8);if(t>4&&t<8)tag(1000,760,'2 不夠減 7',44,{sc:pop(t,4.2),col:RED});if(t>20.5)eq(1000,780,['25','＋','17','＝','42'],56,20.7,t,.25,{al:'center',col:i=>i===4?GRN:INK})}
 else vcalc(420,720,80,36,'－',t,26,1.5)}});

},
'2-3':()=>{
V=mk({grade:'二上',code:'2-3',unit:'二位數的直式加減',title:'加加減減',pal:2,ck:'bunny',dt:'多？少？',stageTitle:'兔兔比多少',stageSub:'先想：要找的比較多還是比較少？',
caps:[[0,'「比……多」「比……少」，','加還是減？'],[4,'妹妹 20 元，','哥哥比她多 5 元。'],[8.5,'哥哥比較多，','20＋5＝25 元'],[13,'弟弟比妹妹少 6 元，','弟弟比較少。'],[17,'所以用減法：','20－6＝14 元'],[21,'原價 60 元，便宜 15 元：','60－15＝45 元'],[25.5,'便宜就是','比原來少！'],[29.5,'換你試試：','貴多少？'],[37,'找多的用加，','找少的用減！']],
side:[[9.5,'比……多 → 加'],[18,'比……少 → 減',1],[22,'便宜 → 減']],
tryQ:'鉛筆盒 85 元，筆記本 38 元，鉛筆盒比筆記本貴多少元？',tryA:[[31.5,'大的減小的'],[33,'85－38'],[34.5,'47 元',1]],
stage(t){if(t<21){pwBar(360,700,400,[{v:20,c:'#f7b6c2',l:'妹妹 20'}]);if(t>4)pwBar(360,830,500,[{v:20,c:'#bfe3f5',l:'20'},{v:5,c:'#ffd84d',l:'＋5'}]);T('妹妹',250,745,36,MUT);if(t>4)T('哥哥',250,875,36,MUT);
  if(t>13)pwBar(360,960,280,[{v:14,c:'#c9e7b5',l:'？'}]),T('弟弟',250,1005,36,MUT),T('少 6',700,1005,36,RED);
  if(t>8.5)tag(1150,880,'20＋5＝25',40,{sc:pop(t,8.7)});if(t>17)tag(1150,1000,'20－6＝14',40,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{pwBar(300,760,800,[{v:45,c:'#f7b6c2',l:'特價？'},{v:15,c:'#ddd',l:'便宜 15'}],'原價 60 元');eq(700,1000,['60','－','15','＝','45'],64,22,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'3-1':()=>{
V=mk({grade:'二上',code:'3-1',unit:'量長度',title:'個別單位的測量',pal:3,ck:'mouse',dt:'迴紋針',stageTitle:'小鼠量鉛筆',stageSub:'用迴紋針當單位',
caps:[[0,'用迴紋針量鉛筆，','要幾個？'],[4,'大迴紋針：','5 個'],[8.5,'小迴紋針：','8 個'],[13,'單位越短，','次數越多！'],[17,'比兩條緞帶：','要用同一個單位。'],[21.5,'綠緞帶 7 次，紅緞帶 5 次，','綠的長！'],[26,'手掌大小不同，','量出來會不一樣。'],[29.5,'換你試試：','誰的次數多？'],[37,'用同一個單位，','才能比長短！']],
side:[[9.5,'單位長 → 次數少'],[13.5,'單位短 → 次數多',1],[22.5,'同一單位才能比']],
tryQ:'用鉛筆量桌子是 6 枝，用橡皮擦量會比 6 次多還是少？',tryA:[[31.5,'橡皮擦比較短'],[33.5,'比 6 次多',1]],
sfx:[[4.3,'run',5,.3],[8.8,'run',8,.2],[17.3,'run',7,.15]],
stage(t){const clip=(x,y,w,c)=>{X.save();X.strokeStyle=c;X.lineWidth=6;rr(x+4,y,w-8,30,15);X.stroke();X.restore()};
 if(t<17){sticker(()=>rr(220,640,800,46,23),'#f6c66b',{border:12,lw:5});X.fillStyle='#f4a3b4';X.fillRect(980,645,36,36);
  const n1=t<4?0:Math.min(5,Math.floor((t-4.3)/.3)+1);for(let i=0;i<n1;i++)clip(220+i*160,740,160,BLU);
  const n2=t<8.5?0:Math.min(8,Math.floor((t-8.8)/.2)+1);for(let i=0;i<n2;i++)clip(220+i*100,820,100,RED);
  if(t>5.5)T('5 個',1100,770,40,BLU);if(t>10.5)T('8 個',1100,850,40,RED);if(t>13)tag(640,1000,'短的單位 → 次數多',44,{sc:pop(t,13),bg:YEL,col:RED})}
 else{[[7,'#9ad08a',700],[5,'#f27a8a',840]].forEach(([n,c,y],j)=>{X.save();rr(220,y,n*120,44,22);X.fillStyle=c;X.fill();X.restore();const k=t<17.3?0:Math.min(n,Math.floor((t-17.3-j*1.2)/.15)+1);for(let i=0;i<k;i++)clip(220+i*120,y+60,120,INK);T(n+' 次',260+n*120,y+40,40,INK)});
  if(t>21.5)tag(900,1080,'綠緞帶比較長',44,{sc:pop(t,21.7),bg:YEL,col:RED})}}});

},
'3-2':()=>{
V=mk({grade:'二上',code:'3-2',unit:'量長度',title:'認識公分',pal:0,ck:'owl',dt:'1 cm',stageTitle:'貓頭鷹的尺',stageSub:'1 大格是 1 公分',
caps:[[0,'大家都用一樣的單位，','就是公分！'],[4,'尺上 1 大格，','是 1 公分。'],[8.5,'1 公分','也寫成 1 cm。'],[12.5,'5 個 1 公分，','是 5 公分。'],[17,'10 個 1 公分，','是 10 公分。'],[21.5,'長度要寫','數字和單位！'],[25.5,'寫 7 公分，','或 7 cm。'],[29.5,'換你試試：','幾公分？'],[37,'幾個 1 公分，','就是幾公分！']],
side:[[5,'1 大格＝1 公分'],[9.5,'1 公分＝1 cm'],[13.5,'5 個 1 公分＝5 公分',1],[22.5,'要寫單位']],
tryQ:'6 個 1 公分接起來是幾公分？寫成幾 cm？',tryA:[[31.5,'6 公分'],[33.5,'6 cm',1]],
sfx:[[12.8,'run',5,.3],[17.3,'run',10,.15]],
stage(t){const ppc=100,x0=220,ry=880;X.save();sticker(()=>rr(x0-30,ry,10*ppc+60,120,18),'#f6e7a8',{border:12,lw:5});for(let i=0;i<=10;i++){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x0+i*ppc,ry);X.lineTo(x0+i*ppc,ry+45);X.stroke();T(String(i),x0+i*ppc,ry+95,36,INK,{al:'center'})}X.restore();
 if(t>4&&t<12.5){X.save();X.globalAlpha=.5;X.fillStyle=YEL;X.fillRect(x0,ry,ppc,45);X.restore();tag(x0+ppc/2,ry-60,t<8.5?'1 公分':'1 cm',36,{sc:pop(t,4.2)})}
 const n=t<12.5?0:t<17?Math.min(5,Math.floor((t-12.8)/.3)+1):Math.min(10,Math.floor((t-17.3)/.15)+1);for(let i=0;i<n;i++){X.save();rr(x0+i*ppc+3,ry-90,ppc-6,60,12);X.fillStyle=i%2?'#8fb3d9':'#f7b6c2';X.fill();X.restore()}
 if(t>12.5&&t<21.5&&n>0)tag(x0+n*ppc/2,700,`${n} 個 1 公分＝${n} 公分`,44,{bg:YEL,col:RED});
 if(t>21.5){sticker(()=>rr(x0,ry-100,7*ppc,50,25),'#9ad08a',{border:10,lw:4});tag(700,680,'7 公分（7 cm）',52,{sc:pop(t,22),bg:YEL,col:RED})}}});

},
'3-3':()=>{
V=mk({grade:'二上',code:'3-3',unit:'量長度',title:'用尺量長度',pal:1,ck:'chick',dt:'0',stageTitle:'小雞量蠟筆',stageSub:'從 0 開始量',
caps:[[0,'用尺量長度，','從哪裡開始？'],[4,'一端對齊','刻度 0！'],[8,'另一端對到 7，','就是 7 公分。'],[12.5,'沒剛好對齊，','說「大約」幾公分。'],[17,'尺斷掉沒有 0？','數中間有幾大格！'],[21.5,'從 4 量到 10：','10－4＝6 公分'],[26,'畫直線：','從 0 畫到要的刻度。'],[29.5,'換你試試：','長幾公分？'],[37,'對齊 0，','或用後面減前面！']],
side:[[5,'一端對齊 0'],[9,'另一端對到幾就是幾'],[22.5,'後面刻度－前面刻度',1]],
tryQ:'紙條從刻度 3 量到刻度 11，長幾公分？',tryA:[[31.5,'11－3'],[33.5,'8 公分',1]],
sfx:[[4.3,'pop'],[8.3,'pop'],[21.8,'whoosh']],
stage(t){const ppc=100,x0=220,ry=900;X.save();sticker(()=>rr(x0-30,ry,11*ppc+60,120,18),'#f6e7a8',{border:12,lw:5});for(let i=0;i<=11;i++){X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(x0+i*ppc,ry);X.lineTo(x0+i*ppc,ry+45);X.stroke();T(String(i),x0+i*ppc,ry+95,36,INK,{al:'center'})}X.restore();
 if(t<17){const L=t<12.5?7:6.8;sticker(()=>{rr(x0,ry-100,L*ppc,60,20)},'#f27a8a',{border:10,lw:4});if(t>4)X.strokeStyle=RED,X.lineWidth=4,X.beginPath(),X.moveTo(x0,ry-120),X.lineTo(x0,ry+50),X.stroke();
  if(t>8)tag(x0+L*ppc,ry-160,t<12.5?'7 公分':'大約 7 公分',40,{sc:pop(t,8.2),bg:YEL,col:RED})}
 else if(t<26){const a=4,b=10;sticker(()=>rr(x0+a*ppc,ry-100,(b-a)*ppc,60,20),'#8fb3d9',{border:10,lw:4});X.fillStyle='rgba(244,241,248,.85)';X.fillRect(x0-40,ry-5,ppc*2.3,140);T('斷掉',x0+60,ry+70,32,MUT,{al:'center'});
  for(let i=0;i<6;i++)if(t>18+i*.3)T(String(i+1),x0+(a+i+.5)*ppc,ry-120,30,RED,{al:'center'});if(t>21.5)tag(760,700,'10－4＝6 公分',48,{sc:pop(t,21.8),bg:YEL,col:RED})}
 else{const p=sm((t-26.3)/1.5);X.strokeStyle=INK;X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(x0,ry-40);X.lineTo(x0+5*ppc*p,ry-40);X.stroke();if(p>=1)tag(x0+5*ppc,ry-110,'5 公分',36)}}});

},
'3-4':()=>{
V=mk({grade:'二上',code:'3-4',unit:'量長度',title:'長度的加減',pal:2,ck:'cat',dt:'＋－公分',stageTitle:'小貓的毛線',stageSub:'接起來用加，剪掉用減',
caps:[[0,'長度也能','加加減減！'],[4,'4 公分和 7 公分，','接起來多長？'],[8.5,'接起來用加法：','4＋7＝11 公分'],[13,'12 公分的毛線，','剪掉 4 公分。'],[17.5,'剪掉用減法：','12－4＝8 公分'],[22,'紅線 9 公分，藍線 5 公分，','紅的長多少？'],[26,'長的減短的：','9－5＝4 公分'],[29.5,'換你試試：','接起來多長？'],[37,'接起來加，','剪掉、比長短用減！']],
side:[[9.5,'接起來 → 加法'],[18.5,'剪掉 → 減法'],[27,'比長多少 → 長的減短的',1]],
tryQ:'一條 15 公分的緞帶，用掉 6 公分，再接上 3 公分，現在多長？',tryA:[[31.5,'15－6＝9'],[33,'9＋3＝12'],[34.5,'12 公分',1]],
stage(t){const u=60;if(t<13){const p=sm((t-5)/1);sticker(()=>rr(240,720,4*u,40,20),'#f27a8a',{border:10,lw:4});sticker(()=>rr(lerp(700,240+4*u,p),lerp(820,720,p),7*u,40,20),'#8fb3d9',{border:10,lw:4});T('4',240+2*u,700,34,RED,{al:'center'});T('7',lerp(700,240+4*u,p)+3.5*u,lerp(800,700,p),34,BLU,{al:'center'});
  eq(700,1000,['4','＋','7','＝','11'],64,8.7,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else if(t<22){const cut=sm((t-14)/.8);sticker(()=>rr(240,720,8*u,40,20),'#9ad08a',{border:10,lw:4});X.save();X.globalAlpha=1-cut*.6;sticker(()=>rr(240+8*u+cut*40,720+cut*40,4*u,40,20),'#9ad08a',{border:10,lw:4});X.restore();T('剪掉 4',240+10*u+40,700,34,RED,{al:'center'});T('12 公分',240+6*u,680,34,INK,{al:'center'});
  eq(700,1000,['12','－','4','＝','8'],64,17.7,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{sticker(()=>rr(240,720,9*u,40,20),'#f27a8a',{border:10,lw:4});sticker(()=>rr(240,820,5*u,40,20),'#8fb3d9',{border:10,lw:4});X.save();X.setLineDash([8,8]);X.strokeStyle=RED;X.lineWidth=3;X.beginPath();X.moveTo(240+5*u,700);X.lineTo(240+5*u,880);X.stroke();X.restore();if(t>23)tag(240+7*u,920,'多 4 公分',36,{sc:pop(t,26.2),bg:YEL,col:RED});T('9',240+9*u+30,755,34,RED);T('5',240+5*u+30,855,34,BLU)}}});

},
'4-1':()=>{
V=mk({grade:'二上',code:'4-1',unit:'加減關係與應用',title:'加減關係',pal:3,ck:'panda',dt:'部分＋部分',stageTitle:'熊貓的線段圖',stageSub:'部分＋部分＝全部',
caps:[[0,'一個圖，','可以寫幾個算式？'],[4,'14 和 6 合起來，','是全部 20。'],[8.5,'兩個加法：','14＋6＝20、6＋14＝20'],[13.5,'全部減一個部分：','20－14＝6'],[18,'另一個減法：','20－6＝14'],[22.5,'一個圖，','四個算式！'],[26,'減法要用','全部去減！'],[29.5,'換你試試：','寫出四個算式'],[37,'先找全部，','再找兩個部分！']],
side:[[5,'部分＋部分＝全部'],[14.5,'全部－部分＝另一部分',1],[23.5,'一圖四式']],
tryQ:'用 9、16、25 寫出兩個加法和兩個減法算式。',tryA:[[31.5,'9＋16＝25'],[33,'16＋9＝25'],[34.5,'25－9＝16'],[36,'25－16＝9',1]],
stage(t){pwBar(240,700,1000,[{v:14,c:'#f7b6c2',l:'14',a:t>13.5&&t<18?.35:1},{v:6,c:'#bfe3f5',l:'6',a:t>18&&t<22.5?.35:1}],'全部 20');
 eq(500,900,['14','＋','6','＝','20'],52,8.7,t,.25,{al:'center'});eq(980,900,['6','＋','14','＝','20'],52,10,t,.25,{al:'center'});eq(500,1060,['20','－','14','＝','6'],52,13.7,t,.25,{al:'center',col:i=>i===4?RED:INK});eq(980,1060,['20','－','6','＝','14'],52,18.2,t,.25,{al:'center',col:i=>i===4?RED:INK})}});

},
'4-2':()=>{
V=mk({grade:'二上',code:'4-2',unit:'加減關係與應用',title:'用加減關係驗算',pal:0,ck:'owl',dt:'驗算',stageTitle:'貓頭鷹的檢查站',stageSub:'算完再檢查一次',
caps:[[0,'算完了，','怎麼知道對不對？'],[4,'60－24＝36，','用加法檢查。'],[8.5,'36＋24＝60，','和原來一樣，對了！'],[13,'這叫做','驗算。'],[16.5,'35＋45＝80，','用減法檢查：'],[20.5,'80－45＝35，','對了！'],[24.5,'72－38＝44？','44＋38＝82，不對！'],[29.5,'換你試試：','怎麼驗算？'],[37,'驗算，','幫你找出算錯的地方！']],
side:[[9.5,'減法用加法驗算'],[21,'加法用減法驗算'],[25.5,'不一樣就要重算',1]],
tryQ:'53－27＝26，用加法驗算看看對不對。',tryA:[[31.5,'26＋27'],[33,'＝53'],[34.5,'對了 ✓',1]],
sfx:[[9,'chime'],[21,'chime'],[25,'pop']],
stage(t){if(t<16.5){eq(700,720,['60','－','24','＝','36'],72,4.2,t,.25,{al:'center'});eq(700,880,['36','＋','24','＝','60'],72,8.7,t,.25,{al:'center',col:i=>i===4?GRN:INK});if(t>10)tag(700,1030,'一樣 ✓',48,{sc:pop(t,10),bg:YEL,col:GRN})}
 else if(t<24.5){eq(700,720,['35','＋','45','＝','80'],72,16.7,t,.25,{al:'center'});eq(700,880,['80','－','45','＝','35'],72,20.7,t,.25,{al:'center',col:i=>i===4?GRN:INK});if(t>22)tag(700,1030,'對了 ✓',48,{sc:pop(t,22),bg:YEL,col:GRN})}
 else{eq(700,720,['72','－','38','＝','44'],72,24.6,t,.2,{al:'center'});eq(700,880,['44','＋','38','＝','82'],72,25.5,t,.2,{al:'center',col:i=>i===4?RED:INK});if(t>27)tag(700,1030,'82 不是 72，要重算！',44,{sc:pop(t,27),col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'二上',code:'4-3',unit:'加減關係與應用',title:'加減應用問題',pal:1,ck:'bunny',dt:'？',stageTitle:'兔兔摺紙星',stageSub:'畫線段圖找「？」',
caps:[[0,'不知道的部分，','怎麼找？'],[4,'我摺 6 顆，','和媽媽共摺 20 顆。'],[8.5,'畫線段圖：','全部 20，我 6，媽媽？'],[13,'找部分用減法：','20－6＝14 顆'],[17.5,'30 顆蛋用掉一些，','剩 22 顆。'],[21.5,'用掉＝原來－剩下：','30－22＝8 顆'],[25.5,'求原來呢？','用掉＋剩下！'],[29.5,'換你試試：','原來有幾張？'],[37,'先畫圖，','再決定加或減！']],
side:[[9.5,'先畫線段圖'],[14,'全部－部分＝另一部分',1],[22.5,'原來－剩下＝用掉'],[26.5,'用掉＋剩下＝原來']],
tryQ:'貼紙送出 15 張，還剩 28 張，原來有幾張？',tryA:[[31.5,'用掉＋剩下'],[33,'15＋28'],[34.5,'43 張',1]],
stage(t){if(t<17.5){pwBar(240,720,1000,[{v:6,c:'#f7b6c2',l:'我 6'},{v:14,c:'#bfe3f5',l:t>13?'14':'媽媽？'}],'共 20 顆');eq(740,1000,['20','－','6','＝','14'],68,13.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{pwBar(240,720,1000,[{v:8,c:'#ddd',l:t>21.5?'用掉 8':'用掉？'},{v:22,c:'#ffd84d',l:'剩 22'}],'原來 30 顆');eq(740,1000,['30','－','22','＝','8'],68,21.7,t,.3,{al:'center',col:i=>i===4?RED:INK});if(t>25.5)tag(740,1140,'原來＝用掉＋剩下',40,{sc:pop(t,25.7)})}}});

},
'5-1':()=>{
V=mk({grade:'二上',code:'5-1',unit:'面積的大小比較',title:'面積的直接比較',pal:2,ck:'cat',dt:'面積',stageTitle:'小貓比卡片',stageSub:'面的大小叫做面積',
caps:[[0,'哪一張卡片','比較大？'],[4,'面的大小，','叫做面積。'],[8,'一角對齊，','疊在一起比！'],[12.5,'露出來的那一張，','面積比較大。'],[17,'卡片放進信封，','被完全蓋住。'],[21,'信封的面積','比較大！'],[25,'同樣是正方形，','邊長的面積大。'],[29.5,'換你試試：','哪個面積大？'],[37,'看不出來時，','就疊疊看！']],
side:[[5,'面的大小＝面積'],[9,'一角對齊疊在一起'],[13.5,'露出來的比較大',1]],
tryQ:'手帕和課本一角對齊疊在一起，課本露出一截，誰的面積大？',tryA:[[31.5,'露出來的大'],[33.5,'課本',1]],
sfx:[[8.3,'whoosh'],[17.3,'whoosh']],
stage(t){if(t<17){const p=sm((t-8.2)/1.2);sticker(()=>rr(lerp(260,400,0),640,380,300,24),'#f7b6c2',{border:12,lw:5});X.save();X.globalAlpha=.9;sticker(()=>rr(lerp(760,400,p),lerp(700,640,p),300,240,24),'#8fb3d9',{border:12,lw:5});X.restore();
  if(t>12.5){X.save();X.strokeStyle=RED;X.lineWidth=6;X.setLineDash([12,10]);rr(400,640,380,300,24);X.stroke();X.restore();tag(600,1020,'粉紅的露出來 → 比較大',40,{sc:pop(t,12.7),bg:YEL,col:RED})}}
 else if(t<25){const p=sm((t-17.3)/1.2);sticker(()=>rr(400,640,460,320,24),'#f6d58a',{border:12,lw:5});X.save();X.beginPath();X.moveTo(400,640);X.lineTo(630,800);X.lineTo(860,640);X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.restore();sticker(()=>rr(460,lerp(380,680,p),300,200,20),'#bfe3f5',{border:10,lw:4});if(t>21)tag(630,1040,'信封比較大',44,{sc:pop(t,21.2),bg:YEL,col:RED})}
 else{sticker(()=>rr(300,660,200,200,16),'#9ad08a',{border:12,lw:5});sticker(()=>rr(640,600,320,320,16),'#f27a8a',{border:12,lw:5});tag(800,1000,'邊比較長 → 面積大',40,{sc:pop(t,25.5)})}}});

},
'5-2':()=>{
V=mk({grade:'二上',code:'5-2',unit:'面積的大小比較',title:'面積的間接比較',pal:3,ck:'owl',dt:'描下來',stageTitle:'貓頭鷹的描圖紙',stageSub:'不能疊時，想別的辦法',
caps:[[0,'書上的兩張照片，','不能撕下來比？'],[4,'用薄紙','描下來！'],[8.5,'剪下來，','再疊在一起比。'],[13,'甲比較大！',''],[16.5,'桌面比報紙大，','報紙比課本大。'],[21,'那桌面和課本？','桌面比較大！'],[25,'用中間的東西','來比較。'],[29.5,'換你試試：','誰最大？'],[37,'描下來或找中間，','都能比面積！']],
side:[[5,'描下來、剪下來再比'],[17.5,'找一樣當中間來比'],[22,'桌面＞報紙＞課本',1]],
tryQ:'甲板子比乙板子大，乙板子比丙板子大，哪一塊最大？',tryA:[[31.5,'甲＞乙＞丙'],[33.5,'甲最大',1]],
stage(t){if(t<16.5){sticker(()=>rr(240,620,700,460,20),'#fff',{border:14,lw:5});[[300,700,260,200,'#f7b6c2','甲'],[620,720,220,170,'#bfe3f5','乙']].forEach(([x,y,w,h,c,n])=>{X.save();rr(x,y,w,h,14);X.fillStyle=c;X.fill();X.restore();T(n,x+w/2,y+h/2+18,48,INK,{al:'center'})});
  if(t>4){const p=sm((t-4.3)/1.5);X.save();X.strokeStyle=RED;X.lineWidth=5;X.setLineDash([10,8]);rr(300,700,260*p,200,14);X.stroke();X.restore()}
  if(t>8.5){const p=sm((t-8.7)/1.2);X.save();X.globalAlpha=.75;rr(lerp(1020,620,p),lerp(700,720,p),260,200,14);X.fillStyle='#f7b6c2';X.fill();X.restore();if(t>13)tag(1150,1000,'甲比較大',44,{sc:pop(t,13),bg:YEL,col:RED})}}
 else{[['桌面',380,'#f6d58a'],['報紙',300,'#e9e9e9'],['課本',220,'#8fb3d9']].forEach(([n,w,c],i)=>{const s=pop(t,16.8+i*.6);if(s<=0)return;X.save();X.translate(360+i*330,860);X.scale(s,s);sticker(()=>rr(-w/2,-w*.35,w,w*.7,18),c,{border:12,lw:5});T(n,0,14,44,INK,{al:'center'});X.restore()});
  if(t>17.5)T('＞',530,880,70,RED,{al:'center'});if(t>18.5)T('＞',860,880,70,RED,{al:'center'});if(t>21)tag(700,1100,'桌面＞課本',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'5-3':()=>{
V=mk({grade:'二上',code:'5-3',unit:'面積的大小比較',title:'數格子比面積',pal:0,ck:'frog',dt:'格子',stageTitle:'青蛙鋪地磚',stageSub:'用一樣大的格子',
caps:[[0,'形狀不一樣，','怎麼比面積？'],[4,'用一樣大的格子','鋪滿它！'],[8,'甲：','一共 8 格。'],[12.5,'乙：','一共 7 格。'],[16.5,'8＞7，','甲的面積比較大！'],[20.5,'1 排 6 格，','2 排 3 格。'],[24.5,'都是 6 格，','面積一樣大！'],[29.5,'換你試試：','哪個大？'],[37,'格子一樣大，','數格數就能比！']],
side:[[5,'用一樣大的格子'],[17,'格子多 → 面積大',1],[25.5,'格數一樣 → 面積一樣']],
tryQ:'甲鋪了 12 格，乙鋪了 10 格（格子一樣大），誰的面積大？大幾格？',tryA:[[31.5,'甲比較大'],[33.5,'大 2 格',1]],
sfx:[[8.2,'run',8,.2],[12.7,'run',7,.2]],
stage(t){const u=80;if(t<20.5){gridShape(240,640,u,[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2]],'#f7b6c2',8.2,t,{dt:.2,num:1});gridShape(760,640,u,[[0,0],[1,0],[2,0],[3,0],[1,1],[2,1],[3,1]],'#bfe3f5',12.7,t,{dt:.2,num:1});
  T('甲',360,1000,44,INK,{al:'center'});T('乙',920,1000,44,INK,{al:'center'});if(t>16.5)tag(640,1120,'8＞7，甲比較大',44,{sc:pop(t,16.7),bg:YEL,col:RED})}
 else{const c1=[0,1,2,3,4,5].map(i=>[i,0]),c2=[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]];gridShape(200,700,u,c1,'#9ad08a',20.7,t,{dt:.1,num:1});gridShape(820,660,u,c2,'#f6c66b',21.5,t,{dt:.1,num:1});if(t>24.5)tag(660,1060,'都是 6 格，一樣大',44,{sc:pop(t,24.7),bg:YEL,col:RED})}}});

},
'6-1':()=>{
V=mk({grade:'二上',code:'6-1',unit:'兩步驟的加減',title:'兩步驟的加法問題',pal:1,ck:'pig',dt:'＋＋',stageTitle:'小豬收集貼紙',stageSub:'先算什麼，再算什麼？',
caps:[[0,'三個數合起來，','怎麼算？'],[4,'20、30、40 張，','合起來幾張？'],[8,'先算 20＋30＝50，','再加 40。'],[12.5,'50＋40＝90，','可以寫成一個算式。'],[17,'甲 10 張，乙比甲多 5，','丙比乙多 3。'],[21.5,'先算乙：10＋5＝15，','再算丙。'],[25.5,'15＋3＝18，','丙有 18 張！'],[29.5,'換你試試：','共幾顆？'],[37,'先找中間的，','再算最後問的！']],
side:[[9,'20＋30＋40＝90'],[22.5,'先算乙＝15'],[26.5,'再算丙＝18',1]],
tryQ:'紅球 25 顆、黃球 32 顆、藍球 41 顆，一共幾顆？',tryA:[[31.5,'25＋32＝57'],[33,'57＋41'],[34.5,'98 顆',1]],
stage(t){if(t<17){[20,30,40].forEach((v,i)=>bag(330+i*260,760,.85,String(v),['#f7b6c2','#bfe3f5','#ffd84d'][i]));eq(700,1000,['20','＋','30','＋','40','＝','90'],64,8.2,t,.35,{al:'center',col:i=>i===6?RED:INK});if(t>9.5&&t<12.5)tag(570,1100,'先算 20＋30＝50',36)}
 else{const u=26;[['甲',10,'#f7b6c2'],['乙',15,'#bfe3f5'],['丙',18,'#ffd84d']].forEach(([n,v,c],i)=>{const s=sm((t-17.3-i*.8)/.6);if(s<=0)return;T(n,260,720+i*130,40,INK);X.save();rr(320,680+i*130,v*u*s,60,16);X.fillStyle=c;X.fill();X.restore();if(i>0&&s>=1)T(i===1?'＋5':'＋3',320+v*u+40,725+i*130,34,RED);if(s>=1&&(i===0||t>(i===1?21.5:25.5)))T(String(v),320+v*u/2,725+i*130,34,INK,{al:'center'})})}}});

},
'6-2':()=>{
V=mk({grade:'二上',code:'6-2',unit:'兩步驟的加減',title:'兩步驟的減法問題',pal:2,ck:'mouse',dt:'－－',stageTitle:'小鼠的彈珠',stageSub:'連續用掉兩次',
caps:[[0,'用掉兩次，','怎麼算剩多少？'],[4,'50 顆，用掉 20 顆，','又用掉 10 顆。'],[8.5,'一次一次減：','50－20－10＝20'],[13,'也可以先合起來：','20＋10＝30'],[17,'再一次減：','50－30＝20，一樣！'],[21,'40 顆球：紅 15、黃 10，','其他是綠的。'],[25.5,'綠的：','40－15－10＝15 顆'],[29.5,'換你試試：','剩幾元？'],[37,'連續減，','或先合起來再減！']],
side:[[9.5,'50－20－10＝20'],[18,'50－(20＋10)＝20',1],[26.5,'全部－知道的＝其他']],
tryQ:'有 75 元，買文具用 32 元，買點心用 18 元，還剩幾元？',tryA:[[31.5,'75－32＝43'],[33,'43－18'],[34.5,'25 元',1]],
sfx:[[4.5,'run',3,.3]],
stage(t){if(t<21){pwBar(240,760,1000,[{v:20,c:'#ddd',l:'用 20'},{v:10,c:'#e8e0f0',l:'用 10'},{v:20,c:'#9ad08a',l:t>8.5?'剩 20':'？'}],'共 50 顆');eq(740,960,['50','－','20','－','10','＝','20'],56,8.7,t,.3,{al:'center',col:i=>i===6?RED:INK});if(t>13)eq(740,1100,['50','－','30','＝','20'],56,17.2,t,.3,{al:'center',col:i=>i===4?RED:INK}),T('20＋10＝30',740,1180,34,MUT,{al:'center'})}
 else{pwBar(240,760,1000,[{v:15,c:'#f27a8a',l:'紅 15'},{v:10,c:'#ffd84d',l:'黃 10'},{v:15,c:'#9ad08a',l:t>25.5?'綠 15':'綠？'}],'共 40 顆');eq(740,1000,['40','－','15','－','10','＝','15'],60,25.7,t,.3,{al:'center',col:i=>i===6?RED:INK})}}});

},
'6-3':()=>{
V=mk({grade:'二上',code:'6-3',unit:'兩步驟的加減',title:'兩步驟的加減問題',pal:3,ck:'bear',dt:'上車下車',stageTitle:'熊熊公車',stageSub:'照事情發生的順序算',
caps:[[0,'有人上車、有人下車，','怎麼算？'],[4,'車上 30 人，','下車 8 人。'],[8,'30－8＝22，','再上車 5 人。'],[12.5,'22＋5＝27，','現在 27 人！'],[16.5,'一個算式：','30－8＋5＝27'],[21,'兩人共有 70 元，','要買 85 元的玩具。'],[25.5,'不夠！差多少？','85－70＝15 元'],[29.5,'換你試試：','現在幾人？'],[37,'照順序算，','上車加、下車減！']],
side:[[9,'下車 → 減'],[13,'上車 → 加'],[17,'30－8＋5＝27',1],[26,'差＝要付－有的']],
tryQ:'教室有 25 人，出去 7 人，又進來 4 人，現在幾人？',tryA:[[31.5,'25－7＝18'],[33,'18＋4'],[34.5,'22 人',1]],
sfx:[[4.5,'whoosh'],[9,'whoosh']],
stage(t){if(t<21){sticker(()=>rr(300,640,700,280,50),'#f6c66b',{border:14,lw:6});for(let i=0;i<4;i++){X.save();rr(340+i*160,680,120,90,16);X.fillStyle='#bfe3f5';X.fill();X.restore()}[[420,940],[880,940]].forEach(([x,y])=>sticker(()=>{X.beginPath();X.arc(x,y,44,0,7)},INK,{border:10,lw:4}));
  T(t<8?'30 人':t<12.5?'22 人':'27 人',650,880,56,INK,{al:'center'});if(t>4&&t<12)critter(lerp(1080,1300,sm((t-4.5)/1.5)),1040,.5,'cat',t);if(t>8)critter(lerp(1300,1080,sm((t-8.5)/1.5)),1040,.5,'bunny',t);
  eq(650,1180,['30','－','8','＋','5','＝','27'],56,16.7,t,.3,{al:'center',col:i=>i===6?RED:INK})}
 else{pwBar(240,780,1000,[{v:70,c:'#9ad08a',l:'有 70 元'},{v:15,c:'#f27a8a',l:'差？'}],'玩具 85 元');eq(740,1020,['85','－','70','＝','15'],64,25.7,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'7-1':()=>{
V=mk({grade:'二上',code:'7-1',unit:'2、5、4、8 的乘法',title:'倍的問題',pal:0,ck:'chick',dt:'幾個幾',stageTitle:'小雞數蛋',stageSub:'一樣多的好幾份',
caps:[[0,'一盤 3 顆蛋，','4 盤共幾顆？'],[4,'3＋3＋3＋3，','是 4 個 3。'],[9,'4 個 3，','也叫 3 的 4 倍。'],[13.5,'一份有幾個？','有幾份？'],[18,'5＋5＋5＋5＝20，','是 5 的 4 倍。'],[23,'相加的數是一份，','加幾次就是幾倍。'],[29.5,'換你試試：','幾的幾倍？'],[37,'先看一份有幾個，','再看有幾份！']],
side:[[5,'3＋3＋3＋3＝4 個 3'],[10,'4 個 3＝3 的 4 倍',1],[19,'5 的 4 倍＝20']],
tryQ:'6＋6＋6 是幾個 6？是 6 的幾倍？等於多少？',tryA:[[31.5,'3 個 6'],[33,'6 的 3 倍'],[34.5,'＝18',1]],
stage(t){if(t<18){groups('egg',4,3,330,760,230,t,4.2,.5,{pc:3,s:.9,sp:46,lab:g=>'3'});eq(700,1000,['3','＋','3','＋','3','＋','3','＝','12'],56,5,t,.2,{al:'center'});if(t>9)tag(700,1130,'4 個 3＝3 的 4 倍',44,{sc:pop(t,9.2),bg:YEL,col:RED})}
 else{groups('apple',4,5,330,760,230,t,18.2,.4,{pc:3,s:.7,sp:42,lab:g=>'5'});eq(700,1000,['5','＋','5','＋','5','＋','5','＝','20'],56,18.5,t,.2,{al:'center'});if(t>21)tag(700,1130,'5 的 4 倍',44,{sc:pop(t,21),bg:YEL,col:RED})}}});

},
'7-2':()=>{
V=mk({grade:'二上',code:'7-2',unit:'2、5、4、8 的乘法',title:'2 的乘法',pal:0,ck:'bunny',dt:'2×',stageTitle:'兔兔的櫻桃',stageSub:'一份 2 個',
caps:[[0,'一串 2 顆櫻桃，5 串，','共有幾個？'],[4,'2 個 2 個數：','2、4、6…'],[9,'2×5 表示','2 有 5 個。'],[13.5,'2×5＝10，','讀作「二乘以五等於十」'],[18,'2×6 比 2×5','多 1 個 2！'],[22.5,'10＋2＝12，','所以 2×6＝12'],[26,'2 的答案，','都是雙數！'],[29.5,'換你試試：','算算看'],[37,'忘記了，','用前一個答案加 2！']],
side:[[5,'2、4、6、8、10、12…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'多 1 份，答案多 2',1]],
tryQ:'一雙襪子 2 隻，7 雙共幾隻？',tryA:[[31.5,'2 有 7 個'],[33,'2×7'],[34.5,'14 隻',1]],
sfx:[[4.3,'run',5,.6]],
stage(t){if(t<18){groups('candy',5,2,250,760,200,t,4.2,.6,{pc:4,s:.8,sp:46,lab:g=>String(2*(g+1))});if(t>9)eq(700,1080,['2','×','5','＝','10'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('candy',6,2,220,760,166,t,18,.12,{pc:4,s:.6,sp:36});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(220+5*166-166/2,670,166,180,30);X.stroke();X.restore()}
  eq(700,1020,['2×5','＋','2','＝','12'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['2','×','6','＝','12'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'7-3':()=>{
V=mk({grade:'二上',code:'7-3',unit:'2、5、4、8 的乘法',title:'5 的乘法',pal:1,ck:'fox',dt:'5×',stageTitle:'狐狸的五元',stageSub:'一份 5 個',
caps:[[0,'一盒 5 個，3 盒，','共有幾個？'],[4,'5 個 5 個數：','5、10、15…'],[9,'5×3 表示','5 有 3 個。'],[13.5,'5×3＝15，','讀作「五乘以三等於十五」'],[18,'5×4 比 5×3','多 1 個 5！'],[22.5,'15＋5＝20，','所以 5×4＝20'],[26,'5 的答案，','個位是 0 或 5！'],[29.5,'換你試試：','算算看'],[37,'忘記了，','用前一個答案加 5！']],
side:[[5,'5、10、15、20、25…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'多 1 份，答案多 5',1]],
tryQ:'一隻手 5 根手指，6 隻手幾根？',tryA:[[31.5,'5 有 6 個'],[33,'5×6'],[34.5,'30 根',1]],
sfx:[[4.3,'run',3,.6]],
stage(t){if(t<18){groups('cookie',3,5,250,760,333,t,4.2,.6,{pc:3,s:.75,sp:40,lab:g=>String(5*(g+1))});if(t>9)eq(700,1080,['5','×','3','＝','15'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('cookie',4,5,220,760,250,t,18,.12,{pc:3,s:.6,sp:34});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(220+3*250-250/2,670,250,180,30);X.stroke();X.restore()}
  eq(700,1020,['5×3','＋','5','＝','20'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['5','×','4','＝','20'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'7-4':()=>{
V=mk({grade:'二上',code:'7-4',unit:'2、5、4、8 的乘法',title:'4 的乘法',pal:2,ck:'panda',dt:'4×',stageTitle:'熊貓坐車廂',stageSub:'一份 4 個',
caps:[[0,'一節車廂坐 4 人，5 節，','共有幾個？'],[4,'4 個 4 個數：','4、8、12…'],[9,'4×5 表示','4 有 5 個。'],[13.5,'4×5＝20，','讀作「四乘以五等於二十」'],[18,'4×6 比 4×5','多 1 個 4！'],[22.5,'20＋4＝24，','所以 4×6＝24'],[26,'4×5＝20 很好記，','從這裡往前往後推！'],[29.5,'換你試試：','算算看'],[37,'忘記了，','用前一個答案加 4！']],
side:[[5,'4、8、12、16、20…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'多 1 份，答案多 4',1]],
tryQ:'一張桌子 4 隻腳，8 張桌子幾隻腳？',tryA:[[31.5,'4 有 8 個'],[33,'4×8'],[34.5,'32 隻',1]],
sfx:[[4.3,'run',5,.6]],
stage(t){if(t<18){groups('dot',5,4,250,760,200,t,4.2,.6,{pc:4,s:.8,sp:46,lab:g=>String(4*(g+1))});if(t>9)eq(700,1080,['4','×','5','＝','20'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('dot',6,4,220,760,166,t,18,.12,{pc:4,s:.6,sp:36});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(220+5*166-166/2,670,166,180,30);X.stroke();X.restore()}
  eq(700,1020,['4×5','＋','4','＝','24'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['4','×','6','＝','24'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'7-5':()=>{
V=mk({grade:'二上',code:'7-5',unit:'2、5、4、8 的乘法',title:'8 的乘法',pal:3,ck:'owl',dt:'8×',stageTitle:'貓頭鷹的包子',stageSub:'一份 8 個',
caps:[[0,'一籠 8 個包子，4 籠，','共有幾個？'],[4,'8 個 8 個數：','8、16、24…'],[9,'8×4 表示','8 有 4 個。'],[13.5,'8×4＝32，','讀作「八乘以四等於三十二」'],[18,'8×5 比 8×4','多 1 個 8！'],[22.5,'32＋8＝40，','所以 8×5＝40'],[26,'8×2 和 2×8，','答案一樣、意思不一樣！'],[29.5,'換你試試：','算算看'],[37,'忘記了，','用前一個答案加 8！']],
side:[[5,'8、16、24、32、40…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'多 1 份，答案多 8',1]],
tryQ:'一盒 8 枝筆，6 盒幾枝？',tryA:[[31.5,'8 有 6 個'],[33,'8×6'],[34.5,'48 枝',1]],
sfx:[[4.3,'run',4,.6]],
stage(t){if(t<18){groups('egg',4,8,250,760,250,t,4.2,.6,{pc:4,s:.75,sp:40,lab:g=>String(8*(g+1))});if(t>9)eq(700,1080,['8','×','4','＝','32'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('egg',5,8,220,760,200,t,18,.12,{pc:4,s:.6,sp:34});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(220+4*200-200/2,670,200,180,30);X.stroke();X.restore()}
  eq(700,1020,['8×4','＋','8','＝','40'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['8','×','5','＝','40'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'8-1':()=>{
V=mk({grade:'二上',code:'8-1',unit:'幾時幾分',title:'幾時幾分',pal:1,ck:'cat',dt:'時鐘',stageTitle:'小貓看時鐘',stageSub:'短針是時針，長針是分針',
caps:[[0,'時鐘上的兩根針，','怎麼看？'],[4,'短的是時針，','長的是分針。'],[8,'分針走 1 大格，','是 5 分鐘。'],[12,'5、10、15…','5 個 5 個數！'],[16,'時針過了 3，','分針指 9：3 時 45 分'],[21,'分針過了 9，','再走 2 小格。'],[25,'45、46、47，','是 3 時 47 分！'],[29.5,'換你試試：','幾時幾分？'],[37,'先看時針，','再 5 個 5 個數分針！']],
side:[[5,'短針：時針；長針：分針'],[9,'1 大格＝5 分鐘'],[13,'分針走一圈＝60 分鐘'],[26,'先數大格，再數小格',1]],
tryQ:'時針過了 7，分針指著 4 再過 3 小格，是幾時幾分？',tryA:[[31.5,'7 時'],[33,'20＋3＝23'],[34.5,'7 時 23 分',1]],
sfx:[[12.2,'run',9,.4],[25.2,'run',3,.4]],
stage(t){let h=3,m=0;if(t>8&&t<12)m=sm((t-8.3)/.8)*5;if(t>=12&&t<16)m=Math.min(45,Math.floor((t-12.2)/.4+1)*5);if(t>=16)m=45;if(t>=21)m=45+Math.min(2,Math.floor((t-21.5)/1.2)+0)+ (t>25?0:0);if(t>=25)m=47;
 clockf(500,900,300,h,m);if(t>4&&t<8){tag(500,560,'短：時針　長：分針',36,{sc:pop(t,4.2)})}
 if(t>12&&t<16){const k=Math.min(9,Math.floor((t-12.2)/.4)+1);for(let i=1;i<=k;i++){const a=i/12*2*Math.PI;T(String(i*5),500+Math.sin(a)*375,900-Math.cos(a)*375+14,34,RED,{al:'center'})}}
 if(t>16)tag(1100,800,t<25?'3 時 45 分':'3 時 47 分',52,{sc:pop(t,t<25?16.3:25.3),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'二上',code:'8-2',unit:'幾時幾分',title:'數字鐘',pal:2,ck:'mouse',dt:'4:35',stageTitle:'小鼠的數字鐘',stageSub:'「：」前面是時，後面是分',
caps:[[0,'數字鐘','怎麼讀？'],[4,'「：」前面是幾時，','後面是幾分。'],[8.5,'4:35 是','4 時 35 分。'],[13,'12:06 的分是 06，','讀作 6 分。'],[17.5,'寫數字鐘：','分不到 10 要補 0！'],[22,'9 時 5 分，','寫成 9:05'],[26,'先寫時，寫「：」，','再寫兩位數的分。'],[29.5,'換你試試：','寫成數字鐘'],[37,'分一定寫兩位，','不夠補 0！']],
side:[[5,'「：」前時、後分'],[13.5,'12:06＝12 時 6 分'],[18.5,'分不到 10 補 0',1],[22.5,'9 時 5 分＝9:05']],
tryQ:'2 時 30 分、6 時 8 分，各寫成數字鐘。',tryA:[[31.5,'2:30'],[33.5,'6:08',1]],
stage(t){const dig=(x,y,s,hl)=>{sticker(()=>rr(x-260,y-110,520,220,40),'#2f2a3f',{border:14,lw:6});T(s,x,y+50,150,'#9df29a',{al:'center',w:700});if(hl!=null){X.save();X.strokeStyle=YEL;X.lineWidth=6;rr(x+hl[0],y-90,hl[1],180,20);X.stroke();X.restore()}};
 if(t<17.5){const s=t<13?'4:35':'12:06';dig(600,800,s,t>4&&t<8.5?[-240,200]:t>=13?[30,200]:null);if(t>4&&t<8.5){T('時',470,1000,40,INK,{al:'center'});T('分',730,1000,40,INK,{al:'center'})}if(t>8.5)tag(1150,800,t<13?'4 時 35 分':'12 時 6 分',48,{sc:pop(t,t<13?8.7:13.2),bg:YEL,col:RED})}
 else{tag(600,660,'9 時 5 分',52);const p=t<22?0:1;dig(600,920,p?'9:05':'9:5 ?',p?[30,100]:null);if(p)tag(1150,920,'補 0 → 05',44,{sc:pop(t,22.2),bg:YEL,col:RED});else tag(1150,920,'這樣不對！',40,{sc:pop(t,18),col:RED})}}});

},
'8-3':()=>{
V=mk({grade:'二上',code:'8-3',unit:'幾時幾分',title:'經過幾小時',pal:3,ck:'bear',dt:'1 小時',stageTitle:'熊熊爬山',stageSub:'時針走 1 大格＝1 小時',
caps:[[0,'從 10 時到 12 時，','經過多久？'],[4,'分針走一圈，','是 60 分鐘＝1 小時。'],[8.5,'這時時針','走 1 大格。'],[12.5,'10→11→12，','時針走 2 大格。'],[16.5,'經過','2 小時！'],[20.5,'上午 11 時到下午 2 時？','一小時一小時數。'],[25,'11→12→1→2，','共 3 小時！'],[29.5,'換你試試：','經過幾小時？'],[37,'數時針走了幾大格，','就是幾小時！']],
side:[[5,'60 分鐘＝1 小時'],[9,'時針 1 大格＝1 小時'],[17,'10 時到 12 時：2 小時',1],[26,'過中午也一格一格數']],
tryQ:'下午 1 時開始，下午 4 時結束，經過幾小時？',tryA:[[31.5,'1→2→3→4'],[33.5,'3 小時',1]],
sfx:[[4.3,'whoosh'],[12.8,'pop'],[13.8,'pop'],[25.2,'run',3,.6]],
stage(t){if(t<20.5){let hh=10+(t<4?0:t<12.5?sm((t-4.3)/3.6):1+sm((t-13.5)/1.2)*1);hh=Math.min(12,hh);const H=Math.floor(hh),M=(hh-H)*60;clockf(480,900,280,H,M);
  if(t>12.5){const p=sm((t-12.5)/.8);X.save();X.globalAlpha=p*.35;X.fillStyle=YEL;X.beginPath();X.moveTo(480,900);X.arc(480,900,260,-Math.PI/2+10/12*2*Math.PI,-Math.PI/2+12/12*2*Math.PI);X.closePath();X.fill();X.restore()}
  if(t>16.5)tag(1100,880,'2 小時',56,{sc:pop(t,16.7),bg:YEL,col:RED})}
 else{const L=['11','12','1','2'];L.forEach((s,i)=>{tag(300+i*240,820,s+' 時',44,{sc:pop(t,20.7+i*.3),bg:i===1?'#fde1c4':'#fff'})});for(let i=0;i<3;i++)if(t>25.2+i*.6){arrowA(330+i*240,760,510+i*240,760,RED,5,.7);T('1',420+i*240,690,34,RED,{al:'center'})}T('上午',300,940,30,MUT,{al:'center',w:700});T('中午',540,940,30,MUT,{al:'center',w:700});T('下午',900,940,30,MUT,{al:'center',w:700});if(t>27.2)tag(700,1080,'共 3 小時',52,{sc:pop(t,27.3),bg:YEL,col:RED})}}});

},
'8-4':()=>{
V=mk({grade:'二上',code:'8-4',unit:'幾時幾分',title:'會是幾時',pal:0,ck:'panda',dt:'幾時？',stageTitle:'熊貓的行程',stageSub:'往後算、往前算',
caps:[[0,'知道經過幾小時，','能算出幾時嗎？'],[4,'上午 8 時出發，','走 2 小時。'],[8.5,'時針往後走 2 大格：','8→9→10'],[13,'上午 10 時','到達！'],[17,'下午 4 時結束，','上了 2 小時。'],[21.5,'時針往前倒 2 大格：','4→3→2'],[26,'下午 2 時','開始的！'],[29.5,'換你試試：','幾時？'],[37,'往後算加，','往前算倒回去！']],
side:[[9,'往後算：時針往後走'],[13.5,'8 時＋2 小時＝10 時'],[22,'往前算：時針倒回去',1],[26.5,'4 時前 2 小時＝2 時']],
tryQ:'上午 9 時開始做蛋糕，做了 3 小時，幾時做好？',tryA:[[31.5,'9→10→11→12'],[33.5,'中午 12 時',1]],
sfx:[[8.8,'pop'],[9.6,'pop'],[21.8,'pop'],[22.6,'pop']],
stage(t){let h;if(t<17)h=8+(t<8.5?0:Math.min(2,sm((t-8.7)/2)*2));else h=4-(t<21.5?0:Math.min(2,sm((t-21.7)/2)*2));const H=Math.floor(h+1e-6),M=(h-H)*60;clockf(480,900,280,H,M);
 if(t<17){if(t>13)tag(1100,880,'上午 10 時',52,{sc:pop(t,13.2),bg:YEL,col:RED});T('上午 8 時 → ？',1100,720,40,MUT,{al:'center',w:700})}
 else{T('？ ← 下午 4 時',1100,720,40,MUT,{al:'center',w:700});if(t>26)tag(1100,880,'下午 2 時',52,{sc:pop(t,26.2),bg:YEL,col:RED})}}});

},
'9-1':()=>{
V=mk({grade:'二上',code:'9-1',unit:'3、6、9、7 的乘法',title:'3 的乘法',pal:1,ck:'chick',dt:'3×',stageTitle:'小雞撿蛋',stageSub:'一份 3 個',
caps:[[0,'一籃 3 顆蛋，4 籃，','共有幾個？'],[4,'3 個 3 個數：','3、6、9…'],[9,'3×4 表示','3 有 4 個。'],[13.5,'3×4＝12，','很好算！'],[18,'3×5 比 3×4','多 1 個 3！'],[22.5,'12＋3＝15，','所以 3×5＝15'],[26,'3×7＝21，','再加 3 就是 3×8！'],[29.5,'換你試試：','算算看'],[37,'忘記了，','用前一個答案加 3！']],
side:[[5,'3、6、9、12、15…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'多 1 份，答案多 3',1]],
tryQ:'一枝 3 元，8 枝幾元？',tryA:[[31.5,'3 有 8 個'],[33,'3×8'],[34.5,'24 元',1]],
sfx:[[4.3,'run',4,.6]],
stage(t){if(t<18){groups('egg',4,3,325,760,250,t,4.2,.6,{pc:3,s:0.75,sp:44,lab:g=>String(3*(g+1))});if(t>9)eq(700,1080,['3','×','4','＝','12'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('egg',5,3,300,760,200,t,18,.12,{pc:3,s:0.6,sp:38});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(300+4*200-200/2,670,200,180,30);X.stroke();X.restore()}
  eq(700,1020,['3×4','＋','3','＝','15'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['3','×','5','＝','15'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'9-2':()=>{
V=mk({grade:'二上',code:'9-2',unit:'3、6、9、7 的乘法',title:'6 的乘法',pal:2,ck:'bunny',dt:'6×',stageTitle:'兔兔的甜甜圈',stageSub:'一份 6 個',
caps:[[0,'一盒 6 個，5 盒，','共有幾個？'],[4,'6 個 6 個數：','6、12、18…'],[9,'6×5 表示','6 有 5 個。'],[13.5,'6×5＝30，','很好記！'],[18,'6×6 比 6×5','多 1 個 6：36'],[22.5,'少 1 份呢？','6×5 比 6×6 少 6。'],[26,'6×7＝42，','少一個 6 是 36！'],[29.5,'換你試試：','算算看'],[37,'少 1 份，','答案就減 6！']],
side:[[5,'6、12、18、24、30…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'少 1 份，答案少 6',1]],
tryQ:'6×8＝48，6×7＝？',tryA:[[31.5,'48 少一個 6'],[33,'48－6'],[34.5,'42',1]],
sfx:[[4.3,'run',5,.6]],
stage(t){if(t<18){groups('cookie',5,6,300,760,200,t,4.2,.6,{pc:3,s:0.75,sp:44,lab:g=>String(6*(g+1))});if(t>9)eq(700,1080,['6','×','5','＝','30'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('cookie',6,6,285,760,166,t,18,.12,{pc:3,s:0.6,sp:38});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(285+5*166-166/2,670,166,180,30);X.stroke();X.restore()}
  eq(700,1020,['6×6','－','6','＝','30'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['6','×','5','＝','30'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'9-3':()=>{
V=mk({grade:'二上',code:'9-3',unit:'3、6、9、7 的乘法',title:'9 的乘法',pal:3,ck:'owl',dt:'9×',stageTitle:'貓頭鷹的星星',stageSub:'一份 9 個',
caps:[[0,'一排 9 顆，3 排，','共有幾個？'],[4,'9 個 9 個數：','9、18、27…'],[9,'9×3 表示','9 有 3 個。'],[13.5,'9×3＝27，','很好算！'],[18,'9 的答案，','兩個數字加起來是 9！'],[22.5,'27：2＋7＝9，','36：3＋6＝9'],[26,'十位一個一個變大，','個位一個一個變小！'],[29.5,'換你試試：','算算看'],[37,'9 的乘法，','有好多規律！']],
side:[[5,'9、18、27、36、45…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'數字和都是 9',1]],
tryQ:'9×8＝？',tryA:[[31.5,'9×7＝63'],[33,'63＋9'],[34.5,'72',1]],
sfx:[[4.3,'run',3,.6]],
stage(t){if(t<18){groups('dot',3,9,367,760,333,t,4.2,.6,{pc:5,s:0.65,sp:38,lab:g=>String(9*(g+1))});if(t>9)eq(700,1080,['9','×','3','＝','27'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('dot',4,9,325,760,250,t,18,.12,{pc:5,s:0.52,sp:32});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(325+3*250-250/2,670,250,180,30);X.stroke();X.restore()}
  eq(700,1020,['9×3','＋','9','＝','36'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['9','×','4','＝','36'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'9-4':()=>{
V=mk({grade:'二上',code:'9-4',unit:'3、6、9、7 的乘法',title:'7 的乘法',pal:0,ck:'fox',dt:'7×',stageTitle:'狐狸的糖果',stageSub:'一份 7 個',
caps:[[0,'一顆 7 元，3 顆，','共有幾個？'],[4,'7 個 7 個數：','7、14、21…'],[9,'7×3 表示','7 有 3 個。'],[13.5,'7×3＝21，','一共 21 元！'],[18,'7×5＝35，','再加 7 就是 42！'],[22.5,'7×10＝70，','7×9 少一個 7：63'],[26,'從好記的答案，','往前往後推！'],[29.5,'換你試試：','算算看'],[37,'7×5、7×10，','是好記的起點！']],
side:[[5,'7、14、21、28、35…'],[10,'被乘數＝一份，乘數＝幾份'],[19,'從 7×5、7×10 推',1]],
tryQ:'一週 7 天，4 週幾天？',tryA:[[31.5,'7 有 4 個'],[33,'7×4'],[34.5,'28 天',1]],
sfx:[[4.3,'run',3,.6]],
stage(t){if(t<18){groups('candy',3,7,367,760,333,t,4.2,.6,{pc:4,s:0.65,sp:38,lab:g=>String(7*(g+1))});if(t>9)eq(700,1080,['7','×','3','＝','21'],76,9.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{groups('candy',6,7,200,760,200,t,18,.12,{pc:4,s:0.52,sp:32});if(t>18.5){X.save();X.globalAlpha=sm((t-18.5)/.4);X.strokeStyle=RED;X.lineWidth=6;rr(200+5*200-200/2,670,200,180,30);X.stroke();X.restore()}
  eq(700,1020,['7×5','＋','7','＝','42'],60,22.7,t,.3,{al:'center',col:i=>i===4?RED:INK});eq(700,1140,['7','×','6','＝','42'],60,23.8,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'9-5':()=>{
V=mk({grade:'二上',code:'9-5',unit:'3、6、9、7 的乘法',title:'擬題活動',pal:1,ck:'pig',dt:'說故事',stageTitle:'小豬編故事',stageSub:'看算式，編問題',
caps:[[0,'9×4 這個算式，','可以說成什麼故事？'],[4,'被乘數 9：','一份有 9 個。'],[8,'乘數 4：','有 4 份。'],[12,'一盒 9 顆糖，','4 盒共幾顆？'],[16.5,'題目裡的「每」，','後面常是一份的數量。'],[21,'每組 7 個積木，6 組：','7×6＝42 個'],[25.5,'先找一份，','再找幾份！'],[29.5,'換你試試：','編一個故事'],[37,'一份 × 幾份，','就是乘法故事！']],
side:[[5,'被乘數＝一份有多少'],[9,'乘數＝有幾份'],[17,'「每」後面是一份',1],[22,'7×6＝42']],
tryQ:'用 3×5 編一個生活問題。',tryA:[[31.5,'一盤 3 個蘋果'],[33,'有 5 盤'],[34.5,'共幾個？3×5＝15',1]],
stage(t){if(t<16.5){eq(700,700,['9','×','4'],110,null,t,0,{al:'center',col:i=>i===0?'#c2456a':i===2?BLU:INK});if(t>4)tag(540,840,'一份 9 個',36,{sc:pop(t,4.2),col:'#c2456a'});if(t>8)tag(860,840,'有 4 份',36,{sc:pop(t,8.2),col:BLU});
  if(t>12)groups('candy',4,9,400,1050,200,t,12.2,.3,{pc:5,s:.45,sp:30})}
 else{T('每組 7 個積木，有 6 組',700,700,48,INK,{al:'center'});if(t>17){X.save();X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(470,715);X.lineTo(640,715);X.stroke();X.restore()}groups('sq',6,7,300,920,160,t,21.2,.2,{pc:4,s:.35,sp:26,c:'#9ad08a'});eq(700,1140,['7','×','6','＝','42'],60,22,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
