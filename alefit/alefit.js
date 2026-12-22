/* AleFit en Mi Rutina: demostraciones animadas de cada ejercicio y ambientación.
   Se carga después de app.js y no cambia nada de la app: solo añade a AleFit donde ya se explica cada ejercicio. */
(function(){'use strict';
if(window.top!==window.self)return;
var D='alefit/ej/';
var N={ /* nombre del ejercicio (sin tildes, en minúsculas) -> demostración */
'press inclinado':'inclinado_barra','press plano':'banca','press inclinado con mancuernas':'inclinado_mancuernas','press plano con mancuernas':'plano_mancuernas','peck deck':'aperturas','cruce de poleas':'cruce_poleas',
'remo t':'remo_t_apoyado','jalon al pecho':'jalon','jalon agarre neutro':'jalon_neutro','remo':'remo_maquina','remo con mancuerna':'remo_mancuerna','remo en polea baja':'remo_polea','dominadas':'dominadas','pullover en polea':'pullover_polea',
'elevaciones laterales':'lateral','press militar con barra':'press_militar','press de hombro con mancuernas':'press_mancuernas','pajaros (deltoide posterior)':'posteriores','posterior':'posteriores','face pull':'face_pull',
'curl de biceps':'curl_barra','curl con barra':'curl_barra','curl predicador':'curl_predicador','curl martillo':'curl_martillo','curl inclinado':'curl_inclinado','curl en polea':'curl_polea',
'extension de triceps':'triceps_cuerda','triceps':'triceps_cuerda','jm press':'jm_press','press frances':'press_frances','triceps en polea':'triceps_barra','fondos':'fondos','fondos en banco':'fondos_banco',
'patron de sentadilla':'sentadilla','prensa de piernas':'prensa','extension de cuadriceps':'ext_cuadriceps','sentadilla bulgara':'bulgara','sentadilla hack':'hack_squat','zancadas':'zancadas',
'maquina femoral acostado':'curl_femoral','maquina de femoral':'curl_femoral','peso muerto rumano':'peso_muerto','curl femoral sentado':'femoral_sentado',
'hip thrust en maquina':'hip_thrust','abductores':'abductores','patada de gluteo en polea':'patada_polea','puente de gluteo':'puente',
'maquina de triceps sural':'gemelos','pantorrilla sentado':'gemelos_sentado',
'crunch abdominal':'abdomen','elevacion de pierna':'elev_piernas_barra','elevacion de piernas':'elev_piernas_barra','elevacion de rodilla':'elev_piernas','elevacion de rodillas':'elev_piernas','crunch en polea':'crunch_polea','plancha':'plancha'};
/* ejercicios que la persona escribe a mano: se reconocen por palabras clave */
var R=[[/flexion.*diamante/,'flexiones_diamante'],[/flexiones.*(banco|inclinad)/,'flexiones_banco'],[/flexiones|lagartija|push ?up/,'flexiones'],[/press.*cerrado/,'press_cerrado'],[/patada.*tricep|tricep.*patada|kickback/,'patada_triceps'],[/patada.*(suelo|cuadrupedia)/,'patada_cuadrupedia'],[/cruce.*baj/,'cruce_bajo'],
[/goblet/,'goblet'],[/sentadilla.*sumo/,'sumo'],[/swing/,'swing'],[/subida.*(banco|cajon)|step ?up/,'subida_banco'],[/hiperextension/,'hiperextensiones'],[/buenos dias|good morning/,'buenos_dias'],[/jalon.*supin/,'jalon_supino'],[/dominada.*supin|chin ?up/,'dominadas_supinas'],
[/peso muerto.*(convencional|suelo)/,'peso_muerto_suelo'],[/(rumano|peso muerto).*mancuerna/,'rumano_mancuernas'],[/femoral.*sentad/,'femoral_sentado'],[/puente.*una/,'puente_una'],[/(gemelo|pantorrilla).*mancuerna/,'gemelos_mancuernas'],
[/arnold/,'arnold'],[/menton/,'remo_menton'],[/elevacion.*frontal/,'frontales'],[/lateral.*polea/,'lateral_polea'],[/(pajaro|posterior).*mancuerna/,'pajaros_mancuernas'],[/curl.*cuerda/,'curl_cuerda'],[/curl.*invertido/,'curl_invertido'],
[/crunch.*suelo/,'crunch_suelo'],[/elevacion.*pierna.*(tumbad|suelo)/,'elev_piernas_suelo'],[/(abdom|crunch).*bicicleta/,'bicicleta'],[/giro.*ruso|russian/,'giro_ruso'],[/escalador|mountain/,'escaladores'],[/aductor/,'aductores'],[/abductor/,'abductores'],[/bulgara/,'bulgara'],[/hack/,'hack_squat'],[/prensa|leg press/,'prensa'],[/zancada|lunge|desplante/,'zancadas'],[/sentadilla|squat/,'sentadilla'],[/cuadriceps/,'ext_cuadriceps'],
[/femoral|leg curl|isquio/,'curl_femoral'],[/peso muerto|rdl|deadlift/,'peso_muerto'],[/hip thrust/,'hip_thrust'],[/puente/,'puente'],[/patada/,'patada_polea'],[/gluteo/,'gluteo'],
[/(gemelo|pantorrilla|soleo|sural).*sentad|sentad.*(gemelo|pantorrilla|soleo)/,'gemelos_sentado'],[/gemelo|pantorrilla|sural|soleo|calf/,'gemelos'],
[/crunch.*polea|polea.*crunch/,'crunch_polea'],[/plancha|plank/,'plancha'],[/elevacion.*rodilla|knee raise/,'elev_piernas'],[/elevacion.*pierna|leg raise/,'elev_piernas_barra'],[/crunch|abdom/,'abdomen'],
[/dominada|pull ?up|chin ?up/,'dominadas'],[/jalon.*neutr|neutr.*jalon/,'jalon_neutro'],[/jalon|pulldown|pull down/,'jalon'],[/pullover/,'pullover_polea'],[/face ?pull/,'face_pull'],
[/remo.*mancuerna/,'remo_mancuerna'],[/remo.*apoyad/,'remo_t_apoyado'],[/remo (en )?t\b|remo-t|t-bar/,'remo_t_apoyado'],[/remo.*polea|polea.*remo|remo sentado|gironda/,'remo_polea'],[/remo.*barra|pendlay/,'remo_barra'],[/remo|row/,'remo_maquina'],
[/fondos.*banco|banco.*fondos/,'fondos_banco'],[/fondos|dips?\b/,'fondos'],[/\bjm\b/,'jm_press'],[/frances|skull/,'press_frances'],[/triceps.*cuerda|cuerda/,'triceps_cuerda'],[/triceps.*(barra|polea)|pushdown/,'triceps_barra'],[/tricep|extension de codo/,'triceps_cuerda'],
[/martillo|hammer/,'curl_martillo'],[/curl.*inclinad/,'curl_inclinado'],[/predicador|scott/,'curl_predicador'],[/curl.*polea|polea.*curl/,'curl_polea'],[/curl.*mancuerna/,'curl_mancuernas'],[/curl|bicep/,'curl_barra'],
[/peck|contractor|mariposa|pec deck/,'aperturas'],[/cruce|crossover/,'cruce_poleas'],[/apertura|fly/,'aperturas_mancuernas'],
[/inclinad.*maquina|maquina.*inclinad/,'inclinado_maquina'],[/inclinad.*mancuerna|mancuerna.*inclinad/,'inclinado_mancuernas'],[/inclinad/,'inclinado_barra'],
[/plano.*mancuerna|mancuerna.*plano/,'plano_mancuernas'],[/(press|empuje).*maquina|maquina.*(pecho|press)/,'press_pecho'],[/banca|press plano|bench|press de pecho/,'banca'],
[/militar|overhead/,'press_militar'],[/press.*hombro|hombro.*press|arnold/,'press_mancuernas'],[/lateral/,'lateral'],[/pajaro|posterior|reverse fly/,'posteriores']];
var T={inclinado_barra:'Press inclinado con barra',banca:'Press de banca',inclinado_mancuernas:'Press inclinado con mancuernas',plano_mancuernas:'Press plano con mancuernas',aperturas:'Peck deck',cruce_poleas:'Cruce de poleas',aperturas_mancuernas:'Aperturas con mancuernas',
remo_t:'Remo en T',jalon:'Jalón al pecho',jalon_neutro:'Jalón agarre neutro',remo_maquina:'Remo en máquina',remo_mancuerna:'Remo con mancuerna',remo_polea:'Remo en polea baja',dominadas:'Dominadas',pullover_polea:'Pullover en polea',
lateral:'Elevaciones laterales',press_militar:'Press militar sentado',press_mancuernas:'Press de hombro con mancuernas',posteriores:'Pájaros en peck deck',face_pull:'Face pull',
curl_barra:'Curl con barra',curl_predicador:'Curl predicador',curl_martillo:'Curl martillo',curl_inclinado:'Curl inclinado',curl_polea:'Curl en polea',curl_mancuernas:'Curl con mancuernas',
triceps_cuerda:'Tríceps con cuerda',jm_press:'JM press',press_frances:'Press francés',triceps_barra:'Tríceps en polea',fondos:'Fondos',fondos_banco:'Fondos en banco',
sentadilla:'Sentadilla',prensa:'Prensa de piernas',ext_cuadriceps:'Extensión de cuádriceps',bulgara:'Sentadilla búlgara',hack_squat:'Sentadilla hack',zancadas:'Zancadas',
curl_femoral:'Máquina femoral acostado',peso_muerto:'Peso muerto rumano',hip_thrust:'Hip thrust',abductores:'Abductores',aductores:'Aductores',patada_polea:'Patada de glúteo en polea',puente:'Puente de glúteo',gluteo:'Máquina de glúteo',
gemelos:'Gemelos de pie',gemelos_sentado:'Gemelos sentado',abdomen:'Crunch en máquina',elev_piernas:'Elevación de rodillas con mancuerna',elev_piernas_barra:'Elevación de piernas en barra',crunch_polea:'Crunch en polea',plancha:'Plancha',
remo_barra:'Remo con barra',remo_t_apoyado:'Remo en T con pecho apoyado',inclinado_maquina:'Press inclinado en máquina',press_pecho:'Press de pecho en máquina'};
function nrm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ').trim()}
function ejDe(nombre){var q=nrm(nombre),i;if(!q)return'';if(N[q])return N[q];for(i=0;i<R.length;i++)if(R[i][0].test(q))return R[i][1];return''}
T.gemelos_hack='Gemelos en hack';
/* cómo se hace cada uno, en una o dos frases (lo que AleFit enseña en el vídeo) */
var DESC={
banca:'Escápulas juntas y pies firmes. Baja la barra a la mitad del pecho con los codos a unos 45° y empuja hasta estirar.',
inclinado_barra:'Banco a 45°. Codos pegados al cuerpo: baja la barra a la parte alta del pecho y empuja sin despegar la espalda.',
inclinado_mancuernas:'Banco a 45°. Baja las mancuernas a los lados del pecho con los codos pegados y súbelas juntándolas arriba.',
plano_mancuernas:'Espalda apoyada y escápulas juntas. Baja hasta sentir el estiramiento del pecho y sube sin chocar las mancuernas.',
inclinado_maquina:'Ajusta el asiento para que las asas queden a la altura del pecho alto. Empuja hacia arriba y vuelve lento.',
press_pecho:'Asas a la altura de la mitad del pecho. Empuja sin despegar la espalda y frena el regreso.',
aperturas:'Codos un poco doblados y fijos. Junta las asas delante del pecho, aprieta un segundo y abre lento.',
aperturas_mancuernas:'Codos ligeramente doblados. Abre en arco hasta sentir el pecho estirado y cierra apretando arriba.',
cruce_poleas:'Un paso al frente y el torso un poco inclinado. Lleva las asas en arco hasta juntarlas abajo y vuelve controlando.',
fondos:'Inclina el torso al frente y baja hasta que los hombros queden a la altura de los codos. Sube sin bloquear de golpe.',
jalon:'Saca pecho y tira de la barra hacia la clavícula llevando los codos abajo. Sube lento hasta estirar los brazos.',
jalon_neutro:'Agarre neutro, pecho arriba. Lleva el asa al pecho bajando los codos pegados al cuerpo y sube controlando.',
dominadas:'Cuelga con los brazos estirados, junta las escápulas y sube llevando el pecho a la barra, mirando arriba. Baja del todo, sin balanceo.',
remo_barra:'Torso inclinado a unos 45° y espalda recta. Lleva la barra al ombligo con los codos atrás y bájala lento.',
remo_t:'Rodillas flexionadas y espalda neutra. Tira del asa hacia el abdomen juntando las escápulas.',
remo_t_apoyado:'Pecho apoyado en la almohadilla. Tira con los codos hacia atrás, aprieta la espalda y estira del todo.',
remo_maquina:'Pecho en el apoyo y agarre neutro. Lleva los codos atrás pegados al cuerpo y vuelve hasta estirar.',
remo_polea:'Espalda recta y pecho arriba. Lleva el asa al abdomen con los codos pegados y deja que los brazos se estiren al volver.',
remo_mancuerna:'Mano y rodilla apoyadas en el banco. Lleva la mancuerna a la cadera con el codo pegado y baja estirando.',
pullover_polea:'Brazos casi estirados. Baja la barra en arco hasta los muslos usando la espalda y vuelve lento arriba.',
peso_muerto:'Rodillas un poco flexionadas. Lleva la cadera atrás bajando la barra pegada a las piernas y sube apretando glúteos.',
press_militar:'Sentado con la espalda en el respaldo. Empuja la barra desde la clavícula hasta estirar los brazos y baja controlado.',
press_mancuernas:'Mancuernas a la altura de las orejas. Empuja hacia arriba sin arquear la espalda y baja controlando.',
lateral:'Codos un poco doblados. Sube los brazos hacia los lados hasta la altura de los hombros y baja lento.',
posteriores:'Pecho contra el apoyo. Abre los brazos hacia atrás en arco, aprieta la parte de atrás del hombro y vuelve lento.',
face_pull:'Polea a la altura de la cara. Tira de la cuerda hacia los ojos abriendo los codos y separando las manos.',
curl_barra:'Codos quietos junto al cuerpo. Sube la barra sin balanceo, aprieta arriba y baja hasta estirar.',
curl_mancuernas:'Codos pegados. Sube girando la palma hacia arriba, aprieta el bíceps y baja lento.',
curl_martillo:'Palmas mirándose. Sube la mancuerna con el codo fijo y baja controlando.',
curl_inclinado:'Banco inclinado y brazos colgando atrás. Sube sin adelantar los codos y baja hasta estirar del todo.',

curl_predicador:'En el banco predicador con barra Z: brazos apoyados en la almohadilla. Sube sin despegar los codos y baja lento casi hasta estirar.',
curl_polea:'Codos fijos a los lados. Sube el asa apretando el bíceps y vuelve resistiendo la polea.',
triceps_cuerda:'Codos pegados al cuerpo. Empuja la cuerda abajo separando las manos al final y sube lento.',
triceps_barra:'Codos quietos a los lados. Empuja la barra hasta estirar los brazos y vuelve hasta la altura del pecho.',
press_frances:'Codos apuntando al techo. Baja la barra hacia la frente doblando solo los codos y estira arriba.',
jm_press:'Agarre cerrado. Baja la barra hacia la parte alta del pecho con los codos al frente y empuja hasta estirar.',
fondos_banco:'Manos en el banco detrás de ti. Baja doblando los codos hacia atrás y sube empujando con los tríceps.',
sentadilla:'Barra sobre la espalda alta y pies al ancho de hombros. Baja con la espalda recta hasta muslos paralelos y sube empujando el suelo.',
hack_squat:'Espalda pegada al respaldo. Baja hasta que las rodillas lleguen a 90° y empuja con todo el pie.',
prensa:'Pies a la altura de la cadera. Baja la plataforma sin despegar la cadera del asiento y empuja sin bloquear las rodillas.',
bulgara:'Pie de atrás sobre el banco. Baja recto con la rodilla delantera sobre el pie y sube empujando con el talón.',
zancadas:'Da un paso largo y baja hasta que las dos rodillas queden en 90°. Empuja con el pie de delante para volver.',
ext_cuadriceps:'Espalda apoyada. Estira las rodillas hasta arriba, aprieta un segundo y baja lento.',
curl_femoral:'Boca abajo, cadera pegada al banco y rodillas en el eje de la máquina. Lleva los talones a los glúteos, aprieta y baja lento.',
hip_thrust:'Espalda alta en el banco y barbilla abajo. Empuja con los talones hasta alinear tronco y muslos y aprieta arriba.',
puente:'Tumbado y pies cerca de la cadera. Sube la cadera apretando los glúteos, aguanta un segundo y baja lento.',
gluteo:'Pecho apoyado y abdomen firme. Lleva la pierna atrás y arriba con el glúteo, sin arquear la espalda.',
patada_polea:'Tobillera en la polea baja. Lleva la pierna atrás con la rodilla casi estirada y vuelve controlando.',
aductores:'Espalda apoyada. Cierra las piernas apretando el interior del muslo, pausa y abre lento.',
abductores:'Espalda apoyada. Abre las piernas con el glúteo, pausa un segundo y cierra lento.',
gemelos:'Sube de puntillas al máximo, pausa un segundo arriba y baja hasta estirar el talón del todo.',
gemelos_sentado:'Rodillas bajo el rodillo. Sube los talones, aguanta arriba y baja lento hasta el estiramiento.',
gemelos_hack:'Puntas en el borde de la plataforma. Sube de puntillas, aguanta y baja hasta estirar por completo.',
abdomen:'Exhala al cerrar el tronco llevando el pecho hacia la cadera. Vuelve lento sin soltar la tensión.',
crunch_polea:'De rodillas, cuerda junto a la cabeza. Enrolla el tronco hacia abajo con el abdomen y sube controlando.',
elev_piernas:'Sentado en el banco, mancuerna entre los pies. Inclínate atrás, lleva las rodillas al pecho y estira sin tocar el suelo.',
elev_piernas_barra:'Colgado de la barra con los brazos estirados. Sube las piernas casi rectas hasta la altura de la cadera sin balancearte y baja lento.',
plancha:'Codos bajo los hombros y cuerpo recto de cabeza a talones. Aprieta abdomen y glúteos y respira.'};
/* ejercicios sin segundo ángulo: la máquina o la pared tapan a AleFit */
var SIN_B={gluteo:1,crunch_polea:1,patada_polea:1,plancha:1,puente:1,puente_una:1,elev_piernas_suelo:1,patada_cuadrupedia:1};
var GR=[['Pecho','banca inclinado_barra plano_mancuernas inclinado_mancuernas press_pecho inclinado_maquina aperturas cruce_poleas fondos'],
['Espalda','jalon jalon_neutro dominadas remo_barra remo_t remo_t_apoyado remo_maquina remo_polea remo_mancuerna pullover_polea peso_muerto'],
['Hombro','press_militar press_mancuernas lateral posteriores face_pull'],
['Bíceps','curl_barra curl_mancuernas curl_martillo curl_inclinado curl_predicador curl_polea'],
['Tríceps','triceps_cuerda triceps_barra press_frances jm_press fondos_banco'],
['Pierna','sentadilla hack_squat prensa bulgara zancadas ext_cuadriceps curl_femoral aductores abductores'],
['Glúteo','hip_thrust gluteo patada_polea puente'],
['Pantorrilla','gemelos gemelos_sentado gemelos_hack'],
['Abdomen','abdomen crunch_polea elev_piernas_barra elev_piernas plancha']].map(function(g){return[g[0],g[1].split(' ')]});
/* ejercicios secundarios (los define app.js): variantes que van detrás de los principales */
var VAR={};(window.MRSEC||[]).forEach(function(x){var id=x[2],g={cuadriceps:'pierna',femoral:'pierna'}[x[1]]||x[1];N[nrm(x[0])]=id;if(!T[id])T[id]=x[0];if(!DESC[id])DESC[id]=x[6];
  if(GR.some(function(q){return q[1].indexOf(id)>-1}))return;GR.forEach(function(q){if(nrm(q[0])===g){q[1].push(id);VAR[id]=1}})});
window.afId=ejDe;
var TOTAL=GR.reduce(function(n,g){return n+g[1].length},0);
var quieto=false;try{quieto=matchMedia('(prefers-reduced-motion: reduce)').matches||!!(navigator.connection&&navigator.connection.saveData)}catch(e){}
/* WebKit (Safari y todo iOS) no pinta la transparencia de los vídeos webm: ahí la cabecera queda fija */
var webkit=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)|Android|Edg\//.test(navigator.userAgent))||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
var alfa=!webkit&&!quieto&&!!document.createElement('video').canPlayType('video/webm; codecs="vp09.00.10.08"');
function svg(d,fill){return'<svg viewBox="0 0 24 24" aria-hidden="true"'+(fill?'':' fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"')+'><path d="'+d+'"/></svg>'}
var IC={reloj:svg('M12 8v5l3 2M12 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 1.5h5'),voz:svg('M4 9.5v5h3.5L12 19V5L7.5 9.5zM15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11'),mudo:svg('M4 9.5v5h3.5L12 19V5L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5'),play:svg('M8 5.5v13l10.5-6.5z',1),pause:svg('M7 5h3.6v14H7zM13.4 5H17v14h-3.6z',1),full:svg('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'),close:svg('M6 6l12 12M18 6L6 18'),buscar:svg('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4')};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fuente(id,vista){return D+id+(vista==='b'?'_b':'')+'.mp4'}
function poster(id,vista){return D+id+(vista==='b'?'_b':'')+'.webp'}

/* ---------- reproductor de demostración ---------- */
function figura(id,modo){
  var f=document.createElement('figure');f.className='afd'+(modo?' af-'+modo:'');f.dataset.ej=id;f.dataset.vista='a';var b=!SIN_B[id];
  f.innerHTML='<div class="afv"><video muted loop playsinline disablepictureinpicture disableremoteplayback preload="none" poster="'+poster(id)+'" aria-label="AleFit haciendo '+esc(T[id])+'"></video>'+
  '<span class="aftag" aria-hidden="true"><i></i>AleFit</span>'+
  '<button type="button" class="afbig" data-af="pp" tabindex="-1" aria-hidden="true">'+IC.play+'</button>'+
  (modo==='vw'?'':'<button type="button" class="affs" data-af="fs" aria-label="Ver en grande">'+IC.full+'</button>')+
  '<span class="afbar" aria-hidden="true"><i></i></span></div>'+
  '<div class="afctl" role="toolbar" aria-label="Controles de la demostración">'+
  '<button type="button" class="afb" data-af="pp" aria-label="Reproducir">'+IC.play+'</button>'+
  (b?'<span class="afseg" role="group" aria-label="Ángulo de cámara"><button type="button" data-af="va" aria-pressed="true">Vista 1</button><button type="button" data-af="vb" aria-pressed="false">Vista 2</button></span>':'<span class="afseg afsolo">Una vista</span>')+
  '<button type="button" class="afb afs" data-af="sl" aria-pressed="false" aria-label="Cámara lenta">½×</button>'+
  '<button type="button" class="afb afcn" data-af="cuenta" aria-label="Contar repeticiones con AleFit">'+IC.reloj+'<span>Contar</span></button>'+
  '</div>'+
  '<figcaption><b>'+esc(T[id])+'</b>'+(DESC[id]?'<span class="afdt">'+esc(DESC[id])+'</span>':'')+'<span>Cada vuelta es una repetición. Con ½× ves el detalle.</span></figcaption>';
  vigila(f);return f}
function vid(f){return f&&f.querySelector('video')}
function pinta(f){var v=vid(f);if(!v)return;var on=!v.paused;f.classList.toggle('on',on);f.querySelectorAll('.afb[data-af=pp]').forEach(function(b){b.innerHTML=on?IC.pause:IC.play;b.setAttribute('aria-label',on?'Pausar':'Reproducir')})}
function carga(f){var v=vid(f);if(v&&!v.getAttribute('src')){v.src=fuente(f.dataset.ej,f.dataset.vista);v.preload='auto'}return v}
function play(f){var v=carga(f);if(!v)return;document.querySelectorAll('.afd.on').forEach(function(o){if(o!==f){var w=vid(o);if(w)w.pause()}});var p=v.play();if(p&&p.catch)p.catch(function(){pinta(f)})}
function pausa(f){var v=vid(f);if(v&&!v.paused)v.pause()}
function vista(f,k){
  if(f.dataset.vista===k)return;var v=vid(f),r=v&&v.duration?v.currentTime/v.duration:0,iba=v&&!v.paused,rate=v?v.playbackRate:1;f.dataset.vista=k;
  f.querySelectorAll('[data-af=va],[data-af=vb]').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.af==='v'+k))});
  v.poster=poster(f.dataset.ej,k);v.src=fuente(f.dataset.ej,k);v.playbackRate=rate;
  v.addEventListener('loadedmetadata',function u(){v.removeEventListener('loadedmetadata',u);try{v.currentTime=r*v.duration}catch(e){}v.playbackRate=rate},{once:true});
  if(iba||f.dataset.quiere==='1')play(f)}
