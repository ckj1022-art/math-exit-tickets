(window.ANIM_PACK=window.ANIM_PACK||{}).g2b=(()=>{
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
V=mk({grade:'二下',code:'1-1',unit:'1000 以內的數',title:'數到 1000',pal:0,ck:'chick',dt:'1000',stageTitle:'小雞數到一千',stageSub:'一百一百、十個十個、一個一個數',
caps:[[0,'100、200、300…','數到哪裡？'],[4,'一百一百數：','10 個 100 是 1000！'],[9,'1000','讀作「一千」。'],[12.5,'207、208、209，','再加 1 是 210！'],[17,'十個十個數：','每次多 10'],[21.5,'往回數：900、890、','880、870'],[26,'往回數十個十個，','每次少 10。'],[29.5,'換你試試：','接著數'],[37,'先看差多少，','再照著數下去！']],
side:[[5,'10 個 100＝1000',1],[13,'209 再多 1 是 210'],[18,'十個十個數：多 10'],[22,'往回數：少 10']],
tryQ:'650、750、850、（　），接下來是多少？',tryA:[[31.5,'每次多 100'],[33.5,'950',1]],
sfx:[[4.3,'run',10,.4],[17.3,'run',5,.5]],
stage(t){if(t<12.5){const n=t<4?0:Math.min(10,Math.floor((t-4.3)/.4)+1);for(let i=0;i<n;i++)blk('h',180+(i%5)*190,600+Math.floor(i/5)*250,.75,'#8fb3d9');for(let i=0;i<n;i++)T(String((i+1)*100),255+(i%5)*190,600+Math.floor(i/5)*250+205,30,i===9?RED:INK,{al:'center'});if(t>9)tag(700,1170,'1000 一千',52,{sc:pop(t,9.2),bg:YEL,col:RED})}
 else{const a=t<17?[206,207,208,209,210]:t<21.5?[340,350,360,370,380]:[900,890,880,870];const t0=t<17?12.7:t<21.5?17.3:21.7;a.forEach((v,i)=>tag(240+i*220,800,String(v),52,{sc:pop(t,t0+i*.45),bg:(t<17&&i===4)?YEL:'#fff',col:(t<17&&i===4)?RED:INK}));for(let i=0;i<a.length-1;i++)if(t>t0+i*.45+.4)T(t<17?'＋1':t<21.5?'＋10':'－10',350+i*220,920,32,t<21.5?RED:BLU,{al:'center'})}}});

},
'1-2':()=>{
V=mk({grade:'二下',code:'1-2',unit:'1000 以內的數',title:'幾個百幾個十幾個一',pal:1,ck:'bear',dt:'428',stageTitle:'熊熊的定位板',stageSub:'百位、十位、個位',
caps:[[0,'428 裡面，','有幾個百、十、一？'],[4,'4 個百、','2 個十、8 個一。'],[8.5,'記在定位板上：','百位 4、十位 2、個位 8'],[13,'8 個百、5 個十、','15 個一呢？'],[17.5,'15 個一，','換成 1 個十和 5 個一！'],[22,'十位變 6 個，','答案是 865！'],[26,'換好了，','再記到定位板！'],[29.5,'換你試試：','是多少？'],[37,'滿 10 就換位，','再寫到定位板！']],
side:[[5,'428＝4 百 2 十 8 一'],[18,'10 個一換 1 個十',1],[22.5,'8 百 5 十 15 一＝865']],
tryQ:'3 個百、12 個十和 4 個一是多少？',tryA:[[31.5,'12 個十＝1 百 2 十'],[33,'4 百 2 十 4 一'],[34.5,'424',1]],
stage(t){const board=(d,hl)=>[['百位','#f7b6c2'],['十位','#bfe3f5'],['個位','#c9e7b5']].forEach(([n,c],i)=>{X.save();rr(330+i*260,900,220,220,30);X.fillStyle=c;X.fill();X.restore();T(n,440+i*260,950,32,MUT,{al:'center'});if(d[i]!=null)T(String(d[i]),440+i*260,1080,100,hl===i?RED:INK,{al:'center'})});
 if(t<13){for(let i=0;i<4;i++)blk('h',180+i*130,610,.5,'#8fb3d9');for(let i=0;i<2;i++)blk('t',720+i*24,610,.5,'#9ad08a');for(let i=0;i<8;i++)blk('o',800+(i%4)*14,610+Math.floor(i/4)*14,.5);board(t<8.5?[null,null,null]:[4,2,8])}
 else{for(let i=0;i<8;i++)blk('h',150+i*100,610,.4,'#8fb3d9');const p=sm((t-18)/.8);for(let i=0;i<5+(p>=1?1:0);i++)blk('t',980+i*20,610,.4,'#9ad08a');for(let i=0;i<15;i++){if(i<10&&p>=1)continue;blk('o',1120+(i%5)*12+(i<10?p*(-40):0),610+Math.floor(i/5)*12,.4)}board(t<22?[8,5,15]:[8,6,5],t<22?2:1);if(t>17.5&&t<22)tag(700,820,'15 個一＝1 十 5 一',40,{bg:YEL,col:RED})}}});

},
'1-3':()=>{
V=mk({grade:'二下',code:'1-3',unit:'1000 以內的數',title:'認識及使用錢幣',pal:2,ck:'pig',dt:'500 元',stageTitle:'小豬的錢包',stageSub:'先數大的，再數小的',
caps:[[0,'新朋友：','1000 元和 500 元！'],[4,'3 張 100 元：','100、200、300'],[8.5,'2 個 10 元：','310、320'],[12,'4 個 1 元：','321…324 元'],[16,'付錢：幾百用 100 元、','幾十用 10 元。'],[20.5,'10 個 10 元，','換 1 張 100 元！'],[25,'30 個 10 元，','換 3 張 100 元！'],[29.5,'換你試試：','幾元？'],[37,'先數大的，','再數小的！']],
side:[[5,'先數 100 元'],[13,'共 324 元'],[21.5,'10 個 10 元＝100 元',1]],
tryQ:'1 張 500 元、2 張 100 元、3 個 50 元是幾元？',tryA:[[31.5,'500＋200＝700'],[33,'＋150'],[34.5,'850 元',1]],
stage(t){if(t<16){coin(260,700,1000,1.1);coin(420,700,500,1.1);if(t>4){for(let i=0;i<3;i++)coin(260+i*150,840,100,1.1);for(let i=0;i<2;i++)coin(740+i*80,840,10,1.2);for(let i=0;i<4;i++)coin(920+i*65,840,1,1.2)}
  if(t>12)tag(700,1040,'共 324 元',56,{sc:pop(t,13.5),bg:YEL,col:RED})}
 else{for(let i=0;i<10;i++)coin(240+(i%5)*80,760+Math.floor(i/5)*80,10,1.2);if(t>20.5){T('＝',720,820,80,INK,{al:'center'});coin(900,800,100,1.6)}if(t>25)tag(700,1100,'30 個 10 元＝3 張 100 元',44,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'1-4':()=>{
V=mk({grade:'二下',code:'1-4',unit:'1000 以內的數',title:'比大小',pal:3,ck:'cat',dt:'＞＜',stageTitle:'小貓排數字卡',stageSub:'先比百位',
caps:[[0,'495 和 603，','誰比較大？'],[4,'先比百位：','6＞4'],[8,'所以','603＞495'],[12,'百位一樣，','再比十位、個位！'],[16.5,'用 4、2、5 排','最大的三位數？'],[20.5,'大的放百位：','542'],[24.5,'最小的呢？','245！'],[29.5,'換你試試：','排排看'],[37,'最大：大的放前面，','0 不能放百位！']],
side:[[5,'先比百位'],[9,'603＞495'],[21,'最大：542'],[25,'最小：245',1]],
tryQ:'用 0、7、3 排出最大和最小的三位數。',tryA:[[31.5,'最大 730'],[33.5,'最小 307（0 不能放百位）',1]],
stage(t){const card=(x,y,s,hl)=>{X.save();rr(x,y,330,170,30);X.fillStyle='#fff';X.fill();X.restore();if(hl>=0){X.save();rr(x+18+hl*100,y+18,96,134,20);X.fillStyle=YEL;X.fill();X.restore()}s.split('').forEach((c,i)=>T(c,x+66+i*100,y+122,100,INK,{al:'center'}))};
 if(t<16.5){card(260,650,'495',t>4?0:-1);card(800,650,'603',t>4?0:-1);if(t>8)T('＜',690,770,110,RED,{al:'center'});if(t>12)tag(700,1000,'百位一樣 → 比十位',40,{sc:pop(t,12.2)})}
 else{const D=t<20.5?['4','2','5']:t<24.5?['5','4','2']:['2','4','5'];D.forEach((d,i)=>{sticker(()=>rr(360+i*220,680,170,220,26),'#f7b6c2',{border:14,lw:5});T(d,445+i*220,840,130,INK,{al:'center'})});if(t>20.5)tag(700,1040,t<24.5?'最大 542':'最小 245',56,{sc:pop(t,t<24.5?20.7:24.7),bg:YEL,col:RED})}}});

},
'10-1':()=>{
V=mk({grade:'二下',code:'10-1',unit:'分數',title:'平分',pal:1,ck:'cat',dt:'一樣大',stageTitle:'小貓切蛋糕',stageSub:'每一份都一樣大',
caps:[[0,'蛋糕切成 3 塊，','是平分嗎？'],[4,'大小不一樣，','不是平分！'],[8.5,'每一份一樣大，','才是平分。'],[13,'平分給 4 個人，','就要分成 4 份。'],[17.5,'一張紙對摺，','分成 2 份。'],[21.5,'再對摺一次，','變成 4 份！'],[25.5,'對摺 2 次，','平分成 4 份。'],[29.5,'換你試試：','幾份？'],[37,'每一份一樣大，','才是平分！']],
side:[[5,'大小不一樣 ✗'],[9,'一樣大才是平分',1],[14,'分給幾人就分幾份'],[26,'對摺 2 次＝4 份']],
tryQ:'一條繩子對摺 3 次，會平分成幾段？',tryA:[[31.5,'2 → 4 → 8'],[33.5,'8 段',1]],
sfx:[[17.8,'whoosh'],[21.8,'whoosh']],
stage(t){if(t<17.5){const eqd=t>8.5;X.save();X.translate(450,880);sticker(()=>{X.beginPath();X.arc(0,0,200,0,7)},'#f6d58a',{border:14,lw:6});const cuts=eqd?(t>13?[0,.5,1,1.5]:[0,2/3,4/3]):[0,.5,1.4];X.strokeStyle=INK;X.lineWidth=6;cuts.forEach(a=>{X.beginPath();X.moveTo(0,0);X.lineTo(Math.cos(a*Math.PI-Math.PI/2)*200,Math.sin(a*Math.PI-Math.PI/2)*200);X.stroke()});X.restore();
  tag(1050,880,!eqd?'不是平分 ✗':t>13?'平分成 4 份':'平分 ✓',48,{bg:eqd?YEL:'#fff',col:RED})}
 else{const f=t<21.5?sm((t-17.8)/.8):1,f2=t<21.5?0:sm((t-21.8)/.8);const w=600*(1-.5*f),h=400*(1-.5*f2);if(t<=25.5)sticker(()=>rr(700-w/2,880-h/2,w,h,10),'#bfe3f5',{border:12,lw:5});
  if(t>25.5){X.save();rr(200,700,500,340,10);X.fillStyle='#bfe3f5';X.fill();X.strokeStyle=INK;X.lineWidth=5;X.stroke();X.setLineDash([10,10]);X.beginPath();X.moveTo(450,700);X.lineTo(450,1040);X.moveTo(200,870);X.lineTo(700,870);X.stroke();X.restore();tag(1050,880,'4 份',52,{bg:YEL,col:RED})}}}});

},
'10-2':()=>{
V=mk({grade:'二下',code:'10-2',unit:'分數',title:'幾分之一',pal:2,ck:'bunny',dt:'1/4',stageTitle:'兔兔的披薩',stageSub:'平分成幾份中的 1 份',
caps:[[0,'平分成 4 份，','其中 1 份叫什麼？'],[4,'4 份中的 1 份，','是四分之一。'],[8.5,'寫成','1/4'],[12.5,'平分成 3 份，','1 份是 1/3。'],[16.5,'繩子也可以平分：','1 公尺分 6 段。'],[21,'每段是','1/6 公尺！'],[25,'平分成幾份，','就是幾分之一。'],[29.5,'換你試試：','是多少？'],[37,'平分成幾份的 1 份，','就是幾分之一！']],
side:[[5,'4 份中的 1 份＝1/4'],[13,'3 份中的 1 份＝1/3'],[21.5,'1 公尺分 6 段：1/6 公尺',1]],
tryQ:'一條蛋糕平分成 5 塊，1 塊是幾分之幾條？',tryA:[[31.5,'5 份中的 1 份'],[33.5,'1/5 條',1]],
stage(t){if(t<16.5){const n=t<12.5?4:3;pie(450,880,220,n,1,'#f6c66b',{crust:'#fde1c4'});if(t>8.5){X.save();X.translate(1050,880);frac(0,0,1,n,120,RED);X.restore()}else if(t>4)T('四分之一',1050,900,60,INK,{al:'center'})}
 else{fbar(220,780,960,90,6,t>21?1:0,'#f27a8a');T('1 公尺',700,740,36,MUT,{al:'center'});for(let i=0;i<6;i++)if(t>17+i*.3){X.save();X.translate(300+i*160,960);frac(0,0,1,6,40);X.restore()}if(t>21)tag(700,1120,'每段 1/6 公尺',48,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'10-3':()=>{
V=mk({grade:'二下',code:'10-3',unit:'分數',title:'分數比大小',pal:3,ck:'pig',dt:'1/2＞1/4',stageTitle:'小豬分蛋糕',stageSub:'分的份數越多，每份越小',
caps:[[0,'1/2、1/4、1/8，','哪個最大？'],[4,'一樣大的蛋糕：','分 2 份、4 份、8 份。'],[9,'份數越多，','每一份越小！'],[13.5,'1/2＞1/4＞1/8','記起來！'],[17.5,'1 條蛋糕平分給 3 人，','每人 1/3 條。'],[22,'平分給 5 人，','每人 1/5 條。'],[25.5,'分的人越少，','每人分到越多！'],[29.5,'換你試試：','哪個大？'],[37,'分母越大，','每份越小！']],
side:[[9.5,'份數越多 → 每份越小'],[14,'1/2＞1/4＞1/8',1],[26,'1/3＞1/5']],
tryQ:'1/3 和 1/6 哪一個比較大？',tryA:[[31.5,'分 3 份比分 6 份大塊'],[33.5,'1/3 比較大',1]],
stage(t){if(t<17.5){[2,4,8].forEach((n,i)=>{const s=pop(t,4.2+i*.5);if(s<=0)return;X.save();X.translate(300+i*400,820);X.scale(s,s);pie(0,0,150,n,1,['#f27a8a','#ffd84d','#8fb3d9'][i],{crust:'#fde1c4'});X.restore();X.save();X.translate(300+i*400,1060);frac(0,0,1,n,60);X.restore()});if(t>13.5){T('＞',500,1080,70,RED,{al:'center'});T('＞',900,1080,70,RED,{al:'center'})}}
 else{fbar(260,700,880,100,3,1,'#f6c66b');fbar(260,880,880,100,5,t>22?1:0,'#9ad08a');T('3 人',200,770,36,INK,{al:'right'});T('5 人',200,950,36,INK,{al:'right'});X.save();X.translate(1220,750);frac(0,0,1,3,50,RED);X.restore();if(t>22){X.save();X.translate(1220,930);frac(0,0,1,5,50);X.restore()}if(t>25.5)tag(700,1120,'1/3＞1/5',52,{sc:pop(t,25.7),bg:YEL,col:RED})}}});

},
'2-1':()=>{
V=mk({grade:'二下',code:'2-1',unit:'三位數的加減',title:'三位數的加法',pal:0,ck:'frog',dt:'＋',stageTitle:'青蛙的直式',stageSub:'位數對齊，從個位加起',
caps:[[0,'397＋8，','用直式算！'],[4,'個位對個位：','7＋8＝15'],[8.5,'寫 5 進 1，','十位 9＋1＝10'],[12.5,'再進 1，','百位 3＋1＝4'],[16.5,'答案','405！'],[20.5,'汽車 692 元，','機器人比它貴 238 元。'],[25,'比……多用加法：','692＋238＝930 元'],[29.5,'換你試試：','586＋247＝？'],[37,'滿 10 進 1，','一位一位加！']],
side:[[5,'位數對齊'],[9,'滿 10 進 1',1],[17,'397＋8＝405'],[26,'692＋238＝930']],
tryQ:'586＋247＝？用直式算算看。',tryA:[[31.5,'個位 13 進 1'],[33,'十位 13 進 1'],[34.5,'833',1]],
stage(t){if(t<20.5)vcalc(500,720,397,8,'＋',t,5,4.2);else{vcalc(420,720,692,238,'＋',t,22,1.6);if(t>25)tag(1050,900,'機器人 930 元',44,{sc:pop(t,26.5),bg:YEL,col:RED})}}});

},
'2-2':()=>{
V=mk({grade:'二下',code:'2-2',unit:'三位數的加減',title:'三位數的減法',pal:1,ck:'fox',dt:'－',stageTitle:'狐狸的直式',stageSub:'不夠減，向前一位借 1',
caps:[[0,'212－8，','用直式算！'],[4,'個位 2 不夠減 8，','向十位借 1！'],[8.5,'12－8＝4，','十位 1 變 0。'],[12.5,'十位 0，','百位 2。'],[16.5,'答案','204！'],[20.5,'672－348：','個位不夠減，借 1'],[25,'12－8＝4、6－4＝2、','6－3＝3：324'],[29.5,'換你試試：','503－276＝？'],[37,'借了以後，','前一位要少 1！']],
side:[[5,'不夠減 → 借 1 當 10',1],[17,'212－8＝204'],[26,'672－348＝324']],
tryQ:'503－276＝？用直式算算看。',tryA:[[31.5,'十位 0 也要借'],[33,'13－6＝7'],[34.5,'227',1]],
stage(t){if(t<20.5)vcalc(500,720,212,8,'－',t,8.5,4);else vcalc(420,720,672,348,'－',t,22,1.8)}});

},
'2-3':()=>{
V=mk({grade:'二下',code:'2-3',unit:'三位數的加減',title:'加減應用問題',pal:2,ck:'bunny',dt:'加或減',stageTitle:'兔兔的存錢筒',stageSub:'先想：合起來還是拿走？',
caps:[[0,'加還是減？','先畫圖！'],[4,'媽媽再給 35 元後，','有 80 元。'],[8.5,'原來＋35＝80，','原來＝80－35'],[13,'80－35＝45，','原來有 45 元！'],[17,'字典 583 元，','故事書便宜 345 元。'],[21.5,'便宜就是比較少：','583－345'],[25.5,'＝238，','故事書 238 元！'],[29.5,'換你試試：','加還是減？'],[37,'合起來用加，','拿走、比較用減！']],
side:[[9,'原來＝現在－給的'],[22,'便宜 → 減法',1],[26,'583－345＝238']],
tryQ:'哥哥有 256 張卡，比弟弟多 128 張，弟弟有幾張？',tryA:[[31.5,'弟弟比較少'],[33,'256－128'],[34.5,'128 張',1]],
stage(t){if(t<17){pwBar(240,760,1000,[{v:45,c:'#f7b6c2',l:t>13?'原來 45':'原來？'},{v:35,c:'#ffd84d',l:'給 35'}],'現在 80 元');eq(740,1020,['80','－','35','＝','45'],64,13.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else{pwBar(240,700,1000,[{v:583,c:'#bfe3f5',l:'字典 583'}]);pwBar(240,830,1000,[{v:238,c:'#f7b6c2',l:t>25.5?'238':'故事書？'},{v:345,c:'#ddd',l:'便宜 345'}]);eq(740,1060,['583','－','345','＝','238'],60,21.7,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'2-4':()=>{
V=mk({grade:'二下',code:'2-4',unit:'三位數的加減',title:'加減估算',pal:3,ck:'mouse',dt:'大約',stageTitle:'小鼠去購物',stageSub:'看成整十、整百',
caps:[[0,'不用算得剛好，','大約是多少？'],[4,'38 最接近 40，','51 最接近 50。'],[8.5,'40＋50＝90，','大約 90！'],[13,'在數線上看，','哪個比較近？'],[17,'帽子 103 元，','毛巾 198 元。'],[21.5,'看成 100＋200，','大約 300 元！'],[25.5,'帶 300 元，','大概夠！'],[29.5,'換你試試：','大約多少？'],[37,'估算，','很快知道大約多少！']],
side:[[5,'看成最接近的整十'],[9,'38＋51 約 90'],[22,'103＋198 約 300',1]],
tryQ:'296 元的球和 405 元的球拍，大約要幾百元？',tryA:[[31.5,'約 300＋400'],[33.5,'大約 700 元',1]],
stage(t){if(t<17){numline(200,900,1000,30,60,1,{fs:32,big:(v,i)=>i%10===0});[[38,'#f7b6c2'],[51,'#bfe3f5']].forEach(([v,c],i)=>{const x=200+(v-30)/30*1000;tag(x,800,String(v),40,{sc:pop(t,4.2+i*.5),bg:c});if(t>5+i*.5)arrowA(x,840,200+(Math.round(v/10)*10-30)/30*1000,870,RED,4,.3)});if(t>8.5)tag(700,1120,'40＋50＝90',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{[['帽子','103 元','100',380],['毛巾','198 元','200',820]].forEach(([n,p,a,x],i)=>{sticker(()=>rr(x-150,640,300,220,30),i?'#bfe3f5':'#f7b6c2',{border:12,lw:5});T(n,x,730,48,INK,{al:'center'});T(p,x,810,40,MUT,{al:'center'});if(t>21.5)tag(x,920,'約 '+a,40,{sc:pop(t,21.7+i*.3)})});if(t>22.5)tag(600,1080,'大約 300 元',56,{sc:pop(t,22.7),bg:YEL,col:RED})}}});

},
'3-1':()=>{
V=mk({grade:'二下',code:'3-1',unit:'平面圖形',title:'邊、角和頂點',pal:1,ck:'owl',dt:'邊角',stageTitle:'貓頭鷹找邊角',stageSub:'直直的線是邊',
caps:[[0,'圖形上','有哪些部分？'],[4,'直直的線，','叫做邊。'],[8,'兩條邊相交的點，','叫做頂點。'],[12,'兩條邊夾住的地方，','叫做角。'],[16,'四邊形：','4 條邊、4 個角。'],[20.5,'三角形：','3 條邊、3 個角。'],[24.5,'圓形是曲線圍成的，','沒有邊和角！'],[29.5,'換你試試：','數一數'],[37,'直線圍成的圖形，','才有邊和角！']],
side:[[5,'邊：直直的線'],[9,'頂點：邊相交的點'],[13,'角：兩邊夾住的地方'],[25,'圓形沒有邊和角',1]],
tryQ:'五邊形有幾條邊、幾個頂點、幾個角？',tryA:[[31.5,'5 條邊'],[33,'5 個頂點'],[34.5,'5 個角',1]],
sfx:[[4.3,'run',4,.3],[8.3,'run',4,.3],[12.3,'run',4,.3]],
stage(t){const P=t<20.5?[[300,620],[760,640],[820,1060],[260,1000]]:[[540,620],[880,1060],[220,1060]];const n=P.length;
 if(t<24.5){sticker(()=>{X.beginPath();P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath()},'#fde1c4',{border:14,lw:6});
  if(t>4&&t<8)for(let i=0;i<n;i++){if(t<4.3+i*.3)continue;const a=P[i],b=P[(i+1)%n];X.strokeStyle=BLU;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()}
  if(t>8&&t<12)P.forEach((p,i)=>{if(t>8.3+i*.3){X.fillStyle=RED;X.beginPath();X.arc(p[0],p[1],16,0,7);X.fill()}});
  if(t>12)P.forEach((p,i)=>{if(t<12.3+i*.3)return;const a=P[(i+n-1)%n],b=P[(i+1)%n];const a1=Math.atan2(a[1]-p[1],a[0]-p[0]),a2=Math.atan2(b[1]-p[1],b[0]-p[0]);X.fillStyle='rgba(224,72,108,.35)';X.beginPath();X.moveTo(p[0],p[1]);X.arc(p[0],p[1],60,Math.min(a1,a2),Math.max(a1,a2),Math.abs(a1-a2)>Math.PI);X.closePath();X.fill()});
  if(t>16)tag(1150,820,t<20.5?'4 邊 4 角':'3 邊 3 角',44,{sc:pop(t,t<20.5?16.2:20.7),bg:YEL,col:RED})}
 else{sticker(()=>{X.beginPath();X.arc(540,860,220,0,7)},'#bfe3f5',{border:14,lw:6});tag(1100,860,'沒有邊、沒有角',44,{sc:pop(t,24.7),col:RED})}}});

},
'3-2':()=>{
V=mk({grade:'二下',code:'3-2',unit:'平面圖形',title:'正三角形和正方形',pal:2,ck:'cat',dt:'正方形',stageTitle:'小貓量邊長',stageSub:'邊一樣長的圖形',
caps:[[0,'這三個圖形，','邊有什麼祕密？'],[4,'3 條邊一樣長，','叫做正三角形。'],[9,'4 條邊一樣長，','是正方形。'],[14,'長方形：上下一樣長、','左右一樣長。'],[19,'正方形和長方形，','都有 4 個直角！'],[23.5,'長方形上邊 8 公分，','下邊也是 8 公分！'],[29.5,'換你試試：','是什麼圖形？'],[37,'量邊長，','就知道是哪一種！']],
side:[[5,'正三角形：3 邊一樣長'],[10,'正方形：4 邊一樣長'],[15,'長方形：對邊一樣長'],[20,'都有 4 個直角',1]],
tryQ:'三條邊都是 6 公分的三角形，叫做什麼三角形？',tryA:[[31.5,'三邊一樣長'],[33.5,'正三角形',1]],
stage(t){const lab=(x,y,s,c=RED)=>T(s,x,y,32,c,{al:'center'});
 const s1=pop(t,4),s2=pop(t,9),s3=pop(t,14);
 if(s1>0){X.save();X.translate(300,900);X.scale(s1,s1);sticker(()=>{X.beginPath();X.moveTo(0,-170);X.lineTo(150,90);X.lineTo(-150,90);X.closePath()},'#ffd84d',{border:12,lw:5});X.restore();lab(200,860,'5');lab(400,860,'5');lab(300,1030,'5')}
 if(s2>0){X.save();X.translate(680,880);X.scale(s2,s2);sticker(()=>rr(-130,-130,260,260,6),'#9ad08a',{border:12,lw:5});X.restore();lab(680,730,'4');lab(830,890,'4');lab(680,1050,'4');lab(530,890,'4')}
 if(s3>0){X.save();X.translate(1120,880);X.scale(s3,s3);sticker(()=>rr(-180,-110,360,220,6),'#8fb3d9',{border:12,lw:5});X.restore();lab(1120,750,t>23.5?'8 公分':'8');lab(1120,1030,t>23.5?'8 公分':'?',t>23.5?RED:INK);lab(1320,890,'5');lab(920,890,'5')}
 if(t>19){[[550,750],[810,750],[940,770],[1300,770]].forEach(([x,y])=>{X.strokeStyle=RED;X.lineWidth=4;X.strokeRect(x,y,26,26)})}}});

},
'3-3':()=>{
V=mk({grade:'二下',code:'3-3',unit:'平面圖形',title:'認識周界',pal:3,ck:'frog',dt:'周界',stageTitle:'青蛙的圍籬',stageSub:'沿著四周描一圈',
caps:[[0,'圖形四周的那一圈，','叫什麼？'],[4,'沿著圖形描一圈，','就是周界。'],[8.5,'沒有接起來，','就沒有周界！'],[13,'有周界的圖形，','分成三個部分。'],[17,'周界上、','內部、外部。'],[21.5,'沙包壓在線上，','是在周界上！'],[25.5,'在圈圈裡面，','是內部。'],[29.5,'換你試試：','在哪裡？'],[37,'要完全圍起來，','才有周界！']],
side:[[5,'描一圈的線＝周界'],[9.5,'沒圍起來沒有周界',1],[18,'周界上、內部、外部']],
tryQ:'小青蛙跳到圈圈外面，是在周界上、內部，還是外部？',tryA:[[31.5,'在圈圈外面'],[33.5,'外部',1]],
stage(t){if(t<13){const p=t<4?0:sm((t-4.3)/2.5);X.save();X.beginPath();X.ellipse(450,880,230,180,0,0,7);X.fillStyle='#fde1c4';X.fill();X.restore();X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';X.beginPath();X.ellipse(450,880,230,180,0,-Math.PI/2,-Math.PI/2+p*2*Math.PI);X.stroke();
  if(t>8.5){X.strokeStyle=INK;X.lineWidth=8;X.beginPath();X.ellipse(1050,880,200,170,0,0,Math.PI*1.7);X.stroke();tag(1050,1120,'沒接起來 → 沒有周界',36,{sc:pop(t,8.7),col:RED})}}
 else{X.save();X.beginPath();X.ellipse(640,880,300,220,0,0,7);X.fillStyle='#c9e7b5';X.fill();X.lineWidth=10;X.strokeStyle=RED;X.stroke();X.restore();
  if(t>17){tag(640,880,'內部',40);tag(1100,700,'外部',40);tag(640,640,'周界上',36,{col:RED})}
  if(t>21.5)sticker(()=>rr(910,850,50,40,10),'#f6c66b',{border:8,lw:4});if(t>25.5)sticker(()=>rr(500,960,50,40,10),'#8fb3d9',{border:8,lw:4})}}});

},
'3-4':()=>{
V=mk({grade:'二下',code:'3-4',unit:'平面圖形',title:'周長的實測與計算',pal:0,ck:'mouse',dt:'周長',stageTitle:'小鼠繞一圈',stageSub:'周界的長度叫周長',
caps:[[0,'繞圖形走一圈，','走了多長？'],[4,'周界的長度，','叫做周長。'],[8,'三角形三邊 5、6、7：','5＋6＋7＝18 公分'],[13,'把每條邊加起來，','就是周長！'],[17,'正方形 4 邊一樣長：','5＋5＋5＋5'],[21.5,'周長 20 公分，','邊長是幾公分？'],[25.5,'4 個幾是 20？','邊長 5 公分！'],[29.5,'換你試試：','周長多少？'],[37,'周長＝','每條邊加起來！']],
side:[[5,'周界的長度＝周長'],[9,'5＋6＋7＝18'],[18,'正方形：4 邊一樣長'],[26,'周長 20 → 邊長 5',1]],
tryQ:'正三角形一邊 6 公分，周長是幾公分？',tryA:[[31.5,'3 邊一樣長'],[33,'6＋6＋6'],[34.5,'18 公分',1]],
sfx:[[4.3,'whoosh']],
stage(t){if(t<17){const P=[[300,1050],[620,620],[900,1050]];sticker(()=>{X.beginPath();P.forEach((p,i)=>i?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]));X.closePath()},'#fde1c4',{border:14,lw:6});
  const p=t<4?0:sm((t-4.3)/2.5);const L=[[P[0],P[1]],[P[1],P[2]],[P[2],P[0]]];X.strokeStyle=RED;X.lineWidth=10;X.lineCap='round';let left=p*3;L.forEach(([a,b])=>{const k=Math.min(1,Math.max(0,left));left-=1;if(k>0){X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(lerp(a[0],b[0],k),lerp(a[1],b[1],k));X.stroke()}});
  T('5',420,820,40,INK,{al:'center'});T('6',800,820,40,INK,{al:'center'});T('7',600,1110,40,INK,{al:'center'});eq(1130,800,['5','＋','6','＋','7'],48,8.2,t,.25,{al:'center'});eq(1130,900,['＝','18 公分'],52,10,t,.3,{al:'center',col:i=>RED})}
 else{sticker(()=>rr(320,660,360,360,6),'#9ad08a',{border:14,lw:6});['?','?','?','?'].forEach((s,i)=>T(t>25.5?'5':s,[500,700,500,290][i],[640,850,1070,850][i],44,t>25.5?RED:INK,{al:'center'}));
  if(t<21.5)eq(1080,840,['5','＋','5','＋','5','＋','5','＝','20'],44,17.3,t,.2,{al:'center'});else tag(1080,840,'周長 20 公分',44);if(t>25.5)tag(1080,980,'4 個 5 是 20',44,{sc:pop(t,25.7),bg:YEL,col:RED})}}});

},
'4-1':()=>{
V=mk({grade:'二下',code:'4-1',unit:'年、月、日',title:'認識年月日',pal:1,ck:'bunny',dt:'12 個月',stageTitle:'兔兔的月曆',stageSub:'一年有 12 個月',
caps:[[0,'一年有幾個月？','每個月幾天？'],[4,'一年有','12 個月。'],[8,'31 天的月份，','叫大月。'],[12.5,'1、3、5、7、','8、10、12 月！'],[17,'30 天的叫小月：','4、6、9、11 月'],[21.5,'2 月最特別：','28 天或 29 天。'],[25.5,'28 天是平年，','29 天是閏年！'],[29.5,'換你試試：','幾天？'],[37,'拳頭數一數，','大月小月就記住！']],
side:[[5,'1 年＝12 個月'],[9,'大月 31 天'],[17.5,'小月 30 天'],[26,'2 月：平年 28、閏年 29',1]],
tryQ:'9 月有幾天？12 月有幾天？',tryA:[[31.5,'9 月是小月：30 天'],[33.5,'12 月是大月：31 天',1]],
sfx:[[4.3,'run',12,.12]],
stage(t){const big=[1,3,5,7,8,10,12],small=[4,6,9,11];for(let m=1;m<=12;m++){const x=230+((m-1)%6)*190,y=660+Math.floor((m-1)/6)*230;const s=pop(t,4.2+m*.1);if(s<=0)continue;let c='#fff';if(t>8&&big.includes(m))c='#f7b6c2';if(t>17&&small.includes(m))c='#bfe3f5';if(t>21.5&&m===2)c=YEL;
 X.save();X.translate(x,y);X.scale(s,s);sticker(()=>rr(-75,-80,150,170,24),c,{border:10,lw:4});T(m+' 月',0,-20,40,INK,{al:'center'});const d=big.includes(m)?'31':small.includes(m)?'30':'28/29';if(t>(big.includes(m)?8:small.includes(m)?17:21.5))T(d,0,50,d.length>2?34:44,RED,{al:'center'});X.restore()}}});

},
'4-2':()=>{
V=mk({grade:'二下',code:'4-2',unit:'年、月、日',title:'年和月的換算',pal:2,ck:'pig',dt:'1 年＝12 月',stageTitle:'小豬的成長紀錄',stageSub:'1 年＝12 個月',
caps:[[0,'年和月，','怎麼換算？'],[4,'1 年','＝12 個月'],[8,'2 年是','12＋12＝24 個月'],[12.5,'3 年是','36 個月！'],[16.5,'15 個月是幾年？','先湊 12 個月。'],[21,'12 個月是 1 年，','還剩 3 個月。'],[25,'15 個月＝','1 年又 3 個月！'],[29.5,'換你試試：','怎麼換？'],[37,'每 12 個月，','湊成 1 年！']],
side:[[5,'1 年＝12 個月'],[9,'2 年＝24 個月'],[25.5,'15 個月＝1 年 3 個月',1]],
tryQ:'2 年又 5 個月是幾個月？',tryA:[[31.5,'24＋5'],[33.5,'29 個月',1]],
sfx:[[4.3,'run',12,.12],[8.5,'run',12,.08]],
stage(t){const dot=(i,c)=>{const r=Math.floor(i/12),k=i%12;X.save();rr(200+k*90,640+r*120,76,90,16);X.fillStyle=c;X.fill();X.restore();T(String(k+1),238+k*90,700+r*120,30,INK,{al:'center'})};
 if(t<16.5){const n=t<4?0:t<8?Math.min(12,Math.floor((t-4.3)/.12)+1):t<12.5?12+Math.min(12,Math.floor((t-8.5)/.08)+1):36;for(let i=0;i<n;i++)dot(i,['#f7b6c2','#bfe3f5','#c9e7b5'][Math.floor(i/12)]);for(let r=0;r<Math.ceil(n/12);r++)T((r+1)+' 年',1310,710+r*120,36,RED);if(t>12.5)tag(700,1100,'3 年＝36 個月',48,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{for(let i=0;i<15;i++)dot(i,i<12?'#f7b6c2':'#ffd84d');if(t>21){X.save();X.strokeStyle=RED;X.lineWidth=6;rr(192,632,12*90-6,106,20);X.stroke();X.restore();T('1 年',1310,710,36,RED);T('3 個月',500,880,36,INK,{al:'center'})}if(t>25)tag(700,1060,'1 年又 3 個月',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'4-3':()=>{
V=mk({grade:'二下',code:'4-3',unit:'年、月、日',title:'共有多少天',pal:3,ck:'chick',dt:'頭尾都算',stageTitle:'小雞的旅行',stageSub:'頭尾兩天都要算',
caps:[[0,'5 月 11 日到 16 日，','共幾天？'],[4,'一天一天數：','11、12、13…16'],[8.5,'數到 6 天！','頭和尾都要算。'],[12.5,'公式：','16－11＋1＝6'],[16.5,'4 月 27 日到 5 月 3 日？','跨兩個月！'],[21,'4 月：27～30 日，','共 4 天。'],[25,'5 月：1～3 日 3 天，','4＋3＝7 天！'],[29.5,'換你試試：','共幾天？'],[37,'頭尾都算，','記得＋1！']],
side:[[9,'頭尾兩天都要算'],[13,'後－前＋1',1],[25.5,'跨月：分兩段加起來']],
tryQ:'7 月 8 日到 7 月 20 日，共有幾天？',tryA:[[31.5,'20－8＋1'],[33.5,'13 天',1]],
sfx:[[4.3,'run',6,.6],[21.2,'run',4,.3],[25.2,'run',3,.3]],
stage(t){const cell=(x,y,d,on,c)=>{X.save();rr(x,y,120,110,20);X.fillStyle=on?c:'#fff';X.fill();X.restore();T(String(d),x+60,y+72,48,INK,{al:'center'})};
 if(t<16.5){for(let i=0;i<8;i++){const d=10+i;const on=d>=11&&d<=16&&t>4.3+(d-11)*.6;cell(220+i*130,720,d,on,'#ffd84d');if(on)T(String(d-10),280+i*130,880,32,RED,{al:'center'})}if(t>12.5)eq(700,1080,['16','－','11','＋','1','＝','6'],60,12.7,t,.25,{al:'center',col:i=>i===6?RED:INK})}
 else{T('4 月',200,700,40,MUT);T('5 月',760,700,40,MUT);[27,28,29,30].forEach((d,i)=>cell(200+i*130,730,d,t>21.2+i*.3,'#f7b6c2'));[1,2,3].forEach((d,i)=>cell(760+i*130,730,d,t>25.2+i*.3,'#bfe3f5'));if(t>22.5)tag(395,940,'4 天',40);if(t>26)tag(890,940,'3 天',40);if(t>26.5)tag(640,1100,'4＋3＝7 天',52,{sc:pop(t,26.7),bg:YEL,col:RED})}}});

},
'4-4':()=>{
V=mk({grade:'二下',code:'4-4',unit:'年、月、日',title:'是幾月幾日',pal:0,ck:'owl',dt:'第 1 天',stageTitle:'貓頭鷹的牛奶',stageSub:'開始那天算第 1 天',
caps:[[0,'10 月 6 日製造，','可以保存 5 天。'],[4,'6 日是第 1 天，','一天一天往後數。'],[8.5,'第 5 天是','10 月 10 日！'],[13,'開始那天，','要算第 1 天。'],[17,'6 月 28 日起，','連續 5 天。'],[21,'28、29、30，','6 月 30 日是月底。'],[25,'下一天是 7 月 1 日、2 日：','到 7 月 2 日！'],[29.5,'換你試試：','最後一天？'],[37,'到月底，','下一天是下個月 1 日！']],
side:[[5,'開始那天算第 1 天',1],[9,'10/6 起 5 天 → 10/10'],[25.5,'月底後是下月 1 日']],
tryQ:'11 月 29 日起連續 4 天，最後一天是幾月幾日？（11 月有 30 天）',tryA:[[31.5,'29、30'],[33,'12/1、12/2'],[34.5,'12 月 2 日',1]],
sfx:[[4.3,'run',5,.7],[21.2,'run',3,.5],[25.2,'run',2,.5]],
stage(t){const cell=(x,y,lab,on,c,n)=>{X.save();rr(x,y,150,130,20);X.fillStyle=on?c:'#fff';X.fill();X.restore();T(lab,x+75,y+80,38,INK,{al:'center'});if(on&&n)T('第 '+n+' 天',x+75,y+175,28,RED,{al:'center'})};
 if(t<17){[6,7,8,9,10,11].forEach((d,i)=>cell(200+i*170,720,'10/'+d,d<=10&&t>4.3+i*.7,'#ffd84d',d<=10?i+1:0));if(t>8.5)tag(830,1080,'10 月 10 日',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{['6/28','6/29','6/30','7/1','7/2'].forEach((d,i)=>cell(200+i*190,720,d,t>(i<3?21.2+i*.5:25.2+(i-3)*.5),i<3?'#f7b6c2':'#bfe3f5',i+1));if(t>27)tag(780,1080,'7 月 2 日',52,{sc:pop(t,27),bg:YEL,col:RED})}}});

},
'4-5':()=>{
V=mk({grade:'二下',code:'4-5',unit:'年、月、日',title:'認識 1 星期',pal:1,ck:'panda',dt:'7 天',stageTitle:'熊貓的一週',stageSub:'連續 7 天是 1 星期',
caps:[[0,'一星期','有幾天？'],[4,'星期日到星期六，','連續 7 天。'],[8.5,'今天星期三，','7 天後是星期幾？'],[13,'繞一圈回來，','還是星期三！'],[17,'10 天是','幾星期又幾天？'],[21,'先湊 7 天：','1 星期'],[25,'還剩 3 天：','1 星期又 3 天！'],[29.5,'換你試試：','幾星期幾天？'],[37,'先湊 7 天，','剩下的是幾天！']],
side:[[5,'1 星期＝7 天'],[13.5,'7 天後是同一天'],[25.5,'10 天＝1 星期 3 天',1]],
tryQ:'17 天是幾星期又幾天？',tryA:[[31.5,'7＋7＝14'],[33,'還剩 3 天'],[34.5,'2 星期又 3 天',1]],
sfx:[[4.3,'run',7,.3],[9,'run',7,.4]],
stage(t){const W=['日','一','二','三','四','五','六'];
 if(t<17){W.forEach((w,i)=>{const s=pop(t,4.2+i*.3);if(s<=0)return;const hot=t>8.5&&i===3;X.save();X.translate(260+i*150,780);X.scale(s,s);sticker(()=>{X.beginPath();X.arc(0,0,60,0,7)},hot?YEL:'#fff',{border:10,lw:4});T(w,0,18,52,hot?RED:INK,{al:'center'});X.restore()});
  if(t>9){const k=Math.min(7,Math.floor((t-9)/.4));for(let j=1;j<=k;j++){const i=(3+j)%7;T(String(j),260+i*150,900,34,RED,{al:'center'})}}if(t>13)tag(710,1060,'7 天後還是星期三',44,{sc:pop(t,13.2),bg:YEL,col:RED})}
 else{for(let i=0;i<10;i++){X.save();rr(200+i*105,740,90,90,18);X.fillStyle=i<7?(t>21?'#c9e7b5':'#fff'):(t>25?'#ffd84d':'#fff');X.fill();X.restore();T(String(i+1),245+i*105,800,36,INK,{al:'center'})}if(t>21)tag(560,900,'1 星期',40);if(t>25)tag(1040,900,'3 天',40);if(t>25.5)tag(700,1080,'1 星期又 3 天',52,{sc:pop(t,25.7),bg:YEL,col:RED})}}});

},
'5-1':()=>{
V=mk({grade:'二下',code:'5-1',unit:'乘法',title:'10 的乘法',pal:2,ck:'pig',dt:'10×',stageTitle:'小豬存十元',stageSub:'幾個 10 就是 10×幾',
caps:[[0,'一個 10 元，','7 個是幾元？'],[4,'10 個 10 個數：','10、20、30…70'],[8.5,'記成','10×7＝70'],[12.5,'10×幾，','在幾後面加一個 0！'],[17,'10×6 比 10×4，','多幾個 10？'],[21.5,'多 2 個 10，','也就是多 20！'],[25.5,'60－40＝20，','對了！'],[29.5,'換你試試：','10×9＝？'],[37,'10×幾，','就是幾個十！']],
side:[[5,'10、20、30…'],[13,'10×幾＝幾後面加 0',1],[22,'多 2 個 10＝多 20']],
tryQ:'10×9＝？　10×8 比 10×5 多多少？',tryA:[[31.5,'90'],[33.5,'多 3 個 10＝30',1]],
sfx:[[4.3,'run',7,.55]],
stage(t){if(t<17){const n=t<4?0:Math.min(7,Math.floor((t-4.3)/.55)+1);for(let i=0;i<n;i++){coin(240+i*140,760,10,1.6);T(String((i+1)*10),240+i*140,860,34,RED,{al:'center'})}eq(700,1050,['10','×','7','＝','70'],80,8.7,t,.3,{al:'center',col:i=>i===4?RED:INK});if(t>12.5)tag(1150,1150,'7 → 70',44,{sc:pop(t,12.7),bg:YEL,col:RED})}
 else{for(let i=0;i<6;i++)coin(240+i*120,720,10,1.4);for(let i=0;i<4;i++)coin(240+i*120,880,10,1.4);T('10×6',1060,740,44,INK);T('10×4',1060,900,44,INK);if(t>21.5){X.save();X.strokeStyle=RED;X.lineWidth=6;rr(170+4*120,660,2*120-20,120,30);X.stroke();X.restore();tag(780,1080,'多 2 個 10＝多 20',44,{sc:pop(t,21.7),bg:YEL,col:RED})}}}});

},
'5-2':()=>{
V=mk({grade:'二下',code:'5-2',unit:'乘法',title:'1 和 0 的乘法',pal:3,ck:'frog',dt:'×0',stageTitle:'青蛙的空盤子',stageSub:'1 的乘法和 0 的乘法',
caps:[[0,'每盤 1 顆，8 盤；','每盤 0 顆呢？'],[4,'每盤 1 顆，','8 盤是 8 顆。'],[8.5,'1×8＝8：','幾個 1 就是幾！'],[13,'每盤 0 顆，','9 盤有幾顆？'],[17,'空空的！','0×9＝0'],[21,'有 5 盤，','但 0 次拿到？'],[25,'5×0＝0：','結果都是 0！'],[29.5,'換你試試：','算算看'],[37,'乘 1 不變，','乘 0 就是 0！']],
side:[[9,'1×幾＝幾'],[17.5,'0×幾＝0'],[25.5,'幾×0＝0',1]],
tryQ:'1×6＝？　0×7＝？　8×0＝？',tryA:[[31.5,'6'],[33,'0'],[34.5,'0',1]],
stage(t){if(t<13){for(let i=0;i<8;i++){plate(230+i*130,880,110);if(t>4.3+i*.2)obj('apple',230+i*130,840,.9)}eq(700,1080,['1','×','8','＝','8'],80,8.7,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 else if(t<21){for(let i=0;i<9;i++)plate(200+i*120,880,100);eq(700,1080,['0','×','9','＝','0'],80,17.2,t,.3,{al:'center',col:i=>i===4?RED:INK});if(t>13.5)tag(700,740,'每盤 0 顆',40)}
 else{for(let i=0;i<5;i++)plate(300+i*200,880,150);tag(700,740,'拿了 0 次',40);eq(700,1080,['5','×','0','＝','0'],80,25.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'5-3':()=>{
V=mk({grade:'二下',code:'5-3',unit:'乘法',title:'乘法的關係',pal:0,ck:'owl',dt:'4×6＝6×4',stageTitle:'貓頭鷹的點點陣',stageSub:'交換位置，答案不變',
caps:[[0,'4×6 和 6×4，','答案一樣嗎？'],[4,'4 排，每排 6 個：','6×4＝24'],[8.5,'轉個方向：','6 排，每排 4 個。'],[13,'還是 24 個！','4×6＝6×4'],[17,'交換位置，','答案不變！'],[21,'12×2 怎麼算？','拆成 10 和 2。'],[25,'10×2＝20、2×2＝4，','20＋4＝24！'],[29.5,'換你試試：','一樣嗎？'],[37,'交換也一樣，','大的數可以拆開！']],
side:[[5,'6×4＝24'],[13.5,'4×6＝24'],[17.5,'交換位置答案不變',1],[25.5,'12×2＝20＋4＝24']],
tryQ:'5×4 和 4×5 的答案一樣嗎？各是多少？',tryA:[[31.5,'5×4＝20'],[33,'4×5＝20'],[34.5,'一樣',1]],
sfx:[[8.6,'whoosh']],
stage(t){if(t<21){const r=sm((t-8.6)/1.2);X.save();X.translate(560,880);X.rotate(r*Math.PI/2);for(let i=0;i<4;i++)for(let j=0;j<6;j++)obj('dot',(j-2.5)*70,(i-1.5)*70,1.1,{c:i%2?'#8fb3d9':'#f7b6c2'});X.restore();
  T(t<8.6?'4 排 × 每排 6 個':'6 排 × 每排 4 個',1120,760,38,INK,{al:'center'});eq(1120,880,t<12?['6','×','4','＝','24']:['4','×','6','＝','24'],60,t<12?4.3:13.2,t,.2,{al:'center',col:i=>i===4?RED:INK});if(t>17)tag(1120,1020,'4×6＝6×4',48,{sc:pop(t,17.2),bg:YEL,col:RED})}
 else{for(let g=0;g<2;g++){for(let i=0;i<12;i++)obj('dot',260+i*60,760+g*130,.9,{c:i<10?'#8fb3d9':'#f7b6c2'})}X.save();X.strokeStyle=BLU;X.lineWidth=5;rr(225,710,10*60,230,24);X.stroke();X.strokeStyle=RED;rr(830,710,120,230,24);X.stroke();X.restore();T('10×2＝20',530,1010,40,BLU,{al:'center'});T('2×2＝4',890,1010,40,RED,{al:'center'});if(t>25)tag(700,1130,'12×2＝24',52,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'6-1':()=>{
V=mk({grade:'二下',code:'6-1',unit:'兩步驟應用問題',title:'先乘再加',pal:1,ck:'bear',dt:'×＋',stageTitle:'熊熊買水果',stageSub:'一樣的先用乘法',
caps:[[0,'6 顆 5 元的檸檬，','和 1 個 15 元的鳳梨。'],[4,'一樣的檸檬：','5×6＝30 元'],[9,'再加鳳梨：','30＋15＝45 元'],[13.5,'一個算式：','5×6＋15＝45'],[18,'花了 30 元，','還剩 25 元。'],[22,'原來有多少？','用掉＋剩下！'],[26,'30＋25＝55，','原來有 55 元！'],[29.5,'換你試試：','共幾元？'],[37,'一樣多的用乘法，','再加上另外的！']],
side:[[5,'5×6＝30'],[10,'30＋15＝45'],[14,'5×6＋15＝45',1],[26.5,'用掉＋剩下＝原來']],
tryQ:'買 4 枝 8 元的鉛筆和 1 個 20 元的橡皮擦，共幾元？',tryA:[[31.5,'8×4＝32'],[33,'32＋20'],[34.5,'52 元',1]],
stage(t){if(t<18){for(let i=0;i<6;i++){sticker(()=>{X.beginPath();X.ellipse(230+i*120,760,44,34,0,0,7)},'#f6e06b',{border:10,lw:4});T('5',230+i*120,775,34,INK,{al:'center'})}sticker(()=>{X.beginPath();X.ellipse(1090,760,70,90,0,0,7)},'#f6c66b',{border:12,lw:5});T('15',1090,775,40,INK,{al:'center'});
  eq(700,960,['5','×','6','＝','30'],56,4.3,t,.25,{al:'center'});eq(700,1060,['30','＋','15','＝','45'],56,9.2,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>13.5)tag(700,1170,'5×6＋15＝45',44,{sc:pop(t,13.7),bg:YEL,col:RED})}
 else{pwBar(240,800,1000,[{v:30,c:'#ddd',l:'花 30'},{v:25,c:'#9ad08a',l:'剩 25'}],t>26?'原來 55 元':'原來？');eq(740,1060,['30','＋','25','＝','55'],64,26.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'6-2':()=>{
V=mk({grade:'二下',code:'6-2',unit:'兩步驟應用問題',title:'先乘再減',pal:2,ck:'fox',dt:'×－',stageTitle:'狐狸的鉛筆店',stageSub:'先算全部，再減掉',
caps:[[0,'3 盒鉛筆，每盒 8 枝，','賣掉 15 枝。'],[4,'先算全部：','8×3＝24 枝'],[9,'再減賣掉的：','24－15＝9 枝'],[13.5,'一個算式：','8×3－15＝9'],[18,'買 7 枝 10 元的風車，','付 100 元。'],[22,'要付：','10×7＝70 元'],[25.5,'找回：','100－70＝30 元！'],[29.5,'換你試試：','剩幾個？'],[37,'先乘出全部，','再減掉！']],
side:[[5,'8×3＝24'],[10,'24－15＝9'],[14,'8×3－15＝9',1],[26,'找回＝付的－要付的']],
tryQ:'4 盒蛋，每盒 6 顆，打破 5 顆，還剩幾顆？',tryA:[[31.5,'6×4＝24'],[33,'24－5'],[34.5,'19 顆',1]],
stage(t){if(t<18){for(let b=0;b<3;b++){sticker(()=>rr(220+b*300,640,260,150,20),'#bfe3f5',{border:12,lw:5});for(let i=0;i<8;i++){const k=b*8+i;const gone=k>=9&&t>9.2;X.save();X.globalAlpha=gone?.25:1;rr(240+b*300+i*30,660,18,110,6);X.fillStyle='#f6c66b';X.fill();X.restore()}}
  eq(700,940,['8','×','3','＝','24'],56,4.3,t,.25,{al:'center'});eq(700,1040,['24','－','15','＝','9'],56,9.2,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>13.5)tag(700,1150,'8×3－15＝9',44,{sc:pop(t,13.7),bg:YEL,col:RED})}
 else{for(let i=0;i<7;i++){X.save();X.translate(240+i*110,760);X.rotate(t*2);for(let k=0;k<4;k++){X.rotate(Math.PI/2);sticker(()=>{X.beginPath();X.moveTo(0,0);X.lineTo(36,-10);X.lineTo(30,14);X.closePath()},['#f27a8a','#ffd84d','#8fb3d9','#9ad08a'][k],{border:4,lw:2})}X.restore()}coin(1150,760,100,1.4);
  eq(700,960,['10','×','7','＝','70'],56,22.2,t,.25,{al:'center'});eq(700,1070,['100','－','70','＝','30'],56,25.7,t,.25,{al:'center',col:i=>i===4?RED:INK})}}});

},
'6-3':()=>{
V=mk({grade:'二下',code:'6-3',unit:'兩步驟應用問題',title:'先加再乘',pal:3,ck:'panda',dt:'＋×',stageTitle:'熊貓的接力隊',stageSub:'先算一組有多少',
caps:[[0,'每隊 3 男 6 女，','4 隊共幾人？'],[4,'先算一隊：','3＋6＝9 人'],[8.5,'再乘 4 隊：','9×4＝36 人'],[13,'一個算式：','(3＋6)×4＝36'],[17.5,'2 人共做 6 個花冠，','每個 8 朵花。'],[22,'先合起來：','6 個花冠'],[25.5,'8×6＝48，','共 48 朵花！'],[29.5,'換你試試：','共幾人？'],[37,'先加出一組，','再乘組數！']],
side:[[5,'一隊 3＋6＝9'],[9.5,'9×4＝36'],[13.5,'(3＋6)×4＝36',1],[26,'8×6＝48']],
tryQ:'每盒有 2 個紅球和 5 個藍球，3 盒共幾個球？',tryA:[[31.5,'一盒 2＋5＝7'],[33,'7×3'],[34.5,'21 個',1]],
stage(t){if(t<17.5){for(let g=0;g<4;g++){const s=pop(t,4.2+g*.3);if(s<=0)continue;X.save();X.globalAlpha=Math.min(1,s);rr(200+g*270,630,240,200,30);X.fillStyle='rgba(255,255,255,.7)';X.fill();X.restore();for(let i=0;i<9;i++)obj('dot',240+g*270+(i%5)*40,680+Math.floor(i/5)*50,.8,{c:i<3?'#8fb3d9':'#f7b6c2'});if(t>8.5)T('9 人',320+g*270,810,32,RED,{al:'center'})}
  eq(700,960,['3','＋','6','＝','9'],56,4.3,t,.25,{al:'center'});eq(700,1060,['9','×','4','＝','36'],56,8.7,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>13)tag(700,1160,'(3＋6)×4＝36',44,{sc:pop(t,13.2),bg:YEL,col:RED})}
 else{for(let i=0;i<6;i++){sticker(()=>{X.beginPath();X.arc(260+i*160,780,55,0,7);X.arc(260+i*160,780,30,0,7,true)},i<3?'#9ad08a':'#c9e7b5',{border:8,lw:4});for(let k=0;k<8;k++){const a=k/8*Math.PI*2;obj('flower',260+i*160+Math.cos(a)*42,780+Math.sin(a)*42,.35)}}T('姐姐 3 個',420,900,32,MUT,{al:'center',w:700});T('妹妹 3 個',900,900,32,MUT,{al:'center',w:700});eq(700,1060,['8','×','6','＝','48'],60,25.7,t,.25,{al:'center',col:i=>i===4?RED:INK})}}});

},
'6-4':()=>{
V=mk({grade:'二下',code:'6-4',unit:'兩步驟應用問題',title:'先減再乘',pal:0,ck:'mouse',dt:'－×',stageTitle:'小鼠買筆',stageSub:'先算差幾個',
caps:[[0,'哥哥買 5 枝，弟弟買 3 枝，','一枝 9 元。'],[4.5,'哥哥多買幾枝？','5－3＝2 枝'],[9,'多付多少？','9×2＝18 元'],[13.5,'一個算式：','(5－3)×9＝18'],[18,'7 包貼紙用掉 5 包，','每包 8 張。'],[22,'先算剩幾包：','7－5＝2 包'],[25.5,'8×2＝16，','剩 16 張！'],[29.5,'換你試試：','多付幾元？'],[37,'先減出差多少，','再乘！']],
side:[[5,'5－3＝2'],[10,'9×2＝18'],[14,'(5－3)×9＝18',1],[26,'(7－5)×8＝16']],
tryQ:'媽媽買 6 盒、阿姨買 4 盒，一盒 7 元，媽媽多付幾元？',tryA:[[31.5,'6－4＝2 盒'],[33,'7×2'],[34.5,'14 元',1]],
stage(t){const pen=(x,y,c,a=1)=>{X.save();X.globalAlpha*=a;X.translate(x,y);X.rotate(.2);sticker(()=>rr(-12,-70,24,140,8),c,{border:8,lw:4});X.restore()};
 if(t<18){T('哥哥',230,720,36,MUT);T('弟弟',230,900,36,MUT);for(let i=0;i<5;i++)pen(360+i*80,720,i>=3&&t>4.5?'#f27a8a':'#8fb3d9');for(let i=0;i<3;i++)pen(360+i*80,900,'#8fb3d9');eq(1050,760,['5','－','3','＝','2'],52,4.7,t,.25,{al:'center'});eq(1050,880,['9','×','2','＝','18'],52,9.2,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>13.5)tag(800,1100,'(5－3)×9＝18',44,{sc:pop(t,13.7),bg:YEL,col:RED})}
 else{for(let i=0;i<7;i++){const used=i<5;X.save();X.globalAlpha=used&&t>22?.3:1;sticker(()=>rr(220+i*120,700,100,130,14),'#f7b6c2',{border:10,lw:4});T('8',270+i*120,780,40,INK,{al:'center'});X.restore()}eq(700,960,['7','－','5','＝','2'],56,22.2,t,.25,{al:'center'});eq(700,1070,['8','×','2','＝','16'],56,25.7,t,.25,{al:'center',col:i=>i===4?RED:INK})}}});

},
'7-1':()=>{
V=mk({grade:'二下',code:'7-1',unit:'公尺和公分',title:'認識公尺',pal:1,ck:'cat',dt:'1 m',stageTitle:'小貓量教室',stageSub:'1 公尺＝100 公分',
caps:[[0,'量很長的東西，','用什麼單位？'],[4,'1 公尺，','寫成 1 m。'],[8,'1 公尺','＝100 公分'],[12.5,'張開雙手，','大約 1 公尺！'],[17,'用 1 公尺的繩子，','一段一段量。'],[21.5,'量了 6 段剛好，','是 6 公尺！'],[25.5,'長的東西用公尺，','短的用公分。'],[29.5,'換你試試：','幾公分？'],[37,'1 公尺，','就是 100 公分！']],
side:[[5,'公尺 m、公分 cm'],[9,'1 公尺＝100 公分',1],[22,'量 6 段＝6 公尺']],
tryQ:'2 公尺是幾公分？',tryA:[[31.5,'100＋100'],[33.5,'200 公分',1]],
sfx:[[17.3,'run',6,.6]],
stage(t){if(t<17){sticker(()=>rr(200,760,1000,90,18),'#f6e7a8',{border:12,lw:5});for(let i=0;i<=100;i++){const x=200+i*10;X.strokeStyle=INK;X.lineWidth=i%10?1.5:3;X.beginPath();X.moveTo(x,760);X.lineTo(x,760+(i%10?14:30));X.stroke();if(i%10===0)T(String(i),x,835,24,INK,{al:'center'})}
  if(t>4)tag(700,680,'1 公尺（1 m）',48,{sc:pop(t,4.2)});if(t>8)tag(700,960,'＝100 公分',52,{sc:pop(t,8.2),bg:YEL,col:RED});if(t>12.5)critter(700,1170,.7,'cat',t,'happy')}
 else{sticker(()=>rr(200,720,1050,60,20),'#c9e7b5',{border:12,lw:5});T('黑板',725,762,36,INK,{al:'center'});const n=t<17.3?0:Math.min(6,Math.floor((t-17.3)/.6)+1);for(let i=0;i<n;i++){X.strokeStyle=i%2?RED:BLU;X.lineWidth=12;X.lineCap='round';X.beginPath();X.moveTo(205+i*175,840);X.lineTo(195+(i+1)*175,840);X.stroke();T(String(i+1),290+i*175,900,32,INK,{al:'center'})}if(t>21.5)tag(725,1040,'6 公尺',56,{sc:pop(t,21.7),bg:YEL,col:RED})}}});

},
'7-2':()=>{
V=mk({grade:'二下',code:'7-2',unit:'公尺和公分',title:'公尺和公分的換算',pal:2,ck:'bunny',dt:'135 cm',stageTitle:'兔兔量身高',stageSub:'每 100 公分是 1 公尺',
caps:[[0,'1 公尺 35 公分，','是幾公分？'],[4,'1 公尺是 100 公分，','再加 35 公分。'],[8.5,'100＋35，','＝135 公分！'],[12.5,'百位就是','公尺數。'],[17,'160 公分，','是幾公尺幾公分？'],[21,'100 公分是 1 公尺，','還剩 60 公分。'],[25,'160 公分＝','1 公尺 60 公分！'],[29.5,'換你試試：','怎麼換？'],[37,'每 100 公分，','就是 1 公尺！']],
side:[[5,'1 公尺＝100 公分'],[9,'1 公尺 35 公分＝135 公分'],[25.5,'160 公分＝1 公尺 60 公分',1]],
tryQ:'2 公尺 8 公分是幾公分？　305 公分是幾公尺幾公分？',tryA:[[31.5,'208 公分'],[33.5,'3 公尺 5 公分',1]],
stage(t){const u=4.6;const bar=(y,a,b,la,lb)=>{X.save();rr(220,y,100*u,70,18);X.fillStyle='#8fb3d9';X.fill();rr(220+100*u,y,b*u,70,18);X.fillStyle='#ffd84d';X.fill();X.restore();T(la,220+50*u,y+48,36,'#fff',{al:'center'});T(lb,220+100*u+b*u/2,y+48,32,INK,{al:'center'})};
 if(t<17){bar(720,100,35,'1 公尺＝100','35');eq(700,960,['100','＋','35','＝','135 公分'],64,8.7,t,.3,{al:'center',col:i=>i===4?RED:INK});if(t>12.5){T('1',560,1120,72,RED,{al:'center'});T('35',660,1120,72,INK,{al:'center'});T('公尺',560,1180,30,RED,{al:'center'});T('公分',660,1180,30,MUT,{al:'center'})}}
 else{bar(720,100,60,'100 公分','60');if(t>21){T('1 公尺',220+50*u,840,40,RED,{al:'center'});T('60 公分',220+130*u,840,40,INK,{al:'center'})}if(t>25)tag(700,1040,'160 公分＝1 公尺 60 公分',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'7-3':()=>{
V=mk({grade:'二下',code:'7-3',unit:'公尺和公分',title:'長度的計算',pal:3,ck:'chick',dt:'公尺',stageTitle:'小雞去散步',stageSub:'單位一樣才能加減',
caps:[[0,'先走 230 公尺，','再走 150 公尺。'],[4,'走了多遠？','230＋150'],[8.5,'＝380，','共 380 公尺！'],[12.5,'單位一樣，','才能相加！'],[16.5,'每節車廂 3 公尺，','6 節多長？'],[21,'一樣長連在一起：','3×6＝18'],[25,'火車長','18 公尺！'],[29.5,'換你試試：','剩幾公尺？'],[37,'長度也能','加、減、乘！']],
side:[[9,'230＋150＝380 公尺'],[13,'單位一樣才能加減',1],[21.5,'3×6＝18 公尺']],
tryQ:'一條 500 公尺的步道，走了 270 公尺，還剩幾公尺？',tryA:[[31.5,'500－270'],[33.5,'230 公尺',1]],
sfx:[[4.3,'whoosh'],[17,'run',6,.4]],
stage(t){if(t<16.5){const p=sm((t-4.3)/3);X.strokeStyle='#c9c4d6';X.lineWidth=20;X.lineCap='round';X.beginPath();X.moveTo(220,900);X.lineTo(1200,900);X.stroke();const x=220+p*980;X.strokeStyle=RED;X.beginPath();X.moveTo(220,900);X.lineTo(x,900);X.stroke();critter(x,820,.5,'chick',t,'happy');X.fillStyle=INK;X.beginPath();X.arc(220+230/380*980,900,12,0,7);X.fill();T('230',220+115/380*980,980,36,BLU,{al:'center'});T('150',220+305/380*980,980,36,BLU,{al:'center'});if(t>8.5)tag(700,1100,'共 380 公尺',52,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{for(let i=0;i<6;i++){const s=pop(t,17+i*.4);if(s<=0)continue;X.save();X.translate(260+i*160,860);X.scale(s,s);sticker(()=>rr(-70,-60,140,110,18),i===0?'#f27a8a':'#8fb3d9',{border:10,lw:4});[[-40,62],[40,62]].forEach(([a,b])=>{X.fillStyle=INK;X.beginPath();X.arc(a,b,16,0,7);X.fill()});T('3',0,10,40,'#fff',{al:'center'});X.restore()}eq(700,1080,['3','×','6','＝','18'],64,21.2,t,.3,{al:'center',col:i=>i===4?RED:INK})}}});

},
'8-1':()=>{
V=mk({grade:'二下',code:'8-1',unit:'分類與立體形體',title:'先大分類再小分類',pal:0,ck:'owl',dt:'分類',stageTitle:'貓頭鷹整理圖卡',stageSub:'先按顏色，再按形狀',
caps:[[0,'一堆圖卡，','怎麼整理？'],[4,'先用顏色分：','藍色、黃色'],[9,'每一大類，','再按形狀分小類！'],[14,'藍：圓 3、方 2；','黃：圓 2、方 3'],[18.5,'記在表格裡，','一看就懂！'],[23,'藍色有','3＋2＝5 張'],[26,'圓形有','3＋2＝5 張'],[29.5,'換你試試：','共幾件？'],[37,'先大分類，','再小分類！']],
side:[[5,'先大分類（顏色）'],[10,'再小分類（形狀）',1],[19,'用表格記錄']],
tryQ:'衣服有長袖 4 件、短袖 3 件，褲子 5 件，衣服共幾件？',tryA:[[31.5,'衣服＝長袖＋短袖'],[33.5,'4＋3＝7 件',1]],
sfx:[[4.3,'whoosh'],[9.3,'whoosh']],
stage(t){const cards=[['ci','#8fb3d9'],['sq','#ffd84d'],['sq','#8fb3d9'],['ci','#ffd84d'],['ci','#8fb3d9'],['sq','#ffd84d'],['sq','#8fb3d9'],['ci','#ffd84d'],['ci','#8fb3d9'],['sq','#ffd84d']];
 if(t<18.5){const p1=sm((t-4.3)/1),p2=sm((t-9.3)/1);const cnt={};cards.forEach(([k,c],i)=>{const blue=c==='#8fb3d9';let x=230+(i%5)*100,y=700+Math.floor(i/5)*100;const g=(blue?0:1);const key=g+k;cnt[key]=(cnt[key]||0)+1;const j=cnt[key]-1;const tx1=blue?300:820,ty1=700+((cnt[key]-1)+(k==='ci'?0:3))*0;const ax=(blue?260:780)+(i%3)*90,ay=720+Math.floor(i/3)*20;const bx=(blue?250:770)+(k==='ci'?0:200)+(j%2)*80,by=720+Math.floor(j/2)*90;
  x=lerp(lerp(x,ax,p1),bx,p2);y=lerp(lerp(y,ay,p1),by,p2);obj(k,x,y,1.1,{c})});if(t>4.5){T('藍色',350,660,40,BLU,{al:'center'});T('黃色',870,660,40,'#c9a300',{al:'center'})}}
 else{grid2(260,700,[200,200,200],100,[['','圓形','方形'],['藍色','3','2'],['黃色','2','3']],{head:1,fs:42,fill:i=>i===0?'#3b3552':'#fff',col:(i,j)=>(t>23&&t<26&&i===1)||(t>26&&j===1)?RED:INK})}}});

},
'8-2':()=>{
V=mk({grade:'二下',code:'8-2',unit:'分類與立體形體',title:'正方體和長方體',pal:1,ck:'bear',dt:'6 面',stageTitle:'熊熊的積木盒',stageSub:'面、頂點、邊',
caps:[[0,'骰子和餅乾盒，','有什麼一樣？'],[4,'正方體有 6 個面，','都是一樣大的正方形。'],[9,'8 個頂點，','12 條邊。'],[13.5,'正方體的邊，','每條都一樣長！'],[17.5,'長方體也有','6 面、8 頂點、12 邊。'],[22,'長方體的面是長方形，','相對的面一樣大。'],[26,'有時候，','也會有 2 個正方形。'],[29.5,'換你試試：','數一數'],[37,'6 面、8 頂點、','12 條邊！']],
side:[[5,'6 個面'],[9.5,'8 個頂點、12 條邊'],[14,'正方體：邊都一樣長',1],[22.5,'長方體：相對的面一樣大']],
tryQ:'長方體有幾個面？幾個頂點？幾條邊？',tryA:[[31.5,'6 個面'],[33,'8 個頂點'],[34.5,'12 條邊',1]],
sfx:[[9.3,'run',8,.15]],
stage(t){const box=(cx,cy,w,h,d,c,hl)=>{const dx=d*.6,dy=-d*.45;const F=[[cx,cy],[cx+w,cy],[cx+w,cy+h],[cx,cy+h]],B=F.map(([x,y])=>[x+dx,y+dy]);
  sticker(()=>{X.beginPath();X.moveTo(F[0][0],F[0][1]);X.lineTo(B[0][0],B[0][1]);X.lineTo(B[1][0],B[1][1]);X.lineTo(F[1][0],F[1][1]);X.closePath()},'#fde1c4',{border:10,lw:5});sticker(()=>{X.beginPath();X.moveTo(F[1][0],F[1][1]);X.lineTo(B[1][0],B[1][1]);X.lineTo(B[2][0],B[2][1]);X.lineTo(F[2][0],F[2][1]);X.closePath()},'#e8c9a8',{border:10,lw:5});sticker(()=>rr(cx,cy,w,h,0),c,{border:10,lw:5});
  if(hl){[...F,...B].forEach((p,i)=>{if(t>9.3+i*.15){X.fillStyle=RED;X.beginPath();X.arc(p[0],p[1],12,0,7);X.fill()}})}};
 if(t<17.5)box(420,760,300,300,300,'#ffd84d',t>9);else box(300,800,460,240,240,'#8fb3d9',false);
 if(t>4&&t<17.5)tag(1150,760,'6 個面',44,{sc:pop(t,4.2)});if(t>9&&t<17.5)tag(1150,880,'8 頂點 12 邊',44,{sc:pop(t,9.2)});if(t>13.5&&t<17.5)tag(1150,1000,'邊都一樣長',44,{sc:pop(t,13.7),bg:YEL,col:RED});
 if(t>17.5)tag(1150,800,'6 面 8 頂點 12 邊',40,{sc:pop(t,17.7)});if(t>22)tag(1150,940,'相對的面一樣大',40,{sc:pop(t,22.2),bg:YEL,col:RED})}});

},
'9-1':()=>{
V=mk({grade:'二下',code:'9-1',unit:'分分看',title:'分裝活動',pal:2,ck:'pig',dt:'每 2 片',stageTitle:'小豬分餅乾',stageSub:'每幾個裝一份',
caps:[[0,'12 片餅乾，每 2 片一盤，','可以裝幾盤？'],[4,'2 片 2 片拿走：','1 盤、2 盤…'],[10,'一共','6 盤！'],[13.5,'用乘法想：','2×□＝12'],[17.5,'2×6＝12，','□＝6'],[21.5,'9×□＝45，','□是多少？'],[25.5,'9×5＝45，','□＝5！'],[29.5,'換你試試：','裝幾袋？'],[37,'每份幾個×幾份，','＝全部！']],
side:[[5,'每幾個裝一份'],[14,'每份×份數＝全部',1],[18,'2×6＝12'],[26,'9×5＝45']],
tryQ:'20 顆糖，每 4 顆裝一袋，可以裝幾袋？',tryA:[[31.5,'4×□＝20'],[33,'4×5＝20'],[34.5,'5 袋',1]],
sfx:[[4.3,'run',6,.9]],
stage(t){if(t<21.5){for(let i=0;i<6;i++)plate(230+i*170,1000,150);for(let i=0;i<12;i++){const g=Math.floor(i/2),p=sm((t-4.3-g*.9)/.6);const x0=260+i*80,y0=700,x1=210+g*170+(i%2)*40,y1=970;obj('cookie',lerp(x0,x1,p),lerp(y0,y1,p),.9)}
  if(t>10)tag(700,1150,'6 盤',48,{sc:pop(t,10.2),bg:YEL,col:RED});if(t>13.5)eq(1150,760,['2','×','□','＝','12'],48,13.7,t,.2,{al:'center',col:i=>i===2?RED:INK});if(t>17.5)T('□＝6',1150,860,48,RED,{al:'center'})}
 else{eq(700,780,['9','×','□','＝','45'],90,21.7,t,.3,{al:'center',col:i=>i===2?RED:INK});if(t>25.5){T('9、18、27、36、45',700,940,44,INK,{al:'center'});tag(700,1080,'□＝5',56,{sc:pop(t,26),bg:YEL,col:RED})}}}});

},
'9-2':()=>{
V=mk({grade:'二下',code:'9-2',unit:'分分看',title:'認識平分',pal:3,ck:'bunny',dt:'一樣多',stageTitle:'兔兔分糖果',stageSub:'全部分完，每人一樣多',
caps:[[0,'12 顆糖分給 3 人，','3、4、5 顆可以嗎？'],[4,'不一樣多，','不是平分！'],[8.5,'全部分完，','每人一樣多，'],[12,'才叫做','平分！'],[16,'12 顆平分給 4 人：','一次發 1 顆。'],[20.5,'1 輪、2 輪、3 輪，','剛好發完！'],[25,'每人','3 顆！'],[29.5,'換你試試：','每人幾顆？'],[37,'一次發一個，','發到分完為止！']],
side:[[5,'不一樣多不是平分'],[9,'分完＋一樣多＝平分',1],[25.5,'12 平分給 4 人：每人 3']],
tryQ:'15 張貼紙平分給 5 人，每人幾張？',tryA:[[31.5,'一次發 1 張'],[33,'發 3 輪'],[34.5,'每人 3 張',1]],
sfx:[[16.5,'run',12,.35]],
stage(t){if(t<16){[3,4,5].forEach((n,i)=>{critter(300+i*380,1120,.55,['bunny','cat','bear'][i],t,'smile');for(let k=0;k<n;k++)obj('candy',230+i*380+(k%3)*60,780+Math.floor(k/3)*60,.8,{c:['#f7b6c2','#bfe3f5','#ffd84d'][i]});T(n+' 顆',300+i*380,950,40,INK,{al:'center'})});if(t>4&&t<8.5)tag(700,680,'不一樣多 ✗',44,{col:RED});if(t>12)tag(700,680,'平分：一樣多、分完',44,{sc:pop(t,12.2),bg:YEL,col:RED})}
 else{const n=t<16.5?0:Math.min(12,Math.floor((t-16.5)/.35)+1);for(let p=0;p<4;p++)critter(260+p*280,1130,.5,['bunny','cat','bear','fox'][p],t,'smile',{ph:p});for(let k=0;k<12;k++){const p=k%4,r=Math.floor(k/4);if(k<n)obj('candy',230+p*280+r*30,900-r*20,.8,{c:'#f7b6c2'});else obj('candy',360+(k%6)*110,700+Math.floor(k/6)*60,.8,{c:'#f7b6c2'})}if(t>25)tag(700,1020,'每人 3 顆',48,{sc:pop(t,25.2),bg:YEL,col:RED})}}});

},
'9-3':()=>{
V=mk({grade:'二下',code:'9-3',unit:'分分看',title:'平分活動',pal:0,ck:'mouse',dt:'□×4',stageTitle:'小鼠分蘋果',stageSub:'分裝和平分',
caps:[[0,'20 個蘋果平分到 4 盤，','每盤幾個？'],[4,'想乘法：','□×4＝20'],[8.5,'5×4＝20，','每盤 5 個！'],[13,'分裝：','知道每份幾個，找份數。'],[17.5,'平分：','知道份數，找每份幾個。'],[22,'48 人平分成 8 組：','□×8＝48'],[26,'6×8＝48，','每組 6 人！'],[29.5,'換你試試：','每組幾人？'],[37,'兩種都可以','用乘法找答案！']],
side:[[5,'□×4＝20 → □＝5'],[13.5,'分裝：找份數'],[18,'平分：找每份幾個',1],[26.5,'□×8＝48 → □＝6']],
tryQ:'35 顆彈珠平分給 7 人，每人幾顆？',tryA:[[31.5,'□×7＝35'],[33,'5×7＝35'],[34.5,'每人 5 顆',1]],
stage(t){if(t<13){for(let p=0;p<4;p++){plate(280+p*260,960,220);if(t>8.5)for(let k=0;k<5;k++)obj('apple',230+p*260+k*25,930-(k%2)*20,.7)}if(t<8.5)for(let k=0;k<20;k++)obj('apple',260+(k%10)*90,720+Math.floor(k/10)*70,.8);eq(700,1150,['□','×','4','＝','20'],60,4.3,t,.25,{al:'center',col:i=>i===0?RED:INK});if(t>8.5)tag(1200,800,'每盤 5 個',40,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else if(t<22){[['分裝','每份幾個 → 幾份？','#bfe3f5',13],['平分','幾份 → 每份幾個？','#f7b6c2',17.5]].forEach(([a,b,c,t0],i)=>{const s=pop(t,t0);if(s<=0)return;X.save();X.translate(700,760+i*200);X.scale(s,s);rr(-450,-70,900,140,40);X.fillStyle=c;X.fill();T(a,-330,18,52,INK,{al:'center'});T(b,80,18,44,INK,{al:'center'});X.restore()})}
 else{for(let g=0;g<8;g++){X.save();rr(200+g*130,700,110,200,20);X.fillStyle='rgba(255,255,255,.7)';X.fill();X.restore();if(t>26)for(let k=0;k<6;k++)obj('dot',230+g*130+(k%2)*45,730+Math.floor(k/2)*55,.7,{c:'#8fb3d9'})}eq(700,1060,['□','×','8','＝','48'],60,22.2,t,.25,{al:'center',col:i=>i===0?RED:INK})}}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
