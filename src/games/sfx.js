/* ---------- 音效：程式即時合成的短音，沒有音檔 ---------- */
const SFX=(()=>{let ac=null,out=null,on=true,q=null,qp=0,lt=0;const log=[],P={tick:0,tap:1,good:2,no:3,ok:4,done:5};
 try{on=localStorage.getItem('mathGameSound')!=='off'}catch(e){}
 const tone=(c,o,f,t,d,v,to)=>{const s=c.createOscillator(),g=c.createGain();s.type='triangle';s.frequency.setValueAtTime(f,t);if(to)s.frequency.exponentialRampToValueAtTime(to,t+d*.7);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(g).connect(o);s.start(t);s.stop(t+d+.02)};
 /* tick 拖拉、tap 點選、good 一小步對了、ok 答對、no 再試一次（輕柔的低音）、done 整課完成 */
 const N={tick:(c,o,t)=>tone(c,o,1150,t,.03,.05),tap:(c,o,t)=>tone(c,o,470,t,.075,.13,690),good:(c,o,t)=>{tone(c,o,784,t,.11,.16);tone(c,o,988,t+.07,.16,.16)},
  ok:(c,o,t)=>[784,1047,1319].forEach((f,i)=>tone(c,o,f,t+i*.085,i===2?.42:.2,.2)),no:(c,o,t)=>{tone(c,o,330,t,.15,.17);tone(c,o,277,t+.12,.22,.15)},
  done:(c,o,t)=>[523,659,784,1047].forEach((f,i)=>tone(c,o,f,t+i*.12,i===3?.75:.26,.2))};
 const wake=()=>{if(!on)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(!ac){ac=new A();out=ac.createGain();out.gain.value=1.7;out.connect(ac.destination)}if(ac.state!=='running')ac.resume().catch(()=>{})}catch(e){ac=null}};
 const now=k=>{log.push(k);if(log.length>200)log.shift();if(!ac)return;const go=()=>{try{N[k](ac,out,ac.currentTime+.01)}catch(e){}};if(ac.state==='running')go();else ac.resume().then(go).catch(()=>{})};
 /* 同一下只出最重要的那一聲 */
 const play=k=>{if(!on)return;if(k==='tick'){const t=performance.now();if(t-lt<70)return;lt=t}if(q&&P[k]<=qp)return;const f=!q;q=k;qp=P[k];if(f)setTimeout(()=>{const x=q;q=null;qp=0;now(x)},0)};
 return {play,wake,N,log,get on(){return on},toggle(){on=!on;try{localStorage.setItem('mathGameSound',on?'on':'off')}catch(e){}if(on){wake();play('tap')}},rest(){if(ac&&ac.state==='running')setTimeout(()=>{if(!root||root.hidden)ac.suspend().catch(()=>{})},900)}}})();
