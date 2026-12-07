(function(){
var f=document.querySelector('form.join');if(!f||!window.fetch)return;
var m=f.querySelector('.join-msg'),b=f.querySelector('button'),i=f.querySelector('input[type=email]');
function say(t,c){m.textContent=t;m.className='join-msg '+c;}
f.addEventListener('submit',function(ev){ev.preventDefault();
var v=(i.value||'').trim();
if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v)){say(f.getAttribute('data-bad'),'bad');i.focus();return;}
b.disabled=true;say('','');
var d={};new FormData(f).forEach(function(val,k){d[k]=val;});d.email=v;
fetch(f.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
.then(function(r){return r.json();})
.then(function(j){if(j&&j.success){f.classList.add('done');say(f.getAttribute('data-ok'),'ok');}else{b.disabled=false;say(f.getAttribute('data-err'),'bad');}})
.catch(function(){b.disabled=false;say(f.getAttribute('data-err'),'bad');});});
})();
(function(){
var c=document.querySelector('.sparks');if(!c||!c.getContext)return;
var x=c.getContext('2d'),N=24,H=340,W=0,d=Math.min(window.devicePixelRatio||1,2),s=[],run=false,raf=0,t0=0;
var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){W=c.clientWidth;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);}
function init(){s=[];for(var i=0;i<N;i++)s.push({x:Math.random(),y:Math.random()*H,r:Math.random()<.25?1.5:1,p:Math.random()*6.283,k:.75+Math.random()*.5});}
function draw(t){x.clearRect(0,0,W,H);for(var i=0;i<N;i++){var q=s[i],a=still?.6:.6+.4*Math.sin(q.p+t/8000*6.283*q.k),y=still?q.y:(q.y+t/1000*.3*q.k)%H;
x.globalAlpha=Math.max(.2,a)*(1-y/H*.6);x.beginPath();x.arc(q.x*W,y,q.r,0,6.283);x.fillStyle='#fff';x.fill();}}
function loop(t){if(!run)return;draw(t-t0);raf=requestAnimationFrame(loop);}
function start(){if(run||still)return;run=true;raf=requestAnimationFrame(function(t){if(!t0)t0=t;loop(t);});}
function stop(){run=false;cancelAnimationFrame(raf);}
size();init();draw(0);
window.addEventListener('resize',function(){size();draw(0);});
document.addEventListener('visibilitychange',function(){document.hidden?stop():start();});
if('IntersectionObserver' in window){new IntersectionObserver(function(e){e[0].isIntersecting?start():stop();}).observe(c);}else{start();}
})();