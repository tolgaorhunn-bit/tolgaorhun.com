/* Taş listesini okur. Sütunlar: Name of stone, Color, Carat, Cut, Price, Unit
   İsteğe bağlı: Code, Dimensions (mm), Color code. Ölçü boşsa karattan tahmin edilir. */
window.DiamoniteStok=(()=>{
const CUTS={round:0,oval:1,square:2,princess:2,rectangular:3,'emerald cut':3,pear:4,cushion:5,trilliant:6,trillion:6,marquise:7,heart:8,fancy:9};
/* ad: Türkçe, kod ön eki, yoğunluk */
const STONE={tourmaline:['Turmalin','TM',3.06],amethyst:['Ametist','AM',2.65],'lemon quartz':['Limon kuvars','LQ',2.65],citrine:['Sitrin','CT',2.65],'black rutile':['Siyah rutil','BR',2.65],'yellow sapphire':['Sarı safir','YS',4],peridot:['Peridot','PD',3.34],topaz:['Topaz','TP',3.53],'rose quartz':['Pembe kuvars','RQ',2.65],fluorite:['Florit','FL',3.18],'green amethyst':['Yeşil ametist','GA',2.65],garnet:['Granat','GN',3.9],'london blue topaz':['London blue topaz','LT',3.53],morganite:['Morganit','MG',2.8],'smoky quartz':['Dumanlı kuvars','SQ',2.65],emerald:['Zümrüt','EM',2.72],'blue sapphire':['Mavi safir','BS',4],aquamarine:['Akuamarin','AQ',2.72],ruby:['Yakut','RB',4],diamond:['Pırlanta','DI',3.52]};
/* renk: Türkçe ad, görsel rengi, iki renkli taşta ikinci renk */
const COLOR={siberite:['Siberit','#a0287e'],bicolor:['İki renkli','#e2558f','#4fae6b'],'mandarin orange':['Mandalina','#ff7a1f'],white:['Beyaz','#f3f5f8'],paraiba:['Paraiba','#18d3d6'],canary:['Kanarya','#f3e22c'],verdelite:['Verdelit','#2f9a55'],'sky blue':['Gök mavisi','#7cc8f0'],peach:['Şeftali','#ffc0a0'],'greenish blue':['Yeşilimsi mavi','#2596a8'],'bluish green':['Mavimsi yeşil','#1fa08a'],pink:['Pembe','#f56fae'],fuchsia:['Fuşya','#e0218a'],'forest green':['Orman yeşili','#157040'],'sea blue':['Deniz mavisi','#2f8fc4'],lilac:['Leylak','#c6a0dc'],grey:['Gri','#8d9299'],greenish:['Yeşilimsi','#6fb58a'],lavender:['Lavanta','#9a5fd0'],'light lavender':['Açık lavanta','#c9aee8'],lime:['Limon','#e4ee6a'],golden:['Altın sarısı','#ffc65a'],carbon:['Karbon','#26262b'],yellow:['Sarı','#ffe45c'],'olive green':['Zeytin yeşili','#9cc02c'],bluish:['Mavimsi','#8fd0f2'],'milky rose':['Sütlü pembe','#f6c6d2'],ocean:['Okyanus','#3fb7a6'],mint:['Nane','#b4e3c4'],raspberry:['Ahududu','#b3123f'],'london blue':['London mavisi','#1f6488'],smoky:['Dumanlı','#8a6244'],green:['Yeşil','#0f9d58'],'royal blue':['Kraliyet mavisi','#1f3fd0']};
const key=x=>String(x??'').trim().toLowerCase().replace(/\s+/g,' ').replace(/^bi color$/,'bicolor'),cap=x=>x.charAt(0).toUpperCase()+x.slice(1),title=x=>x.split(' ').map(cap).join(' ');
const n=x=>typeof x==='number'?x:parseFloat(String(x??'').replace(/ct|\s/gi,'').replace(',','.'));
/* boy/en, derinlik/en, hacim katsayısı */
const F=[[1,.6,.0018],[1.35,.64,.002],[1,.72,.0023],[1.38,.66,.0025],[1.5,.62,.00175],[1.08,.7,.0022],[1.08,.52,.0019],[2,.62,.0017],[1.03,.6,.00195],[1.08,.7,.0022]];
const guess=(ct,cut,sg)=>{const[r,d,f]=F[cut],w=Math.cbrt(ct/(f*sg*r*d));return[w*r,w,w*d].map(x=>Math.round(x*10)/10)};
const col=(r,...a)=>{for(const k in r)if(a.includes(key(k)))return r[k]};
const build=A=>{const errors=[],by=new Map(),seen=new Set(),num={},ord=new Map();
 A.forEach((r,i)=>{const s=key(col(r,'name of stone','stone')),c=key(col(r,'color','colour')),say=m=>errors.push(`Satır ${i+2}: ${m}`);if(!s)return;const S=STONE[s]||[title(s),s.replace(/[^a-z]/g,'').slice(0,2).toUpperCase()||'ST',2.9];num[S[1]]=(num[S[1]]||0)+1;
  const cut=CUTS[key(col(r,'cut'))];if(cut==null)return say(`kesim tanınmadı (${col(r,'cut')})`);const ct=n(col(r,'carat'));if(!(ct>0&&ct<500))return say('karat okunamadı');
  const own=String(col(r,'color code')??'').trim().toLowerCase(),C=COLOR[c];if(!C&&!/^#[0-9a-f]{6}$/.test(own))errors.push(`Satır ${i+2}: ${c} rengi tanınmadı, gri gösteriliyor`);
  const id=String(col(r,'code')??'').trim().toUpperCase()||S[1]+String(num[S[1]]).padStart(3,'0');if(!/^[A-Z0-9]{1,16}$/.test(id))return say('kod yalnızca harf ve rakam olmalı');if(seen.has(id))return say(`${id} kodu iki kez yazılmış`);seen.add(id);
  const raw=String(col(r,'dimensions (mm)','dimensions','size')??'').toLowerCase().replace(/mm|\s/g,'').replace(/,/g,'.').split(/[x×*]/).map(Number),real=raw.length===3&&raw.every(x=>x>.5&&x<100),u=n(col(r,'unit','qty')),p=col(r,'price');if(col(r,'dimensions (mm)','dimensions','size')&&!real)say('ölçü okunamadı, tahmin kullanıldı');
  const dims=real?[Math.max(raw[0],raw[1]),Math.min(raw[0],raw[1]),raw[2]]:guess(ct,cut,S[2]),ok=s+'|'+c;if(!ord.has(ok))ord.set(ok,ord.size);const g=[ok,cut,ct,dims.join(),p].join('|'),q=Number.isFinite(u)?Math.floor(u):1;if(q<1)return;
  /* birebir aynı satırlar tek seçenek, adedi toplanır */
  if(by.has(g)){const x=by.get(g);x.qty+=q;x.ids.push(id);return}
  by.set(g,{id,ids:[id],stone:[S[0],title(s)],color:C||/^#/.test(own)?[C?C[0]:cap(c),cap(c)]:[cap(c),cap(c)],hex:own||C?.[1]||'#9a9a9a',hex2:C?.[2]||null,order:ord.get(ok),cut,ct,dims,est:!real,qty:q,price:typeof p==='number'?p:null})});
 const rows=[...by.values()],so=new Map();
 /* küpe için eş: aynı taş, renk ve kesimde karatı en fazla %12 farklı olan */
 for(const r of rows)if(r.qty<2){let b=null;for(const x of rows)if(x!==r&&x.order===r.order&&x.cut===r.cut&&Math.abs(x.ct-r.ct)<=.12*Math.max(x.ct,r.ct)+1e-9&&(!b||Math.abs(x.ct-r.ct)<Math.abs(b.ct-r.ct)))b=x;r.mate=b?b.id:null}
rows.forEach(r=>{if(!so.has(r.stone[1]))so.set(r.stone[1],so.size)});if(!rows.length)throw new Error('Listede geçerli taş bulunamadı.');
 rows.sort((a,b)=>so.get(a.stone[1])-so.get(b.stone[1])||a.order-b.order||a.ct-b.ct);return{rows,errors}};
const parse=buf=>{const w=XLSX.read(buf,{type:'array'});return build(XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{defval:''}))};
const find=(L,id)=>L.find(r=>r.id===id||r.ids?.includes(id));
/* sayfaya gömülü liste (veri.js) varsa hemen onu kullanır; yoksa taslar.xlsx okunur */
const load=async()=>{if(window.DiamoniteVeri)return window.DiamoniteVeri;const c=new AbortController();let t;const late=new Promise((_,no)=>t=setTimeout(()=>{c.abort();no(new Error('taslar.xlsx zamanında yüklenmedi'))},15000));
 try{return await Promise.race([late,(async()=>{const r=await fetch('taslar.xlsx',{cache:'no-cache',signal:c.signal});if(!r.ok)throw new Error('taslar.xlsx bulunamadı');return parse(await r.arrayBuffer())})()])}finally{clearTimeout(t)}};
return{parse,build,load,find}})();