function lenta(f,on){var v=vid(f),b=f.querySelector('[data-af=sl]');if(b)b.setAttribute('aria-pressed',String(on));if(v)v.playbackRate=on?.5:1}
/* barra de la repetición: la mueve la tarjeta gráfica, no un bucle de JavaScript en cada fotograma */
function barra(f,quieta){var v=vid(f),i=f.querySelector('.afbar i'),d=v?v.duration*1000:0;if(!i||!i.animate||!(d>0)||d===Infinity)return;var a=i._a;
  if(!a||i._d!==d){if(a)a.cancel();a=i._a=i.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:d,iterations:Infinity});i._d=d}
  a.playbackRate=v.playbackRate;a.currentTime=v.currentTime*1000;if(v.paused||quieta)a.pause();else a.play()}
/* solo se reproduce lo que se ve */
var io='IntersectionObserver' in window?new IntersectionObserver(function(E){E.forEach(function(e){var f=e.target;if(e.isIntersecting&&e.intersectionRatio>.35){if(f.dataset.quiere==='1')play(f)}else pausa(f)})},{threshold:[0,.35,.7]}):null;
function vigila(f){var v=vid(f);v.addEventListener('play',function(){pinta(f)});['playing','pause','seeked','loadedmetadata','ratechange'].forEach(function(k){v.addEventListener(k,function(){barra(f)})});v.addEventListener('waiting',function(){barra(f,true)});v.addEventListener('pause',function(){pinta(f)});v.addEventListener('ratechange',function(){var b=f.querySelector('[data-af=sl]');if(b)b.setAttribute('aria-pressed',String(v.playbackRate<1))});if(io)io.observe(f)}
function arranca(f){f.dataset.quiere='1';if(quieto){carga(f);pinta(f);return}if(!io)play(f);else requestAnimationFrame(function(){setTimeout(function(){if(!f.isConnected||f.dataset.quiere!=='1')return;var r=f.getBoundingClientRect();if(r.height&&r.bottom>0&&r.top<innerHeight)play(f)},0)})}

