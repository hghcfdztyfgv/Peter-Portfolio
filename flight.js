(()=>{
 const $=s=>document.getElementById(s), small=!!$('preview'), cv=$('preview')||$('sim'), ctx=cv.getContext('2d');
 const ticks=$('time'),play=$('play'),mode=$('mode');
 const target=traces.hover.map((_,i)=>{const t=i*.03;return [2*Math.cos(2*t)+t-2,Math.cos(t)-1,2*Math.sin(t)]});
 let index=399,running=false,origin,frame;
 function draw(){
  const w=cv.clientWidth,h=cv.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2);
  if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const path=traces[small?'hover':mode.value];
  function xy([x,y,z]){return [w*(.295+.052*x+.081*y),h*(.607-.019*x+.069*y-.143*z)]}
  function curve(list,c,width,dash=[]){
   ctx.beginPath();ctx.setLineDash(dash);ctx.strokeStyle=c;ctx.lineWidth=width;ctx.lineJoin='round';
   list.forEach((v,i)=>{const p=xy(v);if(i)ctx.lineTo(...p);else ctx.moveTo(...p)});ctx.stroke();
  }
  function dot(v,color,r){ctx.fillStyle=color;ctx.beginPath();ctx.arc(...xy(v),r,0,2*Math.PI);ctx.fill()}
  for(let x=-1;x<=12;x++)curve([[x,-2,-2],[x,.5,-2]],'#504d55',.9);
  for(let j=-2;j<=.5;j+=.5)curve([[-1,j,-2],[12,j,-2]],'#504d55',.9);
  curve(target,'#ffda87',small?1.6:2,[6,5]);curve(path.slice(0,index+1),'#ff788b',small?2.3:3);
  dot(target[index],'#ffda87',4);dot(path[index],'#ff788b',5);dot(path[index],'#24232a',2.2);
  if(!small){ticks.value=index*.03;$('seconds').value=(index*.03).toFixed(1)+' s'}
 }
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 new ResizeObserver(draw).observe(cv);
 draw();
 if(small){
  // Show a single short preview when this project scrolls into view.
  if(motion.matches)return;
  const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return;
   observer.disconnect();
   const start=performance.now();
   function preview(now){
    index=motion.matches?399:Math.min(399,Math.max(0,Math.floor((now-start)/12)));
    draw();
    if(index<399)requestAnimationFrame(preview);
   }
   requestAnimationFrame(preview);
  },{threshold:.2});
  observer.observe(cv);
  return;
 }
 function stop(){running=false;cancelAnimationFrame(frame);play.textContent=index===399?'Replay':'Play'}
 function tick(now){
  index=Math.max(0,Math.min(399,Math.floor((now-origin)/30)));
  draw();
  if(index===399)stop();
  else frame=requestAnimationFrame(tick);
 }
 function start(){
  if(index===399)index=0;
  running=true;
  play.textContent='Pause';
  origin=performance.now()-index*30;
  frame=requestAnimationFrame(tick);
 }
 play.onclick=()=>running?stop():start();
 mode.onchange=draw;
 ticks.oninput=()=>{index=Math.round(Number(ticks.value)/.03);stop();draw()};
 motion.addEventListener('change',()=>{if(motion.matches)stop()});
 if(!motion.matches)start();
})();
