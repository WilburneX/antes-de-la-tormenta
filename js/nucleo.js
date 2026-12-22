/* Reglas, cálculos y guardado. */
const $ = (s,r=document)=>r.querySelector(s), $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const esc = t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sg = n=>(n<0?'−'+(-n):'+'+n);
const azar = a=>a[Math.floor(Math.random()*a.length)];
const dado = n=>{const u=new Uint32Array(1);crypto.getRandomValues(u);return 1+u[0]%n};
const tirar = f=>{ // "2d6+3"
  const m=/^(\d*)d(\d+)\s*([+-]\s*\d+)?$/i.exec(f.trim()); if(!m) return null;
  const n=Math.min(50,+(m[1]||1)), ds=Array.from({length:n},()=>dado(+m[2]));
  const x=m[3]?+m[3].replace(/\s/g,''):0; return {ds,x,total:ds.reduce((a,b)=>a+b,0)+x};
};
const almacen = {
  leer(k,d){try{return JSON.parse(localStorage.getItem('roshar.'+k))??d}catch{return d}},
  poner(k,v){try{localStorage.setItem('roshar.'+k,JSON.stringify(v));return true}catch{avisar('Tu navegador no deja guardar datos. Descarga la ficha en un archivo para no perderla.');return false}}
};
const nuevoId = ()=>Date.now().toString(36)+dado(46655).toString(36);
const rangoDe = n=>n>=16?4:n>=11?3:n>=6?2:1;

function nuevoPJ(){return {v:1,id:nuevoId(),nombre:'',jugador:'',nivel:1,libre:false,asc:'humana',cult:['',''],camino:'',atr:{FUE:0,VEL:0,INT:0,VOL:0,DIS:0,PRE:0},
  hab:{},per:[],sel:{},tal:[],ilus:[],ilper:[],orden:'',ideal:0,kit:'',kitArmas:[],kitPer:'',comprado:[],armas:[],armadura:'Sin armadura',equipo:[],marcos:null,
  proposito:'',obstaculo:'',metas:[{t:'',h:0}],aspecto:'',conex:'',historia:'',notas:'',ordenPosible:'',forma:'gris',est:{sal:null,conc:null,inv:null},estados:[],mod:Date.now()}}
/* Acepta fichas importadas: rellena lo que falte y descarta lo que no encaje. */
function sanear(o){
  const b=nuevoPJ(); if(!o||typeof o!=='object') return null;
  for(const k of Object.keys(b)) if(o[k]!==undefined&&o[k]!==null&&typeof o[k]===(b[k]===null?typeof o[k]:typeof b[k])&&Array.isArray(o[k])===Array.isArray(b[k])) b[k]=o[k];
  const num=(x,a,z)=>Math.max(a,Math.min(z,Math.round(+x)||0));
  b.id=String(b.id).replace(/[^\w-]/g,'').slice(0,40)||nuevoId(); b.nivel=num(b.nivel,1,20)||1; b.ideal=num(b.ideal,0,4);
  for(const a in ATR) b.atr[a]=num(b.atr[a],0,5);
  const h={}; for(const k in b.hab) if(HAB[k]||POTENCIAS[k]) h[k]=num(b.hab[k],0,5); b.hab=h;
  for(const k of ['cult','per','tal','ilus','ilper','kitArmas','comprado','armas','equipo','estados']) b[k]=b[k].filter(x=>typeof x==='string').slice(0,200);
  b.cult=[b.cult[0]||'',b.cult[1]||''];
  b.metas=b.metas.filter(m=>m&&typeof m==='object').slice(0,30).map(m=>({t:String(m.t??''),h:num(m.h,0,3)}));
  const s={}; for(const k in b.sel) if(Array.isArray(b.sel[k])) s[k]=b.sel[k].map(x=>typeof x==='string'?x:''); b.sel=s;
  if(b.camino&&!CAMINOS[b.camino]) b.camino=''; if(b.orden&&!ORDENES[b.orden]) b.orden=''; if(b.ordenPosible&&!ORDENES[b.ordenPosible]) b.ordenPosible='';
  if(b.kit&&!KITS[b.kit]) b.kit=''; if(!FORMAS[b.forma]) b.forma='gris'; if(b.asc!=='cantora') b.asc='humana';
  if(b.marcos!==null) b.marcos=Math.max(0,+b.marcos||0);
  for(const k of ['sal','conc','inv']) b.est[k]=Number.isFinite(b.est?.[k])?b.est[k]:null;
  b.est={sal:b.est.sal,conc:b.est.conc,inv:b.est.inv};
  return b;
}