/* ---------- capas propias: visor en grande y biblioteca ---------- */
var pila=[];
function capa(cls,html,etiqueta){
  var c=document.createElement('div');c.className='afov '+cls;c.setAttribute('role','dialog');c.setAttribute('aria-modal','true');c.setAttribute('aria-label',etiqueta);c.innerHTML=html;
  c._vuelve=document.activeElement;document.body.appendChild(c);pila.push(c);document.documentElement.classList.add('af-abierto');
  requestAnimationFrame(function(){c.classList.add('in');var x=c.querySelector('[data-af=cierra]');if(x)x.focus({preventScroll:true})});return c}
function cierra(c){
  c=c||pila[pila.length-1];if(!c)return;pila.splice(pila.indexOf(c),1);if(c._fin)c._fin();c.querySelectorAll('video').forEach(function(v){v.pause();v.removeAttribute('src');v.load()});
  c.classList.remove('in');setTimeout(function(){c.remove()},quieto?0:220);if(!pila.length)document.documentElement.classList.remove('af-abierto');
  if(c._vuelve&&c._vuelve.focus&&document.contains(c._vuelve))c._vuelve.focus({preventScroll:true})}
function visor(id,desde){
  var c=capa('afvw','<div class="afvwp"><button type="button" class="afx" data-af="cierra" aria-label="Cerrar">'+IC.close+'</button></div>',T[id]),f=figura(id,'vw');c.firstChild.appendChild(f);
  if(desde){var v=vid(desde);if(desde.dataset.vista==='b')vista(f,'b');if(v&&v.playbackRate<1)lenta(f,true);pausa(desde)}
  f.dataset.quiere='1';play(f)}
