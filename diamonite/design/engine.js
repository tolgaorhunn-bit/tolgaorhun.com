/* Diamonite takı motoru. Müşteri sayfası ve stüdyo aynı dosyayı kullanır.
   Ölçüler milimetredir. Seçenekleri ve örnek fiyatları CATALOG içinden değiştirin. */
window.Diamonite=(()=>{
/* model: ad, name, örnek işçilik QAR
   stone: ad, name, örnek QAR/ct, renkler · metal: ad, name, düğme rengi, örnek QAR, 3B rengi */
const O={
model:[['Tektaş','Solitaire',1500],['Haleli','Halo',3200],['Üçtaş','Three stone',4800],['Taşlı bant','Pavé band',3600],['Çerçeveli','Bezel',1900],['Çift bant','Double band',2400]],
// ad, name, karat başına örnek fiyat (QAR), renkler [ad, name, hex]
stone:[['Pırlanta','Diamond',15000,[['Renksiz','Colourless','#fbfcff'],['Şampanya','Champagne','#f0c896'],['Siyah','Black','#15151a']]],
['Safir','Sapphire',5200,[['Mavi','Blue','#2350d8'],['Pembe','Pink','#f55fa8'],['Sarı','Yellow','#ffd22e']]],
['Zümrüt','Emerald',6800,[['Koyu yeşil','Deep green','#0a9a5a'],['Açık yeşil','Light green','#5fd79a']]],
['Yakut','Ruby',7600,[['Kırmızı','Red','#e0102f'],['Pembemsi kırmızı','Pinkish red','#f0305f']]],
['Akuamarin','Aquamarine',1500,[['Açık mavi','Light blue','#a4e2f5'],['Deniz mavisi','Sea blue','#5cc4e6']]],
['Morganit','Morganite',1300,[['Şeftali','Peach','#ffc3a6'],['Pudra','Blush','#ffb9c4']]]],
cut:[['Yuvarlak','Round'],['Oval','Oval'],['Kare','Square'],['Dikdörtgen','Rectangular'],['Damla','Pear'],['Yastık','Cushion'],['Trilliant','Trilliant'],['Markiz','Marquise'],['Kalp','Heart'],['Fantezi','Fancy']],
metal:[['Sarı altın','Yellow gold','#f2bd5c',2600,'#f0b848'],['Beyaz altın','White gold','#e4e2de',2800,'#e6e3dd'],['Rose altın','Rose gold','#eda488',2600,'#ee9f82'],['Platin','Platinum','#d3d8de',3600,'#cfd4da'],['Gümüş','Silver','#dfe1e4',350,'#e9eaec']],
/* müşteri sayfasındaki metal soruları: ad, name, alt seçenekler (metal sırası) */
metalGroup:[['Altın','Gold',[0,1,2]],['Gümüş','Silver',[4]]],
/* takı türü: ad, name, tasarımlar [ad, name, örnek işçilik QAR, ölçü ayarları] */
type:[['Yüzük','Ring',[['Tektaş','Solitaire',1500,{}],['Haleli','Halo',3200,{halo:1,pave:1,paveMm:.9}],['Üçtaş','Three stone',4800,{sides:1}],['Taşlı bant','Pavé band',3600,{pave:1,paveMm:1.3,bandW:2}],['Çerçeveli','Bezel',1900,{setting:2,bandW:2.2}],['Çift bant','Double band',2400,{bands:2,bandW:1.3}]]],
['Kolye','Necklace',[['Tektaş','Solitaire',1400,{}],['Haleli','Halo',2900,{halo:1}],['Çerçeveli','Bezel',1700,{setting:2}]]],
['Küpe','Earrings',[['Çivili','Stud',1600,{}],['Haleli','Halo',3800,{halo:1}],['Sallantılı','Drop',2400,{style:1}]]],
['Bileklik','Bracelet',[['Zincir','Chain',1900,{}],['Haleli zincir','Halo chain',3400,{halo:1}],['Kelepçe','Bangle',3900,{style:1,bandW:3,bandT:2}]]]]};
const CT=[.5,.75,1,1.25,1.5,1.75,2,2.25,2.5,2.75,3],SZ=[0];for(let i=46;i<=64;i++)SZ.push(i);
const SG=[3.52,4,2.96,4,2.96,2.8];/* taş yoğunlukları, O.stone sırasıyla */
const K=['model','stone','color','cut','ct','metal','ring'],RAD=[6,6,3,6,11,4,20];
/* kod: seçimler + kontrol hanesi; veritabanı gerekmez */
/* yeni kod: DM-tasarım-taş kodu. Taşın bilgisi Excel'den gelir */
const chk=(n,id)=>[...id].reduce((a,c)=>(a*7+c.charCodeAt(0))%31,n%31);
const enc2=S=>{const n=(((S.type+(S.own?4:0))*6+S.design)*5+S.metal)*20+S.ring;return'DM-'+(n*31+chk(n,S.id)).toString(36).toUpperCase().padStart(4,'0')+'-'+S.id};
const dec2=s=>{const m=/^(?:DM[- ]?)?([0-9A-Z]{4})[- ]([0-9A-Z]{1,16})$/.exec(String(s).trim().toUpperCase());if(!m)return;const v=parseInt(m[1],36),n=Math.floor(v/31);if(v%31!==chk(n,m[2])||n>=4800)return;const S={ring:n%20,metal:Math.floor(n/20)%5,design:Math.floor(n/100)%6,type:Math.floor(n/600)%4,own:n>=2400,id:m[2]};return O.type[S.type]?.[2][S.design]?S:undefined};
const spec2=(S,t)=>({...BASE,...O.type[S.type][2][S.design][3],type:S.type,metal:S.metal,size:SZ[S.ring]||54,...stockSpec(t)});
const stockSpec=t=>t?{cut:t.cut,ct:t.ct,hex:t.hex,hex2:t.hex2||null,dims:t.dims,ratio:[0,6,8].includes(t.cut)?0:t.dims[0]/t.dims[1]}:{};
const enc=S=>{let n=0;K.forEach((k,i)=>n=n*RAD[i]+S[k]);return'DM-'+(n*31+n%31).toString(36).toUpperCase().padStart(6,'0')};
const dec=s=>{const m=String(s).trim().toUpperCase().replace(/^DM[- ]?/,'');if(!/^[0-9A-Z]{4,7}$/.test(m))return;const v=parseInt(m,36);let n=Math.floor(v/31);if(v%31!==n%31)return;const r={};for(let i=K.length-1;i>=0;i--){r[K[i]]=n%RAD[i];n=Math.floor(n/RAD[i])}if(n||r.color>=O.stone[r.stone][3].length)return;return r};
const BASE={type:0,style:0,hex:null,hex2:null,dims:null,stone:0,color:0,cut:0,ct:1,ratio:0,setting:0,lift:0,halo:0,haloMm:1,sides:0,sideCut:-1,sideStone:0,sideColor:0,sideScale:.66,pave:0,paveMm:1.1,bands:1,bandW:1.8,bandT:1.6,profile:0,metal:0,finish:0,size:54};
/* müşterinin seçimi -> ayrıntılı ölçüler */
const toSpec=S=>({...BASE,stone:S.stone,color:S.color,cut:S.cut,ct:CT[S.ct],metal:S.metal,size:SZ[S.ring]||54,...[{},{halo:1,pave:1,paveMm:.9},{sides:1},{pave:1,paveMm:1.3,bandW:2},{setting:2,bandW:2.2},{bands:2,bandW:1.3}][S.model]});
const METAL=['#ffd08a','#f1eee8','#f7a98a','#e6eaef','#f4f5f7'];
const U=8.5;/* 1 sahne birimi = 8,5 mm */
const scaleOf=(ct,stone)=>.3824*Math.cbrt(ct*3.52/SG[stone]);

const create=(box,opt={})=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,rad=d=>d*PI/180;
const R=new THREE.WebGLRenderer({antialias:false,alpha:true,powerPreference:'high-performance'});R.autoClear=false;R.setClearColor(0,0);
const el=R.domElement;box.prepend(el);
/* yörünge: pitch > yaw > ayna > takı */
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,1,.05,80),root=new THREE.Group(),yaw=new THREE.Group(),flip=new THREE.Group();sc.add(root);root.add(yaw);yaw.add(flip);
/* siyah stüdyo: keskin kenarlı ışık panelleri */
const LIGHT=`float pan(vec3 d,vec3 L,vec3 U,float w,float h,float s){L=normalize(L);vec3 X=normalize(cross(U,L)),Y=cross(L,X);float t=dot(d,L);if(t<.02)return 0.;vec2 q=vec2(dot(d,X),dot(d,Y))/t;vec2 e=smoothstep(vec2(w,h)+s,vec2(w,h)-s,abs(q));return e.x*e.y*(.62+.38*q.y/h);}
vec3 studio(vec3 d,float s){vec3 c=vec3(.012,.010,.018)+vec3(.05,.035,.09)*max(-d.y,0.)*.5;
c+=vec3(1.,.985,.96)*3.1*pan(d,vec3(-.25,1.,.25),vec3(0.,0.,1.),.95,.30,s);
c+=vec3(1.,.97,.93)*2.5*pan(d,vec3(-1.,.28,.42),vec3(0.,1.,0.),.15,.95,s);
c+=vec3(.93,.96,1.)*2.2*pan(d,vec3(1.,.22,.30),vec3(0.,1.,0.),.10,.80,s);
c+=vec3(1.)*1.5*pan(d,vec3(.35,.42,1.),vec3(0.,1.,0.),.34,.10,s);
c+=vec3(1.,.95,.9)*1.7*pan(d,vec3(-.5,.35,-1.),vec3(0.,1.,0.),.55,.12,s);
c+=vec3(.9,.94,1.)*1.3*pan(d,vec3(.7,-.12,-1.),vec3(0.,1.,0.),.10,.60,s);
c+=vec3(1.)*.7*pan(d,vec3(0.,-.55,1.),vec3(0.,1.,0.),.8,.07,s);c+=vec3(1.,.97,.92)*1.5*pan(d,vec3(-.45,.75,1.),vec3(0.,1.,0.),.05,.55,s);c+=vec3(1.)*1.2*pan(d,vec3(1.,.8,-.5),vec3(0.,1.,0.),.35,.06,s);c+=vec3(1.,.96,.9)*.9*pan(d,vec3(-1.,-.25,-.3),vec3(0.,1.,0.),.09,.5,s);return c;}`;
const metal=new THREE.ShaderMaterial({side:2,uniforms:{f0:{value:V(1,.7,.3)},soft:{value:.03},up:{value:V(0,1,0)},mir:{value:0},fl:{value:0}},
vertexShader:`varying vec3 N,P;void main(){vec4 q=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
vec4 w=modelMatrix*q;P=w.xyz;N=mat3(modelMatrix)*n;gl_Position=projectionMatrix*viewMatrix*w;}`,
fragmentShader:`precision highp float;varying vec3 N,P;uniform vec3 f0,up;uniform float soft,mir,fl;${LIGHT}
void main(){vec3 v=normalize(P-cameraPosition),n=normalize(N);if(dot(n,v)>0.)n=-n;vec3 q=P,w=v;if(mir>.5){n-=2.*dot(n,up)*up;w-=2.*dot(w,up)*up;q-=2.*(dot(q,up)-fl)*up;}
vec3 R=reflect(w,n);float c=clamp(-dot(w,n),0.,1.);vec3 F=f0+(1.-f0)*pow(1.-c,5.);
vec3 L=studio(normalize(R+q*.16),soft);vec3 R2=reflect(R,normalize(n+vec3(.25,-.5,.2)));vec3 L2=studio(normalize(R2-q*.2),soft+.05);
vec3 col=F*L+F*f0*L2*.34+f0*f0*(.010+.018*max(n.y,0.));col*=1.75;col=1.-exp(-col*1.15);col=pow(col,vec3(.4545));
float a=mir>.5?.46*exp(-max(fl-dot(P,up),0.)*1.5):1.;gl_FragColor=vec4(col*a,a);}`});
/* kesimler düzlemlerle tanımlanır; ışın taşın içinde gerçek yansımalarla izlenir */
const rect=(a,b,c)=>u=>Math.min(1e9,Math.abs(u[0])*a+Math.abs(u[1])*b,...[]) -Math.min(Math.abs(u[0]),Math.abs(u[1]))*c;
const sup=[()=>1,u=>Math.hypot(.86*u[0],1.18*u[1]),rect(.9,.9,.06),rect(.76,1.08,.2),u=>Math.max(.84*Math.hypot(...u)-.22*u[1],1.42*u[1]),u=>Math.pow(Math.pow(Math.abs(.92*u[0]),1.45)+Math.pow(Math.abs(1.02*u[1]),1.45),1/1.45),
 u=>Math.max(-u[1]*.72,u[1]*.36+Math.abs(u[0])*.6235)+.28*Math.hypot(...u),u=>{const L=1.45,W=.72,Q=(L*L+W*W)/(2*W),n=Math.hypot(...u);return Math.abs(u[1])<=L/Q*n?Q*n-(Q-W)*Math.abs(u[0]):L*Math.abs(u[1])},
 u=>Math.max(.46*Math.abs(u[0])+.36*u[1]+.54*Math.hypot(...u),-1.04*u[1])];sup.push(sup[5]);
const halfHeart=u=>Math.max(.46*u[0]+.36*u[1]+.54*Math.hypot(...u),-1.04*u[1]);
const dirs=(n,o=0)=>[...Array(n)].map((_,i)=>{const a=(i+o)/n*2*PI;return[Math.sin(a),Math.cos(a)]});
const gems={};
const base=k=>(sup[k]([0,1])+sup[k]([0,-1]))/(sup[k]([1,0])+sup[k]([-1,0]));
const gem=(k,q=0)=>{const id=k+'_'+(+q).toFixed(2);if(gems[id])return gems[id];const st=q&&k?Math.sqrt(base(k)/q):1,h=u=>sup[k]([u[0]*st,u[1]/st]),H=k===8,P=[],hm=H?.62:Math.min(...dirs(32).map(h));
 const add=(u,b,at,y,s)=>{const sn=Math.sin(rad(b)),c=Math.cos(rad(b))*s;P.push([u[0]*sn,c,u[1]*sn,at*sn+y*c])};
 if(k===3){for(const u of dirs(8)){const d=h(u);add(u,58,d,0,1);add(u,34,d-.1,.16,1);add(u,64,d,0,-1);add(u,48,d-.14,-.287,-1);add(u,32,d-.36,-.531,-1);add(u,90,d,0,1)}P.push([0,1,0,.25])}
 else if(k===2){for(const u of dirs(4)){const d=h(u);add(u,48,d,0,1);add(u,30,d-.13,.144,1);add(u,62,d,0,-1);add(u,52,d-.14,-.263,-1);add(u,43,d-.32,-.493,-1);add(u,90,d,0,1)}for(const u of dirs(4,.5)){const d=h(u);add(u,44,d,0,1);add(u,48,d,0,-1);add(u,90,d,0,1)}for(const u of dirs(8,.5)){const d=h(u);add(u,45,d*.99,0,-1)}P.push([0,1,0,.22])}
 else if(H){const g=u=>halfHeart([u[0]*st,u[1]/st]),ok=u=>u[1]>.02||u[0]>.02;for(const u of dirs(12,.5).filter(ok)){add(u,34,g(u),0,1);add(u,41,g(u),0,-1)}for(const u of dirs(24).filter(ok)){add(u,43,g(u),.012,1);add(u,44.5,g(u),-.012,-1);add(u,90,g(u),0,1)}for(const u of dirs(12).filter(ok))add(u,23,g(u)*.80,g(u)*.13,1);P.push([-1,0,0,0],[0,1,0,.185])}
 else if(k===6){for(const u of dirs(6)){add(u,34,h(u),0,1);add(u,41,h(u),0,-1)}for(const u of dirs(12,.5)){add(u,41,h(u),.012,1);add(u,43.5,h(u),-.012,-1)}for(const u of dirs(24))add(u,90,h(u),0,1);for(const u of dirs(6,.5)){add(u,21,h(u)*.76,h(u)*.155,1);add(u,34.5,h(u)*.5,-h(u)*.455,-1)}P.push([0,1,0,hm*.27])}
 else{for(const u of dirs(8)){add(u,34,h(u),0,1);add(u,41,h(u),0,-1)}for(const u of dirs(16,.5)){add(u,41,h(u),.012,1);add(u,43.5,h(u),-.012,-1);if(k!==7)add(u,90,h(u),0,1)}if(k===7)for(const u of dirs(24,.5))add(u,90,h(u),0,1);for(const u of dirs(8,.5))add(u,21,h(u)*.74,h(u)*.166,1);for(const u of dirs(8,.5))add(u,34.5,h(u)*.5,-h(u)*.462,-1);for(const u of dirs(8))add(u,27,h(u)*.80,h(u)*.150,1);P.push([0,1,0,hm*.29])}
 const pts=P.map(()=>[]),n=P.length;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){const A=V(...P[a]),B=V(...P[b]),C=V(...P[c]),bc=B.clone().cross(C),D=A.dot(bc);if(Math.abs(D)<1e-6)continue;
  const p=bc.multiplyScalar(P[a][3]).add(C.clone().cross(A).multiplyScalar(P[b][3])).add(A.clone().cross(B).multiplyScalar(P[c][3])).divideScalar(D);
  if(P.every(q=>q[0]*p.x+q[1]*p.y+q[2]*p.z<=q[3]+1e-5))for(const i of[a,b,c])if(!pts[i].some(q=>q.distanceTo(p)<1e-4))pts[i].push(p)}
 const pos=[],keep=[];let low=0;
 pts.forEach((q,i)=>{if(q.length<3)return;keep.push(P[i]);const N=V(...P[i]),c=q.reduce((s,p)=>s.add(p),V(0,0,0)).divideScalar(q.length),x=q[0].clone().sub(c).normalize(),y=N.clone().cross(x);
  q.sort((a,b)=>{const f=p=>{const d=p.clone().sub(c);return Math.atan2(d.dot(y),d.dot(x))};return f(a)-f(b)});
  for(let j=1;j<q.length-1;j++)for(const p of[q[0],q[j],q[j+1]]){pos.push(p.x,p.y,p.z);low=Math.min(low,p.y)}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 const pl=keep.slice(0,104).map(p=>new THREE.Vector4(...p));const cnt=pl.length;while(pl.length<104)pl.push(new THREE.Vector4(0,1,0,99));
 const U=dirs(96).filter(u=>!H||u[1]>.02||u[0]>.02).map(u=>[u,H?halfHeart([u[0]*st,u[1]/st]):h(u)]),rho=a=>{const d=[H?Math.abs(Math.sin(a)):Math.sin(a),Math.cos(a)];let m=9;for(const[u,s]of U){const t=u[0]*d[0]+u[1]*d[1];if(t>.01)m=Math.min(m,s/t)}return m};
 return gems[id]={h,g,pl,cnt,low,rho,top:H?.185:hm*.29}};
const VS='varying vec3 p,W;void main(){p=position;W=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const FS=`precision highp float;varying vec3 p,W;uniform vec3 up;uniform float mir,fl,lum,gain;uniform vec4 pl[104];uniform int cnt;uniform vec3 eye,tint;uniform mat3 rot;uniform float ior,dens,disp;uniform int hops;uniform vec3 tint2;uniform float two,sym;
${LIGHT}
float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
/* taş için: paneller + kadife üstünde pırıltı veren nokta ışıklar */
vec3 env(vec3 d){d=normalize(rot*d);vec3 c=studio(d,.05)*1.55+vec3(.055,.05,.075)*lum;float e=asin(clamp(d.y,-1.,1.)),z=atan(d.x,d.z);
vec2 g=vec2(z*2.55,e*3.2),i=floor(g),f=fract(g)-.5;float k=hs(i);f-=(vec2(hs(i+7.),hs(i+13.))-.5)*.4;float sp=smoothstep(.24,.12,length(f))*step(.52,k);
c+=mix(vec3(1.,.93,.84),vec3(.86,.94,1.),hs(i+3.))*sp*(1.1+2.6*hs(i+5.))*smoothstep(-.75,.1,d.y);return c+lum*.16*(.5+.5*d.y);}
float hit(vec3 o,vec3 d,out vec3 n){float t=1e3;n=vec3(0.,1.,0.);for(int i=0;i<104;i++){if(i>=cnt)break;float k=dot(pl[i].xyz,d);if(k>1e-5){float s=(pl[i].w-dot(pl[i].xyz,o))/k;if(s<t){t=s;n=pl[i].xyz;}}}return max(t,0.);}
float fr(float c,float e){float r=(1.-e)/(1.+e);r*=r;return r+(1.-r)*pow(1.-clamp(c,0.,1.),5.);}
void main(){vec3 d=normalize(p-eye),n=vec3(0.,1.,0.);float m=-9.,m2=-9.;for(int i=0;i<104;i++){if(i>=cnt)break;float k=dot(pl[i].xyz,p)-pl[i].w;if(k>m){m2=m;m=k;n=pl[i].xyz;}else if(k>m2)m2=k;}
float f=fr(-dot(d,n),ior);vec3 tt=two>.5?mix(tint,tint2,smoothstep(-.4,.4,p.z)):tint;vec3 col=f*studio(normalize(rot*reflect(d,n)),.03)*.85,thr=(1.-f)*mix(vec3(1.),tt/max(max(tt.r,tt.g),tt.b),.62),o=p,r=refract(d,n,1./ior),ab=(1.-tint)*dens,sg=vec3(1.);vec3 ab2=(1.-tint2)*dens;
for(int b=0;b<8;b++){if(b>=hops)break;vec3 q;float t=hit(o,r,q);vec3 md=o+r*t*.5;o+=r*t;thr*=exp(-(two>.5?mix(ab,ab2,smoothstep(-.4,.4,md.z)):ab)*t);if(sym>.5&&q.x<-.99&&abs(o.x)<.004){r.x=-r.x;sg.x=-sg.x;o.x=2e-4;continue;}vec3 x=refract(r,-q,ior);
if(dot(x,x)>.01){float g=fr(dot(x,q),ior);vec3 xr=refract(r,-q,ior-disp),xb=refract(r,-q,ior+disp);if(dot(xb,xb)<.01)xb=x;if(dot(xr,xr)<.01)xr=x;col+=thr*(1.-g)*vec3(env(xr*sg).r,env(x*sg).g,env(xb*sg).b);thr*=g;}
r=reflect(r,q);o-=q*1e-4;}
col+=thr*env(r*sg)*.5;if(hops>4)col+=mix(tint,vec3(1.),.5)*.10*smoothstep(.0028,.0,m-m2);
col=1.-exp(-col*1.5*gain);col=pow(col,vec3(.4545));float a=mir>.5?.46*exp(-max(fl-dot(W,up),0.)*1.5):1.;gl_FragColor=vec4(col*a,a);}`;
let stones=[],info={};
const mk=(k,hex,s,hops,ratio,hex2)=>{if(k===8){const g=new THREE.Group();for(const x of[1,-1]){const m=mk1(k,hex,s,hops,ratio,hex2);m.scale.x*=x;g.add(m)}return g}return mk1(k,hex,s,hops,ratio,hex2)};
const mk1=(k,hex,s,hops,ratio,hex2)=>{const G=gem(k,ratio),c2=new THREE.Color(hex2||hex).convertSRGBToLinear(),c=new THREE.Color(hex).convertSRGBToLinear(),dia=hex==='#fbfcff',m=new THREE.Mesh(G.g,new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:{pl:{value:G.pl},cnt:{value:G.cnt},eye:{value:V(0,0,5)},tint:{value:V(c.r,c.g,c.b)},rot:{value:new THREE.Matrix3()},ior:{value:dia||hex==='#f0c896'||hex==='#15151a'?2.3:1.77},dens:{value:dia?.15:hex==='#15151a'?5:Math.min(c.r,c.g,c.b)>.2?.75:k===3?1.5:1.75},disp:{value:dia?.055:.015},hops:{value:hops},tint2:{value:V(c2.r,c2.g,c2.b)},two:{value:hex2?1:0},sym:{value:k===8?1:0},gain:{value:1.12},lum:{value:Math.pow((c.r+c.g+c.b)/3,.8)},up:{value:V(0,1,0)},mir:{value:0},fl:{value:0}}}));m.userData.h=hops;m.scale.setScalar(s);stones.push(m);return m};
const tube=(pts,r,closed=true)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,closed,'catmullrom',.5),closed?140:28,r,14,closed),metal);
/* kalınlığı değişen, ucu yuvarlanan çubuk: tırnak ve omuzlar */
const horn=(pts,f,seg=44,rs=16)=>{const c=new THREE.CatmullRomCurve3(pts),g=new THREE.TubeGeometry(c,seg,1,rs,false),p=g.attributes.position,q=V(),o=V();for(let i=0;i<=seg;i++){const u=i/seg,r=f(u);c.getPointAt(u,o);for(let j=0;j<=rs;j++){const k=i*(rs+1)+j;q.fromBufferAttribute(p,k).sub(o).multiplyScalar(r).add(o);p.setXYZ(k,q.x,q.y,q.z)}}g.computeVertexNormals();return new THREE.Mesh(g,metal)};
const tip=u=>u>.9?Math.sqrt(Math.max(.0004,1-Math.pow((u-.9)/.1,2))):1;
const bar=(pts,r)=>horn(pts,u=>r*tip(u)*(u<.04?.8+u*5:1),28,14);
const claw=(pts,r)=>horn(pts,u=>r*(.78+.34*Math.sin(Math.min(1,u*1.25)*PI*.62))*tip(u)*(u>.7?1-(u-.7)*.75:1));
const beads=(L,r)=>{if(!L.length)return new THREE.Group();const m=new THREE.InstancedMesh(new THREE.SphereGeometry(r,10,8),metal,L.length),x=new THREE.Matrix4();L.forEach((p,i)=>m.setMatrixAt(i,x.makeTranslation(p.x,p.y,p.z)));m.userData.chain=1;m.frustumCulled=false;return m};
const prof=[[.96,.4],[.24,.24],[1.35,.4]];/* konfor, düz, bıçak sırtı */
/* bant: üstte incelir (tap), köşesiz ağ */
const band=(w,t,z,ri,kind,tap=0)=>{const A=220,B=44,p=[],ix=[],[e,ie]=prof[kind];for(let i=0;i<A;i++){const a=i/A*2*PI,top=Math.pow(.5+.5*Math.cos(a),2.2),ww=w*(1-tap*top),tt=t*(1+tap*.12*top);for(let j=0;j<B;j++){const b=j/B*2*PI,c=Math.cos(b),k=Math.sin(b),R0=ri+tt/2+Math.sign(c)*Math.pow(Math.abs(c),c<0?ie:e)*tt/2;p.push(Math.sin(a)*R0,Math.cos(a)*R0,z+Math.sign(k)*Math.pow(Math.abs(k),c<0?ie:e)*ww/2);const n=(i+1)%A,m=(j+1)%B;ix.push(i*B+j,n*B+j,i*B+m,n*B+j,n*B+m,i*B+m)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();return new THREE.Mesh(g,metal)};
const loop=(G,s,off,y,n=96)=>dirs(n).map((d,i)=>{const r=G.rho(i/n*2*PI)*s+off;return V(d[0]*r,y,d[1]*r)});
const even=(P,step)=>{const c=new THREE.CatmullRomCurve3(P,true),n=Math.round(c.getLength()/step);return c.getSpacedPoints(n).slice(0,n)};
const P4=k=>k===6?[60,180,300]:k===7?[0,180,62,118,242,298]:k===8?[180,48,312,112,248]:k===4?[0,72,140,220,288]:k===3?[32,148,212,328]:[45,135,225,315],P6=k=>k===6?[0,60,120,180,240,300]:k>6&&k<9?P4(k):k===4?[0,58,122,180,238,302]:k===3||k===2?[...P4(k),90,270]:[30,90,150,210,270,330];
const head=(k,s,hex,setting,lift,ratio,hex2)=>{const g=new THREE.Group(),G=gem(k,ratio),d=-G.low*s;g.add(mk(k,hex,s,6,ratio,hex2));
 const post=q=>{if(lift>.01)g.add(bar([V(0,-d-lift-.05,0),V(0,-d-lift*.5,0),V(0,-d-.02,0)],q))};
 if(setting===2){const w=loop(G,s,.022,0);for(const[y,r,o]of[[.03,.032,0],[-.02,.036,.004],[-.07,.034,-.004]])g.add(tube(w.map(p=>p.clone().multiplyScalar(1+o).setY(y)),r));g.add(tube(loop(G,s*.62,0,-d*.6),.026));for(const a of[45,135,225,315].map(rad)){const r=G.rho(a)*s;g.add(bar([V(Math.sin(a)*r,-.07,Math.cos(a)*r),V(Math.sin(a)*r*.62,-d*.6,Math.cos(a)*r*.62),V(0,-d-.06,0)],.026))}post(.05)}
 else{const q=Math.min(.034,.09*s+.004)*(setting===1?.9:1);for(const D of(setting===1?P6(k):P4(k))){const a=rad(D),r=G.rho(a)*s,x=Math.sin(a),z=Math.cos(a);g.add(claw([V(x*r*.10,-d-.04,z*r*.10),V(x*r*.56,-d*.60,z*r*.56),V(x*(r+q*.35),-.03,z*(r+q*.35)),V(x*(r+q*.1),G.top*s*.36,z*(r+q*.1)),V(x*(r-q*1.1),G.top*s*.80,z*(r-q*1.1)),V(x*(r-q*2.7),G.top*s*.97,z*(r-q*2.7))],q*1.12))}
 g.add(tube(loop(G,s*.55,0,-d*.62),.024));g.add(tube(loop(G,s*.80,0,-d*.26),.017));post(.045)}
 return Object.assign(g,{d,G})};
let dirty=1,spec=null,want=null,topY=1.1,body=new THREE.Group();flip.add(body);
const W='#fbfcff',hexOf=(s,c)=>(O.stone[s][3][c]||O.stone[s][3][0])[2];
const oneCt=mm=>Math.pow(mm/6.5,3);
/* zincir: her halka ayrı; ağırlık ve STL hesabına girmez */
const link=new THREE.TorusGeometry(.05,.0155,8,16);link.scale(1.35,.8,1);
const chain=(pts,k=1,closed=false)=>{const g=new THREE.Group(),c=new THREE.CatmullRomCurve3(pts,closed),n=Math.round(c.getLength()/(.094*k));for(let i=0;i<=n;i++){const m=new THREE.Mesh(link,metal),q=c.getPointAt(i/n),t=c.getTangentAt(i/n);m.position.copy(q);m.quaternion.setFromUnitVectors(V(1,0,0),t);m.rotateX(i%2?PI*.28:-PI*.28);m.scale.setScalar(k);m.userData.chain=1;g.add(m)}return g};
const hoop=(R0,r)=>new THREE.Mesh(new THREE.TorusGeometry(R0,r,10,32),metal);
/* orta taş + yuva + hale */
const jewel=(P,s,lift,bag)=>{const h=head(P.cut,s,P.hex||hexOf(P.stone,P.color),P.setting,lift,P.ratio,P.hex2),G=h.G,hr=P.haloMm/2/U;let off=0;
 for(let H=0;H<P.halo;H++){off=hr+.022+H*(hr*2+.012);const y=-H*.03,L=even(loop(G,s,off,0),hr*2.12);
  for(const p of L){const g=mk(0,W,hr,3);g.position.set(p.x,y,p.z);h.add(g)}{const M=L.map((p,i)=>{const q=L[(i+1)%L.length];return p.clone().add(q).multiplyScalar(.5)}),o=[];for(const p of M){const l=Math.hypot(p.x,p.z);for(const e of[-.62,.62])o.push(V(p.x*(1+e*hr/l),y+hr*.16,p.z*(1+e*hr/l)))}h.add(beads(o,hr*.17))}bag.melee+=L.length;bag.mct+=L.length*oneCt(P.haloMm);
  h.add(tube(loop(G,s,off,y-hr*.8),hr*.78));if(H===P.halo-1)h.add(tube(loop(G,s,off+hr+.008,y-.008),.017))}
 if(P.halo){h.add(tube(loop(G,s*.7,0,-h.d*.42),.024));for(const a of[45,135,225,315].map(rad)){const r=G.rho(a)*s;h.add(bar([V(0,-h.d,0),V(Math.sin(a)*r*.7,-h.d*.42,Math.cos(a)*r*.7),V(Math.sin(a)*(r+.05),-.05,Math.cos(a)*(r+.05))],.024))}}
 h.edge=P.halo?off+hr:P.setting===2?.05:.02;return h};
/* taşı öne çevirir: masa +z, damlanın ucu yukarı */
const front=h=>{const g=new THREE.Group();h.rotation.y=PI;g.add(h);g.rotation.x=PI/2;const o=new THREE.Group();o.add(g);return o};
const rebuild=P=>{spec=P;
 for(const c of[...body.children]){body.remove(c);c.traverse(o=>{if(o.isMesh){if(o.material!==metal)o.material.dispose();else if(o.geometry!==link)o.geometry.dispose()}})}stones=[];
 {const c=new THREE.Color(METAL[P.metal]).convertSRGBToLinear();metal.uniforms.f0.value.set(c.r,c.g,c.b);metal.uniforms.soft.value=[.03,.5,.22][P.finish]}
 const G=gem(P.cut,P.ratio),wd0=G.h([1,0])+G.h([-1,0]),s=P.dims?P.dims[P.cut===6||P.cut===8?0:1]/U/wd0:scaleOf(P.ct,P.stone),lift=P.type===0||P.type===3?P.lift/U:0,bag={melee:0,mct:0};let sct=0,ri=P.size/(2*PI)/U,t=P.bandT/U,w=P.bandW/U;
 body.rotation.set(0,0,0);body.position.set(0,0,0);let stoneAt=V(0,0,0);
 if(P.type===1){const h=jewel(P,s,0,bag),o=front(h),up=G.rho(0)*s+h.edge;body.add(o);const b=hoop(.085,.024);b.position.set(0,up+.075,-.02);body.add(b);const b2=hoop(.115,.03);b2.rotation.y=PI/2;b2.scale.y=1.25;b2.position.set(0,up+.27,-.02);body.add(b2);
  const y=up+.33,p=[];for(let i=-14;i<=14;i++){const x=i/14*2.5;p.push(V(x,y+1.02*Math.pow(Math.abs(x),1.35)-.02,-.02-.04*x*x))}body.add(chain(p));topY=0}
 else if(P.type===2){const wd=G.rho(PI/2)*s;let e=0;for(const i of[-1,1]){const h=jewel(P,s,0,bag),o=front(h),g=new THREE.Group(),up=G.rho(0)*s+h.edge;e=h.edge;g.add(o);
   if(P.style===1){const top=up+.62;g.add(chain([V(0,up+.05,-.03),V(0,(up+top)/2,-.03),V(0,top-.06,-.03)],.95));const bz=mk(0,W,.13,4),bo=new THREE.Group();bz.rotation.x=PI/2;bo.add(bz);const ho=hoop(.135,.03);bo.add(ho);bo.position.set(0,top+.1,0);g.add(bo);g.add(bar([V(0,top+.1,-.08),V(0,top+.1,-.3),V(0,top+.1,-.62)],.026));bag.melee++;bag.mct+=oneCt(.13*2*U);g.position.y=-.42}
   else g.add(bar([V(0,0,-h.d),V(0,0,-h.d-.35),V(0,0,-h.d-.85)],.03));
   g.position.x=i*(wd+h.edge+.3);g.rotation.y=-i*.12;body.add(g)}
  topY=0}
 else{const br=P.type===3;if(br){ri=29/U;t=Math.max(t,.12)}const top=ri+t-.012,h=jewel(P,s,lift,bag),ext=G.rho(PI/2)*s+(P.halo?h.edge:0);h.position.y=top+h.d-.003+lift;if(P.cut===6||P.cut===8)h.rotation.y=PI;
  if(br&&P.style===0){const R0=ri+t/2,a0=Math.asin(Math.min(.6,(ext+.13)/R0)),p=[];h.position.y=R0+h.d*.35;for(let i=0;i<=70;i++){const a=a0+(2*PI-2*a0)*i/70;p.push(V(Math.sin(a)*R0,Math.cos(a)*R0,0))}body.add(chain(p,1.5));for(const i of[-1,1])body.add(bar([V(i*Math.sin(a0)*R0,Math.cos(a0)*R0,0),V(i*(ext*.8+.05),h.position.y-h.d*.32,0),V(i*ext*.45,h.position.y-h.d*.45,0)],.035))}
  else{const gap=P.bands===2?w/2+.05:0,zs=P.bands===2?[gap,-gap]:[0];for(const z of zs)body.add(band(w,t,z,ri,P.profile,br||P.pave||P.bands===2?0:.3));
   if(P.bands===2)for(const z of zs)body.add(bar([V(0,top+h.d*.32,0),V(0,top+.02,z*.75),V(0,top-t*.4,z)],.035));
   if(!br&&P.bands===1&&!P.sides)for(const i of[-1,1]){const a=i*.62,R0=ri+t*.55,yy=h.position.y;body.add(horn([V(Math.sin(a)*R0,Math.cos(a)*R0,0),V(Math.sin(a*.68)*(R0+.055),Math.cos(a*.68)*(R0+.055),0),V(i*Math.max(ext*.62,.17),yy-h.d*.62,0),V(i*ext*.62,yy-h.d*.34,0)],u=>.052-.024*u))}
   let from=(P.setting===2?.14:.09)+ext*.35;
   if(P.sides){const sk=P.sideCut<0?P.cut:P.sideCut,s2=s*P.sideScale,sg=SG[P.sideStone],q=P.sideCut<0?P.ratio:0,G2=gem(sk,q),wd=G2.rho(PI/2)*s2;sct=2*Math.pow(s2/.3824,3)*sg/3.52;
    for(const i of[-1,1]){const a=i*Math.atan2(ext+wd+.03,top+h.d*.96+lift*.6),g=head(sk,s2,hexOf(P.sideStone,P.sideColor),P.setting,0,q),L=top+g.d-.003;g.position.set(Math.sin(a)*L,Math.cos(a)*L,0);g.rotation.z=-a;body.add(g);from=Math.max(from,Math.abs(a)*top+wd*.45)}}
   if(P.pave){const q=Math.min(P.paveMm,P.bandW-.25)/2/U,r0=ri+t+.008,st=q*2.1/r0,b0=from/r0+q/r0,end=[0,PI*.5,PI*.75,PI-st*.5][P.pave],n=Math.max(0,Math.floor((end-b0)/st)+1);
    const bd=[];for(const z of zs)for(const i of[-1,1])for(let j=0;j<n;j++){const a=i*(b0+j*st),am=a+i*st/2;for(const e of[-1,1])bd.push(V(Math.sin(am)*(r0+q*.12),Math.cos(am)*(r0+q*.12),z+e*q*.66));const zz=0,g=mk(0,W,q,3);g.position.set(Math.sin(a)*r0,Math.cos(a)*r0,z);g.rotation.z=-a;body.add(g);bag.melee++;bag.mct+=oneCt(q*2*U)}body.add(beads(bd,q*.19))}}
  body.add(h);topY=h.position.y;stoneAt.set(0,topY,0);
  /* masaya yatık durur; taşın genişliği kadar öne eğilir */
  const half=Math.max(G.rho(0),G.rho(PI))*s+(P.halo?h.edge:.03),lean=Math.atan2(Math.max(0,half-w/2),ri*2+h.d);body.rotation.x=PI/2+(br?0:lean)}
 const o=G.h,mm=x=>Math.round(x*s*U*10)/10;info={w:P.dims?P.dims[1]:mm(o([1,0])+o([-1,0])),l:P.dims?P.dims[0]:mm(o([0,1])+o([0,-1])),depth:P.dims?P.dims[2]:mm(G.top-G.low),...bag,sct,count:P.type===2?2:1,height:P.type===0?Math.round((topY+G.top*s-ri)*U*10)/10:0,inner:Math.round((P.type===3?ri*2*U:P.size/PI)*10)/10};
 /* kadraj ve zemin */
 flip.scale.y=1;flip.position.y=0;root.rotation.set(0,0,0);yaw.rotation.set(0,0,0);root.position.set(0,0,0);root.updateMatrixWorld(true);
 const bx=new THREE.Box3(),tb=new THREE.Box3();body.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||(P.type===1&&o.userData.chain))return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bx.union(tb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))});
 if(P.type===1)bx.max.y+=.35;bx.getCenter(mid);bx.getSize(tb.max);const z=tb.max;floor=bx.min.y;hasFloor=P.type===0||P.type===3;stoneAt.applyMatrix4(body.matrixWorld);foc.copy(stoneAt);
 rad0=P.type===0?Math.hypot(z.x,z.z)*.5*.86:P.type===3?z.x*.56:Math.max(z.y*.62,z.x*.6);
 dirty=1};
let mid=V(),foc=V(),floor=0,rad0=1,hasFloor=true;
/* metal parçaların dünya konumunda üçgenleri, mm */
const tris=f=>{root.updateMatrixWorld(true);const inv=body.matrixWorld.clone().invert(),m=new THREE.Matrix4(),a=V(),b=V(),c=V();root.traverse(o=>{if(!o.isMesh||o.material!==metal||o.userData.chain)return;m.multiplyMatrices(inv,o.matrixWorld);const p=o.geometry.attributes.position,x=o.geometry.index,n=x?x.count:p.count;for(let i=0;i<n;i+=3){const g=j=>x?x.getX(i+j):i+j;for(const[v,j]of[[a,0],[b,1],[c,2]])v.fromBufferAttribute(p,g(j)).applyMatrix4(m).multiplyScalar(U);f(a,b,c)}})};
const flush=()=>{if(want){const w=want;want=null;rebuild(w)}};
const volume=()=>{flush();let v=0,x=V();let cur=0;root.updateMatrixWorld();
 const inv=body.matrixWorld.clone().invert(),m=new THREE.Matrix4(),a=V(),b=V(),c=V();root.traverse(o=>{if(!o.isMesh||o.material!==metal||o.userData.chain)return;cur=0;m.multiplyMatrices(inv,o.matrixWorld);const p=o.geometry.attributes.position,q=o.geometry.index,n=q?q.count:p.count;for(let i=0;i<n;i+=3){const g=j=>q?q.getX(i+j):i+j;a.fromBufferAttribute(p,g(0)).applyMatrix4(m);b.fromBufferAttribute(p,g(1)).applyMatrix4(m);c.fromBufferAttribute(p,g(2)).applyMatrix4(m);cur+=a.dot(x.crossVectors(b,c))/6}v+=Math.abs(cur)});return v*U*U*U};
const stl=()=>{flush();const out=[];tris((a,b,c)=>out.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z));const n=out.length/9,buf=new ArrayBuffer(84+n*50),d=new DataView(buf);d.setUint32(80,n,true);for(let i=0;i<n;i++)for(let j=0;j<9;j++)d.setFloat32(84+i*50+12+j*4,out[i*9+j],true);return buf};

const flat=()=>spec&&(spec.type===0||spec.type===3);
const HOME=[[.66,.30],[-.3,.06],[-.26,.06],[.5,.5]];
let small=false,zoom=1,tz=1,ry=.66,rx=.3,ty=ry,tx=rx,t0=0,spin=!matchMedia('(prefers-reduced-motion:reduce)').matches&&!opt.still;
/* 0 ön, 1 üst, 2 yan, 3 perspektif, 4 yakın */
const pose=i=>flat()?[[PI,1.5],[0,.05],[-PI/2,.05],HOME[spec.type],[.42,.34]][i]:[[0,.05],[0,1.35],[-PI/2,.05],[-.5,.3],[-.25,.1]][i];
const home=t=>{[ty,tx]=HOME[t];[ry,rx]=[ty,tx];tz=zoom=1;dirty=1};
const view=i=>{flush();spin=false;tz=i===4?.5:1;[ty,tx]=pose(i);ry=((ry-ty+PI)%(2*PI)+2*PI)%(2*PI)-PI+ty;dirty=1};
const ptr=new Map();let pinch=0;
el.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);spin=false;try{el.setPointerCapture(e.pointerId)}catch{}});
el.addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];ptr.set(e.pointerId,n);
 if(ptr.size===2){const[a,b]=[...ptr.values()],D=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)tz=Math.max(.38,Math.min(1.4,tz*pinch/D));pinch=D}
 else{ty+=(n[0]-o[0])*.011;tx=Math.max(-.12,Math.min(1.52,tx+(n[1]-o[1])*.009))}dirty=1});
for(const x of['pointerup','pointercancel'])el.addEventListener(x,e=>{ptr.delete(e.pointerId);pinch=0});
if(opt.zoom)el.addEventListener('wheel',e=>{e.preventDefault();tz=Math.max(.38,Math.min(1.4,tz*Math.exp(e.deltaY*.001)));dirty=1},{passive:false});
/* çizim: ayna, ana görüntü, parlama, birleştirme */
const gl2=R.capabilities.isWebGL2,mkRT=(w,h,ms)=>{const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat},t=ms&&gl2&&THREE.WebGLMultisampleRenderTarget?new THREE.WebGLMultisampleRenderTarget(w,h,o):new THREE.WebGLRenderTarget(w,h,o);if(t.samples)t.samples=4;return t};
const A=mkRT(4,4,1),M=mkRT(4,4,1),B1=mkRT(4,4),B2=mkRT(4,4),qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1),qs=new THREE.Scene(),quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;qs.add(quad);
const post=(u,f)=>new THREE.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,blending:THREE.NoBlending,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;'+f});
const blur=post({t:{value:null},d:{value:new THREE.Vector2()},th:{value:0}},'uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float g=exp(-float(i*i)/14.);c+=max(texture2D(t,v+d*float(i)).rgb-th,0.)*g;w+=g;}gl_FragColor=vec4(c/w,1.);}');
const mix=post({a:{value:A.texture},m:{value:M.texture},b:{value:B1.texture},px:{value:new THREE.Vector2()},k:{value:1},g:{value:1}},'uniform sampler2D a,m,b;uniform vec2 px;uniform float k,g;void main(){vec4 A=texture2D(a,v),M=vec4(0.);if(g>.5){for(int i=-2;i<=2;i++)M+=texture2D(m,v+vec2(0.,px.y*1.4*float(i)))*.2;}vec4 c=A+M*(1.-A.a);vec3 bl=texture2D(b,v).rgb*k;c.rgb+=bl*(1.-c.rgb*.6);c.a=min(1.,c.a+max(bl.r,max(bl.g,bl.b)));gl_FragColor=c;}');
const pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.clear();R.render(qs,qc)};
const inv=new THREE.Matrix4(),rf=new THREE.Matrix3(),upv=V(),ctr=V();
const draw3=(t,mirror)=>{flip.scale.y=mirror?-1:1;flip.position.y=mirror?2*floor:0;sc.updateMatrixWorld();upv.set(0,1,0).applyQuaternion(root.quaternion);const fl=upv.dot(root.position)+floor,u=metal.uniforms;u.up.value.copy(upv);u.mir.value=mirror?1:0;u.fl.value=fl;
 const{x,y,z}=upv;rf.set(1-2*x*x,-2*x*y,-2*x*z,-2*x*y,1-2*y*y,-2*y*z,-2*x*z,-2*y*z,1-2*z*z);
 for(const m of stones){const q=m.material.uniforms;inv.copy(m.matrixWorld).invert();q.eye.value.copy(cam.position).applyMatrix4(inv);q.rot.value.setFromMatrix4(m.matrixWorld);if(mirror)q.rot.value.premultiply(rf);q.up.value.copy(upv);q.mir.value=mirror?1:0;q.fl.value=fl;q.hops.value=mirror?Math.min(3,m.userData.h):m.userData.h}
 R.setRenderTarget(t);R.clear();R.render(sc,cam)};
let asp=1,pw=4,ph=4,qual=2;
const place=(X,Y,z,plain)=>{root.rotation.set(X,0,0);yaw.rotation.y=Y;const f=Math.max(0,Math.min(1,(1-z)/.5));ctr.copy(mid).lerp(foc,f).applyAxisAngle(V(0,1,0),Y).applyAxisAngle(V(1,0,0),X);const D=rad0/Math.sin(.244)/Math.min(1,asp*1.02)*(plain?1.12:small?1.2:1.12)*(1+(plain?0:.44)*Math.max(0,Math.sin(X)-.5));
 root.position.copy(ctr).multiplyScalar(-1);root.position.y+=(plain?0:small?(X>1?-.12:-.02):hasFloor?.05:-.03)*rad0*(1-f);cam.position.z=D*z;cam.near=Math.max(.05,D*z-rad0*4);cam.far=D*z+rad0*8;cam.updateProjectionMatrix();
 const g=hasFloor&&!plain&&X>-.02;if(g)draw3(M,true);draw3(A,false);
 blur.uniforms.t.value=A.texture;blur.uniforms.th.value=.80;blur.uniforms.d.value.set(1.6/B1.width,0);pass(blur,B2);blur.uniforms.t.value=B2.texture;blur.uniforms.th.value=0;blur.uniforms.d.value.set(0,1.6/B1.height);pass(blur,B1);
 mix.uniforms.g.value=g?1:0;mix.uniforms.k.value=plain?0:1.15;mix.uniforms.px.value.set(1/pw,1/ph);pass(mix,null)};
const alloc=(w,h,dpr)=>{R.setPixelRatio(dpr);R.setSize(w,h,false);pw=el.width;ph=el.height;A.setSize(pw,ph);M.setSize(pw>>1||1,ph>>1||1);for(const t of[B1,B2])t.setSize(pw>>2||1,ph>>2||1);asp=w/h;cam.aspect=asp;cam.updateProjectionMatrix()};
const size=()=>{const b=box.getBoundingClientRect();if(!b.width||!b.height)return;small=b.height<480;alloc(b.width,b.height,Math.min(devicePixelRatio||1,qual));dirty=1};
let last=0,slow=0,cnt0=0;const pace=n=>{const d=n-last;last=n;if(d>250||d<=0)return;slow+=d;if(++cnt0>=24){if(slow/cnt0>42&&qual>1){qual=Math.max(1,qual-.5);size()}slow=cnt0=0}};
const ro=new ResizeObserver(size);ro.observe(box);size();
/* belirli açılardan resim: kuyumcu föyü için */
const shots=(px,list,bg)=>{flush();const r=list.map(i=>{alloc(px,px,1);const[Y,X]=pose(i);place(X,Y,1,true);const c=document.createElement('canvas');c.width=c.height=px;const g=c.getContext('2d');if(bg){g.fillStyle=bg;g.fillRect(0,0,px,px)}g.drawImage(el,0,0);return c});size();dirty=1;return r};
/* seçenek düğmeleri için küçük taş ve metal görselleri: {hex,hex2,cut,ratio} veya {metal} */
const pics=(list,px)=>{flush();const keep=stones,f0=metal.uniforms.f0.value.clone(),sf=metal.uniforms.soft.value,f=hasFloor,mi=mid.clone(),fo=foc.clone(),r0=rad0,old=flip.position.y;body.visible=false;hasFloor=false;mid.set(0,0,0);foc.set(0,0,0);
 const out=list.map(o=>{stones=[];const g=new THREE.Group();if(o.metal!=null){const c=new THREE.Color(METAL[o.metal]).convertSRGBToLinear();metal.uniforms.f0.value.set(c.r,c.g,c.b);metal.uniforms.soft.value=.03;const b=band(.62,.17,0,.9,0);b.rotation.set(-.5,.5,0);g.add(b);rad0=1.02}
  else{const G=gem(o.cut,o.ratio),m=mk(o.cut,o.hex,1,7,o.ratio,o.hex2),z=G.h([0,1]),y=G.h([0,-1]),w=(G.h([1,0])+G.h([-1,0]))/2;m.position.z=(y-z)/2;const q=new THREE.Group();q.add(m);q.rotation.y=PI;g.add(q);q.traverse(x=>{if(x.isMesh){const u=x.material.uniforms;u.gain.value=1.9;u.dens.value*=.62}});g.rotation.set(1.28,0,0);rad0=Math.max((z+y)/2,w)*.98}
  flip.add(g);alloc(px,px,1);place(0,o.metal!=null?0:.12,1,true);const c=document.createElement('canvas');c.width=c.height=px;c.getContext('2d').drawImage(el,0,0);flip.remove(g);g.traverse(x=>{if(x.isMesh&&x.material!==metal)x.material.dispose();else if(x.isMesh)x.geometry.dispose()});return c.toDataURL('image/png')});
 stones=keep;body.visible=true;metal.uniforms.f0.value.copy(f0);metal.uniforms.soft.value=sf;hasFloor=f;mid.copy(mi);foc.copy(fo);rad0=r0;size();dirty=1;return out};
const tick=n=>{requestAnimationFrame(tick);if(document.hidden)return;if(dirty||spin)pace(n);else last=n;flush();if(spin&&spec){t0+=.0052;ty=HOME[spec.type][0]+Math.sin(t0)*(flat()?.62:.4);dirty=1}if(!dirty||!spec)return;ry+=(ty-ry)*.16;rx+=(tx-rx)*.16;zoom+=(tz-zoom)*.16;dirty=Math.abs(ty-ry)+Math.abs(tx-rx)+Math.abs(tz-zoom)>.0008?1:0;place(rx,ry,zoom)};
tick(0);
return{set:P=>{const n={...BASE,...P},old=(want||spec)?.type;want=n;if(n.type!==old)home(n.type)},view,shots,pics,stl,volume,info:()=>{flush();return info},el}};
return{enc2,dec2,spec2,stockSpec,CATALOG:O,CT,SZ,K,enc,dec,toSpec,BASE,create,scaleOf}})();