/* ---------- Talentos ---------- */
/* Árboles a los que puede optar el personaje */
function arboles(c){
  const l=Object.entries(CAMINOS).map(([id,k])=>({id,tipo:'heroico',n:k.n,color:k.color,pag:k.arbol,core:k.core,ramas:k.esp}));
  if(c.asc==='cantora') l.push({id:'cantor',tipo:'cantor',n:'Cantor',color:CANTOR.color,pag:CANTOR.arbol,core:CANTOR.core,ramas:CANTOR.esp});
  if(c.orden) l.push(arbolOrden(c.orden));
  return l;
}
function arbolOrden(id){
  const o=ORDENES[id], r={}; r['Vínculo con '+o.spren]={d:'Lo que creces junto a tu spren.',t:o.vinculo};
  for(const p of o.p) r[POTENCIAS[p].n]={d:POTENCIAS[p].d,t:POTENCIAS[p].t};
  return {id,tipo:'radiante',n:o.s,color:o.color,pag:o.arbol,ramas:r,
    core:[o.primer,'*',`Empiezas a vincularte con un spren (${o.spren}). Ganas Investidura y las acciones Absorber luz tormentosa, Aumentar y Revitalizar. Al pronunciar el Primer Ideal, obtienes ${POTENCIAS[o.p[0]].n} y ${POTENCIAS[o.p[1]].n}.`]};
}
const autos = c=>[...(c.camino?[CAMINOS[c.camino].core[0]]:[]),...(c.asc==='cantora'?[CANTOR.core[0]]:[])];
const tiene = (c,n)=>c.tal.includes(n)||autos(c).includes(n);
/* Requisitos que faltan (texto); los de historia no bloquean */
function faltaReq(c,req){
  if(c.libre) return [];
  return req.split(' ').filter(Boolean).flatMap(q=>{
    const m=/^([a-z]+)(\d+)$/.exec(q), n=+m[2];
    if(m[1]==='i') return c.ideal>=n?[]:[`${['','Primer','Segundo','Tercer','Cuarto'][n]} Ideal pronunciado`];
    if(m[1]==='n') return c.nivel>=n?[]:[`nivel ${n}`];
    return grado(c,m[1])>=n?[]:[`${(HAB[m[1]]||POTENCIAS[m[1]]).n} ${n}`];
  });
}
const textoReq = r=>r.split(' ').filter(Boolean).map(q=>{const m=/^([a-z]+)(\d+)$/.exec(q);return m[1]==='i'?`${['','Primer','Segundo','Tercer','Cuarto'][m[2]]} Ideal`:m[1]==='n'?`nivel ${m[2]}`:`${(HAB[m[1]]||POTENCIAS[m[1]]).n} ${m[2]}+`}).join(', ');
/* Conjunto de talentos que realmente se sostienen */
function validos(c){
  const ok=new Set(autos(c)), ts=arboles(c); let cambia=true;
  while(cambia){ cambia=false;
    for(const t of ts){
      if(!ok.has(t.core[0])){ if(c.tal.includes(t.core[0])&&(t.tipo!=='radiante'||c.nivel>=2||c.libre)){ok.add(t.core[0]);cambia=true} else continue; }
      for(const r of Object.values(t.ramas)) for(const x of r.t)
        if(!ok.has(x[0])&&c.tal.includes(x[0])&&(!x[2]||x[2].split('|').some(p=>ok.has(p)))&&!faltaReq(c,x[3]).length){ok.add(x[0]);cambia=true}
    }}
  return ok;
}
/* Estado de una casilla del árbol: tengo / libre / cerrado + motivo */
function estadoTal(c,t,x){
  if(tiene(c,x[0])) return {s:'tengo'};
  const f=[];
  if(!tiene(c,t.core[0])) f.push(`«${t.core[0]}»`);
  else if(x[2]&&!x[2].split('|').some(p=>tiene(c,p))) f.push(x[2].split('|').map(p=>`«${p}»`).join(' o '));
  f.push(...faltaReq(c,x[3]));
  return f.length?{s:'cerrado',f}:{s:'libre'};
}
function tipoTal(c,n){ // de qué bolsa sale un talento elegido
  for(const t of arboles(c)) if(t.core[0]===n||Object.values(t.ramas).some(r=>r.t.some(x=>x[0]===n))) return t.tipo;
  return 'heroico';
}
function cuentaTal(c){
  const extra=rangoDe(c.nivel)-1, total=1+(c.nivel-1)+extra, us=c.tal.length;
  const t=c.tal.map(n=>tipoTal(c,n)), heroicos=t.filter(x=>x==='heroico').length, radiantes=t.filter(x=>x==='radiante').length;
  const avisos=[];
  if(us>total) avisos.push(`Te has pasado: quita ${us-total}.`);
  if(us<total) avisos.push(us?`Te ${total-us===1?'queda 1 talento':`quedan ${total-us} talentos`} por elegir.`:`Elige ${total===1?'un talento':total+' talentos'}.`);
  if(c.asc==='humana'&&total-us<(1+extra)-heroicos) avisos.push(`Al menos ${1+extra} de tus talentos deben ser de caminos heroicos (los da tu ascendencia humana).`);
  if(c.asc==='cantora'){
    if(us>=total&&!['Formas de delicadeza','Formas de sabiduría','Formas de determinación'].some(n=>c.tal.includes(n))) avisos.push('Uno de tus talentos debe ser Formas de delicadeza, de sabiduría o de determinación.');
    if(c.nivel-1+extra<heroicos+radiantes) avisos.push('El talento inicial de un cantor es siempre uno de formas.');
  }
  if(radiantes>c.nivel-1) avisos.push('Los talentos adicionales de ascendencia no pueden ser radiantes.');
  return {total,us,avisos,ok:!avisos.length};
}
const datosTal = (()=>{let m;return n=>{ if(!m){m=new Map();
  for(const t of [...Object.values(CAMINOS),CANTOR]){m.set(t.core[0],{act:t.core[1],d:t.core[2],fx:t.core[3]||{},pag:t.arbol,de:t.n});for(const r of Object.values(t.esp))for(const x of r.t)if(!m.has(x[0]))m.set(x[0],{act:x[1],d:x[5],nar:x[4],fx:x[6]||{},pag:t.arbol,de:t.n})}
  for(const id in ORDENES){const t=arbolOrden(id);m.set(t.core[0],{act:'*',d:t.core[2],fx:{},pag:t.pag,de:t.n});for(const r of Object.values(t.ramas))for(const x of r.t)if(!m.has(x[0]))m.set(x[0],{act:x[1],d:x[5],fx:x[6]||{},pag:t.pag,de:'Radiante'})}}
  return m.get(n)||{act:'i',d:'',fx:{}}}})();