function tarjeta(id){return'<button type="button" class="aflt" data-af="ver" data-id="'+id+'"><span class="afli"><img src="'+poster(id)+'" alt="" loading="lazy" decoding="async" width="240" height="300"></span><span class="afln">'+esc(T[id])+'</span>'+(VAR[id]?'<span class="aflv afvar">Variante</span>':SIN_B[id]?'':'<span class="aflv">2 vistas</span>')+'</button>'}
/* consejo para seguir progresando */
var SUBE='<p class="afsub"><img src="alefit/emoji/pesa.webp" alt="" width="44" height="44" decoding="async"><span><b>¿Ya te quedan muy fáciles?</b> En los de peso libre, sube el peso. Si es con tu propio cuerpo, añade un disco o una mancuerna, o cambia a otro que te resulte más cómodo y puedas hacer con peso.</span></p>';
function biblioteca(){
  var h='<div class="aflp"><header class="aflh"><img class="aflhl" src="alefit/arte/logo.webp" alt="" width="56" height="56"><div><h2>Técnica con AleFit</h2><p>'+TOTAL+' ejercicios. Toca uno para verlo en grande.</p></div><button type="button" class="afx" data-af="cierra" aria-label="Cerrar">'+IC.close+'</button></header>'+
  SUBE+
  '<label class="afls">'+IC.buscar+'<input type="search" placeholder="Busca un ejercicio o un músculo" aria-label="Buscar ejercicio" autocomplete="off" enterkeyhint="search"></label>'+
  '<nav class="aflc" aria-label="Grupos musculares">'+GR.map(function(g,i){return'<a href="#afg'+i+'" data-af="grupo">'+g[0]+'</a>'}).join('')+'</nav><div class="aflb">';
  GR.forEach(function(g,i){h+='<section class="aflg" id="afg'+i+'" data-g="'+nrm(g[0])+'"><h3>'+g[0]+' <span>'+g[1].length+'</span></h3><div class="aflr">'+g[1].map(tarjeta).join('')+'</div></section>'});
  h+='<p class="afl0" hidden><img src="alefit/pose/duda.webp" alt="" height="110" loading="lazy">No hay ningún ejercicio con ese nombre. Prueba con el músculo, por ejemplo «hombro».</p></div></div>';
  var c=capa('afl',h,'Técnica con AleFit'),q=c.querySelector('input');
  q.addEventListener('input',function(){var t=nrm(q.value),n=0;c.querySelectorAll('.aflg').forEach(function(s){var g=s.dataset.g.indexOf(t)>-1,k=0;s.querySelectorAll('.aflt').forEach(function(b){var ok=!t||g||nrm(T[b.dataset.id]).indexOf(t)>-1;b.hidden=!ok;if(ok)k++});s.hidden=!k;n+=k});c.querySelector('.afl0').hidden=!!n})}

/* ---------- dónde aparece AleFit ---------- */
function nombreDe(d){var a=d.closest('article.ex'),n=a&&a.querySelector('.nm');if(!n)return'';for(var i=0;i<n.childNodes.length;i++){var c=n.childNodes[i];if(c.nodeType===3&&c.nodeValue.trim())return c.nodeValue}return n.textContent}
function enEjercicio(a){ /* AleFit arriba de cada ejercicio: se ve en cuanto lo abres */
  var eb=a.querySelector('.eb');if(!eb)return;var f=eb.querySelector(':scope > .afd');
  if(!f){if(!a.classList.contains('open'))return;var n=a.querySelector('.nm'),id=ejDe(n?nombreDe(n):'');if(!id)return;f=figura(id,'top');eb.insertBefore(f,eb.firstChild)}
  if(a.classList.contains('open'))arranca(f);else{f.dataset.quiere='';pausa(f)}}
