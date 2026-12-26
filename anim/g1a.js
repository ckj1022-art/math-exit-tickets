(window.ANIM_PACK=window.ANIM_PACK||{}).g1a=(()=>{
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
V=mk({grade:'一上',code:'1-1',unit:'10以內的數',title:'認識 1～5',pal:0,ck:'chick',dt:'數一數',stageTitle:'小雞數蘋果',stageSub:'有幾個，就寫數字幾',
caps:[[0,'一起來數一數，','有幾個蘋果？'],[4,'1 個蘋果，','寫成 1'],[8,'2、3…','一個一個數！'],[12,'1、2、3、4、5，','有 5 個！'],[16.5,'數到最後一個，','就是一共有幾個。'],[21,'也可以用手指','或畫○表示！'],[25,'○○○','就是 3'],[29.5,'換你試試：','有幾個？'],[37,'一個一個數，','最後數到的就是答案！']],
side:[[4.5,'1 個 → 1'],[12.5,'數到 5'],[17,'最後數到的＝一共',1],[21.5,'手指、○都可以']],
tryQ:'○○○○ 有幾個？',tryA:[[33.5,'4 個',1]],
sfx:[[4.2,'run',5,1.9]],
stage(t){const n=t<4?0:Math.min(5,1+Math.floor((t-4.2)/1.9));for(let i=0;i<5;i++){const x=320+i*200;obj('apple',x,820,1.8*(i<n?pop(t,4.2+i*1.9):0.001));if(i<n)T(String(i+1),x,980,72,RED,{al:'center'})}if(t>21){for(let i=0;i<3;i++){X.beginPath();X.arc(560+i*120,1120,40,0,7);X.strokeStyle=INK;X.lineWidth=6;X.stroke()}T('＝3',1000,1145,72,RED)}}});

},
'1-2':()=>{
V=mk({grade:'一上',code:'1-2',unit:'10以內的數',title:'認識 6～10',pal:1,ck:'bear',dt:'5 再多 1',stageTitle:'熊熊數橘子',stageSub:'5 個一排，比較好數',
caps:[[0,'5 個橘子，','再多 1 個？'],[4,'5 再多 1','是 6！'],[8.5,'再多 1 是 7、','8、9…'],[12.5,'9 再多 1','是 10！'],[16.5,'5 個排一排，','比較好數。'],[21,'一排 5 個、','再數下一排！'],[25,'5 和 3','是 8'],[29.5,'換你試試：','有幾個？'],[37,'5 個一排，','一眼就看出來！']],
side:[[4.5,'5 多 1 是 6'],[13,'9 多 1 是 10',1],[17,'5 個一排好數']],
tryQ:'一排 5 個，下一排 2 個，一共幾個？',tryA:[[33.5,'7 個',1]],
stage(t){const n=t<4?5:Math.min(10,5+Math.floor((t-4.2)/2.1)+1);const N=t<25?n:8;for(let i=0;i<N;i++){const r=Math.floor(i/5),c=i%5;obj('orange',360+c*170,780+r*190,1.6)}T(String(N),1280,890,140,RED,{al:'center'})}});

},
'1-3':()=>{
V=mk({grade:'一上',code:'1-3',unit:'10以內的數',title:'認識 0',pal:2,ck:'mouse',dt:'什麼都沒有',stageTitle:'小鼠的盤子',stageSub:'一個都沒有是 0',
caps:[[0,'盤子裡有 2 根香蕉，','小鼠吃掉了…'],[4,'還剩 1 根，','再吃掉…'],[8,'一個都沒有了！',''],[12,'一個都沒有，','記作 0'],[16,'0 讀作','「零」'],[20,'從少到多排：','0、1、2、3…'],[25,'0 排在','1 的前面！'],[29.5,'換你試試：','記作多少？'],[37,'什麼都沒有，','就是 0！']],
side:[[12.5,'沒有＝0',1],[16.5,'讀作「零」'],[20.5,'0 在 1 前面']],
tryQ:'籃子裡一顆球都沒有，記作多少？',tryA:[[33.5,'0',1]],
stage(t){if(t<20){X.save();X.beginPath();X.ellipse(600,900,260,70,0,0,7);X.fillStyle='#fff';X.fill();X.strokeStyle=INK;X.lineWidth=6;X.stroke();X.restore();const n=t<4?2:t<8?1:0;for(let i=0;i<n;i++){X.save();X.translate(520+i*160,840);X.rotate(-.4);X.beginPath();X.ellipse(0,0,80,26,0,Math.PI*.1,Math.PI*.9);X.lineWidth=36;X.strokeStyle='#ffd84d';X.stroke();X.restore()}T(String(n),1100,940,180,t>12?RED:INK,{al:'center'})}
 else{numline(260,900,900,0,5,1,{fs:56});X.beginPath();X.arc(260,900,24,0,7);X.fillStyle=RED;X.fill()}}});

},
'1-4':()=>{
V=mk({grade:'一上',code:'1-4',unit:'10以內的數',title:'表示數量',pal:3,ck:'pig',dt:'一樣多',stageTitle:'小豬拿花片',stageSub:'一個對一個',
caps:[[0,'有 3 本書，','拿出一樣多的花片。'],[4,'一本書，','放一個花片！'],[8.5,'一個對一個，','3 個花片！'],[12.5,'書和花片','一樣多。'],[16.5,'3 可以寫成：','3、三、○○○'],[21,'數字、國字、','畫○，都是 3！'],[25,'一樣多，','數字就一樣。'],[29.5,'換你試試：','拿幾個？'],[37,'一個對一個，','就一樣多！']],
side:[[4.5,'一個對一個'],[13,'一樣多',1],[17,'3＝三＝○○○']],
tryQ:'有 4 顆球，要拿幾個花片才一樣多？',tryA:[[33.5,'4 個',1]],
stage(t){if(t<16.5){for(let i=0;i<3;i++){obj('book',420+i*250,780,2,{c:['#f27a8a','#8fb3d9','#9ad08a'][i]});if(t>4.2+i*1.3){X.beginPath();X.arc(420+i*250,1000,40,0,7);X.fillStyle='#ffd84d';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.strokeStyle=RED;X.setLineDash([10,8]);X.beginPath();X.moveTo(420+i*250,860);X.lineTo(420+i*250,950);X.stroke();X.setLineDash([])}}}
 else{['3','三','○○○'].forEach((s,i)=>tag(380+i*320,880,s,80,{sc:pop(t,16.7+i*.6),bg:i===0?YEL:'#fff'}))}}});

},
'2-1':()=>{
V=mk({grade:'一上',code:'2-1',unit:'比長短',title:'比長短',pal:0,ck:'cat',dt:'一端對齊',stageTitle:'小貓比鉛筆',stageSub:'一端對齊再比',
caps:[[0,'兩枝鉛筆，','哪一枝比較長？'],[4,'亂亂放，','看不出來！'],[8.5,'把左邊對齊，','再看右邊。'],[12.5,'右邊多出來的那枝，','比較長！'],[17,'三枝也可以排：','從長排到短'],[21,'最長的在上面，','最短的在下面！'],[25,'比長短：','一端一定要對齊！'],[29.5,'換你試試：','哪個長？'],[37,'一端對齊，','多出來的比較長！']],
side:[[9,'一端對齊',1],[13,'多出來的比較長'],[17.5,'排排看']],
tryQ:'兩條緞帶左邊對齊，紅色右邊多出來，哪條比較長？',tryA:[[33.5,'紅色',1]],
stage(t){const pen=(x,y,L,c)=>{X.save();rr(x,y,L,50,14);X.fillStyle=c;X.fill();X.beginPath();X.moveTo(x+L,y);X.lineTo(x+L+50,y+25);X.lineTo(x+L,y+50);X.fill();X.restore()};
 if(t<17){const al=t>8.5?sm((t-8.5)/1):0;pen(lerp(420,300,al),760,600,'#8fb3d9');pen(lerp(250,300,al),920,480,'#f27a8a');if(t>8.5){X.strokeStyle=INK;X.lineWidth=4;X.setLineDash([12,8]);X.beginPath();X.moveTo(300,720);X.lineTo(300,1010);X.stroke();X.setLineDash([])}if(t>12.5)tag(1080,780,'比較長',44,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{pen(300,720,640,'#9ad08a');pen(300,860,520,'#8fb3d9');pen(300,1000,380,'#f27a8a');T('最長',1100,760,44,RED);T('最短',840,1040,44,BLU)}}});

},
'2-2':()=>{
V=mk({grade:'一上',code:'2-2',unit:'比長短',title:'比高矮、比厚薄',pal:1,ck:'bunny',dt:'站在同一地面',stageTitle:'兔兔量身高',stageSub:'底部對齊才公平',
caps:[[0,'哥哥站在箱子上，','這樣比公平嗎？'],[4,'不公平！','腳要在同一個地面。'],[8.5,'都站在地上，','再看誰的頭比較高。'],[12.5,'哥哥比較高，','弟弟比較矮。'],[17,'比厚薄：','書疊起來比'],[21,'底部對齊，','看哪本比較厚！'],[25,'比高矮、厚薄，','底部要對齊！'],[29.5,'換你試試：','公平嗎？'],[37,'站在同一個地面，','比才公平！']],
side:[[4.5,'要同一地面',1],[13,'頭比較高＝比較高'],[17.5,'比厚薄']],
tryQ:'小明踮腳尖跟小華比高，公平嗎？',tryA:[[33.5,'不公平',1]],
stage(t){const box=t<8.5?120:0;const kid=(x,h,c,lift)=>{X.save();rr(x-50,1080-lift-h,100,h,40);X.fillStyle=c;X.fill();X.beginPath();X.arc(x,1080-lift-h-40,50,0,7);X.fill();X.restore()};X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.moveTo(240,1080);X.lineTo(1260,1080);X.stroke();
 if(t<17){if(box){X.save();rr(380,960,140,120,10);X.fillStyle='#c98b52';X.fill();X.restore()}kid(450,320,'#8fb3d9',box);kid(800,260,'#f27a8a',0);if(t>12.5){T('高',450,1080-320-150,48,RED,{al:'center'});T('矮',800,1080-260-150,48,BLU,{al:'center'})}if(t>4&&t<8.5)T('✗',650,700,90,RED,{al:'center'})}
 else{[[60,'#f27a8a'],[110,'#8fb3d9']].forEach(([h,c],i)=>{X.save();rr(380+i*360,1080-h,260,h,8);X.fillStyle=c;X.fill();X.restore()});if(t>21)tag(870,880,'比較厚',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'2-3':()=>{
V=mk({grade:'一上',code:'2-3',unit:'比長短',title:'直線和曲線',pal:2,ck:'frog',dt:'直直的、彎彎的',stageTitle:'青蛙走小路',stageSub:'直線和曲線',
caps:[[0,'拉直的繩子，','是什麼線？'],[4,'直直的線，','叫做直線！'],[8.5,'彎彎的線，','叫做曲線！'],[12.5,'彩虹','是曲線。'],[17,'兩個點之間，','走哪條路最近？'],[21,'走直線','最近！'],[25,'曲線彎來彎去，','路比較長。'],[29.5,'換你試試：','直線還是曲線？'],[37,'直直的是直線，','彎彎的是曲線！']],
side:[[4.5,'直線：直直的'],[9,'曲線：彎彎的'],[21.5,'直線最近',1]],
tryQ:'尺畫出來的線是直線還是曲線？',tryA:[[33.5,'直線',1]],
stage(t){if(t<17){X.lineCap='round';if(t>1){X.strokeStyle=BLU;X.lineWidth=14;X.beginPath();X.moveTo(280,760);X.lineTo(280+800*Math.min(1,(t-1)/2),760);X.stroke();T('直線',1180,780,48,BLU)}if(t>8.5){X.strokeStyle=RED;X.lineWidth=14;X.beginPath();for(let i=0;i<=60;i++){const x=280+i*800/60;const y=960+Math.sin(i/6)*60;i?X.lineTo(x,y):X.moveTo(x,y)}X.stroke();T('曲線',1180,980,48,RED)}}
 else{const A=[320,1000],B=[1080,1000];X.strokeStyle=RED;X.lineWidth=12;X.beginPath();X.moveTo(...A);X.bezierCurveTo(500,600,900,600,...B);X.stroke();X.strokeStyle=BLU;X.beginPath();X.moveTo(...A);X.lineTo(...B);X.stroke();[A,B].forEach(p=>{X.beginPath();X.arc(...p,24,0,7);X.fillStyle=INK;X.fill()});if(t>21)tag(700,1100,'直線最近',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'3-1':()=>{
V=mk({grade:'一上',code:'3-1',unit:'排順序、比多少',title:'排數字',pal:3,ck:'owl',dt:'每次多 1',stageTitle:'貓頭鷹排數字',stageSub:'從小排到大',
caps:[[0,'數字從小排到大：','1、2、3…'],[4,'每次多 1！',''],[8.5,'5 的後面','是 6'],[12.5,'5 的前面','是 4'],[16.5,'數字接龍：','7、8、？'],[21,'下一個','是 9！'],[25,'排到 10，','都排好了！'],[29.5,'換你試試：','接下去'],[37,'從小到大，','每次多 1！']],
side:[[4.5,'每次多 1',1],[9,'5 後面是 6'],[13,'5 前面是 4'],[21.5,'7、8、9']],
tryQ:'3、4、5、？，下一個是幾？',tryA:[[33.5,'6',1]],
stage(t){chips(260,880,[1,2,3,4,5,6,7,8,9,10],t,.5,{gap:110,fs:50,r:48,hl:v=>(t>8.5&&t<12.5&&v===6)||(t>12.5&&t<16.5&&v===4)||(t>21&&t<25&&v===9)});if(t>4&&t<8.5)for(let i=0;i<9;i++)T('+1',315+i*110,800,28,RED,{al:'center'})}});

},
'3-2':()=>{
V=mk({grade:'一上',code:'3-2',unit:'排順序、比多少',title:'排在第幾個',pal:0,ck:'panda',dt:'從哪邊數',stageTitle:'動物排隊',stageSub:'先說從哪一邊數',
caps:[[0,'五隻動物排一排，','熊貓排第幾？'],[4,'從左邊數：','第 1、第 2、第 3！'],[8.5,'從右邊數：','第 1、第 2、第 3！'],[12.5,'這次熊貓在中間，','兩邊都是第 3'],[16.5,'換小貓：從左邊數','是第 1'],[21,'從右邊數，','小貓是第 5！'],[25,'從不同邊數，','答案不一樣！'],[29.5,'換你試試：','第幾個？'],[37,'說第幾個，','先說從哪一邊！']],
side:[[4.5,'從左邊數'],[9,'從右邊數'],[25.5,'先說從哪一邊',1]],
tryQ:'5 個人排隊，從左邊數第 2 個，從右邊數是第幾個？',tryA:[[33.5,'第 4 個',1]],
stage(t){const K=['cat','bear','panda','frog','pig'];K.forEach((k,i)=>critter(300+i*220,900,.75,k,t,'smile'));const fromL=t<8.5||(t>16.5&&t<21);const tgt=t<16.5?2:0;if(t>4){for(let i=0;i<5;i++){const j=fromL?i:4-i;T('第'+(j+1),300+i*220,1100,40,i===tgt?RED:MUT,{al:'center'})}arrowA(fromL?240:1220,720,fromL?520:940,720,BLU,6,.3)}}});

},
'3-3':()=>{
V=mk({grade:'一上',code:'3-3',unit:'排順序、比多少',title:'第幾個和幾個',pal:1,ck:'chick',dt:'第 3 個 vs 3 個',stageTitle:'小雞圈一圈',stageSub:'只有一個，還是一共幾個',
caps:[[0,'「第 3 個」和「3 個」，','一樣嗎？'],[4,'第 3 個：','只圈一個！'],[8.5,'3 個：','圈一共 3 個！'],[12.5,'不一樣！',''],[16.5,'「前面 5 個人」','是 5 個人'],[21,'「第 5 個人」','只有 1 個人'],[25,'有「第」，','只有一個！'],[29.5,'換你試試：','一樣嗎？'],[37,'第幾個只有一個，','幾個是一共！']],
side:[[4.5,'第 3 個：1 個'],[9,'3 個：一共 3 個'],[25.5,'有「第」只有一個',1]],
tryQ:'圈出「4 個」蘋果，要圈幾個？',tryA:[[33.5,'4 個',1]],
stage(t){for(let r=0;r<2;r++)for(let i=0;i<6;i++)obj('apple',320+i*160,800+r*220,1.3);if(t>4){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(320+2*160,800,70,0,7);X.stroke();T('第 3 個',640,700,40,RED,{al:'center'})}if(t>8.5){X.strokeStyle=BLU;X.lineWidth=6;X.save();rr(240,940,480,170,60);X.stroke();X.restore();T('3 個',480,1170,40,BLU,{al:'center'})}}});

},
'3-4':()=>{
V=mk({grade:'一上',code:'3-4',unit:'排順序、比多少',title:'比多少',pal:2,ck:'fox',dt:'一個對一個',stageTitle:'狐狸發水壺',stageSub:'夠不夠？',
caps:[[0,'5 個人、4 個水壺，','夠不夠？'],[4,'一個人','拿一個水壺。'],[8.5,'一個對一個排好…',''],[12.5,'多一個人，','沒有水壺！'],[16.5,'人比較多，','水壺不夠！'],[21,'也可以畫○','比一比。'],[25,'多出來的那一排，','比較多！'],[29.5,'換你試試：','夠不夠？'],[37,'一個對一個，','多出來的比較多！']],
side:[[4.5,'一個對一個',1],[13,'多 1 個人'],[17,'水壺不夠']],
tryQ:'6 個小朋友、6 張椅子，夠不夠？',tryA:[[33.5,'剛好夠',1]],
stage(t){for(let i=0;i<5;i++)critter(300+i*200,820,.55,['fox','cat','bear','pig','frog'][i],t,'smile');for(let i=0;i<4;i++){const k=t>4.2+i*.8?1:0;X.save();X.translate(300+i*200,1060);rr(-30,-60,60,100,16);X.fillStyle='#8fb3d9';X.fill();X.restore();if(k){X.strokeStyle=RED;X.lineWidth=4;X.setLineDash([10,8]);X.beginPath();X.moveTo(300+i*200,900);X.lineTo(300+i*200,990);X.stroke();X.setLineDash([])}}if(t>12.5){T('？',1100,1070,90,RED,{al:'center'});tag(1100,720,'不夠！',44,{sc:pop(t,16.7),bg:YEL,col:RED})}}});

},
'4-1':()=>{
V=mk({grade:'一上',code:'4-1',unit:'分與合',title:'分一分',pal:3,ck:'bunny',dt:'分成兩堆',stageTitle:'兔兔分紅蘿蔔',stageSub:'一堆分成兩堆',
caps:[[0,'6 根紅蘿蔔，','分成兩堆。'],[4,'1 和 5',''],[8,'2 和 4',''],[12,'3 和 3',''],[16,'6 可以分成','好多種！'],[20.5,'5 個，左邊 2 個，','右邊是幾個？'],[25,'5 分成 2 和 3！',''],[29.5,'換你試試：','分成幾和幾？'],[37,'一堆分兩堆，','有好多種分法！']],
side:[[4.5,'1 和 5'],[8.5,'2 和 4'],[12.5,'3 和 3'],[25.5,'5＝2 和 3',1]],
tryQ:'7 可以分成 3 和幾？',tryA:[[33.5,'4',1]],
stage(t){const N=t<20.5?6:5;const k=t<4?0:t<8?1:t<12?2:t<20.5?3:2;for(let i=0;i<N;i++){const L=i<k;const x=L?300+i*110:750+(i-k)*110;X.save();X.translate(x,860);X.beginPath();X.moveTo(-22,-50);X.lineTo(22,-50);X.lineTo(0,60);X.closePath();X.fillStyle='#f6a33c';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.fillStyle='#7cc46f';X.fillRect(-10,-80,20,30);X.restore()}if(t>=4){X.strokeStyle=INK;X.lineWidth=4;X.setLineDash([12,8]);X.beginPath();X.moveTo(680,720);X.lineTo(680,1000);X.stroke();X.setLineDash([]);T(String(k),420,1080,72,RED,{al:'center'});T(t<20.5||t>25?String(N-k):'？',950,1080,72,BLU,{al:'center'})}}});

},
'4-2':()=>{
V=mk({grade:'一上',code:'4-2',unit:'分與合',title:'合一合',pal:0,ck:'pig',dt:'合起來',stageTitle:'小豬丟骰子',stageSub:'合起來是多少',
caps:[[0,'3 顆糖和 4 顆糖，','合起來是多少？'],[4,'推在一起，','數一數…'],[8.5,'合起來是 7！',''],[12.5,'骰子 2 點和 5 點，','合起來？'],[16.5,'也是 7！',''],[21,'不同的數，','也能合成一樣的數！'],[25,'4 和 3','也是 7'],[29.5,'換你試試：','合起來是多少？'],[37,'兩堆合起來，','數一數一共幾個！']],
side:[[9,'3 和 4 合起來是 7',1],[17,'2 和 5 是 7'],[25.5,'4 和 3 也是 7']],
tryQ:'2 和 6 合起來是多少？',tryA:[[33.5,'8',1]],
stage(t){if(t<12.5){const m=t>4?sm((t-4.2)/1.5)*80:0;for(let i=0;i<3;i++)obj('candy',260+i*120+m,860,1.1,{c:'#f7b6c2'});for(let i=0;i<4;i++)obj('candy',780+i*120-m,860,1.1,{c:'#bfe3f5'});if(t>8.5)tag(700,1080,'合起來是 7',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{const die=(x,n)=>{X.save();rr(x-110,760,220,220,40);X.fillStyle='#fff';X.fill();X.strokeStyle=INK;X.lineWidth=6;X.stroke();const P={2:[[-1,-1],[1,1]],5:[[-1,-1],[1,1],[0,0],[1,-1],[-1,1]]}[n];P.forEach(([a,b])=>{X.beginPath();X.arc(x+a*55,870+b*55,20,0,7);X.fillStyle=RED;X.fill()});X.restore()};die(480,2);die(900,5);T('＋',690,900,72,INK,{al:'center'});if(t>16.5)tag(700,1100,'7',72,{sc:pop(t,16.7),bg:YEL,col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'一上',code:'4-3',unit:'分與合',title:'10 的分與合',pal:1,ck:'owl',dt:'好朋友數',stageTitle:'貓頭鷹的 10 格',stageSub:'合起來是 10',
caps:[[0,'10 可以分成','哪兩個數？'],[4,'1 和 9',''],[7,'2 和 8',''],[10,'3 和 7',''],[13,'4 和 6',''],[16,'5 和 5',''],[19.5,'反過來也可以：','9 和 1、8 和 2…'],[24.5,'合起來是 10 的，','是好朋友數！'],[29.5,'換你試試：','和幾是好朋友？'],[37,'記住 10 的好朋友，','算數更快！']],
side:[[4.5,'1 和 9'],[7.5,'2 和 8'],[10.5,'3 和 7'],[13.5,'4 和 6'],[16.5,'5 和 5'],[25,'10 的好朋友',1]],
tryQ:'10 可以分成 3 和幾？',tryA:[[33.5,'7',1]],
stage(t){const k=t<4?0:Math.min(5,1+Math.floor((t-4)/3));const u=110;for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;X.save();rr(340+c*u,720+r*u,u-10,u-10,20);X.fillStyle=i<k?'#f27a8a':'#8fb3d9';X.fill();X.restore()}if(k>0){T(k+' 和 '+(10-k),640,1080,80,RED,{al:'center'})}}});

},
'5-1':()=>{
V=mk({grade:'一上',code:'5-1',unit:'方盒圓罐球',title:'平平的面、彎彎的面',pal:2,ck:'panda',dt:'摸一摸',stageTitle:'熊貓摸形狀',stageSub:'方盒、圓罐、球',
caps:[[0,'方盒、圓罐、球，','摸起來有什麼不一樣？'],[4,'方盒：','面都是平平的！'],[8.5,'球：','只有彎彎的面。'],[12.5,'圓罐：平平的面','和彎彎的面都有！'],[17,'球會滾來滾去，','因為面是彎的。'],[21,'方盒可以疊高，','因為面是平的！'],[25,'圓罐躺著會滾，','站著可以疊！'],[29.5,'換你試試：','有平平的面嗎？'],[37,'平平的面能疊，','彎彎的面會滾！']],
side:[[4.5,'方盒：平平的'],[9,'球：彎彎的'],[13,'圓罐：兩種都有',1],[21.5,'平的能疊']],
tryQ:'籃球有平平的面嗎？',tryA:[[33.5,'沒有，只有彎彎的面',1]],
stage(t){cube3(260,780,200,t>4&&t<8.5?'#f27a8a':'#fde1c4');const g=X.createRadialGradient(700,840,20,740,880,130);g.addColorStop(0,'#fff');g.addColorStop(1,t>8.5&&t<12.5?'#f6a33c':'#bfe3f5');X.beginPath();X.arc(740+(t>17&&t<21?Math.sin(t*3)*60:0),880,120,0,7);X.fillStyle=g;X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();
 const cx=1120,c=t>12.5&&t<17?'#9ad08a':'#ded6f5';X.save();X.fillStyle=c;X.fillRect(1040,760,160,240);X.beginPath();X.ellipse(cx,1000,80,26,0,0,7);X.fill();X.fillStyle='#fff';X.beginPath();X.ellipse(cx,760,80,26,0,0,7);X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();X.beginPath();X.moveTo(1040,760);X.lineTo(1040,1000);X.moveTo(1200,760);X.lineTo(1200,1000);X.stroke();X.restore();['方盒','球','圓罐'].forEach((s,i)=>T(s,[360,740,1120][i],1110,40,INK,{al:'center'}))}});

},
'5-2':()=>{
V=mk({grade:'一上',code:'5-2',unit:'方盒圓罐球',title:'認識平面圖形',pal:3,ck:'cat',dt:'描下來',stageTitle:'小貓描描看',stageSub:'描下平平的面',
caps:[[0,'把罐子的底','描在紙上…'],[4,'描出來是','圓形！'],[8.5,'方盒的面','描出來是…'],[12.5,'正方形、','長方形！'],[16.5,'三角積木','描出三角形！'],[21,'四種圖形：三角形、','正方形、長方形、圓形'],[25,'找找看，','身邊有哪些圖形？'],[29.5,'換你試試：','描下來是什麼形？'],[37,'描一描，','就認識平面圖形！']],
side:[[4.5,'圓形'],[13,'正方形、長方形'],[17,'三角形'],[21.5,'四種圖形',1]],
tryQ:'積木盒子的一面描下來是長方形，罐子底描下來呢？',tryA:[[33.5,'圓形',1]],
stage(t){const S=[['ci','圓形',4,'#f7b6c2'],['sq','正方形',12.5,'#bfe3f5'],['rect','長方形',12.8,'#c9e7b5'],['tri','三角形',16.5,'#ffd84d']];S.forEach(([k,l,t0,c],i)=>{const s=pop(t,t0);if(s<=0)return;X.save();X.translate(330+i*270,860);X.scale(s,s);if(k==='rect')sticker(()=>rr(-100,-60,200,120,6),c,{border:12,lw:5});else obj(k,0,0,3,{c});X.restore();T(l,330+i*270,1040,40,INK,{al:'center'})})}});

},
'5-3':()=>{
V=mk({grade:'一上',code:'5-3',unit:'方盒圓罐球',title:'做造型',pal:0,ck:'bear',dt:'拼一拼',stageTitle:'熊熊拼房子',stageSub:'數一數用了哪些圖形',
caps:[[0,'用圖形','拼一間房子！'],[4,'屋頂：','三角形'],[8.5,'牆：','正方形'],[12.5,'窗戶和門：','長方形'],[16.5,'太陽：','圓形'],[21,'數一數：三角形 1 個、','正方形 1 個…'],[25,'長方形 2 個，','圓形 1 個！'],[29.5,'換你試試：','用了哪些？'],[37,'拼一拼、數一數，','圖形好好玩！']],
side:[[4.5,'三角形 1'],[9,'正方形 1'],[13,'長方形 2'],[17,'圓形 1']],
tryQ:'房子可以用哪兩種圖形拼？',tryA:[[33.5,'三角形和正方形',1]],
stage(t){if(t>8.5)sticker(()=>rr(420,820,360,300,4),'#bfe3f5',{border:12,lw:5});if(t>4)tri([[380,820],[820,820],[600,620]],'#f27a8a');if(t>12.5){sticker(()=>rr(460,880,100,90,4),'#c9e7b5',{border:8,lw:4});sticker(()=>rr(640,960,100,160,4),'#c9e7b5',{border:8,lw:4})}if(t>16.5){X.beginPath();X.arc(1080,720,80,0,7);X.fillStyle='#ffd84d';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke()}}});

},
'6-1':()=>{
V=mk({grade:'一上',code:'6-1',unit:'30以內的數',title:'數到 20',pal:1,ck:'chick',dt:'10 再多 1',stageTitle:'小雞數雞蛋',stageSub:'11～20',
caps:[[0,'10 顆蛋，','再多 1 顆？'],[4,'10 再多 1','是 11！'],[8,'12、13、14…','一直數下去'],[12.5,'19 再多 1','是 20！'],[16.5,'往後數，','每次多 1。'],[21,'往回數，','每次少 1。'],[25,'15 的前一個是 14，','後一個是 16！'],[29.5,'換你試試：','多 1 是多少？'],[37,'往後多 1，','往回少 1！']],
side:[[4.5,'10 多 1 是 11'],[13,'19 多 1 是 20',1],[17,'往後多 1'],[21.5,'往回少 1']],
tryQ:'15 再多 1 是多少？',tryA:[[33.5,'16',1]],
stage(t){const n=t<4?10:Math.min(20,10+Math.floor((t-4)*0.95)+1);for(let i=0;i<n;i++){const r=Math.floor(i/10),c=i%10;obj('egg',300+c*90,820+r*150,1.6)}T(String(t<21?n:t<25?'←':15),1100,1120,96,RED,{al:'center'})}});

},
'6-2':()=>{
V=mk({grade:'一上',code:'6-2',unit:'30以內的數',title:'數到 30',pal:2,ck:'fox',dt:'十個一數',stageTitle:'狐狸綁鉛筆',stageSub:'10 枝綁成一束',
caps:[[0,'26 枝鉛筆，','怎麼數比較快？'],[4,'10 枝綁成一束！',''],[8.5,'先數束：','10、20'],[12.5,'再數單枝：','21、22…26'],[16.5,'2 束和 6 枝','是 26！'],[21,'29 再多 1','是 30'],[25,'3 束','就是 30！'],[29.5,'換你試試：','有幾枝？'],[37,'先數束、再數單枝，','又快又準！']],
side:[[4.5,'10 枝一束'],[17,'2 束 6 枝＝26',1],[25.5,'3 束＝30']],
tryQ:'1 束和 8 枝，一共幾枝？',tryA:[[33.5,'18 枝',1]],
stage(t){const B=t<25?2:3,S=t<25?6:0;const pen=(x,y,c)=>{X.save();rr(x-6,y-80,12,160,4);X.fillStyle=c;X.fill();X.restore()};for(let b=0;b<B;b++){for(let i=0;i<10;i++)pen(300+b*200+i*14,880,['#f27a8a','#8fb3d9','#9ad08a'][b]);if(t>4){X.save();rr(290+b*200,860,150,30,8);X.fillStyle='#c98b52';X.fill();X.restore()}if(t>8.5)T(String((b+1)*10),370+b*200,1010,44,RED,{al:'center'})}for(let i=0;i<S;i++)pen(760+i*50,880,'#ffd84d');if(t>16.5)tag(1100,1100,t<25?'26':'30',64,{sc:pop(t,t<25?16.7:25.2),bg:YEL,col:RED})}});

},
'6-3':()=>{
V=mk({grade:'一上',code:'6-3',unit:'30以內的數',title:'表示數量',pal:3,ck:'frog',dt:'十和一',stageTitle:'青蛙畫圈圈',stageSub:'10 個排一排',
caps:[[0,'17 要畫幾個○？','怎麼排比較清楚？'],[4,'先畫一排 10 個！',''],[8.5,'再畫 7 個。',''],[12.5,'1 排 10 個，','再 7 個：17'],[16.5,'17 是','1 個十和 7 個一'],[21,'23 呢？','2 個十和 3 個一'],[25,'十位寫十的個數，','個位寫一的個數！'],[29.5,'換你試試：','幾個十、幾個一？'],[37,'十個一排，','數量一看就懂！']],
side:[[4.5,'10 個一排'],[13,'17：1 排＋7 個'],[17,'1 個十 7 個一',1],[21.5,'23：2 個十 3 個一']],
tryQ:'28 是幾個十和幾個一？',tryA:[[33.5,'2 個十和 8 個一',1]],
stage(t){const N=t<21?17:23;const shown=t<4?0:t<8.5?Math.min(10,Math.floor((t-4)*3)):N;for(let i=0;i<shown;i++){const r=Math.floor(i/10),c=i%10;X.beginPath();X.arc(300+c*90,740+r*95,36,0,7);X.strokeStyle=r%2?BLU:RED;X.lineWidth=6;X.stroke()}if(t>16.5)pvBoard(820,1030,['十','一'],t<21?['1','7']:['2','3'],{w:150,h:150,df:64})}});

},
'6-4':()=>{
V=mk({grade:'一上',code:'6-4',unit:'30以內的數',title:'排在第幾個',pal:0,ck:'mouse',dt:'排隊號碼',stageTitle:'小鼠排隊買冰',stageSub:'從前面數',
caps:[[0,'大家排隊，','小鼠排第幾個？'],[4,'從前面數：','1、2、3…'],[8.5,'小鼠排','第 15 個！'],[12.5,'前面一個人','排第 14'],[16.5,'後面一個人','排第 16'],[21,'號碼比較小，','比較先買到！'],[25,'第 3 個比第 8 個','先！'],[29.5,'換你試試：','排第幾？'],[37,'從前面數，','號碼小的先！']],
side:[[9,'第 15 個',1],[13,'前面第 14'],[17,'後面第 16'],[21.5,'號碼小的先']],
tryQ:'排第 15 個，前面一個排第幾？',tryA:[[33.5,'第 14 個',1]],
stage(t){for(let i=0;i<20;i++){const x=200+i*54,me=i===14;X.beginPath();X.arc(x,900,me?30:22,0,7);X.fillStyle=me?RED:(t>12.5&&i===13)||(t>16.5&&i===15)?YEL:'#8fb3d9';X.fill();if(t>4&&i%5===4)T(String(i+1),x,980,30,INK,{al:'center'})}T('前',170,820,40,MUT,{al:'center'});if(t>8.5)tag(200+14*54,760,'第 15',40,{sc:pop(t,8.7),bg:YEL,col:RED})}});

},
'6-5':()=>{
V=mk({grade:'一上',code:'6-5',unit:'30以內的數',title:'比大小',pal:1,ck:'cat',dt:'先比十位',stageTitle:'小貓比數字',stageSub:'十位先比',
caps:[[0,'18 和 21，','哪個大？'],[4,'先比十位：','1 個十和 2 個十'],[8.5,'2 個十比較多，','21 比較大！'],[12.5,'十位一樣呢？','24 和 27'],[16.5,'再比個位：','7 比 4 大'],[21,'27 比較大！',''],[25,'先比十位，','再比個位！'],[29.5,'換你試試：','哪個大？'],[37,'十位大的就大，','一樣再比個位！']],
side:[[4.5,'先比十位',1],[9,'21＞18'],[17,'再比個位'],[21.5,'27＞24']],
tryQ:'19 和 23，哪個大？',tryA:[[33.5,'23',1]],
stage(t){const A=t<12.5?['1','8']:['2','4'],B=t<12.5?['2','1']:['2','7'];pvBoard(280,720,['十','一'],A,{w:150,h:180,df:80,hl:t>4&&t<12.5?0:(t>16.5?1:null)});pvBoard(820,720,['十','一'],B,{w:150,h:180,df:80,hl:t>4&&t<12.5?0:(t>16.5?1:null)});if(t>8.5)tag(700,1060,t<12.5?'21 比較大':'27 比較大',52,{sc:pop(t,t<12.5?8.7:21),bg:YEL,col:RED})}});

},
'7-1':()=>{
V=mk({grade:'一上',code:'7-1',unit:'10以內的加法',title:'合起來是多少',pal:2,ck:'bunny',dt:'3＋2＝5',stageTitle:'兔兔的氣球',stageSub:'合起來用加法',
caps:[[0,'3 個紅氣球，','2 個藍氣球。'],[4,'合起來，','一共幾個？'],[8.5,'數一數：','5 個！'],[12.5,'記作','3＋2＝5'],[16.5,'讀作：','3 加 2 等於 5'],[21,'4 和 3 合起來，','4＋3＝7'],[25,'合起來，','就用「＋」！'],[29.5,'換你試試：','算式怎麼寫？'],[37,'合起來用加法，','記得寫＝！']],
side:[[9,'一共 5 個'],[13,'3＋2＝5',1],[17,'3 加 2 等於 5'],[21.5,'4＋3＝7']],
tryQ:'2 隻小貓和 4 隻小貓合起來，算式？',tryA:[[33.5,'2＋4＝6',1]],
stage(t){const B=(x,c)=>{X.strokeStyle=INK;X.lineWidth=3;X.beginPath();X.moveTo(x,880);X.lineTo(x,1020);X.stroke();X.beginPath();X.ellipse(x,820,50,62,0,0,7);X.fillStyle=c;X.fill();X.stroke()};const m=t>4?sm((t-4.2)/1.5)*50:0;const n=t<21?[3,2]:[4,3];for(let i=0;i<n[0];i++)B(260+i*110+m,'#f27a8a');for(let i=0;i<n[1];i++)B(840+i*110-m,'#8fb3d9');if(t>12.5)tag(700,1120,t<21?'3＋2＝5':'4＋3＝7',60,{sc:pop(t,t<21?12.7:21.2),bg:YEL,col:RED})}});

},
'7-2':()=>{
V=mk({grade:'一上',code:'7-2',unit:'10以內的加法',title:'0 的加法',pal:3,ck:'pig',dt:'加 0 不變',stageTitle:'小豬的盤子',stageSub:'加 0 還是原來的數',
caps:[[0,'左盤 4 個餅乾，','右盤一個都沒有。'],[4,'合起來？','4＋0'],[8.5,'＝4，','還是原來的數！'],[12.5,'0＋6','＝6'],[16.5,'3＋5 和 5＋3，','一樣嗎？'],[21,'都是 8！','加法換順序，答案不變。'],[25,'加 0 不變，','換位置也不變！'],[29.5,'換你試試：','等於多少？'],[37,'加 0，','還是原來的數！']],
side:[[9,'4＋0＝4',1],[13,'0＋6＝6'],[21.5,'3＋5＝5＋3']],
tryQ:'7＋0＝？',tryA:[[33.5,'7',1]],
stage(t){const plate=(x)=>{X.beginPath();X.ellipse(x,960,210,60,0,0,7);X.fillStyle='#fff';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke()};plate(420);plate(980);if(t<16.5){const a=t<12.5?4:0,b=t<12.5?0:6;for(let i=0;i<a;i++)obj('cookie',300+(i%2)*120,850+Math.floor(i/2)*70,1.2);for(let i=0;i<b;i++)obj('cookie',860+(i%3)*110,850+Math.floor(i/3)*70,1.2);tag(700,700,t<12.5?(t<8.5?'4＋0':'4＋0＝4'):'0＋6＝6',56,{bg:YEL,col:RED})}else{for(let i=0;i<3;i++)obj('cookie',300+i*110,900,1.2);for(let i=0;i<5;i++)obj('cookie',800+(i%3)*110,860+Math.floor(i/3)*70,1.2);tag(700,700,t<21?'3＋5 ？ 5＋3':'都是 8',52,{bg:YEL,col:RED})}}});

},
'7-3':()=>{
V=mk({grade:'一上',code:'7-3',unit:'10以內的加法',title:'加加看',pal:0,ck:'owl',dt:'湊 10',stageTitle:'貓頭鷹的 10 格板',stageSub:'合起來是 10',
caps:[[0,'7＋3，','等於多少？'],[4,'7 格紅、3 格藍，','剛好填滿！'],[8.5,'7＋3＝10',''],[12.5,'合起來是 10 的加法：','1＋9、2＋8…'],[17,'3＋7、4＋6、5＋5',''],[21,'熟練 10 以內的加法，','看到就會！'],[25,'6＋3＝9、2＋5＝7',''],[29.5,'換你試試：','算算看'],[37,'記住湊 10，','加法好簡單！']],
side:[[9,'7＋3＝10',1],[13,'1＋9、2＋8'],[17.5,'3＋7、4＋6、5＋5']],
tryQ:'4＋6＝？',tryA:[[33.5,'10',1]],
stage(t){const k=t<12.5?7:[1,2,3,4,5][Math.min(4,Math.floor((t-12.5)/1.6))];const u=110;for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;X.save();rr(340+c*u,720+r*u,u-10,u-10,20);X.fillStyle=(t<4&&i>=7)?'#fff':(i<k?'#f27a8a':'#8fb3d9');X.fill();X.restore()}T(t<12.5?(t>8.5?'7＋3＝10':''):k+'＋'+(10-k)+'＝10',640,1080,72,RED,{al:'center'})}});

},
'8-1':()=>{
V=mk({grade:'一上',code:'8-1',unit:'10以內的減法',title:'剩下多少',pal:1,ck:'cat',dt:'拿走用減法',stageTitle:'小貓吃魚',stageSub:'拿走一些，剩下多少',
caps:[[0,'盤子裡有 7 條魚，','小貓吃掉 3 條。'],[4,'一條、兩條、三條…','吃掉了！'],[8.5,'剩下 4 條！',''],[12.5,'記作','7－3＝4'],[16.5,'讀作：','7 減 3 等於 4'],[21,'8 個拿走 2 個：','8－2＝6'],[25,'拿走、吃掉、飛走，','用減法！'],[29.5,'換你試試：','剩下多少？'],[37,'拿走一些，','就用「－」！']],
side:[[9,'剩下 4 條'],[13,'7－3＝4',1],[17,'7 減 3 等於 4'],[21.5,'8－2＝6']],
tryQ:'樹上 9 隻鳥，飛走 4 隻，剩下幾隻？',tryA:[[31.5,'9－4'],[33.5,'5 隻',1]],
stage(t){const fish=(x,y,a)=>{X.save();X.globalAlpha=a;X.translate(x,y);X.scale(.75,.75);X.fillStyle='#8fb3d9';X.beginPath();X.ellipse(0,0,52,26,0,0,7);X.fill();X.beginPath();X.moveTo(46,0);X.lineTo(80,-24);X.lineTo(80,24);X.fill();X.restore()};const N=t<21?7:8,K=t<21?3:2;for(let i=0;i<N;i++){const gone=i>=N-K&&t>4.2+(i-(N-K))*1.2;fish(280+i*135,880,gone?.15:1);if(gone){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(250+i*135,850);X.lineTo(310+i*135,910);X.stroke()}}if(t>12.5)tag(700,1080,t<21?'7－3＝4':'8－2＝6',60,{sc:pop(t,t<21?12.7:21.2),bg:YEL,col:RED})}});

},
'8-2':()=>{
V=mk({grade:'一上',code:'8-2',unit:'10以內的減法',title:'多多少、少多少',pal:2,ck:'frog',dt:'比一比',stageTitle:'青蛙比蘋果',stageSub:'一個對一個',
caps:[[0,'紅蘋果 9 個，','綠蘋果 6 個。'],[4,'一個對一個排好。',''],[8.5,'紅的多出 3 個！',''],[12.5,'多多少：','9－6＝3'],[16.5,'綠的少幾個？','也是 9－6＝3'],[21,'大的數','減小的數！'],[25,'比多少，','也用減法！'],[29.5,'換你試試：','多多少？'],[37,'比多少，','大的減小的！']],
side:[[4.5,'一個對一個'],[13,'9－6＝3',1],[21.5,'大的減小的']],
tryQ:'8 顆糖和 5 顆糖，多多少？',tryA:[[31.5,'8－5'],[33.5,'3',1]],
stage(t){for(let i=0;i<9;i++)obj('apple',300+i*110,800,1.2);for(let i=0;i<6;i++)obj('ci',300+i*110,960,1.1,{c:'#9ad08a'});if(t>4)for(let i=0;i<6;i++){X.strokeStyle=INK;X.lineWidth=3;X.setLineDash([8,6]);X.beginPath();X.moveTo(300+i*110,840);X.lineTo(300+i*110,920);X.stroke();X.setLineDash([])}if(t>8.5){X.save();rr(300+6*110-55,730,330,140,40);X.strokeStyle=RED;X.lineWidth=6;X.stroke();X.restore()}if(t>12.5)tag(700,1110,'9－6＝3',60,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'8-3':()=>{
V=mk({grade:'一上',code:'8-3',unit:'10以內的減法',title:'0 的減法',pal:3,ck:'mouse',dt:'減 0、減自己',stageTitle:'小鼠的起司',stageSub:'減 0 和減自己',
caps:[[0,'6 塊起司，','一塊都沒拿走。'],[4,'6－0','＝6，不變！'],[8.5,'7 塊起司，','全部拿走…'],[12.5,'7－7','＝0！'],[16.5,'減 0：','還是原來的數'],[21,'減自己：','答案是 0'],[25,'5－5＝0、9－0＝9',''],[29.5,'換你試試：','等於多少？'],[37,'減 0 不變，','減自己是 0！']],
side:[[4.5,'6－0＝6'],[13,'7－7＝0'],[17,'減 0 不變',1],[21.5,'減自己是 0',1]],
tryQ:'5－5＝？',tryA:[[33.5,'0',1]],
stage(t){const N=t<8.5?6:7;const gone=t>8.5?Math.min(7,Math.floor((t-8.5)*2)):0;for(let i=0;i<N;i++){X.save();X.globalAlpha=i<gone?.12:1;X.beginPath();X.moveTo(300+i*130,920);X.lineTo(380+i*130,920);X.lineTo(340+i*130,820);X.closePath();X.fillStyle='#ffd84d';X.fill();X.strokeStyle=INK;X.lineWidth=4;X.stroke();X.restore()}tag(700,1080,t<8.5?(t>4?'6－0＝6':'6－0'):(t>12.5?'7－7＝0':'7－？'),60,{bg:YEL,col:RED})}});

},
'8-4':()=>{
V=mk({grade:'一上',code:'8-4',unit:'10以內的減法',title:'用加法還是減法',pal:0,ck:'chick',dt:'變多變少',stageTitle:'小雞池塘',stageSub:'變多加、變少減',
caps:[[0,'池塘有 5 隻鴨子，','又來了 2 隻。'],[4,'變多了！','用加法：5＋2＝7'],[8.5,'7 隻鴨子，','游走了 3 隻。'],[12.5,'變少了！','用減法：7－3＝4'],[17,'又來、再放、合起來','→ 加法'],[21,'拿走、吃掉、飛走','→ 減法'],[25,'比多少','也用減法！'],[29.5,'換你試試：','加還是減？'],[37,'先想變多還是變少，','再決定加或減！']],
side:[[4.5,'變多：加法',1],[13,'變少：減法',1],[25.5,'比多少：減法']],
tryQ:'有 6 顆球，又買了 3 顆，用加還是減？',tryA:[[31.5,'變多'],[33.5,'加法 6＋3＝9',1]],
stage(t){X.save();X.beginPath();X.ellipse(700,920,560,200,0,0,7);X.fillStyle='#bfe3f5';X.fill();X.restore();const n=t<4?5:t<8.5?7:t<12.5?7:4;const duck=(x,y)=>{X.save();X.translate(x,y);X.beginPath();X.ellipse(0,0,42,28,0,0,7);X.fillStyle='#ffd84d';X.fill();X.beginPath();X.arc(26,-28,20,0,7);X.fill();X.fillStyle='#f6a33c';X.beginPath();X.moveTo(44,-28);X.lineTo(62,-22);X.lineTo(44,-18);X.fill();X.restore()};for(let i=0;i<n;i++)duck(320+(i%4)*200,860+Math.floor(i/4)*110);tag(700,640,t<8.5?(t>4?'5＋2＝7':'變多？'):(t>12.5?'7－3＝4':'變少？'),52,{bg:YEL,col:RED})}});

},
'9-1':()=>{
V=mk({grade:'一上',code:'9-1',unit:'幾點鐘',title:'時間的先後和長短',pal:1,ck:'bear',dt:'先、後',stageTitle:'熊熊的早上',stageSub:'事情有先後順序',
caps:[[0,'起床、刷牙、','穿鞋、出門'],[4,'先起床，','再刷牙！'],[8.5,'先穿鞋子，','再出門。'],[12.5,'先發生的排前面，','後發生的排後面。'],[17,'時間有長有短：','刷牙和睡覺'],[21,'睡覺的時間','比較長！'],[25,'眨眼睛','時間很短！'],[29.5,'換你試試：','哪個先？'],[37,'排一排，','先的在前面！']],
side:[[4.5,'先起床'],[13,'先的排前面',1],[21.5,'睡覺比較久']],
tryQ:'吃早餐和上學，哪個先？',tryA:[[33.5,'先吃早餐',1]],
stage(t){if(t<17){['起床','刷牙','穿鞋','出門'].forEach((s,i)=>{const k=pop(t,.5+i*1.5);if(k<=0)return;X.save();X.translate(300+i*270,860);X.scale(k,k);rr(-110,-90,220,180,36);X.fillStyle=['#f7b6c2','#bfe3f5','#c9e7b5','#fde1c4'][i];X.fill();T(s,0,16,48,INK,{al:'center'});T(String(i+1),0,-110,40,RED,{al:'center'});X.restore();if(i<3&&t>2+i*1.5)arrowA(410+i*270,860,460+i*270,860,RED,5,.2)})}
 else{X.save();rr(300,780,140,60,20);X.fillStyle='#8fb3d9';X.fill();rr(300,920,800,60,20);X.fillStyle='#ded6f5';X.fill();X.restore();T('刷牙',250,825,36,INK,{al:'center'});T('睡覺',250,965,36,INK,{al:'center'});if(t>21)tag(1100,1080,'睡覺比較長',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'9-2':()=>{
V=mk({grade:'一上',code:'9-2',unit:'幾點鐘',title:'認識時鐘',pal:2,ck:'owl',dt:'長針、短針',stageTitle:'貓頭鷹看時鐘',stageSub:'1～12 和兩根針',
caps:[[0,'時鐘上有','1 到 12 的數字。'],[4,'長長的針，','叫長針。'],[8.5,'短短的針，','叫短針。'],[12.5,'長針走得快，','短針走得慢。'],[17,'長針走一圈，','短針才走一格！'],[21,'看時鐘，','知道現在幾點。'],[25,'上學、吃飯、睡覺，','都要看時鐘！'],[29.5,'換你試試：','哪根比較快？'],[37,'長針快、短針慢，','一起告訴我們時間！']],
side:[[4.5,'長針'],[9,'短針'],[13,'長針走得快',1]],
tryQ:'哪一根針走得比較快？',tryA:[[33.5,'長針',1]],
stage(t){const m=t>12.5?((t-12.5)*30)%60:0,h=t>12.5?3+(t-12.5)/2:3;clockf(600,880,240,Math.floor(h),Math.floor(m));if(t>4&&t<12.5)tag(1050,760,'長針',48,{sc:pop(t,4.2),bg:'#bfe3f5'});if(t>8.5&&t<12.5)tag(1050,900,'短針',48,{sc:pop(t,8.7),bg:'#f7b6c2'})}});

},
'9-3':()=>{
V=mk({grade:'一上',code:'9-3',unit:'幾點鐘',title:'幾點鐘',pal:3,ck:'pig',dt:'長針指 12',stageTitle:'小豬撥時鐘',stageSub:'整點怎麼看',
caps:[[0,'長針指著 12，','短針指著 4。'],[4,'就是','4 點鐘！'],[8.5,'長針在 12，','看短針指著幾。'],[12.5,'短針指 7：','7 點鐘'],[17,'畫 9 點鐘：','長針畫到 12'],[21,'短針','畫到 9！'],[25,'整點：','長針一定在 12！'],[29.5,'換你試試：','幾點鐘？'],[37,'長針指 12，','短針指幾就是幾點！']],
side:[[4.5,'4 點鐘'],[9,'長針在 12',1],[13,'7 點鐘'],[21.5,'9 點鐘']],
tryQ:'長針指 12，短針指 2，是幾點鐘？',tryA:[[33.5,'2 點鐘',1]],
stage(t){const h=t<12.5?4:t<17?7:9;clockf(560,880,240,h,0);tag(1050,880,h+' 點鐘',56,{bg:YEL,col:RED})}});

},
'9-4':()=>{
V=mk({grade:'一上',code:'9-4',unit:'幾點鐘',title:'幾點半',pal:0,ck:'cat',dt:'長針指 6',stageTitle:'小貓的午餐時間',stageSub:'長針指 6 是半點',
caps:[[0,'長針指著 6，','短針在 8 和 9 中間。'],[4,'這是','8 點半！'],[8.5,'長針走半圈到 6，','是「半」！'],[12.5,'短針在兩個數字中間，','看前面那個數。'],[17,'短針在 3 和 4 中間：','3 點半'],[21,'畫 12 點半：長針到 6，','短針在 12 和 1 中間。'],[25,'幾點半：','長針一定在 6！'],[29.5,'換你試試：','幾點半？'],[37,'長針指 6，','就是幾點半！']],
side:[[4.5,'8 點半'],[9,'長針在 6：半',1],[13,'看前面的數'],[17.5,'3 點半']],
tryQ:'短針在 5 和 6 中間，長針指 6，是幾點？',tryA:[[33.5,'5 點半',1]],
stage(t){const h=t<17?8:t<21?3:12;clockf(560,880,240,h,30);tag(1050,880,h+' 點半',56,{bg:YEL,col:RED})}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
