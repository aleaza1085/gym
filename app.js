(function(){'use strict';
if(window.top!==window.self){document.body.textContent='Abre Mi Rutina directamente en tu navegador.';return}
var $=function(i){return document.getElementById(i)};
var DAYS={pecho:'Pecho',pierna:'Pierna',espalda:'Espalda',mine:'Mi rutina'},ORDER=['pecho','pierna','espalda'],ICO={pecho:'chest',pierna:'leg',espalda:'back',mine:'star'};
var BASE={pecho:['Jalón al pecho','Press inclinado','Press plano','Peck deck','Curl de bíceps','JM press','Curl predicador','Extensión de tríceps','Elevaciones laterales','Fondos'],
pierna:['Crunch abdominal','Elevación de pierna','Abductores','Hip thrust en máquina','Máquina de tríceps sural','Extensión de cuádriceps','Patrón de sentadilla','Máquina de femoral'],
espalda:['Remo T','Jalón al pecho','Remo','Curl de bíceps','Curl predicador','Elevaciones laterales','Press militar con barra','Posterior','Tríceps','Press inclinado','Peck deck']};
var MUA={spotify:['Spotify','#1ed760','https://open.spotify.com/'],ytm:['YouTube Music','#ff4040','https://music.youtube.com/'],apple:['Apple Music','#ff5470','https://music.apple.com/'],deezer:['Deezer','#a66bff','https://www.deezer.com/'],amazon:['Amazon Music','#25d1da','https://music.amazon.com/'],sc:['SoundCloud','#ff8a1f','https://soundcloud.com/']};
function okMu(u){u=String(u||'').trim().slice(0,400);try{var x=new URL(u);if(x.protocol==='https:'&&/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(x.hostname)&&!/^\d+(\.\d+){3}$/.test(x.hostname))return x.href}catch(e){}return''}
var PKG=/^[a-z][a-z0-9_]*(\.[a-z0-9_]+)+$/i,AUD=/\.(mp3|m4a|aac|ogg|opus|wav|flac)(\?|#|$)/i;
function normMus(m){m=m&&typeof m==='object'?m:{};var ap=(Array.isArray(m.apps)?m.apps:[]).slice(0,6).map(function(z){z=z&&typeof z==='object'?z:{};var p=String(z.p||'');return{n:String(z.n||'').slice(0,24),u:okMu(z.u),p:PKG.test(p)?p.slice(0,120):''}}).filter(function(z){return z.n&&(z.u||z.p)}),a=String(m.app||'');
return{app:own(MUA,a)||(/^c\d$/.test(a)&&ap[+a.slice(1)])?a:'',rep:clamp(parseInt(m.rep,10)||0,0,2),shf:!!m.shf,url:okMu(m.url),apps:ap,list:(Array.isArray(m.list)?m.list:[]).slice(0,8).map(function(z){z=z&&typeof z==='object'?z:{};return{u:okMu(z.u),n:String(z.n||'').slice(0,40)}}).filter(function(z){return z.u})}}
function appOf(k){var m=state&&state.mus,i,x;if(own(MUA,k))return MUA[k];i=/^c\d$/.test(k)?+k.slice(1):-1;x=m&&m.apps&&m.apps[i];return x?[x.n,'#c9ced6',x.u||'',x.p||'']:null}
/* en Android abre la app instalada por su paquete (si no está, va a la tienda); en otros sistemas abre el enlace */
function appUrl(A){var st=A[2]||(A[3]?'https://play.google.com/store/apps/details?id='+A[3]:'');if(A[3]&&/android/i.test(navigator.userAgent))return'intent://#Intent;package='+A[3]+';S.browser_fallback_url='+encodeURIComponent(st)+';end';return st}
function pl(v){v=String(v==null?'':v);return/^(?:[1-9]|1\d|20|max)$/.test(v)?v:''}
/* series por defecto distintas de 2 (clave: día y nombre sin tildes) */
var BSETS={pecho:{'jalon al pecho':1},espalda:{'curl de biceps':1,'curl predicador':1,'peck deck':1}};
function bset(d,n){var t=BSETS[d];return t&&t[mkN(n)]||0}
var P={chest:'<path style="fill:currentColor;fill-opacity:.22" d="M12 8.3C9.9 7.5 7.3 7.9 5.7 9.4 5.1 11.5 6.1 13.8 8.3 14.8 10 15.5 11.4 15.1 12 14.1ZM12 8.3c2.1-.8 4.7-.4 6.3 1.1.6 2.1-.4 4.4-2.6 5.4-1.7.7-3.1.3-3.7-.7Z"/><path d="M3.8 8C6 6 8.7 5.3 12 5.3S18 6 20.2 8M3.8 8L4.9 13.5C5.2 16 6.2 18.3 7.4 20.5M20.2 8L19.1 13.5C18.8 16 17.8 18.3 16.6 20.5M12 8.3V14.1M9.6 18h4.8"/>',leg:'<path style="fill:currentColor;fill-opacity:.24" d="M15.6 10.5C16.8 12.3 16.8 14.6 15.4 16.4 13.6 16.6 12.8 15.2 13.1 13.6 13.4 12.2 14.3 11.1 15.6 10.5Z"/><path d="M8.6 2.8C7.1 8 6.9 13 8.3 17.6 8.8 19.3 10.2 20.3 12 20.7 13.8 20.3 15.2 19.3 15.7 17.6 17.1 13 16.9 8 15.4 2.8M7.2 2.8h9.6M12 5C11 9 11 13 11.8 16.2M9.4 7C10.3 10 10.6 13 10.4 16.2"/><circle cx="12" cy="19" r="1.5"/>',back:'<path style="fill:currentColor;fill-opacity:.22" d="M4.2 10.5C4.6 14.6 7.4 18.4 12 20.6 16.6 18.4 19.4 14.6 19.8 10.5 17.6 12.8 14.9 13.9 12 13.9S6.4 12.8 4.2 10.5Z"/><path d="M3.6 9.4C5.6 6.9 8.3 5.6 12 5.2c3.7.4 6.4 1.7 8.4 4.2M3.6 9.4L4.2 10.5M20.4 9.4L19.8 10.5M12 5.2V20.6M12 5.2L8.1 9 12 12.8 15.9 9Z"/>',home:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',chev:'<path d="M6 9l6 6 6-6"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',left:'<path d="M19 12H5M11 6l-6 6 6 6"/>',hist:'<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5M12 8v4l3 2"/>',prog:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',gear:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',play:'<path d="M8 5l11 7-11 7z"/>',flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.01"/>'};
var PLT='<svg class="plt" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="100" cy="100" r="71" fill="none" stroke="currentColor" stroke-width="11" pathLength="360" stroke-dasharray="2.4 3.6"/><circle cx="100" cy="100" r="55" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="100" cy="100" r="46" fill="none" stroke="currentColor" stroke-width="7"/><path fill="currentColor" fill-rule="evenodd" d="M100 70a30 30 0 1 0 .01 0zM100 88a12 12 0 1 1-.01 0z"/></svg>';

var MUS=(function(){function F(d,o,c){return'<path d="'+d+'" fill="'+(c||'url(#chrb)')+'" fill-opacity="'+o+'"/>'}
function L(d,c,o,w){return'<path class="ml" pathLength="1" d="'+d+'" fill="none" stroke="'+c+'" stroke-opacity="'+o+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function M(h){return h+'<g transform="matrix(-1 0 0 1 200 0)">'+h+'</g>'}
function S(h,c){return'<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">'+M(h)+c+'</svg>'}
var K='#050608',W='#fff',i,sp='';
var pe=F('M100 12C88 12 78 16 70 22C52 28 34 34 22 44C10 54 8 76 14 98L30 192H100Z',.2)
+F('M22 44C10 54 8 76 14 98C22 100 30 92 34 78C36 64 32 52 22 44Z',.55)
+F('M100 50C84 44 58 46 38 60C30 76 32 94 44 106C62 124 86 128 100 120Z',.95)
+F('M100 120C86 128 62 124 44 106C60 134 86 140 100 132Z',.4,K)
+F('M84 138h14v15H84zM84 157h14v15H84zM84 176h14v15H84z',.45)
+L('M100 66C84 62 62 64 42 74',K,.55,1.6)+L('M100 82C84 80 64 82 38 90',K,.55,1.6)+L('M100 98C86 98 66 100 42 102',K,.55,1.6)
+L('M44 106C62 124 86 128 100 120',W,1,2.2)+L('M100 50C84 44 58 46 38 60',W,.9,1.8)+L('M22 44C10 54 8 76 14 98',W,.7,1.6)
+L('M34 64C36 82 32 98 24 108',K,.6,1.5)+L('M32 116l12 7M30 130l14 7M32 144l12 7',K,.65,1.8)+L('M14 98L30 192',W,.5,1.5);
var pc=L('M100 50V120',K,.75,2.2)+L('M100 132V192',K,.55,1.6);
var pi=F('M16 10C8 56 8 108 24 150C28 160 34 170 40 180C52 190 76 190 86 178C90 164 94 150 96 130C100 100 100 50 98 10Z',.18)
+F('M16 10C8 56 8 108 24 150C34 156 46 154 52 146C44 106 48 56 58 12Z',.6)
+F('M58 12C52 56 52 104 60 146C64 154 72 154 74 146C78 104 76 56 70 12Z',.95)
+F('M96 96C100 126 94 152 84 170C72 174 62 162 64 142C70 118 82 104 96 96Z',.8)
+F('M50 176C50 168 58 164 66 164C74 164 80 169 80 177C80 187 72 193 64 193C56 193 50 185 50 177Z',.9)
+L('M58 12C52 56 52 104 60 146',K,.7,1.9)+L('M70 12C76 56 78 104 74 146',K,.7,1.9)+L('M64 142C70 118 82 104 96 96',W,.95,1.8)
+L('M16 10C8 56 8 108 24 150C28 160 34 170 40 180',W,.7,1.7)+L('M24 60C20 90 26 120 38 142',K,.5,1.5)+L('M50 176C50 168 58 164 66 164C74 164 80 169 80 177',K,.7,1.6)+L('M98 10C100 50 100 100 96 130',W,.5,1.5);
var pn='';
var ba=F('M100 10C90 10 82 14 76 20C56 28 36 36 24 46C10 54 6 76 12 98C14 108 20 114 28 114L44 192H100Z',.2)
+F('M24 46C10 54 6 76 12 98C20 102 30 94 34 78C36 64 32 52 24 46Z',.55)
+F('M34 72C32 98 44 132 66 158C80 170 92 172 100 174V130C80 122 52 102 34 72Z',.9)
+F('M100 10C86 22 60 34 30 46C54 60 84 80 100 104Z',.75)
+F('M40 66C58 70 76 84 84 100C70 110 52 106 44 98C38 88 36 76 40 66Z',.5)
+F('M100 130L90 134C88 158 88 178 90 194H100Z',.45)
+L('M100 10C86 22 60 34 30 46',W,.95,1.9)+L('M34 72C32 98 44 132 66 158',W,.85,1.8)+L('M24 46C10 54 6 76 12 98',W,.7,1.6)
+L('M30 46C54 60 84 80 100 104',K,.6,1.6)+L('M84 100C70 110 52 106 44 98',K,.65,1.6)+L('M100 130C80 122 52 102 34 72',K,.6,1.7)
+L('M100 152C84 144 64 128 50 106',K,.5,1.5)+L('M90 134C88 158 88 178 90 194',K,.55,1.6);
for(i=0;i<12;i++)sp+='<circle cx="100" cy="'+(24+i*15)+'" r="2.4" fill="#fff" fill-opacity=".8"/>';
var bc=L('M100 10V194',K,.6,1.6)+sp;
return{pecho:S(pe,pc),pierna:S(pi,pn),espalda:S(ba,bc)}})();
function ic(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function uid(){var a=new Uint8Array(4),i,t='';try{crypto.getRandomValues(a)}catch(e){for(i=0;i<4;i++)a[i]=Math.floor(Math.random()*256)}for(i=0;i<4;i++)t+=('0'+a[i].toString(16)).slice(-2);return Date.now().toString(36)+t}
function own(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
function sid(v){v=String(v==null?'':v);return /^[A-Za-z0-9_.-]{1,40}$/.test(v)?v:uid()}
function sv(v){return v==null?'':String(v).slice(0,8)}
function num(v){var n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n}
function pad(n){return String(n).padStart(2,'0')}
function clamp(v,a,b){return Math.min(b,Math.max(a,v))}
var IFD=null,IFL=null,IFT=null,INF=null;
/* los formateadores de fecha y número se crean una sola vez: crearlos cada vez es lento en móviles */
function fd(t,l){var f;try{f=l?(IFL||(IFL=new Intl.DateTimeFormat('es-CO',{weekday:'short',day:'numeric',month:'short'}))):(IFD||(IFD=new Intl.DateTimeFormat('es-CO',{day:'numeric',month:'short'})));return f.format(new Date(t))}catch(e){return new Date(t).toLocaleDateString('es-CO',l?{weekday:'short',day:'numeric',month:'short'}:{day:'numeric',month:'short'})}}
function ft(t){try{return(IFT||(IFT=new Intl.DateTimeFormat('es-CO',{hour:'2-digit',minute:'2-digit'}))).format(new Date(t))}catch(e){return new Date(t).toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit'})}}
function mmss(s){s=Math.max(0,Math.ceil(s));return pad(Math.floor(s/60))+':'+pad(s%60)}
function hms(ms){var s=Math.floor(Math.max(0,ms)/1000),h=Math.floor(s/3600);return(h?h+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)}
function pls(p){return p==='max'?'Máquina al máximo':p+(p==='1'?' placa':' placas')}
function wr(s,ex){var w=num(s.w),r=num(s.r),rr=(r===null?'—':r)+(ex&&ex.un==='u'?' por lado':'');if(ex&&ex.wt==='m')return(s.p?pls(s.p):'— placas')+' × '+rr;return(w===null?'—':w)+' kg × '+rr}
function sd(s){var w=num(s.w),r=num(s.r),rr=(r===null?'—':r);if(s.p)return(s.p==='max'?'MÁX':s.p+' pl')+'×'+rr;return(w===null?'—':w)+'×'+rr}

var kind='IndexedDB',idb=null;
function openDB(){return new Promise(function(ok,no){if(!window.indexedDB)return no(new Error('IndexedDB no disponible'));var q;try{q=indexedDB.open('mi-rutina',1)}catch(e){return no(e)}q.onupgradeneeded=function(){q.result.createObjectStore('kv')};q.onsuccess=function(){idb=q.result;idb.onclose=function(){idb=null};ok(idb)};q.onerror=function(){no(q.error)}})}
function tx(mode,fn){return(idb?Promise.resolve(idb):openDB()).then(function(d){return new Promise(function(ok,no){var t=d.transaction('kv',mode),r=fn(t.objectStore('kv'));t.oncomplete=function(){ok(r&&r.result)};t.onerror=t.onabort=function(){no(t.error||new Error('Operación cancelada'))}})})}
var ACCTS=[],ACC=null,UID='',FPOK=false,AUM='in',AUP=null,AB=false;
function SK(){return'state:'+UID}function LSK(){return'mi-rutina-u-'+UID}
function lsGet(k){try{var r=localStorage.getItem(k);return r?JSON.parse(r):null}catch(e){return null}}
function readStore(){return tx('readonly',function(s){return s.get(SK())}).catch(function(){return null}).then(function(v){if(v)return{v:v};var l=lsGet(LSK());if(l)return{v:l};if(!ACC.legacy)return{v:null};
return tx('readonly',function(s){return s.get('state')}).catch(function(){return null}).then(function(o){if(o)return{v:o,legacy:true};var q=lsGet('mi-rutina-v2')||lsGet('mi-rutina-v1');return q?{v:q,legacy:true}:{v:null}})})}
function writeStore(v){return tx('readwrite',function(s){return s.put(v,SK())}).then(function(){kind='IndexedDB'}).catch(function(e){try{localStorage.setItem(LSK(),JSON.stringify(v));kind='localStorage'}catch(_){throw e}})}
function loadAccts(){return tx('readonly',function(s){return s.get('accounts')}).catch(function(){return null}).then(function(v){var l=Array.isArray(v)?v:lsGet('mr-accts');return Array.isArray(l)?l.filter(function(a){return a&&typeof a==='object'&&typeof a.id==='string'&&typeof a.uk==='string'&&typeof a.salt==='string'&&typeof a.hash==='string'&&typeof a.iter==='number'}).map(function(a){delete a.bin;return a}):[]})}
function saveAccts(){try{localStorage.setItem('mr-accts',JSON.stringify(ACCTS))}catch(e){}return tx('readwrite',function(s){return s.put(ACCTS,'accounts')}).catch(function(){})}
function hasLegacy(){if(ACCTS.length)return Promise.resolve(false);return tx('readonly',function(s){return s.get('state')}).catch(function(){return null}).then(function(v){return!!v||!!(lsGet('mi-rutina-v2')||lsGet('mi-rutina-v1'))})}
var LOCKS=[[0,'Nunca'],[15,'15 minutos'],[60,'1 hora'],[480,'8 horas'],[1440,'24 horas'],[10080,'7 días']];
function lockMin(){try{var v=parseInt(localStorage.getItem('mr-al'),10);return LOCKS.some(function(x){return x[0]===v})?v:1440}catch(e){return 1440}}
function sess(){try{var r=localStorage.getItem('mr-sess');if(!r)return null;var o=null;try{o=JSON.parse(r)}catch(e){}if(!o||typeof o!=='object')o={id:r,t:Date.now()};var m=lockMin();if(m&&Date.now()-(+o.t||0)>m*60000){localStorage.removeItem('mr-sess');return null}return typeof o.id==='string'?o.id:null}catch(e){return null}}
function setSess(i){try{localStorage.setItem('mr-sess',JSON.stringify({id:i,t:Date.now()}))}catch(e){}}
function touch(){try{var r=localStorage.getItem('mr-sess');if(!r)return;var o=JSON.parse(r);if(!o||typeof o!=='object')return;o.t=Date.now();localStorage.setItem('mr-sess',JSON.stringify(o))}catch(e){}}
function lk(){try{var o=JSON.parse(localStorage.getItem('mr-lk'));return o&&typeof o==='object'?{n:+o.n||0,t:+o.t||0}:{n:0,t:0}}catch(e){return{n:0,t:0}}}
function lkSet(o){try{localStorage.setItem('mr-lk',JSON.stringify(o))}catch(e){}}
function clearSess(){try{localStorage.removeItem('mr-sess')}catch(e){}}

var NS=false,state=null,cur='inicio',OPEN=Object.create(null),PF=null,DLG=null,TF=null;
function mkEx(d,n,i){var k=bset(d,n)||2,a=[];while(k-->0)a.push({w:'',r:'',p:'',d:false});return{id:d+'-b'+i,name:n,rest:180,notes:'',wt:'l',un:'b',sets:a}}
function normEx(e){e=e&&typeof e==='object'?e:{};var s=[],i;if(Array.isArray(e.sets))s=e.sets.slice(0,15).map(function(x){x=x&&typeof x==='object'?x:{};return{w:sv(x.w),r:sv(x.r),p:pl(x.p),d:!!x.d}});else{var n=clamp(parseInt(e.sets,10)||2,1,15);for(i=0;i<n;i++)s.push({w:sv(e.weight),r:sv(e.reps),p:'',d:!!(e.done&&e.done[i])})}
if(!s.length)s=[{w:'',r:'',d:false}];return{id:sid(e.id),name:String(e.name||'Ejercicio').slice(0,60),rest:clamp(parseInt(e.rest,10)||0,0,600),notes:String(e.notes||'').slice(0,2000),mu:String(e.mu||'').replace(/[^a-z]/g,'').slice(0,12),wt:e.wt==='m'?'m':'l',un:e.un==='u'?'u':'b',sets:s}}
function normH(r){if(!r||typeof r!=='object'||!own(DAYS,r.day)||!Array.isArray(r.items))return null;var st=+r.start||+r.ts||Date.now();
return{id:sid(r.id),day:r.day,start:st,end:+r.end||st,items:r.items.slice(0,80).map(function(i){i=i&&typeof i==='object'?i:{};var ss;if(Array.isArray(i.sets))ss=i.sets.slice(0,15).map(function(x){x=x&&typeof x==='object'?x:{};return{w:sv(x.w),r:sv(x.r),p:pl(x.p)}});else{ss=[];for(var k=0;k<Math.min(15,parseInt(i.done,10)||0);k++)ss.push({w:sv(i.weight),r:sv(i.reps)})}
return{name:String(i.name||'').slice(0,60),rest:clamp(+i.rest||0,0,600),notes:String(i.notes||'').slice(0,2000),wt:i.wt==='m'?'m':'l',un:i.un==='u'?'u':'b',sets:ss}}).filter(function(i){return i.sets.length})}}
function norm(s){s=s&&typeof s==='object'?s:{};var r0=s.routine||s.days||{},had=Array.isArray(r0.pecho),r={};
ORDER.forEach(function(d){r[d]=Array.isArray(r0[d])?r0[d].slice(0,60).map(normEx):BASE[d].map(function(n,i){return mkEx(d,n,i)})});
r.mine=Array.isArray(r0.mine)?r0.mine.slice(0,60).map(normEx):[];
if(had&&(+s.rv||0)<1){var pe=r.pecho.filter(function(e){return!((e.id==='pecho-b0'&&e.name==='Peck deck')||(e.id==='pecho-b1'&&e.name==='Press plano'))}),ad=[];['Press inclinado','Press plano','Peck deck'].forEach(function(n,k){if(!pe.some(function(e){return e.name===n})){var e=mkEx('pecho',n,k);e.id='pecho-n'+k;ad.push(e)}});r.pecho=ad.concat(pe);NS=true}
var mig=s.m!==4;if(mig){NS=true;ORDER.forEach(function(d){r[d].forEach(function(e){var n=bset(d,e.name)||2;e.rest=180;if(e.sets.length>n&&!e.sets.slice(n).some(function(x){return x.d}))e.sets=e.sets.slice(0,n);while(e.sets.length<n)e.sets.push({w:'',r:'',d:false})})})}
/* rv 2: día de espalda con bíceps a 1 serie, 2 de press inclinado y 1 de peck deck al final; fondos enfocados a tríceps */
var pend=false;
if((+s.rv||0)<2){var eb=r.espalda,pk=-1,cut=function(e,n){if(e.sets.length>n){if(e.sets.slice(n).some(function(x){return x.d}))pend=true;else e.sets=e.sets.slice(0,n)}};
eb.forEach(function(e,k){if(mkN(e.name)==='peck deck')pk=k});
if(!eb.some(function(e){return mkN(e.name)==='press inclinado'})){var pr=mkEx('espalda','Press inclinado',0);pr.id='espalda-v2a';if(pk>=0){eb.splice(pk,0,pr);pk++}else eb.push(pr)}
if(pk<0){var pd=mkEx('espalda','Peck deck',0);pd.id='espalda-v2b';eb.push(pd);pk=eb.length-1}
eb.forEach(function(e,k){if(k===pk||muOf(e)==='biceps')cut(e,1)});
ORDER.concat('mine').forEach(function(d){r[d].forEach(function(e){if(mkN(e.name)==='fondos'&&e.mu==='pecho')e.mu='triceps'})});NS=true}
if((+s.rv||0)<3){if(!r.pecho.some(function(e){return mkN(e.name)==='jalon al pecho'})){var jl=mkEx('pecho','Jalón al pecho',0);jl.id='pecho-v3a';r.pecho.unshift(jl)}NS=true}
if((+s.rv||0)<4){r.pecho.forEach(function(e){if(mkN(e.name)==='jalon al pecho'&&e.sets.length>1&&e.sets.every(function(x){return!x.d&&x.w===''&&x.r===''&&!x.p}))e.sets=e.sets.slice(0,1)});NS=true}
var o={u:+s.u||0,rv:pend?1:4,routine:r,history:(Array.isArray(s.history)?s.history:[]).map(normH).filter(Boolean).slice(-3000)};
o.session=s.session&&typeof s.session==='object'&&own(DAYS,s.session.day)?{id:sid(s.session.id),day:s.session.day,start:+s.session.start||Date.now()}:null;
var l=s.last;o.last=l&&typeof l==='object'&&own(DAYS,l.day)?{day:l.day,exId:String(l.exId||'').slice(0,40)}:(typeof l==='string'&&own(DAYS,l)?{day:l}:null);
o.mus=normMus(s.mus);
var q=s.set||{};o.set={auto:q.auto!==undefined?!!q.auto:s.auto!==false,vib:q.vib!==false,snd:q.snd!==false,ntf:!!q.ntf,adv:q.adv!==false};
var t=s.timer||{};o.timer={total:clamp(+t.total||180,5,5999),rem:clamp(+t.rem||0,0,5999),end:+t.end||0,run:!!t.run,st:!!t.st,fin:!!t.fin,lab:String(t.lab||'').slice(0,60)};
if(mig&&!o.timer.run){o.timer.total=o.timer.rem=180;o.timer.st=o.timer.fin=false}
if(!o.timer.rem&&!o.timer.run)o.timer.rem=o.timer.total;o.x=normX(s.x);DAYS.mine=o.x.mine.n;o.m=4;return o}
function mg(){if(NS&&state){NS=false;save()}}

var ind=$('ind'),sT=null,seq=0,lastErr=0;
function setInd(s){if(setInd.l===s)return;setInd.l=s;ind.dataset.s=s;ind.textContent={saving:'Guardando…',saved:'Guardado en la nube cifrada',local:'Solo en el teléfono',error:'Error al guardar'}[s]}
function save(){state.u=Date.now();dirty=true;setInd('saving');clearTimeout(sT);sT=setTimeout(flush,250)}
function flush(){clearTimeout(sT);sT=null;var my=++seq;
return writeStore(state).then(function(){if(my===seq&&!sT)cloudSoon();return true}).catch(function(e){setInd('error');cloudSoon(true);if(Date.now()-lastErr>6000){lastErr=Date.now();toast('No se pudo guardar ('+(e&&e.message||'almacenamiento no disponible')+'). Exporta una copia en Ajustes.')}return false})}
window.addEventListener('pagehide',function(){if(sT)flush()});
document.addEventListener('visibilitychange',function(){if(document.hidden){if(sT)flush();touch();if(dirty&&SY&&!cBusy)push()}else{if(ACC&&!sess()){lockNow();return}touch();tick();wake();pull()}});

var SB={url:'https://lsuohwluouwdtjzrbxlo.supabase.co',key:'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxzdW9od2x1b3V3ZHRqenJieGxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMzOTkzNzYsImV4cCI6MjEwODk3NTM3Nn0.-ItDpCCh5iqK-3CiwPVFTqWRCvMEYMgLLFaTctopqIc'},SY=null,cT=null,dirty=false,cBusy=false,cOK=0,cSz=0,cMsg='',lastCE=0,KDF=600000,rfP=null;
function rnd(n){return crypto.getRandomValues(new Uint8Array(n))}
function dKey(pw,salt){return crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']).then(function(k){return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:salt,iterations:KDF},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])})}
function enc(key,obj){var iv=rnd(12);return crypto.subtle.encrypt({name:'AES-GCM',iv:iv},key,new TextEncoder().encode(JSON.stringify(obj))).then(function(ct){return{iv:b64(iv),ct:b64(ct)}})}
function dec(key,box){return Promise.resolve().then(function(){if(!box||typeof box.iv!=='string'||typeof box.ct!=='string')throw new Error('Datos cifrados inválidos');return crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv)},key,unb64(box.ct))}).then(function(p){return JSON.parse(new TextDecoder().decode(p))})}
function syK(){return'sync:'+UID}
function loadSY(){return tx('readonly',function(s){return s.get(syK())}).catch(function(){return null}).then(function(v){SY=v&&typeof v.rt==='string'&&typeof v.at==='string'&&typeof v.uid==='string'&&typeof v.salt==='string'&&v.key?v:null;return SY})}
function saveSY(){return tx('readwrite',function(s){return SY?s.put(SY,syK()):s.delete(syK())})}
function cStatus(){return SY?(cOK?'Última sincronización: '+ft(cOK)+' · '+(cSz/1024).toFixed(1)+' KB.':'Aún sin sincronizar.')+(cMsg?' Aviso: '+cMsg:''):'Nube desactivada.'}
function cUpd(){var e=$('cst');if(e)e.textContent=cStatus()}
function sbReq(path,method,body,tok,extra){var ac=new AbortController(),t=setTimeout(function(){ac.abort()},15000),h={apikey:SB.key,Authorization:'Bearer '+(tok||SB.key)},k;
if(body!==undefined)h['Content-Type']='application/json';
if(extra)for(k in extra)h[k]=extra[k];
return fetch(SB.url+path,{method:method,headers:h,body:body===undefined?undefined:JSON.stringify(body),cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ac.signal}).then(function(r){clearTimeout(t);return r.text().then(function(x){var j=null;try{j=x?JSON.parse(x):null}catch(_){}if(r.ok)return j;var e=new Error(String(j&&(j.msg||j.message||j.error_description||j.error)||'Error '+r.status).slice(0,120));e.st=r.status;throw e})},function(e){clearTimeout(t);throw e})}
function sha(t){return crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))}
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')}
function sbIds(uk,pw){return Promise.all([sha('mi-rutina|user|v1|'+uk),crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('mi-rutina|auth|v1|'+uk),iterations:KDF},k,256)})]).then(function(r){return{e:hex(r[0]).slice(0,40)+'@example.com',a:b64u(r[1])}})}
function sess2(j){if(!j||typeof j.access_token!=='string'||typeof j.refresh_token!=='string'||!j.user||typeof j.user.id!=='string')throw new Error('Respuesta inesperada del servidor');return{at:j.access_token,rt:j.refresh_token,exp:Date.now()+(+j.expires_in||3600)*1000,uid:j.user.id}}
function sbPw(p){return sbReq('/auth/v1/token?grant_type=password','POST',{email:p.e,password:p.a}).then(sess2)}
function sbTokOK(){if(!SY)return Promise.reject(new Error('Nube desactivada'));if(SY.at&&SY.exp-Date.now()>60000)return Promise.resolve(SY.at);if(rfP)return rfP;var s=SY;
rfP=sbReq('/auth/v1/token?grant_type=refresh_token','POST',{refresh_token:s.rt}).then(sess2).then(function(n){s.at=n.at;s.rt=n.rt;s.exp=n.exp;return saveSY().catch(function(){})}).then(function(){rfP=null;return s.at},function(e){rfP=null;if(e&&(e.st===400||e.st===401||e.st===403))e.dead=true;throw e});return rfP}
function cloud(method,body,again){return sbTokOK().then(function(t){return method==='GET'?sbReq('/rest/v1/user_state?select=kdf_salt,kdf_iter,iv,ct,u&limit=1','GET',undefined,t):sbReq('/rest/v1/user_state?on_conflict=user_id','POST',body,t,{Prefer:'resolution=merge-duplicates,return=minimal'})}).catch(function(e){if(e&&e.st===401){if(again||!SY)e.dead=true;else{SY.exp=0;return cloud(method,body,true)}}throw e})}
function cloudSoon(keep){if(!SY){if(ind.dataset.s!=='error')setInd('local');return}clearTimeout(cT);if(!keep)setInd('saving');cT=setTimeout(push,3000)}
function cErr(e){if(e&&(e.dead||e.sal)){SY=null;saveSY().catch(function(){});setInd('local');cMsg='';toast(e.sal?'Tu contraseña cambió en otro dispositivo. Vuelve a conectar la nube en Ajustes con la contraseña nueva.':'La sesión de la nube expiró. Vuelve a conectarla en Ajustes con tu contraseña.');if(cur==='ajustes')route(true);return}
var m=e&&e.name==='AbortError'?'tiempo de espera agotado':e&&e.name==='OperationError'?'no se pudo descifrar (contraseña incorrecta o datos alterados)':e&&e.name==='TypeError'?'sin conexión':(e&&e.message)||'sin conexión';cMsg=m;cUpd();if(ind.dataset.s!=='error')setInd('local');
if(Date.now()-lastCE>30000){lastCE=Date.now();toast('Sin nube: '+m+'. Tus datos siguen en el teléfono.')}
if(dirty&&SY){clearTimeout(cT);cT=setTimeout(push,20000)}}
function push(){clearTimeout(cT);cT=null;if(!SY||!state)return Promise.resolve();if(cBusy){cT=setTimeout(push,1500);return Promise.resolve()}
cBusy=true;var u=state.u,sy=SY;
return enc(sy.key,state).then(function(box){return cloud('POST',{user_id:sy.uid,kdf_salt:sy.salt,kdf_iter:KDF,iv:box.iv,ct:box.ct,u:u}).then(function(){cBusy=false;cOK=Date.now();cSz=box.ct.length;cMsg='';if(state.u===u){dirty=false;setInd('saved')}else cloudSoon();cUpd()})}).catch(function(e){cBusy=false;cErr(e)})}
function cloudOut(){if(!SY||!state||(!dirty&&!cBusy))return Promise.resolve();var t0=Date.now();return new Promise(function(ok){(function w(){if(Date.now()-t0>5000||!SY||!state)return ok();if(cBusy)return void setTimeout(w,100);if(!dirty)return ok();push().then(function(){setTimeout(w,0)},ok)})()})}
function pull(){if(!SY||!state||dirty||cBusy||sT)return Promise.resolve();
return cloud('GET').then(function(r){var rec=Array.isArray(r)?r[0]:null;
if(!rec||!rec.ct){dirty=true;push();return}
if(rec.kdf_salt!==SY.salt){var x=new Error('salt');x.sal=true;throw x}
return dec(SY.key,rec).then(function(d){cOK=Date.now();cMsg='';var cu=+d.u||0;
if(cu>state.u){state=norm(d);writeStore(state).catch(function(){});setInd('saved');route(true);paintT();toast('Datos actualizados desde la nube')}
else if(cu<state.u){dirty=true;push()}else setInd('saved');cUpd();mg()})}).catch(cErr)}
window.addEventListener('online',function(){if(dirty)push();else pull()});
function openCloud(s,pw){var sy={at:s.at,rt:s.rt,exp:s.exp,uid:s.uid};SY=sy;
return sbReq('/rest/v1/user_state?select=kdf_salt,iv,ct&limit=1','GET',undefined,s.at).then(function(r){var rec=Array.isArray(r)?r[0]:null;
if(!rec||!rec.ct){var salt=rnd(16);return dKey(pw,salt).then(function(k){sy.salt=b64(salt);sy.key=k;return null})}
return dKey(pw,unb64(rec.kdf_salt)).then(function(k){return dec(k,rec).then(function(d){sy.salt=rec.kdf_salt;sy.key=k;return d})})})}
function sbEnsure(uk,pw,mk){return sbIds(uk,pw).then(function(p){return sbPw(p).catch(function(e){if(!e||(e.st!==400&&e.st!==401))throw e;if(!mk)return null;
return sbReq('/functions/v1/registro','POST',{e:p.e,p:p.a}).then(function(){return sbPw(p)},function(x){if(x&&x.st===409){var y=new Error('Contraseña incorrecta');y.pw=true;throw y}throw x})})})}
function syOn(pw){if(!HOK())return Promise.reject(new Error('Abre la app desde https para activar la nube'));var prev=SY;
return sbEnsure(ACC.uk,pw,true).then(function(s){return openCloud(s,pw)}).catch(function(e){SY=prev;throw e})}
function pushWith(key,sb){return enc(key,state).then(function(box){return cloud('POST',{user_id:SY.uid,kdf_salt:sb,kdf_iter:KDF,iv:box.iv,ct:box.ct,u:state.u})})}
function cloudPw(uk,n){if(cBusy)return Promise.reject(new Error('ocupado'));cBusy=true;clearTimeout(cT);cT=null;var ok=SY.key,os=SY.salt,ns=rnd(16),nsb=b64(ns),ids,nk,done=function(){cBusy=false;if(dirty)cloudSoon(true)};
return Promise.all([sbIds(uk,n),dKey(n,ns)]).then(function(r){ids=r[0];nk=r[1];return pushWith(nk,nsb)}).then(function(){return sbTokOK().then(function(t){return sbReq('/auth/v1/user','PUT',{password:ids.a},t)}).then(function(){SY.salt=nsb;SY.key=nk;return saveSY()},function(e){return pushWith(ok,os).catch(function(){}).then(function(){throw e})})}).then(done,function(e){done();throw e})}
function doSyOn(){var pw=$('sy-p').value;
if(!pw){toast('Escribe tu contraseña');return}
if(AB)return;AB=true;toast('Activando nube cifrada…');
syOn(pw).then(function(d){return saveSY().then(function(){AB=false;
if(!d){dirty=true;cMsg='';push();route(true);toast('Nube cifrada activada');return}
var cn=Array.isArray(d.history)?d.history.length:0,ln=state.history.length,adopt=function(){state=norm(d);writeStore(state).catch(function(){});dirty=false;cOK=Date.now();setInd('saved');route(true);paintT();toast('Nube cifrada activada')};
if(!ln){adopt();return}
ask('<h2>¿Usar los datos de la nube?</h2><p class="mut">Este teléfono tiene '+ln+' entrenamientos y la nube tiene '+cn+'. Si continúas, los datos de la nube reemplazan los de este teléfono. Si dudas, cancela y exporta una copia primero.</p>','Reemplazar con la nube',adopt,'Cancelar',function(){SY=null;saveSY();setInd('local');route(true);toast('Nube no activada')})})}).catch(function(e){AB=false;toast(e&&e.name==='OperationError'?'Contraseña incorrecta o datos alterados':e&&e.st===429?'Demasiados intentos. Espera unos minutos':e&&e.st?'No se pudo activar la nube':String(e&&e.message||'No se pudo activar'))})}
function ds(d){var t=0,n=0,f=0,l=state.routine[d];l.forEach(function(e){var k=e.sets.filter(function(s){return s.d}).length;t+=e.sets.length;n+=k;if(k===e.sets.length)f++});return{t:t,d:n,n:l.length,f:f,p:t?Math.round(n/t*100):0}}
function curEx(d){var l=state.routine[d],id=state.last&&state.last.day===d?state.last.exId:null,pend=function(e){return e.sets.some(function(s){return!s.d})};
return l.find(function(e){return e.id===id&&pend(e)})||l.find(pend)||l[0]||{id:''}}
var LRM={n:-1,l:null,m:{}};
/* último registro de un ejercicio; se recuerda mientras el historial no cambie */
function lastRec(d,name){var H=state.history,key=d+'|'+name,ref=H.length?H[H.length-1]:null;if(LRM.n!==H.length||LRM.l!==ref||LRM.h!==H){LRM={n:H.length,l:ref,h:H,m:{}}}if(key in LRM.m)return LRM.m[key];
for(var i=H.length-1;i>=0;i--){var h=H[i];if(h.day!==d)continue;for(var j=0;j<h.items.length;j++)if(h.items[j].name===name)return LRM.m[key]={h:h,it:h.items[j]}}return LRM.m[key]=null}
function prevV(d,ex){var r=lastRec(d,ex.name);return r?'Anterior · '+fd(r.h.start)+': '+r.it.sets.map(sd).join(' · '):'Sin registro anterior'}
function sum(ex){var k=ex.sets.filter(function(s){return s.d}).length,nx=ex.sets.find(function(s){return!s.d});return nx?'Siguiente '+wr(nx,ex)+' · faltan '+(ex.sets.length-k):'Completado · '+ex.sets.length+' series'}
function snap(){return JSON.stringify({r:state.routine,s:state.session,l:state.last})}
function restore(u){var o=JSON.parse(u);state.routine=o.r;state.session=o.s;state.last=o.l;save();route(true)}

var app=$('app');
function ring(p,s){var C=2*Math.PI*18;return'<span class="rg" style="--s:'+s+'px" role="img" aria-label="'+p+' por ciento"><svg viewBox="0 0 44 44"><circle class="r0" cx="22" cy="22" r="18"/><circle class="r1" cx="22" cy="22" r="18" stroke-dasharray="'+C.toFixed(1)+'" stroke-dashoffset="'+(C*(1-p/100)).toFixed(1)+'"/></svg><b class="tn">'+p+'</b></span>'}
function updChip(){var s=state&&state.session,c=$('chip');if(!c)return;if(!s){c.hidden=true;return}var d=ds(s.day);c.hidden=false;c.innerHTML=ic('timer').replace('class="i"','class="i" style="width:15px;height:15px"')+'<span class="tn" data-el>'+hms(Date.now()-s.start)+'</span><span>'+d.p+'%</span>'}
function hap(n){try{if(state.set.vib&&navigator.vibrate)navigator.vibrate(n)}catch(e){}}
function sub(t){return'<div class="sub">'+PLT+'<a class="back" href="#inicio" aria-label="Volver al inicio">'+ic('left')+'</a><h1>'+t+'</h1></div>'}
function empty(t,p){return'<div class="c empty"><b>'+t+'</b><span>'+p+'</span></div>'}
function greet(){var h=new Date().getHours();return h<6?'Buenas noches':h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'}
function homeV(){var s=state.session,h=state.history,lh=h[h.length-1],tot=0,i;h.forEach(function(r){r.items.forEach(function(x){tot+=x.sets.length})});
var day=s?s.day:state.last?state.last.day:lh?lh.day:'pecho',d=ds(day),hero;
var today=new Date().toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'});
if(s)hero='<div class="hh-top"><div class="hh-t"><p class="mut hh-live">Sesión en curso · '+DAYS[s.day]+'</p><div class="hh-clock tn" data-el>'+hms(Date.now()-s.start)+'</div><p class="mut tn">'+d.d+' de '+d.t+' series</p></div>'+ring(d.p,96)+'</div>';
else hero='<div class="hh-top"><div class="hh-t"><h2 class="hh-d">'+DAYS[day]+'</h2><p class="mut">'+(lh?'Último día trabajado: '+DAYS[lh.day]+' · '+fd(lh.start,true):'Aún no has finalizado ningún entrenamiento')+'</p></div><span class="hh-ico" aria-hidden="true">'+ic(ICO[day])+'</span></div>';
var cards=ORDER.map(function(k){var x=ds(k);var dt='',j;for(j=0;j<x.n&&j<14;j++)dt+='<i'+(j<x.f?' class="on"':'')+'></i>';return'<button class="c dc" data-a="go" data-day="'+k+'">'+ic(ICO[k]).replace('class="i"','class="i gh"')+'<h2>'+DAYS[k]+'</h2><p class="mut tn">'+x.n+' ejercicios · '+x.d+'/'+x.t+' series</p><span class="dts" aria-hidden="true">'+dt+'</span>'+ring(x.p,84)+'</button>'}).join('');
cards+=mineCard();
return'<section class="v"><div class="hd"><h1>Mi rutina</h1><p>'+greet()+' · '+esc(today)+'</p></div><div class="c hero hh" data-day="'+day+'">'+PLT+hero+'<button class="go" data-a="cur-go"><span>'+(s?'Continuar':(state.last||lh?'Continuar · ':'Empezar · ')+DAYS[day])+'</span>'+ic('arrow')+'</button></div>'+
'<div class="stats" style="margin-bottom:14px"><div><b class="tn">'+h.length+'</b><span>Entrenos</span></div><div><b class="tn">'+tot+'</b><span>Series totales</span></div><div><b class="tn">'+(ds('pecho').n+ds('pierna').n+ds('espalda').n+ds('mine').n)+'</b><span>Ejercicios</span></div></div>'+cards+
'<div class="ql"><a class="b g" href="#historial">'+ic('hist')+'Historial</a><a class="b g" href="#progreso">'+ic('prog')+'Progreso</a><a class="b g" href="#ajustes">'+ic('gear')+'Ajustes</a></div></section>'}
function sessV(day){var s=state.session,d=ds(day);
if(!s)return'<div class="c hero"><div><p>Sin sesión activa</p><p class="mut" style="font-size:14px">Al completar una serie la sesión empieza sola, o puedes iniciarla ahora.</p></div><button class="b w" data-a="start">'+ic('play')+'Iniciar sesión</button></div>';
if(s.day!==day)return'<div class="c hero"><p>Hay una sesión activa en <b>'+DAYS[s.day]+'</b>.</p><button class="b w" data-a="go" data-day="'+s.day+'">Ir a '+DAYS[s.day]+'</button></div>';
return'<div class="c hero"><div class="row"><span class="big tn" data-el>'+hms(Date.now()-s.start)+'</span><span class="mut tn" style="text-align:right">Inicio '+ft(s.start)+'<br>'+d.p+'%</span></div><div class="bar live"><i style="width:'+d.p+'%"></i></div><p class="mut tn" style="font-size:14px">'+d.d+' de '+d.t+' series · '+d.f+' de '+d.n+' ejercicios · faltan '+(d.n-d.f)+'</p><div class="two"><button class="b g" data-a="cur" data-id="'+esc(curEx(day).id)+'">Ejercicio actual</button><button class="b" data-a="fin">'+ic('flag')+'Finalizar</button></div></div>'}
function sessRefresh(day){updChip();var q=$('subn');if(q&&cur===day)q.innerHTML=subN(day);var e=$('sess');if(e&&cur===day)e.innerHTML=sessV(day)}
var TIPS=[[/sural|gemelo|pantorrilla/i,'El tríceps sural trabaja mejor en estiramiento, por eso es mejor hacerlo en una máquina de pie o inclinado, con un peso que te permita sacar de 6 a 10 repeticiones.']];
var RFD=[['press (inclinado|plano)', 'Pecho · Hombro · Tríceps', 'Es el ejercicio base para ganar fuerza y volumen en el pecho (inclinado = parte alta, plano = pecho completo).', 'Espalda pegada al banco, baja la barra (o las mancuernas) al pecho con los codos a 45° y empuja hacia arriba. Controla la bajada.', 2], ['peck deck|cruce|apertura', 'Pecho', 'Aísla el pecho sin cargar los tríceps; ideal para aprender a sentir el músculo trabajar.', 'Codos ligeramente flexionados, junta las manos al frente apretando el pecho y vuelve lento hasta sentir el estiramiento.', 1], ['fondos', 'Tríceps · Pecho', 'Fortalece sobre todo el tríceps (con ayuda del pecho y el hombro) usando tu propio peso corporal.', 'Para enfocar el tríceps: torso lo más recto posible, codos pegados al cuerpo sin abrirlos y sin inclinarte hacia adelante. Baja hasta unos 90° de codo y sube estirando los brazos por completo. Si te cuesta, usa la máquina asistida o fondos en banco.', 3], ['femoral', 'Femoral', 'Fortalece la parte trasera del muslo: protege la rodilla y equilibra la pierna.', 'Sentado, flexiona la rodilla llevando el talón hacia atrás y regresa lento sin soltar el peso de golpe.', 1], ['curl', 'Bíceps', 'Da fuerza y tamaño al bíceps, el músculo de la parte frontal del brazo.', 'Codos pegados al cuerpo, sube sin balancear el torso y baja en 2–3 segundos.', 1], ['jm press|press franc|extension de triceps|triceps en polea|^triceps$', 'Tríceps', 'Trabaja el tríceps, que forma casi dos tercios del grosor del brazo.', 'Codos fijos y apuntando al frente: estira el brazo por completo y baja lento sin abrir los codos.', 1], ['elevaciones laterales', 'Hombro (lateral)', 'Da anchura a los hombros trabajando el deltoides lateral.', 'Peso ligero, sube los brazos con los codos algo flexionados hasta la altura del hombro, sin impulso.', 1], ['press militar|press de hombro', 'Hombro · Tríceps', 'Empuje vertical que fortalece todo el hombro y la parte alta del cuerpo.', 'Empuja sobre la cabeza sin arquear la zona lumbar y baja hasta la altura de la barbilla.', 2], ['pajaros|posterior|face pull', 'Hombro posterior · Espalda alta', 'Mejora la postura y la salud del hombro al fortalecer la parte de atrás.', 'Abre los brazos hacia atrás llevando los codos, sin encoger los hombros ni balancear.', 1], ['jalon', 'Espalda (dorsal)', 'Da amplitud a la espalda; es la mejor preparación para las dominadas.', 'Saca pecho, tira de la barra hacia la clavícula llevando los codos abajo y sube lento.', 1], ['dominadas', 'Espalda · Bíceps', 'Fortalece dorsales y bíceps levantando tu propio peso.', 'Agarre un poco más ancho que los hombros, sube hasta pasar la barbilla y baja completo. Empieza con máquina asistida.', 3], ['pullover', 'Espalda (dorsal)', 'Aísla el dorsal ancho sin implicar mucho los brazos.', 'Brazos casi rectos, lleva la barra desde arriba hasta los muslos sintiendo la espalda.', 1], ['remo', 'Espalda media · Bíceps', 'Da grosor a la espalda y mejora la postura.', 'Pecho alto y espalda recta; lleva los codos atrás juntando los omóplatos y vuelve estirando sin soltar.', 2], ['bulgara|zancada', 'Cuádriceps · Glúteo', 'Fortalece cada pierna por separado y corrige desequilibrios.', 'Paso largo, baja la rodilla trasera hacia el suelo con el torso erguido y empuja con la pierna delantera.', 3], ['prensa', 'Cuádriceps · Glúteo', 'Fortalece las piernas con la espalda apoyada: fácil y seguro para empezar.', 'Pies al ancho de hombros, baja hasta unos 90° sin despegar la pelvis y empuja sin bloquear las rodillas.', 1], ['extension de cuadriceps', 'Cuádriceps', 'Aísla el cuádriceps, el músculo del frente del muslo.', 'Sube estirando la pierna, aprieta arriba un segundo y baja lento.', 1], ['sentadilla|hack', 'Cuádriceps · Glúteo', 'Ejercicio completo de piernas: el que más fuerza y masa muscular aporta abajo.', 'Pies al ancho de hombros, baja sentándote con la espalda neutra hasta paralelo y sube empujando el suelo.', 2], ['peso muerto', 'Femoral · Glúteo · Espalda baja', 'Fortalece toda la cadena posterior: femorales, glúteos y lumbar.', 'Cadera atrás con la espalda recta y la barra pegada a las piernas; sube empujando la cadera al frente.', 3], ['hip thrust|puente|patada', 'Glúteo', 'Fortalece los glúteos y mejora la fuerza de cadera en todo lo demás.', 'Espalda apoyada, empuja con los talones hasta alinear tronco y muslos y aprieta arriba un segundo.', 1], ['abductores', 'Glúteo medio', 'Estabiliza la cadera y fortalece el glúteo medio.', 'Abre las piernas con la espalda apoyada, pausa un segundo y cierra lento.', 1], ['sural|pantorrilla|gemelo', 'Pantorrilla', 'Fortalece gemelos y sóleo: tobillos firmes y piernas más fuertes.', 'Sube de puntillas al máximo, pausa 1 segundo arriba y baja hasta estirar por completo.', 1], ['crunch|elevacion de pierna|plancha', 'Abdomen', 'Fortalece el abdomen: estabiliza el tronco y protege la espalda baja.', 'Exhala al subir, sin tirar del cuello ni balancearte. Plancha: cuerpo recto de cabeza a talones.', 1]],LV=['','Fácil','Intermedio','Técnico'],REFO={};
RFD.forEach(function(r){r.x=new RegExp(r[0],'i')});
function refOf(n){var q=mkN(n),i;for(i=0;i<RFD.length;i++)if(RFD[i].x.test(q))return{m:RFD[i][1],d:RFD[i][2],h:RFD[i][3],l:RFD[i][4]};return{m:'',d:'Ejercicio personalizado. Empieza con poco peso y sube la carga poco a poco.',h:'Movimiento lento y controlado, sin balanceos, dejando 1–2 repeticiones en reserva al empezar.',l:2}}
function refBody(r,m,nm){return'<div class="rfb">'+(m?'<div class="rfh"><span class="rff">'+bThumb(m,nm)+'</span><p><b>Trabaja</b>'+esc(r.m||mkLab(m))+'</p></div>':(r.m?'<p><b>Trabaja</b>'+esc(r.m)+'</p>':''))+'<p><b>Para qué sirve</b>'+esc(r.d)+'</p><p><b>Cómo hacerlo</b>'+esc(r.h)+'</p><p class="rfl l'+r.l+'">Nivel: '+LV[r.l]+(r.l===3?' · si empiezas, prueba antes una versión en máquina o con ayuda':'')+'</p></div>'}
function refH(ex){var r=refOf(ex.name);return'<details class="rf" data-r="'+esc(ex.id)+'"'+(REFO[ex.id]?' open':'')+'><summary>'+ic('info')+'<span>¿Para qué sirve? <em class="lv l'+r.l+'">'+LV[r.l]+'</em></span>'+ic('chev')+'</summary>'+refBody(r,muOf(ex),ex.name)+'</details>'}
function tipH(ex){for(var i=0;i<TIPS.length;i++)if(TIPS[i][0].test(ex.name))return'<p class="tip">💡 '+esc(TIPS[i][1])+'</p>';return''}
var RCPO=false;
function rlvH(){var l=state.x.rl;return'<div class="rlv"><b>¿Cuál es tu nivel?</b><div class="two"><button type="button" class="b'+(l==='p'?'':' g')+'" aria-pressed="'+(l==='p')+'" data-a="rlv" data-v="p">Principiante</button><button type="button" class="b'+(l==='a'?'':' g')+'" aria-pressed="'+(l==='a')+'" data-a="rlv" data-v="a">Avanzado</button></div>'+(l==='p'?'<p class="rmsg">Gracias por confiar en la rutina recomendada 🙂<br>Las modificaciones para principiantes (3 y 2 series, solo en pecho, espalda, pierna y abdomen) son mientras te adaptas a los ejercicios y a la intensidad. Igual sabes que puedes hacer cambios. Disfruta de tu entreno y mucha suerte 😉</p>':l==='a'?'<p class="rmsg">Gracias por usar la rutina recomendada, y sabes que la puedes modificar como tú quieras. Disfruta de tu entreno y mucha suerte 😉</p>':'<p class="mut" style="font-size:13px;margin:0">Principiante: en pecho, espalda, pierna y abdomen, 3 series donde había 2 y 2 donde había 1. Los demás músculos no cambian. Avanzado: la rutina tal cual.</p>')+'</div>'}
var BIGM=['pecho','espalda','cuadriceps','femoral','gluteo','abdomen'];
function rlvSet(v){var R=state.routine,x=state.x,days=['pecho','pierna','espalda'];x.rup=x.rup||[];
function blank(l){return l&&!l.d&&l.w===''&&l.r===''&&!l.p}
days.forEach(function(d){(R[d]||[]).forEach(function(e){var n=e.sets.length,big=BIGM.indexOf(muOf(e))>-1,k=x.rup.indexOf(e.id),ok=BASE[d].some(function(q){return mkN(q)===mkN(e.name)});if(!ok)return;
if(v==='p'&&big&&k<0&&(n===1||n===2)){e.sets.push({w:'',r:'',p:'',d:false});x.rup.push(e.id)}
else if(v==='a'||!big){if(n>1&&blank(e.sets[n-1])&&(k>-1||n===(bset(d,e.name)||2)+1))e.sets.pop();if(k>-1)x.rup.splice(k,1)}})});
x.rl=v;RCPO=true;save();route(true);hap(12);toast(v==='p'?'Modo principiante activado':'Modo avanzado activado')}
/* modo principiante: los músculos pequeños siempre se quedan como en avanzado */
function rlvFix(){var x=state.x,R=state.routine,ch=false;if(x.rl!=='p'||!(x.rup||[]).length)return;
['pecho','pierna','espalda'].forEach(function(d){(R[d]||[]).forEach(function(e){var k=x.rup.indexOf(e.id),n=e.sets.length,l=e.sets[n-1];if(k>-1&&BIGM.indexOf(muOf(e))<0){if(n>1&&l&&!l.d&&l.w===''&&l.r===''&&!l.p)e.sets.pop();x.rup.splice(k,1);ch=true}})});if(ch)save()}
function recP(){rlvFix();var L=['<b>Es la rutina recomendada.</b> Puedes modificarla, pero sin agregar más de 3 ejercicios por músculo.','<b>Ningún ejercicio es malo, pero sí hay unos mucho mejores que otros.</b> Cuál conviene más depende del objetivo de cada persona. Los ejercicios recomendados aquí están enfocados directamente en <b>hipertrofia</b> (ganar músculo).','<b>2 con intensidad, 3 si eres principiante.</b> Si entrenas con intensidad bastan 2 ejercicios por músculo; si estás empezando, te recomiendo 3.','<b>Rango de 6 a 10 repeticiones</b> con una técnica buena y estandarizada, para evitar cualquier problema.','<b>Entrena siempre con intensidad.</b> No te limites a “llegué a 10 y paro”: si llegas con facilidad, es obligatorio subir el peso, siempre manteniendo buena técnica.','<b>Termina en RIR 1 o al fallo.</b> Lo recomendado es RIR 1 (te queda 1 repetición en reserva). Los estudios muestran resultados casi iguales; el fallo genera más fatiga a lo largo de la rutina y eso baja tu rendimiento en los demás ejercicios.'];
return'<details class="c hs rcp"'+(RCPO?' open':'')+'><summary><span><b>Rutina recomendada</b><br><span class="mut" style="font-size:14px">Base que te sugiero · puedes modificarla</span></span>'+ic('chev')+'</summary><div class="hb">'+rlvH()+'<ul class="rcm">'+L.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div></details>'}
function pvH(d,ex){return lastRec(d,ex.name)?'<button type="button" class="pv pvb" data-a="pvfill" aria-label="Cargar en las series vacías los pesos del entreno anterior"><span>'+esc(prevV(d,ex))+'</span><b>Usar</b></button>':'<p class="mut pv">'+esc(prevV(d,ex))+'</p>'}
/* valor sugerido para una serie: la anterior de hoy o la del último entreno */
function ghost(ex,j,lr){var p=j>0?ex.sets[j-1]:null,q=lr&&lr.it.sets,g={w:'',r:'',p:''},s;
if(p){g.w=p.w;g.r=p.r;g.p=p.p||''}
if(q&&q.length){s=q[Math.min(j,q.length-1)];if(g.w==='')g.w=s.w;if(g.r==='')g.r=s.r;if(g.p==='')g.p=s.p||''}
return g}
function plSel(v,j){var o='<option value=""'+(v?'':' selected')+'>Placas</option>',i;for(i=1;i<=20;i++)o+='<option value="'+i+'"'+(v===String(i)?' selected':'')+'>'+i+(i===1?' placa':' placas')+'</option>';return'<span class="plw"><select class="pls'+(v?' on':'')+'" data-f="p" aria-label="Placas de la serie '+(j+1)+'">'+o+'<option value="max"'+(v==='max'?' selected':'')+'>Máxeada la máquina</option></select></span>'}
function cardHTML(day,ex,i){var M=ex.wt==='m',U=ex.un==='u',k=ex.sets.filter(function(s){return s.d}).length,t=ex.sets.length,o=OPEN[ex.id],nx=-1,lr=lastRec(day,ex.name),mu=muOf(ex);ex.sets.forEach(function(s,j){if(nx<0&&!s.d)nx=j});
var rows=ex.sets.map(function(s,j){var g=ghost(ex,j,lr);return'<div class="sr'+(s.d?' d':'')+(j===nx?' nx':'')+'" data-i="'+j+'"><button class="ck" data-a="set" aria-pressed="'+s.d+'" aria-label="Serie '+(j+1)+(s.d?', completada. Tocar para deshacer':', marcar como completada')+'">'+(s.d?ic('check'):j+1)+'</button>'+(M?plSel(s.p||'',j):'<input data-f="w"'+(g.w!==''?' class="hg"':'')+' type="text" inputmode="decimal" enterkeyhint="next" maxlength="6" placeholder="'+esc(g.w!==''?g.w:'kg')+'" value="'+esc(s.w)+'" aria-label="Peso de la serie '+(j+1)+' en kilogramos">')+'<input data-f="r"'+(g.r!==''?' class="hg"':'')+' type="text" inputmode="numeric" enterkeyhint="next" maxlength="3" placeholder="'+esc(g.r!==''?g.r:'6-10')+'" value="'+esc(s.r)+'" aria-label="Repeticiones de la serie '+(j+1)+'"><button class="x" data-a="delset" aria-label="Eliminar la serie '+(j+1)+'">'+ic('x')+'</button>'+
(M?'':'<span class="sp spw"><button type="button" data-a="stp" data-f="w" data-d="-1" aria-label="Bajar 2,5 kilos en la serie '+(j+1)+'">'+ic('minus')+'</button><button type="button" data-a="stp" data-f="w" data-d="1" aria-label="Subir 2,5 kilos en la serie '+(j+1)+'">'+ic('plus')+'</button></span>')+
'<span class="sp spr"><button type="button" data-a="stp" data-f="r" data-d="-1" aria-label="Una repetición menos en la serie '+(j+1)+'">'+ic('minus')+'</button><button type="button" data-a="stp" data-f="r" data-d="1" aria-label="Una repetición más en la serie '+(j+1)+'">'+ic('plus')+'</button></span>'+(s.d?'':'<button type="button" class="sfn" data-a="setgo" aria-label="Terminé la serie '+(j+1)+' e iniciar el descanso">'+ic('check')+'Terminé la serie'+(ex.rest>0?'<em>descanso '+mmss(ex.rest)+'</em>':'')+'</button>')+'</div>'}).join('');
return'<article class="c ex'+(k===t?' full':'')+(o?' open':'')+'" style="--p:'+Math.round(k/t*100)+'%" data-day="'+day+'" data-id="'+esc(ex.id)+'"><button type="button" class="xdh" data-a="xdrag" aria-label="Mover '+esc(ex.name)+'. Mantén y arrastra, o usa las flechas arriba y abajo">'+ic('grip')+'</button><button class="eh" data-a="tog" aria-expanded="'+!!o+'"><span class="t"><span class="nm">'+esc(ex.name)+(M?'<i class="ub3">Máquina</i>':'')+(U?'<i class="ub3">Unilateral</i>':'')+'</span><span class="sm">'+sum(ex)+'</span></span><span class="erg" aria-hidden="true"><span class="eth">'+bThumb(mu,ex.name,'',1)+'</span><span class="cnt tn">'+k+'/'+t+'</span></span>'+ic('chev')+'</button>'+
'<div class="ebw"><div class="eb">'+pvH(day,ex)+refH(ex)+tipH(ex)+'<div class="cfg3"><label><span>Tipo de peso</span><select data-f="wt" aria-label="Tipo de peso: libre o en máquina"><option value="l"'+(M?'':' selected')+'>Libre (kg)</option><option value="m"'+(M?' selected':'')+'>Máquina (placas)</option></select></label><label><span>Ejecución</span><select data-f="un" aria-label="Ejecución: ambos lados o unilateral"><option value="b"'+(U?'':' selected')+'>Ambos lados</option><option value="u"'+(U?' selected':'')+'>Unilateral</option></select></label></div>'+(U?'<p class="unh"><b>Unilateral:</b> haz todas las repeticiones con un lado y luego repite con el otro. Anota las repeticiones de un solo lado.</p><p class="unh"><b>💡 Tip:</b> después de terminar cada serie unilateral descansa <b>al menos 30 segundos</b>; así rindes mejor en la siguiente serie. Se debe a que el sistema nervioso central se llega a fatigar.<button type="button" class="b g" data-a="rest30">'+ic('timer')+'Descansar 30 s</button></p>':'')+'<div class="sr sl"><span></span><span>'+(M?'Placas':'Peso (kg)')+'</span><span>'+(U?'Reps por lado':'Repeticiones')+'</span><span></span></div>'+rows+
'<div class="two"><button class="b g" data-a="addset">'+ic('plus')+'Serie</button><button class="b g" data-a="restgo">'+ic('timer')+'Descansar</button></div>'+
'<div class="rs"><button data-a="rd" data-d="-30" aria-label="Menos 30 segundos de descanso">'+ic('minus')+'</button><span class="rl">Descanso<span class="rin"><input data-f="rm" type="text" inputmode="numeric" maxlength="2" value="'+Math.floor(ex.rest/60)+'" aria-label="Minutos de descanso"><i>:</i><input data-f="rz" type="text" inputmode="numeric" maxlength="2" value="'+pad(ex.rest%60)+'" aria-label="Segundos de descanso"></span></span><button data-a="rd" data-d="30" aria-label="Más 30 segundos de descanso">'+ic('plus')+'</button></div>'+
'<textarea class="nt" data-f="n" placeholder="Notas personales" aria-label="Notas de '+esc(ex.name)+'">'+esc(ex.notes)+'</textarea><div class="two"><button class="b g" data-a="mvup">'+ic('up')+'Subir</button><button class="b g" data-a="mvdn">'+ic('chev')+'Bajar</button></div><button class="b g w" data-a="del">'+ic('trash')+'Eliminar ejercicio</button></div></div></article>'}
/* actualiza los valores sugeridos de todas las series de una tarjeta sin volver a dibujarla */
function ghUpd(c){var lr=lastRec(c.day,c.ex.name);c.art.querySelectorAll('.sr[data-i]').forEach(function(r){var g=ghost(c.ex,+r.dataset.i,lr);['w','r'].forEach(function(f){var inp=r.querySelector('input[data-f="'+f+'"]');if(!inp)return;var h=g[f]!=='';inp.placeholder=h?g[f]:(f==='w'?'kg':'6-10');inp.classList.toggle('hg',h)})})}
/* botones − / + de peso y repeticiones */
function stepSet(c,j,f,d){var s=c.ex.sets[j];if(!s)return;var rr=c.art.querySelector('.sr[data-i="'+j+'"]');if(rr)edOn(rr);var g=ghost(c.ex,j,lastRec(c.day,c.ex.name)),cu=num(s[f]),st,v,row,inp;if(cu===null)cu=num(g[f]);if(cu===null)cu=0;
st=f==='w'?2.5:1;v=Math.round((cu+d*st)*100)/100;v=Math.max(0,Math.min(f==='w'?999:99,v));s[f]=sv(String(v));
row=c.art.querySelector('.sr[data-i="'+j+'"]');inp=row&&row.querySelector('input[data-f="'+f+'"]');if(inp){inp.value=s[f];inp.classList.remove('bmp');void inp.offsetWidth;inp.classList.add('bmp')}
c.art.querySelector('.sm').textContent=sum(c.ex);ghUpd(c);hap(5);save()}
var EDR=null,EDT=0;
function edOn(r){clearTimeout(EDT);if(EDR&&EDR!==r)EDR.classList.remove('ed');EDR=r;r.classList.add('ed')}
document.addEventListener('focusin',function(e){var r=e.target.closest&&e.target.closest('.ex .sr[data-i]');if(r&&e.target.matches('input'))edOn(r)});
document.addEventListener('focusout',function(e){var r=e.target.closest&&e.target.closest('.ex .sr[data-i]');if(!r)return;clearTimeout(EDT);EDT=setTimeout(function(){if(!r.contains(document.activeElement))r.classList.remove('ed');if(EDR===r)EDR=null},450)});
var HR=null,HRX=0;
function hrStop(){if(!HR)return;clearTimeout(HR.t);clearInterval(HR.iv);if(HR.held)HRX=Date.now();HR=null}
document.addEventListener('pointerdown',function(e){var b=e.target.closest&&e.target.closest('[data-a="stp"]');if(!b)return;var c=exOf(b),r=b.closest('.sr');if(!c||!r)return;var j=+r.dataset.i,f=b.dataset.f,d=+b.dataset.d;hrStop();
var h={held:false,t:setTimeout(function(){h.held=true;stepSet(c,j,f,d);h.iv=setInterval(function(){stepSet(c,j,f,d)},120)},430)};HR=h},{passive:true});
['pointerup','pointercancel','pointerleave','contextmenu'].forEach(function(ev){document.addEventListener(ev,hrStop,true)});
document.addEventListener('contextmenu',function(e){if(e.target.closest&&e.target.closest('.sp button'))e.preventDefault()});
/* al terminar un ejercicio: lo cierra y abre el siguiente pendiente */
function advance(id,day){if(cur!==day)return;var a=app.querySelector('.ex[data-id="'+(window.CSS&&CSS.escape?CSS.escape(id):id)+'"]');if(!a||!a.classList.contains('full'))return;
var nx=state.routine[day].find(function(e){return e.id!==id&&e.sets.some(function(s){return!s.d})});OPEN[id]=false;a.classList.remove('open');var h=a.querySelector('.eh');if(h)h.setAttribute('aria-expanded','false');
if(!nx)return;OPEN[nx.id]=true;var n=app.querySelector('.ex[data-id="'+(window.CSS&&CSS.escape?CSS.escape(nx.id):nx.id)+'"]');if(!n)return;n.classList.add('open');var nh=n.querySelector('.eh');if(nh)nh.setAttribute('aria-expanded','true');
setTimeout(function(){n.scrollIntoView({behavior:rmo()?'auto':'smooth',block:'start'})},420)}
function subN(day){var d=ds(day);return'<b>'+d.p+'<small>%</small></b><span>'+d.d+' de '+d.t+' series<br>'+d.f+' de '+d.n+' ejercicios</span><span class="sbar"><i style="width:'+d.p+'%"></i></span>'}
function dayV(day){var l=state.routine[day];
if(PF)OPEN[PF]=true;else if(!l.some(function(e){return e.id in OPEN}))OPEN[curEx(day).id]=true;
return'<section class="v" data-day="'+day+'"><div class="sub">'+PLT+(MUS[day]?'<span class="mus" aria-hidden="true">'+MUS[day]+'</span>':'')+'<span class="ico">'+ic(ICO[day])+'</span><h1>'+DAYS[day]+'</h1><div class="sub-n tn" id="subn">'+subN(day)+'</div></div><div id="sess">'+sessV(day)+'</div>'+(day==='mine'?mineBar():recP())+'<div id="cards">'+(l.length?l.map(function(e,i){return cardHTML(day,e,i)}).join(''):empty('Sin ejercicios',day==='mine'?'Ve a <a href="#crear" style="color:var(--dk)">Crear mi rutina</a> para elegir tus ejercicios.':'Añade uno abajo o restaura los ejercicios base.'))+'</div>'+
'<form class="c add" id="addForm" autocomplete="off"><input id="newEx" type="text" maxlength="60" placeholder="Añadir ejercicio" aria-label="Nombre del ejercicio nuevo"><button class="b" type="submit">'+ic('plus')+'Añadir</button><label class="apos"><span>¿En qué posición lo harás?</span><select id="newPos" aria-label="Posición del ejercicio nuevo"><option value="end">Al final (último)</option>'+l.map(function(e,i){return'<option value="'+i+'">'+(i+1)+'.º · antes de «'+esc(e.name)+'»</option>'}).join('')+'</select></label></form>'+(day==='mine'?'<a class="lk" href="#crear">Editar mi rutina</a>':'<button class="lk" data-a="restore">Restaurar ejercicios base</button>')+'</section>'}
function histV(){var l=state.history.slice().reverse(),body;
if(!l.length)body=empty('Aún no hay entrenamientos','Cuando finalices una sesión aparecerá aquí con su fecha, duración y series. ');
else body=l.map(function(r){var n=0;r.items.forEach(function(i){n+=i.sets.length});var du=r.end>r.start?hms(r.end-r.start):'';
return'<details class="c hs" data-day="'+r.day+'"><summary><span><b>'+DAYS[r.day]+'</b><br><span class="mut">'+fd(r.start,true)+' · '+ft(r.start)+'</span></span><span class="mut tn" style="text-align:right">'+n+' series'+(du?'<br>'+du:'')+'</span></summary><div class="hb">'+
r.items.map(function(i){return'<div class="ln"><span>'+esc(i.name)+(i.un==='u'?' <small>· unilateral</small>':'')+(i.notes?'<br><small>'+esc(i.notes)+'</small>':'')+'</span><span class="tn">'+i.sets.map(sd).join(' · ')+'</span></div>'}).join('')+
'<button class="b g w" style="margin-top:8px" data-a="delh" data-id="'+esc(r.id)+'">'+ic('trash')+'Eliminar registro</button></div></details>'}).join('');
return'<section class="v">'+sub('Historial')+body+'</section>'}
function progV(){var o={},keys=[],tot=0;state.history.forEach(function(r){r.items.forEach(function(i){tot+=i.sets.length;var k=r.day+'|'+i.name;if(!o[k]){o[k]=1;keys.push([k,DAYS[r.day]+' · '+i.name])}})});
var t='<div class="stats" style="margin-bottom:12px"><div><b class="tn">'+state.history.length+'</b><span>Entrenos</span></div><div><b class="tn">'+tot+'</b><span>Series hechas</span></div><div><b class="tn">'+keys.length+'</b><span>Ejercicios</span></div></div>';
if(!keys.length)return'<section class="v">'+sub('Progreso')+t+empty('Sin datos todavía','Finaliza al menos una sesión para ver tu evolución. Las gráficas necesitan dos sesiones del mismo ejercicio.')+'</section>';
return'<section class="v">'+sub('Progreso')+t+'<div class="c pn2"><select id="pSel" aria-label="Ejercicio">'+keys.map(function(k){return'<option value="'+esc(k[0])+'">'+esc(k[1])+'</option>'}).join('')+'</select><div id="pOut"></div></div></section>'}
function paintP(){var sel=$('pSel'),out=$('pOut');if(!sel||!out)return;var a=sel.value.split('|'),day=a[0],name=a.slice(1).join('|'),recs=[];out.setAttribute('data-day',day);
state.history.forEach(function(r){if(r.day!==day)return;r.items.forEach(function(i){if(i.name!==name)return;var m=null;i.sets.forEach(function(s){var w=num(s.w);if(w!==null&&(m===null||w>m))m=w});if(m!==null)recs.push({t:r.start,w:m})})});
if(recs.length<2){out.innerHTML='<p class="mut">'+(recs.length?'Solo hay una sesión con peso registrado ('+recs[0].w+' kg). Con dos sesiones verás la evolución, la comparación y tu récord.':'Este ejercicio aún no tiene pesos registrados en sesiones finalizadas.')+'</p>';return}
var v=recs.slice(-6),mx=Math.max.apply(null,v.map(function(r){return r.w})),pr=recs.reduce(function(b,r){return r.w>b.w?r:b},recs[0]),L=recs[recs.length-1],Pv=recs[recs.length-2];
function dl(x){x=Math.round(x*100)/100;return(x>0?'+':'')+String(x).replace('-','−')}
out.innerHTML='<div class="ch" role="img" aria-label="Peso máximo por sesión">'+v.map(function(r){return'<div class="col"><em class="tn">'+r.w+'</em><div class="b2" style="height:'+Math.max(4,Math.round(r.w/(mx||1)*115))+'px"></div><small>'+fd(r.t)+'</small></div>'}).join('')+'</div>'+
'<div class="stats" style="margin-top:12px"><div><b class="tn">'+pr.w+'</b><span>Récord (kg)</span></div><div><b class="tn">'+dl(L.w-Pv.w)+'</b><span>Última vs anterior (kg)</span></div><div><b class="tn">'+dl(L.w-recs[0].w)+'</b><span>Desde la primera (kg)</span></div></div>'}
function cloudC(){if(SY)return'<div class="c pn2"><p><b>Nube cifrada activa</b></p><p class="mut" style="font-size:14px">Tus datos se cifran en este teléfono antes de enviarse al servidor: nadie más puede leerlos. <span id="cst">'+esc(cStatus())+'</span></p><button class="b w" data-a="sync">'+ic('hist')+'Sincronizar ahora</button><button class="b g w" data-a="syoff">Desactivar nube</button></div>';
return'<div class="c pn2"><p><b>Guardado solo en este teléfono</b></p><p class="mut" style="font-size:14px">Tus datos viven en este dispositivo ('+kind+'). Activa la nube para tenerlos en todos tus dispositivos: se cifran aquí con tu contraseña antes de salir y el servidor nunca los ve. Si pierdes la contraseña, no se pueden recuperar.</p><details><summary class="mut" style="min-height:44px;display:flex;align-items:center;cursor:pointer">Activar nube cifrada</summary><form id="syForm" autocomplete="off" style="display:grid;gap:10px"><label class="fld"><span>Tu contraseña</span><input class="ai" id="sy-p" type="password" autocomplete="current-password" maxlength="128"></label><button class="b w" type="submit">Activar nube cifrada</button></form></details></div>'}
function setV(){var s=state.set;function tg(k,t){return'<label class="tg"><span>'+t+'</span><input type="checkbox" data-k="'+k+'"'+(s[k]?' checked':'')+'></label>'}
return'<section class="v">'+sub('Ajustes')+cloudC()+
'<div class="c pn2">'+tg('auto','Iniciar descanso al completar una serie')+tg('adv','Pasar al siguiente ejercicio al terminar uno')+tg('vib','Vibrar al terminar el descanso')+tg('snd','Sonido al terminar el descanso')+tg('ntf','Notificación al terminar el descanso')+'</div>'+
'<div class="c pn2"><button class="b w" data-a="exp">'+ic('save')+'Exportar copia de seguridad</button><button class="b g w" data-a="expenc">'+ic('save')+'Exportar copia cifrada</button><label class="b g w" for="imp">Importar copia de seguridad</label><input id="imp" type="file" accept=".json,application/json" hidden>'+
'<details><summary class="mut" style="min-height:44px;display:flex;align-items:center;cursor:pointer">Copiar o pegar como texto</summary><div style="display:grid;gap:8px"><textarea class="ta" id="bk" style="min-height:110px" placeholder="Aquí aparece o se pega la copia" aria-label="Copia de seguridad en texto"></textarea><div class="two"><button class="b g" data-a="exptxt">Mostrar copia</button><button class="b g" data-a="imptxt">Importar texto</button></div></div></details></div></section>'}
P.grip='<path d="M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01"/>';P.save='<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>';P.dumb='<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>';P.search='<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>';P.pen='<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>';P.grip='<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>';P.star='<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';

var TABS=[['inicio','Inicio','home'],['pecho','Pecho','chest'],['pierna','Pierna','leg'],['espalda','Espalda','back'],['calendario','Calendario','cal'],['perfil','Perfil','user']];
function paintNav(){var t=TABS.some(function(x){return x[0]===cur})?cur:'inicio';$('tb').innerHTML=TABS.map(function(x){return'<a href="#'+x[0]+'"'+(x[0]===t?' aria-current="page"':'')+'>'+ic(x[2])+'<span>'+x[1]+'</span></a>'}).join('')}
function tabOf(x){return TABS.some(function(t){return t[0]===x})?x:'inicio'}
var ENT=0;
/* entrada de las tarjetas: solo al abrir una pantalla, no al volver a dibujar una tarjeta */
function entr(){clearTimeout(ENT);app.classList.add('ent');ENT=setTimeout(function(){app.classList.remove('ent')},950)}
function route(keep){var h=(location.hash||'').slice(1);if(!(own(DAYS,h)||own({inicio:1,historial:1,progreso:1,ajustes:1,calendario:1,logros:1,cuerpo:1,calc:1,crear:1,perfil:1},h)))h='inicio';var was=cur,vt=false;/* sin transición de pantalla completa: duplicaba el trabajo de dibujo y causaba tirones; las tarjetas ya entran animadas */cur=h;
if(own(DAYS,h)&&(!state.last||state.last.day!==h)){state.last={day:h}}
var paint=function(){if(MKS)closeDlg();app.innerHTML=DAYS[h]?dayV(h):XV[h]?XV[h]():h==='historial'?histV():h==='progreso'?progV():h==='ajustes'?setV():homeV();
if(!keep)entr();document.body.dataset.d=DAYS[h]?h:h==='crear'?'mine':'';document.body.dataset.p=h;paintNav();if(h==='progreso')paintP();if(h==='inicio')homeX();
var t=PF&&app.querySelector('[data-id="'+(window.CSS&&CSS.escape?CSS.escape(PF):PF)+'"]');if(t)t.scrollIntoView({block:'center'});else if(!keep)window.scrollTo(0,0);PF=null;updChip();wake();mkBarSync()};
if(vt){var K=TABS.map(function(x){return x[0]});document.documentElement.style.setProperty('--vx',(K.indexOf(tabOf(h))>=K.indexOf(tabOf(was))?26:-26)+'px');try{document.startViewTransition(paint)}catch(e){paint()}}else paint()}
function go(day,id){PF=id||null;if(location.hash==='#'+day)route();else location.hash=day}
window.addEventListener('hashchange',function(){if(state&&ACC)route()});
var wl=null;function wake(){try{if(navigator.wakeLock&&!document.hidden&&DAYS[cur]&&!(wl&&!wl.released))navigator.wakeLock.request('screen').then(function(l){wl=l}).catch(function(){})}catch(e){}}
setInterval(function(){var s=state&&state.session;if(!s)return;var t=hms(Date.now()-s.start);document.querySelectorAll('[data-el]').forEach(function(n){n.textContent=t})},1000);

function burst(el){try{if(window.MRFX&&MRFX.burst){hap([30,40,60]);MRFX.burst(el);return}var b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,cs=getComputedStyle(document.body).getPropertyValue('--ac')||'#e9eaec';hap([30,40,60]);for(var i=0;i<18;i++){var q=document.createElement('i'),a=i/18*6.283,d=50+Math.random()*55;q.style.cssText='position:fixed;z-index:90;left:'+x+'px;top:'+y+'px;width:7px;height:7px;border-radius:2px;pointer-events:none;background:'+(i%3?cs:'#fff');document.body.appendChild(q);q.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) rotate('+Math.random()*360+'deg) scale(.3)',opacity:0}],{duration:650+Math.random()*250,easing:'cubic-bezier(.2,.8,.3,1)'}).onfinish=q.remove.bind(q)}}catch(e){}}
var swX=0,swY=0,swT=0;document.addEventListener('touchstart',function(e){var t=e.touches[0];swX=t.clientX;swY=t.clientY;swT=Date.now()},{passive:true});
document.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-swX,dy=t.clientY-swY;if(document.body.classList.contains('au')||Math.abs(dx)<80||Math.abs(dx)<Math.abs(dy)*2||Date.now()-swT>600||e.target.closest('input,textarea,select,details,.ch,.mp3'))return;if(!$('sheet').hidden||!$('dlg').hidden||!$('msheet').hidden)return;var k=TABS.map(function(x){return x[0]}),i=k.indexOf(cur),n=i+(dx<0?1:-1);if(i<0||n<0||n>=k.length)return;hap(10);location.hash=k[n]},{passive:true});
var tT=null;
function toast(m,lab,fn){var t=$('ts');TF=fn||null;t.className='ts on'+(lab?'':' na');t.innerHTML='<span>'+esc(m)+'</span>'+(lab?'<button type="button" data-a="tfn">'+esc(lab)+'</button>':'');clearTimeout(tT);tT=setTimeout(function(){t.classList.remove('on')},lab?5000:2600)}
var DNO=null;
function ask(html,ok,fn,no,fnNo){MKS=null;$('dlgB').className='pn';$('dlgB').innerHTML=html+'<div class="two"><button class="b g" data-a="dno">'+(no||'Cancelar')+'</button><button class="b" data-a="dok">'+ok+'</button></div>';DLG=fn;DNO=fnNo||null;$('dlg').hidden=false}
function closeDlg(){var f=DNO;DNO=null;MKS=null;MKD=-1;$('dlgB').className='pn';$('dlg').hidden=true;DLG=null;if(f)f();mkBarSync()}

var ac=null,fT=null;
function audio(){try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}}
document.addEventListener('pointerdown',audio,{passive:true});
function beep(){try{audio();if(!ac)return;[0,.25,.5].forEach(function(d){var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.value=880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.2);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}}
function syncDur(){var t=state.timer;if(document.activeElement!==$('durM'))$('durM').value=Math.floor(t.total/60);if(document.activeElement!==$('durS'))$('durS').value=t.total%60}
function paintT(){var t=state.timer,f=$('fab');$('tTime').textContent=mmss(t.rem);$('tLab').textContent=t.fin?'Descanso terminado':(t.lab||'Descanso entre series');
var pr=t.total?t.rem/t.total:0;$('dialFg').setAttribute('stroke-dashoffset',(628.3*(1-pr)).toFixed(1));$('dialMk').setAttribute('stroke-dashoffset',(697.4*(1-pr)).toFixed(1));$('dial').style.setProperty('--pr',pr.toFixed(4));$('dial').classList.toggle('done',t.fin);
var p=t.st&&!t.run&&!t.fin&&t.rem<t.total;$('tMain').textContent=t.run?'Pausar':t.fin?'Repetir':p?'Reanudar':'Iniciar';
f.classList.toggle('run',t.run);f.innerHTML=ic('timer')+(t.st||t.fin?'<span class="tn">'+mmss(t.rem)+'</span>':'<span class="fl">Descanso</span>')}
function tick(){var t=state&&state.timer;if(!t||!t.run)return;t.rem=Math.max(0,(t.end-Date.now())/1000);if(t.rem<=0){finT();return}paintT();if(window.MRFX&&MRFX.tick)MRFX.tick(t.rem,state.set.snd)}
function runT(){var t=state.timer;if(t.rem<=0)t.rem=t.total;t.end=Date.now()+t.rem*1000;t.run=t.st=true;t.fin=false;save();paintT()}
function pauseT(){var t=state.timer;t.rem=Math.max(0,(t.end-Date.now())/1000);t.run=false;save();paintT()}
function resetT(){var t=state.timer;t.run=t.st=t.fin=false;t.rem=t.total;save();paintT()}
function setDur(s,go){var t=state.timer;t.total=clamp(Math.round(s),5,5999);t.rem=t.total;t.run=t.st=t.fin=false;save();syncDur();paintT();if(go)runT()}
function adjT(d){var t=state.timer;if(!t.st&&!t.fin){setDur(t.total+d);return}var nt=Math.max(5,t.total+d),ap=nt-t.total;t.total=nt;
if(t.run){t.end+=ap*1000;t.rem=Math.max(0,(t.end-Date.now())/1000);if(t.rem<=0){finT();return}}else t.rem=clamp(t.rem+ap,0,t.total);save();syncDur();paintT()}
function finT(){var t=state.timer;t.run=false;t.fin=true;t.rem=0;save();paintT();$('flashSub').textContent=t.lab?'Siguiente serie de '+t.lab+'.':'A la siguiente serie.';$('flash').hidden=false;
if(state.set.snd)beep();try{if(state.set.vib&&navigator.vibrate)navigator.vibrate([250,120,250,120,400])}catch(e){}
try{if(state.set.ntf&&window.Notification&&Notification.permission==='granted'&&document.hidden)new Notification('Descanso terminado',{body:t.lab||'A la siguiente serie',tag:'descanso'})}catch(e){}
clearTimeout(fT);fT=setTimeout(function(){$('flash').hidden=true},12000)}
function startRest(ex){state.timer.lab=ex.name;setDur(ex.rest>0?ex.rest:state.timer.total,true)}
function openSheet(){$('sheet').hidden=false;$('autoRest').checked=state.set.auto;syncDur();paintT();$('tMain').focus()}
function durChange(){var s=(parseInt($('durM').value,10)||0)*60+(parseInt($('durS').value,10)||0);if(s<5){toast('El mínimo es 5 segundos');s=5}setDur(s)}
$('durM').addEventListener('change',durChange);$('durS').addEventListener('change',durChange);
$('autoRest').addEventListener('change',function(e){state.set.auto=e.target.checked;save()});
$('sheet').addEventListener('click',function(e){if(e.target===$('sheet'))$('sheet').hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('flash').hidden)$('flash').hidden=true;else if(!$('dlg').hidden)closeDlg();else $('sheet').hidden=true}});
setInterval(tick,250);

function startSess(day){if(state.session)return;state.session={id:uid(),day:day,start:Date.now()};save()}
function askFinish(){var s=state.session;if(!s)return;var d=ds(s.day),ex=state.routine[s.day].filter(function(e){return e.sets.some(function(x){return x.d})}).length;
if(!d.d){ask('<h2>¿Descartar sesión?</h2><p class="mut">No hay series completadas, así que no se guardará nada en el historial.</p>','Descartar',function(){state.session=null;save();route(true);toast('Sesión descartada')},'Seguir');return}
ask('<h2>¿Finalizar '+DAYS[s.day]+'?</h2><div class="stats"><div><b class="tn">'+hms(Date.now()-s.start)+'</b><span>Duración</span></div><div><b class="tn">'+ex+'/'+d.n+'</b><span>Ejercicios</span></div><div><b class="tn">'+d.d+'/'+d.t+'</b><span>Series</span></div></div><div class="bar"><i style="width:'+d.p+'%"></i></div><p class="mut" style="font-size:14px">Se guarda en el historial. Los pesos y repeticiones quedan como referencia para tu próximo entrenamiento.</p>','Finalizar y guardar',finish,'Seguir entrenando')}
function finInfo(s,items,b0,L0,pre){var b1=BD(),L1=lvl(b1),vol=0,sets=0,prs=[];items.forEach(function(i){var mx=null;i.sets.forEach(function(x){var w=num(x.w),r=num(x.r)||0;sets++;if(w){vol+=w*r;if(mx===null||w>mx)mx=w}});var p=b0.prs[i.name];if(mx!==null&&p&&mx>p.w)prs.push({n:i.name,w:mx,p:p.w})});
return{day:s.day,ms:Date.now()-s.start,sets:sets,vol:Math.round(vol),prs:prs.slice(0,4),medals:b1.B.filter(function(x){return x[2]&&pre.indexOf(x[1])<0}).slice(0,6).map(function(x){return{e:x[0],n:x[1]}}),xp:Math.max(0,L1.xp-L0.xp),l0:L0,l1:L1}}
function finish(){var s=state.session,items=[],pre,b0,L0,fx;if(!s)return;pre=unl();b0=BD();L0=lvl(b0);
state.routine[s.day].forEach(function(e){var ss=e.sets.filter(function(x){return x.d}).map(function(x){var m=e.wt==='m';return{w:m?'':x.w,r:x.r,p:m?(x.p||''):''}});if(ss.length)items.push({name:e.name,rest:e.rest,notes:e.notes,wt:e.wt==='m'?'m':'l',un:e.un==='u'?'u':'b',sets:ss})});
state.history.push({id:uid(),day:s.day,start:s.start,end:Date.now(),items:items});fx=finInfo(s,items,b0,L0,pre);
state.routine[s.day].forEach(function(e){e.sets.forEach(function(x){x.d=false})});state.session=null;setInd('saving');route();
flush().then(function(ok){if(ok){var nn=nb(pre);toast('Sesión guardada en el historial'+nn);if(window.MRFX&&MRFX.fin)MRFX.fin(fx,{snd:!!state.set.snd,vib:!!state.set.vib});else if(nn)burst($('ts'))}})}

function exOf(el){var a=el.closest('.ex');if(!a)return null;var l=state.routine[a.dataset.day],i=l.findIndex(function(e){return e.id===a.dataset.id});return i<0?null:{day:a.dataset.day,ex:l[i],i:i,art:a}}
function rc(c){var w=document.createElement('div'),n;w.innerHTML=cardHTML(c.day,c.ex,c.i);n=w.firstChild;n.style.animation='none';c.art.replaceWith(n);c.art=n;return n}
/* una serie solo se puede terminar si hay algo escrito (peso o placas + repeticiones) */
function serieOK(c,row){var s=c.ex.sets[+row.dataset.i],M=c.ex.wt==='m',w,r,p,bad=null,msg;if(!s||s.d)return true;
w=row.querySelector('[data-f="w"]');r=row.querySelector('[data-f="r"]');p=row.querySelector('[data-f="p"]');
if(M){if(!(p?p.value:s.p)){bad=p;msg='Elige las placas'}}else if(!String(w?w.value:s.w).trim()){bad=w;msg='Escribe el peso en kg'}
if(!bad&&!String(r?r.value:s.r).trim()){bad=r;msg='Escribe las repeticiones'}
if(!msg)return true;
if(bad){bad.classList.remove('need');void bad.offsetWidth;bad.classList.add('need');try{bad.focus()}catch(e){}}
hap(30);toast(msg+' para terminar la serie '+(+row.dataset.i+1));return false}
function toggleSet(c,j,force){var s=c.ex.sets[j],u,auto=false;
if(!s.d){if(state.session&&state.session.day!==c.day){toast('Hay una sesión activa en '+DAYS[state.session.day]+'. Finalízala antes de entrenar otro día.');return}
u=snap();startSess(c.day);var g0=ghost(c.ex,j,lastRec(c.day,c.ex.name));if(s.w===''&&g0.w!=='')s.w=sv(g0.w);if(c.ex.wt==='m'&&!s.p&&g0.p)s.p=g0.p;if(s.r===''&&g0.r!=='')s.r=sv(g0.r);s.d=true;hap(18);state.last={day:c.day,exId:c.ex.id};var all=c.ex.sets.every(function(x){return x.d});
if((force||(!all&&state.set.auto))&&c.ex.rest>0){if(force)audio();state.timer.lab=c.ex.name;setDur(c.ex.rest,true);auto=true}
save();var n=rc(c),r=n.querySelectorAll('.sr[data-i]')[j];if(r)r.classList.add('just');if(all)burst(r||n);sessRefresh(c.day);if(all&&state.set.adv){var xid=c.ex.id,xdy=c.day;setTimeout(function(){advance(xid,xdy)},1100)}
toast((all?c.ex.name+' completado':'Serie '+(j+1)+' completada')+(auto?' · descanso '+mmss(c.ex.rest):''),'Deshacer',function(){restore(u);if(auto)resetT()})}
else{u=snap();s.d=false;save();rc(c);sessRefresh(c.day);toast('Serie '+(j+1)+' desmarcada','Rehacer',function(){restore(u)})}}
function armed(b,txt,ms){b.dataset.armed='1';var old=b.innerHTML;b.innerHTML=txt;b.classList.add('armed');setTimeout(function(){if(b.isConnected){delete b.dataset.armed;b.innerHTML=old;b.classList.remove('armed')}},ms||3000)}
function stamp(){var d=new Date();return d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())}
function doExport(ptxt,pname){var txt=ptxt||JSON.stringify({app:'mi-rutina',v:2,exported:new Date().toISOString(),data:state},null,1),name=pname||'mi-rutina-'+stamp()+'.json';
function fb(){try{var a=document.createElement('a');var uo=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.href=uo;setTimeout(function(){URL.revokeObjectURL(uo)},10000);a.download=name;document.body.appendChild(a);a.click();a.remove();toast('Copia de seguridad lista');return}catch(e){}var t=$('bk');if(t){t.value=txt;t.closest('details').open=true;t.select();toast('Copia mostrada como texto. Cópiala y guárdala.')}}
var u=window.claude&&window.claude.use?window.claude.use('downloads'):Promise.resolve(null);
u.then(function(dl){if(!dl)return fb();return dl.save({filename:name,data:new Blob([txt],{type:'application/json'})}).then(function(){toast('Copia de seguridad lista')},function(e){if(e&&e.code==='declined')toast('Descarga cancelada');else fb()})}).catch(fb)}
function expEnc(pw){var salt=rnd(16);return dKey(pw,salt).then(function(k){return enc(k,{app:'mi-rutina',v:2,data:state})}).then(function(box){doExport(JSON.stringify({app:'mi-rutina',v:3,enc:'aes-gcm',kdf:'pbkdf2-sha256',salt:b64(salt),iv:box.iv,ct:box.ct}),'mi-rutina-cifrada-'+stamp()+'.json')})}
var PPC=null;
function passDlg(title,msg,again,cb){PPC=cb;$('dlgB').innerHTML='<header><h2 style="font-size:26px">'+title+'</h2><button class="ib" type="button" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header><form id="ppForm" autocomplete="off" style="display:grid;gap:12px"><p class="mut" style="font-size:14px">'+msg+'</p><input class="ai" id="pp-1" type="password" autocomplete="off" maxlength="128" aria-label="Frase" placeholder="Frase (mínimo 10 caracteres)">'+(again?'<input class="ai" id="pp-2" type="password" autocomplete="off" maxlength="128" aria-label="Repetir frase" placeholder="Repite la frase">':'')+'<p class="er" id="pp-e" role="alert"></p><button class="b w" type="submit">Continuar</button></form>';$('dlg').hidden=false;$('pp-1').focus()}
function ppSubmit(){var a=$('pp-1').value,b=$('pp-2'),er=$('pp-e');if(a.length<10){er.textContent='Mínimo 10 caracteres';return}if(b&&b.value!==a){er.textContent='Las frases no coinciden';return}if(AB||!PPC)return;AB=true;
PPC(a).then(function(){AB=false},function(e){AB=false;er.textContent=e&&e.name==='OperationError'?'Frase incorrecta o archivo alterado':String(e&&e.message||'No se pudo completar')})}
function importData(d){if(!d||typeof d!=='object'||(!d.routine&&!d.days&&!d.history)){toast('No parece una copia de Mi Rutina');return}
var n=Array.isArray(d.history)?d.history.length:0;
ask('<h2>¿Importar copia?</h2><p class="mut">Reemplaza todos los datos de este navegador por los de la copia ('+n+' entrenamientos). Si dudas, exporta primero una copia actual.</p>','Reemplazar datos',function(){var ns;try{ns=norm(d)}catch(e){toast('La copia está dañada');return}state=ns;save();route();paintT();toast('Copia importada')})}
function doImport(txt){var o;try{o=JSON.parse(txt)}catch(e){toast('El archivo no es una copia válida');return}
if(o&&typeof o==='object'&&o.enc==='aes-gcm'&&typeof o.salt==='string'){if(!HOK()){toast('Abre la app desde https para abrir copias cifradas');return}passDlg('Copia cifrada','Escribe la frase con la que cifraste esta copia.',false,function(pw){return Promise.resolve().then(function(){return dKey(pw,unb64(o.salt))}).then(function(k){return dec(k,o)}).then(function(r){closeDlg();importData(r&&r.data?r.data:r)})});return}
importData(o&&o.data?o.data:o)}