const ACT={1:'1 acción',2:'2 acciones',3:'3 acciones',0:'Gratuita',r:'Reacción','*':'Especial',i:'Siempre activo'};
const misTal = c=>[...new Set([...autos(c),...c.tal])];
const efectos = c=>misTal(c).map(n=>[n,datosTal(n).fx]);

/* ---------- Habilidades ---------- */
const potencias = c=>c.orden&&c.ideal>=1&&tiene(c,ORDENES[c.orden].primer)?ORDENES[c.orden].p:[];
const gratis = (c,h)=>(c.camino&&CAMINOS[c.camino].hab===h?1:0)+(potencias(c).includes(h)?1:0);
const grado = (c,h)=>(c.hab[h]||0)+gratis(c,h);
const maxGrado = c=>rangoDe(c.nivel)+1;
const totalGrados = c=>4+2*(c.nivel-1);
const usadosGrados = c=>Object.values(c.hab).reduce((a,b)=>a+b,0);
const totalAtr = c=>12+Math.floor(Math.min(18,c.nivel)/3);
const usadosAtr = c=>Object.values(c.atr).reduce((a,b)=>a+b,0);
/* En creación el tope es 3; los puntos de niveles 3, 6, 9… permiten llegar a 5 */
function topeAtr(c,a){
  if(c.libre) return 5;
  const subidas=Math.floor(Math.min(18,c.nivel)/3), otros=Object.entries(c.atr).reduce((s,[k,v])=>s+(k===a?0:Math.max(0,v-3)),0);
  return Math.min(5,3+Math.max(0,subidas-otros));
}
function ilustracion(c){
  let n=0,p=0,fis=false,esp=false; for(const [,f] of efectos(c)){n+=f.ilus||0;p+=f.ilp||0;fis=fis||!!f.ilfis;esp=esp||!!f.ilesp}
  return {n,p,puede:Object.keys(HAB).filter(h=>{const k=ATR[HAB[h].a].f;return k==='cog'||(k==='fis'&&fis)||(k==='esp'&&esp)})};
}
const PER_SEL={arma:['Pericia en un arma',()=>[...TODAS,'Armas improvisadas','Ataque sin armas']],armadura:['Pericia en una armadura',()=>ARMADURAS.slice(2).map(a=>a.n)],cultura:['Pericia cultural',()=>Object.keys(CULT)],
  fabricar:['Pericia de fabricación',()=>['Fabricar armas','Fabricar armaduras','Fabricar equipo']],esquirla:['Pericia de esquirlada',()=>['Gran arco','Hoja esquirlada','Martillo de guerra']]};
