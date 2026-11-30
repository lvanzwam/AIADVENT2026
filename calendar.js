import {config} from './config.js';
import {renderGift} from './gifts.js';

const local = ['127.0.0.1','localhost','[::1]'].includes(location.hostname);
const preview = local && !new URLSearchParams(location.search).has('daily');
const key = 'ai-advent-2026.';
const get = k => { try {return localStorage.getItem(key+k)} catch {return null} };
const save = (k,v) => {try {localStorage.setItem(key+k,v)} catch {notify('Progress is available for this visit only.')}};
let early = get('early') === 'yes';
const seen = n => get('day.'+n) === 'yes' || sessionSeen.has(n);
const sessionSeen = new Set();
const doors=document.querySelector('#doors'), modal=document.querySelector('dialog'), content=document.querySelector('#content');
let active=null, opening, toastTimer;
function track(name){try {window.umami?.track(name)} catch {}}
function notify(msg) {
  const box=document.querySelector('#toast'); box.textContent=msg;box.classList.add('visible');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>box.classList.remove('visible'),5000);
}
function available(n){return preview || early || new Date() >= new Date(2026,11,n)}
function update(){
  doors.querySelectorAll('button').forEach((b,i)=>{
    const n=i+1; b.classList.toggle('seen',seen(n)); b.classList.toggle('available',available(n));
    b.setAttribute('aria-label','December '+n+(available(n)?(seen(n)?', revisit gift':', open gift'):', available December '+n));
    b.title=b.getAttribute('aria-label');
  });
  document.querySelector('#unlock-status').hidden=!early;
  document.querySelector('#access').hidden=early;
  document.querySelector('#access-invite').hidden=early;
  document.querySelector('#progress').value=Array.from(doors.children).filter((_,i)=>seen(i+1)).length;
  document.querySelector('#count').textContent=Array.from(doors.children).filter((_,i)=>seen(i+1)).length+' / 24 opened';
  document.querySelector('#mode').textContent=preview?'Local preview · Choose any door':early?'All 24 doors unlocked':'A new gift each day · December 2026';
}
const secret=document.querySelector('#secret');
if(config.linkedinPost){secret.href=config.linkedinPost;secret.target='_blank';secret.rel='noopener noreferrer'}
else secret.onclick=e=>{e.preventDefault();notify('The LinkedIn profile link will appear here at launch.'+(local?' Preview code: '+config.localTestCode:''))};
document.querySelector('#access').onsubmit=e=>{
  e.preventDefault();const input=document.querySelector('#code'), code=input.value.trim().toUpperCase();
  if(![config.promoCode,local&&config.localTestCode].filter(Boolean).map(s=>s.toUpperCase()).includes(code)){notify('That code didn’t match. Check the code in your LinkedIn message.');input.select();return}
  early=true;save('early','yes');track('Early access activated');input.value='';update();notify('All 24 doors unlocked!');
};
const snow=document.querySelector('#snow'), snowToggle=document.querySelector('#snow-toggle');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let snowOn=!reduced.matches && get('snow')!=='off';
for(let i=0;i<34;i++){
  const flake=document.createElement('i');
  flake.style.cssText=`--x:${(i*37.17)%100}%;--size:${2+(i%5)*.8}px;--duration:${9+(i%9)*1.3}s;--delay:-${(i*2.7)%18}s;--drift:${i%2?34:-32}px;--opacity:${.25+(i%4)*.13}`;
  snow.append(flake);
}
function showSnow(){snow.hidden=!snowOn;snowToggle.disabled=reduced.matches;snowToggle.title=reduced.matches?'Snow is disabled by your reduced motion setting':'Toggle snowfall';snowToggle.setAttribute('aria-pressed',String(snowOn));snowToggle.querySelector('span').textContent=snowOn?'Snow on':'Snow off'}
snowToggle.onclick=()=>{snowOn=!snowOn;save('snow',snowOn?'on':'off');showSnow()};
reduced.addEventListener('change',()=>{if(reduced.matches)snowOn=false;showSnow()});showSnow();
function reset(){
  clearTimeout(opening);
  if(modal.open)modal.close();
  active?.classList.remove('opening');
  active?.focus({preventScroll:true});
  active=null;
}
modal.querySelector('.close').onclick=reset;
modal.onclick=e=>{if(e.target===modal)reset()};
modal.oncancel=e=>{e.preventDefault();reset()};
window.addEventListener('pagehide',reset);
document.addEventListener('keydown',e=>{if(e.key==='Escape' && !modal.open)reset()});
window.addEventListener('storage',()=>{early=get('early')==='yes';update()});
window.addEventListener('focus',update);
const artwork={w:1000,h:666.667,x:[109,200,285,369,449,526],y:[192,287,380,471],r:[195,281,364,445,523,598],b:[283,375,467,557]};
function shimmer(host){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const layer=document.createElement('span');layer.className='unwrapping';layer.ariaHidden='true';
  for(let i=0;i<24;i++){
    const star=document.createElement('i');star.textContent=i%3?'✦':'✧';
    star.style.setProperty('--left',i%2?'85%':'15%');
    star.style.setProperty('--x',(Math.random()-.5)*230+'px');
    star.style.setProperty('--y',35+Math.random()*165+'px');
    star.style.animationDelay=Math.random()*80+'ms';layer.append(star);
  }
  host.append(layer);setTimeout(()=>layer.remove(),1150);
}
function makeDoor(n,gifts){
  const c=(n-1)%6,r=Math.floor((n-1)/6),{x,y,b,r:right,w,h}=artwork;
  const left=x[c],top=y[r],width=right[c]-left,height=b[r]-top;
  const btn=document.createElement('button');btn.className='door';
  Object.assign(btn.style,{left:left/w*100+'%',top:top/h*100+'%',width:width/w*100+'%',height:height/h*100+'%'});
  btn.style.setProperty('--size',w/width*100+'% '+h/height*100+'%');
  btn.style.setProperty('--pos',left/(w-width)*100+'% '+top/(h-height)*100+'%');
  btn.innerHTML='<span class="light" aria-hidden="true">✦</span><span class="flap"></span>';
  btn.onclick=()=>{
    if(active)return;
    if(!available(n)){notify('Door '+n+' opens on December '+n+', 2026.');return}
    active=btn;btn.classList.add('opening');shimmer(btn);
    opening=setTimeout(()=>{renderGift(content,modal,n,gifts[n],{preview,notify});modal.showModal();track('Gift '+String(n).padStart(2,'0')+' opened');shimmer(document.querySelector('.paper'));modal.scrollTop=0;if(gifts[n]){sessionSeen.add(n);save('day.'+n,'yes')}update()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:580);
  };doors.append(btn);
}
try {
  const response=await fetch('./gift-content.json');if(!response.ok)throw Error();
  const gifts=await response.json();for(let i=1;i<=24;i++)makeDoor(i,gifts);update();
  function openReview(){
    const day=Number(location.hash.slice(1));
    if(!preview || !Number.isInteger(day) || day<1 || day>24)return;
    history.replaceState(null,'',location.pathname+location.search);
    reset();doors.children[day-1].click();
  }
  window.addEventListener('hashchange',openReview);openReview();
} catch {notify('The gifts could not load. Refresh to try again.')}
if(config.analyticsToken && !local){
  const script=document.createElement('script');script.defer=true;script.src='https://static.cloudflareinsights.com/beacon.min.js';
  script.dataset.cfBeacon=JSON.stringify({token:config.analyticsToken});document.head.append(script);
}

if(config.umamiWebsiteId && !local){
  const script=document.createElement('script');
  script.defer=true;script.src=config.umamiScriptUrl;script.dataset.websiteId=config.umamiWebsiteId;
  document.head.append(script);
}