function enDetalle(){
  var p=document.getElementById('dlgB');if(!p)return;var h=p.querySelector('.mkdt');var f=p.querySelector('.afd');
  if(!h){if(f)pausa(f);return}
  var id=ejDe(h.textContent);if(f&&f.dataset.ej===id)return;if(f){pausa(f);f.remove()}if(!id)return;
  f=figura(id,'g');var m=p.querySelector('.mkdh');if(m)m.parentNode.insertBefore(f,m.nextSibling);else p.appendChild(f);arranca(f)}
function marca(){ /* sello de AleFit en el catálogo de Crear mi rutina */
  document.querySelectorAll('.mkopen:not([data-afm])').forEach(function(b){b.setAttribute('data-afm','1');var m=(b.getAttribute('aria-label')||'').replace(/^Ver cómo se hace:\s*/,'');if(!ejDe(m))return;var t=b.querySelector('.mkth');if(t){var i=document.createElement('img');i.className='afmk';i.src='alefit/arte/cara.webp';i.alt='';i.title='Con demostración de AleFit';i.loading='lazy';i.decoding='async';t.appendChild(i)}})}
function cabeceras(){ /* AleFit entrenando en vivo en la cabecera de Pecho, Pierna y Espalda */
  /* dentro del día: AleFit se levanta la camiseta y enseña en naranja lo que se trabaja */
  document.querySelectorAll('.v[data-day=pecho] .sub .mus,.v[data-day=pierna] .sub .mus,.v[data-day=espalda] .sub .mus').forEach(function(m){
    if(m.querySelector('.afchd'))return;var d=m.closest('[data-day]').dataset.day;
    m.classList.add('afcamh');m.insertAdjacentHTML('beforeend','<img class="afchd" src="alefit/camisa/'+d+'.webp" alt="" decoding="async">')});
  if(!alfa)return;
  document.querySelectorAll('.hero.hh[data-day=pecho] .hmus,.hero.hh[data-day=pierna] .hmus,.hero.hh[data-day=espalda] .hmus').forEach(function(m){
    if(m.querySelector('.afmv'))return;var d=m.closest('[data-day]').dataset.day,v=document.createElement('video');
    v.className='afmv';v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.preload='auto';v.poster='alefit/arte/musc_'+d+'.webp';v.src='alefit/arte/musc_'+d+'.webm';
    var aj=function(){var sb=m.closest('.sub,.hero'),t=sb.querySelector('h1,h2');if(!t)return;var a=m.getBoundingClientRect(),b=t.getBoundingClientRect(),c=sb.getBoundingClientRect();if(!a.height)return;var top=Math.min(0,c.top+10-a.top);v.style.top=top+'px';v.style.height=Math.max(96,b.top-a.top-top-2)+'px'};
    v.addEventListener('playing',function(){aj();m.classList.add('afvivo')},{once:true});m.appendChild(v);aj();addEventListener('resize',aj,{passive:true});
    if(io){var o=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})});o.observe(m)}else v.play()})}
function siguiente(){ /* Continuar: AleFit en 3D haciendo el ejercicio que toca */
  var h=document.querySelector('#app .hero.hh[data-ej]');if(!h)return;var nm=h.dataset.ej,id=ejDe(nm),o=h.querySelector('.afnx');
  if(o&&o.dataset.id===id)return;if(o)o.remove();if(!id){h.classList.remove('afnxh');return}
  var w=document.createElement('div');w.className='afnx';w.dataset.id=id;w.setAttribute('aria-hidden','true');
  w.innerHTML='<div class="afnxv"><video muted loop playsinline preload="metadata" poster="'+D+id+'.webp"></video></div><p class="afnxl"><small>Sigue</small><b>'+esc(nm)+'</b><span>'+esc(h.dataset.ejs||'')+'</span></p>';
  var v=w.querySelector('video');v.muted=true;v.setAttribute('playsinline','');h.classList.add('afnxh');h.insertBefore(w,h.querySelector('.hh-top'));
  if(quieto)return;v.src=D+id+'.mp4';var pl=function(){var p=v.play();if(p&&p.catch)p.catch(function(){})};
  if('IntersectionObserver' in window){new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting)pl();else v.pause()})}).observe(w)}else pl()}
function tarjetas(){ /* inicio: AleFit levantándose la camiseta en las tarjetas de Pecho, Pierna y Espalda, con la zona que se trabaja en naranja */
  document.querySelectorAll('#app .dc[data-day=pecho] .dmus,#app .dc[data-day=pierna] .dmus,#app .dc[data-day=espalda] .dmus').forEach(function(m){
    if(m.classList.contains('afcam'))return;var d=m.closest('.dc').dataset.day;m.classList.add('afcam');
    m.innerHTML='<img src="alefit/camisa/'+d+'_t.webp" alt="" width="260" height="260" decoding="async">'})}
function inicio(){ /* tarjeta de AleFit en el inicio, antes de las rutinas */
  if(document.body.dataset.p!=='inicio'||document.querySelector('#app .afban'))return;var dc=document.querySelector('#app .dc[data-day]');if(!dc)return;
  var b=document.createElement('section');b.className='afban';b.setAttribute('aria-label','Técnica con AleFit');
  b.innerHTML='<div class="afbt"><h2>Aprende la técnica con AleFit</h2><p>'+TOTAL+' ejercicios en bucle, desde dos ángulos y a cámara lenta.</p><button type="button" class="afgo" data-af="lib">Ver los ejercicios</button></div><img src="alefit/arte/heroe.webp" alt="" width="104" height="207" decoding="async">';
  dc.parentNode.insertBefore(b,dc)}
/* AleFit en 2D agarrado a los cartelitos del inicio: va en una franja propia encima de cada tarjeta */
var CART=[['.hh','asoma','der'],['.dc[data-day=pecho]','pulgar','izq'],['.dc[data-day=pierna]','sentadilla','der'],['.dc[data-day=espalda]','dominada','izq'],['.mkcta','escribe','der'],
['.v[data-day=pecho] > .rcp','asoma','der'],['.v[data-day=pierna] > .rcp','pulgar','izq'],['.v[data-day=espalda] > .rcp','dominada','der'],['.v[data-day] > form.add','escribe','der']];
var io2='IntersectionObserver' in window?new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function cartelitos(){
  CART.forEach(function(c){var t=document.querySelector('#app '+c[0]);if(!t)return;var p=t.previousElementSibling;if(p&&p.classList.contains('af2d'))return;
    var d=document.createElement('div');d.className='af2d af2d-'+c[1]+' '+c[2];d.setAttribute('aria-hidden','true');d.innerHTML='<img src="alefit/2d/'+c[1]+'.webp" alt="" decoding="async">';
    t.parentNode.insertBefore(d,t);if(io2&&!quieto)io2.observe(d);else d.classList.add('in')})}
function emblema(){ /* logo de AleFit fijo arriba a la izquierda: abre la técnica */
  if(document.querySelector('.aflogo'))return;var b=document.createElement('button');b.type='button';b.className='aflogo';b.dataset.af='lib';b.setAttribute('aria-label','Técnica con AleFit');
  b.innerHTML='<img src="alefit/arte/logo.webp" alt="" width="44" height="44" decoding="async">';document.body.appendChild(b)}
