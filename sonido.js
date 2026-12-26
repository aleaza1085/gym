/* Mi Rutina · acabado del reproductor (AudioWorklet).
   1) aire: a las canciones muy comprimidas les falta brillo arriba; se fabrica a partir de los agudos que sí están.
   2) cuerpo: un parlante pequeño no puede mover los graves; se quitan los que no reproduce y se añaden sus armónicos, que el oído lee como bajo.
   3) golpe: los graves se controlan aparte (y centrados), así un bombo fuerte no aplasta las voces; lo que no se oye (menos de 22 Hz) se quita.
   4) eses: si los agudos se disparan un instante, bajan solo ellos.
   5) ancho: abre un poco el estéreo sin tocar el centro.
   6) limitador que mira 5 ms por adelantado y mide también los picos entre muestras: nada distorsiona y los golpes no «bombean». */
(function(){'use strict';
var MIN=1e-18;
function bq(t,f,q,sr){var w=2*Math.PI*Math.min(f,sr*.47)/sr,c=Math.cos(w),a=Math.sin(w)/2/q,n=1+a,b=t==='lp'?(1-c)/2:(1+c)/2;return{b0:b/n,b1:(t==='lp'?1-c:-1-c)/n,b2:b/n,a1:-2*c/n,a2:(1-a)/n,x:0,y:0}}
function paso(f,v){var o=f.b0*v+f.x;f.x=f.b1*v-f.a1*o+f.y;f.y=f.b2*v-f.a2*o;return o}
/* interpolador ×4 (seno cardinal con ventana) para los picos entre muestras */
var NT=12,FIR=[1,2,3].map(function(k){var h=new Float64Array(NT),s=0,i;for(i=0;i<NT;i++){var t=i-(NT/2-1)-k/4,w=.5+.5*Math.cos(Math.PI*t/(NT/2));h[i]=(Math.abs(t)<1e-9?1:Math.sin(Math.PI*t)/(Math.PI*t))*w;s+=h[i]}for(i=0;i<NT;i++)h[i]/=s;return h}),F1=FIR[0],F2=FIR[1],F3=FIR[2];
class Acabado extends AudioWorkletProcessor{
constructor(o){super();var p=(o&&o.processorOptions)||{},sr=sampleRate,c;this.vivo=true;this.aire=+p.aire||0;this.cu=+p.cuerpo||0;this.tope=.885;/* -1.06 dBTP */
this.go=+p.golpe||0;this.es=+p.eses||0;this.an=p.ancho?+p.ancho:1;
this.H=Math.round(sr*.004);this.mM=new Float32Array(this.H);this.mB=new Float32Array(this.H);this.mS=new Float32Array(this.H);this.mA=new Float32Array(this.H);this.mi=0;
this.sub=bq('hp',22,.707,sr);this.lo=bq('lp',130,.6,sr);this.al_=bq('hp',5600,.6,sr);this.sl=0;this.k1=1-Math.exp(-2*Math.PI*120/sr);
this.bl=Math.round(sr*.012);this.bn=0;this.p1=0;this.p2=0;this.gb=1;this.ea=0;this.et=0;this.gs=1;
this.kb=1-Math.exp(-1/(sr*.0016));this.kr=1-Math.exp(-1/(sr*.11));this.kf=1-Math.exp(-1/(sr*.002));this.kt=1-Math.exp(-1/(sr*.08));this.km=1-Math.exp(-1/(sr*.05));
this.N=Math.max(32,Math.round(sr*.005));this.L=this.N+NT/2;this.ch=[];
for(c=0;c<2;c++)this.ch.push({d:new Float32Array(this.L+1),h:new Float32Array(NT*2),
 a1:bq('hp',4800,.707,sr),a2:bq('lp',9500,.707,sr),a3:bq('hp',9000,.707,sr),ae:0,
 g1:bq('hp',42,.707,sr),g2:bq('lp',135,.6,sr),g3:bq('hp',120,.8,sr),g4:bq('lp',520,.707,sr),ge:0,q1:bq('hp',95,.707,sr)});
this.w=0;this.hi=0;this.al=0;
this.qv=new Float64Array(this.N+2);this.qi=new Float64Array(this.N+2);this.q0=0;this.qn=0;this.n=0;/* mínimo de los próximos N */
this.bx=new Float64Array(this.N).fill(1);this.bs=this.N;this.bi=0;this.gr=1;this.ge=1;
this.ks=1-Math.exp(-1/(sr*.06));this.kl=1-Math.exp(-1/(sr*.5));this.ka=1-Math.exp(-1/(sr*.12));this.ke=1-Math.exp(-1/(sr*.03));
var y=this;this.port.onmessage=function(e){if(e.data==='fin')y.vivo=false}}
process(I,O){var X=I[0],Y=O[0],n=Y[0].length,i,c,k,j,v,e,pk,obj,C,N=this.N,Q=N+2,L=this.L+1,T=this.tope;
if(!X||!X.length){if(!this.vivo)return false}
var D=this.go||this.es||this.an!==1,H=this.H,U=.43,xl,xr,M,S,B,A;
for(i=0;i<n;i++){pk=0;
if(D){xl=X&&X.length?X[0][i]:0;xr=X&&X.length>1?X[1][i]:xl;if(xl!==xl)xl=0;if(xr!==xr)xr=0;
M=paso(this.sub,(xl+xr)*.5+MIN);S=(xl-xr)*.5+MIN;this.sl+=(S-this.sl)*this.k1;S=(S-this.sl)*this.an;/* grave centrado */
B=paso(this.lo,M);A=paso(this.al_,M);
/* graves: el tope sale del máximo de los últimos 12-24 ms, así la onda del bajo no se deforma */
e=B<0?-B:B;if(e>this.p1)this.p1=e;if(++this.bn>=this.bl){this.bn=0;this.p2=this.p1;this.p1=0}e=this.p1>this.p2?this.p1:this.p2;
v=e>U?Math.pow(U/e,this.go):1;this.gb+=(v-this.gb)*(v<this.gb?this.kb:this.kr);
/* eses: agudos comparados con lo que suena en conjunto */
e=A<0?-A:A;this.ea+=(e-this.ea)*(e>this.ea?this.kf:this.km*.6);e=M<0?-M:M;this.et+=(e-this.et)*this.kt;v=this.ea/(this.et*1.15+.004);v=v>1?1/(1+(v-1)*this.es):1;if(v<.6)v=.6;this.gs+=(v-this.gs)*(v<this.gs?this.kf:this.km);
k=this.mi;var dM=this.mM[k],dB=this.mB[k],dS=this.mS[k],dA=this.mA[k];this.mM[k]=M;this.mB[k]=B;this.mS[k]=S;this.mA[k]=A;this.mi=k+1===H?0:k+1;
M=dM+(this.gb-1)*dB+(this.gs-1)*dA;xl=M+dS;xr=M-dS}
for(c=0;c<2;c++){C=this.ch[c];v=D?(c?xr:xl):X&&X.length?X[X.length>c?c:0][i]:0;if(v!==v)v=0;v+=MIN;
 var s=v;
 if(this.cu){e=paso(C.g2,paso(C.g1,v));C.ge+=(Math.abs(e)-C.ge)*this.ke;var r=e/(C.ge*2.2+1e-4);r=r>1.6?1.6:r<-1.6?-1.6:r;var ar=r<0?-r:r;
  /* 2.º y 3.er armónico, con el volumen del propio bajo */
  s=paso(C.q1,s)+paso(C.g4,paso(C.g3,(ar*1.1+r*r*r*.55)*C.ge*2.2))*this.cu}
 if(this.aire){e=paso(C.a2,paso(C.a1,v));C.ae+=(Math.abs(e)-C.ae)*this.ke;s+=paso(C.a3,e*e/(C.ae*2+1e-4))*this.aire}
 C.d[this.w]=s;
 var h=C.h,b=this.hi;h[b]=h[b+NT]=s;e=s<0?-s:s;if(e>pk)pk=e}
this.hi=this.hi+1===NT?0:this.hi+1;
/* pico real: solo hace falta calcularlo cerca de donde la señal ya va alta */
if(pk>T*.5)this.al=NT;
if(this.al>0){this.al--;b=this.hi;for(c=0;c<2;c++){h=this.ch[c].h;var z1=0,z2=0,z3=0;for(j=0;j<NT;j++){v=h[b+j];z1+=F1[j]*v;z2+=F2[j]*v;z3+=F3[j]*v}if(z1<0)z1=-z1;if(z2<0)z2=-z2;if(z3<0)z3=-z3;if(z1>pk)pk=z1;if(z2>pk)pk=z2;if(z3>pk)pk=z3}}
obj=pk>T?T/pk:1;
/* cola monótona: el objetivo más bajo de los últimos N */
while(this.qn&&this.qv[(this.q0+this.qn-1)%Q]>=obj)this.qn--;k=(this.q0+this.qn)%Q;this.qv[k]=obj;this.qi[k]=this.n;this.qn++;if(this.qi[this.q0]<=this.n-N){this.q0=(this.q0+1)%Q;this.qn--}this.n++;
var m=this.qv[this.q0];
/* suelta en dos tiempos: rápido tras un golpe suelto, lento cuando la canción aprieta seguido (así no bombea) */
this.ge+=(m-this.ge)*(m<this.ge?this.ka:this.kl);
var meta=m;if(m>this.gr){var tp=this.ge+(1-this.ge)*.35;meta=m<tp?m:tp>this.gr?tp:m;this.gr+=(meta-this.gr)*(meta===m&&tp<=this.gr?this.kl:this.ks)}else this.gr=m;
if(this.gr>m)this.gr=m;
this.bs+=this.gr-this.bx[this.bi];this.bx[this.bi]=this.gr;this.bi=(this.bi+1)%N;
var g=this.bs/N,rd=this.w+1;if(rd>=L)rd=0;
for(c=0;c<2;c++){v=this.ch[c].d[rd]*g;if(Y[c])Y[c][i]=v>.95?.95:v<-.95?-.95:v}
this.w=rd}
if((this.n&65535)<n){var t=0;for(i=0;i<N;i++)t+=this.bx[i];this.bs=t}/* que no se acumule el redondeo */
return this.vivo}}
registerProcessor('mr-acabado',Acabado)})();