document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a,c;
if(a==='tfn'){var f=TF;TF=null;$('ts').classList.remove('on');if(f)f();return}
if(a==='mu-open'){if(!state)return;if(mpOn()&&b.id==='mfab'){mpMode($('mp3').classList.contains('max')?'min':'max');return}paintM();$('msheet').hidden=false;return}if(a==='mu-close'){$('msheet').hidden=true;return}
if(a==='mp3-tog'){mpMode($('mp3').classList.contains('max')?'min':'max');return}if(a==='mp3-x'){mpStop();return}
if(a==='lp-play'){var au=lpAudio();if(!au.getAttribute('src')&&LP.items.length){lpPlay();return}if(au.paused){var pp=au.play();if(pp&&pp.catch)pp.catch(function(){})}else au.pause();return}
if(a==='lp-prev'){lpPrev();return}if(a==='lp-next'){lpNext(false);return}
if(a==='lp-pick'){LP.i=+b.dataset.i;lpPlay();return}
if(a==='lp-shf'){state.mus.shf=!state.mus.shf;LP.h=[];save();lpMode();toast(state.mus.shf?'Aleatorio activado':'Aleatorio desactivado');return}
if(a==='lp-rep'){state.mus.rep=(state.mus.rep+1)%3;save();lpMode();toast(REPL[state.mus.rep]);return}
if(a==='lp-ls'){var w=$('lpW');w.hidden=!w.hidden;if(!w.hidden){lpList();lpMark()}return}
if(a==='mu-app'){var k5=b.dataset.k;if(state.mus.app!==k5){state.mus.app=k5;save()}hap(8);return}
if(a==='rlv'){rlvSet(b.dataset.v);return}
if(a==='mu-here'){muHere();return}
if(a==='mu-scan'){window.showDirectoryPicker({id:'musica',mode:'read'}).then(function(h){libSet(h);return libScan(h)}).catch(function(e){if(e&&e.name!=='AbortError')toast('Esa carpeta no se puede abrir. Prueba con otra o usa «Elegir archivos de audio»')});return}
if(a==='mu-lib'){libGet().then(function(h){if(!h){toast('No hay carpeta guardada');return}return(h.queryPermission?h.queryPermission({mode:'read'}):Promise.resolve('granted')).then(function(p){return p==='granted'?p:h.requestPermission({mode:'read'})}).then(function(p){if(p!=='granted'){toast('Necesito permiso para leer esa carpeta');return}return libScan(h)})}).catch(function(){toast('No se pudo leer la carpeta guardada. Elígela de nuevo')});return}
if(a==='mu-play'){var u3=okMu($('muUrl').value),rn3=$('muNm').value.trim().slice(0,40),n3;if(!u3){toast('Pega un enlace https de tu música');return}state.mus.url=u3;n3=defN(u3,rn3);if(playUrl(u3,n3)){saveL(u3,n3,!!rn3);$('msheet').hidden=true;toast('Reproductor listo · dale play');return}save();toast(''+(/youtu/.test(muHost(u3))?'YouTube / YouTube Music no permite reproducir dentro de otras apps. Usa «Escucha tu música aquí» o ábrelo con su botón':'Ese enlace no se puede reproducir aquí. Abre la app desde su botón')+'');return}
if(a==='mu-load'){var z3=state.mus.list[+b.dataset.i];if(z3){state.mus.url=z3.u;save();if(playUrl(z3.u,z3.n))$('msheet').hidden=true;else toast('Ese enlace solo se puede abrir en su app')}return}
if(a==='mu-del'){state.mus.list.splice(+b.dataset.i,1);save();paintM();return}
if(a==='mu-addapp'){var n5=$('muAn').value.trim().slice(0,24),v5=$('muAl').value.trim(),u5=okMu(v5),p5=!u5&&PKG.test(v5)?v5.slice(0,120):'',ap=state.mus.apps;if(!n5||!(u5||p5)){toast('Escribe el nombre y un enlace https (o el paquete Android)');return}if(ap.length>=6){toast('Máximo 6 apps propias');return}ap.push({n:n5,u:u5,p:p5});state.mus.app='c'+(ap.length-1);save();paintM();toast(n5+' añadida');return}
if(a==='mu-rmapp'){var i6=+b.dataset.i,cu=state.mus.app,j6;state.mus.apps.splice(i6,1);if(/^c\d$/.test(cu)){j6=+cu.slice(1);state.mus.app=j6===i6?'':j6>i6?'c'+(j6-1):cu}save();paintM();return}
if(a==='t-open')return openSheet();if(a==='t-close'){$('sheet').hidden=true;return}
if(a==='t-main'){audio();if(state.timer.run)pauseT();else runT();return}
if(a==='t-reset')return resetT();if(a==='t-adj')return adjT(+b.dataset.d);if(a==='t-pre'){audio();setDur(+b.dataset.s,true);return}
if(a==='flash-x'){$('flash').hidden=true;return}
if(a==='dno')return closeDlg();if(a==='dok'){var fn=DLG;DNO=null;closeDlg();if(fn)fn();return}
if(a==='go')return go(b.dataset.day);
if(a==='cur-go'){var s=state.session,d=s?s.day:state.last?state.last.day:state.history.length?state.history[state.history.length-1].day:'pecho';go(d,curEx(d).id);return}
if(a==='cur'){PF=b.dataset.id;route(true);return}
if(a==='start'){startSess(cur);sessRefresh(cur);toast('Sesión iniciada');return}
if(a==='chip'){var q=state.session;if(q)go(q.day,curEx(q.day).id);return}
if(a==='sync'){if(dirty)push();else pull().then(function(){if(ind.dataset.s==='saved')toast('Sincronizado')});return}
if(a==='fin')return askFinish();
if(a==='exp')return doExport();if(a==='expenc'){if(!HOK()){toast('Abre la app desde https para cifrar');return}passDlg('Copia cifrada','Elige una frase para cifrar la copia. La necesitarás para importarla; si la olvidas, no se puede recuperar.',true,function(pw){return expEnc(pw).then(function(){closeDlg()})});return}
if(a==='syoff'){clearTimeout(cT);cT=null;if(SY)sbTokOK().then(function(t){return sbReq('/auth/v1/logout?scope=local','POST',undefined,t)}).catch(function(){});SY=null;saveSY();setInd('local');route(true);toast('Nube desactivada. Lo que ya estaba en el servidor no se borra.');return}if(a==='exptxt'){var t=$('bk');t.value=JSON.stringify({app:'mi-rutina',v:2,data:state});t.select();return}
if(a==='imptxt'){var v=$('bk').value.trim();if(v.length>8e6){toast('El texto es demasiado grande');return}if(v)doImport(v);else toast('Pega primero el texto de la copia');return}
if(a==='delh'){if(b.dataset.armed){state.history=state.history.filter(function(r){return r.id!==b.dataset.id});save();route(true);toast('Registro eliminado')}else armed(b,'Toca otra vez para eliminar');return}
if(a==='restore'){var dy=cur,added=0;BASE[dy].forEach(function(n,i){if(!state.routine[dy].some(function(x){return x.name.toLowerCase()===n.toLowerCase()})){var ne=mkEx(dy,n,i);ne.id=dy+'-r'+uid()+i;state.routine[dy].push(ne);added++}});
if(added){save();route(true);toast(added+' ejercicio'+(added>1?'s':'')+' restaurado'+(added>1?'s':''))}else toast('Ya tienes todos los ejercicios base');return}
c=exOf(b);if(!c)return;
if(a==='stp'){if(HRX&&Date.now()-HRX<600){HRX=0;return}var rw=b.closest('.sr');if(rw)stepSet(c,+rw.dataset.i,b.dataset.f,+b.dataset.d);return}
if(a==='pvfill'){var r0=lastRec(c.day,c.ex.name),ps,n0=0,u0;if(!r0){toast('Aún no hay un entreno anterior de este ejercicio');return}ps=r0.it.sets;u0=snap();c.ex.sets.forEach(function(x,j){var q=ps[Math.min(j,ps.length-1)];if(!x.d&&q){if(!x.p&&q.p){x.p=q.p;n0++}if(x.w===''&&q.w!==''){x.w=sv(q.w);n0++}if(x.r===''&&q.r!==''){x.r=sv(q.r);n0++}}});if(!n0){toast('Tus series ya tienen datos');return}save();rc(c);hap(12);toast('Pesos del entreno anterior cargados','Deshacer',function(){restore(u0)});return}
if(a==='tog'){var o=!c.art.classList.contains('open');OPEN[c.ex.id]=o;c.art.classList.toggle('open',o);b.setAttribute('aria-expanded',o);return}
if(a==='set'){if(!serieOK(c,b.closest('.sr')))return;return toggleSet(c,+b.closest('.sr').dataset.i)}
if(a==='rest30'){audio();state.timer.lab=c.ex.name;setDur(30,true);toast('Descanso de 30 s iniciado');return}
if(a==='setgo'){if(!serieOK(c,b.closest('.sr')))return;return toggleSet(c,+b.closest('.sr').dataset.i,true)}
if(a==='mvup'||a==='mvdn'){var l2=state.routine[c.day],k2=c.i+(a==='mvup'?-1:1),t2;if(k2<0||k2>=l2.length){toast(a==='mvup'?'Ya es el primer ejercicio':'Ya es el último ejercicio');return}t2=l2[c.i];l2[c.i]=l2[k2];l2[k2]=t2;PF=c.ex.id;save();route(true);toast('Ejercicio movido a la posición '+(k2+1));return}
if(a==='addset'){if(c.ex.sets.length>=15){toast('Máximo 15 series');return}var l=c.ex.sets[c.ex.sets.length-1];c.ex.sets.push({w:l.w,r:l.r,p:l.p||'',d:false});save();rc(c);sessRefresh(c.day);return}
if(a==='delset'){if(c.ex.sets.length<2){toast('Cada ejercicio necesita al menos una serie');return}var u=snap(),i=+b.closest('.sr').dataset.i;c.ex.sets.splice(i,1);save();rc(c);sessRefresh(c.day);toast('Serie '+(i+1)+' eliminada','Deshacer',function(){restore(u)});return}
if(a==='rd'){c.ex.rest=clamp(c.ex.rest+(+b.dataset.d),0,600);save();var qi=c.art.querySelectorAll('.rs input');qi[0].value=Math.floor(c.ex.rest/60);qi[1].value=pad(c.ex.rest%60);return}
if(a==='restgo'){audio();startRest(c.ex);toast('Descanso iniciado');return}
if(a==='del'){if(b.dataset.armed){state.routine[c.day].splice(c.i,1);save();route(true);toast('Ejercicio eliminado')}else armed(b,'Toca otra vez para eliminar')}});
document.addEventListener('input',function(e){var el=e.target,f=el.dataset&&el.dataset.f;if(!f||el.tagName==='SELECT')return;var c=exOf(el);if(!c)return;
if(f==='rm'||f==='rz'){var q=el.closest('.rs').querySelectorAll('input'),v2=el.value.replace(/\D/g,'');if(v2!==el.value)el.value=v2;c.ex.rest=clamp((parseInt(q[0].value,10)||0)*60+(parseInt(q[1].value,10)||0),0,600);save();return}
if(f==='n')c.ex.notes=el.value;else{var v=f==='w'?el.value.replace(/[^0-9.,]/g,''):el.value.replace(/\D/g,'');if(v!==el.value)el.value=v;c.ex.sets[+el.closest('.sr').dataset.i][f]=v;c.art.querySelector('.sm').textContent=sum(c.ex);ghUpd(c)}save()});
document.addEventListener('change',function(e){var el=e.target;
if(el.tagName==='SELECT'&&el.dataset&&el.dataset.f){var cs=exOf(el),f2=el.dataset.f;if(cs){if(f2==='p'){var rw2=el.closest('.sr');cs.ex.sets[+rw2.dataset.i].p=pl(el.value);el.classList.toggle('on',!!el.value);cs.art.querySelector('.sm').textContent=sum(cs.ex)}else if(f2==='wt'){cs.ex.wt=el.value==='m'?'m':'l';rc(cs)}else if(f2==='un'){cs.ex.un=el.value==='u'?'u':'b';rc(cs)}save()}return}
if(el.id==='muUrl'){var u2=okMu(el.value);if(el.value.trim()&&!u2)toast('Ese enlace no es válido (debe empezar con https://)');state.mus.url=u2;el.value=u2;save();return}
if(el.id==='muF'||el.id==='muD'){var fl=Array.prototype.slice.call(el.files||[],0,5000),dir=el.id==='muD';el.value='';lpFromFiles(fl,dir);return}
if(el.dataset&&(el.dataset.f==='rm'||el.dataset.f==='rz')){var cc=exOf(el);if(cc){var qq=el.closest('.rs').querySelectorAll('input');qq[0].value=Math.floor(cc.ex.rest/60);qq[1].value=pad(cc.ex.rest%60)}return}
if(el.id==='pSel')paintP();
if(el.id==='imp'&&el.files&&el.files[0]){if(el.files[0].size>8e6){el.value='';toast('El archivo es demasiado grande');return}var r=new FileReader();r.onload=function(){doImport(String(r.result))};r.onerror=function(){toast('No se pudo leer el archivo')};r.readAsText(el.files[0]);el.value=''}
if(el.dataset&&el.dataset.k){var k=el.dataset.k;state.set[k]=el.checked;
if(k==='ntf'&&el.checked){if(!window.Notification){toast('Este navegador no permite notificaciones');state.set.ntf=el.checked=false}else Notification.requestPermission().then(function(p){if(p!=='granted'){state.set.ntf=el.checked=false;toast('Permiso de notificaciones denegado');save()}}).catch(function(){})}
save()}});
document.addEventListener('submit',function(e){var fid=e.target.id;if(fid==='syForm'){e.preventDefault();doSyOn();return}if(fid==='pwForm'){e.preventDefault();doPw();return}if(fid==='delForm'){e.preventDefault();doDel();return}if(fid==='ppForm'){e.preventDefault();ppSubmit();return}if(fid!=='addForm')return;e.preventDefault();var inp=$('newEx'),n=inp.value.trim();
if(!n){toast('Escribe el nombre del ejercicio');inp.focus();return}
var day=cur,ex=normEx({id:'c-'+uid(),name:n,rest:180,mu:'otro',sets:mkBlank(day==='mine'?mkRec().s:2)});var L=state.routine[day],pv=$('newPos')?$('newPos').value:'end',at=pv==='end'?L.length:clamp(parseInt(pv,10)||0,0,L.length);L.splice(at,0,ex);OPEN[ex.id]=true;PF=ex.id;save();route(true);toast('Ejercicio añadido en la posición '+(at+1))});

