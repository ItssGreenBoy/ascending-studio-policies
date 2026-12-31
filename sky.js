const sky=document.querySelector('#sky'), ctx=sky.getContext('2d'), toggle=document.querySelector('button');
const img=document.querySelector('.banner img'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=motion.matches, frame, last=0, time=0, stars=[];
try{paused=sessionStorage.starsOff===undefined?paused:sessionStorage.starsOff==='true'}catch{}
if(img){
 const freeze=()=>{const still=document.querySelector('#still');still.width=img.naturalWidth;still.height=img.naturalHeight;still.getContext('2d').drawImage(img,0,0)};
 if(img.complete&&img.naturalWidth)freeze();else img.addEventListener('load',freeze);
}
const spark=new Path2D('M0 -1 Q.06 -.06 1 0 Q.06 .06 0 1 Q-.06 .06 -1 0 Q-.06 -.06 0 -1');
function paint(){
 const w=innerWidth,h=innerHeight;
 ctx.clearRect(0,0,w,h);
 ctx.fillStyle='white';
 for(const s of stars){
  const y=(s.y+time*s.speed)%(h+120)-40,x=(s.x+w+80-y*.14)%(w+80)-40;
  ctx.globalAlpha=s.alpha*(.75+.25*Math.sin(s.x+time*1.6));
  if(s.size<2){ctx.fillRect(x,y,s.size,s.size);continue}
  ctx.save();ctx.translate(x,y);
  if(s.speed>65){
   const trail=ctx.createLinearGradient(0,0,0,-72);trail.addColorStop(0,'#ffffffaa');trail.addColorStop(1,'#fff0');
   ctx.strokeStyle=trail;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(10,-72);ctx.stroke()
  }
  ctx.shadowBlur=10;ctx.shadowColor='white';ctx.scale(s.size,s.size*1.2);ctx.fill(spark);ctx.restore()
 }
}
function resize(){
 const d=Math.min(devicePixelRatio,2);
 sky.width=innerWidth*d;sky.height=innerHeight*d;ctx.setTransform(d,0,0,d,0,0);
 stars=Array.from({length:Math.min(650,innerWidth*innerHeight/2100+70)},(_,i)=>{
  const big=i%19===0;
  return {x:Math.random()*(innerWidth+80),y:Math.random()*(innerHeight+120),size:big?3+Math.random()*7:.45+Math.random(),alpha:big?.94:.25+Math.random()*.55,speed:big?(i%57===0?100:24):4+Math.random()*14}
 });paint()
}
function animate(now){
 if(now-last>=32){time+=Math.min(now-last,65)/1000;last=now;paint()}
 frame=requestAnimationFrame(animate)
}
function update(){
 cancelAnimationFrame(frame);document.body.classList.toggle('paused',paused);
 toggle.textContent=paused?'Play stars':'Pause stars';toggle.hidden=false;
 if(!paused)frame=requestAnimationFrame(animate)
}
toggle.onclick=()=>{paused=!paused;try{sessionStorage.starsOff=String(paused)}catch{}update()};
motion.onchange=e=>{paused=e.matches;update()};
addEventListener('resize',resize);resize();update();
