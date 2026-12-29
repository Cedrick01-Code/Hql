const target = new Date('2027-01-01T00:00:00+02:00'); // Kigali time
const ids=['days','hours','minutes','seconds'];let celebrated=false;
function updateCountdown(){const diff=Math.max(0,target.getTime()-Date.now()),total=Math.floor(diff/1000);const vals=[Math.floor(total/86400),Math.floor(total%86400/3600),Math.floor(total%3600/60),total%60];ids.forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,'0'));if(diff===0){document.getElementById('countdownCaption').textContent='Happy New Year 2027! May it be a wonderful year.';document.body.classList.add('is-new-year');if(!celebrated){celebrated=true;launchFireworks(12000)}}}
updateCountdown();setInterval(updateCountdown,1000);
const snow=document.getElementById('snow');for(let i=0;i<75;i++){const f=document.createElement('span');f.className='snowflake';f.textContent=Math.random()>.72?'❄':'•';f.style.left=Math.random()*100+'%';f.style.fontSize=(7+Math.random()*13)+'px';f.style.animationDuration=(9+Math.random()*17)+'s';f.style.animationDelay=(-Math.random()*24)+'s';f.style.setProperty('--drift',(Math.random()*110-55)+'px');snow.appendChild(f)}
const dialog=document.getElementById('giftDialog');document.getElementById('openGift').addEventListener('click',()=>dialog.showModal());document.getElementById('closeGift').addEventListener('click',()=>dialog.close());document.getElementById('giftContinue').addEventListener('click',()=>{dialog.close();document.getElementById('countdown').scrollIntoView({behavior:'smooth'})});
const canvas=document.getElementById('fireworks'),ctx=canvas.getContext('2d');let particles=[],raf=null,until=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0)}addEventListener('resize',resize);resize();
function burst(x,y){const hue=Math.random()*360;for(let i=0;i<85;i++){const a=2*Math.PI*i/85,s=1.2+Math.random()*4.8;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*40,max:95,hue,size:1+Math.random()*2.5})}}
function frame(){ctx.clearRect(0,0,innerWidth,innerHeight);particles=particles.filter(p=>p.life>0);for(const p of particles){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=`hsl(${p.hue} 100% 68%)`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;if(Date.now()<until&&Math.random()<.09)burst(45+Math.random()*(innerWidth-90),45+Math.random()*innerHeight*.55);if(Date.now()<until||particles.length)raf=requestAnimationFrame(frame);else{ctx.clearRect(0,0,innerWidth,innerHeight);raf=null}}
function launchFireworks(ms=7000){until=Date.now()+ms;burst(innerWidth*.25,innerHeight*.28);burst(innerWidth*.72,innerHeight*.25);if(!raf)frame()}document.getElementById('replayFireworks').addEventListener('click',()=>launchFireworks());


// Gentle in-page install invitation. Browsers do not permit unsolicited
// operating-system notifications to be used as install prompts.
const installNudge = document.getElementById('installNudge');
const installButton = document.getElementById('installButton');
const dismissInstall = document.getElementById('dismissInstall');
let installPromptEvent = null;
let installDismissed = false;
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function showInstallNudge() {
  if (!isStandalone && !installDismissed && installNudge) installNudge.hidden = false;
}
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPromptEvent = event;
  showInstallNudge();
});
window.addEventListener('appinstalled', () => {
  installNudge.hidden = true;
  installPromptEvent = null;
});
if (!isStandalone) window.setTimeout(showInstallNudge, 1800);
installButton?.addEventListener('click', async () => {
  if (installPromptEvent) {
    installPromptEvent.prompt();
    await installPromptEvent.userChoice;
    installPromptEvent = null;
    installNudge.hidden = true;
  } else if (isIOS) {
    alert('To keep this little surprise on your phone: tap the Share button in Safari, then choose “Add to Home Screen”.');
  } else {
    alert('Open your browser menu and choose “Install app” or “Add to Home screen”, if available.');
  }
});
dismissInstall?.addEventListener('click', () => {
  installDismissed = true;
  installNudge.hidden = true;
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

const memoryDialog=document.getElementById('memoryDialog');
const memoryImage=document.getElementById('memoryImage');
const memoryVideo=document.getElementById('memoryVideo');
document.querySelectorAll('.memory-open').forEach(button=>button.addEventListener('click',()=>{
 const img=button.querySelector('img');memoryVideo.pause();memoryVideo.classList.remove('active-media');memoryImage.src=img.src;memoryImage.alt=img.alt;memoryImage.classList.add('active-media');memoryDialog.showModal();
}));
document.getElementById('playMemory').addEventListener('click',()=>{
 memoryImage.classList.remove('active-media');memoryVideo.classList.add('active-media');memoryVideo.src='/assets/memories/1000015162.mp4';memoryDialog.showModal();memoryVideo.play().catch(()=>{});
});
document.getElementById('closeMemory').addEventListener('click',()=>{memoryVideo.pause();memoryDialog.close()});
memoryDialog.addEventListener('click',event=>{if(event.target===memoryDialog){memoryVideo.pause();memoryDialog.close()}});