/* «Trabaja»: AleFit enseñando el músculo en vez del cuerpo dibujado */
var MUS={};'f-pecho-hombro.triceps f-pecho f-biceps f-hombro f-hombro-triceps f-abdomen f-cuadriceps f-cuadriceps-gluteo f-add f-abd b-espalda b-espalda-biceps b-triceps b-triceps-pecho b-hombro b-hombro-espalda b-femoral b-femoral-espalda.gluteo b-gluteo b-pantorrilla'.split(' ').forEach(function(k){MUS[k]=1});
var MNOM={pecho:'el pecho',hombro:'los hombros',biceps:'los bíceps',triceps:'los tríceps',abdomen:'el abdomen',espalda:'la espalda',cuadriceps:'los cuádriceps',femoral:'los femorales',gluteo:'los glúteos',pantorrilla:'las pantorrillas',add:'los aductores',abd:'los abductores'};
function musKey(u){var st=u.getAttribute('style')||'',v=(u.getAttribute('href')||'').slice(-1),p=(st.match(/--f-([a-z]+):var\(--lit\)/)||[])[1];if(!p)return'';
  var sc=[],re=/--f-([a-z]+):var\(--lit2\)/g,m;while((m=re.exec(st)))sc.push(m[1]);sc.sort();var k=v+'-'+p+(sc.length?'-'+sc.join('.'):'');
  if(MUS[k])return k;if(MUS[v+'-'+p])return v+'-'+p;var o=(v==='f'?'b':'f')+'-'+p;return MUS[o]?o:''}
function musculos(){
  document.querySelectorAll('svg.bth,.eth > .bgn,.mkth > .bgn,.mkrt > .bgn').forEach(function(g){var pe=g.parentNode;
    if(pe&&pe.classList.contains('eth')){var ar=pe.closest('article.ex'),nm=ar&&ar.querySelector('.nm'),id=nm&&ejDe(nombreDe(nm));
      if(id){var m=document.createElement('img');m.className='bth afmini';m.src='alefit/mini/'+id+'.webp';m.alt='';m.decoding='async';m.loading='lazy';m.setAttribute('aria-hidden','true');pe.replaceChild(m,g);pe.classList.add('afeth');return}}
    if(pe&&(pe.classList.contains('mkth')||pe.classList.contains('mkrt'))){var op=pe.closest('.mkopen'),nb=pe.closest('.mkr'),nm2=op?(op.getAttribute('aria-label')||'').replace(/^Ver cómo se hace:\s*/,''):(nb&&nb.querySelector('.mkn b')?nb.querySelector('.mkn b').textContent:''),id2=ejDe(nm2);
      if(id2){var m2=document.createElement('img');m2.className='bth afmini';m2.src='alefit/mini/'+id2+'.webp';m2.alt='';m2.decoding='async';m2.loading='lazy';m2.setAttribute('aria-hidden','true');pe.replaceChild(m2,g);pe.classList.add('afeth');return}}
    if(g.tagName!=='svg')return;var u=g.querySelector('use'),k=u&&musKey(u);if(!k)return;var rf=g.parentNode&&g.parentNode.classList.contains('rff');
    var i=document.createElement('img');i.className=g.getAttribute('class')+' afmu'+(rf?' afmur':'');i.src='alefit/musculos/'+k+(rf?'':'_c')+'.webp';i.alt=rf?'AleFit enseñando '+(MNOM[k.split('-')[1]]||'el músculo que trabaja'):'';i.decoding='async';i.loading='lazy';
    if(!rf)i.setAttribute('aria-hidden','true');g.parentNode.replaceChild(i,g);if(rf)i.parentNode.parentNode.classList.add('afrfh')})}
/* Rutina recomendada: la técnica de cada ejercicio del día con AleFit y cómo hacerlo */
function recomendada(){
  document.querySelectorAll('#app .v[data-day] > details.rcp').forEach(function(r){var hb=r.querySelector('.hb');if(!hb)return;var v=r.parentNode,vis={},ids=[];
    v.querySelectorAll('article.ex .nm').forEach(function(n){var id=ejDe(nombreDe(n));if(id&&!vis[id]){vis[id]=1;ids.push(id)}});
    var sig=ids.join(','),x=hb.querySelector('.afrr');if(x&&x.dataset.sig===sig)return;if(x)x.remove();if(!ids.length)return;
    x=document.createElement('section');x.className='afrr';x.dataset.sig=sig;x.setAttribute('aria-label','Técnica de la rutina con AleFit');
    x.innerHTML='<header><img src="alefit/arte/logo.webp" alt="" width="40" height="40" decoding="async"><div><h3>Aprende la técnica con AleFit</h3><p>Los ejercicios de esta rutina, uno por uno. Toca para verlo en grande.</p></div></header>'+SUBE+'<ol>'+
      ids.map(function(id){return'<li><button type="button" data-af="ver" data-id="'+id+'"><span class="afrri"><img src="'+poster(id)+'" alt="" loading="lazy" decoding="async" width="240" height="300"><i aria-hidden="true">'+IC.play+'</i></span><span class="afrrt"><b>'+esc(T[id])+'</b><span>'+esc(DESC[id]||'')+'</span></span></button></li>'}).join('')+
      '</ol><button type="button" class="afgo" data-af="lib">Ver los '+TOTAL+' ejercicios</button>';
    hb.appendChild(x)})}
/* AleFit asomado en el inicio: te habla y, si lo tocas, reacciona y lanza pegatinas */
var FR=0,PEG='fuego musculo rayo estrella cohete trofeo guino pesa'.split(' ');
function habla(){var d=document.querySelector('#app .af2d-asoma');if(!d||d.querySelector('.afhola')||!window.MRFR)return;var L=window.MRFR();if(!L.length)return;
  d.removeAttribute('aria-hidden');var im=d.querySelector('img'),b=document.createElement('button');b.type='button';b.className='afhola';b.dataset.af='hola';b.innerHTML='<span class="afglo" aria-live="polite">'+esc(L[FR%L.length])+'</span>';d.insertBefore(b,im);b.appendChild(im)}
function hola(b){var L=window.MRFR?window.MRFR():[],g=b.querySelector('.afglo'),im=b.querySelector('img');if(!L.length)return;FR=(FR+1)%L.length;g.textContent=L[FR];
  try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}if(quieto||!im.animate)return;
  g.animate([{transform:'scale(.86)',opacity:.3},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.25,1.5,.5,1)'});
  var m=[[{transform:'none'},{transform:'translateY(-13px) rotate(-5deg)'},{transform:'translateY(2px) rotate(3deg)'},{transform:'none'}],[{transform:'none'},{transform:'rotate(-9deg)'},{transform:'rotate(9deg)'},{transform:'rotate(-5deg)'},{transform:'none'}],[{transform:'none'},{transform:'scale(1.12,.86)'},{transform:'scale(.92,1.14)'},{transform:'none'}]][FR%3];
  im.animate(m,{duration:520,easing:'ease-out'});
  for(var i=0;i<3;i++)(function(i){var p=document.createElement('img');p.src='alefit/emoji/'+PEG[(FR*3+i)%PEG.length]+'.webp';p.alt='';p.className='afpeg';b.appendChild(p);
    var x=(i-1)*46+(Math.random()*20-10),a=p.animate([{transform:'translate(0,0) scale(.3)',opacity:0},{transform:'translate('+x*.7+'px,-46px) scale(1)',opacity:1,offset:.35},{transform:'translate('+x+'px,-92px) scale(.85) rotate('+x/3+'deg)',opacity:0}],{duration:950+i*120,delay:i*60,easing:'ease-out',fill:'both'});a.onfinish=function(){p.remove()}})(i)}

