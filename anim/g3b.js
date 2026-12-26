(window.ANIM_PACK=window.ANIM_PACK||{}).g3b=(()=>{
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
V={code:'1-1',unit:'分數的加減',title:'和 1 一樣大的分數',pal:0,stageTitle:'小熊的披薩派對',stageSub:'一整個披薩＝1',
D:43,TT:30,TE:37.5,
caps:[[0,'一整個披薩，','可以寫成分數嗎？'],[4.5,'平分成 4 片，','每片是 1/4 個。'],[10,'4 個 1/4 合起來，','就是 4/4。'],[16,'4/4 和 1 個披薩，','一樣大！'],[21,'蛋糕平分成 6 塊：','6/6＝1'],[30,'換你試試：','幾個 1/8 是 1？'],[37.5,'分子和分母一樣，','就是 1！']],
side:[[12,'4 個 1/4 是 4/4'],[17,'4/4＝1'],[25,'6/6＝1'],[27.5,'分子＝分母，就是 1',1]],
tryQ:'一條緞帶平分成 8 段，幾段合起來是 1 條？',
tryA:[[32,'1 段＝1/8'],[33.5,'8 段＝8/8'],[35,'8/8＝1',1]],
sfx:[[5.5,'click'],[6,'click'],[11,'run',4,.7],[22.5,'run',6,.35]],
deco(t){[0,1,2].forEach(i=>pie(1850+i*150,190,52,4,4-i,'#f6c66b',{crust:'#f2d9a0'}))},
stage(t){
 const k=t<21?0:sm((t-21)/1);const px=lerp(780,430,k),py=lerp(880,800,k),pr=lerp(230,150,k);
 critter(lerp(290,250,k),1120,1.35,'bear',t,t>16?'happy':'smile');
 const n=t<5.5?1:4;const lit=t<11?0:Math.min(4,Math.floor((t-11)/.7)+1);
 pie(px,py,pr,n,n===1?1:lit,'#f6c66b',{crust:'#f2d9a0',cols:i=>['#f6c66b','#f2b35a','#f6c66b','#f2b35a'][i]});
 if(n===1){X.fillStyle='#e8565f';[[-60,-40],[50,-70],[30,60],[-70,70],[90,20]].forEach(([a,b])=>{X.beginPath();X.arc(px+a*pr/230,py+b*pr/230,16*pr/230,0,7);X.fill()})}
 if(n===4&&t<21){for(let i=0;i<lit;i++){const a=-Math.PI/2+(i+.5)*Math.PI/2;const s=pop(t,11+i*.7);if(s>0){X.save();X.translate(px+Math.cos(a)*pr*.55,py+Math.sin(a)*pr*.55);X.scale(s,s);frac(0,0,1,4,44);X.restore()}}}
 if(t>=13.8&&t<21){const s=pop(t,13.8);X.save();X.translate(1180,760);X.scale(s,s);tag(0,0,'4 個 1/4',44);X.restore()}
 if(t>=16&&t<21){const s=pop(t,16);X.save();X.translate(1180,920);X.scale(s,s);tag(0,0,'4/4 ＝ 1',56,{bg:YEL,col:RED});X.restore()}
 if(t>=21){T('4/4＝1',px,py+pr+70,44,RED,{al:'center'});
  const lit2=t<22.5?0:Math.min(6,Math.floor((t-22.5)/.35)+1);const s=pop(t,21.4);
  X.save();X.translate(980,800);X.scale(s,s);pie(0,0,170,6,lit2,'#f7b6c2',{crust:'#fff4dc',cols:i=>i%2?'#f29aab':'#f7b6c2'});X.restore();
  if(t>25){const s2=pop(t,25);X.save();X.translate(980,1060);X.scale(s2,s2);tag(0,0,'6/6 ＝ 1',50,{bg:YEL,col:RED});X.restore()}}
},
tryDraw(t){}};

},
'1-2':()=>{
V={code:'1-2',unit:'分數的加減',title:'分數的加法',pal:1,stageTitle:'小兔吃巧克力',stageSub:'一條巧克力有 8 格',
D:44,TT:31,TE:38.5,
caps:[[0,'同分母的分數，','怎麼相加？'],[4.5,'巧克力有 8 格，','一格是 1/8 條。'],[8.5,'小兔先吃 2 格，','是 2/8 條。'],[12,'再吃 3 格，','是 3/8 條。'],[15.5,'一共吃了 5 格：','2/8＋3/8＝5/8'],[20,'用掉 3/7，剩 2/7，','原來有多少？'],[25,'合起來：','3/7＋2/7＝5/7'],[31,'換你試試：','1/6＋4/6＝？'],[38.5,'同分母相加，','分子加，分母不變！']],
side:[[17,'2/8＋3/8＝5/8'],[19,'分母不變，分子相加',1],[26.5,'用掉的＋剩下的＝原來']],
tryQ:'1/6＋4/6＝？　說說看你怎麼算。',
tryA:[[33,'分母都是 6'],[34.5,'分子 1＋4＝5'],[36,'＝5/6',1]],
sfx:[[9,'run',2,.3],[12.5,'run',3,.3],[22,'run',5,.2]],
deco(t){fbar(1780,150,440,70,8,5,'#8a5a3b',{cols:i=>i<2?'#f29aab':'#8fb3d9'})},
stage(t){critter(250,1110,1.35,'bunny',t,t>15.5&&t<20?'happy':'smile');
 const k=t<20?0:sm((t-20)/.9);
 // 巧克力
 X.save();X.globalAlpha=1-k*.0;const by=lerp(640,600,k),bh=lerp(160,110,k);
 const n1=t<8.5?0:Math.min(2,Math.floor((t-9)/.3)+1),n2=t<12?0:Math.min(3,Math.floor((t-12.5)/.3)+1);
 if(k<1){X.globalAlpha=1-k;fbar(480,by,880,bh,8,0,'#8a5a3b',{on:i=>true,cols:i=>i<n1?'#f29aab':(i>=2&&i<2+n2)?'#8fb3d9':'#8a5a3b'});
  if(n1>=2)bub(565,by-40,'2/8',9.6,t,'#c2456a');if(n2>=3)bub(785,by-40,'3/8',13.1,t,BLU);
  eq(820,1010,['2/8','＋','3/8','＝','5/8'],72,15.8,t,.45,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 if(t>=20){const s=sm((t-20.3)/.6);X.globalAlpha=s;T('一瓶牛奶',480,640,40,MUT);
  const lit=t<22?0:Math.min(5,Math.floor((t-22)/.2)+1);
  sticker(()=>rr(480,680,840,150,24),'#fff',{border:12,lw:5});
  const sw=120;for(let i=0;i<7;i++){if(i<lit){X.fillStyle=i<3?'#c9d9ee':'#8fb3d9';X.fillRect(480+i*sw+3,683,sw-6,144)}if(i<3&&lit>i){X.strokeStyle='#fff';X.lineWidth=5;X.beginPath();X.moveTo(480+i*sw+20,700);X.lineTo(480+i*sw+sw-20,810);X.stroke()}}
  X.strokeStyle=INK;X.lineWidth=4;for(let i=1;i<7;i++){X.beginPath();X.moveTo(480+i*sw,680);X.lineTo(480+i*sw,830);X.stroke()}rr(480,680,840,150,24);X.lineWidth=5;X.stroke();
  if(t>23)tag(660,880,'用掉 3/7',36,{sc:pop(t,23)});if(t>24)tag(1020,880,'剩下 2/7',36,{sc:pop(t,24),col:BLU});
  eq(900,1080,['3/7','＋','2/7','＝','5/7'],72,25.3,t,.45,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 X.restore()}};

},
'1-3':()=>{
V={code:'1-3',unit:'分數的加減',title:'分數的減法',pal:2,stageTitle:'小貓的果汁',stageSub:'一瓶果汁平分成 8 杯',
D:43,TT:30,TE:37.5,
caps:[[0,'同分母的分數，','怎麼相減？'],[4.5,'果汁有 7/8 瓶，','喝掉 3/8 瓶。'],[9.5,'7 格拿走 3 格，','剩下 4 格。'],[13.5,'列式：','7/8－3/8＝4/8'],[17,'1 條緞帶用掉 2/5，','剩多少？'],[21.5,'1 條先換成','5/5 條！'],[25,'5/5－2/5＝3/5，','剩 3/5 條。'],[30,'換你試試：','哥哥多幾條？'],[37.5,'整數 1 先換成','同分母的分數！']],
side:[[14.5,'7/8－3/8＝4/8'],[16,'分母不變，分子相減',1],[22.5,'1＝5/5'],[26,'5/5－2/5＝3/5']],
tryQ:'哥哥有 5/9 條緞帶，弟弟有 2/9 條，哥哥比弟弟多幾條？',
tryA:[[32,'5/9－2/9'],[33.5,'分子 5－2＝3'],[35,'多 3/9 條',1]],
sfx:[[10,'run',3,.35]],
deco(t){[0,1,2,3].forEach(i=>{X.save();X.translate(1820+i*110,190);sticker(()=>rr(-30,-50,60,100,16),i<3?'#f6a33c':'#fff',{border:12,lw:5});X.restore()})},
stage(t){critter(250,1110,1.35,'cat',t,t>13.5&&t<17?'happy':'smile');
 const k=sm((t-17)/.8);
 if(k<1){X.globalAlpha=1-k;const gone=t<10?0:Math.min(3,Math.floor((t-10)/.35)+1);
  for(let i=0;i<8;i++){const x=470+i*112,y=600;const full=i<7;const g=i>=4&&i<4+gone&&i<7;const lift=g?sm((t-10-(i-4)*.35)/.4)*-40:0;
   X.save();X.globalAlpha=(1-k)*(g?.35:1);sticker(()=>rr(x,y+lift,86,190,22),'#fff',{border:12,lw:5});if(full){X.save();rr(x,y+lift,86,190,22);X.clip();X.fillStyle='#f6a33c';X.fillRect(x,y+lift+30,86,160);X.restore();rr(x,y+lift,86,190,22);X.strokeStyle=INK;X.lineWidth=5;X.stroke()}X.restore()}
  if(t>5)tag(800,860,'7/8 瓶',38,{sc:pop(t,5)});if(t>10.8)tag(1120,860,'喝掉 3/8',38,{sc:pop(t,10.8),col:RED});
  eq(860,1060,['7/8','－','3/8','＝','4/8'],72,13.8,t,.45,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 if(t>=17){X.globalAlpha=sm((t-17.3)/.6);
  const cut=t<21.5?0:1;fbar(480,640,900,120,5,5,'#f27a8a',{cols:i=>(t>22.8&&i<2)?'#f6d0d6':'#f27a8a'});
  if(t<21.5)T('1 條',930,725,56,'#fff',{al:'center',st:10,sc:INK});
  if(t>21.5)for(let i=0;i<5;i++){const s=pop(t,21.5+i*.12);if(s>0){X.save();X.translate(570+i*180,840);X.scale(s,s);frac(0,0,1,5,40);X.restore()}}
  if(t>22.8)tag(660,590,'用掉 2/5',36,{sc:pop(t,22.8),col:RED});
  eq(930,1080,['5/5','－','2/5','＝','3/5'],72,25.2,t,.45,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
}};

},
'2-1':()=>{
V={code:'2-1',unit:'除法',title:'二位數除以一位數',pal:3,stageTitle:'熊貓分竹筍',stageSub:'1 條＝10 根，1 個＝1 根',
D:44,TT:31,TE:38.5,
caps:[[0,'72 根竹筍分給 3 隻，','每隻幾根？'],[4.5,'先分十位：','7 條十，每隻 2 條。'],[9.5,'剩 1 條十，','換成 10 個一！'],[13,'10＋2＝12 個一，','每隻 4 個。'],[18,'72÷3＝24，','每隻 24 根。'],[21.5,'分不完怎麼辦？','59÷4＝？'],[26,'59÷4＝14 餘 3，','餘數要比 4 小！'],[31,'換你試試：','85÷6＝？'],[38.5,'從十位除起，','剩的換成個位再分！']],
side:[[10.5,'十位剩下的，換成個位'],[18.5,'72÷3＝24'],[27,'59÷4＝14 餘 3'],[29,'餘數＜除數',1]],
tryQ:'85÷6＝？　用直式算算看。',
tryA:[[33,'8÷6＝1 餘 2'],[34.5,'25÷6＝4 餘 1'],[36,'14 餘 1',1]],
sfx:[[6,'run',6,.4],[10.5,'pop'],[14,'run',12,.25]],
deco(t){blk('t',1820,90,.9,'#9ad08a');blk('t',1860,90,.9,'#9ad08a');for(let i=0;i<3;i++)blk('o',1920+i*28,268,.9,'#9ad08a');critter(2180,200,.8,'panda',t,'smile')},
stage(t){const G='#9ad08a';const k=sm((t-21.5)/.8);
 if(k<1){X.globalAlpha=1-k;
  [250,500,750].forEach((px,j)=>{plate(px,1150,210)});
  for(let i=0;i<7;i++){let x=160+i*36,y=600;if(i<6){const p=sm((t-6-i*.4)/.6);const pl=i%3,sl=Math.floor(i/3);x=lerp(x,[250,500,750][pl]-60+sl*30,p);y=lerp(y,920,p)}
   if(i===6&&t>10.5)continue;blk('t',x,y,.9,G)}
  if(t>10.5){for(let i=0;i<10;i++){const s=pop(t,10.5+i*.04);if(s<=0)continue;}}
  const cubes=t<10.5?2:12;for(let i=0;i<cubes;i++){let x=420+i*30,y=600+(i<2?0:0);if(t<10.5){x=420+i*30}else{x=400+i*30;if(i>=2){const s=pop(t,10.5+(i-2)*.04);if(s<=0)continue}}
   if(t>14){const p=sm((t-14-i*.25)/.4);const pl=i%3,sl=Math.floor(i/3);x=lerp(x,[250,500,750][pl]+10+(sl%2)*26,p);y=lerp(y,1060+Math.floor(sl/2)*26-26,p)}blk('o',x,y,.9,G)}
  if(t>10.5&&t<14)tag(560,730,'1 條＝10 個',34,{sc:pop(t,10.5)});
  ldiv(1080,620,72,72,3,t,6,8);
  if(t>18.5)tag(1150,1180,'每隻 24 根',40,{sc:pop(t,18.5),bg:YEL,col:RED});
  X.globalAlpha=1}
 if(t>=21.5){X.globalAlpha=sm((t-21.8)/.5);critter(330,1080,1.3,'panda',t,t>26?'happy':'think');
  ldiv(700,640,80,59,4,t,23,2.2);
  if(t>26.5){tag(1130,1140,'餘 3＜4',44,{sc:pop(t,26.5),bg:YEL,col:RED})}X.globalAlpha=1}
}};

},
'2-2':()=>{
V={code:'2-2',unit:'除法',title:'三位數除以一位數',pal:0,stageTitle:'小豬的直式教室',stageSub:'從最高位開始除',
D:44,TT:31,TE:38.5,
caps:[[0,'三位數除以一位數，','從哪一位開始？'],[4.5,'846÷3：','百位 8÷3 商 2。'],[8.5,'剩 2 個百換成十，','24÷3＝8'],[12.5,'最後 6÷3＝2，','答案是 282。'],[16,'245÷7：','百位 2 不夠除！'],[20,'看 24 個十，','商從十位開始。'],[24.5,'618÷3：十位不夠除，','商寫 0！'],[31,'換你試試：','824÷4＝？'],[38.5,'不夠除的那一位，','商要記得寫 0！']],
side:[[13,'846÷3＝282'],[22,'百位不夠除，商從十位寫'],[27.5,'618÷3＝206'],[29,'不夠除，商寫 0',1]],
tryQ:'824÷4＝？　小心中間那一位！',
tryA:[[32.5,'8÷4＝2'],[33.8,'2÷4 不夠，商 0'],[35,'24÷4＝6'],[36.2,'206',1]],
sfx:[],
deco(t){critter(2200,200,.8,'pig',t,'smile');T('÷',1900,250,120,MUT,{al:'center'})},
stage(t){
 ldiv(240,640,52,846,3,t,5,4);
 X.globalAlpha=t<16?0:sm((t-16)/.5);if(t>=16){ldiv(720,640,52,245,7,t,20.5,2.2);if(t<20.5&&t>16.5){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(746,618,34,0,7);X.stroke()}}
 X.globalAlpha=t<24.5?0:sm((t-24.5)/.5);if(t>=24.5){ldiv(1170,640,52,618,3,t,25,1.4);if(t>27.4){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(1170+52*1.5,598,32,0,7);X.stroke()}}
 X.globalAlpha=1;if(t>13)tag(340,1215,'282',44,{sc:pop(t,13),bg:YEL,col:RED});if(t>23)tag(830,1215,'35',44,{sc:pop(t,23),bg:YEL,col:RED});if(t>28)tag(1280,1215,'206',44,{sc:pop(t,28),bg:YEL,col:RED});
}};

},
'2-3':()=>{
V={code:'2-3',unit:'除法',title:'加與除的兩步驟',pal:1,stageTitle:'小豬分貼紙',stageSub:'先想：要先合起來，還是先平分？',
D:45,TT:32,TE:39.5,
caps:[[0,'兩步驟的問題，','先算哪一步？'],[4.5,'哥哥 28 張、弟弟 20 張，','合起來平分給 4 人。'],[9.5,'先合起來：','28＋20＝48'],[13,'再平分：','48÷4＝12'],[16.5,'併成一個算式：','(28＋20)÷4＝12'],[21,'36 顆糖平分 4 人，','每人再多 5 顆？'],[25.5,'先平分 36÷4＝9，','再加 9＋5＝14'],[32,'換你試試：','先算哪一步？'],[39.5,'先算的部分，','用括號括起來！']],
side:[[11,'28＋20＝48'],[14,'48÷4＝12'],[17.5,'(28＋20)÷4＝12',1],[27,'36÷4＋5＝14']],
tryQ:'一盒 24 塊餅乾，又買了 1 盒 24 塊，平分給 6 人，每人幾塊？',
tryA:[[34,'24＋24＝48'],[35.5,'48÷6＝8'],[37,'每人 8 塊',1]],
sfx:[[10,'whoosh'],[13.5,'run',4,.25]],
deco(t){critter(2200,200,.8,'pig',t,'happy');[0,1,2].forEach(i=>obj('star'===0?'':'heart',1820+i*100,190,1.2,{c:['#f27a8a','#ffd84d','#8fb3d9'][i]}))},
stage(t){const k=sm((t-21)/.8);
 if(k<1){X.globalAlpha=1-k;
  const m=sm((t-10)/.8);
  bag(lerp(320,560,m),780,1,'28',undefined,t<13.2?1:1-sm((t-13.2)/.3));bag(lerp(800,560,m),780,1,'20','#bfe3f5',t<10?1:0);
  if(t>10.6&&t<13.5)bag(560,780,1.25,'48','#f6d58a',pop(t,10.6));
  if(t<10){T('哥哥',320,630,36,MUT,{al:'center',w:700});T('弟弟',800,630,36,MUT,{al:'center',w:700})}
  if(t>13.3)[0,1,2,3].forEach(i=>bag(260+i*200,800,.7,'12','#fde1c4',pop(t,13.5+i*.25)));
  eq(700,1050,['28','＋','20','＝','48'],60,9.8,t,.3,{al:'center'});eq(700,1140,['48','÷','4','＝','12'],60,13.2,t,.3,{al:'center',col:i=>i===4?RED:INK});
  if(t>16.5){const s=pop(t,16.5);X.save();X.translate(1180,900);X.scale(s,s);tag(0,0,'(28＋20)÷4',44,{bg:YEL});X.restore()}
  X.globalAlpha=1}
 if(t>=21){X.globalAlpha=sm((t-21.3)/.5);critter(250,1100,1.2,'pig',t,'smile');
  [0,1,2,3].forEach(i=>{const x=520+i*220;plate(x,920,190);const n=t<22.5?0:9;objGrid('candy',x,840,n,3,40,.6,{c:['#f7b6c2','#bfe3f5','#ffd84d','#c9e7b5'][i]});
   if(t>26.5){const s=pop(t,26.5+i*.2);if(s>0){X.save();X.translate(x,690);X.scale(s,s);tag(0,0,'＋5',36,{col:RED});X.restore()}}});
  eq(850,1140,['36','÷','4','＋','5','＝','14'],64,25.8,t,.35,{al:'center',col:i=>i===6?RED:INK});X.globalAlpha=1}
}};

},
'2-4':()=>{
V={code:'2-4',unit:'除法',title:'減與除的兩步驟',pal:2,stageTitle:'狐狸的彈珠',stageSub:'先拿走，再平分',
D:45,TT:32,TE:39.5,
caps:[[0,'先減再除，','怎麼列式？'],[4.5,'50 顆彈珠，','先拿走 2 顆。'],[9,'剩下 48 顆，','平分給 6 人。'],[13.5,'48÷6＝8，','每人 8 顆。'],[17,'併式：','(50－2)÷6＝8'],[21,'姐姐 63 元，妹妹 39 元，','多的錢分 4 天存？'],[26,'先比：63－39＝24，','再分：24÷4＝6'],[32,'換你試試：','先減還是先除？'],[39.5,'要先減的，','記得加括號！']],
side:[[10,'50－2＝48'],[14,'48÷6＝8'],[17.5,'(50－2)÷6＝8',1],[27.5,'(63－39)÷4＝6']],
tryQ:'有 75 張色紙，用掉 3 張，剩下的平分給 8 組，每組幾張？',
tryA:[[34,'75－3＝72'],[35.5,'72÷8＝9'],[37,'每組 9 張',1]],
sfx:[[5,'pop'],[9.5,'run',6,.3]],
deco(t){critter(2200,200,.8,'fox',t,'smile');[0,1,2,3].forEach(i=>obj('ball',1820+i*80,200,1,{c:['#8fb3d9','#f7b6c2','#9ad08a','#ffd84d'][i]}))},
stage(t){const k=sm((t-21)/.8);
 if(k<1){X.globalAlpha=1-k;critter(240,1100,1.2,'fox',t,t>13.5?'happy':'smile');
  // 50 顆：5 排 10 顆
  for(let i=0;i<50;i++){let x=480+(i%10)*56,y=600+Math.floor(i/10)*56;const c=['#8fb3d9','#f7b6c2','#9ad08a','#ffd84d','#c9a7e8'][Math.floor(i/10)];
   if(i>=48){const p=sm((t-5-(i-48)*.3)/.6);x=lerp(x,1300,p);y=lerp(y,560,p);if(p>=1)continue}
   if(t>9.5&&i<48){const g=i%6,p=sm((t-9.5-Math.floor(i/6)*.3)/.5);const gx=480+g*150,gy=1010+Math.floor(i/6)%4*0;x=lerp(x,gx+((Math.floor(i/6))%4-1.5)*30,p);y=lerp(y,gy+(Math.floor(i/24))*34,p)}
   obj('dot',x,y,.8,{c})}
  if(t>9.5)for(let g=0;g<6;g++)if(t>12.5){} 
  if(t>5.5&&t<9.5)tag(1250,660,'拿走 2 顆',34,{sc:pop(t,5.5),col:RED});
  if(t>13.5)tag(1200,900,'每人 8 顆',40,{sc:pop(t,13.5),bg:YEL,col:RED});
  eq(1180,1180,['(50－2)','÷','6','＝','8'],52,17.2,t,.3,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 if(t>=21){X.globalAlpha=sm((t-21.3)/.5);
  critter(260,840,1,'fox',t,'smile');critter(260,1130,.9,'cat',t,'smile',{ph:1});
  const u=12;sticker(()=>rr(420,780,63*u,90,20),'#f6c66b',{border:12,lw:5});T('63 元',420+63*u/2,840,40,INK,{al:'center'});
  sticker(()=>rr(420,1070,39*u,90,20),'#bfe3f5',{border:12,lw:5});T('39 元',420+39*u/2,1130,40,INK,{al:'center'});
  if(t>26){const p=sm((t-26)/.6);X.save();X.globalAlpha*=p;rr(420+39*u,950,24*u,90,20);X.fillStyle='#f27a8a';X.fill();T('多 24 元',420+51*u,1010,36,'#fff',{al:'center'});X.restore();
   X.setLineDash([10,10]);X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.moveTo(420+39*u,760);X.lineTo(420+39*u,1170);X.stroke();X.setLineDash([])}
  if(t>28)[0,1,2,3].forEach(i=>{const s=pop(t,28+i*.2);if(s>0)tag(470+i*72*1.7,1240,'6',36,{sc:s})});
  X.globalAlpha=1}
}};

},
'3-1':()=>{
V={code:'3-1',unit:'尋找規律',title:'圖形的規律',pal:3,stageTitle:'小雞排圖形',stageSub:'找出重複的一組',
D:43,TT:30,TE:37.5,
caps:[[0,'圖形排成一排，','藏著什麼規律？'],[4.5,'圓、三角、方形，','3 個一組重複。'],[9.5,'第 14 個是什麼？','14÷3＝4 餘 2'],[14,'餘 2 是一組的第 2 個：','三角形！'],[18.5,'這次越來越多：','1、3、5…'],[23,'每次多 2 個，','第 5 個是 9 個。']
,[30,'換你試試：','第 20 個是什麼？'],[37.5,'找出一組或每次多幾個，','就能往下推！']],
side:[[7,'3 個一組重複'],[15,'看餘數找位置',1],[24,'每次多 2 個']],
tryQ:'星星、愛心、愛心，3 個一組重複排下去，第 20 個是什麼？',
tryA:[[32,'20÷3＝6 餘 2'],[33.5,'一組的第 2 個'],[35,'愛心',1]],
sfx:[[4.6,'run',13,.25],[19,'run',4,.6]],
deco(t){['ci','tri','sq'].forEach((k,i)=>obj(k,1820+i*100,190,1,{c:['#f7b6c2','#ffd84d','#8fb3d9'][i]}));critter(2200,200,.8,'chick',t,'smile')},
stage(t){const K=['ci','tri','sq'],CC=['#f7b6c2','#ffd84d','#8fb3d9'];const f=sm((t-18.5)/.8);
 if(f<1){X.globalAlpha=1-f;critter(250,1110,1.3,'chick',t,t>14?'happy':'think');
  const n=t<4.5?0:Math.min(13,Math.floor((t-4.5)/.25)+1);
  for(let g=0;g<5;g++){const a=sm((t-6.5-g*.2)/.4);if(a>0&&g*3<n){X.save();X.globalAlpha=(1-f)*a*.7;rr(150+g*3*86,620,3*86-12,120,30);X.fillStyle='#fff';X.fill();X.restore()}}
  for(let i=0;i<14;i++){const x=186+i*86;if(i<n)obj(K[i%3],x,680,.95,{c:CC[i%3]});T(String(i+1),x,780,26,MUT,{al:'center',w:700})}
  if(t>9.5&&t<14){tag(186+13*86,680,'?',48,{sc:pop(t,9.5),col:RED})}
  if(t>=14){const s=pop(t,14);X.save();X.translate(186+13*86,680);X.scale(s*1.3,s*1.3);obj('tri',0,0,1,{c:'#ffd84d'});X.restore();X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(186+13*86,680,56,0,7);X.stroke()}
  eq(830,980,['14','÷','3','＝','4','餘','2'],64,10,t,.3,{al:'center',col:i=>i===6?RED:INK});
  if(t>12)T('4 組滿了，再數 2 個',830,1080,40,MUT,{al:'center',w:700});X.globalAlpha=1}
 if(t>=18.5){X.globalAlpha=sm((t-18.8)/.5);const u=46;
  [[1,230],[2,470],[3,760],[4,1100]].forEach(([k,x],j)=>{if(t<19+j*.6)return;const s=pop(t,19+j*.6);X.save();X.translate(x,1000);X.scale(s,s);
   const cells=[[0,0]];for(let i=1;i<k;i++){cells.push([0,-i]);cells.push([i,0])}cells.forEach(([a,b])=>sticker(()=>rr(a*u-u/2,b*u-u/2,u-6,u-6,8),'#9ad08a',{border:8,lw:4}));X.restore();
   T(`第 ${k} 個`,x+40,1100,34,MUT,{al:'center',w:700});tag(x+40,1170,`${2*k-1} 個`,34,{sc:pop(t,19.4+j*.6)})});
  if(t>23){tag(1330,760,'第 5 個：9 個',40,{sc:pop(t,23),bg:YEL,col:RED})}
  if(t>21)T('＋2',350,880,40,RED,{al:'center'}),T('＋2',615,880,40,RED,{al:'center'}),T('＋2',930,880,40,RED,{al:'center'});
  X.globalAlpha=1}
}};

},
'3-2':()=>{
V={code:'3-2',unit:'尋找規律',title:'數字的規律',pal:0,stageTitle:'小鼠的數字表',stageSub:'單數、雙數和跳著數',
D:44,TT:31,TE:38.5,
caps:[[0,'數字排一排，','有什麼規律？'],[4.5,'1、3、5、7…','是單數。'],[8.5,'2、4、6、8…','是雙數。'],[12.5,'個位是 0、2、4、6、8，','就是雙數！'],[16.5,'5、10、15…','每次多 5。'],[20.5,'每排 4 個座位，','23 號在哪？'],[25,'23÷4＝5 餘 3，','第 6 排第 3 個！'],[31,'換你試試：','40 號在哪？'],[38.5,'看商和餘數，','就知道在哪裡！']],
side:[[6,'單數：1、3、5、7、9…'],[10,'雙數：2、4、6、8、10…'],[13.5,'看個位就知道單雙',1],[26,'餘 3 → 下一排第 3 個']],
tryQ:'電影院每排 6 個座位，照順序編號，第 40 號坐在第幾排第幾個？',
tryA:[[33,'40÷6＝6 餘 4'],[34.5,'前 6 排坐滿'],[36,'第 7 排第 4 個',1]],
sfx:[[4.6,'run',15,.18],[8.6,'run',15,.18],[16.6,'run',6,.3],[21,'run',23,.08]],
deco(t){['1','2','3','4'].forEach((s,i)=>tag(1820+i*90,190,s,40,{bg:i%2?'#bfe3f5':'#f7b6c2'}));critter(2200,200,.8,'mouse',t,'smile')},
stage(t){const f=sm((t-20.5)/.8);
 if(f<1){X.globalAlpha=1-f;
  for(let i=1;i<=30;i++){const c=(i-1)%10,r=Math.floor((i-1)/10);const x=170+c*118,y=600+r*118;const odd=i%2===1;
   let col='#fff';if(odd&&t>4.5+(i-1)/2*.18)col='#f7b6c2';if(!odd&&t>8.5+(i/2-1)*.18)col='#bfe3f5';
   X.save();rr(x,y,100,100,22);X.fillStyle=col;X.fill();X.restore();T(String(i),x+50,y+66,44,INK,{al:'center'});
   if(i%5===0&&t>16.5+(i/5-1)*.3){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.arc(x+50,y+50,56,0,7);X.stroke()}}
  if(t>12.5){X.save();X.globalAlpha=(1-f)*sm((t-12.5)/.4);X.strokeStyle=BLU;X.lineWidth=6;rr(1118,590,110,354,30);X.stroke();X.restore();tag(1200,1060,'個位 0',36,{sc:pop(t,12.8),col:BLU})}
  critter(250,1150,.0001,'mouse',t);X.globalAlpha=1}
 if(t>=20.5){X.globalAlpha=sm((t-20.8)/.5);critter(240,1100,1.2,'mouse',t,t>25?'happy':'think');
  T('銀幕',740,620,34,MUT,{al:'center',w:700});X.save();rr(560,640,360,20,10);X.fillStyle='#d9d4e6';X.fill();X.restore();
  const shown=t<21?0:Math.min(24,Math.floor((t-21)/.08)+1);
  for(let i=1;i<=24;i++){const r=Math.floor((i-1)/4),c=(i-1)%4;const x=540+c*104,y=690+r*86;if(i>shown)continue;const hot=i===23&&t>25;
   X.save();rr(x,y,90,72,18);X.fillStyle=hot?YEL:(r===5?'#fde1c4':'#fff');X.fill();X.restore();T(String(i),x+45,y+50,34,hot?RED:INK,{al:'center'})}
  for(let r=0;r<6;r++)if(t>21.5)T(`第 ${r+1} 排`,965,690+r*86+48,30,MUT,{w:700});
  eq(1290,800,['23','÷','4','＝','5','餘','3'],46,25.2,t,.25,{al:'center',col:i=>i===6?RED:INK});X.globalAlpha=1}
}};

},
'3-3':()=>{
V={code:'3-3',unit:'尋找規律',title:'數形規律的應用',pal:1,stageTitle:'貓頭鷹的派對桌',stageSub:'方桌一張張併成一排',
D:43,TT:30,TE:37.5,
caps:[[0,'方桌併起來，','能坐幾人？'],[4.5,'1 張坐 4 人，','2 張坐 6 人。'],[9,'3 張坐 8 人：','每多 1 張多 2 人。'],[13.5,'畫成表格，','關係更清楚！'],[18,'上下各一排，','兩端再加 2 人。'],[23,'10 張桌子：','10×2＋2＝22 人'],[30,'換你試試：','坐 30 人要幾張？'],[37.5,'畫表格找關係，','大數字也不怕！']],
side:[[10,'每多 1 張，多 2 人'],[19,'人數＝桌數×2＋2',1],[24,'10 張：22 人']],
tryQ:'同樣併桌，要坐 30 人，需要幾張桌子？',
tryA:[[32,'30－2＝28'],[33.5,'28÷2＝14'],[35,'14 張',1]],
sfx:[[4.6,'pop'],[6.6,'pop'],[9.1,'pop'],[14,'run',5,.4]],
deco(t){[0,1,2].forEach(i=>sticker(()=>rr(1800+i*90,150,80,80,10),'#c98b52',{border:10,lw:4}));critter(2200,200,.8,'owl',t,'smile')},
stage(t){const k=t<6.5?1:t<9?2:t<18?3:t<23?4:4;const u=110,x0=640-k*u/2+60,y0=650;
 critter(1300,1110,1.1,'owl',t,t>23?'happy':'smile');
 if(t>=4.5){for(let i=0;i<k;i++){const s=pop(t,[4.5,6.5,9,18][i]);X.save();X.translate(x0+i*u+u/2,y0+u/2);X.scale(s,s);sticker(()=>rr(-u/2+3,-u/2+3,u-6,u-6,12),'#c98b52',{border:10,lw:5});X.restore()}
  const seats=[];for(let i=0;i<k;i++){seats.push([x0+i*u+u/2,y0-38,0]);seats.push([x0+i*u+u/2,y0+u+38,0])}seats.push([x0-38,y0+u/2,1]);seats.push([x0+k*u+38,y0+u/2,1]);
  seats.forEach(([x,y,e])=>{sticker(()=>{X.beginPath();X.arc(x,y,24,0,7)},e?'#f27a8a':'#8fb3d9',{border:8,lw:4})});
  tag(x0+k*u/2,y0+u+120,`${k} 張：${2*k+2} 人`,38,{sc:1})}
 if(t>18)T('上下 '+k+'×2，兩端＋2',1180,700,34,RED,{al:'center'});
 if(t>13.5){const cols=['桌數',1,2,3,4,'…',10],ppl=['人數',4,6,8,10,'…',22];const vis=i=>i===0?sm((t-13.6)/.4):sm((t-14-(i-1)*.4)/.3);
  const cw=[150,110,110,110,110,90,130];[cols,ppl].forEach((row,r)=>{let cx=180;row.forEach((c,j)=>{const v=j===0?sm((t-13.6)/.4):sm((t-14-(j-1)*.4)/.3);if(j===6)return cx+=cw[j];if(v<=0){cx+=cw[j];return}X.save();X.globalAlpha=v;rr(cx,1000+r*100,cw[j]-10,88,20);X.fillStyle=j===0?'#3b3552':'#fff';X.fill();T(String(c),cx+(cw[j]-10)/2,1000+r*100+58,38,j===0?'#fff':INK,{al:'center'});X.restore();cx+=cw[j]})});
  if(t>23){const s=pop(t,23);X.save();X.translate(180+cw.slice(0,6).reduce((a,b)=>a+b,0)+60,1094);X.scale(s,s);rr(-60,-94,120,188,20);X.fillStyle=YEL;X.fill();T('10',0,-34,38,INK,{al:'center'});T('22',0,64,38,RED,{al:'center'});X.restore()}}
}};

},
'4-1':()=>{
const L1=[0,100,200,300,400,500,600,700,800,900].map(v=>[v,String(v)]);
V={code:'4-1',unit:'公斤和公克',title:'認識 1 公斤秤',pal:2,stageTitle:'熊熊雜貨店',stageSub:'1 公斤＝1000 公克',
D:43,TT:30,TE:37.5,
caps:[[0,'1 公斤秤，','怎麼看？'],[4.5,'最多秤 1 公斤，','也就是 1000 公克。'],[9,'0 到 100 有 2 大格，','1 大格 50 公克。'],[13.5,'1 大格分 10 小格，','1 小格 5 公克。'],[18,'過 300 又 4 小格：','300＋20＝320 公克'],[23.5,'秤東西以前，','指針要先對準 0！'],[30,'換你試試：','這是幾公克？'],[37.5,'先找前面的數字，','再數幾小格！']],
side:[[6,'1 公斤＝1000 公克'],[10.5,'1 大格＝50 公克'],[15,'1 小格＝5 公克',1],[24.5,'先歸零再秤']],
tryQ:'指針比 600 多 3 大格又 2 小格，是幾公克？',
tryA:[[32,'3 大格＝150'],[33.5,'2 小格＝10'],[35,'760 公克',1]],
sfx:[[5,'whoosh'],[19,'pop'],[24,'whoosh']],
deco(t){critter(2200,200,.8,'bear',t,'smile');obj('apple',1900,200,1.2);obj('egg',2010,200,1.3)},
stage(t){const cx=600,cy=950,r=235;
 let g=0;if(t>4.5&&t<8.5)g=1000*Math.sin(sm((t-4.5)/3.5)*Math.PI)*.999;if(t>=18&&t<23.5)g=320*sm((t-18.6)/.8);if(t>=23.5)g=320*(1-sm((t-24)/.8));
 if(t>=18&&t<24.5){const s=pop(t,18.2);X.save();X.translate(cx,cy-r*1.38-40);X.scale(s,s);obj('apple',0,0,1.6);X.restore()}
 dial(cx,cy,r,1000,g,{small:5,big:50,lab:100,labels:L1,unit:'公克',body:'#f2b36b'});
 if(t>9&&t<18){const p=sm((t-9)/.5);X.save();X.globalAlpha=p*.35;X.fillStyle=YEL;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r*.95,-Math.PI/2,-Math.PI/2+(t<13.5?.1:.05)*2*Math.PI);X.closePath();X.fill();X.restore()}
 critter(1250,1130,1.1,'bear',t,t>19?'happy':'smile');
 if(t>9)tag(1150,700,'1 大格＝50 公克',40,{sc:pop(t,9.5)});if(t>13.5)tag(1150,810,'1 小格＝5 公克',40,{sc:pop(t,14),bg:YEL,col:RED});
 if(t>18.5)eq(1130,930,['300','＋','5×4','＝','320'],48,19,t,.3,{al:'center',col:i=>i===4?RED:INK});
 if(t>23.5)tag(cx,cy-r*1.7+10,'先對準 0',36,{sc:pop(t,24.5),col:RED});
}};

},
'4-2':()=>{
const L3=[[0,'0'],[1000,'1kg'],[2000,'2kg']];
V={code:'4-2',unit:'公斤和公克',title:'認識 3 公斤秤',pal:3,stageTitle:'小豬的水果攤',stageSub:'超過 1 公斤，用 3 公斤秤',
D:43,TT:30,TE:37.5,
caps:[[0,'東西比 1 公斤重，','用 3 公斤秤！'],[4.5,'1 大格 100 公克，','1 小格 10 公克。'],[9.5,'指針過了 1 公斤，','再多 3 大格。'],[13.5,'1 公斤 300 公克，','＝1300 公克'],[18,'過 2 公斤 4 大格 5 小格：','2 公斤 450 公克'],[23,'畫出 1600 公克：','1 公斤再過 6 大格'],[30,'換你試試：','這是幾公克？'],[37.5,'先看幾公斤，','再數大格、小格！']],
side:[[5.5,'1 大格 100，1 小格 10'],[14.5,'1 公斤 300 公克＝1300 公克'],[19.5,'2 公斤 450 公克＝2450 公克'],[25,'1600＝1 公斤 600 公克',1]],
tryQ:'指針比 2 公斤多 6 小格，是幾公克？',
tryA:[[32,'6 小格＝60 公克'],[33.5,'2000＋60'],[35,'2060 公克',1]],
sfx:[[10,'whoosh'],[18.3,'whoosh'],[23.5,'whoosh']],
deco(t){critter(2200,200,.8,'pig',t,'smile');obj('orange',1900,200,1.2);obj('apple',2010,200,1.2)},
stage(t){const cx=600,cy=950,r=235;let g=0;
 if(t>9.5)g=1300*sm((t-9.8)/.9);if(t>18)g=lerp(1300,2450,sm((t-18.3)/.9));if(t>23)g=lerp(2450,1600,sm((t-23.5)/.9));
 const fruit=t<9.5?0:t<18?1:t<23?2:3;
 if(fruit===1||fruit===2){X.save();X.translate(cx,cy-r*1.38-36);for(let i=0;i<(fruit===1?3:5);i++)obj('orange',(i-(fruit===1?1:2))*56,0,1.1);X.restore()}
 if(fruit===3){X.save();X.translate(cx,cy-r*1.38-36);for(let i=0;i<4;i++)obj('apple',(i-1.5)*58,0,1.1);X.restore()}
 dial(cx,cy,r,3000,g,{small:10,big:100,lab:500,labels:L3,unit:'公克',body:'#8fb3d9',lfs:.15});
 if(t>4.5&&t<9.5){const p=sm((t-4.5)/.5);X.save();X.globalAlpha=p*.35;X.fillStyle=YEL;X.beginPath();X.moveTo(cx,cy);X.arc(cx,cy,r*.95,-Math.PI/2,-Math.PI/2+100/3000*2*Math.PI);X.closePath();X.fill();X.restore()}
 critter(1250,1130,1.1,'pig',t,t>13.5?'happy':'smile');
 if(t>4.5)tag(1150,690,'1 大格＝100 公克',38,{sc:pop(t,5)});if(t>5.5)tag(1150,790,'1 小格＝10 公克',38,{sc:pop(t,5.8)});
 if(t>13.5&&t<18)tag(1110,930,'1300 公克',48,{sc:pop(t,13.8),bg:YEL,col:RED});
 if(t>=18&&t<23)tag(1110,930,'2450 公克',48,{sc:pop(t,19),bg:YEL,col:RED});
 if(t>=23)tag(1110,930,'1600 公克',48,{sc:pop(t,24),bg:YEL,col:RED});
}};

},
'4-3':()=>{
V={code:'4-3',unit:'公斤和公克',title:'重量的量感與估測',pal:0,stageTitle:'熊熊的重量猜猜看',stageSub:'記住幾個參考重量',
D:43,TT:30,TE:37.5,
caps:[[0,'這些東西大約多重？','和熟悉的東西比！'],[4.5,'一顆雞蛋，','約 50 公克。'],[8,'一本課本，','約 300 公克。'],[11.5,'1 公升的水，','約 1 公斤。'],[15,'一顆西瓜，','約 4 公斤。'],[18.5,'1 公斤鹽和 1 公斤棉花，','一樣重！'],[24,'估 2 公斤，秤出 2 公斤 350 公克：','差 350 公克。'],[30,'換你試試：','5 顆蘋果多重？'],[37.5,'先估再秤，','量感越來越準！']],
side:[[5,'雞蛋約 50 公克'],[8.5,'課本約 300 公克'],[12,'1 公升水約 1 公斤'],[20,'都是 1 公斤就一樣重',1]],
tryQ:'一顆蘋果約重 200 公克，5 顆大約幾公克？也就是幾公斤？',
tryA:[[32,'200×5＝1000'],[33.5,'1000 公克'],[35,'＝1 公斤',1]],
sfx:[[4.6,'pop'],[8.1,'pop'],[11.6,'pop'],[15.1,'pop'],[19.5,'click']],
deco(t){critter(2200,200,.8,'bear',t,'smile');obj('egg',1880,200,1.3);obj('book',1990,200,1.2)},
stage(t){const f=sm((t-18.5)/.7);
 if(f<1){X.globalAlpha=1-f;const items=[[4.5,'egg','50 公克'],[8,'book','300 公克'],[11.5,'bottle','1 公斤'],[15,'melon','4 公斤']];
  items.forEach(([t0,k,w],i)=>{const x=280+i*300,y=820,s=pop(t,t0);if(s<=0)return;X.save();X.translate(x,y);X.scale(s,s);
   if(k==='egg')obj('egg',0,0,2.6);else if(k==='book')obj('book',0,0,2.6,{c:'#f27a8a'});
   else if(k==='bottle'){sticker(()=>{rr(-45,-70,90,150,22)},'#bfe3f5',{border:14,lw:5});sticker(()=>rr(-20,-100,40,34,8),'#8fb3d9',{border:10,lw:4});T('1L',0,20,40,BLU,{al:'center'})}
   else{sticker(()=>{X.beginPath();X.arc(0,0,100,0,7)},'#6fbf6a',{border:14,lw:5});X.strokeStyle='#2f6b3a';X.lineWidth=8;for(let j=-2;j<=2;j++){X.beginPath();X.moveTo(j*30,-92+Math.abs(j)*12);X.quadraticCurveTo(j*42,0,j*30,92-Math.abs(j)*12);X.stroke()}}
   X.restore();tag(x,1030,w,40,{sc:pop(t,t0+.5),bg:i===3?YEL:'#fff'})});X.globalAlpha=1}
 if(t>=18.5&&t<24.6){X.globalAlpha=sm((t-18.8)/.5)*(1-sm((t-24)/.5));const cx=760,cy=900;const tilt=t<19.5?Math.sin(t*6)*.12*(1-sm((t-18.8)/.7)):0;
  sticker(()=>{X.beginPath();X.moveTo(cx-60,cy+220);X.lineTo(cx+60,cy+220);X.lineTo(cx,cy);X.closePath()},'#c9c4d6',{border:12,lw:5});
  X.save();X.translate(cx,cy);X.rotate(tilt);sticker(()=>rr(-420,-14,840,28,14),'#e0a46a',{border:12,lw:5});
  [[-330,'鹽','#fff'],[330,'棉花','#fff4dc']].forEach(([x,n,c])=>{X.save();X.translate(x,0);X.rotate(-tilt);bag(0,-110,.9,'',c);T(n,0,-92,40,INK,{al:'center'});T('1 公斤',0,-40,32,MUT,{al:'center',w:700});X.restore()});X.restore();
  if(t>19.5)tag(cx,cy+290,'一樣重',44,{sc:pop(t,19.6),bg:YEL,col:RED});
  if(t>24){X.globalAlpha=sm((t-24)/.4);X.fillStyle='rgba(255,255,255,.0)';}
  X.globalAlpha=1}
 if(t>=24){const s=pop(t,24);X.save();X.translate(760,880);X.scale(s*1.3,s*1.3);rr(-200,-150,400,330,40);X.fillStyle='#fff';X.fill();T('估：2 公斤',0,-80,38,MUT,{al:'center'});T('秤：2 公斤 350 公克',0,-10,30,INK,{al:'center'});T('差 350 公克',0,110,44,RED,{al:'center'});X.restore()}
 critter(1330,1150,1,'bear',t,t>20?'happy':'think');
}};

},
'4-4':()=>{
V={code:'4-4',unit:'公斤和公克',title:'公斤和公克的換算',pal:1,stageTitle:'兔兔的換算機',stageSub:'公斤放千位，公克放後三位',
D:43.5,TT:30.5,TE:38,
caps:[[0,'公斤和公克，','怎麼互換？'],[4.5,'1 公斤＝','1000 公克'],[8.5,'2 公斤 615 公克，','＝2615 公克'],[13,'千位是公斤，','後三位是公克。'],[16.5,'6 公斤 8 公克，','要寫成 6008！'],[21,'比重量：','先換成同一單位。'],[25,'1950＞1890，','鳳梨比較重！'],[30.5,'換你試試：','怎麼換？'],[38,'公克寫滿三位，','不夠補 0！']],
side:[[5,'1 公斤＝1000 公克'],[13.5,'千位＝公斤，後三位＝公克'],[17.5,'8 公克寫成 008',1],[26,'換成同單位再比']],
tryQ:'5030 公克＝幾公斤幾公克？　2 公斤 40 公克＝幾公克？',
tryA:[[32.5,'5 公斤 30 公克'],[34.5,'2040 公克',1]],
sfx:[[9,'run',4,.2],[17,'run',4,.2]],
deco(t){critter(2200,200,.8,'bunny',t,'smile');tag(1950,190,'1kg＝1000g',36)},
stage(t){critter(220,1150,1,'bunny',t,t>25?'happy':'smile');const box=(x,y,ch,hl,s=1)=>{if(s<=0)return;X.save();X.translate(x,y);X.scale(s,s);X.save();rr(-50,-62,100,124,22);X.fillStyle=hl?YEL:'#fff';X.fill();X.restore();T(ch,0,22,70,hl===2?RED:INK,{al:'center'});X.restore()};
 const f=sm((t-21)/.7);
 if(f<1){X.globalAlpha=1-f;
  if(t>4.5&&t<8.5){eq(760,880,['1 公斤','＝','1000 公克'],72,4.6,t,.4,{al:'center',col:i=>i===2?RED:INK})}
  const A=t<16.5?['2','6','1','5']:['6','0','0','8'];const lbl=t<16.5?'2 公斤 615 公克':'6 公斤 8 公克';
  if(t>=8.5){const t0=t<16.5?8.5:16.5;T(lbl,760,700,56,INK,{al:'center'});A.forEach((c,i)=>box(520+i*160,900,c,(t>=16.5&&(i===1||i===2))?2:0,pop(t,t0+.4+i*.2)));
   if(t>13){X.save();X.globalAlpha=(1-f)*sm((t-13)/.4);rr(460,1000,120,14,7);X.fillStyle='#f27a8a';X.fill();rr(620,1000,440,14,7);X.fillStyle=BLU;X.fill();X.restore();T('公斤',520,1080,34,'#c2456a',{al:'center'});T('公克',840,1080,34,BLU,{al:'center'})}}
  X.globalAlpha=1}
 if(t>=21){X.globalAlpha=sm((t-21.2)/.5);
  [['鳳梨','1 公斤 950 公克','1950',1950,'#f6c66b'],['哈密瓜','1890 公克','1890',1890,'#9ad08a']].forEach(([n,a,b,v,c],i)=>{const y=700+i*200;T(n,420,y+20,44,INK);T(a,620,y+20,36,MUT,{w:700});
   const w=(v-1500)*1.6;const p=sm((t-22.5-i*.3)/.8);X.save();rr(420,y+50,w*p,70,20);X.fillStyle=c;X.fill();X.restore();if(p>.9)T(b+' 公克',420+w+20,y+100,40,i===0?RED:INK)});
  X.globalAlpha=1}
}};

},
'4-5':()=>{
V={code:'4-5',unit:'公斤和公克',title:'重量的加減計算',pal:2,stageTitle:'熊貓的重量計算',stageSub:'公斤和公克分開算',
D:44.5,TT:31.5,TE:39,
caps:[[0,'重量的加減，','公斤、公克分開算！'],[4.5,'2 公斤 700 公克＋850 公克：','公克先加。'],[9,'700＋850＝1550，','滿 1000 換 1 公斤！'],[13.5,'2 公斤 1550 公克，','＝3 公斤 550 公克'],[18,'2 公斤 300 公克－450 公克：','300 不夠減！'],[22.5,'向公斤借 1，','變成 1300 公克。'],[26.5,'1300－450＝850，','剩 1 公斤 850 公克'],[31.5,'換你試試：','糖果多重？'],[39,'公克不夠減，','向公斤借 1000！']],
side:[[10,'滿 1000 公克，進 1 公斤'],[15,'＝3 公斤 550 公克'],[23.5,'借 1 公斤＝1000 公克',1],[27.5,'＝1 公斤 850 公克']],
tryQ:'罐子裝滿糖果共 1 公斤 260 公克，空罐子重 395 公克，糖果重幾公克？',
tryA:[[33.5,'1260－395'],[35.5,'＝865 公克',1]],
sfx:[[9.5,'pop'],[13.8,'chime'],[22.8,'pop']],
deco(t){critter(2200,200,.8,'panda',t,'smile');tag(1960,190,'kg ｜ g',40)},
stage(t){const V2=(x0,rows,op,t0)=>{T('公斤',x0+90,640,36,'#c2456a',{al:'center'});T('公克',x0+300,640,36,BLU,{al:'center'});
  X.save();rr(x0,660,180,420,24);X.fillStyle='rgba(255,255,255,.55)';X.fill();rr(x0+200,660,220,420,24);X.fill();X.restore();
  T(op,x0-40,850,56,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x0-60,890);X.lineTo(x0+420,890);X.stroke();
  rows.forEach(([a,b,ts,col,strike])=>{if(t<ts)return;const p=sm((t-ts)/.4);X.globalAlpha=p;const y=rows.indexOf(rows.find(r=>r[0]===a&&r[1]===b));X.globalAlpha=1})};
 // 加法
 const x1=260;const fa=t<18?1:1-sm((t-18)/.6);
 if(fa>0){X.globalAlpha=fa;T('公斤',x1+90,640,36,'#c2456a',{al:'center'});T('公克',x1+310,640,36,BLU,{al:'center'});
  X.save();X.globalAlpha=fa*.6;rr(x1,660,180,400,24);X.fillStyle='#fff';X.fill();rr(x1+200,660,220,400,24);X.fill();X.restore();
  T('2',x1+90,750,64,INK,{al:'center'});T('700',x1+310,750,64,INK,{al:'center'});T('＋',x1-50,850,60,INK,{al:'center'});T('850',x1+310,850,64,INK,{al:'center'});
  X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x1-70,885);X.lineTo(x1+420,885);X.stroke();
  if(t>9.2){X.globalAlpha=fa*sm((t-9.2)/.4);T('2',x1+90,970,64,INK,{al:'center'});T('1550',x1+310,970,64,RED,{al:'center'})}
  if(t>13.5){X.globalAlpha=fa*sm((t-13.5)/.4);arrowA(x1+260,1010,x1+110,1010,RED,5,.6);T('＝3 公斤 550 公克',x1+210,1120,46,RED,{al:'center'})}
  X.globalAlpha=1}
 if(t>=18){const fb=sm((t-18.4)/.5);X.globalAlpha=fb;const x2=640;
  T('公斤',x2+90,640,36,'#c2456a',{al:'center'});T('公克',x2+310,640,36,BLU,{al:'center'});
  X.save();X.globalAlpha=fb*.6;rr(x2,660,180,400,24);X.fillStyle='#fff';X.fill();rr(x2+200,660,220,400,24);X.fill();X.restore();
  const br=t>22.5;T('2',x2+90,750,64,br?'#b9b3c9':INK,{al:'center'});T('300',x2+310,750,64,br?'#b9b3c9':INK,{al:'center'});
  if(br){const p=sm((t-22.5)/.5);X.globalAlpha=fb*p;X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(x2+55,735);X.lineTo(x2+125,735);X.moveTo(x2+255,735);X.lineTo(x2+365,735);X.stroke();T('1',x2+90,690,44,RED,{al:'center'});T('1300',x2+310,690,44,RED,{al:'center'});X.globalAlpha=fb}
  T('－',x2-50,850,60,INK,{al:'center'});T('450',x2+310,850,64,INK,{al:'center'});X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x2-70,885);X.lineTo(x2+420,885);X.stroke();
  if(t>26.6){X.globalAlpha=fb*sm((t-26.6)/.4);T('1',x2+90,970,64,RED,{al:'center'});T('850',x2+310,970,64,RED,{al:'center'})}
  if(t>18.8&&t<22.5)tag(x2+310,1110,'300 不夠減 450',36,{sc:pop(t,19),col:RED});
  X.globalAlpha=1}
 critter(1300,1140,.95,'panda',t,(t>13.5&&t<18)||t>26.6?'happy':'think');
}};

},
'5-1':()=>{
V={code:'5-1',unit:'小數',title:'認識一位小數',pal:0,stageTitle:'青蛙的緞帶',stageSub:'1 條緞帶平分成 10 段',
D:43,TT:30,TE:37.5,
caps:[[0,'把 1 平分成 10 份，','1 份是多少？'],[4.5,'1 份是 1/10，','也寫成 0.1。'],[9,'0.1 讀作','「零點一」。'],[12.5,'3 個 0.1，','是 0.3。'],[16.5,'10 個 0.1，','就是 1！'],[21,'1 公升牛奶倒成 10 杯，','1 杯 0.1 公升。'],[25,'倒出 7 杯，','是 0.7 公升。'],[30,'換你試試：','6 段是幾公尺？'],[37.5,'幾個 0.1，','就是零點幾！']],
side:[[6,'1/10＝0.1'],[13.5,'3 個 0.1＝0.3'],[17.5,'10 個 0.1＝1',1],[26,'7 個 0.1＝0.7']],
tryQ:'一條 1 公尺的緞帶平分成 10 段，6 段是幾公尺？用小數表示。',
tryA:[[32,'1 段＝0.1 公尺'],[33.5,'6 個 0.1'],[35,'0.6 公尺',1]],
sfx:[[13,'run',3,.3],[16.7,'run',10,.12],[25.5,'run',7,.25]],
deco(t){critter(2200,200,.8,'frog',t,'smile');tag(1950,190,'0.1',48,{bg:YEL,col:RED})},
stage(t){const f=sm((t-21)/.6);
 if(f<1){X.globalAlpha=1-f;const lit=t<4.5?0:t<12.5?1:t<16.5?Math.min(3,1+Math.floor((t-12.8)/.3)+1):Math.min(10,3+Math.floor((t-16.7)/.12)+1);
  fbar(240,660,1000,130,10,lit,'#f27a8a');
  if(t>4.5&&t<12.5){tag(290,610,'1/10',36,{sc:pop(t,4.8)});}
  if(t>9)for(let i=0;i<10;i++){const s=pop(t,9+i*.06);if(s>0)T('0.1',290+i*100,850,36,i<lit?RED:MUT,{al:'center'})}
  const big=t<12.5?(t>4.5?'0.1':''):t<16.5?'0.3':'1';if(big)tag(740,1040,t<16.5?(t<12.5?'1 個 0.1＝0.1':'3 個 0.1＝0.3'):'10 個 0.1＝1',52,{sc:1,bg:YEL,col:RED});
  X.globalAlpha=1}
 if(t>=21){X.globalAlpha=sm((t-21.2)/.5);
  sticker(()=>{rr(180,700,150,260,30)},'#fff',{border:14,lw:5});X.save();rr(180,700,150,260,30);X.clip();X.fillStyle='#bcd6f2';X.fillRect(180,700+260*(t>25?.7*sm((t-25.5)/2):0),150,260);X.restore();T('1L',255,850,50,BLU,{al:'center'});
  cupRow(400,780,10,0,0,99,t,'#e9f1fb',72,90,150);
  for(let i=0;i<7;i++){const p=sm((t-25.5-i*.25)/.3);if(p>0){X.save();rr(400+i*90,780,72,150,18);X.clip();X.fillStyle='#bcd6f2';X.fillRect(400+i*90,780+150*(1-p*.85),72,150);X.restore()}}
  for(let i=0;i<10;i++)T('0.1',436+i*90,980,28,MUT,{al:'center',w:700});
  if(t>25.5)tag(800,1110,'7 杯＝0.7 公升',48,{sc:pop(t,27.5),bg:YEL,col:RED});
  X.globalAlpha=1}
 critter(1330,1150,.95,'frog',t,t>16.5?'happy':'smile');
}};

},
'5-2':()=>{
V={code:'5-2',unit:'小數',title:'認識十分位',pal:1,stageTitle:'小雞的定位板',stageSub:'個位．十分位',
D:43,TT:30,TE:37.5,
caps:[[0,'比 1 多一點，','怎麼用小數表示？'],[4.5,'1 條和 3 個 0.1，','是 1.3。'],[9,'1.3 讀作','「一點三」。'],[12.5,'定位板：','個位、十分位。'],[16.5,'2.6 是 2 個 1','和 6 個 0.1。'],[21,'2.6 也是','26 個 0.1！'],[25,'小數點左邊是個位，','右邊是十分位。'],[30,'換你試試：','4.8 是什麼？'],[37.5,'十分位的數字，','就是幾個 0.1！']],
side:[[6,'1 和 0.3 合起來是 1.3'],[17.5,'2.6＝2 個 1 和 6 個 0.1'],[22,'2.6＝26 個 0.1',1],[26,'小數點：個位｜十分位']],
tryQ:'4.8 是幾個 1 和幾個 0.1？也是幾個 0.1？',
tryA:[[32,'4 個 1'],[33.5,'8 個 0.1'],[35,'48 個 0.1',1]],
sfx:[[5,'run',3,.3]],
deco(t){critter(2200,200,.8,'chick',t,'smile');tag(1950,190,'1.3',48,{bg:YEL,col:RED})},
stage(t){const f=sm((t-12.5)/.6);
 if(f<1){X.globalAlpha=1-f;fbar(240,640,900,110,10,10,'#8fb3d9');fbar(240,800,900,110,10,t<4.5?0:Math.min(3,Math.floor((t-5)/.3)+1),'#9ad08a');
  T('1',1190,720,56,BLU);T('0.3',1180,880,50,GRN);if(t>6.5)eq(700,1080,['1','＋','0.3','＝','1.3'],80,6.5,t,.35,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 if(t>=12.5){X.globalAlpha=sm((t-12.8)/.5);const bx=380,by=640;
  [['個位','#f7b6c2'],['十分位','#bfe3f5']].forEach(([n,c],i)=>{X.save();rr(bx+i*330,by,280,360,30);X.fillStyle=c;X.fill();X.restore();T(n,bx+140+i*330,by+70,44,INK,{al:'center'})});
  X.fillStyle=RED;X.beginPath();X.arc(bx+305,by+300,14,0,7);X.fill();
  if(t>16.5){T('2',bx+140,by+280,140,INK,{al:'center'});T('6',bx+470,by+280,140,INK,{al:'center'})}
  if(t>16.8)T('2 個 1',bx+140,by+430,40,MUT,{al:'center'});if(t>17.3)T('6 個 0.1',bx+470,by+430,40,MUT,{al:'center'});
  if(t>21){const s=pop(t,21);X.save();X.translate(1160,820);X.scale(s,s);tag(0,0,'20 個 0.1',40);tag(0,100,'＋6 個 0.1',40);tag(0,220,'26 個 0.1',48,{bg:YEL,col:RED});X.restore()}
  X.globalAlpha=1}
 critter(1330,1150,.85,'chick',t,t>21?'happy':'smile');
}};

},
'5-3':()=>{
V={code:'5-3',unit:'小數',title:'小數的大小比較',pal:2,stageTitle:'小兔跳遠大賽',stageSub:'先比個位，再比十分位',
D:43,TT:30,TE:37.5,
caps:[[0,'1.7 和 2.1，','哪個大？'],[4.5,'先比個位：','2＞1'],[8.5,'所以','2.1＞1.7'],[12,'個位一樣呢？','比十分位！'],[16,'3.8 和 3.5：','8＞5，3.8 比較大'],[20,'在數線上，','越右邊越大。'],[24,'小美 2.3 公尺，小明 2.5 公尺：','小明跳得遠！'],[30,'換你試試：','從大排到小'],[37.5,'先比個位，','再比十分位！']],
side:[[5.5,'先比個位'],[13,'個位一樣，比十分位'],[21,'數線上越右邊越大'],[25.5,'2.5＞2.3',1]],
tryQ:'把 0.9、1.2、0.6 從大排到小。',
tryA:[[32,'先比個位'],[33.5,'再比十分位'],[35,'1.2＞0.9＞0.6',1]],
sfx:[[20.5,'pop'],[21,'pop'],[24.5,'whoosh']],
deco(t){critter(2200,200,.8,'bunny',t,'smile');tag(1950,190,'2.1＞1.7',40)},
stage(t){const f=sm((t-20)/.6);const card=(x,y,s,hlI,hl)=>{const [a,b]=s.split('.');X.save();rr(x,y,300,170,30);X.fillStyle='#fff';X.fill();X.restore();
  if(hl===0){X.save();rr(x+30,y+20,90,130,20);X.fillStyle=YEL;X.fill();X.restore()}if(hl===1){X.save();rr(x+175,y+20,90,130,20);X.fillStyle=YEL;X.fill();X.restore()}
  T(a,x+75,y+120,100,INK,{al:'center'});X.fillStyle=INK;X.beginPath();X.arc(x+147,y+112,9,0,7);X.fill();T(b,x+220,y+120,100,INK,{al:'center'})};
 if(f<1){X.globalAlpha=1-f;const pair=t<12?['1.7','2.1']:['3.8','3.5'];const hl=t<4.5?-1:t<12?0:t<16?-1:1;
  card(300,650,pair[0],0,hl);card(780,650,pair[1],0,hl);
  if(t>8.5&&t<12)T('＜',690,760,90,RED,{al:'center'});if(t>16)T('＞',690,760,90,RED,{al:'center'});
  if(t>4.5&&t<12)tag(690,940,'個位：1＜2',44,{sc:pop(t,4.6)});if(t>12&&t<20)tag(690,940,t<16?'個位都是 3':'十分位：8＞5',44,{sc:pop(t,t<16?12.2:16.2)});
  X.globalAlpha=1}
 if(t>=20&&t<24.4){X.globalAlpha=sm((t-20.2)/.5)*(1-sm((t-24)/.4));numline(220,820,1100,0,4,.1,{big:(v,i)=>i%10===0,fs:40});
  [[1.7,'#f7b6c2'],[2.1,'#bfe3f5'],[3.5,'#f7b6c2'],[3.8,'#bfe3f5']].forEach(([v,c],i)=>{const s=pop(t,20.4+i*.3);if(s<=0)return;const x=220+v/4*1100;X.save();X.translate(x,760);X.scale(s,s);tag(0,-30,String(v),34,{bg:c});X.restore()});
  arrowA(300,950,1250,950,RED,5,.2);T('越右邊越大',780,1030,40,RED,{al:'center'});X.globalAlpha=1}
 if(t>=24){X.globalAlpha=sm((t-24.2)/.5);
  [[2.3,'小美','cat',740],[2.5,'小明','bunny',960]].forEach(([d,n,k,y],i)=>{const p=sm((t-24.8-i*.6)/1.2);T(n,200,y+20,40,INK);X.save();rr(320,y+50,d*360*p,30,15);X.fillStyle=i?'#f7b6c2':'#f6c66b';X.fill();X.restore();
   const x=320+d*360*p;critter(x,y-20,.6,k,t,'happy',{ph:i});if(p>=1)tag(x+170,y,d+' 公尺',40,{bg:i?YEL:'#fff',col:i?RED:INK,sc:pop(t,26+i*.6)})});
  X.globalAlpha=1}
}};

},
'5-4':()=>{
V={code:'5-4',unit:'小數',title:'小數的加減',pal:3,stageTitle:'青蛙的果汁店',stageSub:'想成幾個 0.1',
D:43.5,TT:30.5,TE:38,
caps:[[0,'小數怎麼加減？','想成幾個 0.1！'],[4.5,'0.6＋0.8：','6 個加 8 個 0.1'],[9,'14 個 0.1，','就是 1.4。'],[13,'直式：','小數點要對齊！'],[17.5,'2.5－1.8：','25 個減 18 個 0.1'],[22,'剩 7 個 0.1，','就是 0.7。'],[25.5,'十分位不夠減，','向個位借 1！'],[30.5,'換你試試：','還剩幾公升？'],[38,'小數點對齊，','像整數一樣算！']],
side:[[10,'0.6＋0.8＝1.4'],[14,'小數點對齊',1],[23,'2.5－1.8＝0.7']],
tryQ:'果汁有 1.2 公升，喝掉 0.5 公升，還剩幾公升？',
tryA:[[32.5,'1.2－0.5'],[34,'12 個減 5 個 0.1'],[35.5,'0.7 公升',1]],
sfx:[[9.3,'run',4,.2]],
deco(t){critter(2200,200,.8,'frog',t,'smile');tag(1950,190,'0.6＋0.8',40)},
stage(t){const vc=(x,a,op,b,c,t0)=>{const col=(s,y,cl=INK)=>{const [i,d]=s.split('.');T(i,x+80,y,72,cl,{al:'right'});X.fillStyle=cl;X.beginPath();X.arc(x+100,y-8,8,0,7);X.fill();T(d,x+120,y,72,cl)};
  col(a,700);T(op,x-70,800,64,INK,{al:'center'});col(b,800);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(x-90,830);X.lineTo(x+190,830);X.stroke();if(t>t0)col(c,920,RED);
  X.save();X.setLineDash([8,10]);X.strokeStyle=RED;X.lineWidth=3;X.beginPath();X.moveTo(x+100,620);X.lineTo(x+100,950);X.stroke();X.restore()};
 const f=sm((t-17.5)/.6);
 if(f<1){X.globalAlpha=1-f;const m=sm((t-9)/1);
  fbar(200,640,500,70,10,6,'#f6a33c');fbar(200,740,500,70,10,8,'#9ad08a');
  if(t>9){X.globalAlpha=(1-f)*m;fbar(200,880,500,70,10,10,'#f6a33c',{cols:i=>i<6?'#f6a33c':'#9ad08a'});fbar(200,980,500,70,10,4,'#9ad08a');tag(450,1110,'1 和 0.4 → 1.4',40,{bg:YEL,col:RED});X.globalAlpha=1-f}
  T('0.6',740,695,44);T('0.8',740,795,44);
  if(t>13)vc(1050,'0.6','＋','0.8','1.4',13.6);X.globalAlpha=1}
 if(t>=17.5){X.globalAlpha=sm((t-17.8)/.5);
  const br=t>25.5;
  vc(560,'2.5','－','1.8','0.7',22);
  if(br){const p=sm((t-25.5)/.4);X.globalAlpha=p;X.strokeStyle=RED;X.lineWidth=5;X.beginPath();X.moveTo(612,680);X.lineTo(650,680);X.moveTo(682,680);X.lineTo(720,680);X.stroke();T('1',630,620,40,RED,{al:'center'});T('15',705,620,40,RED,{al:'center'});X.globalAlpha=1}
  if(t>18)tag(1080,760,'25 個 0.1',40,{sc:pop(t,18.3)});if(t>19)tag(1080,860,'－18 個 0.1',40,{sc:pop(t,19.3)});if(t>22)tag(1080,980,'＝7 個 0.1',44,{sc:pop(t,22.2),bg:YEL,col:RED});
  X.globalAlpha=1}
 critter(1330,1160,.85,'frog',t,t>9&&t<17.5||t>22?'happy':'smile');
}};

},
'5-5':()=>{
V={code:'5-5',unit:'小數',title:'1 毫米＝0.1 公分',pal:0,stageTitle:'小鼠量紙條',stageSub:'1 公分有 10 小格',
D:43.5,TT:30.5,TE:38,
caps:[[0,'尺上的小格子，','叫做毫米。'],[4.5,'1 公分分成 10 小格，','1 小格是 1 毫米。'],[9,'1 毫米＝1/10 公分，','＝0.1 公分'],[13.5,'紙條：5 公分又 6 小格，','是 5.6 公分。'],[18,'5 公分 6 毫米，','＝5.6 公分'],[22,'起點不在 0：','終點減起點！'],[25.5,'6.3－2＝4.3，','長 4.3 公分。'],[30.5,'換你試試：','7.2 公分是？'],[38,'公分寫在個位，','毫米寫在十分位！']],
side:[[6,'1 公分＝10 毫米'],[10,'1 毫米＝0.1 公分',1],[19,'5 公分 6 毫米＝5.6 公分'],[26.5,'終點－起點']],
tryQ:'一條橡皮筋長 7.2 公分，是幾公分幾毫米？也是幾毫米？',
tryA:[[32.5,'7 公分 2 毫米'],[34.5,'72 毫米',1]],
sfx:[[5,'run',10,.12],[14,'whoosh'],[22.4,'whoosh']],
deco(t){critter(2200,200,.8,'mouse',t,'smile');tag(1950,190,'1mm＝0.1cm',36)},
stage(t){const x0=200,ppc=140,ry=880;
 ruler(x0,ry,8,ppc);
 if(t>4.5&&t<13.5){const p=sm((t-4.5)/.5);X.save();X.globalAlpha=p*.45;X.fillStyle=YEL;X.fillRect(x0,ry,ppc,60);X.restore();
  tag(x0+ppc/2,ry-110,'10 小格',36,{sc:pop(t,5)})}
 if(t>9&&t<13.5)tag(800,720,'1 毫米＝0.1 公分',48,{sc:pop(t,9.3),bg:YEL,col:RED});
 if(t>=13.5&&t<22){const p=sm((t-14)/1);X.save();rr(x0,ry-90,5.6*ppc*p,70,14);X.fillStyle='#f27a8a';X.fill();X.restore();if(p>=1){tag(x0+5.6*ppc,ry-150,'5.6 公分',44,{sc:pop(t,15.2),bg:YEL,col:RED})}}
 if(t>=22){const p=sm((t-22.4)/1);X.save();rr(x0+2*ppc,ry-90,4.3*ppc*p,70,14);X.fillStyle='#8fb3d9';X.fill();X.restore();
  if(t>23.5){X.strokeStyle=RED;X.lineWidth=4;[2,6.3].forEach(v=>{X.beginPath();X.moveTo(x0+v*ppc,ry-110);X.lineTo(x0+v*ppc,ry+60);X.stroke()});tag(x0+2*ppc,ry-150,'起點 2',34,{sc:pop(t,23.5)});tag(x0+6.3*ppc,ry-150,'終點 6.3',34,{sc:pop(t,24)})}
  if(t>25.5)eq(760,1140,['6.3','－','2','＝','4.3'],64,25.6,t,.3,{al:'center',col:i=>i===4?RED:INK})}
 critter(1330,1150,.8,'mouse',t,t>15?'happy':'smile');
}};

},
'6-1':()=>{
V={code:'6-1',unit:'圓',title:'認識圓',pal:1,stageTitle:'貓頭鷹的圓形披薩盤',stageSub:'圓心、半徑和直徑',
D:43,TT:30,TE:37.5,
caps:[[0,'圓上有什麼祕密？','一起找找看！'],[4.5,'正中間的點，','叫做圓心。'],[8.5,'圓心到圓上一點，','叫做半徑。'],[12.5,'同一個圓，','半徑都一樣長！'],[16.5,'穿過圓心的線段，','叫做直徑。'],[20.5,'直徑＝半徑×2，','半徑＝直徑÷2'],[24.5,'圓裡最長的線段，','就是直徑！'],[30,'換你試試：','直徑幾公分？'],[37.5,'直徑是半徑的','2 倍！']],
side:[[5.5,'圓心：正中間的點'],[9.5,'半徑：圓心到圓上'],[17.5,'直徑：穿過圓心'],[21.5,'直徑＝半徑×2',1]],
tryQ:'一個圓的半徑是 5 公分，直徑是幾公分？',
tryA:[[32,'直徑＝半徑×2'],[33.5,'5×2＝10'],[35,'10 公分',1]],
sfx:[[4.6,'pop'],[13,'run',6,.2],[17,'whoosh'],[25,'run',3,.4]],
deco(t){critter(2200,200,.8,'owl',t,'smile');sticker(()=>{X.beginPath();X.arc(1950,190,60,0,7)},'#fff',{border:12,lw:5});X.fillStyle=RED;X.beginPath();X.arc(1950,190,8,0,7);X.fill()},
stage(t){const cx=560,cy=920,r=290;sticker(()=>{X.beginPath();X.arc(cx,cy,r,0,7)},'#fff4dc',{border:16,lw:6});
 const seg=(a,b,c,lw=7)=>{X.strokeStyle=c;X.lineWidth=lw;X.lineCap='round';X.beginPath();X.moveTo(a[0],a[1]);X.lineTo(b[0],b[1]);X.stroke()};
 if(t>8.5&&t<16.5){const n=t<12.5?1:6;for(let i=0;i<n;i++){const p=i===0?sm((t-8.7)/.6):sm((t-12.7-i*.2)/.4);const a=-Math.PI/5+i*Math.PI/3;seg([cx,cy],[cx+Math.cos(a)*r*p,cy+Math.sin(a)*r*p],BLU)}
  if(t>9.4)tag(cx+Math.cos(-Math.PI/5)*r*.55+40,cy+Math.sin(-Math.PI/5)*r*.55-40,'半徑',34,{sc:pop(t,9.4),col:BLU})}
 if(t>=16.5){const p=sm((t-16.7)/.7);seg([cx-r*p,cy],[cx+r*p,cy],RED,8);if(t>17.4)tag(cx,cy+60,'直徑',36,{sc:pop(t,17.4),col:RED});
  if(t>20.5){seg([cx,cy],[cx+r*.9*Math.cos(-1.1),cy+r*.9*Math.sin(-1.1)],BLU,5)}}
 if(t>=24.5){[[-.6,.95],[-.9,.4],[.8,.65]].forEach(([a,k],i)=>{const p=sm((t-24.7-i*.4)/.5);const a0=a-Math.acos(k)*1.2,a1=a+Math.acos(k)*1.2;const P0=[cx+Math.cos(a0+1.6)*r,cy+Math.sin(a0+1.6)*r],P1=[cx+Math.cos(a1+1.6)*r,cy+Math.sin(a1+1.6)*r];
  seg(P0,[lerp(P0[0],P1[0],p),lerp(P0[1],P1[1],p)],'#9ad08a',5)});if(t>26.5)tag(1050,1050,'直徑最長！',46,{sc:pop(t,26.5),bg:YEL,col:RED})}
 if(t>4.5){const s=pop(t,4.5);X.fillStyle=INK;X.beginPath();X.arc(cx,cy,12*s,0,7);X.fill();if(t<8.5)tag(cx,cy-60,'圓心',36,{sc:s})}
 if(t>20.5){const s=pop(t,20.5);X.save();X.translate(1050,760);X.scale(s,s);tag(0,0,'直徑＝半徑×2',44);tag(0,100,'半徑＝直徑÷2',44);X.restore()}
 critter(1300,1150,.85,'owl',t,t>24.5?'happy':'smile');
}};

},
'6-2':()=>{
V={code:'6-2',unit:'圓',title:'使用圓規',pal:2,stageTitle:'小熊的圓規教室',stageSub:'張開的長度就是半徑',
D:44,TT:31,TE:38.5,
caps:[[0,'用圓規，','畫出漂亮的圓！'],[4.5,'在尺上張開 3 公分，','這就是半徑。'],[9,'針腳固定在圓心，','另一腳轉一圈。'],[13.5,'半徑 3 公分，','直徑就是 6 公分。'],[17.5,'要畫直徑 8 公分的圓，','張開 8÷2＝4 公分。'],[21.5,'圓規也能','複製長度！'],[25,'甲線截 2 次：','4×2＝8 公分'],[31,'換你試試：','直徑幾公分？'],[38.5,'圓規張開的長度，','就是半徑！']],
side:[[6,'張開的長度＝半徑'],[10,'針腳不能動',1],[18.5,'直徑 8 → 張開 4'],[26,'截 2 次＝2 倍長']],
tryQ:'圓規張開 2.5 公分畫一個圓，這個圓的直徑是幾公分？',
tryA:[[33,'張開的是半徑'],[34.5,'2.5×2'],[36,'5 公分',1]],
sfx:[[5,'click'],[9.6,'whoosh'],[22.5,'click'],[24,'click'],[25.5,'click']],
deco(t){critter(2200,200,.8,'bear',t,'smile');compass(1900,250,2000,250,120)},
stage(t){const ppc=80;const f=sm((t-21.5)/.6);
 if(f<1){X.globalAlpha=1-f;const cx=560,cy=820,R=3*ppc;
  // 尺
  const rx=320,ry=1120;if(t<9.6){ruler(rx,ry,8,ppc)}else{X.globalAlpha=(1-f)*(1-sm((t-9.6)/.5));ruler(rx,ry,8,ppc);X.globalAlpha=1-f}
  let P,Q;if(t<9){const op=sm((t-4.6)/1);P=[rx,ry];Q=[rx+op*R+20*(1-op),ry]}else{const m=sm((t-9)/.6);const ang=t<9.6?0:sm((t-9.6)/2.6)*2*Math.PI;P=[lerp(rx,cx,m),lerp(ry,cy,m)];Q=[P[0]+Math.cos(ang)*R,P[1]+Math.sin(ang)*R];
   if(t>9.6){X.strokeStyle=INK;X.lineWidth=6;X.beginPath();X.arc(cx,cy,R,0,ang);X.stroke()}}
  if(t>13.5){X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(cx-R,cy);X.lineTo(cx+R,cy);X.stroke();tag(cx,cy+60,'直徑 6 公分',36,{sc:pop(t,13.7),col:RED});tag(cx+R/2,cy-50,'半徑 3',32,{sc:pop(t,13.5),col:BLU})}
  if(t<13.5)compass(P[0],P[1],Q[0],Q[1],300);
  if(t>4.6&&t<9)tag(rx+R/2,ry-60,'3 公分',36,{sc:pop(t,5.6)});
  if(t>17.5)tag(1100,800,'直徑 8 → 張開 4',44,{sc:pop(t,17.7),bg:YEL,col:RED});
  X.globalAlpha=1}
 if(t>=21.5){X.globalAlpha=sm((t-21.7)/.5);const u=4*ppc;
  T('甲',260,710,40,INK);X.strokeStyle=BLU;X.lineWidth=8;X.lineCap='round';X.beginPath();X.moveTo(320,700);X.lineTo(320+u,700);X.stroke();T('4 公分',320+u/2,660,32,MUT,{al:'center'});
  X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(260,1000);X.lineTo(1300,1000);X.stroke();
  const st=t<22.5?0:t<24?1:t<25.5?2:3;
  for(let i=0;i<Math.min(2,st-1);i++){X.strokeStyle=i?'#f27a8a':BLU;X.lineWidth=12;X.beginPath();X.moveTo(320+i*u,1000);X.lineTo(320+(i+1)*u,1000);X.stroke()}
  [0,1,2].forEach(i=>{if(st>i){X.strokeStyle=RED;X.lineWidth=4;X.beginPath();X.arc(320+i*u,1000,22,0,7);X.stroke()}});
  if(t<22.5)compass(320,700,320+u,700,260);else if(t<27){const k=st===1?0:st===2?1:1;compass(320+k*u,1000,320+(k+1)*u,1000,260)}
  if(t>25.5)tag(320+u,1080,'8 公分',44,{sc:pop(t,26),bg:YEL,col:RED});X.globalAlpha=1}
 critter(1330,1160,.8,'bear',t,t>13.5&&t<17.5||t>26?'happy':'smile');
}};

},
'7-1':()=>{
V={code:'7-1',unit:'乘法與除法',title:'乘與除的關係',pal:0,stageTitle:'小豬的雞蛋盒',stageSub:'一個乘法，兩個除法',
D:44,TT:31,TE:38.5,
caps:[[0,'一個乘法，','藏著兩個除法！'],[4.5,'3 排，每排 6 顆：','3×6＝18'],[9,'18 顆分成 3 排，','每排 6 顆：18÷3＝6'],[13.5,'18 顆每排 6 顆，','有 3 排：18÷6＝3'],[18,'除完可以驗算：','84÷4＝21'],[22,'21×4＝84，','答對了！'],[25.5,'59÷4＝14 餘 3：','14×4＋3＝59'],[31,'換你試試：','寫出兩個除法'],[38.5,'商×除數＋餘數，','＝被除數！']],
side:[[6,'3×6＝18'],[10.5,'18÷3＝6'],[15,'18÷6＝3'],[23,'用乘法驗算除法',1]],
tryQ:'寫出 7×8＝56 的兩個除法算式。',
tryA:[[33,'56÷7＝8'],[35,'56÷8＝7',1]],
sfx:[[4.6,'run',18,.08],[9.2,'whoosh'],[13.7,'whoosh']],
deco(t){critter(2200,200,.8,'pig',t,'smile');tag(1950,190,'×  ÷',48)},
stage(t){const f=sm((t-18)/.6);
 if(f<1){X.globalAlpha=1-f;const x0=260,y0=640;sticker(()=>rr(x0-30,y0-30,6*90+60,3*90+60,30),'#c9e7f5',{border:14,lw:5});
  const n=t<4.5?18:Math.min(18,Math.floor((t-4.5)/.08)+1);for(let i=0;i<18;i++){const r=Math.floor(i/6),c=i%6;if(t>4.5&&i>=n)continue;obj('egg',x0+45+c*90,y0+45+r*90,1.3)}
  if(t>9&&t<13.5)for(let r=0;r<3;r++){X.save();X.globalAlpha=(1-f)*sm((t-9.2-r*.2)/.3);X.strokeStyle=RED;X.lineWidth=6;rr(x0+5,y0+5+r*90,6*90-10,80,40);X.stroke();X.restore()}
  if(t>13.5)for(let c=0;c<3;c++){X.save();X.globalAlpha=(1-f)*sm((t-13.7-c*.2)/.3);X.strokeStyle=BLU;X.lineWidth=6;rr(x0+5,y0+5+c*90,6*90-10,80,40);X.stroke();X.restore()}
  eq(1080,700,['3','×','6','＝','18'],56,5,t,.2,{al:'center',col:i=>i===4?RED:INK});eq(1080,830,['18','÷','3','＝','6'],56,9.3,t,.2,{al:'center',col:i=>i===4?RED:INK});eq(1080,960,['18','÷','6','＝','3'],56,13.8,t,.2,{al:'center',col:i=>i===4?BLU:INK});
  if(t>14.5){const s=pop(t,14.5);X.save();X.translate(560,1100);X.scale(s,s);tag(0,0,'同一家人：3、6、18',40,{bg:YEL,col:RED});X.restore()}
  X.globalAlpha=1}
 if(t>=18){X.globalAlpha=sm((t-18.2)/.5);const k=sm((t-25.5)/.6);
  X.globalAlpha*=1-k*0.0;
  ldiv(330,660,60,t<25.5?84:59,4,t,t<25.5?18.6:25.8,t<25.5?1.2:1.2);
  if(t<25.5){if(t>22)eq(1000,820,['21','×','4','＝','84'],60,22.2,t,.25,{al:'center',col:i=>i===4?RED:INK});if(t>23.3)tag(1000,950,'和被除數一樣 ✓',40,{sc:pop(t,23.3),bg:YEL,col:GRN})}
  else{eq(1000,820,['14','×','4','＋','3','＝','59'],56,27.5,t,.25,{al:'center',col:i=>i===6?RED:INK})}
  X.globalAlpha=1}
 critter(1330,1160,.8,'pig',t,t>22?'happy':'smile');
}};

},
'7-2':()=>{
V={code:'7-2',unit:'乘法與除法',title:'被乘數或乘數未知',pal:3,stageTitle:'小兔的糖果袋',stageSub:'不知道的數用 □',
D:43.5,TT:30.5,TE:38,
caps:[[0,'不知道的數，','用 □ 代替！'],[4.5,'4 袋糖果共 28 顆，','每袋幾顆？'],[9,'列式：','□×4＝28'],[13,'幾乘 4 是 28？','□＝28÷4＝7'],[17.5,'每盒 6 顆，共 42 顆，','有幾盒？'],[21.5,'列式：','6×□＝42'],[25,'□＝42÷6＝7，','有 7 盒。'],[30.5,'換你試試：','求出 □'],[38,'乘法裡的 □，','用除法找回來！']],
side:[[10,'□×4＝28'],[14,'□＝28÷4＝7',1],[22.5,'6×□＝42'],[26,'□＝42÷6＝7']],
tryQ:'每排 9 張椅子，排了 □ 排，共 54 張。列式並求出 □。',
tryA:[[32.5,'9×□＝54'],[34,'□＝54÷9'],[35.5,'□＝6',1]],
sfx:[[14,'run',4,.25],[25.5,'run',7,.15]],
deco(t){critter(2200,200,.8,'bunny',t,'smile');tag(1950,190,'□',56)},
stage(t){const f=sm((t-17.5)/.6);
 if(f<1){X.globalAlpha=1-f;[0,1,2,3].forEach(i=>{const x=300+i*210;bag(x,760,.95,t<13.6+i*.25?'□':'7',['#f7b6c2','#bfe3f5','#ffd84d','#c9e7b5'][i]);});
  T('共 28 顆',720,950,48,INK,{al:'center'});
  eq(720,1100,['□','×','4','＝','28'],70,9.2,t,.25,{al:'center',col:i=>i===0?RED:INK});
  if(t>13)tag(1240,700,'28÷4＝7',48,{sc:pop(t,13.3),bg:YEL,col:RED});X.globalAlpha=1}
 if(t>=17.5){X.globalAlpha=sm((t-17.7)/.5);const boxes=t<25?3:7;
  for(let i=0;i<7;i++){const x=260+i*130,y=760;const s=i<3?1:pop(t,25.4+(i-3)*.15);if(s<=0)continue;X.save();X.translate(x,y);X.scale(s,s);sticker(()=>rr(-55,-50,110,100,16),'#f6d58a',{border:10,lw:5});T('6',0,20,48,INK,{al:'center'});X.restore()}
  if(t<25)T('…？盒',260+3*130+30,780,44,MUT);
  T('共 42 顆',720,920,48,INK,{al:'center'});eq(720,1080,['6','×','□','＝','42'],70,21.7,t,.25,{al:'center',col:i=>i===2?RED:INK});
  if(t>25)tag(1170,960,'42÷6＝7',44,{sc:pop(t,25.2),bg:YEL,col:RED});X.globalAlpha=1}
 critter(1330,1160,.8,'bunny',t,t>13&&t<17.5||t>25?'happy':'think');
}};

},
'7-3':()=>{
V={code:'7-3',unit:'乘法與除法',title:'被除數或除數未知',pal:1,stageTitle:'狐狸分餅乾',stageSub:'除法裡的 □',
D:43.5,TT:30.5,TE:38,
caps:[[0,'除法裡的 □，','怎麼找？'],[4.5,'一盤餅乾平分 5 人，','每人 8 片。'],[9,'列式：','□÷5＝8'],[13,'原來有：','□＝8×5＝40'],[17.5,'36 顆彈珠，每人 4 顆，','分給幾人？'],[21.5,'列式：','36÷□＝4'],[25,'□＝36÷4＝9，','分給 9 人。'],[30.5,'換你試試：','□ 是多少？'],[38,'找被除數用乘法，','找除數用除法！']],
side:[[10,'□÷5＝8'],[14,'□＝8×5＝40',1],[22.5,'36÷□＝4'],[26,'□＝36÷4＝9',1]],
tryQ:'□÷6＝7，□ 是多少？用乘法想想看。',
tryA:[[32.5,'□＝7×6'],[34.5,'□＝42',1]],
sfx:[[5,'run',5,.2],[13.3,'whoosh'],[25.3,'run',9,.12]],
deco(t){critter(2200,200,.8,'fox',t,'smile');tag(1950,190,'□÷5',48)},
stage(t){const f=sm((t-17.5)/.6);
 if(f<1){X.globalAlpha=1-f;const back=sm((t-13.2)/.8);
  for(let i=0;i<5;i++){const x=260+i*200;plate(x,920,170);for(let j=0;j<8;j++){const px=x+(j%4-1.5)*34,py=870-Math.floor(j/4)*36;const tx=720+(i*8+j)%10*42-190,ty=650+Math.floor((i*8+j)/10)*40;obj('cookie',lerp(px,tx,back),lerp(py,ty,back),.6)}
   if(back<.2)tag(x,990,'8 片',32,{sc:pop(t,5+i*.2)})}
  eq(720,1120,['□','÷','5','＝','8'],64,9.2,t,.25,{al:'center',col:i=>i===0?RED:INK});
  if(t>13.5)tag(1250,880,'8×5＝40',44,{sc:pop(t,14),bg:YEL,col:RED});X.globalAlpha=1}
 if(t>=17.5){X.globalAlpha=sm((t-17.7)/.5);const g=t<25?0:Math.min(9,Math.floor((t-25.3)/.12)+1);
  for(let i=0;i<36;i++){const grp=Math.floor(i/4);let x=280+(i%12)*56,y=660+Math.floor(i/12)*56;if(grp<g){const gx=240+grp*110+(i%2)*30,gy=900+Math.floor(i%4/2)*30;x=gx;y=gy}obj('dot',x,y,.8,{c:['#8fb3d9','#f7b6c2','#9ad08a','#ffd84d'][grp%4]})}
  eq(720,1120,['36','÷','□','＝','4'],64,21.7,t,.25,{al:'center',col:i=>i===2?RED:INK});
  if(t>25)tag(1220,700,'36÷4＝9 人',44,{sc:pop(t,25),bg:YEL,col:RED});X.globalAlpha=1}
 critter(1330,1160,.8,'fox',t,t>13.5&&t<17.5||t>25?'happy':'think');
}};

},
'8-1':()=>{
V={code:'8-1',unit:'時間',title:'一日 24 小時',pal:2,stageTitle:'貓咪的一天',stageSub:'12 時制和 24 時制',
D:43,TT:30,TE:37.5,
caps:[[0,'一天有幾小時？','時針轉幾圈？'],[4.5,'時針轉 2 圈，','一天 24 小時。'],[8.5,'中午 12 時以前，','是上午 AM。'],[12,'中午以後，','是下午 PM。'],[15.5,'下午 3 時，','＝15 時（3＋12）'],[19.5,'晚上 9 時，','＝21 時'],[23,'晚上 10 時到隔天 6 時：','2＋6＝8 小時'],[30,'換你試試：','24 時制怎麼記？'],[37.5,'下午的時刻，','加 12 變成 24 時制！']],
side:[[6,'一天 24 小時'],[9,'上午 AM，下午 PM'],[16.5,'下午 3 時＝15 時',1],[24,'跨過半夜：分兩段算']],
tryQ:'下午 8 時 45 分用 24 時制記作什麼？17:20 是下午幾時幾分？',
tryA:[[32,'20:45'],[34,'下午 5 時 20 分',1]],
sfx:[[4.6,'whoosh'],[15.6,'pop'],[19.6,'pop'],[23.3,'whoosh']],
deco(t){critter(2200,200,.8,'cat',t,'smile');tag(1950,190,'24h',48)},
stage(t){const tx0=200,tw=1100,ty=1080;const hx=h=>tx0+h/24*tw;
 let H=t<4.5?0:t<8.5?sm((t-4.5)/3.6)*24:t<12?6:t<15.5?18:t<19.5?15:t<23?21:22;
 if(t>=23){const p=sm((t-23.5)/2.5);H=22+p*8;}
 // 時間軸
 X.save();rr(tx0,ty-30,tw/2,60,30);X.fillStyle='#fdf0c4';X.fill();rr(tx0+tw/2,ty-30,tw/2,60,30);X.fillStyle='#d9d4e6';X.fill();X.restore();
 if(t>8.5&&t<12){X.save();X.strokeStyle=RED;X.lineWidth=5;rr(tx0,ty-34,tw/2,68,32);X.stroke();X.restore();tag(hx(6),ty-80,'AM',36,{sc:pop(t,8.6)})}
 if(t>12&&t<15.5){X.save();X.strokeStyle=RED;X.lineWidth=5;rr(tx0+tw/2,ty-34,tw/2,68,32);X.stroke();X.restore();tag(hx(18),ty-80,'PM',36,{sc:pop(t,12.1)})}
 for(let h=0;h<=24;h+=3)T(String(h),hx(h),ty+80,32,h===12?RED:INK,{al:'center'});
 if(t>=23){X.save();X.globalAlpha=.8;rr(hx(22),ty-22,hx(24)-hx(22),44,22);X.fillStyle='#f27a8a';X.fill();if(t>25)(rr(hx(0),ty-22,hx(6)-hx(0),44,22),X.fill());X.restore();tag(hx(23),ty-80,'2 小時',30,{sc:pop(t,24)});if(t>25.5)tag(hx(3),ty-80,'6 小時',30,{sc:pop(t,25.5)})}
 const hm=H%24;X.fillStyle=RED;X.beginPath();X.arc(hx(hm),ty,16,0,7);X.fill();
 // 時鐘
 const hh=Math.floor(hm),mm=(hm-hh)*60;clockf(420,740,170,hh,mm);
 const p12=hh===0?12:hh>12?hh-12:hh,am=hm<12?'上午':'下午';
 if(t>4.5){X.save();rr(700,620,560,240,40);X.fillStyle='#fff';X.fill();X.restore();T(`${am} ${p12} 時`,980,710,52,INK,{al:'center'});T(`${String(hh).padStart(2,'0')}:${String(Math.round(mm)%60).padStart(2,'0')}`,980,820,80,t>15.5?RED:BLU,{al:'center'})}
 critter(1330,800,.7,'cat',t,'smile');
}};

},
'8-2':()=>{
V={code:'8-2',unit:'時間',title:'時、分和秒',pal:3,stageTitle:'小雞的計時器',stageSub:'1 小時＝60 分，1 分＝60 秒',
D:43.5,TT:30.5,TE:38,
caps:[[0,'時、分、秒，','怎麼換算？'],[4.5,'長針走一圈，','60 分＝1 小時。'],[9,'秒針走一圈，','60 秒＝1 分。'],[13,'2 小時 15 分：','60×2＋15＝135 分'],[17.5,'150 秒：','150＝120＋30'],[21,'120 秒是 2 分，','150 秒＝2 分 30 秒'],[25,'跑 100 公尺 18 秒，','秒量很短的時間。'],[30.5,'換你試試：','怎麼換？'],[38,'1 小時 60 分，','1 分 60 秒！']],
side:[[6,'1 小時＝60 分'],[10,'1 分＝60 秒'],[14.5,'2 小時 15 分＝135 分'],[22,'150 秒＝2 分 30 秒',1]],
tryQ:'1 小時 40 分是幾分？200 秒是幾分幾秒？',
tryA:[[32.5,'60＋40＝100 分'],[34.5,'3 分 20 秒',1]],
sfx:[[4.6,'whoosh'],[9.1,'run',12,.3]],
deco(t){critter(2200,200,.8,'chick',t,'smile');tag(1950,190,'60',52)},
stage(t){let h=3,m=0,s=null;if(t>4.5)m=Math.min(60,sm((t-4.5)/3.5)*60);if(m>=60){h=4;m=0}if(t>9&&t<13)s=sm((t-9)/3.6)*60;
 clockf(460,880,240,h,m,{s});
 if(t>4.5&&t<9)tag(460,1195,'長針一圈＝60 分',36,{sc:pop(t,5)});if(t>9&&t<13)tag(460,1195,'秒針一圈＝60 秒',36,{sc:pop(t,9.2)});
 if(t>13){eq(1050,700,['2 小時 15 分'],52,13.2,t);eq(1050,800,['60×2','＋','15'],52,13.8,t,.3,{al:'center'});eq(1050,900,['＝','135 分'],60,14.8,t,.3,{al:'center',col:i=>RED})}
 if(t>17.5){X.save();X.globalAlpha=sm((t-17.5)/.4);rr(760,960,580,230,36);X.fillStyle='#fff';X.fill();X.restore();eq(1050,1040,['150 秒','＝','120','＋','30'],44,17.7,t,.25,{al:'center'});eq(1050,1140,['＝','2 分 30 秒'],52,21.2,t,.3,{al:'center',col:i=>RED})}
 if(t>25){const s_=pop(t,25);X.save();X.translate(460,1195);X.scale(s_,s_);tag(0,0,'100 公尺：18 秒',36,{bg:YEL,col:RED});X.restore()}
 critter(1350,600,.55,'chick',t,'smile');
}};

},
'8-3':()=>{
V={code:'8-3',unit:'時間',title:'時間的加減計算',pal:0,stageTitle:'熊貓去郊遊',stageSub:'用時間線，先湊整點',
D:43.5,TT:30.5,TE:38,
caps:[[0,'時間的加減，','用時間線來算！'],[4.5,'9 時 40 分出發，','走 35 分鐘。'],[9,'先湊到 10 時：','要 20 分'],[12.5,'再走 15 分，','是 10 時 15 分！'],[16.5,'8:50 到 11:20，','經過多久？'],[20.5,'8:50→9:00 是 10 分，','9:00→11:00 是 2 小時'],[24.5,'再加 20 分：','共 2 小時 30 分！'],[30.5,'換你試試：','幾時幾分結束？'],[38,'先湊整點，','再往下算！']],
side:[[10,'35＝20＋15'],[13.5,'9:40＋35 分＝10:15'],[25.5,'10 分＋2 小時＋20 分'],[27,'＝2 小時 30 分',1]],
tryQ:'電影 1 時 45 分開始，演了 1 小時 50 分，幾時幾分結束？',
tryA:[[32.5,'1:45→2:00 是 15 分'],[34,'再 1 小時 35 分'],[35.5,'3 時 35 分',1]],
sfx:[[9.2,'whoosh'],[12.7,'whoosh'],[20.7,'whoosh'],[22,'whoosh'],[24.7,'whoosh']],
deco(t){critter(2200,200,.8,'panda',t,'smile');tag(1950,190,'9:40',48)},
stage(t){const f=sm((t-16.5)/.6);const line=(x0,w,pts,ty)=>{X.strokeStyle=INK;X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(x0-20,ty);X.lineTo(x0+w+20,ty);X.stroke();pts.forEach(([x,l,c,dy])=>{X.fillStyle=c||INK;X.beginPath();X.arc(x,ty,12,0,7);X.fill();T(l,x,ty+70+(dy||0),40,c||INK,{al:'center'})})};
 if(f<1){X.globalAlpha=1-f;const ty=980;const A=260,B=260+20*24,C=260+35*24;
  line(A,35*24,[[A,'9:40'],...(t>9?[[B,'10:00',BLU]]:[]),...(t>12.5?[[C,'10:15',RED]]:[])],ty);
  if(t>9){const p=sm((t-9.2)/.6);X.save();X.globalAlpha*=p;arrowA(A,ty-20,B,ty-20,BLU,6,1.2);T('20 分',(A+B)/2,ty-110,40,BLU,{al:'center'});X.restore()}
  if(t>12.5){const p=sm((t-12.7)/.6);X.save();X.globalAlpha*=p;arrowA(B,ty-20,C,ty-20,RED,6,1);T('15 分',(B+C)/2,ty-100,40,RED,{al:'center'});X.restore()}
  clockf(1200,780,150,t<12.5?9:10,t<9?40:t<12.5?0:15);X.globalAlpha=1}
 if(t>=16.5){X.globalAlpha=sm((t-16.7)/.5);const ty=930,u=6.2;const x=m=>200+(m-530)*u;
  line(200,(680-530)*u,[[x(530),'8:50'],...(t>20.5?[[x(540),'9:00',BLU,55]]:[]),...(t>22?[[x(660),'11:00',BLU,55]]:[]),...(t>24.5?[[x(680),'11:20',RED]]:[])],ty);
  if(t>20.5){arrowA(x(530),ty-20,x(540),ty-20,BLU,5,.6);T('10 分',x(535),ty-90,34,BLU,{al:'center'})}
  if(t>22){arrowA(x(540),ty-20,x(660),ty-20,BLU,6,1.6);T('2 小時',x(600),ty-130,40,BLU,{al:'center'})}
  if(t>24.5){arrowA(x(660),ty-20,x(680),ty-20,RED,5,.6);T('20 分',x(670),ty-90,34,RED,{al:'center'})}
  if(t>26)tag(760,1200,'共 2 小時 30 分',46,{sc:pop(t,26),bg:YEL,col:RED});X.globalAlpha=1}
 critter(1330,1160,.75,'panda',t,t>12.5&&t<16.5||t>26?'happy':'smile');
}};

},
'9-1':()=>{
V={code:'9-1',unit:'統計表',title:'報讀一維表格',pal:1,stageTitle:'小鼠的文具店',stageSub:'價目表和票價表',
D:43.5,TT:30.5,TE:38,
caps:[[0,'看表格，','找到需要的資料！'],[4.5,'文具價目表：','名稱對應價錢。'],[8.5,'鉛筆一枝 12 元，','2 枝是 24 元。'],[12.5,'再買一把尺 25 元，','共 49 元。'],[16.5,'遊樂園票價表：','全票、半票不一樣。'],[20.5,'3 張全票：','120×3＝360'],[24,'2 張半票 120 元，','共 480 元！'],[30.5,'換你試試：','要找回幾元？'],[38,'先找對那一行，','再計算！']],
side:[[9,'鉛筆 12×2＝24'],[13.5,'24＋25＝49 元'],[21,'全票 120×3＝360'],[25,'360＋120＝480 元',1]],
tryQ:'用 100 元買 1 本筆記本和 2 個橡皮擦，要找回幾元？',
tryA:[[32.5,'30＋15×2＝60'],[34,'100－60'],[35.5,'找 40 元',1]],
sfx:[[8.7,'pop'],[12.7,'pop'],[20.7,'pop'],[24.2,'pop']],
deco(t){critter(2200,200,.8,'mouse',t,'smile');obj('book',1900,200,1.1);obj('ball',2010,200,1.1)},
stage(t){const f=sm((t-16.5)/.6);
 if(f<1){X.globalAlpha=1-f;const rows=[['品名','價錢'],['鉛筆','12 元'],['橡皮擦','15 元'],['尺','25 元'],['筆記本','30 元']];
  grid2(220,620,[260,220],96,rows,{head:1,fs:40,vis:i=>sm((t-4.5-i*.25)/.3),fill:i=>i===0?'#3b3552':(t>8.5&&t<12.5&&i===1)||(t>12.5&&(i===1||i===3))?YEL:'#fff'});
  if(t>8.5)eq(1050,760,['12','×','2','＝','24'],56,8.7,t,.25,{al:'center'});if(t>12.5)eq(1050,880,['24','＋','25','＝','49'],56,12.7,t,.25,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
 if(t>=16.5){X.globalAlpha=sm((t-16.7)/.5);const rows=[['票種','票價'],['全票','120 元'],['半票','60 元'],['敬老票','60 元']];
  grid2(220,640,[260,220],100,rows,{head:1,fs:40,vis:i=>sm((t-16.8-i*.25)/.3),fill:i=>i===0?'#3b3552':(t>20.5&&t<24&&i===1)||(t>24&&i===2)?YEL:'#fff'});
  [0,1,2].forEach(i=>critter(800+i*120,1150,.5,'bear',t,'happy',{ph:i}));[0,1].forEach(i=>critter(1180+i*100,1170,.38,'bunny',t,'happy',{ph:i+3}));
  if(t>20.5)eq(1050,720,['120','×','3','＝','360'],52,20.7,t,.25,{al:'center'});if(t>24)eq(1050,830,['360','＋','120','＝','480'],52,24.2,t,.25,{al:'center',col:i=>i===4?RED:INK});X.globalAlpha=1}
}};

},
'9-2':()=>{
const TT1=[['節次','一','二','三','四','五'],['第 1 節','國語','數學','國語','英語','自然'],['第 2 節','數學','國語','社會','數學','國語'],['第 3 節','自然','體育','數學','國語','音樂'],['第 4 節','英語','社會','美勞','體育','數學']];
const TT2=[['車次','甲站','乙站','丙站','丁站'],['101','08:10','08:35','09:05','09:30'],['103','09:20','09:45','—','10:35'],['105','10:40','11:05','11:35','12:00']];
V={code:'9-2',unit:'統計表',title:'報讀二維表格',pal:2,stageTitle:'小熊的功課表',stageSub:'橫的、直的一起看',
D:44,TT:31,TE:38.5,
caps:[[0,'二維表格，','橫的直的一起看！'],[4.5,'功課表：','上面星期，左邊節次。'],[9,'星期三第 3 節？','往下、往右找交叉！'],[13,'交叉的格子：','數學！'],[16.5,'火車時刻表：','橫看車次，直看站名。'],[21,'101 車次：','08:10 出發，09:30 到'],[25,'要坐多久？','1 小時 20 分鐘'],[31,'換你試試：','「—」是什麼？'],[38.5,'找交叉的格子，','就是答案！']],
side:[[10,'直的找星期，橫的找節次'],[14,'星期三第 3 節：數學',1],[22,'101：08:10→09:30'],[26,'坐 1 小時 20 分鐘']],
tryQ:'時刻表上的「—」代表什麼？103 車次會停丙站嗎？',
tryA:[[33,'「—」表示不停'],[35,'103 不停丙站',1]],
sfx:[[9.3,'whoosh'],[10.5,'whoosh'],[13.1,'chime'],[21.3,'whoosh']],
deco(t){critter(2200,200,.8,'bear',t,'smile');tag(1950,190,'星期三',40)},
stage(t){const f=sm((t-16.5)/.6);const tbl=(x,y,cw,rh,rows,hl)=>{rows.forEach((r,i)=>{let cx=x;r.forEach((c,j)=>{const head=i===0||j===0;const H=hl(i,j);X.save();rr(cx,y+i*rh,cw[j]-8,rh-8,16);X.fillStyle=H===2?YEL:H===1?'#fde1c4':head?'#3b3552':'#fff';X.fill();X.restore();T(c,cx+(cw[j]-8)/2,y+i*rh+rh*.6,34,head&&!H?'#fff':(H===2?RED:INK),{al:'center'});cx+=cw[j]})})};
 if(f<1){X.globalAlpha=1-f;const col=t>9.3?3:-1,row=t>10.5?3:-1;tbl(200,620,[150,150,150,150,150,150],100,TT1,(i,j)=>t>13&&i===3&&j===3?2:(j===col&&i>0&&t>9.3&&i<=3)||(i===row&&j>0&&j<=3)?1:0);
  if(t>9.3){const p=sm((t-9.3)/.8);X.strokeStyle=RED;X.lineWidth=6;X.beginPath();X.moveTo(200+3*150+71,690);X.lineTo(200+3*150+71,690+p*230);X.stroke()}
  if(t>10.5){const p=sm((t-10.5)/.8);X.strokeStyle=BLU;X.lineWidth=6;X.beginPath();X.moveTo(290,920+3*0);X.lineTo(290+p*370,920);X.stroke()}
  X.globalAlpha=1}
 if(t>=16.5){X.globalAlpha=sm((t-16.7)/.5);tbl(220,640,[160,180,180,180,180],110,TT2,(i,j)=>t>21&&i===1&&(j===1||j===4)?2:t>21&&i===1?1:0);
  if(t>25){const s=pop(t,25);X.save();X.translate(760,1150);X.scale(s,s);tag(0,0,'09:30－08:10＝1 小時 20 分',40,{bg:YEL,col:RED});X.restore()}X.globalAlpha=1}
}};

},
'9-3':()=>{
V={code:'9-3',unit:'統計表',title:'製作統計表',pal:3,stageTitle:'全班點心投票',stageSub:'分類、計數、做成表格',
D:44,TT:31,TE:38.5,
caps:[[0,'全班投票：','最喜歡哪種點心？'],[4.5,'一張張分類，','畫「正」字記錄。'],[10,'一筆是 1 票，','一個正字是 5 票。'],[14.5,'數一數，','填進統計表。'],[18.5,'蘋果 7 票最多，','糖果 4 票最少。'],[22.5,'蘋果比餅乾多','7－6＝1 票'],[26,'全班共','7＋6＋4＝17 人'],[31,'換你試試：','哪一種最少？'],[38.5,'先分類計數，','再整理成表格！']],
side:[[11,'一個正＝5 票'],[19,'蘋果最多，糖果最少'],[23.5,'7－6＝1 票'],[27,'共 17 人',1]],
tryQ:'如果再多 3 人投糖果，哪一種點心票數最少？',
tryA:[[33,'糖果 4＋3＝7'],[35,'餅乾 6 票最少',1]],
sfx:[[4.8,'run',17,.25]],
deco(t){critter(2200,200,.8,'cat',t,'smile');T('正',1950,230,90,RED,{al:'center'})},
stage(t){const votes=['apple','cookie','candy','apple','cookie','apple','apple','candy','cookie','apple','cookie','candy','apple','cookie','apple','candy','cookie'];const K=['apple','cookie','candy'],N=['蘋果','餅乾','糖果'];const cnt=[0,0,0];
 const f=sm((t-14.5)/.6);
 if(f<1){X.globalAlpha=1-f;K.forEach((k,j)=>{const x=560+j*260;obj(k,x-60,660,1.1);T(N[j],x+10,680,40,INK)});
  votes.forEach((k,i)=>{const j=K.indexOf(k);const ts=4.8+i*.25;const p=sm((t-ts)/.25);if(p>=1)cnt[j]++;const sx=220+(i%3)*80,sy=700+Math.floor(i/3)*80;if(p<1){obj(k,lerp(sx,560+j*260,p),lerp(sy,760,p),.8)}});
  K.forEach((k,j)=>{T(tally(cnt[j]),560+j*260,860,72,RED,{al:'center',w:500})});
  if(t>10)tag(830,1020,'正＝5 票',40,{sc:pop(t,10.2),bg:YEL});X.globalAlpha=1}
 if(t>=14.5){X.globalAlpha=sm((t-14.7)/.5);const rows=[['點心','蘋果','餅乾','糖果','合計'],['票數','7','6','4',t>26?'17':'']];
  grid2(240,680,[200,200,200,200,200],120,rows,{head:1,fs:46,vis:i=>sm((t-14.8-i*.4)/.4),fill:i=>i===0?'#3b3552':'#fff',col:(i,j)=>(t>18.5&&j===1)?RED:(t>18.5&&j===3)?BLU:INK});
  if(t>22.5)eq(740,1060,['7','－','6','＝','1'],60,22.7,t,.25,{al:'center',col:i=>i===4?RED:INK});
  if(t>26)eq(740,1180,['7','＋','6','＋','4','＝','17'],56,26.2,t,.2,{al:'center',col:i=>i===6?RED:INK});X.globalAlpha=1}
 critter(1330,1160,.75,'cat',t,t>18.5?'happy':'smile');
}};

}
};
return {attach(c){C=c;X=c.getContext('2d')},load(k){SPECS[k]();return {D:V.D,text:SPECS[k].toString()+'重點換你試試'}},draw(t){S_=C.width/W;X.setTransform(S_,0,0,S_,0,0);X.globalAlpha=1;draw(Math.min(t,V.D-1.7))}}})();
