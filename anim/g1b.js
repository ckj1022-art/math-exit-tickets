(window.ANIM_PACK=window.ANIM_PACK||{}).g1b=(()=>{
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
V=mk({grade:'一下',code:'1-1',unit:'50以內的數',title:'數到 50',pal:0,ck:'chick',dt:'接著數',stageTitle:'小雞跳格子',stageSub:'一個一個往上數',
caps:[[0,'27、28、29，','下一個是？'],[4,'29 的下一個','是 30！'],[8.5,'39 的下一個','是 40！'],[12.5,'個位數到 9，','十位就多 1。'],[17,'一直數到','50！'],[21,'49 的下一個','是 50'],[25,'數到 9，','下一個要進位！'],[29.5,'換你試試：','下一個是？'],[37,'一個一個往上數，','到 9 就換十位！']],
side:[[4.5,'29→30'],[9,'39→40'],[13,'個位 9 下一個進位',1],[21.5,'49→50']],
tryQ:'44、45、46，下一個是多少？',tryA:[[33.5,'47',1]],
stage(t){const st=t<8.5?25:t<17?35:42;const hl=t<8.5?30:t<17?40:50;const arr=[];for(let i=0;i<9;i++)arr.push(st+i);chips(240,900,arr,t,.3,{gap:125,fs:46,r:52,hl:v=>v===hl&&t>(t<8.5?4:t<17?8.5:21)})}});

},
'1-2':()=>{
V=mk({grade:'一下',code:'1-2',unit:'50以內的數',title:'2 個、5 個、10 個一數',pal:1,ck:'bunny',dt:'跳著數',stageTitle:'兔兔跳著數',stageSub:'東西很多時',
caps:[[0,'鞋子一雙一雙，','2 個 2 個數！'],[4,'2、4、6、8、10',''],[8.5,'5 個 5 個數：','5、10、15、20'],[12.5,'10 個 10 個數：','10、20、30、40'],[17,'東西很多時，','跳著數比較快！'],[21,'2、4、6、（　）、10','中間是 8'],[25,'看每次多多少，','就能接下去！'],[29.5,'換你試試：','填填看'],[37,'2 個、5 個、10 個一數，','數得又快又準！']],
side:[[4.5,'2 個一數'],[9,'5 個一數'],[13,'10 個一數'],[21.5,'空格是 8',1]],
tryQ:'5、10、15、（　）、25',tryA:[[33.5,'20',1]],
stage(t){const ph=t<8.5?1:t<12.5?8.7:t<21?12.7:21.2;const step=t<8.5||t>21?2:t<12.5?5:10;numline(220,920,1040,0,step*5,step,{fs:40});const k=Math.min(5,Math.floor((t-ph)/0.7));hops(220,920,1040,0,step*5,step,Array.from({length:Math.max(1,k+1)},(_,i)=>i*step),t,ph,.7,{h:90});if(t>21)tag(700,700,'2、4、6、8、10',48,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'1-3':()=>{
V=mk({grade:'一下',code:'1-3',unit:'50以內的數',title:'幾個十和幾個一',pal:2,ck:'bear',dt:'十和一',stageTitle:'熊熊的積木',stageSub:'10 個一是 1 個十',
caps:[[0,'10 個小積木，','排成一條。'],[4,'10 個一，','是 1 個十！'],[8.5,'27：','2 條十和 7 個一'],[12.5,'27 是','2 個十和 7 個一。'],[17,'3 個十和 4 個一','是 34！'],[21,'十位寫幾個十，','個位寫幾個一。'],[25,'看積木，','就知道是多少！'],[29.5,'換你試試：','是多少？'],[37,'幾個十、幾個一，','合起來就是這個數！']],
side:[[4.5,'10 個一＝1 個十',1],[13,'27＝2 個十 7 個一'],[17.5,'34']],
tryQ:'4 個十和 6 個一是多少？',tryA:[[33.5,'46',1]],
stage(t){const T_=t<17?2:3,O=t<17?7:4;for(let b=0;b<T_;b++)blk('t',320+b*90,860,1.3,'#8fb3d9');for(let i=0;i<O;i++)blk('o',580+(i%4)*60,800+Math.floor(i/4)*70,1.3,'#f6a33c');if(t>8.5)pvBoard(900,740,['十','一'],[String(T_),String(O)],{w:150,h:180,df:80})}});

},
'1-4':()=>{
V=mk({grade:'一下',code:'1-4',unit:'50以內的數',title:'排在第幾個',pal:3,ck:'pig',dt:'位置 vs 數量',stageTitle:'小豬排隊',stageSub:'第幾個、前面有幾個',
caps:[[0,'小明排在第 4 個，','前面有幾個人？'],[4,'從前面數：','第 1、第 2、第 3、第 4'],[8.5,'小明前面','有 3 個人！'],[12.5,'「第 4 個」','是位置'],[16.5,'「3 個人」','是數量'],[21,'排第 10 個，','前面有 9 個人。'],[25,'前面的人數，','比第幾少 1！'],[29.5,'換你試試：','前面幾個？'],[37,'第幾是位置，','幾個是數量！']],
side:[[9,'前面 3 個'],[13,'第幾＝位置',1],[17,'幾個＝數量',1],[21.5,'第 10 → 前面 9']],
tryQ:'排在第 7 個，前面有幾個人？',tryA:[[33.5,'6 個',1]],
stage(t){for(let i=0;i<7;i++){const me=i===3;critter(260+i*150,900,.5,me?'pig':['cat','bear','frog','pig','bunny','owl','mouse'][i],t,'smile');if(t>4)T('第'+(i+1),260+i*150,1040,32,me?RED:MUT,{al:'center'})}if(t>8.5){X.save();rr(180,780,460,220,50);X.strokeStyle=BLU;X.lineWidth=6;X.stroke();X.restore();T('3 個',410,760,40,BLU,{al:'center'})}T('前',180,1100,36,MUT,{al:'center'})}});

},
'1-5':()=>{
V=mk({grade:'一下',code:'1-5',unit:'50以內的數',title:'比大小',pal:0,ck:'owl',dt:'先比十位',stageTitle:'貓頭鷹比數字',stageSub:'十位大的比較大',
caps:[[0,'42 和 38，','哪個大？'],[4,'先比十位：','4 個十和 3 個十'],[8.5,'4 個十比較多，','42 比較大！'],[12.5,'個位 8 比 2 大，','也沒關係！'],[17,'十位一樣：','36 和 39'],[21,'再比個位：','9 比 6 大，39 大！'],[25,'先十位，','再個位！'],[29.5,'換你試試：','哪個大？'],[37,'十位大的就大！','']],
side:[[4.5,'先比十位',1],[9,'42＞38'],[21.5,'39＞36']],
tryQ:'29 和 31，哪個大？',tryA:[[33.5,'31',1]],
stage(t){const A=t<17?['4','2']:['3','6'],B=t<17?['3','8']:['3','9'];pvBoard(280,720,['十','一'],A,{w:150,h:180,df:80,hl:t>4&&t<17?0:(t>21?1:null)});pvBoard(820,720,['十','一'],B,{w:150,h:180,df:80,hl:t>4&&t<17?0:(t>21?1:null)});if(t>8.5&&t<17)tag(450,1060,'比較大',48,{sc:pop(t,8.7),bg:YEL,col:RED});if(t>21)tag(990,1060,'比較大',48,{sc:pop(t,21.2),bg:YEL,col:RED})}});

},
'2-1':()=>{
V=mk({grade:'一下',code:'2-1',unit:'18以內的加法',title:'湊 10 的加法',pal:1,ck:'frog',dt:'先湊 10',stageTitle:'青蛙的 10 格板',stageSub:'8＋5',
caps:[[0,'8＋5，','超過 10 了！'],[4,'8 再 2 個','就湊成 10！'],[8.5,'5 拆成 2 和 3',''],[12.5,'10 再加 3','＝13！'],[16.5,'8＋5＝13',''],[21,'9＋4：9 再 1 個是 10，','10＋3＝13'],[25,'先湊 10，','再加剩下的！'],[29.5,'換你試試：','算算看'],[37,'超過 10，','先湊 10 最好算！']],
side:[[4.5,'8 差 2 是 10'],[9,'5＝2＋3'],[13,'10＋3＝13',1],[21.5,'9＋4＝13']],
tryQ:'7＋6＝？',tryA:[[31.5,'7＋3＝10，再 3'],[33.5,'13',1]],
stage(t){const u=100;for(let f=0;f<2;f++)for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5;const idx=f*10+i;const fill=idx<8?'#f27a8a':(idx<13&&t>4?(idx<10?'#8fb3d9':'#8fb3d9'):'#fff');X.save();rr(200+f*560+c*u,740+r*u,u-10,u-10,18);X.fillStyle=(idx>=8&&idx<10&&t<4)?'#fff':fill;if(idx>=10&&t<8.5)X.fillStyle='#fff';X.fill();X.restore()}if(t>12.5)tag(700,1080,'10＋3＝13',56,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'2-2':()=>{
V=mk({grade:'一下',code:'2-2',unit:'18以內的加法',title:'交換相加',pal:2,ck:'cat',dt:'7＋8＝8＋7',stageTitle:'小貓換位置',stageSub:'交換，答案一樣',
caps:[[0,'7＋8，','和 8＋7 一樣嗎？'],[4,'7 顆紅、8 顆藍，','一共 15 顆。'],[8.5,'換位置：8 顆藍在前，','7 顆紅在後'],[12.5,'還是 15 顆！',''],[16.5,'7＋8＝8＋7','＝15'],[21,'兩個數相加，','交換位置答案一樣。'],[25,'挑好算的','先算！'],[29.5,'換你試試：','一樣嗎？'],[37,'交換加，','答案不變！']],
side:[[4.5,'7＋8＝15'],[13,'8＋7＝15'],[17,'7＋8＝8＋7',1]],
tryQ:'6＋9 和 9＋6 一樣嗎？',tryA:[[33.5,'一樣，都是 15',1]],
stage(t){const sw=t>8.5?sm((t-8.5)/1.5):0;for(let i=0;i<7;i++)obj('ci',lerp(240,240+8*72,sw)+i*72,880,1,{c:'#f27a8a'});for(let i=0;i<8;i++)obj('ci',lerp(240+7*72,240,sw)+i*72,880,1,{c:'#8fb3d9'});if(t>16.5)tag(700,1080,'7＋8＝8＋7＝15',48,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'2-3':()=>{
V=mk({grade:'一下',code:'2-3',unit:'18以內的加法',title:'加法算式的規律',pal:3,ck:'mouse',dt:'多 1 就多 1',stageTitle:'小鼠找規律',stageSub:'加數多 1，和也多 1',
caps:[[0,'9＋3＝12','9＋4＝13'],[4,'加數多 1，','和也多 1！'],[8.5,'9＋5＝14，','9＋6＝？'],[12.5,'＝15！',''],[17,'被加數多 1，','和也多 1：8＋5、9＋5'],[21,'找到規律，','算得更快！'],[25,'一個不變，','另一個多 1，答案就多 1。'],[29.5,'換你試試：','算算看'],[37,'多 1 就多 1，','規律好好用！']],
side:[[4.5,'加數多 1，和多 1',1],[13,'9＋6＝15'],[17.5,'被加數多 1 也一樣']],
tryQ:'8＋7＝15，8＋8＝？',tryA:[[33.5,'16',1]],
stage(t){['9＋3＝12','9＋4＝13','9＋5＝14','9＋6＝'+(t>12.5?'15':'？')].forEach((s,i)=>{const k=pop(t,.5+i*1.5);if(k<=0)return;tag(560,720+i*120,s,52,{sc:k,bg:i===3?YEL:'#fff',col:i===3?RED:INK});if(i>0&&t>4)T('+1',900,735+i*120,36,RED)})}});

},
'3-1':()=>{
V=mk({grade:'一下',code:'3-1',unit:'圖形與分類',title:'形狀大小一樣的圖形',pal:0,ck:'panda',dt:'疊疊看',stageTitle:'熊貓疊圖形',stageSub:'完全疊合',
caps:[[0,'兩個三角形，','一樣嗎？'],[4,'疊在一起…',''],[8.5,'完全疊合！','形狀大小都一樣。'],[12.5,'大三角形和小三角形？','疊不起來！'],[17,'形狀一樣，','大小不一樣。'],[21,'轉一轉、翻一翻，','再疊疊看！'],[25,'完全疊合，','才是一樣的圖形！'],[29.5,'換你試試：','能完全疊合嗎？'],[37,'疊疊看，','完全重合就一樣！']],
side:[[9,'完全疊合',1],[13,'大小不同'],[21.5,'轉一轉再疊']],
tryQ:'大三角形和小三角形能完全疊合嗎？',tryA:[[33.5,'不能',1]],
stage(t){const A=[[300,1060],[600,1060],[450,780]];tri(A,'#8fb3d9');if(t<12.5){const m=t>4?sm((t-4.2)/2):0;X.save();X.translate(lerp(500,0,m),0);X.globalAlpha=.8;tri(A,'#f27a8a');X.restore()}else{tri([[800,1060],[1000,1060],[900,870]],'#f27a8a');if(t>12.5)T('✗',700,960,90,RED,{al:'center'})}}});

},
'3-2':()=>{
V=mk({grade:'一下',code:'3-2',unit:'圖形與分類',title:'排圖形',pal:1,ck:'chick',dt:'規律',stageTitle:'小雞排項鍊',stageSub:'一組一組重複',
caps:[[0,'○△○△○，','下一個是什麼？'],[4,'○△ 是一組，','一直重複！'],[8.5,'下一個是','△！'],[12.5,'○○△○○△…','一組三個'],[17,'下一個是','○'],[21,'找出一組，','就知道後面！'],[25,'一組一組重複，','叫做有規律。'],[29.5,'換你試試：','下一個？'],[37,'先找一組，','再接下去！']],
side:[[4.5,'○△ 一組'],[9,'下一個 △',1],[13,'○○△ 一組'],[25.5,'重複＝有規律']],
tryQ:'□○□○□，下一個是什麼？',tryA:[[33.5,'○',1]],
stage(t){const P=t<12.5?['ci','tri']:['ci','ci','tri'];const n=t<12.5?(t>8.5?6:5):(t>17?7:6);for(let i=0;i<7;i++){const k=P[i%P.length];const x=240+i*150;if(i<n)obj(k,x,880,1.6,{c:k==='ci'?'#f7b6c2':'#ffd84d'});else if(i===n){T('？',x,900,72,RED,{al:'center'})}}if(t>4&&t<12.5){X.save();rr(170,800,290,160,40);X.strokeStyle=BLU;X.lineWidth=5;X.stroke();X.restore()}}});

},
'3-3':()=>{
V=mk({grade:'一下',code:'3-3',unit:'圖形與分類',title:'分類活動',pal:2,ck:'fox',dt:'怎麼分',stageTitle:'狐狸分圖卡',stageSub:'按形狀、按顏色',
caps:[[0,'這些圖卡，','可以怎麼分？'],[4,'按形狀分：','圓形一堆、三角形一堆'],[8.5,'也可以按顏色分：','紅的一堆、藍的一堆'],[12.5,'分法不一樣，','結果也不一樣！'],[17,'還可以按大小分。',''],[21,'先決定','要按什麼分。'],[25,'同一類的，','放在一起！'],[29.5,'換你試試：','怎麼分？'],[37,'先想按什麼分，','再分一分！']],
side:[[4.5,'按形狀'],[9,'按顏色'],[17.5,'按大小'],[21.5,'先決定怎麼分',1]],
tryQ:'紅球、藍球、紅積木、藍積木，按顏色分成幾堆？',tryA:[[33.5,'2 堆',1]],
stage(t){const C=[['ci','#f27a8a'],['tri','#8fb3d9'],['ci','#8fb3d9'],['tri','#f27a8a'],['ci','#f27a8a'],['tri','#8fb3d9']];const mode=t<4?0:t<8.5?1:2;C.forEach(([k,c],i)=>{let x=280+i*160,y=880;if(mode===1){const g=k==='ci'?0:1;const j=C.slice(0,i).filter(a=>a[0]===k).length;x=360+g*560+j*130;}if(mode===2){const g=c==='#f27a8a'?0:1;const j=C.slice(0,i).filter(a=>a[1]===c).length;x=360+g*560+j*130;}obj(k,x,y,1.6,{c})});if(mode>0){X.strokeStyle=INK;X.lineWidth=4;X.setLineDash([12,8]);X.beginPath();X.moveTo(700,760);X.lineTo(700,1000);X.stroke();X.setLineDash([])}}});

},
'3-4':()=>{
V=mk({grade:'一下',code:'3-4',unit:'圖形與分類',title:'做紀錄和統計表',pal:3,ck:'bear',dt:'畫記',stageTitle:'熊熊數水果',stageSub:'一邊數一邊畫記',
caps:[[0,'蘋果、橘子好多顆，','怎麼記？'],[4,'數一個，','畫一個記號！'],[8.5,'最後數記號，','就知道有幾個。'],[12.5,'蘋果 8 個，','橘子 5 個'],[17,'做成統計表，','一看就知道！'],[21,'蘋果比橘子','多 3 個！'],[25,'畫記、統計表，','整理資料好幫手！'],[29.5,'換你試試：','代表幾個？'],[37,'一邊數一邊畫記，','不會漏掉！']],
side:[[4.5,'數一個畫一個'],[13,'蘋果 8、橘子 5'],[17.5,'統計表',1],[21.5,'多 3 個']],
tryQ:'記號畫了 8 個，代表幾個？',tryA:[[33.5,'8 個',1]],
stage(t){if(t<17){obj('apple',300,800,1.3);obj('orange',300,960,1.3);const a=Math.min(8,Math.max(0,Math.floor((t-4)*1.2))),o=Math.min(5,Math.max(0,Math.floor((t-4)*1.2)));for(let i=0;i<a;i++){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(400+i*40,770);X.lineTo(400+i*40,830);X.stroke()}for(let i=0;i<o;i++){X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(400+i*40,930);X.lineTo(400+i*40,990);X.stroke()}if(t>12.5){T('8',820,820,56,RED);T('5',820,980,56,BLU)}}
 else{grid2(400,740,[220,200],90,[['水果','個數'],['蘋果','8'],['橘子','5']],{head:1,fs:44,fill:i=>i===0?'#3b3552':'#fff'});if(t>21)tag(1100,880,'多 3 個',44,{sc:pop(t,21.2),bg:YEL,col:RED})}}});

},
'4-1':()=>{
V=mk({grade:'一下',code:'4-1',unit:'18以內的減法',title:'先減到 10',pal:0,ck:'pig',dt:'13－5',stageTitle:'小豬吃糖',stageSub:'不夠減，先減到 10',
caps:[[0,'13 顆糖，','吃掉 5 顆。'],[4,'先吃 3 顆，','剩 10 顆！'],[8.5,'5 拆成 3 和 2，','還要再吃 2 顆'],[12.5,'10－2','＝8'],[16.5,'13－5＝8',''],[21,'14－6：先減 4 到 10，','再減 2＝8'],[25,'先減到 10，','再減剩下的！'],[29.5,'換你試試：','算算看'],[37,'十幾減一位數，','先減到 10！']],
side:[[4.5,'13－3＝10'],[9,'5＝3＋2'],[13,'10－2＝8',1],[21.5,'14－6＝8']],
tryQ:'12－4＝？',tryA:[[31.5,'12－2＝10，再減 2'],[33.5,'8',1]],
stage(t){const u=90;for(let i=0;i<13;i++){const f=i<10?0:1,j=i%10;const r=Math.floor(j/5),c=j%5;const x=240+f*560+c*u,y=760+r*u;const gone=(i>=10&&t>4)||(i>=8&&i<10&&t>12.5);X.save();X.globalAlpha=gone?.15:1;X.beginPath();X.arc(x+u/2,y+u/2,36,0,7);X.fillStyle='#f27a8a';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke();X.restore();if(gone){X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(x+15,y+15);X.lineTo(x+u-15,y+u-15);X.stroke()}}if(t>16.5)tag(700,1080,'13－5＝8',56,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'4-2':()=>{
V=mk({grade:'一下',code:'4-2',unit:'18以內的減法',title:'用加法想減法',pal:1,ck:'owl',dt:'8＋□＝13',stageTitle:'貓頭鷹想一想',stageSub:'減法變加法',
caps:[[0,'13－8＝？','好難喔！'],[4,'想一想：','8 加多少是 13？'],[8.5,'8＋2＝10，','再加 3 是 13'],[12.5,'2＋3＝5，','所以 8＋5＝13'],[16.5,'13－8＝5！',''],[21,'加法和減法','是好朋友！'],[25,'算減法時，','想加法就好算！'],[29.5,'換你試試：','想加法'],[37,'減法可以想加法，','算得又快又對！']],
side:[[4.5,'8＋□＝13',1],[13,'8＋5＝13'],[17,'13－8＝5']],
tryQ:'15－9＝？（想 9＋□＝15）',tryA:[[33.5,'6',1]],
stage(t){numline(260,920,900,8,13,1,{fs:44});if(t>8.5)hops(260,920,900,8,13,1,[8,10,13],t,8.7,1.2,{h:100});if(t>8.5){T('+2',260+180,800,40,RED,{al:'center'});T('+3',260+630,800,40,RED,{al:'center'})}if(t>12.5)tag(700,1100,'8＋5＝13 → 13－8＝5',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'4-3':()=>{
V=mk({grade:'一下',code:'4-3',unit:'18以內的減法',title:'減法算式的規律',pal:2,ck:'mouse',dt:'多 1 少 1',stageTitle:'小鼠找規律',stageSub:'減數多 1，差少 1',
caps:[[0,'15－6＝9','15－7＝8'],[4,'減數多 1，','差就少 1！'],[8.5,'15－8＝？',''],[12.5,'＝7！',''],[17,'被減數多 1，','差也多 1：14－6、15－6'],[21,'找到規律，','算得更快！'],[25,'減得多，','剩得少！'],[29.5,'換你試試：','算算看'],[37,'減數多 1，差少 1！','']],
side:[[4.5,'減數多 1，差少 1',1],[13,'15－8＝7'],[17.5,'被減數多 1，差多 1']],
tryQ:'16－7＝9，16－8＝？',tryA:[[33.5,'8',1]],
stage(t){['15－6＝9','15－7＝8','15－8＝'+(t>12.5?'7':'？')].forEach((s,i)=>{const k=pop(t,.5+i*2);if(k<=0)return;tag(560,760+i*140,s,56,{sc:k,bg:i===2?YEL:'#fff',col:i===2?RED:INK});if(i>0&&t>4)T('－1',920,775+i*140,40,BLU)})}});

},
'4-4':()=>{
V=mk({grade:'一下',code:'4-4',unit:'18以內的減法',title:'減法心算',pal:3,ck:'frog',dt:'很快算出',stageTitle:'青蛙心算卡',stageSub:'湊 10 或想加法',
caps:[[0,'15－9＝？','翻開卡片！'],[4,'想：9＋6＝15',''],[8,'＝6！',''],[12,'17－8＝？','想 8＋9＝17'],[16,'＝9！',''],[20,'14－7＝？','7＋7＝14'],[24,'＝7！',''],[29.5,'換你試試：','很快算出'],[37,'多練習，','減法變好快！']],
side:[[8.5,'15－9＝6'],[16.5,'17－8＝9'],[24.5,'14－7＝7',1]],
tryQ:'16－9＝？',tryA:[[33.5,'7',1]],
stage(t){const C=[['15－9','6',0,8],['17－8','9',12,16],['14－7','7',20,24]];const c=C[t<12?0:t<20?1:2];const flip=t>c[3]?1:0;X.save();X.translate(700,880);const sc=Math.abs(Math.cos(Math.min(1,Math.max(0,(t-c[3]+.3)/.6))*Math.PI));X.scale(t>c[3]-.3&&t<c[3]+.3?sc:1,1);rr(-280,-180,560,360,40);X.fillStyle=flip?YEL:'#fff';X.fill();T(flip?c[1]:c[0],0,40,flip?160:110,flip?RED:INK,{al:'center'});X.restore()}});

},
'5-1':()=>{
V=mk({grade:'一下',code:'5-1',unit:'有多長',title:'長度的比較',pal:0,ck:'bunny',dt:'一端對齊',stageTitle:'兔兔比緞帶',stageSub:'對齊再比',
caps:[[0,'兩條緞帶，','哪條比較長？'],[4,'一端對齊！',''],[8.5,'看另一端，','誰超出誰就長。'],[12.5,'彎彎的繩子？','拉直再比！'],[17,'不能拿來對齊時，','用另一條繩子比。'],[21,'用繩子量 A，','再拿去和 B 比！'],[25,'比長短：','一端一定要對齊！'],[29.5,'換你試試：','怎麼比？'],[37,'一端對齊，','超出的比較長！']],
side:[[4.5,'一端對齊',1],[13,'彎的拉直'],[17.5,'用繩子間接比']],
tryQ:'比長短時，一端要怎樣？',tryA:[[33.5,'對齊',1]],
stage(t){const al=t>4?sm((t-4)/1):0;X.save();rr(lerp(380,280,al),780,620,60,20);X.fillStyle='#f27a8a';X.fill();rr(lerp(220,280,al),920,520,60,20);X.fillStyle='#8fb3d9';X.fill();X.restore();if(t>4){X.setLineDash([12,8]);X.strokeStyle=INK;X.lineWidth=4;X.beginPath();X.moveTo(280,740);X.lineTo(280,1010);X.stroke();X.setLineDash([])}if(t>8.5)tag(1050,810,'比較長',44,{sc:pop(t,8.7),bg:YEL,col:RED})}});

},
'5-2':()=>{
V=mk({grade:'一下',code:'5-2',unit:'有多長',title:'用東西量長度',pal:1,ck:'cat',dt:'幾個那麼長',stageTitle:'小貓量課本',stageSub:'用橡皮擦一個接一個',
caps:[[0,'課本有多長？','用橡皮擦量量看！'],[4,'一個接一個，','不能有空隙！'],[8.5,'1、2、3、4、5、6',''],[12.5,'課本有','6 個橡皮擦長！'],[17,'鉛筆有 4 個橡皮擦長，','課本比較長！'],[21,'要用同一種東西','才能比！'],[25,'用的東西不同，','數字也會不同。'],[29.5,'換你試試：','哪個長？'],[37,'一個接一個量，','數一數有幾個！']],
side:[[4.5,'一個接一個',1],[13,'課本 6 個長'],[17.5,'鉛筆 4 個長'],[21.5,'同一種東西']],
tryQ:'課本 6 個橡皮擦長，鉛筆 4 個，哪個長？',tryA:[[33.5,'課本',1]],
stage(t){sticker(()=>rr(260,760,720,110,10),'#bfe3f5',{border:12,lw:5});const n=t<4?0:Math.min(6,1+Math.floor((t-4)/1.2));for(let i=0;i<n;i++){X.save();rr(262+i*120,890,116,60,12);X.fillStyle='#f7b6c2';X.fill();X.strokeStyle=INK;X.lineWidth=3;X.stroke();X.restore();T(String(i+1),320+i*120,935,32,INK,{al:'center'})}if(t>17){X.save();rr(260,1040,480,40,14);X.fillStyle='#ffd84d';X.fill();X.restore();T('鉛筆 4 個',860,1075,36,INK)}if(t>12.5)tag(1150,820,'6 個長',44,{sc:pop(t,12.7),bg:YEL,col:RED})}});

},
'5-3':()=>{
V=mk({grade:'一下',code:'5-3',unit:'有多長',title:'長度的加減',pal:2,ck:'fox',dt:'接起來、剪掉',stageTitle:'狐狸接紙條',stageSub:'接起來加、剪掉減',
caps:[[0,'5 格和 4 格，','接起來是幾格？'],[4,'接起來用加法：','5＋4＝9 格'],[8.5,'剪掉呢？','9 格剪掉 3 格'],[12.5,'剩下：','9－3＝6 格'],[17,'差多少：8 格和 5 格','8－5＝3 格'],[21,'接起來加，','剪掉或比差減！'],[25,'長度也能','加加減減！'],[29.5,'換你試試：','幾格？'],[37,'接起來加，','剪掉減！']],
side:[[4.5,'5＋4＝9',1],[13,'9－3＝6'],[17.5,'8－5＝3']],
tryQ:'6 格和 3 格接起來是幾格？',tryA:[[33.5,'9 格',1]],
stage(t){const u=90;const strip=(x,y,n,c,a)=>{for(let i=0;i<n;i++){X.save();X.globalAlpha=a&&a(i)?.2:1;rr(x+i*u,y,u-6,80,10);X.fillStyle=c(i);X.fill();X.restore()}};if(t<17){strip(260,800,9,i=>i<5?'#f27a8a':'#8fb3d9',i=>t>8.5&&i>=6);if(t>4&&t<8.5)tag(700,1000,'5＋4＝9',52,{sc:pop(t,4.2),bg:YEL,col:RED});if(t>12.5)tag(700,1000,'9－3＝6',52,{sc:pop(t,12.7),bg:YEL,col:RED})}else{strip(260,760,8,()=>'#9ad08a');strip(260,880,5,()=>'#ffd84d');X.save();rr(260+5*u,870,3*u-6,100,10);X.strokeStyle=RED;X.lineWidth=5;X.stroke();X.restore();tag(700,1060,'8－5＝3',52,{sc:pop(t,17.2),bg:YEL,col:RED})}}});

},
'6-1':()=>{
V=mk({grade:'一下',code:'6-1',unit:'100以內的數',title:'往上數到 100',pal:3,ck:'bear',dt:'10 個十',stageTitle:'熊熊數到 100',stageSub:'99 的下一個',
caps:[[0,'十個一數：','10、20、30…'],[4,'90 再多 10，','是 100！'],[8.5,'10 個十','是 100！'],[12.5,'一個一個數：','97、98、99…'],[16.5,'99 的下一個','是 100！'],[21,'100 是','三位數！'],[25,'個位數到 9 進一位，','十位到 9 也進一位！'],[29.5,'換你試試：','下一個是？'],[37,'10 個十，','就是 100！']],
side:[[9,'10 個十＝100',1],[17,'99→100'],[21.5,'100 是三位數']],
tryQ:'99 的下一個數是多少？',tryA:[[33.5,'100',1]],
stage(t){const n=t<12.5?Math.min(10,Math.floor(t*1.2)+1):10;for(let b=0;b<n;b++)blk('t',260+b*85,880,1.4,b%2?'#8fb3d9':'#f27a8a');T(t<12.5?String(n*10):(t<16.5?'99':'100'),1260,900,110,RED,{al:'center'})}});

},
'6-2':()=>{
V=mk({grade:'一下',code:'6-2',unit:'100以內的數',title:'從 100 往下數',pal:0,ck:'owl',dt:'每次少 1',stageTitle:'貓頭鷹倒著數',stageSub:'100、99、98…',
caps:[[0,'倒著數：','100、99、98…'],[4,'每次少 1！',''],[8.5,'60 的前一個？',''],[12.5,'個位是 0，前一個','十位少 1、個位是 9'],[16.5,'60 的前一個','是 59！'],[21,'80 的前一個','是 79'],[25,'倒著數到 0，','也很好玩！'],[29.5,'換你試試：','前一個是？'],[37,'個位 0 的前一個，','十位少 1、個位 9！']],
side:[[4.5,'每次少 1'],[13,'十位少 1、個位 9',1],[17,'60→59'],[21.5,'80→79']],
tryQ:'40 的前一個數是多少？',tryA:[[33.5,'39',1]],
stage(t){const st=t<8.5?100:t<21?63:83;const arr=[];for(let i=0;i<7;i++)arr.push(st-i);const hl=t<8.5?-1:t<21?59:79;chips(260,880,arr,t,t<8.5?.3:t<21?8.7:21.2,{gap:150,fs:52,r:62,hl:v=>v===hl&&t>(t<21?16.5:21.5)})}});

},
'6-3':()=>{
V=mk({grade:'一下',code:'6-3',unit:'100以內的數',title:'認識個位和十位',pal:1,ck:'pig',dt:'位值',stageTitle:'小豬的定位板',stageSub:'左邊十位、右邊個位',
caps:[[0,'58，','5 和 8 一樣嗎？'],[4,'右邊是個位，','左邊是十位。'],[8.5,'5 在十位：','5 個十＝50'],[12.5,'8 在個位：','8 個一＝8'],[16.5,'50 和 8','合起來是 58！'],[21,'同一個數字，','在不同位置意思不同！'],[25,'85 的 8','是 80！'],[29.5,'換你試試：','表示多少？'],[37,'看位置，','就知道是幾個十、幾個一！']],
side:[[4.5,'右個位、左十位'],[9,'5 個十＝50'],[13,'8 個一＝8'],[21.5,'位置不同意思不同',1]],
tryQ:'73 的 7 在什麼位？表示多少？',tryA:[[33.5,'十位，70',1]],
stage(t){const d=t<25?['5','8']:['8','5'];pvBoard(340,720,['十位','個位'],d,{w:240,h:260,df:120,hl:t>8.5&&t<12.5?0:(t>12.5&&t<16.5?1:null)});if(t>8.5)tag(460,1080,t<25?'50':'80',52,{sc:pop(t,8.7)});if(t>12.5)tag(710,1080,t<25?'8':'5',52,{sc:pop(t,12.7)});if(t>16.5&&t<25)tag(1100,880,'＝58',56,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'6-4':()=>{
V=mk({grade:'一下',code:'6-4',unit:'100以內的數',title:'比大小',pal:2,ck:'chick',dt:'十位再個位',stageTitle:'小雞比大小',stageSub:'先比十位',
caps:[[0,'72 和 69，','哪個大？'],[4,'先比十位：','7 比 6 大'],[8.5,'72 比較大！',''],[12.5,'十位一樣：','54 和 57'],[16.5,'再比個位：','7 比 4 大'],[21,'57 比較大！',''],[25,'用＞、＜表示：','72＞69'],[29.5,'換你試試：','哪個大？'],[37,'先比十位，','一樣再比個位！']],
side:[[4.5,'先比十位',1],[9,'72＞69'],[21.5,'57＞54']],
tryQ:'38 和 83，哪個大？',tryA:[[33.5,'83',1]],
stage(t){const A=t<12.5?['7','2']:['5','4'],B=t<12.5?['6','9']:['5','7'];pvBoard(280,720,['十','一'],A,{w:150,h:180,df:80,hl:t>4&&t<12.5?0:(t>16.5?1:null)});pvBoard(820,720,['十','一'],B,{w:150,h:180,df:80,hl:t>4&&t<12.5?0:(t>16.5?1:null)});T(t<12.5?(t>8.5?'＞':''):(t>21?'＜':''),700,860,90,RED,{al:'center'});if(t>25)tag(700,1080,'72＞69',52,{sc:pop(t,25.2),bg:YEL,col:RED})}});

},
'6-5':()=>{
V=mk({grade:'一下',code:'6-5',unit:'100以內的數',title:'百數表',pal:3,ck:'frog',dt:'右多 1、下多 10',stageTitle:'青蛙跳百數表',stageSub:'找位置',
caps:[[0,'百數表：','1 到 100'],[4,'往右一格，','多 1！'],[8.5,'往下一格，','多 10！'],[12.5,'35 的下面','是 45！'],[16.5,'35 的右邊','是 36'],[21,'35 的上面','是 25'],[25,'找規律，','跳來跳去都不怕！'],[29.5,'換你試試：','下面是？'],[37,'往右多 1，','往下多 10！']],
side:[[4.5,'往右多 1'],[9,'往下多 10',1],[13,'35 下面 45'],[17,'右邊 36'],[21.5,'上面 25']],
tryQ:'百數表上 52 的下面是多少？',tryA:[[33.5,'62',1]],
stage(t){const u=56,x0=420,y0=640;for(let i=0;i<100;i++){const r=Math.floor(i/10),c=i%10,v=i+1;const hl=(v===35)||(t>12.5&&t<16.5&&v===45)||(t>16.5&&t<21&&v===36)||(t>21&&v===25);X.save();rr(x0+c*u,y0+r*u,u-4,u-4,6);X.fillStyle=hl?(v===35?YEL:'#f7b6c2'):'#fff';X.fill();X.restore();T(String(v),x0+c*u+u/2-2,y0+r*u+36,22,INK,{al:'center'})}if(t>4&&t<8.5)arrowA(x0+4.5*u,y0+3.5*u,x0+5.5*u,y0+3.5*u,RED,5,.3);if(t>8.5&&t<12.5)arrowA(x0+4.5*u,y0+3.5*u,x0+4.5*u,y0+4.5*u,RED,5,.3)}});

},
'7-1':()=>{
V=mk({grade:'一下',code:'7-1',unit:'認識錢幣',title:'1 元、5 元和 10 元',pal:0,ck:'pig',dt:'換錢',stageTitle:'小豬的撲滿',stageSub:'錢幣可以換',
caps:[[0,'1 元、5 元、10 元，','認識錢幣！'],[4,'5 個 1 元','換 1 個 5 元！'],[8.5,'2 個 5 元','換 1 個 10 元！'],[12.5,'10 個 1 元','也是 10 元！'],[17,'一樣是 10 元，','錢幣可以不一樣。'],[21,'1 個 5 元和 5 個 1 元，','是 10 元'],[25,'數一數，','就知道幾元！'],[29.5,'換你試試：','幾元？'],[37,'5 個 1 元＝5 元，','2 個 5 元＝10 元！']],
side:[[4.5,'5 個 1 元＝5 元'],[9,'2 個 5 元＝10 元',1],[13,'10 個 1 元＝10 元']],
tryQ:'2 個 5 元是幾元？',tryA:[[33.5,'10 元',1]],
stage(t){if(t<8.5){for(let i=0;i<5;i++)coin(300+i*120,880,1,2.2);if(t>4){T('＝',960,900,72,INK,{al:'center'});coin(1120,880,5,2.6)}}else if(t<12.5){coin(400,880,5,2.6);coin(600,880,5,2.6);T('＝',800,900,72,INK,{al:'center'});coin(1000,880,10,3)}else{for(let i=0;i<10;i++)coin(260+(i%5)*110,820+Math.floor(i/5)*120,1,1.8);T('＝',900,900,72,INK,{al:'center'});coin(1100,880,10,3)}}});

},
'7-2':()=>{
V=mk({grade:'一下',code:'7-2',unit:'認識錢幣',title:'50 元和 100 元',pal:1,ck:'bear',dt:'大錢換小錢',stageTitle:'熊熊去換錢',stageSub:'50 元、100 元',
caps:[[0,'1 個 50 元，','可以換幾個 10 元？'],[4,'10、20、30、40、50，','5 個 10 元！'],[8.5,'2 個 50 元','換 1 個 100 元'],[12.5,'10 個 10 元','也是 100 元！'],[17,'100 元是','紙鈔喔！'],[21,'50 元＝','5 個 10 元'],[25,'十個十個數，','數得好快！'],[29.5,'換你試試：','換幾個？'],[37,'5 個 10 元＝50 元，','10 個 10 元＝100 元！']],
side:[[4.5,'50 元＝5 個 10 元',1],[9,'2 個 50 元＝100 元'],[13,'10 個 10 元＝100 元']],
tryQ:'1 個 100 元可以換幾個 10 元？',tryA:[[33.5,'10 個',1]],
stage(t){if(t<8.5){coin(320,880,50,3);if(t>4){T('＝',520,900,72,INK,{al:'center'});for(let i=0;i<5;i++)coin(640+i*120,880,10,2)}}else if(t<12.5){coin(360,880,50,2.6);coin(580,880,50,2.6);T('＝',780,900,72,INK,{al:'center'});coin(1020,880,100,2.4)}else{for(let i=0;i<10;i++)coin(260+(i%5)*110,820+Math.floor(i/5)*120,10,1.8);T('＝',900,900,72,INK,{al:'center'});coin(1100,880,100,2.4)}}});

},
'7-3':()=>{
V=mk({grade:'一下',code:'7-3',unit:'認識錢幣',title:'有多少元',pal:2,ck:'mouse',dt:'合起來',stageTitle:'小鼠數錢',stageSub:'接著數',
caps:[[0,'哥哥 30 元，','妹妹 15 元。'],[4,'合起來','共幾元？'],[8.5,'先數 10 元：','10、20、30、40'],[12.5,'再數 5 元：45',''],[16.5,'30＋15','＝45 元！'],[21,'大的先數，','再接著數小的！'],[25,'數錢要','從大的開始！'],[29.5,'換你試試：','共幾元？'],[37,'合起來用加法，','或接著數！']],
side:[[9,'10、20、30、40'],[13,'接著數 45'],[17,'30＋15＝45',1]],
tryQ:'媽媽有 20 元，爸爸有 25 元，共幾元？',tryA:[[33.5,'45 元',1]],
stage(t){for(let i=0;i<3;i++)coin(300+i*130,820,10,2.2);coin(820,820,10,2.2);coin(950,820,5,2);T('哥',300,960,36,MUT,{al:'center'});T('妹',880,960,36,MUT,{al:'center'});const seq=['10','20','30','40','45'];const k=t<8.5?0:Math.min(5,1+Math.floor((t-8.5)/1));for(let i=0;i<k;i++)T(seq[i],[300,430,560,820,950][i],720,40,RED,{al:'center'});if(t>16.5)tag(700,1080,'30＋15＝45',56,{sc:pop(t,16.7),bg:YEL,col:RED})}});

},
'7-4':()=>{
V=mk({grade:'一下',code:'7-4',unit:'認識錢幣',title:'買東西',pal:3,ck:'frog',dt:'付一樣多',stageTitle:'青蛙買玩具',stageSub:'錢幣有不同組合',
caps:[[0,'玩具 23 元，','要怎麼付錢？'],[4,'2 個 10 元，','3 個 1 元！'],[8.5,'也可以：','1 個 10 元、2 個 5 元、3 個 1 元'],[12.5,'付的錢','要和價錢一樣多。'],[17,'錢幣不同，','也能付一樣多！'],[21,'帶 50 元去買，','要找回錢！'],[25,'想一想，','怎麼付最方便？'],[29.5,'換你試試：','怎麼付？'],[37,'錢幣組合很多種，','一樣多就可以！']],
side:[[4.5,'10＋10＋1＋1＋1'],[9,'10＋5＋5＋1＋1＋1'],[13,'付一樣多',1]],
tryQ:'買 15 元的東西，可以用哪些錢幣付？',tryA:[[33.5,'1 個 10 元和 1 個 5 元',1]],
stage(t){X.save();rr(300,700,220,140,24);X.fillStyle='#ffd84d';X.fill();X.restore();T('23 元',410,790,48,INK,{al:'center'});const A=t<8.5?[10,10,1,1,1]:[10,5,5,1,1,1];if(t>4)A.forEach((v,i)=>coin(320+i*140,1000,v,v===1?1.8:2.2))}});

},
'8-1':()=>{
V=mk({grade:'一下',code:'8-1',unit:'二位數加減',title:'加法（不進位）',pal:0,ck:'owl',dt:'十加十、一加一',stageTitle:'貓頭鷹的積木',stageSub:'十位加十位、個位加個位',
caps:[[0,'34＋25，','怎麼算？'],[4,'十位加十位：','3 個十＋2 個十＝5 個十'],[8.5,'個位加個位：','4＋5＝9'],[12.5,'合起來','59！'],[16.5,'直式：位置要對齊！',''],[21,'個位對個位，','十位對十位。'],[25,'先算個位，','再算十位！'],[29.5,'換你試試：','算算看'],[37,'十位加十位，','個位加個位！']],
side:[[4.5,'30＋20＝50'],[9,'4＋5＝9'],[13,'34＋25＝59',1],[21.5,'位置對齊']],
tryQ:'42＋36＝？',tryA:[[33.5,'78',1]],
stage(t){if(t<16.5){for(let b=0;b<3;b++)blk('t',300+b*70,880,1.2,'#8fb3d9');for(let i=0;i<4;i++)blk('o',540+i*50,960,1.2,'#8fb3d9');for(let b=0;b<2;b++)blk('t',820+b*70,880,1.2,'#f27a8a');for(let i=0;i<5;i++)blk('o',980+i*50,960,1.2,'#f27a8a');if(t>12.5)tag(700,1150,'59',64,{sc:pop(t,12.7),bg:YEL,col:RED})}else vcalc(640,760,34,25,'＋',t,17,1.4,{})}});

},
'8-2':()=>{
V=mk({grade:'一下',code:'8-2',unit:'二位數加減',title:'加法（進位）',pal:1,ck:'cat',dt:'滿十進一',stageTitle:'小貓滿十進一',stageSub:'個位滿 10，進到十位',
caps:[[0,'38＋25，','個位 8＋5？'],[4,'8＋5＝13，','超過 10 了！'],[8.5,'10 個一','換成 1 個十！'],[12.5,'個位寫 3，','十位進 1'],[16.5,'十位：3＋2＋1','＝6'],[21,'38＋25＝63！',''],[25,'滿十進一，','進位的 1 別忘了！'],[29.5,'換你試試：','算算看'],[37,'個位滿 10，','進 1 到十位！']],
side:[[4.5,'8＋5＝13'],[9,'10 個一＝1 個十'],[13,'個位寫 3，進 1',1],[21.5,'38＋25＝63']],
tryQ:'27＋18＝？',tryA:[[31.5,'7＋8＝15，進 1'],[33.5,'45',1]],
stage(t){vcalc(640,760,38,25,'＋',t,4.2,4,{})}});

},
'8-3':()=>{
V=mk({grade:'一下',code:'8-3',unit:'二位數加減',title:'減法（不退位）',pal:2,ck:'bunny',dt:'十減十、一減一',stageTitle:'兔兔拿積木',stageSub:'十位減十位、個位減個位',
caps:[[0,'68－25，','怎麼算？'],[4,'個位：8－5','＝3'],[8.5,'十位：6－2','＝4'],[12.5,'68－25','＝43！'],[16.5,'直式：','位置要對齊！'],[21,'先減個位，','再減十位。'],[25,'個位夠減，','直接減！'],[29.5,'換你試試：','算算看'],[37,'十位減十位，','個位減個位！']],
side:[[4.5,'8－5＝3'],[9,'6－2＝4'],[13,'68－25＝43',1]],
tryQ:'79－34＝？',tryA:[[33.5,'45',1]],
stage(t){vcalc(640,760,68,25,'－',t,4.2,4.3,{})}});

},
'8-4':()=>{
V=mk({grade:'一下',code:'8-4',unit:'二位數加減',title:'減法（退位）',pal:3,ck:'fox',dt:'借 1 當 10',stageTitle:'狐狸借積木',stageSub:'個位不夠減，向十位借',
caps:[[0,'52－27，','個位 2－7？'],[4,'2 不夠減 7！',''],[8.5,'向十位借 1，','當 10 個一！'],[12.5,'個位：12－7','＝5'],[16.5,'十位借走 1，剩 4：','4－2＝2'],[21,'52－27＝25！',''],[25,'借了要記得，','十位少 1！'],[29.5,'換你試試：','算算看'],[37,'不夠減，','向十位借 1 當 10！']],
side:[[4.5,'2 不夠減 7'],[9,'借 1 當 10',1],[13,'12－7＝5'],[17,'4－2＝2'],[21.5,'52－27＝25']],
tryQ:'43－18＝？',tryA:[[31.5,'13－8＝5，3－1＝2'],[33.5,'25',1]],
stage(t){vcalc(640,760,52,27,'－',t,4.2,5,{})}});

},
'9-1':()=>{
V=mk({grade:'一下',code:'9-1',unit:'幾月幾日星期幾',title:'認識日曆和月曆',pal:0,ck:'chick',dt:'一星期 7 天',stageTitle:'小雞翻月曆',stageSub:'日曆一天、月曆一個月',
caps:[[0,'日曆一張','是一天。'],[4,'寫著：幾月幾日、','星期幾！'],[8.5,'月曆一張','是一個月。'],[12.5,'一星期有 7 天：','日、一、二…六'],[17,'找到日期，','往上看就是星期幾！'],[21,'5 月 8 日','是星期三！'],[25,'月曆幫我們','記得重要的日子！'],[29.5,'換你試試：','一星期幾天？'],[37,'日曆看一天，','月曆看一個月！']],
side:[[4.5,'日曆：一天'],[9,'月曆：一個月'],[13,'一星期 7 天',1],[17.5,'往上看星期']],
tryQ:'一星期有幾天？',tryA:[[33.5,'7 天',1]],
stage(t){if(t<8.5){sticker(()=>rr(460,680,380,420,30),'#fff',{border:12,lw:5});X.save();rr(460,680,380,100,30);X.fillStyle=RED;X.fill();X.restore();T('5 月',650,750,48,'#fff',{al:'center'});T('8',650,980,180,INK,{al:'center'});T('星期三',650,1060,40,MUT,{al:'center'})}
 else{const W=['日','一','二','三','四','五','六'];const u=100,x0=300,y0=690;W.forEach((w,i)=>T(w,x0+i*u+u/2,y0,36,i===0?RED:INK,{al:'center'}));for(let d=1;d<=31;d++){const idx=d+2,r=Math.floor(idx/7),c=idx%7;const hl=t>21&&d===8;X.save();rr(x0+c*u+6,y0+20+r*u*.8,u-12,u*.8-8,10);X.fillStyle=hl?YEL:'#fff';X.fill();X.restore();T(String(d),x0+c*u+u/2,y0+70+r*u*.8,32,INK,{al:'center'})}if(t>17){const c=(8+2)%7;X.strokeStyle=RED;X.lineWidth=4;X.setLineDash([10,8]);X.beginPath();X.moveTo(x0+c*u+u/2,y0+10);X.lineTo(x0+c*u+u/2,y0+60+u*.8);X.stroke();X.setLineDash([])}}}});

},
'9-2':()=>{
V=mk({grade:'一下',code:'9-2',unit:'幾月幾日星期幾',title:'日期的先後順序',pal:1,ck:'panda',dt:'誰先誰後',stageTitle:'熊貓排日子',stageSub:'哪一天比較早',
caps:[[0,'3 月 25 日和 4 月 2 日，','哪個早？'],[4,'先比月份：','3 月比 4 月早！'],[8.5,'3 月 25 日','比較早。'],[12.5,'同一個月：','日期小的比較早。'],[17,'5 月 6 日','過 3 天是？'],[21,'7、8、9…','5 月 9 日！'],[25,'在月曆上','往後數幾天！'],[29.5,'換你試試：','哪天早？'],[37,'先比月份，','再比日期！']],
side:[[4.5,'先比月份',1],[9,'3/25 比較早'],[13,'同月比日期'],[21.5,'5/6 過 3 天＝5/9']],
tryQ:'6 月 10 日和 6 月 3 日，哪天早？',tryA:[[33.5,'6 月 3 日',1]],
stage(t){if(t<17){[['3 月','25'],['4 月','2']].forEach(([m,d],i)=>{const x=400+i*480;sticker(()=>rr(x-150,700,300,340,26),'#fff',{border:12,lw:5});X.save();rr(x-150,700,300,90,26);X.fillStyle=i?BLU:RED;X.fill();X.restore();T(m,x,765,44,'#fff',{al:'center'});T(d,x,960,140,INK,{al:'center'})});if(t>8.5)tag(400,1110,'比較早',44,{sc:pop(t,8.7),bg:YEL,col:RED})}
 else{chips(300,880,[6,7,8,9],t,17.2,{gap:220,fs:60,r:80,hl:v=>v===9&&t>21});for(let i=0;i<3;i++){if(t>21+i)arrowA(300+i*220,790,520+i*220,790,RED,5,.6)}}}});

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