/* ---------- contar repeticiones al ritmo de AleFit ---------- */
var ISO={plancha:1},SND=['voz','pitido','silencio'],snd=0;try{snd=Math.max(0,SND.indexOf(localStorage.getItem('mr-cuenta')||'pitido'))}catch(e){}
function puedeVoz(){return'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window}
if(!snd&&!puedeVoz())snd=1;
function suena(n,fin){var k=SND[snd];try{if(k==='voz'){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(String(n));u.lang='es-ES';u.rate=1.15;speechSynthesis.speak(u)}else if(k==='pitido'&&window.MRFX&&MRFX.tone){if(typeof n==='number'||fin)MRFX.tone(fin?988:660,0,fin?.3:.1,.16,'sine')}}catch(e){}try{navigator.vibrate&&navigator.vibrate(fin?[40,40,80]:14)}catch(e){}}
function contador(id,desde){
  var seg=!!ISO[id],art=desde&&desde.closest&&desde.closest('article.ex'),un=seg?'segundos':'repeticiones',S={n:0,meta:seg?30:10,on:false,pre:false,ph:0,vel:seg?1:.75,t:0,fin:false};
  if(desde)pausa(desde);
  var c=capa('afct','<div class="afctp"><header><h2>'+esc(T[id])+'</h2><button type="button" class="afx" data-ct="snd"></button><button type="button" class="afx" data-af="cierra" aria-label="Cerrar">'+IC.close+'</button></header>'+
    '<div class="afctv"><video muted loop playsinline preload="auto" poster="'+poster(id)+'" src="'+fuente(id)+'" aria-hidden="true"></video><div class="afctn"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle class="p" cx="60" cy="60" r="54" pathLength="100"/></svg><b role="status" aria-live="off">0</b><span>de <i>'+S.meta+'</i></span></div><p class="afctm" aria-live="polite"></p></div>'+
    '<div class="afctk"><div class="afcts" role="group" aria-label="Meta de '+un+'"><button type="button" class="afb" data-ct="-" aria-label="Menos">−</button><span><b>'+S.meta+'</b>'+un+'</span><button type="button" class="afb" data-ct="+" aria-label="Más">+</button></div>'+
    (seg?'':'<span class="afseg" role="group" aria-label="Ritmo"><button type="button" data-ct="v" data-v=".55" aria-pressed="false">Lento</button><button type="button" data-ct="v" data-v=".75" aria-pressed="true">Normal</button><button type="button" data-ct="v" data-v="1" aria-pressed="false">Rápido</button></span>')+
    '<button type="button" class="afgo afctg" data-ct="go">Empezar</button><button type="button" class="afctf" data-ct="fin" hidden>'+(art?'Terminar y anotar':'Terminar')+'</button></div></div>','Contar con AleFit: '+T[id]);
  var v=c.querySelector('video'),num=c.querySelector('.afctn b'),aro=c.querySelector('.afctn .p'),msg=c.querySelector('.afctm'),go=c.querySelector('[data-ct=go]'),fin=c.querySelector('[data-ct=fin]'),bs=c.querySelector('[data-ct=snd]'),wl=null;
  v.muted=true;v.defaultPlaybackRate=v.playbackRate=S.vel;
  function ps(){bs.innerHTML=snd===2?IC.mudo:IC.voz;bs.classList.toggle('on',snd===0);bs.setAttribute('aria-label',['Cuenta en voz alta','Suena un pitido','Sin sonido'][snd]+'. Toca para cambiar')}ps();
  function ar(p){aro.style.strokeDashoffset=100-p*100}ar(0);
  function pinN(t,cl){num.textContent=t;if(!quieto&&num.animate)num.animate([{transform:'scale(1.45)'},{transform:'none'}],{duration:260,easing:'cubic-bezier(.25,1.5,.5,1)'})}
  function vp(){if(quieto)return;v.playbackRate=S.vel;var p=v.play();if(p&&p.catch)p.catch(function(){})}
  function vivo(){return pila.indexOf(c)>-1}
  function mas(){S.n++;pinN(S.n);var f=S.n===S.meta;if(S.n<=S.meta||!seg||S.n%10===0)suena(S.n,f);if(f){S.fin=true;c.classList.add('meta');msg.textContent='¡Meta cumplida! ¿Una más?';if(window.MRFX&&MRFX.burst&&!quieto)MRFX.burst(num)}else if(!S.fin&&S.n===S.meta-2&&S.meta>4)msg.textContent='¡Vamos, quedan 2!';else if(!S.fin)msg.textContent='';if(S.n>=99)para()}
  function gira(t){if(!vivo()||!S.on)return;var d=Math.min(.2,(t-(S.t||t))/1000);S.t=t;var a=S.ph;
    if(seg)S.ph=a+d;else if(!v.paused&&v.readyState>2&&v.duration)S.ph=v.currentTime/v.duration;else S.ph=a+d*S.vel/2.2;
    if(seg||v.paused||v.readyState<=2){if(S.ph>=1){S.ph-=1;mas()}}else if(S.ph<a-.5)mas();ar(Math.min(1,S.ph));requestAnimationFrame(gira)}
  function corre(){S.on=true;S.t=0;go.textContent='Pausa';go.classList.add('pa');vp();requestAnimationFrame(gira);try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(function(w){if(!vivo())w.release();else wl=w}).catch(function(){})}catch(e){}}
  function para(){S.on=false;S.pre=false;v.pause();go.textContent=S.n||S.ph?'Seguir':'Empezar';go.classList.remove('pa')}
  function cuenta(){S.pre=true;c.classList.add('va');fin.hidden=false;go.textContent='Pausa';var k=3;(function f(){if(!vivo()||!S.pre)return;if(k){pinN(k);msg.textContent='Prepárate';suena(k);k--;setTimeout(f,850)}else{S.pre=false;S.n=0;S.ph=0;try{v.currentTime=0}catch(e){}pinN('0');msg.textContent='¡Dale!';if(snd===0)suena('¡Dale!');corre()}})()}
  c.addEventListener('click',function(e){var b=e.target.closest('[data-ct]');if(!b)return;var k=b.dataset.ct;
    if(k==='snd'){snd=(snd+1)%3;if(!snd&&!puedeVoz())snd=1;try{localStorage.setItem('mr-cuenta',SND[snd])}catch(x){}ps();if(snd<2)suena(snd?1:'Uno');return}
    if(k==='-'||k==='+'){S.meta=Math.max(seg?10:3,Math.min(seg?95:50,S.meta+(k==='+'?1:-1)*(seg?5:1)));c.querySelector('.afcts b').textContent=c.querySelector('.afctn i').textContent=S.meta;return}
    if(k==='v'){S.vel=+b.dataset.v;v.defaultPlaybackRate=v.playbackRate=S.vel;c.querySelectorAll('[data-ct=v]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});return}
    if(k==='go'){if(S.on||S.pre)para();else if(c.classList.contains('va')&&(S.n||S.ph))corre();else cuenta();return}
    if(k==='fin'){var n=S.n;para();cierra(c);if(n)document.dispatchEvent(new CustomEvent('af-reps',{detail:{art:art,n:n,seg:seg}}))}});
  c._fin=function(){S.on=S.pre=false;try{wl&&wl.release();if(puedeVoz())speechSynthesis.cancel()}catch(e){}};c._para=function(){if(S.on||S.pre)para()};go.focus({preventScroll:true})}
var pend=false;
/* ---------- emojis de AleFit: cada emoji de la app se cambia por su pegatina o su medalla ---------- */
var EMO={"🔥":"emoji/fuego","💡":"emoji/idea","💪":"emoji/musculo","🔒":"emoji/candado","🎯":"emoji/diana","🏋️":"emoji/pesa","🏋":"emoji/pesa","⚡":"emoji/rayo","😉":"emoji/guino","😎":"emoji/guino","😴":"emoji/dormido","🦵":"emoji/pierna","⚠️":"emoji/aviso","⚠":"emoji/aviso","🙂":"emoji/sonrisa","🏃":"emoji/corre","🚶":"emoji/camina","🌱":"emoji/brote","🏆":"emoji/trofeo","🏅":"emoji/trofeo","⭐":"emoji/estrella","🌟":"logros/8","🚀":"emoji/cohete","👑":"logros/4","🦁":"logros/4","🗓️":"logros/5","🗓":"logros/5","✅":"logros/6","💯":"logros/9","💎":"logros/13","🧱":"logros/14","🦾":"logros/15","🌋":"logros/16","🛸":"logros/17","🔗":"logros/18","📆":"logros/19","🧲":"logros/20","⛓️":"logros/21","⛓":"logros/21","🌳":"logros/23","🏔️":"logros/24","🏔":"logros/24","🔱":"logros/25","🐉":"logros/26","🐺":"logros/26","☄️":"logros/27","☄":"logros/27","🗻":"logros/28","🛡️":"logros/29","🛡":"logros/29"},ERX=new RegExp('(🏋️|⚠️|🗓️|⛓️|🏔️|☄️|🛡️|🔥|💡|💪|🔒|🎯|🏋|⚡|😉|😎|😴|🦵|⚠|🙂|🏃|🚶|🌱|🏆|🏅|⭐|🌟|🚀|👑|🦁|🗓|✅|💯|💎|🧱|🦾|🌋|🛸|🔗|📆|🧲|⛓|🌳|🏔|🔱|🐉|🐺|☄|🗻|🛡)\uFE0F?','g');
function emojis(r){if(!r)return;var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,{acceptNode:function(n){ERX.lastIndex=0;if(!ERX.test(n.nodeValue))return 2;var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE)$/.test(p.nodeName)||(p.closest&&p.closest('svg')))return 2;return 1}}),L=[],n;while((n=w.nextNode()))L.push(n);
  L.forEach(function(t){var f=document.createDocumentFragment(),x=t.nodeValue,i=0,m;ERX.lastIndex=0;while((m=ERX.exec(x))){if(m.index>i)f.appendChild(document.createTextNode(x.slice(i,m.index)));var im=document.createElement('img');im.className='afe';im.src='alefit/'+EMO[m[1]]+'.webp';im.alt=m[1];im.draggable=false;im.decoding='async';f.appendChild(im);i=m.index+m[0].length}if(i<x.length)f.appendChild(document.createTextNode(x.slice(i)));t.parentNode.replaceChild(f,t)})}
