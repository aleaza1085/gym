/* Mi Rutina · capa de vida: partículas, celebración, tabs animados, ondas, contadores.
   Es opcional: si este archivo no carga, la app funciona igual (app.js lo llama solo si existe). */
(function(){'use strict';
var RM=false;try{RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
var $=function(i){return document.getElementById(i)};
var COL={mine:['#c77dff','#6b21a8'],pecho:['#ff3d1f','#a31600'],pierna:['#b6ff1a','#5f8f00'],espalda:['#00c2ff','#005f9e']},GOLD='#ffd21f',NEUTRAL=['#e9eaec','#8e9196'];
var NAME={mine:'Entreno',pecho:'Pecho',pierna:'Pierna',espalda:'Espalda'};
var ICO={mine:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',pecho:'<path d=\"M3 9.5C5.5 7 8.5 6 12 6s6.5 1 9 3.5M3 9.5l1.2 5M21 9.5l-1.2 5M12 7v12.5M5.4 11.8C8 13.6 10.4 13.8 12 12.2c1.6 1.6 4 1.4 6.6-.4M7 16.2C9 17.4 10.6 17.4 12 16.4c1.4 1 3 1 5-.2\"/>',pierna:'<path d="M6 3.5h12"/><g class="lg1"><path d="M7 3.5l-.6 8.2.9 7.5-2.3 1.1c-.5.3-.3 1.2.3 1.2h4.2c.4 0 .7-.3.7-.7L11 11.6l1-4"/></g><g transform="matrix(-1 0 0 1 24 0)"><g class="lg2"><path d="M7 3.5l-.6 8.2.9 7.5-2.3 1.1c-.5.3-.3 1.2.3 1.2h4.2c.4 0 .7-.3.7-.7L11 11.6l1-4"/></g></g>',espalda:'<path d=\"M3 9.5C5.5 7 8.5 6 12 6s6.5 1 9 3.5M3 9.5l1.4 4M21 9.5l-1.4 4M12 6.2L7.2 10.2 12 14l4.8-3.8zM12 14v6.5M5.2 12.5C6.4 16.4 9 19 12 20.5c3-1.5 5.6-4.1 6.8-8\"/>'};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pad(n){return String(n).padStart(2,'0')}
function hms(ms){var s=Math.floor(Math.max(0,ms)/1000),h=Math.floor(s/3600);return(h?h+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)}
function dayCols(){return COL[document.body.dataset.d]||NEUTRAL}
function easeOut(p){return 1-Math.pow(1-p,3)}

/* ---------- Pantalla de entrada (una vez por sesión) ---------- */
(function(){var spl=$('spl');if(!spl)return;var seen=false;
try{seen=sessionStorage.getItem('mr-spl')==='1';sessionStorage.setItem('mr-spl','1')}catch(e){}
if(seen||RM){spl.remove();return}
var fit1=function(){var h=spl.querySelector('h1'),w=spl.clientWidth-48;if(!h||w<=0)return;h.style.fontSize='';var cs=parseFloat(getComputedStyle(h).fontSize);if(h.scrollWidth>w)h.style.fontSize=Math.floor(cs*w/h.scrollWidth)+'px'};
fit1();try{document.fonts&&document.fonts.ready.then(fit1)}catch(e){}
var off=function(){if(!spl.isConnected)return;spl.classList.add('out');setTimeout(function(){spl.remove()},520)};
spl.addEventListener('pointerdown',off,{once:true});setTimeout(off,2150)})();

/* ---------- Audio ---------- */
var ctx=null;
function actx(){try{if(!ctx){var C=window.AudioContext||window.webkitAudioContext;if(C)ctx=new C()}if(ctx&&ctx.state==='suspended')ctx.resume()}catch(e){}return ctx}
document.addEventListener('pointerdown',function(){actx()},{passive:true});
function tone(f,t0,dur,vol,type){var c=actx();if(!c)return;var t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05)}
function chime(){try{[523.25,659.25,783.99,1046.5].forEach(function(f,i){tone(f,i*.11,.6,.2)})}catch(e){}}

/* ---------- Partículas (un solo canvas, se destruye al terminar) ---------- */
var cv=null,cx=null,P=[],raf=0,last=0,DPR=Math.min(2,window.devicePixelRatio||1);
function fit(){if(!cv)return;cv.width=Math.round(innerWidth*DPR);cv.height=Math.round(innerHeight*DPR)}
function mk(){if(cv)return true;try{cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:95';document.body.appendChild(cv);cx=cv.getContext('2d');fit();window.addEventListener('resize',fit);return !!cx}catch(e){cv=null;return false}}
function drop(){if(cv){window.removeEventListener('resize',fit);cv.remove()}cv=cx=null;raf=0}
function loop(now){var dt=Math.min(2.2,(now-last)/16.667||1);last=now;cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,innerWidth,innerHeight);
for(var i=P.length-1;i>=0;i--){var p=P[i];p.l+=dt;if(p.l>p.m||p.y>innerHeight+60){P.splice(i,1);continue}
p.vx*=Math.pow(p.d,dt);p.vy=p.vy*Math.pow(p.d,dt)+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
var a=Math.min(1,(p.m-p.l)/(p.m*.35));cx.save();cx.globalAlpha=Math.max(0,a);cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;
if(p.s===0)cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);else if(p.s===1){cx.beginPath();cx.arc(0,0,p.w/2,0,6.283);cx.fill()}else{cx.fillRect(-p.w*1.6,-p.h/4,p.w*3.2,p.h/2)}
cx.restore()}
if(P.length)raf=requestAnimationFrame(loop);else drop()}
function emit(list){if(RM||!mk())return;P.push.apply(P,list);if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
function R(a,b){return a+Math.random()*(b-a)}
function palette(){var c=dayCols();return[c[0],c[0],c[1],GOLD,'#ffffff','#d6d8db']}
function pt(x,y,ang,sp,o){var cl=o.cols;return{x:x,y:y,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,g:o.g,d:o.d||.985,r:R(0,6.28),vr:R(-.3,.3),w:R(o.w[0],o.w[1]),h:R(o.w[0]*.6,o.w[1]*1.3),c:cl[Math.floor(Math.random()*cl.length)],s:Math.floor(Math.random()*3),l:0,m:R(o.life[0],o.life[1])}}
function center(el){var b=el.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]}
function burst(el){if(RM||!el||!el.getBoundingClientRect)return;var c=center(el),L=[],i,cols=palette();for(i=0;i<34;i++)L.push(pt(c[0],c[1],R(0,6.283),R(3,9.5),{cols:cols,g:.23,w:[5,9],life:[50,90]}));emit(L)}
function spark(el){if(RM||!el||!el.getBoundingClientRect)return;var c=center(el),L=[],i,cols=[dayCols()[0],'#ffffff',dayCols()[0],GOLD];for(i=0;i<13;i++)L.push(pt(c[0],c[1],R(0,6.283),R(1.6,5),{cols:cols,g:.12,d:.96,w:[3,6],life:[26,44]}));emit(L)}
function confetti(){if(RM)return;var L=[],i,cols=[COL.pecho[0],COL.pierna[0],COL.espalda[0],GOLD,'#ffffff','#d6d8db',dayCols()[0]],W=innerWidth,H=innerHeight;
for(i=0;i<70;i++){L.push(pt(0,H,R(-1.35,-.75),R(11,21),{cols:cols,g:.3,d:.985,w:[6,11],life:[110,190]}));L.push(pt(W,H,R(-2.4,-1.8),R(11,21),{cols:cols,g:.3,d:.985,w:[6,11],life:[110,190]}))}
for(i=0;i<50;i++){var q=pt(R(0,W),R(-40,-5),R(1.2,1.9),R(1,3.5),{cols:cols,g:.07,d:.99,w:[5,9],life:[150,240]});L.push(q)}
emit(L)}

var NFo=null;function nf(v){try{return(NFo||(NFo=new Intl.NumberFormat('es-CO'))).format(v)}catch(e){return String(v)}}
/* ---------- Entrada de vista: stagger, anillos, contadores ---------- */
var app=$('app'),lastKey=null;
var GROUPS=['.stats','.xq','.xw','.semg','.ql','.mktp','.mkg'];
/* el mes entra como una sola pieza: animar 31 casillas a la vez costaba más que dibujar la pantalla */
function stagger(){app.querySelectorAll('.cg').forEach(function(b){b.classList.add('fxk')});GROUPS.forEach(function(g){app.querySelectorAll(g).forEach(function(box){var k=box.children,i;for(i=0;i<k.length;i++){k[i].style.setProperty('--n',i);if(!/mktp|mkg/.test(g))k[i].classList.add('fxk')}})})}
function rings(){app.querySelectorAll('.rg .r1').forEach(function(c){var to=c.getAttribute('stroke-dashoffset'),full=c.getAttribute('stroke-dasharray');if(to===null||full===null||to===full)return;
if(c.animate)c.animate([{strokeDashoffset:full},{strokeDashoffset:to}],{duration:800,easing:'cubic-bezier(.2,.8,.2,1)'})})}
function cu(node){var t=node.nodeValue.trim();if(!/^\d{1,3}(\.\d{3})+$|^\d+$/.test(t))return;var to=parseInt(t.replace(/\./g,''),10),th=t.indexOf('.')>-1;if(!(to>0)||to>1e7)return;
var t0=performance.now(),D=Math.min(1100,520+Math.log10(to+1)*150);node.nodeValue='0';
(function f(n){var p=Math.min(1,(n-t0)/D),v=Math.round(to*easeOut(p));if(!node.isConnected)return;node.nodeValue=th?nf(v):String(v);if(p<1)requestAnimationFrame(f);else node.nodeValue=t})(t0)}
function counts(){app.querySelectorAll('.stats b,.fl2 b,.rg b,.big').forEach(function(el){var k=el.childNodes,i;for(i=0;i<k.length;i++)if(k[i].nodeType===3)cu(k[i])})}
/* la entrada va marcada en cada pieza: una clase general obligaba a recalcular toda la pantalla al quitarla */
function onEnter(){stagger();app.querySelectorAll('.dts').forEach(function(i){i.classList.add('fxd')});if(!RM){rings();counts()}}
if(app)new MutationObserver(function(){var k=location.hash||'#inicio',e=k!==lastKey;lastKey=k;if(e)onEnter();decorate()}).observe(app,{childList:true});

/* ---------- Barra inferior: pastilla que se desliza ---------- */
var tb=$('tb'),prev=null,PG={};
function pill(){if(!tb)return;var a=tb.querySelector('a[aria-current=page]'),old=tb.querySelector('.tbp');if(old)old.remove();
if(!a){prev=null;tb.classList.remove('hp');return}
/* las medidas se guardan: medir aquí obligaba a calcular la pantalla nueva entera antes de tiempo */
var g=PG[a.hash];if(!g){var r=tb.getBoundingClientRect(),l=tb.clientLeft,t=tb.clientTop;tb.querySelectorAll('a').forEach(function(k){var z=k.getBoundingClientRect();if(z.width)PG[k.hash]={x:z.left-r.left-l,y:z.top-r.top-t,width:z.width,height:z.height}});g=PG[a.hash];if(!g)return}
var q=g,x=g.x,y=g.y,p=document.createElement('i');p.className='tbp';p.style.cssText='left:'+x+'px;top:'+y+'px;width:'+q.width+'px;height:'+q.height+'px';tb.insertBefore(p,tb.firstChild);tb.classList.add('hp');
if(prev&&!RM&&Math.abs(prev.x-x)>1){try{p.animate([{transform:'translateX('+(prev.x-x)+'px) scaleX('+(prev.w/q.width)+')'},{transform:'none'}],{duration:440,easing:'cubic-bezier(.3,1.35,.5,1)'})}catch(e){}}
prev={x:x,w:q.width}}
if(tb){new MutationObserver(function(m){if(m.some(function(r){return Array.prototype.some.call(r.addedNodes,function(n){return!(n.classList&&n.classList.contains('tbp'))})}))pill()}).observe(tb,{childList:true});window.addEventListener('resize',function(){prev=null;PG={};pill()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){PG={};pill()})}

/* ---------- Ondas al tocar ---------- */
var RIP='.b,.go,.dc,.xt,.tb a,.q4 button,.av,.xb,.ib,.bd,.cd,.eh,.pvb,.mktpl,.mklv,.mkopen,.mkbo';
document.addEventListener('pointerdown',function(e){if(RM||(e.button||0)>0)return;var h=e.target.closest&&e.target.closest(RIP);if(!h||h.disabled)return;
var r=h.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,d=document.createElement('i');
d.className='fxr'+(h.matches('.b:not(.g),.go,.tb a[aria-current=page],.xb')?' dk':'');d.style.cssText='left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px;width:'+s+'px;height:'+s+'px';
h.classList.add('fxh');h.appendChild(d);try{d.animate([{transform:'scale(.1)',opacity:.9},{transform:'scale(1)',opacity:0}],{duration:640,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=function(){d.remove()}}catch(x){d.remove()}},{passive:true});

/* ---------- Brillo especular que sigue al dedo / ratón + inclinación en escritorio ---------- */
var SPEC='.hero,.dc,.xt,.xs,.go',TILT='.hero,.dc,.xt',litEl=null,FINE=false;
try{FINE=!!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches)}catch(e){}
function unlit(){if(!litEl)return;var el=litEl;litEl=null;el.classList.remove('is-lit','tilting');el.style.removeProperty('--rx');el.style.removeProperty('--ry')}
var ptE=null,ptR=0;
function onPt(e){if(RM||(e.type==='pointermove'&&e.pointerType!=='mouse'))return;ptE=e;if(!ptR)ptR=requestAnimationFrame(function(){ptR=0;onPt2(ptE)})}
function onPt2(e){var el=e.target.closest&&e.target.closest(SPEC);if(!el){unlit();return}
if(litEl&&litEl!==el)unlit();litEl=el;var r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px');el.classList.add('is-lit');
if(FINE&&e.pointerType==='mouse'&&el.matches(TILT)){var px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.classList.add('tilting');el.style.setProperty('--ry',(px*7).toFixed(2)+'deg');el.style.setProperty('--rx',(-py*7).toFixed(2)+'deg')}}
document.addEventListener('pointermove',onPt,{passive:true});document.addEventListener('pointerdown',onPt,{passive:true});
['pointerup','pointercancel'].forEach(function(ev){document.addEventListener(ev,function(e){if(e.pointerType!=='mouse')setTimeout(unlit,280)},{passive:true})});
document.addEventListener('pointerout',function(e){if(e.pointerType==='mouse'&&(!e.relatedTarget||!(litEl&&litEl.contains(e.relatedTarget))))unlit()},{passive:true});

/* ---------- Resplandor del color del día que persigue al dedo ---------- */
(function(){var aur=document.querySelector('.aur');if(!aur||RM)return;var f=document.createElement('i');f.className='aurf';aur.appendChild(f);
var tx=innerWidth/2,ty=innerHeight*.3,cx=tx,cy=ty,run=0,idle=0;
function loop(){cx+=(tx-cx)*.11;cy+=(ty-cy)*.11;f.style.transform='translate3d('+cx.toFixed(1)+'px,'+cy.toFixed(1)+'px,0)';run=(Math.abs(tx-cx)+Math.abs(ty-cy)>.6)?requestAnimationFrame(loop):0}
function mv(e){if(e.type==='pointermove'&&e.pointerType!=='mouse')return;tx=e.clientX;ty=e.clientY;f.classList.add('on');clearTimeout(idle);idle=setTimeout(function(){f.classList.remove('on')},2400);if(!run)run=requestAnimationFrame(loop)}
document.addEventListener('pointermove',mv,{passive:true});document.addEventListener('pointerdown',mv,{passive:true})})();

/* ---------- Chispas del inicio + rebote de íconos ---------- */
function decorate(){if(RM)return;var h=app.querySelector('.hero.hh');if(h&&!h.querySelector('.spk')){for(var i=0;i<11;i++){var s=document.createElement('i');s.className='spk';s.style.cssText='--x:'+(6+Math.random()*88).toFixed(1)+'%;--z:'+(2+Math.random()*3).toFixed(1)+'px;--t:'+(3.2+Math.random()*3).toFixed(1)+'s;--w:'+(Math.random()*4).toFixed(1)+'s;--dx:'+(Math.round(Math.random()*60-30))+'px';h.appendChild(s)}}
}
document.addEventListener('pointerdown',function(e){if(RM)return;var c=e.target.closest&&e.target.closest('.dc,.xt,.tb a,.hh-ico');if(!c)return;var ic=c.querySelector('svg.i,svg.gh')||(c.matches('.hh-ico')?c.querySelector('svg'):null);if(!ic)return;ic.classList.remove('tapb');void ic.getBoundingClientRect();ic.classList.add('tapb');setTimeout(function(){ic.classList.remove('tapb')},520)},{passive:true});

/* ---------- Chispas al marcar una serie ---------- */
var pend=null;
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-a="set"]');if(!b){pend=null;return}var row=b.closest('.sr'),art=b.closest('.ex');if(!row||!art)return;
pend={id:art.dataset.id,i:row.dataset.i,was:row.classList.contains('d')};
var q=pend;requestAnimationFrame(function(){if(!q||q.was)return;var sel='.ex[data-id="'+(window.CSS&&CSS.escape?CSS.escape(q.id):q.id)+'"]',a=document.querySelector(sel);if(!a||a.classList.contains('full'))return;
var rw=a.querySelector('.sr[data-i="'+q.i+'"]'),ck=rw&&rw.classList.contains('d')&&rw.querySelector('.ck');if(ck)spark(ck)})},true);

/* ---------- Temporizador: últimos segundos ---------- */
var lastSec=-1,hot=false;
function setHot(v){if(v===hot)return;hot=v;var d=$('dial'),f=$('fab');if(d)d.classList.toggle('hot',v);if(f)f.classList.toggle('hot',v)}
function tick(rem,snd){setHot(rem<=10&&rem>0);var s=Math.ceil(rem);if(s!==lastSec){lastSec=s;if(snd&&s>=1&&s<=3)tone(s===1?740:620,0,.14,.16,'sine')}}
setInterval(function(){var f=$('fab');if(f&&!f.classList.contains('run')){setHot(false);lastSec=-1}},500);

/* ---------- Celebración al finalizar ---------- */
var cel=null,celT=0,celXP=0;
function anim(el,to,fmt,D,delay){if(!el)return;if(RM){el.textContent=fmt(to);return}var t0=0;el.textContent=fmt(0);setTimeout(function(){t0=performance.now();(function f(n){if(!el.isConnected)return;var p=Math.min(1,(n-t0)/D);el.textContent=fmt(Math.round(to*easeOut(p)));if(p<1)requestAnimationFrame(f)})(t0)},delay||0)}
function closeCel(fast){clearTimeout(celT);clearTimeout(celXP);if(!cel)return;var c=cel;cel=null;document.removeEventListener('keydown',onKey,true);if(fast||RM){c.remove();return}c.classList.add('out');setTimeout(function(){c.remove()},320)}
function onKey(e){if(!cel)return;if(e.key==='Escape'){e.stopPropagation();closeCel()}else if(e.key==='Tab'){e.preventDefault();var b=cel.querySelector('[data-fx=close]');if(b)b.focus()}}
function fin(f,o){try{if(!f||!f.l1)return;o=o||{};closeCel(true);
var C=COL[f.day]||COL.pecho,L0=f.l0,L1=f.l1,up=L1.l>L0.l,n=1,sub,h,el;
sub=f.prs.length?(f.prs.length>1?f.prs.length+' récords personales nuevos':'Nuevo récord personal'):up?'Subiste de nivel':f.medals.length?'Desbloqueaste '+(f.medals.length>1?f.medals.length+' logros':'un logro'):'Sesión guardada en tu historial';
h='<div class="cel-in"><div class="cel-badge"><svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="r0" cx="60" cy="60" r="54"/><circle class="r1" cx="60" cy="60" r="54" pathLength="1"/></svg><span class="mdl"><svg viewBox="0 0 24 24" aria-hidden="true">'+(ICO[f.day]||ICO.pecho)+'</svg></span></div>'+
'<div class="cel-t"><h2 id="celT">¡'+esc(NAME[f.day]||'Entreno')+' completado!</h2><p>'+esc(sub)+'</p></div>'+
'<div class="stats cel-s"><div><b class="tn" id="cDur">0:00</b><span>Duración</span></div><div><b class="tn" id="cSet">0</b><span>Series</span></div><div><b class="tn" id="cVol">0</b><span>Kg movidos</span></div></div>';
if(f.prs.length)h+='<div class="cel-pr">'+f.prs.map(function(p){return'<div><b>🏆 '+esc(p.n)+'</b><span class="tn">'+p.w+' kg <em>+'+(Math.round((p.w-p.p)*100)/100)+'</em></span></div>'}).join('')+'</div>';
if(f.medals.length)h+='<div class="cel-md">'+f.medals.map(function(m){return'<span><i>'+esc(m.e)+'</i>'+esc(m.n)+'</span>'}).join('')+'</div>';
h+='<div class="cel-xp"><div class="row" style="align-items:baseline"><b class="tn" id="cXp">+0 XP</b><span class="mut" id="cLv">Nivel '+L0.l+' · '+esc(L0.n)+'</span></div><div class="bar"><i id="cBar" style="width:'+(up?L0.p:L0.p)+'%"></i></div><p class="mut tn" id="cNx" style="font-size:13px">'+(up?'¡Nuevo nivel desbloqueado!':'Faltan '+L1.nx+' XP para el nivel '+(L1.l+1))+'</p></div>'+
'<button class="b w" type="button" data-fx="close">Listo</button></div>';
el=document.createElement('div');el.className='cel';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','celT');
el.style.cssText='--dk:'+C[0]+';--dk2:'+C[1]+';--dg:'+C[0]+'59';el.innerHTML=h;
document.body.appendChild(el);cel=el;document.addEventListener('keydown',onKey,true);
el.querySelector('[data-fx=close]').addEventListener('click',function(){closeCel()});
var cb=el.querySelector('[data-fx=close]');setTimeout(function(){try{cb.focus({preventScroll:true})}catch(e){}},700);
/* conteos y barra de XP */
anim($('cDur'),f.ms,hms,1100,500);anim($('cSet'),f.sets,String,800,600);anim($('cVol'),f.vol,nf,1200,700);anim($('cXp'),f.xp,function(v){return'+'+v+' XP'},1300,900);
var bar=$('cBar');
celXP=setTimeout(function(){if(!bar||!bar.isConnected)return;if(!up){bar.style.width=L1.p+'%';return}
bar.style.width='100%';setTimeout(function(){if(!bar.isConnected)return;var lv=$('cLv'),nx=$('cNx');bar.style.transition='none';bar.style.width='0%';void bar.offsetWidth;bar.style.transition='';
if(lv){lv.textContent='Nivel '+L1.l+' · '+L1.n;lv.classList.add('lvup')}if(nx)nx.textContent='Faltan '+L1.nx+' XP para el nivel '+(L1.l+1);bar.style.width=L1.p+'%';
var b2=el.querySelector('.cel-xp');if(b2){burst(b2)}if(o.vib)try{navigator.vibrate&&navigator.vibrate([30,50,30])}catch(e){}if(o.snd)chime()},650)},1300);
setTimeout(function(){if(!cel)return;confetti();if(o.snd)chime();if(o.vib)try{navigator.vibrate&&navigator.vibrate([40,60,40,60,160])}catch(e){}},420)
}catch(e){}}

window.MRFX={burst:burst,spark:spark,fin:fin,tick:tick,tone:tone,chime:chime};
})();

(function(){var rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}if(rm)return;document.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest('.b,.mkc,.mkx,.ck');if(!t||t.disabled)return;var r=t.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2;s.className='rip';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';t.appendChild(s);setTimeout(function(){s.remove()},650)},{passive:true})})();

(function(){var t=0,h=document.documentElement;addEventListener('scroll',function(){if(!t)h.classList.add('sc');clearTimeout(t);t=setTimeout(function(){t=0;h.classList.remove('sc')},160)},{passive:true,capture:true})})();