function pericias(c){
  const l=[]; const mete=(n,de)=>{if(n&&!l.some(x=>x.n===n))l.push({n,de})};
  c.cult.forEach(x=>mete(x,'Cultura')); c.per.forEach(x=>mete(x,'Intelecto'));
  if(c.kit&&KITS[c.kit].per) mete(c.cult.includes(KITS[c.kit].per)||c.per.includes(KITS[c.kit].per)?c.kitPer:KITS[c.kit].per,'Equipo inicial');
  for(const [n,f] of efectos(c)){ (f.per||[]).forEach(x=>mete(x,n)); (f.sel||[]).forEach((_,i)=>mete(c.sel[n]?.[i],n)); }
  c.ilper.forEach(x=>mete(x,'Ilustración')); if(c.asc==='cantora') (FORMAS[c.forma].per||[]).forEach(x=>mete(x,FORMAS[c.forma].n));
  return l;
}
const formasDe = c=>['gris','carnal',...efectos(c).flatMap(([,f])=>f.formas||[])];

/* ---------- Valores derivados ---------- */
const escala = (v,t)=>t[v>=9?5:v>=7?4:v>=5?3:v>=3?2:v>=1?1:0];
function calc(c){
  const fo=c.asc==='cantora'&&formasDe(c).includes(c.forma)?FORMAS[c.forma]:{a:{}}, A={};
  for(const a in ATR) A[a]=c.atr[a]+(fo.a[a]||0);
  const R=rangoDe(c.nivel), n=c.nivel;
  let sal=10+A.FUE; for(let i=2;i<=n;i++) sal+= i<=5?5:i<=10?4+(i===6?A.FUE:0):i<=15?3+(i===11?A.FUE:0):2+(i===16?A.FUE:0);
  const d={fis:10+A.FUE+A.VEL,cog:10+A.INT+A.VOL,esp:10+A.DIS+A.PRE}, dc={fis:0,cog:0,esp:0};
  let conc=2+A.VOL+(fo.conc||0), mov=escala(A.VEL,[6,7.5,9,12,18,24]);
  const inv0=c.orden&&tiene(c,ORDENES[c.orden].primer); let inv=inv0?2+Math.max(A.DIS,A.PRE):0;
  for(const [,f] of efectos(c)){
    for(const k in f.def||{}) d[k]+=f.def[k]; for(const k in f.defc||{}) dc[k]+=f.defc[k];
    if(f.sal) sal+=n; if(f.conc) conc+=R; if(f.mov) mov+=f.mov; if(f.inv&&inv0) inv+=R;
  }
  const ar=ARMADURAS.find(a=>a.n===c.armadura)||ARMADURAS[0], ps=pericias(c).map(p=>p.n);
  const desv=Math.max(ar.d,fo.desv||0), nec=ar.vol?(ps.includes(ar.n)&&ar.volx!==undefined?ar.volx:ar.vol):0;
  const mod={}; for(const h in HAB) mod[h]=grado(c,h)+(c.ilus.includes(h)?1:0)+A[HAB[h].a];
  for(const h of potencias(c)) mod[h]=grado(c,h)+A[POTENCIAS[h].atr];
  return {A,R,sal,conc,inv,d,dc,mov,desv,mod,lenta:nec>A.FUE?nec:0,ar,fo,
    rec:escala(A.VOL,['1d4','1d6','1d8','1d10','1d12','1d20']),sent:escala(A.DIS,['1,5 m','3 m','6 m','15 m','30 m','sin límite']),
    lev:escala(A.FUE,['45 kg','90 kg','225 kg','450 kg','2250 kg','4500 kg']),carga:escala(A.FUE,['22,5 kg','45 kg','112,5 kg','225 kg','1125 kg','2250 kg']),
    puno:escala(A.FUE,['1','1','1d4','1d8','2d6','2d10']),conex:escala(A.PRE,['1 año','50 días','5 días','1 día','1 hora','inmediato'])};
}
const m2=n=>String(n).replace('.',',');
const actual=(c,k,K)=>c.est[k]===null?K[k]:Math.min(c.est[k],K[k]);

