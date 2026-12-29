const target=new Date('2027-01-01T00:00:00+02:00');
const ids=['days','hours','minutes','seconds'];
function updateCountdown(){
  const diff=Math.max(0,target.getTime()-Date.now()),t=Math.floor(diff/1000);
  const values=[Math.floor(t/86400),Math.floor(t%86400/3600),Math.floor(t%3600/60),t%60];
  ids.forEach((id,i)=>document.getElementById(id).textContent=String(values[i]).padStart(2,'0'));
  if(diff===0)document.getElementById('countdownCaption').textContent='Happy New Year 2027. May life be gentle and beautiful to you.';
}
updateCountdown();setInterval(updateCountdown,1000);

const canvas=document.getElementById('constellation'),ctx=canvas.getContext('2d');
let stars=[];
function resize(){
  canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  stars=Array.from({length:Math.min(75,Math.floor(innerWidth/12))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:.5+Math.random()*1.2,a:.2+Math.random()*.6,p:Math.random()*6.28}));
}
resize();addEventListener('resize',resize);
function twinkle(){
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for(const s of stars){s.p+=.012;ctx.globalAlpha=s.a*(.55+.45*Math.sin(s.p));ctx.fillStyle='#e8dcff';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();}
  ctx.globalAlpha=1;requestAnimationFrame(twinkle);
}
twinkle();

// Fireworks use their own overlay so the starfield animation never erases them.
const fireworks=document.createElement('canvas');
fireworks.id='fireworks';fireworks.setAttribute('aria-hidden','true');
Object.assign(fireworks.style,{position:'fixed',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'4'});
document.body.appendChild(fireworks);
const fx=fireworks.getContext('2d');let particles=[],raf=0,autoFireworks=false,lastAutoBurst=0;
function sizeFireworks(){fireworks.width=innerWidth*devicePixelRatio;fireworks.height=innerHeight*devicePixelRatio;fx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);}
sizeFireworks();addEventListener('resize',sizeFireworks);
const colors=['#f3d9a1','#d9c5ff','#fff4dc','#bca5ff','#f5a9d4'];
function launch(x,y){
  const color=colors[Math.floor(Math.random()*colors.length)],count=65+Math.floor(Math.random()*28);
  for(let i=0;i<count;i++){const angle=Math.PI*2*i/count,speed=1.5+Math.random()*4.2;particles.push({x,y,px:x,py:y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:55+Math.random()*28,max:83,color,size:1+Math.random()*1.8});}
}
function frame(now){
  fx.clearRect(0,0,innerWidth,innerHeight);
  if(autoFireworks&&now-lastAutoBurst>1250){launch(innerWidth*(.18+Math.random()*.64),innerHeight*(.18+Math.random()*.42));lastAutoBurst=now;}
  particles=particles.filter(p=>p.life>0);
  for(const p of particles){
    p.px=p.x;p.py=p.y;p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.992;p.life--;
    fx.globalAlpha=Math.max(0,p.life/p.max);
    fx.strokeStyle=p.color;fx.lineWidth=p.size;fx.beginPath();fx.moveTo(p.px,p.py);fx.lineTo(p.x,p.y);fx.stroke();
    fx.fillStyle=p.color;fx.beginPath();fx.arc(p.x,p.y,p.size,0,Math.PI*2);fx.fill();
  }
  fx.globalAlpha=1;
  if(particles.length||autoFireworks)raf=requestAnimationFrame(frame);else{cancelAnimationFrame(raf);raf=0;}
}
function startFrame(){if(!raf)raf=requestAnimationFrame(frame);}
function celebrate(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  launch(innerWidth*(.25+Math.random()*.5),innerHeight*(.2+Math.random()*.4));
  setTimeout(()=>launch(innerWidth*(.2+Math.random()*.6),innerHeight*(.18+Math.random()*.45)),320);
  setTimeout(()=>launch(innerWidth*(.2+Math.random()*.6),innerHeight*(.18+Math.random()*.45)),680);
  startFrame();
}
const celebrateButton=document.getElementById('celebrate');
celebrateButton.addEventListener('click',()=>{celebrate();celebrateButton.textContent='A little stardust, just for you ✨';});
const countdown=document.getElementById('2027');
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.some(entry=>entry.isIntersecting);
    autoFireworks=visible&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(autoFireworks)startFrame();
  },{threshold:.28});
  observer.observe(countdown);
}

let installPrompt=null;
const installButton=document.getElementById('installApp');
if(installButton){
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();installPrompt=event;installButton.hidden=false;
  });
  window.addEventListener('appinstalled',()=>{installPrompt=null;installButton.textContent='Jeje is installed ✓';installButton.disabled=true;});
  function playInstallSound(){try{const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return;const audio=new AudioContext();[660,880].forEach((frequency,index)=>{const oscillator=audio.createOscillator(),gain=audio.createGain();oscillator.type='sine';oscillator.frequency.value=frequency;gain.gain.setValueAtTime(.0001,audio.currentTime+index*.11);gain.gain.exponentialRampToValueAtTime(.075,audio.currentTime+index*.11+.025);gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+index*.11+.22);oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(audio.currentTime+index*.11);oscillator.stop(audio.currentTime+index*.11+.24);});setTimeout(()=>audio.close(),700);}catch{}}
  installButton.addEventListener('click',async()=>{playInstallSound();if(!installPrompt){installButton.textContent='To install Jeje, open your browser menu and choose “Install app” or “Add to Home screen”.';return;}const promptEvent=installPrompt;installPrompt=null;await promptEvent.prompt();const choice=await promptEvent.userChoice;if(choice.outcome==='accepted')installButton.textContent='Installing Jeje…';else installButton.textContent='Install Jeje ✧';});
}
if('serviceWorker'in navigator){
  addEventListener('load',()=>navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
}
