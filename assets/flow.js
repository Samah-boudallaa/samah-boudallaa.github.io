// A schematic flow field, not a chart of measured values. Rasterise only on
// resize or theme change. The moving markers reuse the static paths.
(()=>{
 const canvas=document.querySelector('#wave'), root=document.documentElement;
 const ctx=canvas.getContext('2d'), motion=document.querySelector('#motion');
 if(!ctx) return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let paused=reduce.matches, visible=false, raf=0, last=0, tick=0;
 let buffer=document.createElement('canvas'),g=buffer.getContext('2d');
 const sin=Math.sin,exp=Math.exp;
 function point(u,v) {
   let x=u*745-42+v*41*sin(u*6.28-.7);
   const crest=exp(-(((u-.765+.09*v)/.146)**2));
   const trough=exp(-(((u-.48+.055*v)/.17)**2));
   const shoulder=exp(-(((u-.22-.042*v)/.137)**2));
   let y=245+v*60 + (42+v*28)*trough - (119-52*v)*crest - (48+13*v)*shoulder;
   y+=32*sin(v*3.4+u*8.7-3.4)+15*sin(v*4.6-u*7.8+.8)+18*v*sin(u*14);
   return [x,y];
 }
 function render(){
  let scale=Math.min(3,Math.max(1,canvas.clientWidth/660*Math.max(2,devicePixelRatio)));
  buffer.width=canvas.width=Math.round(660*scale);
  buffer.height=canvas.height=Math.round(460*scale);
  g.setTransform(scale,0,0,scale,0,0);
  const night=root.dataset.theme==='dark';
  const ink=night?'#4888ff':'#1446f5', edge=night?'#52deff':'#1677ff';
  // Faint construction marks at the edges of the grid
  g.strokeStyle=night?'#8bb6ff77':'#406aa777';g.lineWidth=.8;
  for(const x of [50,610]) for(const y of [65,400]){
   g.beginPath();g.moveTo(x-5,y);g.lineTo(x+5,y);g.moveTo(x,y-5);g.lineTo(x,y+5);g.stroke();
  }
  for(let k=0;k<=95;k++){
   const v=k/47.5-1;
   const clr=g.createLinearGradient(0,0,660,0);
   clr.addColorStop(0,edge+'00');clr.addColorStop(.15,edge+'bc');clr.addColorStop(.38,ink);
   clr.addColorStop(.7,ink);clr.addColorStop(.86,edge);clr.addColorStop(.995,ink+'00');
   g.strokeStyle=clr;g.fillStyle=clr;
   g.globalAlpha=(night ? .36 : .37)+(k%6===1 ? .23 : 0);
   g.lineWidth=(k%6===1 ? .86 : .46);
   g.beginPath();
   for(let j=0;j<=260;j++) g.lineTo(...point(j/260,v));
   g.stroke();
   g.globalAlpha=(.6+.34*(.5+.5*sin(v*8+1)));
   g.beginPath();
   for(let j=0;j<=150;j++){
    const u=j/150,[x,y]=point(u,v);
    const r=(.57+.55*(k%3===0?1:.45))*(1.05+.19*sin(u*22+v*5));
    g.moveTo(x+r,y);g.arc(x,y,r,0,2*Math.PI);
   }
   g.fill();
  }
  g.globalAlpha=1;
  // Feather the sheet where it meets the edges of the plot.
  const mask=g.createLinearGradient(0,0,660,0);
  for(const [offset,alpha] of [[0,0],[.14,1],[.84,1],[1,0]])mask.addColorStop(offset,'rgba(0,0,0,'+alpha+')');
  g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,660,460);
  g.globalCompositeOperation='source-over';
  paint();
 }
 function paint(){
  ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(buffer,0,0);
  ctx.setTransform(canvas.width/660,0,0,canvas.height/460,0,0);
  if(!paused)for(let k=0;k<9;k++){
   const u=(tick*(.000051+(k%3)*.000014)+k*.151)%1;
   let [x,y]=point(u,sin(k*6.8+2)*.94);
   ctx.globalAlpha=Math.min(1,u*9,(1-u)*9);
   ctx.beginPath();ctx.arc(x,y,2.6,0,Math.PI*2);ctx.fillStyle=root.dataset.theme==='dark'?'#7cffff':'#003bd8';ctx.fill();
   ctx.strokeStyle='#ffffffce';ctx.lineWidth=1;ctx.stroke();
  }
  ctx.globalAlpha=1;
 }
 function loop(now){
  if(now-last>40){tick+=Math.min(80,now-last);last=now;paint()}
  raf=requestAnimationFrame(loop)
 }
 function sync(){
  cancelAnimationFrame(raf);
  const fr=root.lang==='fr';
  motion.classList.toggle('paused',paused);
  motion.title=paused?(fr?'Animer le flux':'Play animation'):(fr?'Suspendre l’animation':'Pause animation');
  motion.setAttribute('aria-label',motion.title);
  paint();
  if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(loop)
 }
 motion.onclick=()=>{paused=!paused;sync()};
 reduce.addEventListener('change',()=>{paused=reduce.matches;sync()});
 document.addEventListener('visibilitychange',sync);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas);
 new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['data-theme']});
 new ResizeObserver(render).observe(canvas);render();sync();
})();