/* Qué falta en cada paso del creador */
function revisar(c){
  const f=[[],[],[],[],[],[],[]];
  if(!c.cult[0]&&!c.cult[1]) f[0].push('Elige al menos una cultura.'); else if(!c.cult[0]||!c.cult[1]) f[0].push('Puedes elegir otra cultura.');
  if(c.cult.some(x=>CULT[x]?.solo==='cantora')&&c.asc!=='cantora') f[0].push('La pericia Oyente es para cantores, salvo permiso del DJ.');
  if(!c.camino) f[1].push('Elige un camino heroico.');
  if(!c.libre){
    const a=totalAtr(c)-usadosAtr(c); if(a>0) f[2].push(`Te ${a===1?'queda 1 punto':`quedan ${a} puntos`} por repartir.`); if(a<0) f[2].push(`Sobran ${-a} puntos.`);
    for(const k in ATR) if(c.atr[k]>topeAtr(c,k)) {f[2].push('Un atributo supera el máximo de tu nivel.');break}
    const g=totalGrados(c)-usadosGrados(c); if(g>0) f[3].push(`Te ${g===1?'queda 1 grado':`quedan ${g} grados`} por repartir.`); if(g<0) f[3].push(`Sobran ${-g} grados.`);
    if([...Object.keys(HAB),...potencias(c)].some(h=>grado(c,h)>maxGrado(c))) f[3].push(`Ninguna habilidad puede pasar de ${maxGrado(c)} grados a tu nivel.`);
    const p=c.atr.INT-c.per.filter(Boolean).length; if(p>0) f[3].push(`Te ${p===1?'queda 1 pericia':`quedan ${p} pericias`} por elegir.`); if(p<0) f[3].push(`Sobran ${-p} pericias.`);
    if(c.camino) f[4].push(...cuentaTal(c).avisos); else f[4].push('Elige antes tu camino.');
  }
  const il=ilustracion(c); if(c.ilus.filter(h=>il.puede.includes(h)).length<il.n) f[4].push('Asigna las habilidades de Ilustración.');
  if(c.ilper.filter(Boolean).length<il.p) f[4].push('Elige la pericia de Ilustración.');
  for(const [n,x] of efectos(c)) if((x.sel||[]).some((_,i)=>!c.sel[n]?.[i])) f[4].push(`Elige la pericia de «${n}».`);
  if(!c.kit) f[5].push('Elige un equipo inicial.'); else {if(KITS[c.kit].armas.some((_,i)=>!c.kitArmas[i])) f[5].push('Elige las armas de tu equipo.'); if(c.marcos===null&&KITS[c.kit].dado) f[5].push('Tira tus marcos iniciales.')}
  if(!c.nombre.trim()) f[6].push('Ponle nombre.'); if(!c.proposito.trim()) f[6].push('Escribe su propósito.'); if(!c.obstaculo.trim()) f[6].push('Escribe su obstáculo.'); if(!c.metas.some(m=>m.t.trim())) f[6].push('Anota una meta.');
  return f;
}
/* Tras cualquier cambio: retira lo que ya no se sostiene */
function ajustar(c){
  let antes=null; const quitados=[];
  const lim=()=>{const o=c.orden&&ORDENES[c.orden]; const m=!o||!tiene(c,o.primer)?0:tiene(c,'Cuarto Ideal')?4:tiene(c,'Tercer Ideal')?3:tiene(c,'Segundo Ideal')?2:1; if(c.ideal>m) c.ideal=m};
  if(c.nivel<2&&!c.libre&&c.orden) c.orden='';
  while(antes!==c.tal.length+'/'+c.ideal){ antes=c.tal.length+'/'+c.ideal; lim();
    const p=potencias(c); for(const k in c.hab) if(POTENCIAS[k]&&!p.includes(k)) delete c.hab[k];
    const ok=validos(c), au=autos(c); c.tal=[...new Set(c.tal)].filter(n=>{const s=ok.has(n)&&!au.includes(n); if(!s&&!au.includes(n)) quitados.push(n); return s}); }
  const il=ilustracion(c); c.ilus=c.ilus.filter(h=>il.puede.includes(h)).slice(0,il.n); c.ilper=c.ilper.slice(0,il.p);
  if(!formasDe(c).includes(c.forma)) c.forma='gris';
  for(const k in c.hab) if(!c.hab[k]) delete c.hab[k];
  return quitados;
}