/* ---------- música: reproductor MP3 dentro de la app ---------- */
P.mp3='<rect x="6" y="2.5" width="12" height="19" rx="3.5"/><rect x="8.6" y="5" width="6.8" height="4.6" rx="1.2"/><circle cx="12" cy="15.4" r="3.4"/><path d="M12 15.4h.01"/>';P.note='<circle cx="7.5" cy="17.5" r="3"/><circle cx="17.5" cy="15.5" r="3"/><path d="M10.5 17.5V6l10-2v11.5"/>';P.up='<path d="M6 15l6-6 6 6"/>';P.ext='<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>';P.pause='<path d="M8 5v14M16 5v14"/>';P.prev='<path d="M6 5v14M19 5L9 12l10 7z"/>';P.next='<path d="M18 5v14M5 5l10 7-10 7z"/>';P.file='<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/>';
P.shuffle='<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>';P.repeat='<path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>';P.list='<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>';P.folder='<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>';
var MW=null,LP={items:[],i:0,a:null,seek:false,cu:'',tok:0,err:0,h:[]};
/* convierte un enlace en un reproductor incrustado oficial (solo si el servicio lo permite) */
function embOf(u){var x,h,q,m,v,l,t;try{x=new URL(u)}catch(e){return null}h=x.hostname.replace(/^(www|m)\./,'');q=x.pathname;
if(h==='open.spotify.com'){m=q.match(/\/(?:intl-[a-z]+\/)?(playlist|album|track|artist|episode|show)\/([A-Za-z0-9]{10,30})/);if(m)return{s:'Spotify',t:m[1],src:'https://open.spotify.com/embed/'+m[1]+'/'+m[2]+'?theme=0',h:/^(track|episode)$/.test(m[1])?152:352}}
if(false&&(h==='music.youtube.com'||h==='youtube.com'||h==='youtu.be')){v=h==='youtu.be'?q.slice(1):x.searchParams.get('v');l=x.searchParams.get('list');if(v&&!/^[\w-]{11}$/.test(v))v=null;if(l&&!/^[\w-]{10,60}$/.test(l))l=null;
if(v||l)return{s:h==='music.youtube.com'?'YouTube Music':'YouTube',t:l&&!v?'lista':'video',src:'https://www.youtube-nocookie.com/embed/'+(v||'videoseries')+'?playsinline=1&rel=0'+(l?'&list='+l:''),h:220}}
if(h==='soundcloud.com'&&/^\/[^\/]+\/[^\/]+/.test(q))return{s:'SoundCloud',t:/\/sets\//.test(q)?'lista':'tema',src:'https://w.soundcloud.com/player/?url='+encodeURIComponent('https://soundcloud.com'+q)+'&color=%23ff5500&hide_related=true&show_comments=false&visual=false',h:/\/sets\//.test(q)?352:166}
if(h==='deezer.com'){m=q.match(/\/(?:[a-z]{2}\/)?(track|album|playlist)\/(\d{1,15})/);if(m)return{s:'Deezer',t:m[1],src:'https://widget.deezer.com/widget/dark/'+m[1]+'/'+m[2],h:m[1]==='track'?130:352}}
if(h==='music.apple.com'&&/^\/[a-z]{2}\/(album|playlist|song)\/[\w\-%.\/]+$/.test(q)){t=q.split('/')[2];return{s:'Apple Music',t:t,src:'https://embed.music.apple.com'+q+(/^\?i=\d+$/.test(x.search)?x.search:''),h:t==='song'?175:450}}
return null}
function mpOn(){return!$('mp3').hidden}
function mpMode(m){$('mp3').className='mp3 '+m+(LP.items.length?' loc':'')}
function mpA(h){var a=$('mp3A');if(h){a.href=h;a.target=/^intent:/.test(h)?'':'_blank';a.hidden=false}else{a.removeAttribute('href');a.hidden=true}}
function mpLoad(u,name){var e=embOf(u),f,box=$('mp3S');if(!e)return false;lpFree();box.innerHTML='';f=document.createElement('iframe');f.src=e.src;f.height=e.h;f.title='Reproductor de '+e.s;f.setAttribute('allow','autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture');f.referrerPolicy='strict-origin-when-cross-origin';box.appendChild(f);
$('mp3T').textContent=name||(e.s+' · '+e.t);mpA(u);$('mp3').hidden=false;MW={u:u,e:e};mpMode('max');return true}
function mpStop(){$('mp3S').innerHTML='';MW=null;lpFree();$('mp3').hidden=true;$('mp3').className='mp3 max'}
/* ----- reproductor de música del equipo: MP3, FLAC y cualquier formato de audio ----- */
var AMIME={mp3:'audio/mpeg',flac:'audio/flac',m4a:'audio/mp4',m4b:'audio/mp4',aac:'audio/aac',ogg:'audio/ogg',oga:'audio/ogg',opus:'audio/ogg; codecs=opus',wav:'audio/wav',wave:'audio/wav',weba:'audio/webm',aif:'audio/aiff',aiff:'audio/aiff',wma:'audio/x-ms-wma',mka:'audio/x-matroska',amr:'audio/amr','3gp':'audio/3gpp'},REPL=['Sin repetir','Repetir todo','Repetir una canción (sin fin)'];
function xOf(n){var m=/\.([a-z0-9]+)$/i.exec(n);return m?m[1].toLowerCase():''}
function xOK(x,ty){var t=AMIME[x]||(/^audio\//.test(ty)?ty:'');return!!t&&!!lpAudio().canPlayType(t)}
function isAud(f){return own(AMIME,xOf(f.name))||/^audio\//.test(f.type)}
function cmpT(a,b){return a.n.localeCompare(b.n,'es',{numeric:true,sensitivity:'base'})}
function lpHTML(){return'<div class="lp"><div class="lp-tt"><b id="lpT"></b><small id="lpS"></small></div><input type="range" id="lpR" min="0" max="1000" value="0" aria-label="Posición de la canción"><div class="lp-tm"><span id="lpC">00:00</span><span id="lpD">00:00</span></div><div class="lp-ct"><button type="button" class="lp-b" data-a="lp-prev" aria-label="Canción anterior">'+ic('prev')+'</button><button type="button" class="lp-b lp-p" data-a="lp-play" aria-label="Reproducir">'+ic('play')+'</button><button type="button" class="lp-b" data-a="lp-next" aria-label="Canción siguiente">'+ic('next')+'</button></div>'
+'<div class="lp-ex"><button type="button" class="lp-m" id="lpSh" data-a="lp-shf">'+ic('shuffle')+'<span>Aleatorio</span></button><button type="button" class="lp-m" id="lpRp" data-a="lp-rep">'+ic('repeat')+'<span></span></button><button type="button" class="lp-m" data-a="lp-ls">'+ic('list')+'<span>Lista</span></button></div>'
+'<div class="lp-lw" id="lpW" hidden><input class="xi" id="lpQ" type="search" placeholder="Buscar canción" aria-label="Buscar canción"><div class="lp-l" id="lpL"></div></div></div>'}
function lpMode(){var m=state.mus,s=$('lpSh'),r=$('lpRp');if(!s||!r)return;s.classList.toggle('on',!!m.shf);s.setAttribute('aria-pressed',!!m.shf);r.classList.toggle('on',m.rep>0);r.dataset.m=m.rep;r.lastChild.textContent=['Repetir: no','Repetir todo','Repetir una'][m.rep];r.setAttribute('aria-label',REPL[m.rep]);if(LP.a)LP.a.loop=m.rep===2}
function lpList(){var q=$('lpQ')?mkN($('lpQ').value.trim()):'',L=$('lpL'),h='',c=0,n=LP.items.length,i;if(!L)return;for(i=0;i<n&&c<300;i++){if(!q||mkN(LP.items[i].n).indexOf(q)>=0){c++;h+='<button type="button" class="lp-i'+(i===LP.i&&LP.a&&LP.a.getAttribute('src')?' on':'')+'" data-a="lp-pick" data-i="'+i+'"><em>'+(i+1)+'</em><b>'+esc(LP.items[i].n)+'</b></button>'}}
L.innerHTML=h||'<p class="mut" style="padding:10px">Sin resultados</p>';if(n>c&&!q)L.insertAdjacentHTML('beforeend','<p class="mut" style="padding:8px 10px;font-size:13px">Mostrando 300 de '+n+' · usa el buscador</p>')}
function lpMark(){var o=document.querySelector('.lp-i.on'),n;if(o)o.classList.remove('on');n=document.querySelector('.lp-i[data-i="'+LP.i+'"]');if(n){n.classList.add('on');n.scrollIntoView({block:'nearest'})}}
function lpAudio(){if(LP.a)return LP.a;var a=LP.a=new Audio(),ms=navigator.mediaSession;a.preload='metadata';
a.addEventListener('timeupdate',lpTick);a.addEventListener('loadedmetadata',lpTick);a.addEventListener('play',lpIcon);a.addEventListener('pause',lpIcon);a.addEventListener('playing',function(){LP.err=0});
a.addEventListener('ended',function(){lpNext(true)});
a.addEventListener('error',function(){if(!LP.items.length||!a.getAttribute('src'))return;toast('No se pudo reproducir «'+LP.items[LP.i].n+'»');if(++LP.err<LP.items.length&&LP.items.length>1)lpNext(true)});
if(ms)[['play',function(){a.play()}],['pause',function(){a.pause()}],['previoustrack',function(){lpPrev()}],['nexttrack',function(){lpNext(false)}],['seekto',function(e){if(e.seekTime!=null)a.currentTime=e.seekTime}]].forEach(function(h){try{ms.setActionHandler(h[0],h[1])}catch(e){}});
return a}
function lpFree(){LP.tok++;if(LP.cu){try{URL.revokeObjectURL(LP.cu)}catch(e){}LP.cu=''}LP.items=[];LP.i=0;LP.h=[];LP.err=0;if(LP.a){LP.a.pause();LP.a.removeAttribute('src');try{LP.a.load()}catch(e){}}}
function lpIcon(){var on=!!LP.a&&!LP.a.paused;document.querySelectorAll('[data-a="lp-play"]').forEach(function(b){b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',on?'Pausar':'Reproducir')})}
function lpTick(){var a=LP.a,r=$('lpR'),d;if(!a||!r||LP.seek)return;d=a.duration;r.value=d&&isFinite(d)?Math.round(a.currentTime/d*1000):0;$('lpC').textContent=mmss(a.currentTime);$('lpD').textContent=d&&isFinite(d)?mmss(d):'00:00'}
function lpPlay(){var a=lpAudio(),t=LP.items[LP.i],tk=++LP.tok,go;if(!t)return;a.loop=state.mus.rep===2;
if($('lpT')){$('lpT').textContent=t.n;$('lpS').textContent=(LP.i+1)+' / '+LP.items.length}$('mp3T').textContent=t.n;
go=function(u){if(tk!==LP.tok)return;a.src=u;var p=a.play();if(p&&p.catch)p.catch(function(){lpIcon()});lpIcon();lpTick();lpMark()};
if(LP.cu){try{URL.revokeObjectURL(LP.cu)}catch(e){}LP.cu=''}
if(t.u)go(t.u);else(t.f?Promise.resolve(t.f):t.h.getFile()).then(function(f){if(tk!==LP.tok)return;LP.cu=URL.createObjectURL(f);go(LP.cu)}).catch(function(){toast('No se pudo abrir «'+t.n+'»')});
try{if(navigator.mediaSession&&window.MediaMetadata)navigator.mediaSession.metadata=new MediaMetadata({title:t.n,artist:'Mi Rutina',album:'Mi música'})}catch(e){}}
/* siguiente: aleatorio o en orden; al terminar la lista respeta «repetir» */
function lpNext(auto){var n=LP.items.length,m=state.mus,i;if(!n)return;
if(m.shf&&n>1){do{i=Math.floor(Math.random()*n)}while(i===LP.i);LP.h.push(LP.i);if(LP.h.length>50)LP.h.shift()}
else{i=LP.i+1;if(i>=n){if(auto&&m.rep===0){lpIcon();return}i=0}}
LP.i=i;lpPlay()}
function lpPrev(){var n=LP.items.length;if(!n)return;if(LP.a&&LP.a.currentTime>3){LP.a.currentTime=0;return}LP.i=state.mus.shf&&LP.h.length?LP.h.pop():(LP.i-1+n)%n;lpPlay()}
function lpStart(list,idle){var t=muTarget();lpFree();MW=null;LP.items=list;$('mp3S').innerHTML=lpHTML();lpMode();mpA(t.u);$('mp3').hidden=false;mpMode('max');
if(idle){$('mp3T').textContent='Mi música';$('lpT').textContent='Elige una canción';$('lpS').textContent=list.length+' canciones';$('lpW').hidden=false;lpList();lpIcon()}else lpPlay()}
function playUrl(u,n){if(embOf(u))return mpLoad(u,n);if(AUD.test(u)){lpStart([{n:n||muHost(u),u:u}]);return true}return false}
function defN(u,n){var e=embOf(u);return n||(e?e.s+' · '+e.t:muHost(u))}
function saveL(u,n,rn){var ls=state.mus.list,z=ls.find(function(z){return z.u===u});if(z){if(rn)z.n=n}else{ls.unshift({u:u,n:n});if(ls.length>8)ls.length=8}save()}
/* archivos sueltos o carpeta elegida con el selector del navegador */
function lpFromFiles(fl,idle){var out=[],bad=0;fl.forEach(function(f){if(!isAud(f))return;if(xOK(xOf(f.name),f.type))out.push({n:f.name.replace(/\.[^.]+$/,'').slice(0,80),f:f});else bad++});
if(!out.length){toast(bad?'Este navegador no reproduce esos formatos':'No encontré archivos de audio');return false}
out.sort(cmpT);$('msheet').hidden=true;lpStart(out,idle&&out.length>1);toast(out.length+(out.length>1?' canciones':' canción')+(bad?' · '+bad+' no compatibles':''));return true}
/* carpeta con permiso (Chrome / Edge): recorre las subcarpetas y se recuerda para la próxima vez */
async function scanDir(h,o,d){for await(const e of h.values()){if(o.items.length>=5000)return;if(e.kind==='file'){const x=xOf(e.name);if(own(AMIME,x)){if(xOK(x,''))o.items.push({n:e.name.replace(/\.[^.]+$/,'').slice(0,80),h:e});else o.bad++;if(o.items.length%15===0){var pg=$('muPg');if(pg)pg.textContent='Analizando… '+o.items.length+' canciones'}}}else if(d<10&&e.name.charAt(0)!=='.')await scanDir(e,o,d+1)}}
function muBusy(on,t){var h=$('muHr'),g=$('muGo'),p=$('muPg');if(h)h.classList.toggle('busy',on);if(g)g.classList.toggle('off',on);if(p&&t)p.textContent=t}
function muHere(){libGet().then(function(h){if(!h)return window.showDirectoryPicker({id:'musica',mode:'read'}).then(function(d){libSet(d);return d});
return(h.queryPermission?h.queryPermission({mode:'read'}):Promise.resolve('granted')).then(function(p){return p==='granted'?p:h.requestPermission({mode:'read'})}).then(function(p){if(p!=='granted'){toast('Necesito tu permiso para leer la carpeta de música');return null}return h})}).then(function(h){if(h)return libScan(h)}).catch(function(e){muBusy(false,'🔒 Solo lectura · tus archivos nunca salen de tu dispositivo');if(e&&e.name!=='AbortError')toast('No se pudo abrir esa carpeta. Prueba «Elegir archivos de audio»')})}
function libScan(h){var o={items:[],bad:0};muBusy(true,'Analizando tu música…');return scanDir(h,o,0).then(function(){muBusy(false,'🔒 Solo lectura · tus archivos nunca salen de tu dispositivo');if(!o.items.length){toast('No encontré audio en «'+h.name+'». Prueba con otra carpeta o usa «Elegir archivos de audio»');return}o.items.sort(cmpT);$('msheet').hidden=true;lpStart(o.items,true);toast(o.items.length+' canciones en «'+h.name+'»'+(o.bad?' · '+o.bad+' no compatibles':''))})}
function libDB(){return new Promise(function(res,rej){try{var r=indexedDB.open('mr-lib',1);r.onupgradeneeded=function(){r.result.createObjectStore('h')};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}}catch(e){rej(e)}})}
function libSet(h){return libDB().then(function(d){return new Promise(function(res){var t=d.transaction('h','readwrite');t.objectStore('h').put(h,'dir');t.oncomplete=function(){res()};t.onerror=function(){res()}})}).catch(function(){})}
function libGet(){return libDB().then(function(d){return new Promise(function(res){var r=d.transaction('h').objectStore('h').get('dir');r.onsuccess=function(){res(r.result||null)};r.onerror=function(){res(null)}})}).catch(function(){return null})}
document.addEventListener('input',function(e){var el=e.target;if(el.id==='lpQ'){lpList();return}if(el.id==='lpR'&&LP.a){var d=LP.a.duration;if(d&&isFinite(d)){LP.a.currentTime=el.value/1000*d;$('lpC').textContent=mmss(LP.a.currentTime)}}});
document.addEventListener('pointerdown',function(e){if(e.target.id==='lpR')LP.seek=true});
['pointerup','pointercancel','change'].forEach(function(ev){document.addEventListener(ev,function(e){if(e.target.id==='lpR'||ev!=='change')LP.seek=false},true)});
function muHost(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return''}}
/* a dónde apunta «Abrir app» del reproductor: la última app que abriste */
function muTarget(){var m=state.mus,A=appOf(m.app),h=muHost(m.url);if(m.url&&(!A||(A[2]&&muHost(A[2])===h)))return{u:m.url,t:'Abrir '+(A?A[0]:h),k:A?A[1]:'#e5e7eb'};if(A)return{u:appUrl(A),t:'Abrir '+A[0],k:A[1]};return{u:'',t:'',k:'#e5e7eb'}}
/* cada app es un enlace: un toque y se abre directamente */
function muTile(k,X,a,ci){var A=appOf(k),u=A?appUrl(A):'';return'<div class="mu-w"><a class="mu-t'+(a===k?' on':'')+'" href="'+esc(u)+'"'+(/^intent:/.test(u)?'':' target="_blank"')+' rel="noopener noreferrer" data-a="mu-app" data-k="'+k+'" style="--k:'+X[1]+'"><span class="mu-i">'+ic('note')+'</span><b>'+esc(X[0])+'</b>'+ic('ext')+'</a>'+(ci>=0?'<button type="button" class="mu-x2" data-a="mu-rmapp" data-i="'+ci+'" aria-label="Quitar '+esc(X[0])+'">'+ic('x')+'</button>':'')+'</div>'}
function paintM(){var m=state.mus=state.mus||{app:'',url:'',list:[],apps:[],rep:0,shf:false},a=m.app,n0=$('muNm')?$('muNm').value:'',lo=!!($('muLk')&&$('muLk').open),API=!!window.showDirectoryPicker;m.list=m.list||[];m.apps=m.apps||[];
$('msB').innerHTML='<header><h2>Música</h2><button class="ib" type="button" data-a="mu-close" aria-label="Cerrar">'+ic('x')+'</button></header><div class="mu-here" id="muHr"><div class="mu-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><h3>Escucha tu música aquí</h3><p id="muTx">Toca el botón y te llevo directo a tus canciones descargadas.</p>'+(API?'<button class="mu-go" type="button" id="muGo" data-a="mu-here">'+ic('play')+'<span>Permitir y analizar</span></button><div class="mu-lks"><label class="mu-lk" for="muF">Elegir archivos sueltos</label><button type="button" class="mu-lk" id="muCh" data-a="mu-scan" hidden>Cambiar carpeta</button></div>':'<label class="mu-go" id="muGo" for="muF">'+ic('play')+'<span>Permitir y analizar</span></label>')+'<small id="muPg">🔒 Solo lectura · tus archivos nunca salen de tu dispositivo</small><input type="file" id="muF" class="mu-fi" accept="audio/*,.mp3,.flac,.m4a,.aac,.ogg,.oga,.opus,.wav,.weba,.aif,.aiff,.wma,.mka" multiple></div>'
+'<h3 class="mu-h">O abre tu app favorita</h3><div class="mu-chips">'+Object.keys(MUA).map(function(k){return muTile(k,MUA[k],a,-1)}).join('')+m.apps.map(function(z,i){return muTile('c'+i,[z.n,'#c9ced6'],a,i)}).join('')+'</div>'
+'<details class="mu-add"><summary>'+ic('plus')+'Añadir app</summary><label class="fld"><input class="xi" id="muAn" type="text" maxlength="24" placeholder="Nombre de la app" aria-label="Nombre de la app"></label><label class="fld"><input class="xi" id="muAl" type="text" maxlength="200" autocapitalize="off" autocorrect="off" placeholder="Enlace https o paquete Android (com.app.nombre)" aria-label="Enlace o paquete Android"></label><button class="b g w" type="button" data-a="mu-addapp">'+ic('plus')+'Guardar app</button></details>'
+'<details class="mu-add" id="muLk"'+(lo?' open':'')+'><summary>'+ic('note')+'Pegar enlace de playlist</summary><label class="fld"><input class="xi" id="muUrl" type="url" inputmode="url" maxlength="400" placeholder="Pega aquí el enlace de tu playlist o canción" value="'+esc(m.url)+'" aria-label="Enlace de música"></label><label class="fld"><input class="xi" id="muNm" type="text" maxlength="40" placeholder="Nombre (opcional)" value="'+esc(n0)+'" aria-label="Nombre de la lista"></label><button class="b" type="button" data-a="mu-play">'+ic('play')+'Reproducir aquí</button>'
+'<p class="mut mu-n">Funciona con Spotify, SoundCloud, Deezer, Apple Music o un enlace directo a un audio.</p>'
+(m.list.length?'<div class="mu-ls">'+m.list.map(function(z,i){return'<span class="mu-c"><button type="button" data-a="mu-load" data-i="'+i+'">'+ic('note')+'<b>'+esc(z.n||muHost(z.u))+'</b></button><button type="button" class="mu-x" data-a="mu-del" data-i="'+i+'" aria-label="Quitar '+esc(z.n||muHost(z.u))+'">'+ic('x')+'</button></span>'}).join('')+'</div>':'')+'</details>';
if(API)libGet().then(function(h){var c=$('muCh'),g=$('muGo'),t=$('muTx');if(h&&g){g.lastChild.textContent='Escuchar mi música';if(t)t.textContent='Carpeta lista: «'+h.name+'». Un toque y suena.'}if(h&&c)c.hidden=false})}
document.addEventListener('click',function(e){if(e.target.id==='msheet')$('msheet').hidden=true});
var TY={pecho:['Pecho','#ff3d1f','#a31600','💪'],pierna:['Pierna','#b6ff1a','#5f8f00','🦵'],espalda:['Espalda','#00c2ff','#005f9e','🏋️'],mine:['Mi rutina','#c77dff','#6b21a8','⭐'],cardio:['Cardio','#ff3df2','#8f1387','🏃'],descanso:['Descanso','#98a0b4','#3d4150','😴'],falte:['Falté','#ff3b5c','#7a1226','✕']},
TRAIN=['pecho','pierna','espalda','mine','cardio'],MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],DL=['L','M','X','J','V','S','D'],CM=null,
XV={perfil:perfV,calendario:calV,logros:logV,cuerpo:cueV,calc:calcV,crear:crearV};
P.cal='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>';P.trophy='<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v2a3 3 0 0 0 4 2.8M16 6h4v2a3 3 0 0 1-4 2.8M12 13v4M8 20h8M10 17h4"/>';P.scale='<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 9.5a5 5 0 0 1 7 0M12 13l2-2.5"/>';P.calc='<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>';
function dk(t){var d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function pd(k){return new Date(k+'T00:00:00')}
function addD(d,n){d=new Date(d);d.setDate(d.getDate()+n);return d}
function mon(d){d=new Date(d);d.setHours(0,0,0,0);return addD(d,-((d.getDay()+6)%7))}
function normX(x){x=x&&typeof x==='object'?x:{};var c={},k,m,cn=0;if(x.cal&&typeof x.cal==='object')for(k in x.cal){if(!own(x.cal,k))continue;m=x.cal[k];if(cn<4000&&/^\d{4}-\d{2}-\d{2}$/.test(k)&&m&&typeof m==='object'&&own(TY,m.t)){cn++;c[k]={t:m.t,n:String(m.n||'').slice(0,80)}}}
return{rl:x.rl==='p'||x.rl==='a'?x.rl:'',rup:(Array.isArray(x.rup)?x.rup:[]).slice(0,80).map(function(i){return String(i).slice(0,40)}),cal:c,goal:clamp(parseInt(x.goal,10)||4,1,7),body:(Array.isArray(x.body)?x.body:[]).slice(-3000).map(function(e){e=e&&typeof e==='object'?e:{};return{t:+e.t||0,w:+e.w||0}}).filter(function(e){return e.t&&e.w>0}).sort(function(a,b){return a.t-b.t}),prof:normP(x.prof),mine:{n:mkClean(x.mine&&x.mine.n)||'Mi rutina',l:x.mine&&x.mine.l==='a'?'a':'p'}}}
function normP(p){p=p&&typeof p==='object'?p:{};return{h:clamp(+p.h||0,0,250),a:clamp(Math.round(+p.a||0),0,120),s:p.s==='f'?'f':'m',act:[1.2,1.375,1.55,1.725].indexOf(+p.act)>-1?+p.act:0,g:p.g==='b'||p.g==='s'?p.g:'m',n:String(p.n||'').slice(0,30),av:String(p.av||'💪').slice(0,4)}}
function AM(){var a={};state.history.forEach(function(h){var k=dk(h.start);(a[k]=a[k]||[]).push(h)});return a}
function days(){var a=AM(),o={},k,m,h,t;for(k in a)o[k]=0;for(k in state.x.cal)o[k]=0;for(k in o){m=state.x.cal[k];h=a[k];t=m?m.t:h[0].day;o[k]={t:t,a:!!h,n:m?m.n:'',ok:TRAIN.indexOf(t)>-1}}return o}
function wk(o,d){var s=mon(d),n=0,i,v;for(i=0;i<7;i++){v=o[dk(addD(s,i))];if(v&&v.ok)n++}return n}
function streak(o){var g=state.x.goal,first=null,k,t;for(k in o)if(o[k].ok){t=pd(k);if(!first||t<first)first=t}if(!first)return{cur:0,best:0};
var w=mon(first),cnt=Math.min(520,Math.round((mon(new Date())-w)/6048e5)),a=[],i,cur=0,best=0,run=0;for(i=0;i<=cnt;i++)a.push(wk(o,addD(w,i*7))>=g);
i=a.length-1;if(!a[i])i--;for(;i>=0&&a[i];i--)cur++;a.forEach(function(v){run=v?run+1:0;if(run>best)best=run});return{cur:cur,best:best}}
function tb(k,act){var c=state.x.cal[k];return'<div class="xg">'+Object.keys(TY).map(function(t){var T=TY[t];return'<button class="xb'+(c&&c.t===t?' on':'')+'" style="--k:'+T[1]+';--k2:'+T[2]+'" data-a="'+act+'" data-k="'+k+'" data-t="'+t+'"><span>'+T[3]+'</span>'+T[0]+'</button>'}).join('')+'</div>'}

var RT={pecho:['Pecho','#ff3d1f','#a31600','💪'],pierna:['Pierna','#b6ff1a','#5f8f00','🦵'],espalda:['Espalda','#00c2ff','#005f9e','🏋️'],pe:['Pecho + Espalda','#ff9a3d','#a14d0c','🔥'],full:['Full body','#ffd21f','#8a6a10','⚡'],descanso:['Descanso','#98a0b4','#3d4150','😴']};
function rWeek(t,w){var d=['L','M','X','J','V','S','D'];return'<div class="rwk">'+(t?'<p class="rwt">'+t+'</p>':'')+'<div class="rg7">'+d.map(function(l){return'<span class="rh">'+l+'</span>'}).join('')+w.map(function(k){var X=RT[k];return'<div class="rc'+(k==='descanso'?' z':'')+'" style="--k:'+X[1]+';--k2:'+X[2]+'"><i>'+X[3]+'</i><b>'+X[0]+'</b></div>'}).join('')+'</div></div>'}
function rPlan(t,sub,weeks,open,note){return'<details class="hs c rpl"'+(open?' open':'')+'><summary><b>'+t+'</b><span class="mut" style="font-size:13px">'+sub+'</span></summary><div class="rbd">'+weeks.join('')+(note?'<p class="mut" style="font-size:13px">'+note+'</p>':'')+'</div></details>'}
function recV(){var D='descanso';return'<div class="c pn2"><div><b>Calendario recomendado</b><p class="mut" style="font-size:14px">Elige según los días que puedas entrenar.</p></div>'+
rPlan('5 días','2 semanas que se intercalan',[rWeek('Semana A',['espalda','pierna','pecho',D,'pierna','espalda',D]),rWeek('Semana B',['pecho','pierna','espalda',D,'pierna','pecho',D])],true,'La semana A empieza con espalda y la B empieza y termina con pecho. Jueves y domingo descansas.')+
rPlan('4 días','Semana tipo',[rWeek('',['pecho','pierna',D,'espalda','pierna',D,D])],false,'')+
rPlan('3 días','Lun · Mié · Vie',[rWeek('',['pe',D,'pierna',D,'full',D,D])],false,'')+
'<p class="mut" style="font-size:14px">🎯 No necesitas tanto tiempo para un buen entrenamiento: lo que más importa es la <b>constancia</b> y los <b>hábitos</b> que tengas fuera del gimnasio. Cumple tus <b>10.000 pasos diarios</b> 🚶</p></div>'}
function calV(){var o=days(),t=new Date(),y=CM?CM.y:t.getFullYear(),m=CM?CM.m:t.getMonth(),tk=dk(t),dim=new Date(y,m+1,0).getDate(),off=(new Date(y,m,1).getDay()+6)%7,g=state.x.goal,st=streak(o),n=0,cnt={},c='',i,k,v,X,cl,sy,hm='',hn=0,s0=mon(addD(t,-105)),w,d,dt,vv;CM={y:y,m:m};
for(i=0;i<off;i++)c+='<i></i>';
for(i=1;i<=dim;i++){k=y+'-'+pad(m+1)+'-'+pad(i);v=o[k];cl='cd';sy='';if(v){X=TY[v.t];cl+=' m'+(v.t==='descanso'?' d0':v.t==='falte'?' fa':'');sy=' style="--k:'+X[1]+';--k2:'+X[2]+'"';if(v.ok){n++;cnt[v.t]=(cnt[v.t]||0)+1}}if(k===tk)cl+=' hoy';c+='<button class="'+cl+'"'+sy+' data-a="xday" data-k="'+k+'" aria-label="'+i+' de '+MES[m]+'">'+i+(v&&v.a?'<u>✓</u>':'')+'</button>'}
var el=y===t.getFullYear()&&m===t.getMonth()?t.getDate():new Date(y,m,1)>t?0:dim,pc=el?Math.round(n/el*100):0;
for(w=0;w<16;w++)for(d=0;d<7;d++){dt=addD(s0,w*7+d);vv=o[dk(dt)];if(vv&&vv.ok){hn++;hm+='<i class="on" style="--k:'+TY[vv.t][1]+'"></i>'}else hm+='<i'+(dt>t?' class="fu"':'')+'></i>'}
return'<section class="v">'+sub('Calendario')+dias35()+'<div class="c xs"><div class="row" style="align-items:center"><div><p class="mut">'+MES[m]+' '+y+'</p><div class="big tn">'+n+'<small>días entrenados</small></div></div>'+ring(pc,88)+'</div><div class="bar live"><i style="width:'+pc+'%"></i></div><div class="lg">'+TRAIN.map(function(q){return'<span><i style="--k:'+TY[q][1]+'"></i>'+TY[q][0]+' '+(cnt[q]||0)+'</span>'}).join('')+'</div></div>'+
'<div class="stats" style="margin-bottom:12px"><div><b class="tn">'+wk(o,t)+'/'+g+'</b><span>Esta semana</span></div><div><b class="tn">'+st.cur+'</b><span>Racha (sem.)</span></div><div><b class="tn">'+st.best+'</b><span>Mejor racha</span></div></div>'+
'<div class="c pn2"><div class="xm"><button class="ib" data-a="xmo" data-d="-1" aria-label="Mes anterior">'+ic('left')+'</button><h2>'+MES[m]+' '+y+'</h2><button class="ib" data-a="xmo" data-d="1" aria-label="Mes siguiente">'+ic('arrow')+'</button></div><div class="wd">'+DL.map(function(l){return'<span>'+l+'</span>'}).join('')+'</div><div class="cg">'+c+'</div><p class="mut" style="font-size:13px;text-align:center">Toca un día para marcarlo · ✓ = sesión registrada</p></div>'+
recV()+'<div class="c pn2"><b>Marcar hoy</b>'+tb(tk,'xq')+'</div>'+
'<div class="c pn2"><div class="row" style="align-items:center"><div><b>Meta semanal</b><p class="mut" style="font-size:14px">Días por semana</p></div><div class="rs" style="gap:4px"><button data-a="xgoal" data-d="-1" aria-label="Menos">'+ic('minus')+'</button><b class="tn">'+g+'</b><button data-a="xgoal" data-d="1" aria-label="Más">'+ic('plus')+'</button></div></div></div>'+
'<div class="c pn2"><div class="row" style="align-items:center"><b>Últimas 16 semanas</b><span class="mut tn">'+hn+' días</span></div><div class="hm">'+hm+'</div></div></section>'}
function dayDlg(k){var o=state.x.cal[k],a=AM()[k];$('dlgB').innerHTML='<header><h2 style="font-size:26px">'+esc(pd(k).toLocaleDateString('es-CO',{weekday:'long',day:'numeric',month:'long'}))+'</h2><button class="ib" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header>'+
(a?'<p class="mut" style="font-size:14px">✓ Sesión registrada: '+a.map(function(r){var s=0;r.items.forEach(function(i){s+=i.sets.length});return DAYS[r.day]+' · '+s+' series'+(r.end>r.start?' · '+hms(r.end-r.start):'')}).join(' / ')+'</p>':'')+tb(k,'xset')+'<textarea class="ta" id="xn" data-k="'+k+'" maxlength="80" placeholder="Nota del día (opcional)">'+esc(o?o.n:'')+'</textarea>'+(o?'<button class="b g w" data-a="xclr" data-k="'+k+'">'+ic('trash')+'Quitar marca</button>':'');$('dlg').hidden=false}
function best(o){var w={},m={},k,a,b,bw=0,bm=0;for(k in o)if(o[k].ok){a=dk(mon(pd(k)));b=k.slice(0,7);w[a]=(w[a]||0)+1;m[b]=(m[b]||0)+1;if(w[a]>bw)bw=w[a];if(m[b]>bm)bm=m[b]}return{w:bw,m:bm}}
function cons(o){var ks=[],k,b=0,r=0,pv=null,t,g=state.x.goal,f=null,w=0,i,n,s0;for(k in o)if(o[k].ok)ks.push(k);ks.sort();ks.forEach(function(k){var d=pd(k);t=d.getTime();r=pv!==null&&Math.round((t-pv)/864e5)===1?r+1:1;if(r>b)b=r;pv=t;if(!f||d<f)f=d});
if(f){s0=mon(f);n=Math.min(520,Math.round((mon(new Date())-s0)/6048e5));for(i=0;i<=n;i++)if(wk(o,addD(s0,i*7))>=g)w++}return{d:b,w:w}}
function BD(){var o=days(),sets=0,vol=0,prs={},k,ok=0,st=streak(o),bs=best(o),cs=cons(o);for(k in o)if(o[k].ok)ok++;
state.history.forEach(function(r){r.items.forEach(function(i){sets+=i.sets.length;i.sets.forEach(function(s){var w=num(s.w),re=num(s.r)||0;if(w){vol+=w*re;var p=prs[i.name];if(!p||w>p.w||(w===p.w&&re>p.r))prs[i.name]={n:i.name,w:w,r:re,t:r.start}}})})});
var B=[['🔥','Primer paso',ok>=1,'1 día',ok,1],['💪','Constante',ok>=10,'10 días',ok,10],['⚡','Imparable',ok>=25,'25 días',ok,25],['🏆','Medio cien',ok>=50,'50 días',ok,50],['👑','Centenario',ok>=100,'100 días',ok,100],['🗓️','Semana de 3',bs.w>=3,'3 días / semana',bs.w,3],['✅','Semana de 4',bs.w>=4,'4 días / semana',bs.w,4],['⭐','Semana de 5',bs.w>=5,'5 días / semana',bs.w,5],['🌟','Semana de 6',bs.w>=6,'6 días / semana',bs.w,6],['💯','Semana perfecta',bs.w>=7,'7 días / semana',bs.w,7],['🏅','Mes sólido',bs.m>=12,'12 días / mes',bs.m,12],['🎯','Racha 2',st.best>=2,'2 semanas',st.best,2],['🚀','Racha 4',st.best>=4,'4 semanas',st.best,4],['💎','Racha 12',st.best>=12,'12 semanas',st.best,12],['🧱','100 series',sets>=100,'100 series',sets,100],['🦾','500 series',sets>=500,'500 series',sets,500],['🌋','1 tonelada',vol>=1000,'1.000 kg',vol,1000],['🛸','10 toneladas',vol>=10000,'10.000 kg',vol,10000],['🔗','Tres seguidos',cs.d>=3,'3 días seguidos',cs.d,3],['📆','Semana seguida',cs.d>=7,'7 días seguidos',cs.d,7],['🧲','Quincena',cs.d>=14,'14 días seguidos',cs.d,14],['⛓️','Mes de hierro',cs.d>=30,'30 días seguidos',cs.d,30],['🌱','Cumplidor',cs.w>=4,'4 semanas cumplidas',cs.w,4],['🌳','Cumplidor pro',cs.w>=12,'12 semanas cumplidas',cs.w,12],['🏔️','Cumplidor élite',cs.w>=26,'26 semanas cumplidas',cs.w,26],['🔱','Racha 8',st.best>=8,'8 semanas',st.best,8],['🐉','Racha 26',st.best>=26,'26 semanas',st.best,26],['☄️','Racha 52',st.best>=52,'52 semanas',st.best,52],['🗻','Mes de 16',bs.m>=16,'16 días / mes',bs.m,16],['🛡️','Mes de 20',bs.m>=20,'20 días / mes',bs.m,20]];return{o:o,ok:ok,sets:sets,vol:vol,prs:prs,B:B}}
function unl(){return BD().B.filter(function(x){return x[2]}).map(function(x){return x[1]})}
function nb(pre){var n=unl().filter(function(x){return pre.indexOf(x)<0});return n.length?' · 🏅 '+n.join(', '):''}
function logV(){var d=BD(),o=d.o,ok=d.ok,sets=d.sets,vol=d.vol,prs=d.prs,B=d.B,
u=B.filter(function(x){return x[2]}).length,pc=Math.round(u/B.length*100),pl=Object.keys(prs).map(function(n){return prs[n]}).sort(function(a,b){return b.w-a.w}).slice(0,8);
return'<section class="v">'+sub('Logros')+'<div class="c xs gold"><div class="row" style="align-items:center"><div><p class="mut">Medallas</p><div class="big tn">'+u+'<small>/'+B.length+'</small></div></div>'+ring(pc,88)+'</div><div class="bar"><i style="width:'+pc+'%"></i></div></div>'+
'<div class="stats" style="margin-bottom:12px"><div><b class="tn">'+ok+'</b><span>Días</span></div><div><b class="tn">'+sets+'</b><span>Series</span></div><div><b class="tn">'+Math.round(vol).toLocaleString('es-CO')+'</b><span>Kg movidos</span></div></div><div class="q3" style="margin-bottom:12px">'+sbt('bf',BF,[['all','Todos'],['on','Logrados'],['off','Por lograr']])+'</div><div class="bdg pr">'+bdgH(B,BF)+'</div>'+
(pl.length?'<div class="c pn2"><b>Récords personales</b>'+pl.map(function(p){return'<div class="ln"><span>'+esc(p.n)+'<br><small>'+fd(p.t)+'</small></span><span class="tn"><b style="color:var(--cg)">'+p.w+' kg</b> × '+p.r+'</span></div>'}).join('')+'</div>':'')+'</section>'}
function cueV(){var b=state.x.body,l=b[b.length-1],f=b[0],v=b.slice(-12),svg='';
if(v.length>1){var ws=v.map(function(e){return e.w}),mn=Math.min.apply(null,ws)-1,mx=Math.max.apply(null,ws)+1,X=function(j){return 10+j*300/(v.length-1)},Y=function(w){return 10+(1-(w-mn)/(mx-mn))*100},pt=v.map(function(e,j){return X(j).toFixed(1)+','+Y(e.w).toFixed(1)}).join(' ');
svg='<svg class="wc" viewBox="0 0 320 120" role="img" aria-label="Evolución del peso"><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00c2ff" stop-opacity=".45"/><stop offset="1" stop-color="#00c2ff" stop-opacity="0"/></linearGradient></defs><polygon points="10,110 '+pt+' 310,110" fill="url(#wg)"/><polyline points="'+pt+'" fill="none" stroke="#00c2ff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+v.map(function(e,j){return'<circle cx="'+X(j).toFixed(1)+'" cy="'+Y(e.w).toFixed(1)+'" r="4.5" fill="#fff"/>'}).join('')+'</svg>'}
var dl=l&&f?Math.round((l.w-f.w)*10)/10:0;
return'<section class="v">'+sub('Mi peso')+'<div class="c xs cy"><p class="mut">Peso actual</p><div class="big tn">'+(l?l.w:'—')+'<small>kg</small></div>'+svg+'</div><div class="stats" style="margin-bottom:12px"><div><b class="tn">'+(dl>0?'+':'')+String(dl).replace('-','−')+'</b><span>Cambio total</span></div><div><b class="tn">'+(b.length?Math.min.apply(null,b.map(function(e){return e.w})):'—')+'</b><span>Mínimo</span></div><div><b class="tn">'+b.length+'</b><span>Registros</span></div></div>'+
'<div class="c add"><input id="bw" type="text" inputmode="decimal" maxlength="5" placeholder="Peso de hoy (kg)" aria-label="Peso de hoy en kilogramos"><button class="b" data-a="xbw">'+ic('plus')+'Guardar</button></div>'+
(b.length?'<div class="c pn2" style="margin-top:12px"><b>Últimos registros</b>'+b.slice(-8).map(function(e,j,a){return'<div class="ln"><span>'+fd(e.t,true)+'</span><span class="tn">'+e.w+' kg <button class="x" style="display:inline-grid;vertical-align:middle" data-a="xbdel" data-i="'+(b.length-a.length+j)+'" aria-label="Eliminar registro">'+ic('x')+'</button></span></div>'}).reverse().join('')+'</div>':'')+'</section>'}
var CV='lk',LB=0.45359237,PA=[1.2,1.375,1.55,1.725],PN=['Sedentario · sin ejercicio','Ligera · 1–2 días','Moderada · 3–5 días','Alta · 6–7 días'];
function f2(n){return String(Math.round(n*100)/100)}
function cln(el){var v=el.value.replace(/[^0-9.,]/g,'');if(v!==el.value)el.value=v}
function seg(s,v){document.querySelectorAll(s).forEach(function(x){var on=x.dataset.v===v;x.classList.toggle('g',!on);x.setAttribute('aria-pressed',on)})}
function sbt(a,v,it){return it.map(function(t){return'<button type="button" class="b'+(t[0]===v?'':' g')+'" aria-pressed="'+(t[0]===v)+'" data-a="'+a+'" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')}
function cvChips(){var l=CV==='lk';return(l?[5,10,25,35,45,55,100,135]:[2.5,5,10,15,20,25,50,100]).map(function(v){return'<button type="button" data-a="cvc" data-v="'+v+'">'+v+(l?' lb':' kg')+'</button>'}).join('')}
function cvOut(v){var w=num(v),l=CV==='lk';if(!(w>0)||w>99999)return'<p class="mut">Escribe un peso o toca uno de los atajos.</p>';var r=l?w*LB:w/LB,u=l?'kg':'lb';return'<div class="rm tn">'+f2(r)+'<small> '+u+'</small></div><p class="mut">Redondeado: '+Math.round(r*2)/2+' '+u+'</p>'}
function wuOut(v){var w=num(v);if(!(w>0)||w>999)return'<p class="mut">Te armo 2 series de calentamiento de 3 repeticiones hasta tu peso de trabajo.</p>';var st=w>=20?2.5:1;return[[50,'3 reps'],[75,'3 reps']].map(function(p,i){return'<div class="ln"><span>Calentamiento '+(i+1)+'<br><small>'+p[0]+'% · '+p[1]+'</small></span><span class="tn"><b style="color:var(--cg)">'+Math.round(w*p[0]/100/st)*st+' kg</b></span></div>'}).join('')+'<div class="ln"><span>Serie efectiva<br><small>100%</small></span><span class="tn"><b style="color:var(--cg)">'+w+' kg</b></span></div><p class="mut" style="font-size:13px">⚠️ Estas 2 series de calentamiento se hacen <b>solo al inicio de la rutina</b>, en tu primer ejercicio. No hay que repetirlas en todos los ejercicios. Descansa 60–90 s entre ellas.</p>'}
var CALSHOW=true;
function dias35(){return'<div class="d35"><span class="d35i" aria-hidden="true">🔥</span><div><b>Lo fundamental: 3 a 5 días por semana</b><p>Ese rango es donde está el progreso. Entrenar más días casi nunca suma resultados: lo que suma es <b>fatiga</b>, y la fatiga te hace rendir peor. Descansar también es parte del plan.</p></div></div>'}
function calBtn(){return'<button class="mu-go cal-go" type="button" data-a="pfcal">'+ic('calc')+'<span>Consultar mis calorías</span></button><p class="mut" style="font-size:13px;text-align:center">Calorías, proteína y agua según tu objetivo.</p>'}
function pfOut(w,h,a,s,ac,g){if(!(w>=20&&w<=400&&h>=100&&h<=230))return'<p class="mut">Escribe tu peso y altura para ver tu IMC.</p>'+(CALSHOW?'':calBtn());var im=w/Math.pow(h/100,2),cat=im<18.5?'Bajo peso':im<25?'Normal':im<30?'Sobrepeso':'Obesidad',o='<div class="ln"><span>IMC</span><span class="tn"><b style="color:var(--cg)">'+Math.round(im*10)/10+'</b> · '+cat+'</span></div>';
if(!CALSHOW)return o+calBtn();
if(!(a>=10&&a<=100))return o+'<p class="mut">Agrega tu edad para calcular calorías y proteína.</p>';
var bm=10*w+6.25*h-5*a+(s==='m'?5:-161),te=bm*ac,mt=g==='b'?Math.max(te-400,bm):g==='s'?te+300:te,pr=w*(g==='b'?2.2:g==='s'?2:1.8),r10=function(n){return Math.round(n/10)*10};
return'<div class="rm tn">'+r10(mt).toLocaleString('es-CO')+'<small> kcal/día</small></div>'+o+'<div class="ln"><span>Mantenimiento</span><span class="tn">'+r10(te).toLocaleString('es-CO')+' kcal</span></div><div class="ln"><span>Proteína</span><span class="tn">'+Math.round(pr/5)*5+' g/día</span></div><div class="ln"><span>Agua</span><span class="tn">'+Math.round(w*35/100)/10+' L/día</span></div><p class="mut" style="font-size:13px">Estimación aproximada. El IMC no distingue músculo de grasa.</p>'}
function pfPaint(){if(!$('pf5'))return;$('pf5').innerHTML=pfOut(num($('pf1').value),num($('pf2').value),parseInt($('pf3').value,10),state.x.prof.s,+$('pf4').value,state.x.prof.g)}
function pfSv(){var p=state.x.prof;p.h=clamp(num($('pf2').value)||0,0,250);p.a=clamp(parseInt($('pf3').value,10)||0,0,120);p.act=+$('pf4').value;save()}
function calcV(){var p=state.x.prof,b=state.x.body,lw=b.length?b[b.length-1].w:'',g=state.x.goal,ac=p.act||(g<=2?1.375:g<=5?1.55:1.725);
return'<section class="v">'+sub('Calculadora')+
'<div class="c pn2"><b>Convertidor de peso</b><p class="mut" style="font-size:14px">Libras a kilos y kilos a libras.</p><div class="two">'+sbt('cvm',CV,[['lk','lb → kg'],['kl','kg → lb']])+'</div><label class="fld"><span id="cvl">'+(CV==='lk'?'Libras (lb)':'Kilos (kg)')+'</span><input class="xi" id="cv1" type="text" inputmode="decimal" maxlength="7" placeholder="0"></label><div class="xo" id="cv2">'+cvOut('')+'</div><div class="q4" id="cv3">'+cvChips()+'</div><button class="b g w" type="button" data-a="cvx">Limpiar</button><p class="mut" style="font-size:13px;text-align:center">1 kg = 2.2046 lb · 1 lb = 0.4536 kg</p></div>'+
'<div class="c pn2"><b>Series de calentamiento</b><p class="mut" style="font-size:14px">Escribe el peso de tu serie efectiva.</p><input class="xi" id="wu1" type="text" inputmode="decimal" maxlength="6" placeholder="kg de trabajo" aria-label="Peso de trabajo en kilos"><div class="xo" id="wu2">'+wuOut('')+'</div></div>'+
'<div class="c pn2"><b>IMC, calorías y proteína</b><p class="mut" style="font-size:14px">Tus datos se guardan para la próxima vez.</p><div class="two"><label class="fld"><span>Peso (kg)</span><input class="xi" id="pf1" type="text" inputmode="decimal" maxlength="5" placeholder="kg" value="'+lw+'"></label><label class="fld"><span>Altura (cm)</span><input class="xi" id="pf2" type="text" inputmode="decimal" maxlength="5" placeholder="cm" value="'+(p.h||'')+'"></label></div><div class="two"><label class="fld"><span>Edad</span><input class="xi" id="pf3" type="text" inputmode="numeric" maxlength="3" placeholder="años" value="'+(p.a||'')+'"></label><div class="fld"><span>Sexo</span><div class="two" style="gap:6px">'+sbt('pfs',p.s,[['m','Hombre'],['f','Mujer']])+'</div></div></div>'+
'<label class="fld"><span>Actividad</span><select id="pf4">'+PA.map(function(v,i){return'<option value="'+v+'"'+(v===ac?' selected':'')+'>'+PN[i]+'</option>'}).join('')+'</select></label>'+dias35()+'<div class="fld"><span>Objetivo</span><div class="q3">'+sbt('pfg',p.g,[['b','Definir'],['m','Mantener'],['s','Subir']])+'</div><p class="mut" style="font-size:13px">💡 No es bueno excederse ni en subir ni en definir. Sigue el plan al pie de la letra y obtendrás buenos resultados.</p></div><div class="xo" id="pf5">'+pfOut(lw,p.h,p.a,p.s,ac,p.g)+'</div></div></section>'}
function homeX(){CM=null;var s=app.querySelector('.stats');if(!s)return;var o=days(),g=state.x.goal,st=streak(o),n=wk(o,new Date()),m=mon(new Date()),tk=dk(new Date()),dots='',i,d,v,k,w=document.createElement('a'),q=document.createElement('div');
for(i=0;i<7;i++){d=addD(m,i);k=dk(d);v=o[k];dots+='<span role="button" tabindex="0" data-a="xday" data-k="'+k+'" aria-label="Marcar '+k+'" class="xd'+(v&&v.ok?' on':'')+(k===tk?' hoy':'')+'"'+(v&&v.ok?' style="--k:'+TY[v.t][1]+';--k2:'+TY[v.t][2]+'"':'')+'>'+DL[i]+'</span>'}
w.href='#calendario';w.className='c xs';w.innerHTML='<div class="row" style="align-items:center"><div><p class="mut">Esta semana · toca un día para marcarlo</p><div class="big tn">'+n+'<small>/'+g+' días</small></div></div><div class="fl2"><span class="fire">🔥</span><b class="tn">'+st.cur+'</b><small>sem. de racha</small></div></div><div class="xw">'+dots+'</div><div class="bar live"><i style="width:'+Math.min(100,Math.round(n/g*100))+'%"></i></div>';s.parentNode.insertBefore(w,s);
q.className='xq';q.innerHTML=[['calendario','cal','Calendario','Marca tus días','#ff3d1f'],['logros','trophy','Logros','Medallas y récords','#ffd21f'],['cuerpo','scale','Mi peso','Seguimiento','#00c2ff'],['calc','calc','Calculadora','Lb ⇄ kg y más','#b6ff1a']].map(function(t){return'<a class="xt" href="#'+t[0]+'" style="--k:'+t[4]+'"><span class="ico">'+ic(t[1])+'</span><b>'+t[2]+'</b><span>'+t[3]+'</span></a>'}).join('');s.parentNode.appendChild(q)}
document.addEventListener('click',function(e){if(e.target.id==='dlg'){closeDlg();return}var b=e.target.closest('[data-a]');if(!b||!state)return;var a=b.dataset.a,x=state.x,k=b.dataset.k,t;
if(a==='xday'){e.preventDefault();return dayDlg(k)}
if(a==='cvm'){var c1=$('cv1'),w0=num(c1.value);if(b.dataset.v!==CV){if(w0>0)c1.value=f2(CV==='lk'?w0*LB:w0/LB);CV=b.dataset.v}seg('[data-a=cvm]',CV);$('cvl').textContent=CV==='lk'?'Libras (lb)':'Kilos (kg)';$('cv3').innerHTML=cvChips();$('cv2').innerHTML=cvOut(c1.value);return}
if(a==='cvc'){$('cv1').value=b.dataset.v;$('cv2').innerHTML=cvOut(b.dataset.v);return}
if(a==='cvx'){$('cv1').value='';$('cv2').innerHTML=cvOut('');return}
if(a==='pfcal'){var w9=num($('pf1').value),h9=num($('pf2').value),a9=parseInt($('pf3').value,10);if(!(w9>=20&&w9<=400))return toast('Escribe tu peso en kg');if(!(h9>=100&&h9<=230))return toast('Escribe tu altura en cm');if(!(a9>=10&&a9<=100))return toast('Escribe tu edad');CALSHOW=true;pfPaint();hap(12);return}
if(a==='pfs'||a==='pfg'){x.prof[a==='pfs'?'s':'g']=b.dataset.v;seg('[data-a='+a+']',b.dataset.v);pfPaint();save();return}
if(a==='xset'||a==='xq'){var pre=unl();k=k||dk(Date.now());t=b.dataset.t;var cu=x.cal[k],ne=$('xn'),off=a==='xq'&&cu&&cu.t===t;if(off)delete x.cal[k];else x.cal[k]={t:t,n:a==='xset'&&ne?ne.value.trim().slice(0,80):cu?cu.n:''};save();hap(15);if(a==='xset')closeDlg();route(true);toast(off?'Marca quitada':TY[t][0]+' · '+fd(pd(k))+nb(pre));return}
if(a==='xclr'){delete x.cal[k];save();closeDlg();route(true);toast('Marca quitada');return}
if(a==='xmo'){var m=CM.m+(+b.dataset.d),y=CM.y;if(m<0){m=11;y--}if(m>11){m=0;y++}CM={y:y,m:m};route(true);return}
if(a==='xgoal'){x.goal=clamp(x.goal+(+b.dataset.d),1,7);save();route(true);return}
if(a==='xbw'){var w=num($('bw').value);if(!w||w<20||w>400){toast('Escribe un peso válido en kg');return}x.body.push({t:Date.now(),w:Math.round(w*10)/10});save();route(true);toast('Peso guardado');return}
if(a==='xbdel'){var r=x.body.splice(+b.dataset.i,1)[0];save();route(true);toast('Registro eliminado','Deshacer',function(){x.body.push(r);x.body.sort(function(p,q){return p.t-q.t});save();route(true)})}});
document.addEventListener('input',function(e){var el=e.target,i=el.id;if(i==='xn'){var v=state.x.cal[el.dataset.k];if(v){v.n=el.value.slice(0,80);save()}}else if(i==='cv1'){cln(el);$('cv2').innerHTML=cvOut(el.value)}else if(i==='wu1'){cln(el);$('wu2').innerHTML=wuOut(el.value)}else if(i==='pf1'||i==='pf2'||i==='pf3'||i==='pf4'){if(i!=='pf4')cln(el);if(i!=='pf1')pfSv();pfPaint()}});

document.addEventListener('change',function(e){if(e.target.id==='pf4'){pfSv();pfPaint()}});

try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
P.fp='<path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4M14 13.12c0 2.38 0 6.38-1 8.88M17.29 21.02c.12-.6.43-2.3.5-3.02M2 12a10 10 0 0 1 18-6M2 16h.01M21.8 16c.2-2 .131-5.354 0-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2M8.65 22c.21-.66.45-1.32.57-2M9 6.8a6 6 0 0 1 9 5.2v2"/>';
function b64(buf){var a=new Uint8Array(buf),t='',i;for(i=0;i<a.length;i++)t+=String.fromCharCode(a[i]);return btoa(t)}
function unb64(x){var t=atob(x),a=new Uint8Array(t.length),i;for(i=0;i<t.length;i++)a[i]=t.charCodeAt(i);return a}
function HOK(){return!!(window.crypto&&crypto.subtle)}
function hashPw(pw,salt,it){return crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:salt,iterations:it},k,256)}).then(b64)}
function same(a,b){if(a.length!==b.length)return false;var r=0,i;for(i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0}
function fpMsg(e){var n=e&&e.name;return n==='NotAllowedError'?'Huella cancelada o no permitida':n==='InvalidStateError'?'Esa huella ya está registrada':n==='SecurityError'?'Abre la app desde https para usar la huella':n==='NotSupportedError'?'Este dispositivo no permite huella':'No se pudo usar la huella'}
function b64u(buf){return b64(buf).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function cdOK(r,type,ch){try{var d=JSON.parse(new TextDecoder().decode(r.clientDataJSON));return d.type===type&&d.challenge===b64u(ch)&&d.origin===location.origin}catch(e){return false}}
function fpReg(a){if(!FPOK||!HOK())return Promise.reject({name:'NotSupportedError'});var ch=rnd(32);
return navigator.credentials.create({publicKey:{challenge:ch,rp:{name:'Mi Rutina',id:location.hostname},user:{id:new TextEncoder().encode(a.id),name:a.uk,displayName:a.user},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'},attestation:'none',timeout:60000}}).then(function(c){if(!c)throw{name:'NotAllowedError'};var r=c.response;if(!r||!r.getPublicKey||!r.getPublicKeyAlgorithm||!r.getPublicKey())throw{name:'NotSupportedError'};if(!cdOK(r,'webauthn.create',ch))throw{name:'NotAllowedError'};a.cred=b64(c.rawId);a.pk=b64(r.getPublicKey());a.alg=r.getPublicKeyAlgorithm();return saveAccts()})}
function aerr(m){var e=$('au-e');if(e)e.textContent=m||''}
function adone(){location.reload()}
function derRaw(sig){var u=new Uint8Array(sig),p=2,o=new Uint8Array(64),k,l,x;if(u[0]!==48)return null;if(u[1]&128)p=2+(u[1]&127);for(k=0;k<2;k++){if(u[p]!==2)return null;l=u[p+1];x=u.slice(p+2,p+2+l);p+=2+l;while(x.length>0&&x[0]===0)x=x.slice(1);if(x.length>32)return null;o.set(x,k*32+32-x.length)}return o}
function fpVerify(a,as,ch){var r=as.response;if(!r||!cdOK(r,'webauthn.get',ch))return Promise.resolve(false);
var ad=new Uint8Array(r.authenticatorData);if(ad.length<37||!(ad[32]&1)||!(ad[32]&4))return Promise.resolve(false);
return crypto.subtle.digest('SHA-256',new TextEncoder().encode(location.hostname)).then(function(h){if(!same(b64(h),b64(ad.slice(0,32))))return false;
return crypto.subtle.digest('SHA-256',r.clientDataJSON).then(function(cd){var m=new Uint8Array(ad.length+32);m.set(ad,0);m.set(new Uint8Array(cd),ad.length);var ec=a.alg===-7;
return crypto.subtle.importKey('spki',unb64(a.pk),ec?{name:'ECDSA',namedCurve:'P-256'}:{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']).then(function(k){var sg=ec?derRaw(r.signature):new Uint8Array(r.signature);if(!sg)return false;return crypto.subtle.verify(ec?{name:'ECDSA',hash:'SHA-256'}:{name:'RSASSA-PKCS1-v1_5'},k,sg,m)})})}).catch(function(){return false})}
var fpAuto=false;
function fpReady(){return FPOK&&ACCTS.some(function(a){return a.cred&&a.pk})}
function fpSkipped(){try{return sessionStorage.getItem('mr-fpskip')==='1'}catch(e){return false}}
function fpLogin(silent){if(AB)return;var l=ACCTS.filter(function(a){return a.cred&&a.pk});if(!l.length){aerr('Aún no hay huella activada. Entra con tu contraseña y actívala en Ajustes.');return}
if(!HOK()){aerr('Abre la app desde https para usar la huella');return}
AB=true;aerr('');var ch=rnd(32);navigator.credentials.get({publicKey:{challenge:ch,rpId:location.hostname,allowCredentials:l.map(function(a){return{type:'public-key',id:unb64(a.cred),transports:['internal']}}),userVerification:'required',timeout:60000}}).then(function(c){var id=c&&b64(c.rawId),a=l.find(function(x){return x.cred===id});if(!a){AB=false;aerr('Huella no reconocida');return}
return fpVerify(a,c,ch).then(function(ok){AB=false;if(!ok){aerr('No se pudo verificar la huella. Entra con tu contraseña.');return}lkSet({n:0,t:0});setSess(a.id);adone()})},function(e){AB=false;if(!silent)aerr(fpMsg(e))}).catch(function(){AB=false;if(!silent)aerr('No se pudo verificar la huella')})}
function authV(m,msg){AUM=m;document.body.classList.add('au');var el=$('auth'),up=m==='up',h;el.hidden=false;
if(m==='fp')h='<div class="aw v"><div class="hd"><h1>Huella</h1><p>Activa tu huella para continuar</p></div><div class="c pn2"><p class="mut" style="font-size:14px">La huella o el desbloqueo de tu teléfono protege tu cuenta y queda siempre activa. La contraseña sigue disponible como respaldo.</p><p class="er" id="au-e" role="alert"></p><button class="b w" type="button" data-au="fpon">'+ic('fp')+'Activar huella</button><button class="b g w" type="button" data-au="skip" style="display:none">Continuar sin huella</button></div></div>';
else h='<div class="aw v">'+PLT+'<div class="hd"><h1>Mi rutina</h1><p>'+(up?(ACCTS.length?'Crea tu cuenta':'Crea tu primera cuenta'):'Entra a tu cuenta')+'</p></div><p class="au-tag">Series, descansos y progreso. Tus datos van cifrados.</p>'+(!up&&fpReady()?'<button class="b w" type="button" data-au="fp" style="margin-bottom:12px">'+ic('fp')+'Entrar con huella</button>':'')+'<div class="two" style="margin-bottom:12px"><button type="button" class="b'+(up?' g':'')+'" data-au="tab" data-m="in">Entrar</button><button type="button" class="b'+(up?'':' g')+'" data-au="tab" data-m="up">Crear cuenta</button></div>'+
'<form class="c pn2" id="authForm" novalidate><label class="fld"><span>Usuario</span><input class="ai" id="au-u" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="24"></label><label class="fld"><span>Contraseña</span><input class="ai" id="au-p" type="password" autocomplete="'+(up?'new-password':'current-password')+'" maxlength="128"></label>'+
(up?'<label class="fld"><span>Repetir contraseña</span><input class="ai" id="au-q" type="password" autocomplete="new-password" maxlength="128"></label><p class="mut" style="font-size:13px">Mínimo 10 caracteres, con letras y números o símbolos. Una frase larga funciona muy bien.</p>':'')+'<p class="er" id="au-e" role="alert">'+esc(msg||'')+'</p><button class="b w" type="submit">'+(up?'Crear cuenta':'Entrar')+'</button>'+
'</form></div>';
el.innerHTML=h;if(m==='in'&&fpReady()&&!fpAuto){fpAuto=true;setTimeout(function(){if(AUM==='in')fpLogin(true)},400)}}
var COMMON=['password','contrasena','contraseña','123456','12345678','123456789','1234567890','0123456789','qwerty','abc123','111111','000000','iloveyou','admin','welcome','letmein','gimnasio','entrenar','rutina','mirutina','pibble','abejita'];
function pwErr(p,u){if(p.length<10)return'La contraseña debe tener al menos 10 caracteres';if(p.length>128)return'La contraseña puede tener máximo 128 caracteres';if(/^(.)\1+$/.test(p))return'Evita repetir el mismo carácter';var l=p.toLowerCase();if(u&&l.indexOf(u)>-1)return'La contraseña no puede contener tu usuario';
if(COMMON.some(function(c){return l.indexOf(c)>-1&&c.length>=l.length-4}))return'Esa contraseña es demasiado común';if(!/[a-zA-Z]/.test(p)||!/[0-9\W_]/.test(p))return'Combina letras con números o símbolos';return''}
function waitMsg(ms){var s=Math.ceil(ms/1000);return'Demasiados intentos. Espera '+(s>60?Math.ceil(s/60)+' min':s+' s')}
function bad(){var o=lk(),pf=$('au-p');o.n++;if(o.n>=5)o.t=Date.now()+Math.min(900000,30000*Math.pow(2,Math.floor(o.n/5)-1));lkSet(o);if(pf)pf.value='';aerr(Date.now()<o.t?waitMsg(o.t-Date.now()):'Usuario o contraseña incorrectos')}
function okLogin(a,p){lkSet({n:0,t:0});var go=function(){setSess(a.id);adone()};
if(a.iter<KDF){var salt=rnd(16);hashPw(p,salt,KDF).then(function(h){a.salt=b64(salt);a.iter=KDF;a.hash=h;return saveAccts()}).then(go,go)}else go()}
function addAcct(u,k,p,d){var salt=rnd(16);return hashPw(p,salt,KDF).then(function(h){var a={id:'u'+uid(),user:u,uk:k,salt:b64(salt),iter:KDF,hash:h,cred:'',legacy:false,t:Date.now()};ACCTS.push(a);return saveAccts().then(function(){return tx('readwrite',function(st){return st.put(SY,'sync:'+a.id)})}).then(function(){return d?tx('readwrite',function(st){return st.put(d,'state:'+a.id)}):null}).then(function(){SY=null;return a})})}
function cloudMsg(e){return e&&e.st===429?'Demasiados intentos. Espera unos minutos':e&&e.name==='OperationError'?'Los datos de la nube no se pudieron descifrar':e&&e.pw?'Usuario o contraseña incorrectos':e&&e.st?'No se pudo completar. Intenta de nuevo':'Sin conexión. Para entrar desde un dispositivo nuevo necesitas internet'}
function cloudIn(k,p){aerr('Entrando…');sbEnsure(k,p,false).then(function(s){if(!s){AB=false;bad();return}return openCloud(s,p).then(function(d){return addAcct(k,k,p,d)}).then(function(a){AB=false;lkSet({n:0,t:0});aerr('');setSess(a.id);AUP=a;if(FPOK)authV('fp');else adone()})}).catch(function(e){AB=false;SY=null;aerr(cloudMsg(e))})}
function doLogin(){if(AB)return;var u=$('au-u').value.trim().toLowerCase(),p=$('au-p').value,o=lk();
if(Date.now()<o.t){aerr(waitMsg(o.t-Date.now()));return}
if(!u||!p){aerr('Escribe tu usuario y contraseña');return}
if(!HOK()){aerr('Abre la app desde https para poder entrar');return}
var a=ACCTS.find(function(x){return x.uk===u});
if(!a){AB=true;cloudIn(u,p);return}AB=true;
hashPw(p,unb64(a.salt),a.iter).then(function(h){AB=false;if(same(h,a.hash))okLogin(a,p);else bad()}).catch(function(){AB=false;aerr('No se pudo verificar la contraseña')})}
function doReg(){if(AB)return;var u=$('au-u').value.trim(),k=u.toLowerCase(),p=$('au-p').value,q=$('au-q').value,pe;
if(!/^[a-z0-9._-]{3,24}$/.test(k)){aerr('Usuario de 3 a 24 caracteres: letras, números, punto, guion o guion bajo');return}
pe=pwErr(p,k);if(pe){aerr(pe);return}
if(p!==q){aerr('Las contraseñas no coinciden');return}
if(ACCTS.some(function(x){return x.uk===k})){aerr('Ese usuario ya existe');return}
if(!HOK()){aerr('Abre la app desde https para poder registrarte');return}
var salt=rnd(16);AB=true;aerr('Creando cuenta…');
sbIds(k,p).then(function(ids){return sbReq('/functions/v1/registro','POST',{e:ids.e,p:ids.a}).then(function(){return sbPw(ids)})}).then(function(s){return openCloud(s,p)}).then(function(){return Promise.all([hashPw(p,salt,KDF),hasLegacy()])}).then(function(r){var a={id:'u'+uid(),user:u,uk:k,salt:b64(salt),iter:KDF,hash:r[0],cred:'',legacy:!!r[1],t:Date.now()};ACCTS.push(a);return saveAccts().then(function(){return tx('readwrite',function(st){return st.put(SY,'sync:'+a.id)})}).then(function(){SY=null;AB=false;aerr('');setSess(a.id);AUP=a;if(FPOK)authV('fp');else adone()})}).catch(function(e){AB=false;SY=null;aerr(e&&e.st===409?'Ese usuario ya existe':e&&e.st===429?'Demasiados registros desde esta red. Intenta más tarde':e&&e.st?'No se pudo crear la cuenta. Intenta de nuevo':e&&(e.name==='TypeError'||e.name==='AbortError')?'Sin conexión. Necesitas internet para crear la cuenta':'No se pudo crear la cuenta')})}
$('auth').addEventListener('click',function(e){var b=e.target.closest('[data-au]');if(!b)return;var a=b.dataset.au;
if(a==='tab'){authV(b.dataset.m);return}
if(a==='fp'){fpLogin(false);return}
if(a==='fpon'){fpReg(AUP).then(adone,function(er){aerr(fpMsg(er));if(er&&(er.name==='NotSupportedError'||er.name==='SecurityError')){var s=document.querySelector('[data-au=skip]');if(s)s.style.display=''}});return}
if(a==='skip'){try{sessionStorage.setItem('mr-fpskip','1')}catch(e){}adone()}});
$('auth').addEventListener('submit',function(e){e.preventDefault();if(AUM==='up')doReg();else if(AUM==='in')doLogin()});
function acctC(){var fp=ACC.cred&&ACC.pk,m=lockMin();return'<div class="c pn2"><p><b>Cuenta y seguridad</b></p><p class="mut" style="font-size:14px">Sesión de <b style="color:var(--fg)">'+esc(ACC.user)+'</b>. Tus datos son solo de esta cuenta.</p>'+
'<label class="fld"><span>Bloqueo automático por inactividad</span><select class="ai" id="al">'+LOCKS.map(function(x){return'<option value="'+x[0]+'"'+(x[0]===m?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></label>'+
'<p class="mut" style="font-size:14px">'+(fp?'Huella siempre activa en este dispositivo. La contraseña queda como respaldo.':FPOK?'Falta activar la huella.':'Este dispositivo no tiene huella disponible: se usa solo la contraseña.')+'</p>'+
'<button class="b g w" data-a="apw">Cambiar contraseña</button><button class="b w" data-a="aout">Bloquear y cerrar sesión</button><button class="b g w" data-a="adel">Borrar mi cuenta y mis datos</button></div>'}
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b||!ACC||!state)return;var a=b.dataset.a;
if(a==='aout'){var o=function(){clearSess();location.reload()};toast('Guardando en la nube…');(sT?flush():Promise.resolve()).then(cloudOut).then(o,o);return}
if(a==='apw'){pwDlg();return}
if(a==='adel'){delDlg()}});
P.user='<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>';
var BF='all',AV=['💪','🔥','🦾','🏋️','⚡','🦁','🐺','🚀','🏆','😎'],LN=['Novato','Aprendiz','Constante','Atleta','Veterano','Élite','Leyenda'],
QT=['La constancia le gana al talento.','Una serie más, un día más.','Hoy sumas, mañana lo notas.','No tiene que ser perfecto, tiene que ser constante.','Tu yo del futuro te lo va a agradecer.','Sube el peso, sube tu nivel.','Cada serie cuenta.'];
function bdgH(B,f){var h='';B.forEach(function(x,i){if((f==='on'&&!x[2])||(f==='off'&&x[2]))return;h+='<button type="button" class="bd'+(x[2]?' on':'')+'" style="--i:'+i+'" data-a="bdg" data-i="'+i+'"><span>'+x[0]+'</span><b>'+x[1]+'</b><small>'+x[3]+'</small>'+(x[2]?'':'<i class="pg"><u style="width:'+Math.min(100,Math.round(x[4]/x[5]*100))+'%"></u></i>')+'</button>'});return h||'<p class="mut" style="grid-column:1/-1;text-align:center">Nada por aquí todavía.</p>'}
function bdgDlg(i){var x=BD().B[i],pc=Math.min(100,Math.round(x[4]/x[5]*100));
$('dlgB').innerHTML='<header><h2 style="font-size:26px">Logro</h2><button class="ib" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header><div style="text-align:center;display:grid;gap:8px;justify-items:center"><span id="bdE" class="bde'+(x[2]?' on':'')+'">'+x[0]+'</span><b style="font:800 34px var(--fd);text-transform:uppercase">'+x[1]+'</b><p class="mut">Meta: '+x[3]+'</p></div><div class="bar"><i style="width:'+pc+'%"></i></div><p class="mut tn" style="text-align:center">'+(x[2]?'🏅 ¡Desbloqueado! Sigue así.':(pc>=70?'🔥 ¡Ya casi lo logras! ':'')+'Llevas '+Math.round(x[4]).toLocaleString('es-CO')+' de '+Math.round(x[5]).toLocaleString('es-CO')+' · '+pc+'%')+'</p>';
$('dlg').hidden=false;hap(12);if(x[2])burst($('bdE'))}
document.addEventListener('click',function(e){var b=e.target.closest('[data-a="bdg"],[data-a="bf"]');if(!b||!state)return;if(b.dataset.a==='bf'){BF=b.dataset.v;hap(8);route(true)}else bdgDlg(+b.dataset.i)});
function lvl(d){var xp=d.sets*10+d.ok*40+d.B.filter(function(x){return x[2]}).length*100,l=Math.floor(Math.sqrt(xp/100))+1,a=100*(l-1)*(l-1),b=100*l*l;return{xp:xp,l:l,n:LN[Math.min(l-1,LN.length-1)],p:Math.round((xp-a)/(b-a)*100),nx:b-xp}}
function perfV(){var d=BD(),o=d.o,t=new Date(),p=state.x.prof,g=state.x.goal,st=streak(o),n=wk(o,t),L=lvl(d),bd=state.x.body,w=bd.length?bd[bd.length-1].w:0,nm=p.n||ACC.user,
ac=p.act||(g<=2?1.375:g<=5?1.55:1.725),m=mon(t),tk=dk(t),dots='',i,k,v,nx=null,u=d.B.filter(function(x){return x[2]}).length,idx=(t.getDay()+6)%7,left=g-n,im=w&&p.h?w/Math.pow(p.h/100,2):0,msg,np;
for(i=0;i<7;i++){k=dk(addD(m,i));v=o[k];dots+='<span class="xd'+(v&&v.ok?' on':'')+(k===tk?' hoy':'')+'"'+(v&&v.ok?' style="--k:'+TY[v.t][1]+';--k2:'+TY[v.t][2]+'"':'')+'>'+DL[i]+'</span>'}
d.B.forEach(function(x){if(!x[2]&&(!nx||x[4]/x[5]>nx[4]/nx[5]))nx=x});
msg=left<=0?'¡Meta cumplida! Tu racha está asegurada 🔥':left>7-idx?'Esta semana ya no alcanzas la meta, pero el lunes empieza otra. ¡No la sueltes!':'Te '+(left>1?'faltan '+left+' días':'falta 1 día')+' para cumplir tu meta y mantener tu racha.';
np=nx?Math.min(100,Math.round(nx[4]/nx[5]*100)):0;
return'<section class="v"><div class="hd"><h1>Perfil</h1><p>'+greet()+', '+esc(nm)+'</p></div>'+
'<div class="c pn2"><div class="pfh"><span class="pavw" style="--p:'+L.p+'"><span class="pav">'+esc(p.av)+'</span><em class="lvc">'+L.l+'</em></span><div><h2>'+esc(nm)+'</h2><p class="mut">@'+esc(ACC.user)+' · Nivel '+L.l+' · '+L.n+'</p></div></div><div class="bar live"><i style="width:'+L.p+'%"></i></div><p class="mut tn" style="font-size:13px">'+L.xp+' XP · faltan '+L.nx+' para el nivel '+(L.l+1)+'. Ganas XP con cada serie, día entrenado y logro.</p></div>'+
'<p class="qt" style="margin:0 0 12px">“'+QT[Math.floor(Date.now()/864e5)%QT.length]+'”</p>'+
'<div class="stats" style="margin-bottom:8px"><div><b class="tn">'+st.cur+'</b><span>Racha (sem.)</span></div><div><b class="tn">'+st.best+'</b><span>Mejor racha</span></div><div><b class="tn">'+d.ok+'</b><span>Días entrenados</span></div></div>'+
'<div class="stats" style="margin-bottom:12px"><div><b class="tn">'+d.sets+'</b><span>Series</span></div><div><b class="tn">'+Math.round(d.vol).toLocaleString('es-CO')+'</b><span>Kg movidos</span></div><div><b class="tn">'+(w||'—')+'</b><span>Peso (kg)</span></div></div>'+
'<div class="c xs"><div class="row" style="align-items:center"><div><p class="mut">Reto de la semana</p><div class="big tn">'+n+'<small>/'+g+' días</small></div></div><div class="fl2"><span class="fire">🔥</span><b class="tn">'+st.cur+'</b><small>sem. de racha</small></div></div><div class="xw">'+dots+'</div><div class="bar live"><i style="width:'+Math.min(100,Math.round(n/g*100))+'%"></i></div><p class="mut" style="font-size:14px">'+msg+'</p></div>'+
(nx?'<div class="c pn2" role="button" tabindex="0" data-a="bdg" data-i="'+d.B.indexOf(nx)+'"><p class="mut">Próximo logro · toca para ver</p><div class="row" style="align-items:center"><div><b style="font:800 30px var(--fd);text-transform:uppercase">'+nx[1]+'</b><p class="mut" style="font-size:14px">Llevas '+Math.round(nx[4]).toLocaleString('es-CO')+' de '+nx[3]+'</p></div><span style="font-size:44px">'+nx[0]+'</span></div><div class="bar live"><i style="width:'+np+'%"></i></div></div>':'')+
'<div class="c pn2"><b>Datos personales</b><label class="fld"><span>Nombre</span><input class="ai" id="pr-n" type="text" maxlength="30" autocomplete="off" placeholder="Tu nombre" value="'+esc(p.n)+'"></label><div class="fld"><span>Avatar</span><div class="avs">'+AV.map(function(e){return'<button type="button" class="av'+(e===p.av?' on':'')+'" data-a="pav" data-v="'+e+'" aria-label="Avatar '+e+'">'+e+'</button>'}).join('')+'</div></div>'+
'<div class="two"><label class="fld"><span>Edad</span><input class="ai" id="pr-a" type="text" inputmode="numeric" maxlength="3" placeholder="años" value="'+(p.a||'')+'"></label><label class="fld"><span>Altura (cm)</span><input class="ai" id="pr-h" type="text" inputmode="decimal" maxlength="5" placeholder="cm" value="'+(p.h||'')+'"></label></div>'+
'<div class="fld"><span>Sexo</span><div class="two">'+sbt('pfs',p.s,[['m','Hombre'],['f','Mujer']])+'</div></div><div class="fld"><span>Objetivo</span><div class="q3">'+sbt('pfg',p.g,[['b','Definir'],['m','Mantener'],['s','Subir']])+'</div></div>'+
'<label class="fld"><span>Actividad</span><select class="ai" id="pr-act">'+PA.map(function(x,j){return'<option value="'+x+'"'+(x===ac?' selected':'')+'>'+PN[j]+'</option>'}).join('')+'</select></label>'+
'<div class="row" style="align-items:center"><div><b>Meta semanal</b><p class="mut" style="font-size:14px">Días por semana</p></div><div class="rs" style="gap:4px"><button data-a="xgoal" data-d="-1" aria-label="Menos">'+ic('minus')+'</button><b class="tn">'+g+'</b><button data-a="xgoal" data-d="1" aria-label="Más">'+ic('plus')+'</button></div></div>'+
(im?'<p class="mut" style="font-size:14px">IMC '+Math.round(im*10)/10+' · '+(im<18.5?'Bajo peso':im<25?'Normal':im<30?'Sobrepeso':'Obesidad')+'. Actualiza tu peso en <a href="#cuerpo" style="color:var(--fg)">Mi peso</a>.</p>':'<p class="mut" style="font-size:14px">Registra tu peso en <a href="#cuerpo" style="color:var(--fg)">Mi peso</a> y pon tu altura para ver tu IMC.</p>')+'</div>'+
'<div class="c pn2"><div class="row" style="align-items:center"><b>Logros</b><span class="mut tn">'+u+'/'+d.B.length+'</span></div><div class="bar"><i style="width:'+Math.round(u/d.B.length*100)+'%"></i></div><div class="q3">'+sbt('bf',BF,[['all','Todos'],['on','Logrados'],['off','Por lograr']])+'</div><div class="bdg pr" style="margin:0">'+bdgH(d.B,BF)+'</div></div>'+
'<div class="ql" style="margin-bottom:12px"><a class="b g" href="#historial">'+ic('hist')+'Historial</a><a class="b g" href="#progreso">'+ic('prog')+'Progreso</a><a class="b g" href="#ajustes">'+ic('gear')+'Ajustes</a></div>'+acctC()+'</section>'}
document.addEventListener('input',function(e){var el=e.target,i=el.id;if(!state||!i||i.slice(0,3)!=='pr-')return;var p=state.x.prof;
if(i==='pr-n')p.n=el.value.slice(0,30);else if(i==='pr-a'){cln(el);p.a=clamp(parseInt(el.value,10)||0,0,120)}else if(i==='pr-h'){cln(el);p.h=clamp(num(el.value)||0,0,250)}save()});
document.addEventListener('change',function(e){if(state&&e.target.id==='pr-act'){state.x.prof.act=+e.target.value;save()}});
document.addEventListener('click',function(e){var b=e.target.closest('[data-a="pav"]');if(!b||!state)return;state.x.prof.av=b.dataset.v;save();route(true)});
function pwDlg(){$('dlgB').innerHTML='<header><h2 style="font-size:26px">Cambiar contraseña</h2><button class="ib" type="button" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header><form id="pwForm" autocomplete="off" style="display:grid;gap:12px"><input class="ai" id="pw-c" type="password" autocomplete="current-password" maxlength="128" aria-label="Contraseña actual" placeholder="Contraseña actual"><input class="ai" id="pw-n" type="password" autocomplete="new-password" maxlength="128" aria-label="Contraseña nueva" placeholder="Contraseña nueva (mínimo 10)"><input class="ai" id="pw-q" type="password" autocomplete="new-password" maxlength="128" aria-label="Repetir contraseña nueva" placeholder="Repite la contraseña nueva"><p class="er" id="pw-e" role="alert"></p><button class="b w" type="submit">Guardar contraseña</button></form>';$('dlg').hidden=false;$('pw-c').focus()}
function doPw(){if(AB)return;var c=$('pw-c').value,n=$('pw-n').value,q=$('pw-q').value,er=$('pw-e'),m;
if(!c||!n){er.textContent='Completa todos los campos';return}
m=pwErr(n,ACC.uk);if(m){er.textContent=m;return}
if(n!==q){er.textContent='Las contraseñas nuevas no coinciden';return}
if(n===c){er.textContent='Usa una contraseña distinta a la actual';return}
AB=true;hashPw(c,unb64(ACC.salt),ACC.iter).then(function(h){if(!same(h,ACC.hash)){AB=false;er.textContent='La contraseña actual es incorrecta';return}
var salt=rnd(16);return hashPw(n,salt,KDF).then(function(nh){return(SY?cloudPw(ACC.uk,n):Promise.resolve()).then(function(){ACC.salt=b64(salt);ACC.iter=KDF;ACC.hash=nh;return saveAccts()}).then(function(){AB=false;closeDlg();toast('Contraseña cambiada')})})}).catch(function(e){AB=false;er.textContent=!e||e.name==='TypeError'||e.name==='AbortError'?'Necesitas conexión para cambiar la contraseña':'No se pudo cambiar la contraseña'})}
function delDlg(){$('dlgB').innerHTML='<header><h2 style="font-size:26px">Borrar cuenta</h2><button class="ib" type="button" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header><form id="delForm" autocomplete="off" style="display:grid;gap:12px"><p class="mut" style="font-size:14px">Se borran tu cuenta, tu historial, tus ejercicios y tus claves de este dispositivo. Si activaste la nube, también se borran tu cuenta y tus datos del servidor. No se puede deshacer.</p><input class="ai" id="dl-p" type="password" autocomplete="current-password" maxlength="128" aria-label="Contraseña" placeholder="Tu contraseña"><p class="er" id="dl-e" role="alert"></p><button class="b w" type="submit">Borrar todo</button></form>';$('dlg').hidden=false;$('dl-p').focus()}
function doDel(){var p=$('dl-p').value,er=$('dl-e');if(!p){er.textContent='Escribe tu contraseña';return}if(AB)return;AB=true;
hashPw(p,unb64(ACC.salt),ACC.iter).then(function(h){if(!same(h,ACC.hash)){AB=false;er.textContent='Contraseña incorrecta';return}
var cd=SY?sbTokOK().then(function(t){return sbReq('/functions/v1/borrar-cuenta','POST',{},t)}):Promise.resolve();return cd.then(function(){var id=ACC.id,lg=ACC.legacy,uk=SK(),sk=syK(),lsk=LSK();clearTimeout(sT);sT=null;clearTimeout(cT);cT=null;state=null;
return Promise.all([tx('readwrite',function(s){return s.delete(uk)}),tx('readwrite',function(s){return s.delete(sk)}),lg?tx('readwrite',function(s){return s.delete('state')}):null]).catch(function(){}).then(function(){try{localStorage.removeItem(lsk);if(lg){localStorage.removeItem('mi-rutina-v2');localStorage.removeItem('mi-rutina-v1')}}catch(e){}ACCTS=ACCTS.filter(function(x){return x.id!==id});return saveAccts()}).then(function(){clearSess();location.reload()})},function(){AB=false;er.textContent='No se pudo borrar en la nube. Revisa tu conexión e intenta de nuevo'})}).catch(function(){AB=false;er.textContent='No se pudo borrar'})}
function lockNow(){var go=function(){location.reload()};(sT?flush():Promise.resolve()).then(cloudOut).then(go,go)}
var lastT=0;['pointerdown','keydown'].forEach(function(ev){document.addEventListener(ev,function(){var n=Date.now();if(ACC&&n-lastT>30000){lastT=n;touch()}},{passive:true})});
setInterval(function(){if(ACC&&state&&!document.hidden&&!sess())lockNow()},30000);
document.addEventListener('change',function(e){if(e.target.id==='al'){try{localStorage.setItem('mr-al',e.target.value)}catch(_){}touch();toast('Bloqueo automático actualizado')}});
function enter(a){ACC=a;UID=a.id;SY=null;document.body.classList.remove('au');$('auth').hidden=true;
loadSY().then(readStore).then(function(r){state=norm(r.v);if(r.legacy)save();start()}).catch(function(){state=norm(null);start();setInd('error');toast('No se pudo leer el almacenamiento. Los cambios de esta sesión podrían no conservarse.')})}
function boot(){var p=window.PublicKeyCredential&&PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable&&window.isSecureContext?PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(function(){return false}):Promise.resolve(false);
Promise.all([loadAccts(),p]).then(function(r){ACCTS=r[0];FPOK=!!r[1];var id=sess(),a=ACCTS.find(function(x){return x.id===id});if(a){if(FPOK&&!(a.cred&&a.pk)&&!fpSkipped()){AUP=a;authV('fp')}else enter(a)}else authV(ACCTS.length?'in':'up')})}
/* ===== Cuerpo: mapa muscular y miniaturas ===== */
/* Las zonas están dibujadas para la mitad derecha del cuerpo; la izquierda se refleja. */
var BZ={f:{
pecho:'M62 41C70 40 80 42 88 48C90 57 86 65 80 69C74 71 66 69 62 65Z',
hombro:'M90 43C98 41 105 46 106 55C106 61 103 65 99 67C95 61 91 55 89 48Z',
biceps:'M99 69C104 67 108 71 108 79L106 91C102 93 98 91 97 87C96 80 96 73 99 69Z',
abdomen:'M62 73H80C82 85 82 97 80 109C74 113 66 113 62 113Z',
cuadriceps:'M63 128C72 126 82 128 87 132C89 148 86 164 81 176C76 178 68 178 63 174C61 156 61 140 63 128Z',
pantorrilla:'M65 186C71 184 77 184 80 188C80 200 77 214 73 226C70 227 67 224 66 218C64 206 64 194 65 186Z'},
b:{
espalda:'M62 37C72 39 86 43 94 49C96 59 92 71 86 83C80 95 72 103 62 107Z',
hombro:'M90 43C98 41 105 46 106 55C106 61 103 65 99 67C95 61 91 55 89 48Z',
triceps:'M99 69C104 67 108 71 108 79L106 91C102 93 98 91 97 87C96 80 96 73 99 69Z',
gluteo:'M62 110C72 108 84 112 87 122C88 132 80 140 70 140C64 140 62 138 62 136Z',
femoral:'M63 143C72 143 84 143 86 147C87 159 85 169 81 178C75 180 68 180 63 176C61 164 61 152 63 143Z',
pantorrilla:'M64 184C71 182 78 184 81 190C82 204 78 218 74 228C70 230 67 226 66 220C63 208 62 194 64 184Z'}};
var BB=['M60 35C72 35 88 39 98 45C101 53 97 63 91 71C89 83 87 99 88 111C89 119 89 124 87 128H60Z',
'M96 43C104 43 110 49 109 59L107 91C106 95 98 95 96 91L92 61Z',
'M97 93C103 93 108 94 108 97L111 133C111 137 104 139 102 137L96 99Z',
'M101 137C106 137 112 137 112 141L113 151C113 155 108 157 106 153L100 143Z',
'M60 123H88C91 139 88 163 82 177C78 181 66 181 61 177Z',
'M63 179C70 177 78 177 81 181C82 197 78 213 74 229H66C63 215 62 195 63 179Z',
'M65 229H75L78 239C78 242 66 242 62 240Z'];
/* zonas extra solo para miniaturas: abductores = lado externo de cadera y muslo (vista frontal) */
var BZX={f:{abd:'M79 105C84 104.5 88 109 88 116C88.3 122 87.6 127 88 132C88.2 147 86.6 158 83 167C81.5 170 80 172 78.5 172.5C80.5 160 81.2 146 79.6 133C78.4 123 77.2 113 79 105Z'}},BABD=[8,92,104];
var BZL={f:'M64 46C72 45 81 47 87 51M64 54C73 53 82 55 88 58M64 62C71 62 79 63 84 65M94 46C98 48 102 53 103 60M99 72C102 77 103 84 101 90M62 85H80M62 97H80M72 73V111M69 132C70 146 69 160 67 172M79 134C81 148 80 162 77 174M66 190C69 200 71 212 71 222',b:'M62 43C71 48 81 54 89 61M62 59C70 63 80 67 86 74M62 77C69 80 76 84 80 91M94 46C98 49 100 55 99 62M101 72C104 78 104 86 102 91M67 116C73 114 80 116 84 121M68 146V177M77 146C79 157 78 168 76 178M68 188C71 199 72 211 70 223'};
var BDET={f:'M62 83H80M62 93H80M62 103H80M72 41V65',b:'M60 40V108M62 60C70 64 80 66 90 62M62 78C70 82 78 82 86 78M75 143V176M64 160C70 158 78 158 84 160'};
var BPOS={f:{pecho:[60,56],hombro:[98,51],biceps:[103,80],abdomen:[60,93],cuadriceps:[60,152],pantorrilla:[60,206]},b:{espalda:[60,70],hombro:[98,51],triceps:[103,80],gluteo:[60,125],femoral:[60,162],pantorrilla:[60,206]}};
/* recorte cuadrado [x, y, lado] de cada músculo para las miniaturas, y vista donde se ve mejor */
var BCROP={pecho:[8,26,104],hombro:[8,22,104],biceps:[6,34,108],abdomen:[8,54,104],cuadriceps:[8,104,104],espalda:[8,26,104],triceps:[6,34,108],gluteo:[8,90,104],femoral:[8,106,104],pantorrilla:[8,140,104]};
var BVIEW={pecho:'f',hombro:'f',biceps:'f',abdomen:'f',cuadriceps:'f',espalda:'b',triceps:'b',gluteo:'b',femoral:'b',pantorrilla:'b'};
function bMir(h){return h+'<g transform="matrix(-1 0 0 1 120 0)">'+h+'</g>'}
function bBase(){return bMir(BB.map(function(d){return'<path d="'+d+'"/>'}).join(''))}
function bHead(){return'<ellipse class="bh" cx="60" cy="16" rx="9.2" ry="11.2"/><path class="bh" d="M54.5 26L55.5 38H64.5L65.5 26Z"/>'}
function bDet(v){return'<path class="bdt" d="'+BDET[v]+'"/><g transform="matrix(-1 0 0 1 120 0)"><path class="bdt" d="'+BDET[v]+'"/></g>'}
/* símbolo reutilizable: cada zona toma su color de la variable --f-<músculo> */
function bSym(v){var z=BZ[v],x=BZX[v],k,h='',s='';for(k in z){h+='<path class="sz" style="fill:var(--f-'+k+',var(--f0))" d="'+z[k]+'"/>';s+='<path d="'+z[k]+'"/>'}if(x)for(k in x){h+='<path class="sz" style="fill:var(--f-'+k+',var(--f0))" d="'+x[k]+'"/>';s+='<path d="'+x[k]+'"/>'}
return'<symbol id="bd'+v+'" viewBox="0 0 120 244"><g class="bb">'+bBase()+'</g><g class="bzn">'+bMir(h)+'</g><g class="bzs">'+bMir(s)+'</g><g class="bzl">'+bMir('<path d="'+BZL[v]+'"/>')+'</g>'+bDet(v)+bHead()+'</symbol>'}
function bInit(){if($('bdefs'))return;document.body.insertAdjacentHTML('afterbegin','<svg id="bdefs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id=\"bbg\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#262c38\"/><stop offset=\".5\" stop-color=\"#1c2028\"/><stop offset=\"1\" stop-color=\"#13161c\"/></linearGradient><linearGradient id=\"zsh\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".45\"/><stop offset=\".5\" stop-color=\"#fff\" stop-opacity=\".02\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".4\"/></linearGradient>'+bSym('f')+bSym('b')+'</defs></svg>')}
/* en qué vista se ve mejor un ejercicio (los de deltoide posterior, por detrás) */
function exView(m,name){return m==='hombro'&&/pajaros|posterior|face pull/.test(mkN(name||''))?'b':BVIEW[m]}
/* miniatura cuadrada con un músculo encendido */
var BSEC={};
function bSec(m,name){var k=name+'|'+m;if(BSEC[k])return BSEC[k];var o=[];String(refOf(name).m||'').split('·').forEach(function(t){t=mkN(t).trim();var z=/^pecho/.test(t)?'pecho':/^hombro/.test(t)?'hombro':/^triceps/.test(t)?'triceps':/^biceps/.test(t)?'biceps':/^espalda/.test(t)?'espalda':/^cuadriceps/.test(t)?'cuadriceps':/^gluteo/.test(t)?'gluteo':/^femoral/.test(t)?'femoral':/^pantorrilla/.test(t)?'pantorrilla':/^abdomen/.test(t)?'abdomen':'';if(z&&z!==m&&o.indexOf(z)<0)o.push(z)});return BSEC[k]=o}
function bThumb(m,name,cls){var ab=/abductor/.test(mkN(name||'')),c=ab?BABD:BCROP[m];if(ab)m='abd';if(!c)return'<span class="bth bgn'+(cls?' '+cls:'')+'" aria-hidden="true">'+ic('dumb')+'</span>';
return'<svg class="bth'+(cls?' '+cls:'')+'" viewBox="'+c[0]+' '+c[1]+' '+c[2]+' '+c[2]+'" aria-hidden="true" focusable="false"><use href="#bd'+(ab?'f':exView(m,name))+'" width="120" height="244" style="'+(ab?[]:bSec(m,name)).map(function(z){return'--f-'+z+':var(--lit2)'}).join(';')+';--f-'+m+':var(--lit)"/></svg>'}
/* los dos cuerpos pequeños con varios músculos encendidos (plantillas) */
function bMini(set){var st='',k;for(k in set)st+='--f-'+k+':var(--lit);';return'<svg class="bmini" viewBox="0 0 250 244" aria-hidden="true" focusable="false"><use href="#bdf" width="120" height="244" style="'+st+'"/><use href="#bdb" x="130" width="120" height="244" style="'+st+'"/></svg>'}
/* estado de una zona según cuántos ejercicios tiene respecto al máximo recomendado */
function zst(n,mx){return!n?'z0':n>mx?'zw':n>=mx?'z3':n/mx<.5?'z1':'z2'}
function zpath(k,d,st,sel,hid){return'<path class="mz '+st+(sel?' sel':'')+'" data-a="mk-z" data-m="'+k+'"'+(hid?' aria-hidden="true"':' role="button" tabindex="0" aria-pressed="'+!!sel+'" aria-label="'+esc(mkLab(k))+'"')+' d="'+d+'"/>'}
/* mapa interactivo: frente y espalda */
function bMap(cnt,R,sel){var o='';
['f','b'].forEach(function(v,vi){var z=BZ[v],a='',b='',bd='',k,n;
for(k in z){n=cnt[k]||0;a+=zpath(k,z[k],zst(n,R.m),sel===k,v==='b'&&(k==='hombro'||k==='pantorrilla'));b+=zpath(k,z[k],zst(n,R.m),sel===k,true)}
for(k in BPOS[v]){n=cnt[k]||0;bd+='<g class="mzb'+(n?' on':'')+(n>R.m?' w':'')+'" data-m="'+k+'" transform="translate('+BPOS[v][k][0]+' '+BPOS[v][k][1]+')"><g class="mzp"><circle r="7.4"/><text y="3.4">'+n+'</text></g></g>'}
o+='<g transform="translate('+(vi*130)+' 0)"><g class="bb">'+bBase()+'</g><g class="bzn">'+a+'<g transform="matrix(-1 0 0 1 120 0)">'+b+'</g></g>'+bDet(v)+bHead()+bd+'</g>'});
return'<svg class="bmap'+(sel?' hs':'')+'" viewBox="0 0 250 244" role="group" aria-label="Mapa muscular: frente y espalda">'+o+'</svg>'}

/* ===== Crear mi rutina ===== */
var MKU=[['pecho','Pecho'],['espalda','Espalda'],['hombro','Hombro'],['biceps','Bíceps'],['triceps','Tríceps'],['cuadriceps','Cuádriceps'],['femoral','Femoral'],['gluteo','Glúteo'],['pantorrilla','Pantorrilla'],['abdomen','Abdomen']],MKC=[],MKL=[],mkF='all',mkQ='',MKS=null,MKD=-1,MKX='',mkCM='',
MKT=[['Principiante','Máquinas fáciles para empezar',['Prensa de piernas','Jalón al pecho','Peck deck','Elevaciones laterales','Máquina de femoral','Crunch abdominal']],
['Full body','Todo el cuerpo en una sesión',['Press inclinado','Jalón al pecho','Patrón de sentadilla','Máquina de femoral','Elevaciones laterales','Curl de bíceps','Extensión de tríceps']],
['Empuje','Pecho, hombro y tríceps',['Press inclinado','Press plano','Elevaciones laterales','Press militar con barra','Extensión de tríceps','JM press']],
['Tirón','Espalda, bíceps y hombro posterior',['Jalón al pecho','Remo T','Pájaros (deltoide posterior)','Curl de bíceps','Curl predicador']],
['Pierna','Piernas, glúteo y abdomen',['Patrón de sentadilla','Extensión de cuádriceps','Máquina de femoral','Hip thrust en máquina','Máquina de tríceps sural','Crunch abdominal']]];
('pecho|Press inclinado,Press plano,Press inclinado con mancuernas,Press plano con mancuernas,Peck deck,Cruce de poleas,Aperturas con mancuernas;espalda|Remo T,Jalón al pecho,Jalón agarre neutro,Remo,Remo con mancuerna,Remo en polea baja,Dominadas,Pullover en polea;hombro|Elevaciones laterales,Press militar con barra,Press de hombro con mancuernas,Pájaros (deltoide posterior),Face pull;biceps|Curl de bíceps,Curl predicador,Curl martillo,Curl inclinado,Curl en polea;triceps|Extensión de tríceps,JM press,Press francés,Tríceps en polea,Fondos,Fondos en banco;cuadriceps|Patrón de sentadilla,Prensa de piernas,Extensión de cuádriceps,Sentadilla búlgara,Sentadilla hack,Zancadas;femoral|Máquina de femoral,Peso muerto rumano,Curl femoral sentado;gluteo|Hip thrust en máquina,Abductores,Patada de glúteo en polea,Puente de glúteo;pantorrilla|Máquina de tríceps sural,Pantorrilla sentado;abdomen|Crunch abdominal,Elevación de pierna,Crunch en polea,Plancha').split(';').forEach(function(g){var p=g.split('|');p[1].split(',').forEach(function(n){MKC.push([n,p[0]])})});
MKC.forEach(function(x,i){MKL[i]=refOf(x[0]).l});
/* músculo de un ejercicio: el guardado, el del catálogo o uno deducido del nombre */
var MUR=[[/sural|pantorrilla|gemelo/,'pantorrilla'],[/femoral|peso muerto/,'femoral'],[/fondos|tricep|jm press|frances/,'triceps'],[/curl|bicep|predicador|martillo/,'biceps'],[/peck|cruce|apertura|press (inclinado|plano)|pecho/,'pecho'],[/remo|jalon|dominada|pullover|espalda/,'espalda'],[/elevaciones laterales|militar|hombro|posterior|pajaros|face pull/,'hombro'],[/abductor|hip thrust|gluteo|patada|puente/,'gluteo'],[/crunch|elevacion de pierna|plancha|abdom/,'abdomen'],[/sentadilla|prensa|cuadriceps|zancada|bulgara|hack/,'cuadriceps']];
function muOf(x){var m=x&&x.mu,q,i;if(m&&BCROP[m])return m;q=mkN(x&&x.name!==undefined?x.name:x);for(i=0;i<MKC.length;i++)if(mkN(MKC[i][0])===q)return MKC[i][1];for(i=0;i<MUR.length;i++)if(MUR[i][0].test(q))return MUR[i][1];return''}
function rmo(){try{return!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){return false}}
function mkClean(v){return String(v==null?'':v).replace(/[<>&"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,30)}
function mkLab(k){for(var i=0;i<MKU.length;i++)if(MKU[i][0]===k)return MKU[i][1];return'Otro'}
function mkN(s){return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function mkRec(){var a=state.x.mine.l==='a';return{a:a,s:a?2:3,m:a?2:3,i:a?'RIR 1':'Al fallo',n:a?'Haz tus 2 series con intensidad: termina en RIR 1 o al fallo.':'Llega al fallo en todas tus series. Al empezar casi siempre sobran repeticiones sin que lo notes, así que el fallo es la guía más segura.'}}
function mkBlank(n){var a=[];while(n-->0)a.push({});return a}
function mkFit(x,n){while(x.sets.length<n){var q=x.sets[x.sets.length-1]||{};x.sets.push({w:q.w||'',r:q.r||'',d:false})}while(x.sets.length>n&&x.sets.length>1)x.sets.pop()}
function mkHas(n){n=mkN(n);return state.routine.mine.some(function(e){return mkN(e.name)===n})}
function mkAdd(n,mu){var x=normEx({id:'m-'+uid(),name:n,rest:180,mu:mu||'otro',sets:mkBlank(mkRec().s)});state.routine.mine.push(x);return x}
function mkCnt(){var c={};state.routine.mine.forEach(function(e){var k=muOf(e)||'otro';c[k]=(c[k]||0)+1});return c}
function mkTot(){var l=state.routine.mine,s=0,t=0;l.forEach(function(e){s+=e.sets.length;t+=e.sets.length*(e.rest+45)});return{n:l.length,s:s,m:Math.round(t/60)}}
function lvB(L,big){return'<span class="lvb l'+L+(big?' big':'')+'"><i></i><i></i><i></i><em>'+LV[L]+'</em></span>'}
function nFmt(n,a,b){return n+' '+(n===1?a:b)}

/* ---------- nivel ---------- */
function mkLvH(){var a=state.x.mine.l==='a';return['p','a'].map(function(k){var P=k==='p',on=(a?'a':'p')===k;return'<button type="button" class="mklv'+(on?' on':'')+'" data-a="mk-lv" data-v="'+k+'" aria-pressed="'+on+'"><span class="mkli" aria-hidden="true">'+(P?'🌱':'🔥')+'</span><b>'+(P?'Principiante':'Avanzado')+'</b><small>'+(P?'3 series · al fallo':'2 series · RIR 1')+'</small><span class="mkrd" aria-hidden="true">'+ic('check')+'</span></button>'}).join('')}
function mkLvS(R){return'<div><b class="tn">'+R.s+'</b><span>series por ejercicio</span></div><div><b>'+R.i+'</b><span>intensidad</span></div><div><b>6–10</b><span>repeticiones</span></div>'}
function mkTipH(R){return'💡 '+R.n+' Máximo '+R.m+' ejercicios por músculo y unos 3 minutos de descanso entre series.'}
function mkLvPaint(){var R=mkRec(),a=$('mk-lvc'),b=$('mk-lvs'),c=$('mk-tip'),d=$('mk-fl');if(a)a.innerHTML=mkLvH();if(b)b.innerHTML=mkLvS(R);if(c)c.textContent=mkTipH(R);if(d)d.hidden=R.a}

/* ---------- plantillas ---------- */
function mkTplSet(t){var s={};t[2].forEach(function(nm){var c=MKC.filter(function(q){return q[0]===nm})[0];if(c)s[c[1]]=1});return s}
function mkTplH(){return MKT.map(function(t,i){var have=t[2].filter(function(n){return mkHas(n)}).length,all=have===t[2].length;
return'<button type="button" class="mktpl'+(all?' on':'')+'" data-a="mk-tpl" data-i="'+i+'"><span class="mktb">'+bMini(mkTplSet(t))+'</span><b>'+esc(t[0])+'</b><small>'+esc(t[1])+'</small><span class="mktc">'+(all?ic('check')+'Añadida':have?have+' de '+t[2].length+' añadidos':'+ '+nFmt(t[2].length,'ejercicio','ejercicios'))+'</span></button>'}).join('')}

/* ---------- catálogo ---------- */
function mkVis(){var q=mkN(mkQ.trim()),a=[];MKC.forEach(function(x,i){if(mkF==='easy'?MKL[i]!==1:(mkF!=='all'&&x[1]!==mkF))return;if(q&&mkN(x[0]).indexOf(q)<0&&mkN(mkLab(x[1])).indexOf(q)<0)return;a.push(i)});return a}
function mkCardH(i){var x=MKC[i],L=MKL[i],on=mkHas(x[0]);
return'<div class="mkcard'+(on?' on':'')+' l'+L+'" data-i="'+i+'"><button type="button" class="mkopen" data-a="mk-i" data-i="'+i+'" aria-label="Ver cómo se hace: '+esc(x[0])+'"><span class="mkth">'+bThumb(x[1],x[0])+'</span><span class="mkbd"><b>'+esc(x[0])+'</b><small>'+esc(mkLab(x[1]))+'</small>'+lvB(L)+'</span></button><button type="button" class="mkadd" data-a="mk-t" data-i="'+i+'" aria-pressed="'+on+'" aria-label="'+(on?'Quitar ':'Añadir ')+esc(x[0])+(on?' de':' a')+' mi rutina">'+ic(on?'check':'plus')+'</button></div>'}
function mkGH(k,cnt,R,n){var c=cnt[k]||0;return'<div class="mkgh"><b>'+esc(mkLab(k))+'</b><span class="mkgn">'+nFmt(n,'ejercicio','ejercicios')+'</span><span class="mkgc'+(c>R.m?' w':c===R.m?' f':'')+'" data-m="'+k+'" title="Elegidos de máximo recomendado">'+c+'/'+R.m+'</span></div>'}
function mkCatH(){var v=mkVis(),q=mkQ.trim(),h='',R=mkRec(),cnt=mkCnt();
if(!v.length)return'<div class="mkem"><b>Sin resultados</b><span>'+(q?'No hay ningún ejercicio llamado «'+esc(q)+'».':'No hay ejercicios con este filtro.')+'</span>'+(q?'<button type="button" class="b" data-a="mk-new">'+ic('plus')+'Crear «'+esc(q.slice(0,24))+'»</button>':'<button type="button" class="b g" data-a="mk-f" data-v="all">Ver todos</button>')+'</div>';
if(mkF==='all'&&!q)MKU.forEach(function(u){var ix=v.filter(function(i){return MKC[i][1]===u[0]});if(ix.length)h+=mkGH(u[0],cnt,R,ix.length)+'<div class="mkg">'+ix.map(mkCardH).join('')+'</div>'});
else h=(BCROP[mkF]?mkGH(mkF,cnt,R,v.length):'<p class="mkrc">'+nFmt(v.length,'ejercicio','ejercicios')+(mkF==='easy'?' fáciles':'')+'</p>')+'<div class="mkg">'+v.map(mkCardH).join('')+'</div>';
return h}
function mkChipsH(){var cnt=mkCnt();return[['all','Todos'],['easy','Fáciles']].concat(MKU).map(function(t){var on=mkF===t[0],n=cnt[t[0]]||0;return'<button type="button" class="mkc'+(on?' on':'')+'" data-a="mk-f" data-v="'+t[0]+'" aria-pressed="'+on+'">'+t[1]+(n?'<i class="mkcn">'+n+'</i>':'')+'</button>'}).join('')}
function mkCmH(){return MKU.concat([['otro','Otro']]).map(function(t){var on=mkCM===t[0];return'<button type="button" class="mkc'+(on?' on':'')+'" data-a="mk-cm" data-v="'+t[0]+'" aria-pressed="'+on+'">'+t[1]+'</button>'}).join('')}
function mkStH(){var T=mkTot();return'<div><b class="tn">'+T.n+'</b><span>ejercicios</span></div><div><b class="tn">'+T.s+'</b><span>series</span></div><div><b class="tn">'+(T.n?'~'+T.m:'—')+'</b><span>minutos</span></div>'}

/* ---------- página ---------- */
function crearV(){var m=state.x.mine,R=mkRec(),cnt=mkCnt(),sel=BCROP[mkF]?mkF:'';
return'<section class="v mkv" data-day="mine"><div class="mkhead">'+PLT+'<a class="back" href="#inicio" aria-label="Volver al inicio">'+ic('left')+'</a><div class="mkht"><h1>Crear mi rutina</h1><p>Elige tu nivel, toca los músculos y arma tu entreno.</p></div></div>'+
'<div class="c pn2"><label class="fld"><span>Nombre de tu rutina</span><span class="mkin">'+ic('pen')+'<input class="ai" id="mk-n" type="text" maxlength="30" autocomplete="off" placeholder="Mi rutina" value="'+esc(m.n==='Mi rutina'?'':m.n)+'"></span></label></div>'+
'<p class="tip">💡 <b>Ningún ejercicio es malo, pero sí hay unos mucho mejores que otros</b>, y depende de tu objetivo. Los recomendados están enfocados en hipertrofia.</p><div class="c pn2"><div><b class="stt"><i>1</i>¿Cuál es tu nivel?</b><p class="mut" style="font-size:14px">Ajusta las series y la intensidad recomendadas.</p></div><div class="two" id="mk-lvc">'+mkLvH()+'</div><div class="stats" id="mk-lvs">'+mkLvS(R)+'</div><p class="tip" id="mk-tip">'+esc(mkTipH(R))+'</p>'+
'<details class="fl" id="mk-fl"'+(R.a?' hidden':'')+'><summary>¿Qué es el fallo?'+ic('chev')+'</summary><ol><li>Haz cada repetición lenta y controlada.</li><li>Sigue hasta que la siguiente repetición no suba aunque lo intentes con buena técnica.</li><li>Si todavía puedes hacer una más, no has llegado: continúa.</li></ol></details></div>'+
'<div class="c pn2"><div><b class="stt"><i>2</i>Empieza con una plantilla</b><p class="mut" style="font-size:14px">Opcional. Se suman a lo que ya tienes, sin borrar nada.</p></div><div class="mktp" id="mk-tpl">'+mkTplH()+'</div></div>'+
'<div class="c pn2" id="mk-cat"><div><b class="stt"><i>3</i>Elige tus ejercicios</b><p class="mut" style="font-size:14px">Toca un músculo del mapa para filtrar. Toca <b style="color:var(--fg)">+</b> para añadir y la tarjeta para ver cómo se hace.</p></div>'+
'<div class="mkmapw" id="mk-map">'+bMap(cnt,R,sel)+'</div><div class="mkml" aria-hidden="true"><span>Frente</span><span>Espalda</span></div>'+
'<p class="mkleg" aria-hidden="true"><span><i class="g0"></i>Sin ejercicios</span><span><i class="g2"></i>Con ejercicios</span><span><i class="gw"></i>Te pasaste</span></p>'+
'<div class="stats" id="mk-st">'+mkStH()+'</div><button class="b g w" type="button" data-a="mk-open" id="mk-ob">'+ic('hist')+'Ver y ordenar mi rutina</button>'+
'<div id="mk-flt" class="mkflt"><div class="mkf" id="mk-chips">'+mkChipsH()+'</div><div class="mksr">'+ic('search')+'<input class="ai" id="mk-q" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" maxlength="40" placeholder="Buscar ejercicio o músculo…" aria-label="Buscar ejercicio" value="'+esc(mkQ)+'"><button type="button" class="mkqx" data-a="mk-qx" aria-label="Borrar búsqueda"'+(mkQ?'':' hidden')+'>'+ic('x')+'</button></div></div>'+
'<div id="mk-list" aria-live="polite">'+mkCatH()+'</div></div>'+
'<form class="c pn2" id="mkForm" autocomplete="off"><b>¿No está? Crea el tuyo</b><input class="ai" id="mk-cn" type="text" maxlength="60" placeholder="Nombre del ejercicio" aria-label="Nombre del ejercicio"><div><p class="mut" style="font-size:14px;margin-bottom:8px">¿Qué músculo trabaja?</p><div class="mkf" id="mk-cmu">'+mkCmH()+'</div></div><button class="b w" type="submit">'+ic('plus')+'Añadir a mi rutina</button></form></section>'}
function mineBar(){var R=mkRec();return'<div class="c pn2 mkb"><div class="row" style="align-items:center"><div><b>'+esc(DAYS.mine)+'</b><p class="mut" style="font-size:14px">'+(R.a?'Avanzado':'Principiante')+' · '+R.s+' series · '+R.i+' · <span class="nw">6–10 reps</span></p></div><a class="b g" href="#crear">'+ic('gear')+'Editar</a></div>'+(R.a?'':'<p class="tip">💡 Termina cada serie al fallo: sigue hasta que no puedas hacer otra repetición con buena técnica.</p>')+'</div>'}
function mineCard(){var l=state.routine.mine,g=ic('star').replace('class="i"','class="i gh"');
if(!l.length)return'<a class="c dc mkcta" data-day="mine" href="#crear">'+g+'<h2>Crea tu rutina</h2><p class="mut">Elige ejercicios con series e intensidad recomendadas</p><span class="mkplus" aria-hidden="true">'+ic('plus')+'</span></a>';
var x=ds('mine'),dt='',j;for(j=0;j<x.n&&j<14;j++)dt+='<i'+(j<x.f?' class="on"':'')+'></i>';
return'<button class="c dc" data-a="go" data-day="mine">'+g+'<h2>'+esc(DAYS.mine)+'</h2><p class="mut tn">'+x.n+' ejercicios · '+x.d+'/'+x.t+' series</p><span class="dts" aria-hidden="true">'+dt+'</span>'+ring(x.p,84)+'</button>'}

/* ---------- hoja «Mi rutina» ---------- */
function mkRowH(e,i,R){var m=muOf(e);return'<div class="mkr'+(MKX&&MKX===e.id?' drop':'')+'" data-i="'+i+'" data-id="'+esc(e.id)+'"><button type="button" class="mkh" data-a="mk-drag" aria-label="Mover '+esc(e.name)+'. Arrastra, o usa las flechas arriba y abajo">'+ic('grip')+'</button><span class="mkrt">'+bThumb(m,e.name)+'</span><span class="mkn"><b>'+esc(e.name)+'</b><small>'+esc(m?mkLab(m):'Otro')+' · '+(e.sets.length===R.s?'series recomendadas':'recomendado: '+R.s)+'</small></span><button type="button" class="x" data-a="mk-rm" aria-label="Quitar '+esc(e.name)+'">'+ic('x')+'</button>'+
'<span class="mkst"><button type="button" data-a="mk-sd" aria-label="Quitar una serie de '+esc(e.name)+'">'+ic('minus')+'</button><b class="tn">'+e.sets.length+'</b><small>series</small><button type="button" data-a="mk-su" aria-label="Añadir una serie a '+esc(e.name)+'">'+ic('plus')+'</button></span></div>'}
function mkSheetTop(){var T=mkTot(),R=mkRec(),cnt=mkCnt(),ch='',over=[];
Object.keys(cnt).forEach(function(k){var bad=cnt[k]>R.m;if(bad)over.push(mkLab(k));ch+='<span class="mkc'+(bad?' warn':'')+'">'+esc(mkLab(k))+' '+cnt[k]+'/'+R.m+'</span>'});
return'<div class="stats">'+mkStH()+'</div>'+(ch?'<div class="mkch">'+ch+'</div>':'')+(over.length?'<p class="tip">⚠️ Pasas el máximo recomendado ('+R.m+') en '+esc(over.join(', '))+'. Más ejercicios por músculo no siempre dan mejores resultados.</p>':'')}
function mkListH(){var l=state.routine.mine,R=mkRec();return l.length?l.map(function(e,i){return mkRowH(e,i,R)}).join(''):'<div class="mkem"><b>Todavía está vacía</b><span>Toca el <b>+</b> de un ejercicio o empieza con una plantilla.</span></div>'}
function mkSheetH(){return'<header><h2>'+esc(DAYS.mine)+'</h2><button class="ib" type="button" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header><div id="mks-top" class="mkst0">'+mkSheetTop()+'</div><p class="mut mkhint">Arrastra <span class="mkgi" aria-hidden="true">'+ic('grip')+'</span> para cambiar el orden.</p><div class="mkrl" id="mks-list">'+mkListH()+'</div><div class="two"><button class="b g" type="button" data-a="mk-rec">'+ic('check')+'Aplicar recomendado</button><button class="b" type="button" data-a="mk-go">'+ic('play')+'Entrenar</button></div><button class="lk" type="button" data-a="mk-clr">Vaciar rutina</button>'}
function mkSheetPaint(){var a=$('mks-top'),b=$('mks-list'),sc=$('dlgB').scrollTop;if(MKS!=='r'||!a||!b)return;a.innerHTML=mkSheetTop();b.innerHTML=mkListH();$('dlgB').scrollTop=sc;if(MKX){var r=b.querySelector('.mkr.drop');if(r)setTimeout(function(){r.classList.remove('drop')},900);MKX=''}}
function mkSheetOpen(){var d=$('dlgB');MKS='r';d.className='pn mks';d.innerHTML=mkSheetH();$('dlg').hidden=false;var c=d.querySelector('.ib');if(c)c.focus({preventScroll:true})}

/* ---------- hoja de detalle de un ejercicio ---------- */
function mkDetH(i){var x=MKC[i],r=refOf(x[0]),L=MKL[i],on=mkHas(x[0]),R=mkRec(),v=mkVis(),p=v.indexOf(i),st=r.h.replace(/([.!?])\s+/g,'$1|').split('|').filter(Boolean);
return'<header><h2 class="mkdt">'+esc(x[0])+'</h2><button class="ib" type="button" data-a="dno" aria-label="Cerrar">'+ic('x')+'</button></header>'+
'<div class="mkdh"><div class="mkdf">'+bThumb(x[1],x[0],'big')+'</div><div class="mkdi"><span class="mkmu">'+esc(mkLab(x[1]))+'</span>'+lvB(L,1)+'<p>'+R.s+' series · 6–10 reps<br>3 min de descanso</p></div></div>'+
'<div class="mkdb"><section><h3>Trabaja</h3><p>'+esc(r.m||mkLab(x[1]))+'</p></section><section><h3>Para qué sirve</h3><p>'+esc(r.d)+'</p></section><section><h3>Cómo hacerlo</h3><ol class="mkdo">'+st.map(function(s){return'<li>'+esc(s)+'</li>'}).join('')+'</ol></section>'+(L===3&&!R.a?'<p class="tip">Es un ejercicio técnico: empieza con poco peso o prueba antes una versión en máquina.</p>':'')+'</div>'+
'<div class="mkdn"><button type="button" class="ib" data-a="mk-dp" aria-label="Ejercicio anterior"'+(p>0?'':' disabled')+'>'+ic('left')+'</button><button type="button" class="b'+(on?' g':'')+' mkdt2" data-a="mk-dt" aria-pressed="'+on+'">'+ic(on?'check':'plus')+(on?'En tu rutina · Quitar':'Añadir a mi rutina')+'</button><button type="button" class="ib" data-a="mk-dx" aria-label="Ejercicio siguiente"'+(p>-1&&p<v.length-1?'':' disabled')+'>'+ic('arrow')+'</button></div>'+
'<p class="mut mkhint">'+(p>-1?(p+1)+' de '+v.length+' en esta lista':'')+'</p>'}
function mkDetail(i){var d=$('dlgB');MKS='d';MKD=i;d.className='pn mks';d.innerHTML=mkDetH(i);$('dlg').hidden=false;var c=d.querySelector('.ib');if(c)c.focus({preventScroll:true})}
function mkDetNav(dir){var v=mkVis(),p=v.indexOf(MKD),n=p+dir;if(p<0||n<0||n>=v.length)return;MKD=v[n];var d=$('dlgB');d.innerHTML=mkDetH(MKD);d.scrollTop=0;var f=d.querySelector('.mkdn .ib:not([disabled])');hap(8)}

/* ---------- sincronizar todo lo que depende de la rutina ---------- */
function mkBarSync(){var b=$('mkbar');if(!b||!state)return;var T=mkTot(),on=cur==='crear'&&T.n>0,n=b.querySelector('.mkbn'),s=b.querySelector('.mkbs'),was=n&&n.textContent;
if(n&&n.textContent!==String(T.n)){n.textContent=T.n;if(was&&!rmo()&&on){n.classList.remove('bump');void n.offsetWidth;n.classList.add('bump')}}
if(s)s.textContent=nFmt(T.s,'serie','series')+' · ~'+T.m+' min';var t=b.querySelector('.mkbt');if(t)t.textContent=DAYS.mine;
b.classList.toggle('on',on);b.setAttribute('aria-hidden',on?'false':'true');b.querySelectorAll('button').forEach(function(x){x.tabIndex=on?0:-1})}
function mkRefresh(){if(!state)return;var R=mkRec(),cnt=mkCnt(),sel=BCROP[mkF]?mkF:'',q;
app.querySelectorAll('.mkcard').forEach(function(c){var x=MKC[+c.dataset.i],on=mkHas(x[0]);if(c.classList.contains('on')===on)return;c.classList.toggle('on',on);var b=c.querySelector('.mkadd');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',(on?'Quitar ':'Añadir ')+x[0]+(on?' de':' a')+' mi rutina');b.innerHTML=ic(on?'check':'plus')});
app.querySelectorAll('#mk-map .mz').forEach(function(p){var k=p.dataset.m,n=cnt[k]||0;p.setAttribute('class','mz '+zst(n,R.m)+(sel===k?' sel':''));if(p.hasAttribute('aria-label')){p.setAttribute('aria-label',mkLab(k)+': '+n+' de '+R.m+' ejercicios');p.setAttribute('aria-pressed',sel===k)}});
app.querySelectorAll('#mk-map .mzb').forEach(function(g){var k=g.dataset.m,n=cnt[k]||0,t=g.querySelector('text');g.classList.toggle('on',n>0);g.classList.toggle('w',n>R.m);if(t&&t.textContent!==String(n)){t.textContent=n;if(!rmo()&&n){var p=g.firstChild;p.classList.remove('bump');void p.getBoundingClientRect();p.classList.add('bump')}}});
q=app.querySelector('.bmap');if(q)q.setAttribute('class','bmap'+(sel?' hs':''));
app.querySelectorAll('.mkgc').forEach(function(g){var c=cnt[g.dataset.m]||0;g.textContent=c+'/'+R.m;g.classList.toggle('w',c>R.m);g.classList.toggle('f',c===R.m)});
app.querySelectorAll('#mk-chips .mkc').forEach(function(c){var n=cnt[c.dataset.v]||0,i=c.querySelector('.mkcn');if(n){if(!i){i=document.createElement('i');i.className='mkcn';c.appendChild(i)}i.textContent=n}else if(i)i.remove()});
q=$('mk-st');if(q)q.innerHTML=mkStH();q=$('mk-tpl');if(q){var sx=q.scrollLeft;q.innerHTML=mkTplH();q.scrollLeft=sx}
mkBarSync();
if(MKS==='r')mkSheetPaint();
if(MKS==='d'&&MKD>-1){var b=document.querySelector('.mkdt2');if(b){var on=mkHas(MKC[MKD][0]);b.classList.toggle('g',!on);b.setAttribute('aria-pressed',on);b.innerHTML=ic(on?'check':'plus')+(on?'En tu rutina · Quitar':'Añadir a mi rutina')}}}
function mkFilt(){var box=$('mk-chips');app.querySelectorAll('#mk-chips .mkc').forEach(function(c){var on=c.dataset.v===mkF;c.classList.toggle('on',on);c.setAttribute('aria-pressed',on);if(on&&box)box.scrollTo({left:Math.max(0,c.offsetLeft-box.clientWidth/2+c.offsetWidth/2),behavior:rmo()?'auto':'smooth'})});
var l=$('mk-list');if(l)l.innerHTML=mkCatH();mkRefresh()}
function mkUndo(u){var o=JSON.parse(u);state.routine=o.r;state.session=o.s;state.last=o.l;save();if(cur==='crear')mkRefresh();else route(true)}
function mkToggle(i,btn){var x=MKC[i],l=state.routine.mine,u=snap(),k,R=mkRec();if(!x)return;
if(mkHas(x[0])){k=mkN(x[0]);state.routine.mine=l.filter(function(q){return mkN(q.name)!==k});toast('Quitado: '+x[0],'Deshacer',function(){mkUndo(u)});if(MKS==='r'||MKS==='d')hap(10)}
else{if(l.length>=30){toast('Máximo 30 ejercicios');return}mkAdd(x[0],x[1]);toast(!R.a&&MKL[i]===3?'Añadido · es técnico: empieza con poco peso':'Añadido · '+R.s+' series','Deshacer',function(){mkUndo(u)});if(btn&&!rmo()){btn.classList.remove('pop');void btn.offsetWidth;btn.classList.add('pop');if(window.MRFX&&MRFX.spark)MRFX.spark(btn)}}
save();hap(12);mkRefresh()}

/* ---------- clics ---------- */
document.addEventListener('click',function(e){var b=e.target.closest('[data-a^="mk-"]');if(!b||!state)return;var a=b.dataset.a,l=state.routine.mine,R=mkRec(),r=b.closest('.mkr'),i=r?+r.dataset.i:+b.dataset.i,x=l[i],u,k,n;
function undo(){return function(){mkUndo(u)}}
if(a==='mk-lv'){var nl=b.dataset.v==='a'?'a':'p';if(state.x.mine.l===nl)return;state.x.mine.l=nl;save();hap(10);mkLvPaint();R=mkRec();mkFilt();var diff=l.some(function(q){return q.sets.length!==R.s});
toast((nl==='a'?'Avanzado: 2 series · RIR 1':'Principiante: 3 series · al fallo'),diff?'Aplicar a mi rutina':'',function(){u=snap();l.forEach(function(q){mkFit(q,R.s)});save();mkRefresh()});return}
if(a==='mk-f'){mkF=b.dataset.v===mkF&&mkF!=='all'?'all':b.dataset.v;hap(6);mkFilt();return}
if(a==='mk-z'){var m=b.dataset.m;mkF=mkF===m?'all':m;if(mkQ){mkQ='';var qi=$('mk-q');if(qi)qi.value='';var qx=document.querySelector('.mkqx');if(qx)qx.hidden=true}hap(10);mkFilt();var fl=$('mk-flt');if(mkF!=='all'&&fl)fl.scrollIntoView({behavior:rmo()?'auto':'smooth',block:'start'});return}
if(a==='mk-qx'){mkQ='';var q2=$('mk-q');if(q2){q2.value='';q2.focus()}b.hidden=true;$('mk-list').innerHTML=mkCatH();mkRefresh();return}
if(a==='mk-new'){var nn=$('mk-cn');if(nn){nn.value=mkQ.trim().slice(0,60);nn.scrollIntoView({behavior:rmo()?'auto':'smooth',block:'center'});nn.focus({preventScroll:true})}return}
if(a==='mk-cm'){mkCM=mkCM===b.dataset.v?'':b.dataset.v;var cb=$('mk-cmu');if(cb)cb.innerHTML=mkCmH();hap(6);return}
if(a==='mk-t'){mkToggle(i,b);return}
if(a==='mk-i'){mkDetail(i);hap(6);return}
if(a==='mk-dt'){mkToggle(MKD,null);return}
if(a==='mk-dp'){mkDetNav(-1);return}
if(a==='mk-dx'){mkDetNav(1);return}
if(a==='mk-open'){if(!l.length){toast('Añade al menos un ejercicio');return}mkSheetOpen();return}
if(a==='mk-tpl'){var T=MKT[i];if(!T)return;u=snap();n=0;T[2].forEach(function(nm){var c=MKC.filter(function(q){return q[0]===nm})[0];if(c&&!mkHas(nm)&&state.routine.mine.length<30){mkAdd(nm,c[1]);n++}});if(!n){toast('Ya tienes esos ejercicios');return}save();hap(14);mkRefresh();if(window.MRFX&&MRFX.spark&&!rmo())MRFX.spark(b);toast(T[0]+': +'+n+' ejercicios','Deshacer',undo());return}
if(a==='mk-rec'){u=snap();l.forEach(function(q){mkFit(q,R.s)});save();hap(12);mkRefresh();toast('Series ajustadas a '+R.s,'Deshacer',undo());return}
if(a==='mk-go'){if(!l.length){toast('Añade al menos un ejercicio');return}if(!$('dlg').hidden)closeDlg();go('mine');return}
if(a==='mk-clr'){if(!l.length)return;ask('<h2>¿Vaciar tu rutina?</h2><p class="mut">Se quitan los ejercicios de esta rutina. Tu historial no se borra.</p>','Vaciar',function(){var v=snap();state.routine.mine=[];if(state.session&&state.session.day==='mine')state.session=null;save();if(cur==='crear')mkRefresh();else route(true);toast('Rutina vaciada','Deshacer',function(){mkUndo(v)})},'Cancelar');return}
if(a==='mk-drag')return;
if(!x)return;
if(a==='mk-su'){if(x.sets.length>=6){toast('Máximo 6 series por ejercicio');return}mkFit(x,x.sets.length+1);save();hap(8);mkRefresh();return}
if(a==='mk-sd'){if(x.sets.length<=1){toast('Mínimo 1 serie');return}mkFit(x,x.sets.length-1);save();hap(8);mkRefresh();return}
if(a==='mk-rm'){u=snap();l.splice(i,1);save();hap(12);mkRefresh();toast('Quitado: '+x.name,'Deshacer',undo())}});

/* ---------- arrastrar para reordenar (hoja «Mi rutina») ---------- */
var DR=null;
function drDown(e){var h=e.target.closest&&e.target.closest('.mkh');if(!h||(e.button||0)>0)return;var row=h.closest('.mkr'),box=row.parentNode,rows=[].slice.call(box.querySelectorAll('.mkr')),i=rows.indexOf(row);if(rows.length<2)return;e.preventDefault();
DR={h:h,row:row,box:box,rows:rows,i:i,to:i,id:e.pointerId,p0:e.clientY-box.getBoundingClientRect().top,y:e.clientY,sc:$('dlgB'),pos:rows.map(function(r){return{t:r.offsetTop,h:r.offsetHeight}})};
try{h.setPointerCapture(e.pointerId)}catch(_){}row.classList.add('drag');box.classList.add('dragging');hap(10);drLoop()}
function drUpd(){var d=DR;if(!d)return;var py=d.y-d.box.getBoundingClientRect().top,dy=py-d.p0,me=d.pos[d.i],c=me.t+me.h/2+dy,to=0;
d.row.style.transform='translateY('+dy+'px)';d.pos.forEach(function(p,j){if(j!==d.i&&p.t+p.h/2<c)to++});
d.rows.forEach(function(r,j){if(j===d.i)return;var s=0;if(j<d.i&&j>=to)s=me.h;else if(j>d.i&&j<=to)s=-me.h;r.style.transform=s?'translateY('+s+'px)':''});if(to!==d.to){d.to=to;hap(6)}}
function drLoop(){var d=DR;if(!d)return;var sb=d.sc.getBoundingClientRect(),v=0;if(d.y<sb.top+64)v=-Math.min(18,Math.ceil((sb.top+64-d.y)/5));else if(d.y>sb.bottom-64)v=Math.min(18,Math.ceil((d.y-(sb.bottom-64))/5));if(v)d.sc.scrollTop+=v;drUpd();requestAnimationFrame(drLoop)}
document.addEventListener('pointerdown',drDown);
document.addEventListener('pointermove',function(e){if(DR&&e.pointerId===DR.id)DR.y=e.clientY});
function drUp(e){var d=DR;if(!d||e.pointerId!==d.id)return;DR=null;try{d.h.releasePointerCapture(d.id)}catch(_){}d.rows.forEach(function(r){r.style.transform=''});d.row.classList.remove('drag');d.box.classList.remove('dragging');
if(e.type==='pointercancel'||d.to===d.i)return;var l=state.routine.mine,it=l.splice(d.i,1)[0];l.splice(d.to,0,it);save();hap(12);MKX=it.id;mkRefresh()}
document.addEventListener('pointerup',drUp);document.addEventListener('pointercancel',drUp);
document.addEventListener('keydown',function(e){var h=e.target.closest&&e.target.closest('.mkh');if(!h||(e.key!=='ArrowUp'&&e.key!=='ArrowDown')||!state)return;e.preventDefault();var r=h.closest('.mkr'),i=+r.dataset.i,k=i+(e.key==='ArrowUp'?-1:1),l=state.routine.mine,t;if(k<0||k>=l.length)return;t=l[i];l[i]=l[k];l[k]=t;save();hap(8);MKX=t.id;mkRefresh();var nh=document.querySelector('#mks-list .mkr[data-i="'+k+'"] .mkh');if(nh)nh.focus();toast(t.name+': posición '+(k+1)+' de '+l.length)});

/* ---------- arrastrar ejercicios para cambiar su orden ---------- */
var XD=null;
function xdDown(e){var h=e.target.closest&&e.target.closest('.xdh');if(!h||(e.button||0)>0)return;var art=h.closest('.ex'),box=art.parentNode,rows=[].filter.call(box.querySelectorAll('.ex'),function(r){return r.parentNode===box}),i=rows.indexOf(art),sy=window.scrollY;if(rows.length<2){toast('Necesitas al menos 2 ejercicios para cambiar el orden');return}e.preventDefault();
XD={h:h,art:art,box:box,rows:rows,i:i,to:i,id:e.pointerId,y:e.clientY,y0:e.clientY+sy,pos:rows.map(function(r){var b=r.getBoundingClientRect();return{t:b.top+sy,h:b.height+10}})};
try{h.setPointerCapture(e.pointerId)}catch(_){}art.classList.add('xdrag');box.classList.add('xdragging');hap(10);xdLoop()}
function xdUpd(){var d=XD,dy=d.y+window.scrollY-d.y0,me=d.pos[d.i],c=me.t+me.h/2+dy,to=0;d.art.style.transform='translateY('+dy+'px)';d.pos.forEach(function(p,j){if(j!==d.i&&p.t+p.h/2<c)to++});
d.rows.forEach(function(r,j){if(j===d.i)return;var s=0;if(j<d.i&&j>=to)s=me.h;else if(j>d.i&&j<=to)s=-me.h;r.style.transform=s?'translateY('+s+'px)':''});if(to!==d.to){d.to=to;hap(6)}}
function xdLoop(){var d=XD,v=0,H=window.innerHeight;if(!d)return;if(d.y<90)v=-Math.min(18,Math.ceil((90-d.y)/5));else if(d.y>H-90)v=Math.min(18,Math.ceil((d.y-(H-90))/5));if(v)window.scrollBy(0,v);xdUpd();requestAnimationFrame(xdLoop)}
function xdMove(day,i,k,keep){var l=state.routine[day],it;if(!l||k<0||k>=l.length||i===k)return;it=l.splice(i,1)[0];l.splice(k,0,it);PF=it.id;save();hap(12);route(true);toast(it.name+': ejercicio '+(k+1)+' de '+l.length);if(keep)setTimeout(function(){var h=document.querySelector('.ex[data-id="'+it.id+'"] .xdh');if(h)h.focus()},60)}
function xdUp(e){var d=XD;if(!d||e.pointerId!==d.id)return;XD=null;try{d.h.releasePointerCapture(d.id)}catch(_){}d.rows.forEach(function(r){r.style.transform=''});d.art.classList.remove('xdrag');d.box.classList.remove('xdragging');if(e.type==='pointercancel'||d.to===d.i)return;xdMove(d.art.dataset.day,d.i,d.to)}
document.addEventListener('pointerdown',xdDown);
document.addEventListener('pointermove',function(e){if(XD&&e.pointerId===XD.id)XD.y=e.clientY});
document.addEventListener('pointerup',xdUp);document.addEventListener('pointercancel',xdUp);
document.addEventListener('keydown',function(e){var h=e.target.closest&&e.target.closest('.xdh');if(!h||(e.key!=='ArrowUp'&&e.key!=='ArrowDown')||!state)return;e.preventDefault();var c=exOf(h);if(c)xdMove(c.day,c.i,c.i+(e.key==='ArrowUp'?-1:1),true)});

/* ---------- escribir ---------- */
document.addEventListener('input',function(e){var el=e.target;if(!state)return;
if(el.id==='mk-q'){mkQ=el.value.slice(0,40);var b=$('mk-list');if(b)b.innerHTML=mkCatH();var qx=document.querySelector('.mkqx');if(qx)qx.hidden=!mkQ;mkRefresh()}
else if(el.id==='mk-n'){var n=mkClean(el.value)||'Mi rutina';state.x.mine.n=n;DAYS.mine=n;save();mkBarSync()}});
document.addEventListener('submit',function(e){if(e.target.id!=='mkForm'||!state)return;e.preventDefault();var i=$('mk-cn'),n=mkClean(i.value).slice(0,60),u;
if(!n){toast('Escribe el nombre del ejercicio');i.focus();return}if(mkHas(n)){toast('Ya está en tu rutina');return}if(state.routine.mine.length>=30){toast('Máximo 30 ejercicios');return}
u=snap();mkAdd(n,mkCM||muOf(n)||'otro');i.value='';save();hap(12);mkRefresh();toast('Añadido: '+n,'Deshacer',function(){mkUndo(u)})});

document.addEventListener('keydown',function(e){var t=e.target;if((e.key==='Enter'||e.key===' ')&&t&&t.getAttribute&&t.getAttribute('role')==='button'&&t.dataset.a){e.preventDefault();if(t.click)t.click();else t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('toggle',function(e){var d=e.target;if(d&&d.dataset&&d.dataset.r)REFO[d.dataset.r]=d.open},true);
bInit();boot();
function start(){paintT();route();tick();if(!SY)setInd('local');pull().then(mg)}
})();
if('serviceWorker' in navigator&&location.protocol!=='file:'){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(function(){})})}
