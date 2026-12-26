(window.ANIM_PACK=window.ANIM_PACK||{}).g3a=(()=>{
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
V=mk({grade:'三上',code:'1-1',unit:'數到 10000',title:'數到 10000',pal:0,ck:'bear',dt:'滿 10 換 1',stageTitle:'熊熊的積木',stageSub:'千、百、十、一',
caps:[[0,'10 個一','是 1 個十'],[4,'10 個十','是 1 個百'],[8.5,'10 個百','是 1 個千！'],[12.5,'3 個千、2 個百、','5 個一'],[16.5,'十位沒有，','要寫 0：3205'],[21,'讀作：','三千二百零五'],[25,'10 個千','是 10000（一萬）！'],[29.5,'換你試試：','這個數是多少？'],[37,'每滿 10 個，','就換成左邊 1 個大單位！']],
side:[[4.5,'10 個十＝1 百'],[9,'10 個百＝1 千',1],[17,'3205'],[21.5,'三千二百零五']],
tryQ:'4 個千、6 個十、2 個一，是多少？',tryA:[[31.5,'百位寫 0'],[33.5,'4062',1]],
stage(t){if(t<12.5){const k=t<4?'o':t<8.5?'t':'h';for(let i=0;i<10;i++)blk(k,300+i*(k==='h'?75:65),900,k==='h'?.6:1.1,'#8fb3d9');T('＝',1060,920,64,INK,{al:'center'});blk(k==='o'?'t':k==='t'?'h':'h',1200,900,k==='t'?.9:1.1,'#f27a8a');if(k==='h')T('千',1200,1080,40,RED,{al:'center'})}
 else pvBoard(300,720,['千','百','十','一'],['3','2',t>16.5?'0':'','5'],{w:180,h:240,df:110,hl:t>16.5&&t<21?2:null})}});

},
'1-2':()=>{
V=mk({grade:'三上',code:'1-2',unit:'數到 10000',title:'位值概念・累計加減',pal:1,ck:'owl',dt:'一次加 10',stageTitle:'貓頭鷹接著數',stageSub:'哪一位在變',
caps:[[0,'5683、5693…','接下來是？'],[4,'哪一位在變？','十位！'],[8.5,'一次加 10：','5703、5713、5723'],[12.5,'5693＋10，','十位滿 10 進到百位！'],[17,'10 個 100','是 1000'],[21,'100 個 10','也是 1000！'],[25,'先找哪一位在變、','一次變多少！'],[29.5,'換你試試：','接著寫'],[37,'看清楚哪一位在變，','滿 10 就進位！']],
side:[[4.5,'十位在變'],[9,'一次加 10',1],[13,'5693→5703'],[21.5,'100 個 10＝1000']],
tryQ:'3460、3560、3660，下一個？',tryA:[[31.5,'一次加 100'],[33.5,'3760',1]],
stage(t){const S=['5683','5693','5703','5713','5723'];S.forEach((s,i)=>{const k=pop(t,i<2?.5+i*.6:8.7+(i-2)*1);if(k<=0)return;X.save();X.translate(330+i*200,880);X.scale(k,k);rr(-90,-60,180,120,30);X.fillStyle=i===2&&t>12.5?YEL:'#fff';X.fill();for(let j=0;j<4;j++)T(s[j],-54+j*36,20,44,j===2||(i===2&&j===1&&t>12.5)?RED:INK,{al:'center'});X.restore();if(i>0&&t>4)T('+10',230+i*200,800,30,RED,{al:'center'})})}});

},
'1-3':()=>{
V=mk({grade:'三上',code:'1-3',unit:'數到 10000',title:'比大小（位值）',pal:2,ck:'fox',dt:'從最高位比',stageTitle:'狐狸比數字',stageSub:'先比位數，再從左比',
caps:[[0,'3502 和三千零五十二，','哪個大？'],[4,'先寫成數字：','三千零五十二＝3052'],[8.5,'位數一樣，','從最高位比起。'],[12.5,'千位都是 3，','再比百位：5＞0'],[16.5,'3502＞3052！',''],[21,'位數多的，','一定比較大！'],[25,'比到分出大小，','就停！'],[29.5,'換你試試：','比一比'],[37,'先比位數，','再從左邊一位一位比！']],
side:[[4.5,'三千零五十二＝3052'],[9,'從最高位比',1],[13,'百位 5＞0'],[17,'3502＞3052']],
tryQ:'4908 □ 4980',tryA:[[31.5,'十位 0＜8'],[33.5,'＜',1]],
stage(t){const A='3502',B='3052';[A,B].forEach((s,r)=>{for(let j=0;j<4;j++){const hl=t>12.5&&j===1;if(hl){X.save();rr(450+j*130-50,760+r*170-90,100,120,20);X.fillStyle=YEL;X.fill();X.restore()}T(s[j],450+j*130,800+r*170,100,hl?RED:INK,{al:'center'})}});if(t>16.5)T('＞',1100,900,90,RED,{al:'center'})}});

},
'1-4':()=>{
V=mk({grade:'三上',code:'1-4',unit:'數到 10000',title:'整數數線',pal:3,ck:'frog',dt:'右大左小',stageTitle:'青蛙跳數線',stageSub:'先看一格是多少',
caps:[[0,'數線上，','越右邊越大！'],[4,'從 7 出發，','向左走 4 格…'],[8.5,'到 3！',''],[12.5,'再向右走 6 格…',''],[16.5,'停在 9！','7－4＋6＝9'],[21,'先看一格代表多少：','一格可能是 10、100！'],[25,'數線上找數，','先數格子！'],[29.5,'換你試試：','停在哪？'],[37,'右邊大、左邊小，','先看一格是多少！']],
side:[[4.5,'向左：減'],[13,'向右：加'],[17,'7－4＋6＝9',1],[21.5,'先看一格是多少']],
tryQ:'從 5 出發，向右 3 格，再向左 6 格，停在哪？',tryA:[[31.5,'5＋3－6'],[33.5,'2',1]],
stage(t){numline(220,920,1040,0,12,1,{fs:40});const px=v=>220+v/12*1040;let p=7;if(t>4)p=7-Math.min(4,(t-4)*1.2);if(t>12.5)p=3+Math.min(6,(t-12.5)*1.8);critter(px(p),820,.45,'frog',t,'happy');if(t>16.5){X.beginPath();X.arc(px(9),920,20,0,7);X.fillStyle=RED;X.fill()}}});

},
'2-1':()=>{
V=mk({grade:'三上',code:'2-1',unit:'加法和減法',title:'三、四位數的加法',pal:0,ck:'pig',dt:'滿十進位',stageTitle:'小豬算人數',stageSub:'直式加法',
caps:[[0,'上午 1286 人，','下午 2457 人。'],[4,'直式：','位值對齊！'],[8.5,'從個位算起：','6＋7＝13，進 1'],[13,'十位：8＋5＋1＝14，','再進 1'],[17,'百位：2＋4＋1＝7，','千位：1＋2＝3'],[21,'1286＋2457','＝3743 人！'],[25,'滿十進位，','進位的 1 要記得加！'],[29.5,'換你試試：','算算看'],[37,'位值對齊、從個位算、','滿十進位！']],
side:[[4.5,'位值對齊',1],[9,'6＋7＝13 進 1'],[13.5,'8＋5＋1＝14'],[21.5,'3743 人']],
tryQ:'2468＋1375＝？',tryA:[[33.5,'3843',1]],
stage(t){vcalc(560,740,1286,2457,'＋',t,8.7,4.2,{})}});

},
'2-2':()=>{
V=mk({grade:'三上',code:'2-2',unit:'加法和減法',title:'三位數的減法（退位）',pal:1,ck:'mouse',dt:'借 1 當 10',stageTitle:'小鼠借位',stageSub:'個位不夠，向十位借',
caps:[[0,'345－88，','個位 5－8？'],[4,'不夠減！','向十位借 1 個十。'],[8.5,'15－8＝7',''],[12.5,'十位剩 3，','3－8 又不夠！'],[17,'再向百位借：','13－8＝5'],[21,'百位剩 2：','答 257！'],[25,'十位是 0 時，','要先向百位借。'],[29.5,'換你試試：','算算看'],[37,'不夠減就借，','被借的那一位要少 1！']],
side:[[4.5,'借 1 個十',1],[9,'15－8＝7'],[17.5,'13－8＝5'],[21.5,'345－88＝257']],
tryQ:'402－75＝？',tryA:[[31.5,'十位 0，先向百位借'],[33.5,'327',1]],
stage(t){vcalc(560,760,345,88,'－',t,8.7,5.5,{})}});

},
'2-3':()=>{
V=mk({grade:'三上',code:'2-3',unit:'加法和減法',title:'四位數加減應用',pal:2,ck:'cat',dt:'加還是減',stageTitle:'小貓的書店',stageSub:'先想題意',
caps:[[0,'書店原來 2486 本書，','又進貨 1327 本。'],[4,'「又來了」：','用加法！'],[8.5,'2486＋1327','＝3813 本'],[12.5,'今年比去年少 230 人，','今年 1520 人，去年？'],[17,'去年比今年多：','1520＋230'],[21,'＝1750 人！',''],[25,'先想清楚，','誰多誰少！'],[29.5,'換你試試：','加還是減？'],[37,'合起來加，','拿走減！']],
side:[[4.5,'又來了：加'],[9,'＝3813'],[17.5,'去年多：用加'],[21.5,'1750 人',1]],
tryQ:'原有 3500 元，花掉 1280 元，剩多少？',tryA:[[31.5,'拿走：減法'],[33.5,'2220 元',1]],
stage(t){if(t<12.5){pwBar(260,800,900,[{v:2486,c:'#8fb3d9',l:'2486'},{v:1327,c:'#f6a33c',l:'1327'}],'',{h:110});if(t>8.5)tag(700,1020,'＝3813 本',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{pwBar(260,760,900*1520/1750,[{v:1520,c:'#9ad08a',l:'今年 1520'}],'',{h:100});pwBar(260,900,900,[{v:1520,c:'#c9e7b5',l:''},{v:230,c:'#f27a8a',l:'230'}],'',{h:100});T('去年？',200,960,32,INK,{al:'center'});if(t>21)tag(700,1100,'1520＋230＝1750',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'2-4':()=>{
V=mk({grade:'三上',code:'2-4',unit:'加法和減法',title:'加減估算',pal:3,ck:'chick',dt:'大約幾個百',stageTitle:'小雞估一估',stageSub:'看下一位',
caps:[[0,'358＋427＋189，','大約幾個百？'],[4,'358：看十位 5，','剛好一半，進一 → 400'],[8.5,'427：十位 2，','不到一半，捨去 → 400'],[12.5,'189：十位 8，','超過一半，進一 → 200'],[17,'400＋400＋200','＝1000'],[21,'大約 10 個百！',''],[25,'不到一半捨去，','一半以上進一！'],[29.5,'換你試試：','估一估'],[37,'看下一位，','決定捨或進！']],
side:[[4.5,'358 → 400'],[9,'427 → 400'],[13,'189 → 200'],[17.5,'約 1000',1]],
tryQ:'612＋275 大約幾個百？',tryA:[[31.5,'600＋300'],[33.5,'約 9 個百',1]],
stage(t){[['358','400',4.2],['427','400',8.7],['189','200',12.7]].forEach(([a,b,t0],i)=>{tag(380,780+i*130,a,52,{});if(t>t0){arrowA(500,780+i*130,640,780+i*130,RED,5,.1);tag(780,780+i*130,b,52,{sc:pop(t,t0),bg:YEL,col:RED})}});if(t>17)tag(1100,910,'≈ 1000',52,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'3-1':()=>{
V=mk({grade:'三上',code:'3-1',unit:'公分和毫米',title:'認識毫米・量長度',pal:0,ck:'bunny',dt:'1 cm＝10 mm',stageTitle:'兔兔看尺',stageSub:'最小的一格',
caps:[[0,'尺上最小的一格，','是 1 毫米。'],[4,'1 公分裡，','有 10 小格！'],[8.5,'1 公分＝10 毫米，','1 cm＝10 mm'],[12.5,'鉛筆左端對齊 2，','右端對齊 9'],[16.5,'9－2＝7','鉛筆長 7 公分！'],[21,'不從 0 開始量，','也可以用減的！'],[25,'3 公分 4 毫米','＝34 毫米'],[29.5,'換你試試：','多長？'],[37,'1 公分＝10 毫米！','']],
side:[[4.5,'1 小格＝1 mm'],[9,'1 cm＝10 mm',1],[17,'9－2＝7 公分'],[25.5,'3 cm 4 mm＝34 mm']],
tryQ:'5 公分 2 毫米是幾毫米？',tryA:[[33.5,'52 毫米',1]],
stage(t){ruler(220,960,10,100,{mm:true});if(t>4&&t<12.5){X.save();rr(320,900,100,40,4);X.fillStyle='rgba(242,122,138,.6)';X.fill();X.restore();T('1 cm',370,890,32,RED,{al:'center'})}if(t>12.5){X.save();rr(420,850,700,50,20);X.fillStyle='#ffd84d';X.fill();X.beginPath();X.moveTo(1120,850);X.lineTo(1170,875);X.lineTo(1120,900);X.fill();X.restore();X.strokeStyle=RED;X.lineWidth=4;X.setLineDash([10,8]);[420,1120].forEach(x=>{X.beginPath();X.moveTo(x,840);X.lineTo(x,960);X.stroke()});X.setLineDash([])}if(t>16.5)tag(770,760,'9－2＝7 公分',44,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'3-2':()=>{
V=mk({grade:'三上',code:'3-2',unit:'公分和毫米',title:'長度的加減計算',pal:1,ck:'panda',dt:'借 1 公分',stageTitle:'熊貓算長度',stageSub:'公分和公分、毫米和毫米',
caps:[[0,'15 公分 2 毫米－','9 公分 5 毫米'],[4,'毫米：2－5','不夠減！'],[8.5,'借 1 公分＝10 毫米：','12－5＝7'],[12.5,'公分剩 14：','14－9＝5'],[16.5,'答：','5 公分 7 毫米！'],[21,'加法：毫米滿 10，','進 1 公分！'],[25,'公分和公分算，','毫米和毫米算！'],[29.5,'換你試試：','算算看'],[37,'借 1 公分，','就是 10 毫米！']],
side:[[4.5,'2 不夠減 5'],[9,'借 1 cm＝10 mm',1],[13,'14－9＝5'],[17,'5 cm 7 mm']],
tryQ:'6 公分 8 毫米＋3 公分 5 毫米＝？',tryA:[[31.5,'13 mm 進 1 cm'],[33.5,'10 公分 3 毫米',1]],
stage(t){const g=(a,b,yy,c)=>{T(a,560,yy,64,c||INK,{al:'right'});T('公分',650,yy,40,MUT,{al:'center'});T(b,860,yy,64,c||INK,{al:'right'});T('毫米',950,yy,40,MUT,{al:'center'})};g('15','2',760);g('9','5',870);T('－',400,870,64,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(380,900);X.lineTo(1010,900);X.stroke();if(t>8.5){T('14',520,680,40,RED,{al:'center'});T('12',830,680,40,RED,{al:'center'});X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(490,770);X.lineTo(570,720);X.moveTo(810,770);X.lineTo(860,720);X.stroke();g('',t>8.5?'7':'',1000,RED)}if(t>12.5)T('5',560,1000,64,RED,{al:'right'})}});

},
'4-1':()=>{
V=mk({grade:'三上',code:'4-1',unit:'乘法',title:'二位數乘以一位數',pal:2,ck:'pig',dt:'先乘個位',stageTitle:'小豬買飲料',stageSub:'整十的乘法',
caps:[[0,'一瓶 50 元，','買 3 瓶多少錢？'],[4,'50 是 5 個十：','5 個十×3＝15 個十'],[8.5,'15 個十','＝150 元！'],[12.5,'24×3？','先乘個位，再乘十位'],[17,'個位：4×3＝12，','寫 2 進 1'],[21,'十位：2×3＝6，','加進位 1＝7'],[25,'24×3','＝72！'],[29.5,'換你試試：','算算看'],[37,'先乘個位，再乘十位，','記得加進位！']],
side:[[4.5,'5 個十×3'],[9,'＝150 元'],[17.5,'4×3＝12 進 1'],[25.5,'24×3＝72',1]],
tryQ:'36×4＝？',tryA:[[31.5,'6×4＝24，3×4＋2'],[33.5,'144',1]],
stage(t){if(t<12.5){for(let i=0;i<3;i++){X.save();rr(320+i*200,760,120,220,30);X.fillStyle='#8fb3d9';X.fill();X.restore();T('50',380+i*200,890,44,'#fff',{al:'center'})}if(t>8.5)tag(1050,880,'150 元',52,{sc:pop(t,8.7),bg:YEL,col:RED})}else vmul(560,760,24,3,t,17.2,4,{})}});

},
'4-2':()=>{
V=mk({grade:'三上',code:'4-2',unit:'乘法',title:'三位數乘以一位數',pal:3,ck:'bunny',dt:'百十一分開乘',stageTitle:'兔兔買門票',stageSub:'幾個百、幾個十、幾個一',
caps:[[0,'門票 200 元，','4 個人去。'],[4,'2 個百×4','＝8 個百＝800 元'],[8.5,'213×3？',''],[12.5,'200×3＝600，','10×3＝30'],[16.5,'3×3＝9',''],[21,'600＋30＋9','＝639！'],[25,'分開乘，','再合起來！'],[29.5,'換你試試：','算算看'],[37,'百、十、一分開乘，','再加起來！']],
side:[[4.5,'200×4＝800'],[13,'600、30'],[17,'9'],[21.5,'213×3＝639',1]],
tryQ:'132×3＝？',tryA:[[31.5,'300＋90＋6'],[33.5,'396',1]],
stage(t){if(t<8.5){for(let i=0;i<4;i++){X.save();rr(260+i*240,780,200,130,16);X.fillStyle='#f7b6c2';X.fill();X.restore();T('200',360+i*240,860,44,INK,{al:'center'})}if(t>4)tag(700,1040,'800 元',52,{sc:pop(t,4.2),bg:YEL,col:RED})}
 else{[['200×3','600',12.7],['10×3','30',13.3],['3×3','9',16.7]].forEach(([a,b,t0],i)=>{if(t<t0)return;tag(500,760+i*120,a,44,{sc:pop(t,t0)});tag(800,760+i*120,b,48,{sc:pop(t,t0+.3),bg:'#fff',col:RED})});if(t>21)tag(1150,880,'639',56,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'三上',code:'4-3',unit:'乘法',title:'兩層乘法與倍數關係',pal:0,ck:'owl',dt:'兩種算法',stageTitle:'貓頭鷹布置教室',stageSub:'先算每份或先算份數',
caps:[[0,'一間教室 28 顆氣球，','每層 5 間，共 2 層。'],[4,'先算一層：','28×5＝140'],[8.5,'再乘 2 層：','140×2＝280'],[12.5,'也可以先算幾間：','5×2＝10 間'],[17,'28×10','＝280！'],[21,'兩種算法，','答案一樣！'],[25,'選好算的','先算！'],[29.5,'換你試試：','共幾顆？'],[37,'兩層乘法，','順序可以換！']],
side:[[4.5,'28×5＝140'],[9,'×2＝280'],[13,'5×2＝10'],[17.5,'28×10＝280',1]],
tryQ:'每盒 12 顆，每箱 4 盒，3 箱共幾顆？',tryA:[[31.5,'12×12'],[33.5,'144 顆',1]],
stage(t){for(let r=0;r<2;r++)for(let c=0;c<5;c++){X.save();rr(300+c*170,720+r*230,140,180,16);X.fillStyle=(t>4&&t<12.5&&r===0)||t>12.5?['#f7b6c2','#bfe3f5'][r]:'#fff';X.fill();X.restore();T('28',370+c*170,830+r*230,36,INK,{al:'center'})}T(t<12.5?'':'10 間',1250,920,40,RED,{al:'center'})}});

},
'4-4':()=>{
V=mk({grade:'三上',code:'4-4',unit:'乘法',title:'乘法估算',pal:1,ck:'mouse',dt:'看成整十',stageTitle:'小鼠買餅乾',stageSub:'帶的錢夠不夠',
caps:[[0,'一盒 29 元，買 7 盒，','帶 200 元夠不夠？'],[4,'29 接近 30：','30×7＝210'],[8.5,'210 超過 200，','可能不夠！'],[12.5,'實際算：','29×7＝203'],[17,'203＞200，','真的不夠！'],[21,'估算：看成整十、整百','再乘'],[25,'先估一估，','心裡有個底！'],[29.5,'換你試試：','夠不夠？'],[37,'看成整十再乘，','快速估算！']],
side:[[4.5,'30×7＝210'],[13,'29×7＝203'],[17.5,'不夠',1],[21.5,'看成整十']],
tryQ:'一本 48 元，買 4 本，帶 200 元夠不夠？',tryA:[[31.5,'50×4＝200，48×4＝192'],[33.5,'夠',1]],
stage(t){for(let i=0;i<7;i++){X.save();rr(260+i*130,780,110,130,16);X.fillStyle='#e0a46a';X.fill();X.restore();T('29',315+i*130,860,36,'#fff',{al:'center'})}if(t>4)tag(500,1020,'30×7＝210',44,{sc:pop(t,4.2)});if(t>12.5)tag(900,1020,'29×7＝203',44,{sc:pop(t,12.7),bg:YEL,col:RED});if(t>17)tag(700,1140,'203＞200 不夠',40,{sc:pop(t,17.2),col:RED})}});

},
'5-2':()=>{
V=mk({grade:'三上',code:'5-2',unit:'角',title:'角的大小比較',pal:2,ck:'fox',dt:'張開的程度',stageTitle:'狐狸比角',stageSub:'不看邊的長短',
caps:[[0,'兩個角，','哪個比較大？'],[4,'甲：邊很長，','但張得很小。'],[8.5,'乙：邊很短，','但張得很開！'],[12.5,'角的大小','看張開的程度！'],[17,'乙比較大！','和邊的長短無關。'],[21,'角用 ∠ 表示：','∠甲 讀作「角甲」'],[25,'疊在一起比，','最清楚！'],[29.5,'換你試試：','哪個大？'],[37,'張得越開，','角越大！']],
side:[[13,'看張開程度',1],[17.5,'∠乙 比較大'],[21.5,'∠ 讀作「角」']],
tryQ:'邊長不同的兩個角，怎麼比大小？',tryA:[[33.5,'比張開的程度',1]],
stage(t){const ang=(cx,cy,L,a,c)=>{X.strokeStyle=c;X.lineWidth=10;X.lineCap='round';X.beginPath();X.moveTo(cx+L,cy);X.lineTo(cx,cy);X.lineTo(cx+L*Math.cos(-a),cy+L*Math.sin(-a));X.stroke();angleAt(cx,cy,0,a,50,{col:c})};ang(260,1040,420,.35,'#8fb3d9');ang(820,1040,200,1.1,'#f27a8a');T('甲',300,1110,44,INK,{al:'center'});T('乙',860,1110,44,INK,{al:'center'});if(t>17)tag(900,720,'∠乙 比較大',44,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'5-3':()=>{
V=mk({grade:'三上',code:'5-3',unit:'角',title:'認識直角・畫直角',pal:3,ck:'bear',dt:'∟',stageTitle:'熊熊找直角',stageSub:'三角板上的 L',
caps:[[0,'三角板上，','像「L」的角。'],[4,'這個角','叫直角！'],[8.5,'用直角記號 ∟','表示'],[12.5,'畫直角：頂點對齊黑點，','一邊對齊線'],[17,'沿另一邊','畫出線！'],[21,'做上','直角記號！'],[25,'書本的角、窗戶的角，','都是直角！'],[29.5,'換你試試：','是直角嗎？'],[37,'像 L 的角，','就是直角！']],
side:[[4.5,'L＝直角',1],[9,'記號 ∟'],[13,'頂點、一邊對齊'],[25.5,'生活中的直角']],
tryQ:'用三角板的直角量一量，書本的角是直角嗎？',tryA:[[33.5,'是',1]],
stage(t){if(t<12.5){tri([[360,1080],[760,1080],[360,700]],'#bfe3f5');if(t>4){X.strokeStyle=RED;X.lineWidth=5;X.strokeRect(360,1030,50,50)}}else{X.strokeStyle=BLU;X.lineWidth=8;X.beginPath();X.moveTo(360,1060);X.lineTo(1000,1060);X.stroke();X.beginPath();X.arc(500,1060,14,0,7);X.fillStyle=INK;X.fill();X.save();X.globalAlpha=.6;tri([[500,1060],[860,1060],[500,720]],'#ffd84d');X.restore();if(t>17){X.strokeStyle=RED;X.lineWidth=8;X.beginPath();X.moveTo(500,1060);X.lineTo(500,720);X.stroke()}if(t>21){X.strokeStyle=RED;X.lineWidth=5;X.strokeRect(500,1010,50,50)}}}});

},
'5-4':()=>{
V=mk({grade:'三上',code:'5-4',unit:'角',title:'認識正方形和長方形',pal:0,ck:'cat',dt:'4 個直角',stageTitle:'小貓量四邊形',stageSub:'邊和角都要看',
caps:[[0,'正方形：','4 條邊一樣長'],[4,'4 個角','都是直角！'],[8.5,'長方形：上下一樣長、','左右一樣長'],[12.5,'4 個角','也都是直角！'],[17,'4 條邊都是 5 公分，','一定是正方形嗎？'],[21,'不一定！','像菱形，角不是直角。'],[25,'正方形要邊一樣長，','角也要都是直角！'],[29.5,'換你試試：','是不是？'],[37,'邊和角，','兩個都要看！']],
side:[[4.5,'正方形：4 邊等、4 直角'],[13,'長方形：對邊等、4 直角'],[21.5,'菱形不是正方形',1]],
tryQ:'4 個角都是直角，上下邊比左右邊長，是什麼形？',tryA:[[33.5,'長方形',1]],
stage(t){if(t<17){sticker(()=>rr(300,760,300,300,4),'#f7b6c2',{border:12,lw:5});sticker(()=>rr(760,800,440,240,4),'#bfe3f5',{border:12,lw:5});if(t>4){X.strokeStyle=RED;X.lineWidth=4;[[300,1010],[550,1010],[300,760],[550,760]].forEach(([x,y])=>X.strokeRect(x,y,50,50))}if(t>12.5){X.strokeStyle=RED;X.lineWidth=4;[[760,990],[1150,990],[760,800],[1150,800]].forEach(([x,y])=>X.strokeRect(x,y,50,50))}}
 else{tri([[500,1080],[800,1080],[920,800],[620,800]],'#ffd84d');['5','5','5','5'].forEach((s,i)=>T(s,[650,880,770,540][i],[1130,950,770,950][i],40,INK,{al:'center'}));if(t>21)T('✗',1100,950,90,RED,{al:'center'})}}});

},
'6-1':()=>{
V=mk({grade:'三上',code:'6-1',unit:'面積',title:'認識平方公分',pal:1,ck:'chick',dt:'1 cm²',stageTitle:'小雞數方格',stageSub:'幾個 1 平方公分',
caps:[[0,'邊長 1 公分的正方形，','面積是 1 平方公分。'],[4,'寫成','1 cm²'],[8.5,'3 個合起來的長條，','面積 3 cm²！'],[12.5,'圖形由幾個 1 cm² 組成，','面積就是幾 cm²'],[17,'形狀不一樣，','面積可能一樣！'],[21,'L 形和長條','都是 6 cm²'],[25,'數一數方格，','就知道面積！'],[29.5,'換你試試：','幾平方公分？'],[37,'數幾個 1 cm²，','就是面積！']],
side:[[4.5,'1 cm²'],[9,'3 個＝3 cm²'],[13,'數方格',1],[21.5,'形狀不同可能一樣大']],
tryQ:'5 個 1 平方公分排成一排，面積是多少？',tryA:[[33.5,'5 cm²',1]],
stage(t){const u=100;if(t<17){gridShape(400,800,u,[[0,0]],'#f27a8a');if(t>8.5)gridShape(700,800,u,[[0,0],[1,0],[2,0]],'#8fb3d9',8.7,t);if(t>4)T('1 cm²',450,960,40,RED,{al:'center'});if(t>8.5)T('3 cm²',850,960,40,RED,{al:'center'})}else{gridShape(300,720,u,[[0,0],[0,1],[0,2],[1,2],[2,2],[3,2]],'#9ad08a',17.2,t,{num:1});gridShape(800,820,u,[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],'#f6a33c',17.6,t,{num:1});if(t>21)tag(700,1130,'都是 6 cm²',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'7-1':()=>{
V=mk({grade:'三上',code:'7-1',unit:'除法',title:'除法算式',pal:2,ck:'frog',dt:'包含除・平分',stageTitle:'青蛙裝草莓',stageSub:'每幾個一份、平分成幾份',
caps:[[0,'18 顆草莓，','每 6 顆裝一盒。'],[4,'6、12、18…','可以裝 3 盒！'],[8.5,'記作','18÷6＝3'],[12.5,'被除數÷除數','＝商'],[17,'18 顆平分給 3 人，','每人幾顆？'],[21,'18÷3＝6，','每人 6 顆！'],[25,'兩種分法，','都用除法記！'],[29.5,'換你試試：','可以裝幾盒？'],[37,'分東西，','就用除法！']],
side:[[9,'18÷6＝3'],[13,'被除數÷除數＝商',1],[21.5,'18÷3＝6']],
tryQ:'24 顆糖，每 4 顆一包，可以裝幾包？',tryA:[[31.5,'24÷4'],[33.5,'6 包',1]],
stage(t){const G=t<17?3:3,P=t<17?6:6;for(let g=0;g<G;g++){const k=pop(t,t<17?4.2+g*1:17.2+g*1);X.save();rr(260+g*330,760,280,200,30);X.fillStyle=k>0?'rgba(255,255,255,.85)':'rgba(255,255,255,.3)';X.fill();X.restore();for(let i=0;i<P;i++){X.beginPath();X.arc(320+g*330+(i%3)*80,820+Math.floor(i/3)*80,28,0,7);X.fillStyle='#f27a8a';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}if(t>17)critter(400+g*330,1040,.35,['frog','cat','bear'][g],t,'smile')}if(t>8.5&&t<17)tag(1150,1060,'18÷6＝3',44,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>21)tag(1150,1150,'18÷3＝6',44,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'7-2':()=>{
V=mk({grade:'三上',code:'7-2',unit:'除法',title:'認識餘數',pal:3,ck:'cat',dt:'分不完的',stageTitle:'小貓裝彈珠',stageSub:'剩下的叫餘數',
caps:[[0,'17 顆彈珠，','每 5 顆裝一袋。'],[4,'裝了 3 袋，','還剩 2 顆！'],[8.5,'剩 2 顆，','不夠再裝一袋。'],[12.5,'分不完剩下的，','叫做餘數。'],[17,'記作','17÷5＝3…2'],[21,'餘數一定','比除數小！'],[25,'餘數 2＜除數 5 ✓',''],[29.5,'換你試試：','幾袋？剩幾顆？'],[37,'分不完的是餘數，','比除數小！']],
side:[[4.5,'3 袋剩 2'],[13,'剩下＝餘數'],[17.5,'17÷5＝3…2',1],[21.5,'餘數＜除數']],
tryQ:'23 個橘子，每 4 個一袋，幾袋？剩幾個？',tryA:[[31.5,'23÷4＝5…3'],[33.5,'5 袋，剩 3 個',1]],
stage(t){for(let g=0;g<3;g++){X.save();rr(260+g*290,760,250,180,30);X.fillStyle='rgba(255,255,255,.85)';X.fill();X.restore();for(let i=0;i<5;i++){X.beginPath();X.arc(310+g*290+(i%3)*70,810+Math.floor(i/3)*80,26,0,7);X.fillStyle='#8fb3d9';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}}for(let i=0;i<2;i++){X.beginPath();X.arc(1160+i*80,850,26,0,7);X.fillStyle='#f6a33c';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke()}if(t>8.5)T('餘數',1200,950,36,RED,{al:'center'});if(t>17)tag(700,1090,'17÷5＝3…2',52,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'7-3':()=>{
V=mk({grade:'三上',code:'7-3',unit:'除法',title:'除法直式計算',pal:0,ck:'owl',dt:'商、乘、減',stageTitle:'貓頭鷹寫直式',stageSub:'38÷7',
caps:[[0,'38 顆彈珠，','每人分 7 顆。'],[4,'寫好除數和被除數，','想：7 乘多少接近 38？'],[8.5,'7×5＝35，','商寫 5'],[12.5,'35 寫在下面，','38－35＝3'],[17,'38÷7＝5…3',''],[21,'5 人，','剩 3 顆！'],[25,'餘數 3 比 7 小，','對了！'],[29.5,'換你試試：','算算看'],[37,'商、乘、減，','除法直式三步驟！']],
side:[[9,'7×5＝35'],[13,'38－35＝3'],[17.5,'38÷7＝5…3',1]],
tryQ:'45÷6＝？',tryA:[[31.5,'6×7＝42'],[33.5,'7…3',1]],
stage(t){ldiv(560,720,100,38,7,t,6,4,{})}});

},
'7-4':()=>{
V=mk({grade:'三上',code:'7-4',unit:'除法',title:'除法應用',pal:1,ck:'bunny',dt:'捨去或加 1',stageTitle:'兔兔裝蛋糕',stageSub:'看問題決定答案',
caps:[[0,'38 個杯子蛋糕，','每 8 個裝一盒。'],[4,'38÷8＝4…6',''],[8.5,'最多裝滿幾盒？','4 盒！'],[12.5,'剩 6 個','不夠裝滿一盒，捨去。'],[17,'全部都要裝？','要 5 盒！'],[21,'剩下的也要裝，','答案要多 1！'],[25,'看問題，','決定捨去還是加 1！'],[29.5,'換你試試：','要幾盒？'],[37,'最多裝滿：捨去，','全部裝完：加 1！']],
side:[[4.5,'38÷8＝4…6'],[9,'最多裝滿 4 盒',1],[17.5,'全部裝：5 盒',1]],
tryQ:'26 人坐車，每車 5 人，至少要幾輛車？',tryA:[[31.5,'26÷5＝5…1'],[33.5,'6 輛',1]],
stage(t){for(let g=0;g<5;g++){const full=g<4;const n=full?8:6;X.save();rr(240+g*210,760,180,200,24);X.fillStyle=!full&&t>17?'rgba(255,216,77,.6)':full?'rgba(255,255,255,.85)':'rgba(255,255,255,.3)';X.fill();X.restore();for(let i=0;i<n;i++){X.beginPath();X.arc(275+g*210+(i%4)*38,810+Math.floor(i/4)*60,16,0,7);X.fillStyle='#f27a8a';X.fill()}}if(t>8.5&&t<17)tag(600,1060,'4 盒',52,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>17)tag(800,1060,'5 盒',52,{sc:pop(t,17.2),bg:YEL,col:RED})}});

},
'8-1':()=>{
V=mk({grade:'三上',code:'8-1',unit:'容量',title:'認識毫升',pal:2,ck:'mouse',dt:'1 mL',stageTitle:'小鼠看量杯',stageSub:'一小格是多少',
caps:[[0,'1 毫升，','是很少很少的水。'],[4,'記作','1 mL'],[8.5,'20 mL 量杯，','每小格 1 mL'],[12.5,'水面在第 7 格：','7 毫升！'],[17,'先找 1 大格多少，','再算 1 小格多少。'],[21,'1 大格 10 mL、分 5 小格：','1 小格 2 mL'],[25,'看量杯，','先看刻度！'],[29.5,'換你試試：','幾毫升？'],[37,'先看一小格，','再數格子！']],
side:[[4.5,'1 mL'],[13,'7 mL'],[17.5,'先看刻度',1],[21.5,'1 小格 2 mL']],
tryQ:'每小格 1 mL，水面在第 12 格，有幾毫升？',tryA:[[33.5,'12 毫升',1]],
stage(t){const x=520,y0=1080,h=360,n=20;sticker(()=>rr(x,y0-h-20,180,h+20,16),'rgba(255,255,255,.8)',{border:10,lw:5});const lv=t<12.5?0:7;X.save();X.fillStyle='rgba(143,179,217,.8)';X.fillRect(x+6,y0-lv/n*h,168,lv/n*h);X.restore();for(let i=0;i<=n;i++){X.strokeStyle=INK;X.lineWidth=i%5?2:4;X.beginPath();X.moveTo(x+180,y0-i/n*h);X.lineTo(x+180-(i%5?20:40),y0-i/n*h);X.stroke();if(i%5===0)T(String(i),x+230,y0-i/n*h+12,30,INK,{al:'center'})}if(t>12.5)tag(1050,900,'7 mL',56,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'三上',code:'8-2',unit:'容量',title:'公升與毫升',pal:3,ck:'pig',dt:'1 L＝1000 mL',stageTitle:'小豬的大水瓶',stageSub:'公升和毫升',
caps:[[0,'大水瓶裝 1 公升，','記作 1 L'],[4,'1 公升','＝1000 毫升！'],[8.5,'2 公升 300 毫升','是幾毫升？'],[12.5,'2000＋300','＝2300 毫升'],[17,'1 公升 50 毫升？','毫升要占三位：1050'],[21,'不要寫成 150！',''],[25,'幾公升，','就是幾個 1000 毫升！'],[29.5,'換你試試：','幾毫升？'],[37,'1 L＝1000 mL！','']],
side:[[4.5,'1 L＝1000 mL',1],[13,'2 L 300 mL＝2300 mL'],[17.5,'1 L 50 mL＝1050 mL']],
tryQ:'3 公升 5 毫升是幾毫升？',tryA:[[31.5,'3000＋5'],[33.5,'3005 毫升',1]],
stage(t){const bottle=(x,f)=>{sticker(()=>{X.beginPath();X.moveTo(x-70,1080);X.lineTo(x+70,1080);X.lineTo(x+70,780);X.lineTo(x+30,740);X.lineTo(x+30,700);X.lineTo(x-30,700);X.lineTo(x-30,740);X.lineTo(x-70,780);X.closePath()},'rgba(255,255,255,.8)',{border:10,lw:5});X.save();X.fillStyle='rgba(143,179,217,.8)';X.fillRect(x-64,1074-290*f,128,290*f);X.restore()};if(t<8.5){bottle(500,1);if(t>4)tag(900,880,'1 L＝1000 mL',48,{sc:pop(t,4.2),bg:YEL,col:RED})}else if(t<17){bottle(340,1);bottle(560,1);bottle(780,.3);if(t>12.5)tag(1100,880,'2300 mL',48,{sc:pop(t,12.7),bg:YEL,col:RED})}else{pvBoard(380,760,['千','百','十','一'],['1','0','5','0'],{w:150,h:200,df:90,hl:1});if(t>21)T('✗ 150',1100,880,52,RED,{al:'center'})}}});

},
'8-3':()=>{
V=mk({grade:'三上',code:'8-3',unit:'容量',title:'容量的加減',pal:0,ck:'panda',dt:'滿 1000 進 1',stageTitle:'熊貓倒果汁',stageSub:'公升對公升、毫升對毫升',
caps:[[0,'1 公升 700 毫升＋','1 公升 500 毫升'],[4,'公升對公升、','毫升對毫升！'],[8.5,'毫升：700＋500','＝1200'],[12.5,'1200 毫升＝','1 公升 200 毫升'],[16.5,'公升：1＋1＋1','＝3'],[21,'答：','3 公升 200 毫升！'],[25,'毫升滿 1000，','進 1 公升！'],[29.5,'換你試試：','算算看'],[37,'對齊單位，','滿 1000 進位！']],
side:[[4.5,'單位對齊',1],[9,'700＋500＝1200'],[13,'進 1 公升'],[21.5,'3 L 200 mL']],
tryQ:'2 公升 600 毫升＋800 毫升＝？',tryA:[[31.5,'1400 mL 進 1 L'],[33.5,'3 公升 400 毫升',1]],
stage(t){const g=(a,b,yy,c)=>{T(a,560,yy,64,c||INK,{al:'right'});T('L',620,yy,44,MUT,{al:'center'});T(b,900,yy,64,c||INK,{al:'right'});T('mL',970,yy,40,MUT,{al:'center'})};g('1','700',760);g('1','500',870);T('＋',400,870,64,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(380,900);X.lineTo(1020,900);X.stroke();if(t>8.5&&t<12.5)g('','1200',1000,BLU);if(t>12.5){T('1',520,690,36,RED,{al:'center'});g(t>16.5?'3':'','200',1000,RED)}}});

},
'9-1':()=>{
V=mk({grade:'三上',code:'9-1',unit:'分數',title:'幾分之幾',pal:1,ck:'chick',dt:'平分',stageTitle:'小雞切蛋糕',stageSub:'一定要平分',
caps:[[0,'一個蛋糕，','平分成 6 塊。'],[4,'1 塊是','六分之一：1/6'],[8.5,'5 塊是','5/6 個蛋糕！'],[12.5,'下面的數：分成幾份，','上面的數：拿幾份'],[17,'沒有平分，','可以說是 1/2 嗎？'],[21,'不行！','每一份要一樣大。'],[25,'平分後，','才能說幾分之幾！'],[29.5,'換你試試：','是多少？'],[37,'平分成幾份，','取幾份就是幾分之幾！']],
side:[[4.5,'1/6'],[9,'5/6',1],[13,'分母：分幾份'],[21.5,'一定要平分',1]],
tryQ:'一條吐司平分成 4 片，3 片是幾條？',tryA:[[33.5,'3/4 條',1]],
stage(t){if(t<17){const k=t<4?0:t<8.5?1:5;pie(520,880,220,6,k,'#f6a33c',{crust:'#fde1c4'});if(t>4){X.save();X.translate(1000,880);frac(0,0,k,6,90,RED);X.restore()}}else{X.save();X.beginPath();X.arc(520,880,220,0,7);X.fillStyle='#fde1c4';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();X.beginPath();X.moveTo(420,660);X.lineTo(420,1100);X.stroke();X.restore();X.save();X.beginPath();X.arc(520,880,220,0,7);X.clip();X.fillStyle='rgba(242,122,138,.6)';X.fillRect(300,660,120,440);X.restore();if(t>21)T('✗',1000,900,110,RED,{al:'center'})}}});

},
'9-2':()=>{
V=mk({grade:'三上',code:'9-2',unit:'分數',title:'一盒有幾個',pal:2,ck:'bear',dt:'和一盒比',stageTitle:'熊熊的餅乾盒',stageSub:'1 片是幾分之一盒',
caps:[[0,'一盒餅乾有 8 片。',''],[4,'1 片是','1/8 盒'],[8.5,'3 片是','3/8 盒！'],[12.5,'拿走 3 片，','剩 5 片：5/8 盒'],[17,'都要和原來的','一整盒比！'],[21,'8 片全部','是 8/8＝1 盒'],[25,'一盒有幾個，','分母就是幾！'],[29.5,'換你試試：','是幾盒？'],[37,'和一整盒比，','分母不會變！']],
side:[[4.5,'1 片＝1/8 盒'],[9,'3/8 盒'],[13,'剩 5/8 盒'],[21.5,'8/8＝1',1]],
tryQ:'一盒蛋 10 顆，用掉 3 顆，剩幾盒？',tryA:[[33.5,'7/10 盒',1]],
stage(t){sticker(()=>rr(300,740,560,320,30),'#fde1c4',{border:12,lw:5});for(let i=0;i<8;i++){const gone=t>12.5&&t<21&&i<3;const hl=(t>8.5&&t<12.5&&i<3)||(t>12.5&&t<21&&i>=3)||t>21;obj('cookie',380+(i%4)*130,830+Math.floor(i/4)*140,gone?.001:1.6);if(hl&&!gone){X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.arc(380+(i%4)*130,830+Math.floor(i/4)*140,56,0,7);X.stroke()}}const f=t<8.5?[1,8]:t<12.5?[3,8]:t<21?[5,8]:[8,8];if(t>4){X.save();X.translate(1080,900);frac(0,0,f[0],f[1],90,RED);X.restore()}}});

},
'9-3':()=>{
V=mk({grade:'三上',code:'9-3',unit:'分數',title:'分數數詞序列',pal:3,ck:'fox',dt:'一個一個數',stageTitle:'狐狸量繩子',stageSub:'1/8、2/8、3/8…',
caps:[[0,'1 公尺平分成 8 段，','一段是 1/8 公尺。'],[4,'一段一段數：','1/8、2/8、3/8…'],[8.5,'數到 8/8，','就是 1 公尺！'],[12.5,'5 個 1/8 公尺','是 5/8 公尺'],[17,'塗色不一定要','連在一起！'],[21,'塗了 3 段，','就是 3/8！'],[25,'像數數一樣，','一個一個往下數！'],[29.5,'換你試試：','是幾公尺？'],[37,'幾個 1/8，','就是八分之幾！']],
side:[[4.5,'1/8、2/8…'],[9,'8/8＝1',1],[13,'5 個 1/8＝5/8'],[17.5,'不一定連在一起']],
tryQ:'7 個 1/8 公尺是幾公尺？',tryA:[[33.5,'7/8 公尺',1]],
stage(t){const k=t<4?0:t<12.5?Math.min(8,Math.floor((t-4)/.9)+1):5;const pat=t>17?[0,2,5]:null;fbar(260,820,880,120,8,pat?0:k,'#9ad08a');if(pat)pat.forEach(i=>{X.save();X.fillStyle='#9ad08a';X.fillRect(264+i*110,824,102,112);X.restore()});if(t>4&&t<17){X.save();X.translate(1250,880);frac(0,0,k,8,80,RED);X.restore()}if(t>21){X.save();X.translate(1250,880);frac(0,0,3,8,80,RED);X.restore()}}});

},
'9-4':()=>{
V=mk({grade:'三上',code:'9-4',unit:'分數',title:'分數的大小比較',pal:0,ck:'owl',dt:'分母一樣比分子',stageTitle:'貓頭鷹比分數',stageSub:'分母一樣時',
caps:[[0,'3/7 和 5/7，','哪個大？'],[4,'分母都是 7，','都切成 7 份。'],[8.5,'5 份比 3 份多！',''],[12.5,'3/7＜5/7',''],[17,'分母一樣，','分子大的就大！'],[21,'用 ＞、＜、＝','記下來！'],[25,'比之前，','先換成同一種說法！'],[29.5,'換你試試：','比一比'],[37,'分母一樣，','比分子！']],
side:[[4.5,'分母一樣'],[13,'3/7＜5/7'],[17.5,'分子大的大',1]],
tryQ:'4/9 和 7/9，哪個大？',tryA:[[33.5,'7/9',1]],
stage(t){fbar(260,760,840,110,7,3,'#f27a8a');fbar(260,920,840,110,7,5,'#8fb3d9');X.save();X.translate(1200,815);frac(0,0,3,7,60);X.restore();X.save();X.translate(1200,975);frac(0,0,5,7,60);X.restore();if(t>12.5)tag(700,1110,'3/7 ＜ 5/7',52,{sc:pop(t,12.7),bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