function todosEmojis(){['app','dlg','ts','msB','sheet','auth'].forEach(function(k){emojis(document.getElementById(k))})}
/* ---------- arte de AleFit en Calendario, Logros y Música ---------- */
var VART={'Calendario':['arte/calendario','AleFit marcando su calendario']};
function vistas(){
  document.querySelectorAll('#app .v > .sub').forEach(function(sb){var h=sb.querySelector('h1'),k=h&&h.textContent.trim(),a=VART[k];if(!a||(sb.nextElementSibling&&sb.nextElementSibling.classList.contains('afsaw')))return;
    var f=document.createElement('div');f.className='afsaw afsa-'+(k==='Logros'?'log':'cal');f.innerHTML='<img class="afsa" src="alefit/'+a[0]+'.webp" alt="'+a[1]+'" decoding="async">';sb.parentNode.insertBefore(f,sb.nextSibling)});
  var mh=document.querySelector('#msB .mu-here');if(mh&&!mh.querySelector('.afmus')){var m=document.createElement('img');m.className='afmus';m.src='alefit/arte/musica.webp';m.alt='AleFit escuchando música';m.decoding='async';mh.insertBefore(m,mh.firstChild);mh.classList.add('afmuh')}}
/* ventanas: AleFit asoma al lado del título, con la cara que pide cada caso */
function ventanas(){var p=document.getElementById('dlgB');if(!p||p.parentNode.hidden)return;var h=p.querySelector('h2');if(!h||p.querySelector('.dlaf,.bde,.mkdt,.afd,.lb-l,.gnf'))return;
  var t=h.textContent,g=/descartar|borrar|vaciar|importar|nube/i.test(t)?'alerta':/finalizar/i.test(t)?'celebra':/contraseña/i.test(t)?'piensa':'saluda',i=document.createElement('img');
  i.className='dlaf';i.src='alefit/pose/'+g+'.webp';i.alt='';i.height=110;i.decoding='async';p.insertBefore(i,p.firstChild)}
function repasa(){pend=false;vistas();ventanas();todosEmojis();musculos();recomendada();document.querySelectorAll('#app article.ex').forEach(enEjercicio);enDetalle();marca();cabeceras();siguiente();inicio();tarjetas();cartelitos();habla();if(!subio&&window.afSube&&document.querySelector('#app .v')){subio=true;try{afSube()}catch(e){}}}
var subio=false;
function luego(){if(!pend){pend=true;setTimeout(function(){if(pend)repasa()},40)}}

/* ---------- eventos ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-af]');
  if(!b){var vv=e.target.closest&&e.target.closest('.afv video');if(vv)b={dataset:{af:'pp'},closest:function(s){return vv.closest(s)}};else{var ov=e.target.classList&&e.target.classList.contains('afov')?e.target:null;if(ov){e.stopPropagation();cierra(ov)}return}}
  var a=b.dataset.af;if(a==='grupo'){e.preventDefault();e.stopPropagation();var s=document.getElementById(b.getAttribute('href').slice(1));if(s)s.scrollIntoView({behavior:quieto?'auto':'smooth',block:'start'});return}if(e.preventDefault){e.preventDefault();e.stopPropagation()}
  if(a==='lib')return biblioteca();
  if(a==='cierra')return cierra(b.closest('.afov'));
  if(a==='ver')return visor(b.dataset.id);
  if(a==='hola')return hola(b);
  if(a==='cuenta'){var fc=b.closest('.afd'),ov2=b.closest('.afvw');if(ov2)cierra(ov2);return contador(fc.dataset.ej,fc)}
  var f=b.closest('.afd'),v=vid(f);if(!v)return;
  if(a==='pp'){if(v.paused){f.dataset.quiere='1';play(f)}else{f.dataset.quiere='';v.pause()}}
  else if(a==='va'||a==='vb')vista(f,a.slice(1));
  else if(a==='sl'){lenta(f,v.playbackRate===1);if(v.paused){f.dataset.quiere='1';play(f)}}
  else if(a==='fs')visor(f.dataset.ej,f)},true);
document.addEventListener('keydown',function(e){
  if(!pila.length)return;var c=pila[pila.length-1];
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();cierra(c);return}
  if(e.key==='Tab'){var F=[].filter.call(c.querySelectorAll('button:not([hidden]):not([tabindex="-1"]),input,a[href]'),function(x){return x.offsetParent!==null});if(!F.length)return;var i=F.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();F[F.length-1].focus()}else if(!e.shiftKey&&i===F.length-1){e.preventDefault();F[0].focus()}e.stopPropagation()}},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)pila.forEach(function(c){if(c._para)c._para()});if(document.hidden)document.querySelectorAll('.afd video,.afmv').forEach(function(v){v.pause()})});
addEventListener('hashchange',function(){while(pila.length)cierra()});
function descanso(){ /* AleFit en el temporizador: sentado recuperando el aire mientras corre el descanso y sacando bíceps al terminar */
  var d=document.getElementById('dial');if(!d||d.querySelector('.afdes'))return;var w=document.createElement('span');w.className='afdes';w.setAttribute('aria-hidden','true');
  w.innerHTML='<img class="afd1" src="alefit/arte/d_descansa.webp" alt="" width="175" height="300" decoding="async"><img class="afd2" src="alefit/arte/d_listo.webp" alt="" width="184" height="300" decoding="async">';d.appendChild(w)}
function tarj(r){for(var i=0;i<r.addedNodes.length;i++){var n=r.addedNodes[i];if(n.matches&&n.matches('article.ex'))return true}return false}
function soloTexto(r){if(r.type!=='childList')return false;for(var i=0;i<r.addedNodes.length;i++){var n=r.addedNodes[i];ERX.lastIndex=0;if(n.nodeType!==3||ERX.test(n.nodeValue))return false}for(i=0;i<r.removedNodes.length;i++)if(r.removedNodes[i].nodeType!==3)return false;return true}
function inicia(){emblema();descanso();var a=document.getElementById('app'),g=document.getElementById('dlg');
  /* al abrir una pantalla, AleFit se coloca antes del primer dibujo (así no se calcula todo dos veces); los relojes, que solo cambian texto, no cuentan */
  var mo=new MutationObserver(function(R){for(var i=0,x=false;i<R.length;i++){if(R[i].target===a||tarj(R[i])){repasa();mo.takeRecords();return}if(!x&&!soloTexto(R[i]))x=true}if(x)luego()});
  if(a){mo.observe(a,{childList:true,subtree:true});new MutationObserver(function(R){for(var i=0,x=false;i<R.length;i++){var t=R[i].target;if(t.matches&&t.matches('article.ex')){enEjercicio(t);x=true}}if(x)luego()}).observe(a,{attributes:true,attributeFilter:['class'],subtree:true})}
  if(g)mo.observe(g,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});['ts','msB','sheet'].forEach(function(k){var e=document.getElementById(k);if(e)mo.observe(e,{childList:true,subtree:true})});luego()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicia);else inicia();
})();