/* ---------- Generadores ---------- */
function nombreDe(cul){
  const k=CULT[cul]?.i?CULT[cul]:azar(Object.values(CULT).filter(x=>x.i)), u=()=>azar(k.i)+azar(k.f), lim=s=>s.replace(/(.)\1\1/g,'$1$1');
  if(k.shin) return lim(`${u()}-${azar(['hijo','hija','hije'])}-${u()}`);
  if(k.largo) return lim(u()+(dado(2)>1?azar(k.f):''));
  return lim(u());
}
function rapido(esp,op={}){
  const M=MODELOS[esp], c=nuevoPJ(), ks=Object.keys(ATR); c.camino=M.c; ks.forEach((k,i)=>c.atr[k]=M.a[i]); c.hab={...M.h}; c.tal=[M.t];
  if(M.s) c.sel[M.t]=[...M.s]; if(M.il){c.ilus=[...M.il];c.ilper=[M.ip]}
  const cs=Object.keys(CULT).filter(k=>CULT[k].i&&!CULT[k].solo); c.cult[0]=op.cult||azar(cs); c.cult[1]=azar(['Peregrina',...cs].filter(x=>x!==c.cult[0]));
  const usa=new Set([...c.cult,KITS[M.k].per,M.ip,...(datosTal(M.t).fx.per||[]),...(M.s||[])]);
  for(const p of [...M.p,'Montar a caballo','Ingeniería','Religión','Música']) if(c.per.length<c.atr.INT&&!usa.has(p)&&!c.per.includes(p)) c.per.push(p);
  ponerKit(c,M.k); c.kitArmas=[...M.ar]; rehacerEquipo(c); if(KITS[M.k].dado) c.marcos=tirar(KITS[M.k].dado).total;
  c.nombre=op.nombre||nombreDe(c.cult[0]); c.proposito=azar(PROPOSITOS); c.obstaculo=azar(OBSTACULOS); c.metas=[{t:azar(METAS),h:0}];
  if(op.orden) c.ordenPosible=op.orden;
  ajustar(c); if(calc(c).lenta){c.equipo=c.equipo.filter(x=>x!=='Uniforme (de repuesto)');c.equipo.push(c.armadura+' (guardada)');c.armadura='Uniforme'}
  return c;
}
function ponerKit(c,k){c.kit=k;c.kitArmas=KITS[k].armas.map(o=>o.length===1?o[0]:'');c.marcos=KITS[k].dado?null:0;c.armadura=KITS[k].armaduras[0];c.equipo=[...KITS[k].eq];if(KITS[k].armaduras.length>1)c.equipo.push(...KITS[k].armaduras.slice(1).map(a=>a+' (de repuesto)'));if(KITS[k].con&&!c.conex.includes(KITS[k].con))c.conex=(c.conex?c.conex+'\n':'')+KITS[k].con;rehacerEquipo(c)}
function rehacerEquipo(c){c.armas=[...c.kitArmas.filter(Boolean),...(c.comprado)]}

/* ---------- Biblioteca ---------- */
const PJS = {
  todos:()=>almacen.leer('pjs',[]).map(sanear).filter(Boolean),
  uno:id=>PJS.todos().find(c=>c.id===id),
  guardar(c){c.mod=Date.now();const l=almacen.leer('pjs',[]),i=l.findIndex(x=>x.id===c.id);i<0?l.unshift(c):l[i]=c;return almacen.poner('pjs',l)},
  borrar(id){almacen.poner('pjs',almacen.leer('pjs',[]).filter(x=>x.id!==id))}
};
async function aCodigo(c){const {id,...r}=c;const b=new Blob([JSON.stringify(r)]).stream().pipeThrough(new CompressionStream('deflate-raw'));const u=new Uint8Array(await new Response(b).arrayBuffer());let s='';u.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function deCodigo(t){const s=atob(t.replace(/-/g,'+').replace(/_/g,'/'));const u=Uint8Array.from(s,x=>x.charCodeAt(0));const b=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));const o=JSON.parse(await new Response(b).text());delete o.id;return sanear(o)}
