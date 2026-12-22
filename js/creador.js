/* Creador de personajes por pasos. */
const PASOS=['Origen','Camino','Atributos','Habilidades','Talentos','Equipo','Historia','Resumen'];
const SUB=['De dónde vienes: tu especie, tu cultura y tu nombre.','A qué te dedicas. Marca tu primera habilidad y tu primer talento.','Con qué naciste. Reparte los puntos entre seis atributos.','Lo que has aprendido y los temas que dominas.','Trucos y técnicas que te hacen diferente.','Lo que llevas encima el primer día.','Quién eres, qué quieres y qué te frena.','Repasa, corrige y a jugar.'];
let B=null, paso=0, ramaAbierta='', tiendaQ='';

const ICO={
 agente:'<circle cx="8" cy="9" r="5"/><path d="M12 12.5l8 7.5M16.5 16.5l2.5-2.5M19 19l2-2"/>',cazador:'<path d="M5 3c9 1 15 7 16 16M5 3l16 16M4 20L17 7M17 7h-4M17 7v4"/>',
 enviado:'<path d="M3 5h12v8H8l-3 3v-3H3zM17 9h4v8h-2v3l-3-3h-5v-2"/>',erudito:'<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>',
 guerrero:'<path d="M12 3l8 3c0 7-2 12-8 15C6 18 4 13 4 6zM12 3v18M4.5 10h15"/>',lider:'<path d="M6 22V3M6 4h13l-3 4.5L19 13H6"/>',
 cantor:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'};
const ico=(k,cl='')=>`<svg class="ico ${cl}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||''}</svg>`;
const opc=(l,v,vacio)=>(vacio!==undefined?`<option value="">${esc(vacio)}</option>`:'')+l.map(x=>`<option ${x===v?'selected':''}>${esc(x)}</option>`).join('');
const puntos=(n,m,g=0)=>`<span class="pips" aria-hidden="true">${Array.from({length:m},(_,i)=>`<i class="${i<n?(i<g?'fijo':'si'):''}"></i>`).join('')}</span>`;

function empezar(c,p=0){B=c;paso=p;ramaAbierta='';almacen.poner('borrador',{c:B,p:paso});ir('crear')}
function guardaBorrador(){almacen.poner('borrador',{c:B,p:paso})}
function cambio(){const q=ajustar(B);guardaBorrador();pintar();if(q.length)avisar(`Se ha retirado ${q.map(n=>`«${n}»`).join(', ')}: ya no cumples sus requisitos.`)}

function vCrear(){
  if(!B){const b=almacen.leer('borrador',null);if(b&&b.c){B=sanear(b.c);paso=Math.min(7,Math.max(0,b.p|0))}else B=nuevoPJ()}
  const f=revisar(B);
  return `<div class="crear"><header class="cab"><div class="ancho">
   <p class="miga">Paso ${paso+1} de 8</p><h1>${PASOS[paso]}</h1><p>${SUB[paso]}</p>${ayudas?'<p class="truco nog"><b>¿Una palabra no te suena?</b> Pasa el cursor o toca las que tienen <span>puntitos debajo</span>.</p>':''}</div></header>
  <nav class="pasos" aria-label="Pasos"><div class="ancho">${PASOS.map((p,i)=>`<button data-a="paso" data-n="${i}" ${i===paso?'aria-current="step"':''} class="${i<7&&!f[i].length?'hecho':''}"><b>${i+1}</b>${p}</button>`).join('')}</div></nav>
  <div class="ancho dos"><div class="cuerpo">${[pOrigen,pCamino,pAtributos,pHabilidades,pTalentos,pEquipo,pHistoria,pResumen][paso](f)}</div>${lateral(f)}</div>
  <div class="barra"><div class="ancho"><button class="btn plano" data-a="paso" data-n="${paso-1}" ${paso?'':'disabled'}>Atrás</button>
   <span class="falta" aria-live="polite">${paso<7?esc(f[paso][0]||'Paso completo.'):''}</span>
   ${paso<7?`<button class="btn" data-a="paso" data-n="${paso+1}">Seguir: ${PASOS[paso+1].toLowerCase()}</button>`:`<button class="btn" data-a="terminar">Guardar personaje</button>`}</div></div></div>`;
}
function lateral(){
  const K=calc(B),k=B.camino&&CAMINOS[B.camino];
  return `<aside class="lado" style="--c:${k?k.color:'#12404f'}"><div class="ficita"><div class="ficita-cab">${k?ico(B.camino):''}<div><strong>${esc(B.nombre)||'Sin nombre'}</strong><span>${k?k.n+', ':''}nivel ${B.nivel}</span></div></div>
  <dl class="mini"><div><dt>Salud</dt><dd>${K.sal}</dd></div><div><dt>Concentración</dt><dd>${K.conc}</dd></div>${K.inv?`<div><dt>Investidura</dt><dd>${K.inv}</dd></div>`:''}<div><dt>Defensa física</dt><dd>${K.d.fis}</dd></div><div><dt>Defensa cognitiva</dt><dd>${K.d.cog}</dd></div><div><dt>Defensa espiritual</dt><dd>${K.d.esp}</dd></div><div><dt>Desvío</dt><dd>${K.desv}</dd></div><div><dt>Movimiento</dt><dd>${m2(K.mov)} m</dd></div></dl>
  ${misTal(B).length?`<h3>Talentos</h3><ul>${misTal(B).map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}
  <label class="check"><input type="checkbox" data-i="libre" ${B.libre?'checked':''}> Modo libre</label><small>Sin límites de puntos ni requisitos. Para copiar una ficha que ya tenías.</small>
  <label class="check"><input type="checkbox" data-i="ayudas" ${ayudas?'checked':''}> Explicar los términos</label></div></aside>`;
}

/* --- 1 Origen --- */
function pOrigen(){
  return `<section class="bloque"><div class="fila"><label>Nivel<select id="nivel" data-i="nivel">${Array.from({length:20},(_,i)=>`<option ${B.nivel===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label>
  <p class="nota">Las campañas suelen empezar a nivel 1. Pregunta a tu DJ si no lo tienes claro.</p></div></section>
  <section class="bloque"><h2>Ascendencia</h2><div class="par">
   ${carta('asc','humana',B.asc==='humana','#b4562a','Humana','La mayoría de los pueblos de Roshar. Versátiles por necesidad.','Un talento extra de cualquier camino heroico ahora, y otro en los niveles 6, 11 y 16.')}
   ${carta('asc','cantora',B.asc==='cantora','#c4483a','Cantora','El pueblo de piel jaspeada y caparazón, que habla con ritmos y cambia de cuerpo en las tormentas.','Cambias de forma. Empiezas con dos formas básicas y dos especializadas a tu elección.')}</div></section>
  <section class="bloque"><h2>Culturas</h2><p>Elige dos. Sabes su idioma, sus costumbres y cómo moverte entre su gente. No tienen por qué coincidir con el lugar donde naciste.</p>
   <div class="culturas">${Object.entries(CULT).map(([n,k])=>{const s=B.cult.includes(n);return `<button class="cult ${s?'sel':''}" data-a="cult" data-n="${esc(n)}" aria-pressed="${s}"><strong>${n}</strong><em>${k.z}</em><span>${k.d}</span></button>`}).join('')}</div></section>
  <section class="bloque"><h2>Nombre</h2><div class="fila"><label class="crece">Nombre del personaje<input id="nombre" data-i="nombre" value="${esc(B.nombre)}" maxlength="80" autocomplete="off"></label><button class="btn plano" data-a="nombre">Sugerir otro</button></div>
  <label>Quién lo juega<input id="jugador" data-i="jugador" value="${esc(B.jugador)}" maxlength="80" autocomplete="off"></label><p class="nota">Las sugerencias salen de la primera cultura que elijas.</p></section>`;
}
const carta=(a,n,s,col,t,d,x)=>`<button class="carta ${s?'sel':''}" style="--c:${col}" data-a="${a}" data-n="${esc(n)}" aria-pressed="${s}"><strong>${t}</strong><span>${d}</span>${x?`<small>${x}</small>`:''}</button>`;

/* --- 2 Camino --- */
function pCamino(){
  return `<div class="caminos">${Object.entries(CAMINOS).map(([id,k])=>`<button class="camino ${B.camino===id?'sel':''}" style="--c:${k.color}" data-a="camino" data-n="${id}" aria-pressed="${B.camino===id}"><img class="esf" src="img/gemas/${id}.webp" alt="" width="300" height="300"><strong>${k.n}</strong><em>${k.lema}</em><span>${k.desc}</span>
   <small><b>Especialidades: ${Object.keys(k.esp).join(', ').toLowerCase()}</b><br>Empiezas con ${HAB[k.hab].n} y «${k.core[0]}»: ${k.core[2][0].toLowerCase()+k.core[2].slice(1)}</small></button>`).join('')}</div>
  <p class="nota">Más adelante puedes mezclar caminos. ¿Quieres ser Caballero Radiante? Primero necesitas un camino heroico; a partir del nivel 2 podrás vincularte con un spren. ¿Dudas? <a href="#test">Haz el test</a>.</p>`;
}
/* --- 3 Atributos --- */
function pAtributos(){
  const q=totalAtr(B)-usadosAtr(B),k=B.camino&&CAMINOS[B.camino];
  return `<section class="bloque"><div class="contador ${q<0?'mal':''}"><b>${B.libre?'∞':q}</b> ${B.libre?'modo libre':`por repartir de ${totalAtr(B)}`}<button class="btn plano" data-a="autoAtr">Repartir por mí</button></div>
  ${Object.entries(FACETAS).map(([f,F])=>`<h2 class="faceta" style="--c:${F.color}">${F.n}</h2><div class="par">${Object.entries(ATR).filter(([,a])=>a.f===f).map(([id,a])=>`<div class="atr" style="--c:${F.color}"><div><strong>${a.n}</strong>${k&&k.atr.includes(id)?'<mark>clave para tu camino</mark>':''}<span>${a.d}</span></div>
   <div class="paso"><button data-a="atr" data-n="${id}" data-d="-1" aria-label="Bajar ${a.n}" ${B.atr[id]?'':'disabled'}>−</button><output>${B.atr[id]}</output><button data-a="atr" data-n="${id}" data-d="1" aria-label="Subir ${a.n}" ${B.atr[id]<topeAtr(B,id)&&(B.libre||q>0)?'':'disabled'}>+</button></div></div>`).join('')}</div>`).join('')}
  <p class="nota">Al crear el personaje, ningún atributo pasa de 3. La gente corriente rara vez pasa de 2. Los niveles 3, 6, 9, 12, 15 y 18 dan un punto más, hasta un máximo de 5.</p></section>`;
}
/* --- 4 Habilidades --- */
function pHabilidades(){
  const q=totalGrados(B)-usadosGrados(B),M=B.libre?5:maxGrado(B),K=calc(B),ps=potencias(B),k=B.camino&&CAMINOS[B.camino];
  const fila=(h,n,a,d)=>`<div class="hab"><b class="mod">${sg(K.mod[h])}</b><div><strong>${n}</strong><span>${d}</span></div>${puntos(grado(B,h),5,gratis(B,h))}<div class="paso peq"><button data-a="hab" data-n="${h}" data-d="-1" aria-label="Bajar ${n}" ${B.hab[h]?'':'disabled'}>−</button><button data-a="hab" data-n="${h}" data-d="1" aria-label="Subir ${n}" ${grado(B,h)<M&&(B.libre||q>0)?'':'disabled'}>+</button></div></div>`;
  const nP=B.libre?Math.max(B.atr.INT,B.per.length+1):B.atr.INT;
  return `<section class="bloque"><div class="contador ${q<0?'mal':''}"><b>${B.libre?'∞':q}</b> ${B.libre?'modo libre':`grados por repartir, máximo ${M} en cada una`}${k?`<span class="pista">Útiles para ${k.n}: ${k.habs.map(h=>HAB[h].n).join(', ')}</span>`:''}</div>
  <div class="habs">${Object.entries(FACETAS).map(([f,F])=>`<div style="--c:${F.color}"><h2 class="faceta">${F.n}</h2>${Object.entries(HAB).filter(([,h])=>ATR[h.a].f===f).map(([id,h])=>fila(id,h.n,h.a,h.d)).join('')}${ps.filter(p=>ATR[POTENCIAS[p].atr].f===f).map(p=>fila(p,POTENCIAS[p].n+' (potencia)',POTENCIAS[p].atr,POTENCIAS[p].d)).join('')}</div>`).join('')}<div class="percol"><h2 class="faceta">Pericias</h2><p>Temas que dominas. Sabes lo básico sin tirar y puedes intentar cosas que otros no. Además de tus culturas, tienes una por punto de Intelecto.</p>
  ${nP?Array.from({length:nP},(_,i)=>`<label>Pericia ${i+1}<input id="per${i}" list="lper" data-i="per" data-n="${i}" value="${esc(B.per[i]||'')}" maxlength="60" placeholder="Elige de la lista o inventa una" autocomplete="off"></label>`).join(''):'<p class="nota">Con Intelecto 0 no tienes pericias adicionales.</p>'}
  <datalist id="lper">${[...PERICIAS['De utilidad'],...PERICIAS.Culturales,...TODAS,...ARMADURAS.slice(2).map(a=>a.n)].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>
  <ul class="chips">${pericias(B).map(p=>`<li>${esc(p.n)} <small>${esc(p.de)}</small></li>`).join('')}</ul></div></div>
  <p class="nota">El número de la izquierda es lo que sumas al d20: grados más atributo. El grado en naranja es el que regala tu camino.</p></section>`;
}
/* --- 5 Talentos --- */
function vArbol(t,c,vivo){
  const nodo=(x,core)=>{const e=vivo?estadoTal(c,t,x):{s:'info'},auto=vivo&&autos(c).includes(x[0]);
   const f=e.f?`<span class="req">Falta: ${esc(e.f.join(', '))}</span>`:'', pre=!e.f&&!core?[x[3]?textoReq(x[3]):'',!vivo&&x[2]?`el talento ${x[2].split('|').map(p=>`«${p}»`).join(' o ')}`:''].filter(Boolean).join(' y '):'';
   const inn=`<span class="tn"><b>${esc(x[0])}</b><i>${ACT[x[1]]}</i></span><span class="td">${esc(core?x[2]:x[5])}</span>${f||(pre?`<span class="req ok">Requiere ${esc(pre)}</span>`:'')}${!core&&x[4]?`<span class="req dj">Pide en la historia: ${esc(x[4])}</span>`:''}`;
   return vivo?`<button class="tal ${e.s} ${core?'core':''}" data-a="tal" data-n="${esc(x[0])}" aria-pressed="${e.s==='tengo'}" ${auto||e.s==='cerrado'?'aria-disabled="true"':''}>${inn}</button>`:`<div class="tal info ${core?'core':''}">${inn}</div>`};
  // cada talento cuelga del primero de sus padres para leer el orden de arriba abajo
  const rama=r=>{const hijos=p=>r.t.filter(x=>x[2].split('|')[0]===p),raices=r.t.filter(x=>!x[2]||!r.t.some(y=>y[0]===x[2].split('|')[0]));
   const pinta=x=>`<li>${nodo(x)}${hijos(x[0]).length?`<ul>${hijos(x[0]).map(pinta).join('')}</ul>`:''}</li>`;return `<ul class="arb">${raices.map(pinta).join('')}</ul>`};
  const core=t.core.length===3||typeof t.core[3]==='object'?[t.core[0],t.core[1],t.core[2],'','','']:t.core;
  const nodoCore=()=>{if(!vivo) return nodo([t.core[0],t.core[1],t.core[2]],1); const x=[...core],e=tiene(c,t.core[0])?{s:'tengo'}:{s:'libre'};return `<button class="tal core ${e.s}" data-a="tal" data-n="${esc(x[0])}" aria-pressed="${e.s==='tengo'}" ${autos(c).includes(x[0])?'aria-disabled="true"':''}><span class="tn"><b>${esc(x[0])}</b><i>${ACT[x[1]]}</i></span><span class="td">${esc(x[2])}</span></button>`};
  return `<div class="arbol" style="--c:${t.color}"><div class="arbol-core">${nodoCore()}</div><div class="ramas">${Object.entries(t.ramas).map(([n,r])=>`<section><h3>${esc(n)}</h3><p>${esc(r.d)}</p>${rama(r)}</section>`).join('')}</div><p class="nota">Resúmenes propios. Regla completa: manual, pág. ${t.pag}.</p></div>`;
}
function pTalentos(){
  if(!B.camino) return `<section class="bloque"><p>Antes de elegir talentos necesitas un camino.</p><button class="btn" data-a="paso" data-n="1">Elegir camino</button></section>`;
  const q=cuentaTal(B),ts=arboles(B),abierta=ts.some(t=>t.id===ramaAbierta)?ramaAbierta:(B.asc==='cantora'&&B.nivel===1?'cantor':B.camino),t=ts.find(x=>x.id===abierta),il=ilustracion(B),ef=efectos(B).filter(([,f])=>f.sel);
  const o=B.orden&&ORDENES[B.orden],maxI=!o||!tiene(B,o.primer)?0:tiene(B,'Cuarto Ideal')?4:tiene(B,'Tercer Ideal')?3:tiene(B,'Segundo Ideal')?2:1;
  return `<section class="bloque"><div class="contador ${q.us>q.total?'mal':''}"><b>${B.libre?'∞':q.total-q.us}</b> ${B.libre?'modo libre':`por elegir de ${q.total}`}<span class="pista">Tu talento principal ya va incluido${B.asc==='cantora'?', igual que Cambiar de forma. '+(B.nivel===1?'Tu talento inicial es uno de formas.':''):'.'}</span></div>
  ${q.avisos.length&&!B.libre?`<ul class="avisos">${q.avisos.map(a=>`<li>${a}</li>`).join('')}</ul>`:''}</section>
  ${ef.length||il.n?`<section class="bloque destaca"><h2>Decisiones de tus talentos</h2><div class="rejilla">${ef.flatMap(([n,f])=>f.sel.map((s,i)=>`<label>${PER_SEL[s][0]}<select id="sel-${esc(n)}-${i}" data-i="sel" data-n="${esc(n)}" data-j="${i}">${opc(PER_SEL[s][1](),B.sel[n]?.[i],'Elige una')}</select><small>${esc(n)}</small></label>`)).join('')}
   ${Array.from({length:il.n},(_,i)=>`<label>Habilidad de Ilustración ${i+1}<select id="ilu${i}" data-i="ilus" data-n="${i}"><option value="">Elige una</option>${il.puede.filter(h=>h===B.ilus[i]||!B.ilus.includes(h)).map(h=>`<option value="${h}" ${h===B.ilus[i]?'selected':''}>${HAB[h].n}</option>`).join('')}</select><small>+1 grado temporal</small></label>`).join('')}
   ${Array.from({length:il.p},(_,i)=>`<label>Pericia de Ilustración<input id="ilp${i}" list="lper2" data-i="ilper" data-n="${i}" value="${esc(B.ilper[i]||'')}" maxlength="60" autocomplete="off"><small>Cultural o de utilidad</small></label>`).join('')}</div><datalist id="lper2">${[...PERICIAS['De utilidad'],...PERICIAS.Culturales].map(x=>`<option value="${esc(x)}">`).join('')}</datalist></section>`:''}
  ${B.nivel>=2||B.libre?`<section class="bloque"><h2>Camino Radiante</h2><div class="fila"><label class="crece">Orden<select id="orden" data-i="orden"><option value="">Ninguna por ahora</option>${Object.entries(ORDENES).map(([id,x])=>`<option value="${id}" ${B.orden===id?'selected':''}>${x.n} (${x.spren})</option>`).join('')}</select></label>
   ${o?`<label>Ideales pronunciados<select id="ideal" data-i="ideal">${Array.from({length:maxI+1},(_,i)=>`<option ${B.ideal===i?'selected':''}>${i}</option>`).join('')}</select></label>`:''}</div>${o?`<p class="nota">${esc(o.fil)} ${B.orden&&!tiene(B,o.primer)?'Elige su Primer Ideal en el árbol para empezar el vínculo.':B.ideal<maxI?'Marca un Ideal cuando tu DJ diga que lo has pronunciado en partida.':''}</p>`:''}</section>`:''}
  <div class="pest" role="tablist">${ts.map(x=>`<button role="tab" aria-selected="${x.id===abierta}" style="--c:${x.color}" data-a="rama" data-n="${x.id}">${x.n}</button>`).join('')}</div>${vArbol(t,B,true)}`;
}
/* --- 6 Equipo --- */
function pEquipo(){
  const k=B.kit&&KITS[B.kit],sup=[0,200,1000,2000,5000][rangoDe(B.nivel)];
  const cosas=[...ARMAS.map(a=>[a.n,a.mc,'arma']),...ARMADURAS.slice(1).map(a=>[a.n,a.mc,'armadura']),...TIENDA.map(x=>[...x,'equipo'])].filter(x=>!tiendaQ||x[0].toLowerCase().includes(tiendaQ.toLowerCase()));
  return `<section class="bloque"><h2>Equipo inicial</h2><p>El nombre es orientativo: tú decides cómo conseguiste las cosas.</p><div class="kits">${Object.entries(KITS).map(([n,x])=>`<button class="carta ${B.kit===n?'sel':''}" style="--c:#6a3b8f" data-a="kit" data-n="${n}" aria-pressed="${B.kit===n}"><strong>${n}</strong><span>${x.d}</span><small>${x.dado?`Marcos: ${x.dado}`:'Sin dinero'}${x.con?'. '+esc(x.con):''}</small></button>`).join('')}</div></section>
  ${k?`<section class="bloque"><h2>Lo que te toca</h2><div class="rejilla">${k.armas.map((o,i)=>o.length>1?`<label>Arma ${k.armas.length>1?i+1:''}<select id="ka${i}" data-i="kitArma" data-n="${i}">${opc(o,B.kitArmas[i],'Elige una')}</select></label>`:'').join('')}
   ${k.per&&(B.cult.includes(k.per)||B.per.includes(k.per))?`<label>Ya tenías ${k.per}: otra pericia<input id="kitper" data-i="kitPer" value="${esc(B.kitPer)}" maxlength="60"></label>`:''}
   <label>Armadura puesta<select id="armadura" data-i="armadura">${ARMADURAS.filter(a=>a.n==='Sin armadura'||k.armaduras.includes(a.n)||B.comprado.includes(a.n)||a.n===B.armadura).map(a=>`<option value="${a.n}" ${a.n===B.armadura?'selected':''}>${a.n} (desvío ${a.d})</option>`).join('')}</select></label></div>
   ${calc(B).lenta?`<p class="alerta">Necesitas Fuerza ${calc(B).lenta} para llevar esa armadura con soltura. Si no, estás Ralentizado y tienes desventaja en pruebas de Velocidad.</p>`:''}
   <div class="contador"><b>${B.marcos===null?'?':m2(B.marcos)}</b> marcos ${k.dado?`<button class="btn plano" data-a="marcos">Tirar ${k.dado}</button>`:''}${B.nivel>1?`<button class="btn plano" data-a="marcosSup" data-n="${sup}">Usar ${sup}, por empezar en nivel ${B.nivel}</button>`:''}</div>
   <ul class="chips quitar">${B.armas.map((x,i)=>`<li>${esc(x)}</li>`).join('')}${B.equipo.map((x,i)=>`<li>${esc(x)}<button data-a="quitaEq" data-n="${i}" aria-label="Quitar ${esc(x)}">×</button></li>`).join('')}</ul></section>
  <section class="bloque"><h2>Mercado</h2><label>Buscar<input id="tienda" data-i="tienda" value="${esc(tiendaQ)}" placeholder="cuerda, espada, malla…" autocomplete="off"></label>
   <ul class="tienda">${cosas.map(x=>`<li><span>${esc(x[0])}</span><em>${m2(x[1])} mc</em><button class="btn plano peq" data-a="comprar" data-n="${esc(x[0])}" data-t="${x[2]}" data-p="${x[1]}" ${!B.libre&&(B.marcos===null||B.marcos<x[1])?'disabled':''}>Comprar</button></li>`).join('')||'<li>No hay nada con ese nombre.</li>'}</ul></section>`:''}`;
}
/* --- 7 Historia --- */
function pHistoria(){
  const area=(k,t,ph,f=3)=>`<label>${t}<textarea id="${k}" data-i="txt" data-n="${k}" rows="${f}" maxlength="4000" placeholder="${ph}">${esc(B[k])}</textarea></label>`;
  return `<section class="bloque"><div class="fila"><label class="crece">Nombre<input id="nombre" data-i="nombre" value="${esc(B.nombre)}" maxlength="80"></label><button class="btn plano" data-a="nombre">Sugerir otro</button></div></section>
  <section class="bloque"><h2>Propósito y obstáculo</h2><p>El propósito te empuja siempre hacia delante. El obstáculo te pone la zancadilla una y otra vez. A menudo son la misma cosa llevada al extremo.</p>
  ${['proposito','obstaculo'].map((k,i)=>`<label>${['Propósito','Obstáculo'][i]}<input id="${k}" data-i="txt" data-n="${k}" value="${esc(B[k])}" maxlength="300"></label><div class="ideas">${[PROPOSITOS,OBSTACULOS][i].map(x=>`<button data-a="idea" data-n="${k}" data-t="${esc(x)}">${x}</button>`).join('')}</div>`).join('')}</section>
  <section class="bloque"><h2>Metas</h2><p>Una o dos cosas concretas que quieres lograr. Al completar los tres hitos de una meta, recibes una recompensa.</p>${B.metas.map((m,i)=>`<div class="fila"><label class="crece">Meta ${i+1}<input id="meta${i}" data-i="meta" data-n="${i}" value="${esc(m.t)}" maxlength="300"></label>${B.metas.length>1?`<button class="btn plano" data-a="quitaMeta" data-n="${i}">Quitar</button>`:''}</div>`).join('')}
  <button class="btn plano" data-a="masMeta">Añadir meta</button><button class="btn plano" data-a="ideaMeta">Dame una idea</button></section>
  <section class="bloque"><h2>Detalles</h2>${area('aspecto','Aspecto','Ropa, cicatrices, manera de andar')}${area('historia','Trasfondo','De dónde vienes, a quién echas de menos, cómo conociste al grupo',6)}${area('conex','Conexiones','Aliados, rivales, facciones, deudas')}
  <label>¿Qué orden Radiante te tienta?<select id="op" data-i="ordenPosible"><option value="">Aún no lo sé</option>${Object.entries(ORDENES).map(([id,o])=>`<option value="${id}" ${B.ordenPosible===id?'selected':''}>${o.n}</option>`).join('')}</select><small>Sirve para que tu DJ sepa hacia dónde llevar tu historia.</small></label></section>`;
}
/* --- 8 Resumen --- */
function pResumen(f){
  const pend=f.map((l,i)=>[i,l]).filter(x=>x[1].length);
  return `${pend.length?`<section class="bloque destaca"><h2>Te falta por decidir</h2><ul class="pend">${pend.map(([i,l])=>`<li><button data-a="paso" data-n="${i}">${PASOS[i]}</button> ${esc(l.join(' '))}</li>`).join('')}</ul><p class="nota">Puedes guardar igualmente y terminarlo otro día.</p></section>`:`<section class="bloque destaca"><h2>Todo listo</h2><p>${esc(B.nombre)} ya puede salir a la tormenta.</p></section>`}${cuerpoFicha(B,true)}`;
}

/* ---------- Acciones del creador ---------- */
const ACC={}, INP={};
ACC.paso=d=>{paso=Math.max(0,Math.min(7,+d.n));guardaBorrador();pintar(true)};
ACC.asc=d=>{B.asc=d.n;if(d.n==='cantora')ramaAbierta='';else B.cult=B.cult.map(x=>x==='Oyente'?'':x);cambio()};
ACC.cult=d=>{const i=B.cult.indexOf(d.n);if(i>=0)B.cult[i]='';else{const v=B.cult.indexOf('');B.cult[v<0?1:v]=d.n}cambio()};
ACC.nombre=()=>{B.nombre=nombreDe(B.cult.find(x=>CULT[x]?.i));cambio()};
ACC.camino=d=>{if(B.camino!==d.n){B.camino=d.n;ramaAbierta=''}const h=CAMINOS[d.n].hab;while(!B.libre&&grado(B,h)>maxGrado(B)&&B.hab[h])B.hab[h]--;cambio()};
ACC.atr=d=>{const v=B.atr[d.n]+ +d.d;if(v<0||v>5)return;B.atr[d.n]=v;cambio()};
ACC.autoAtr=()=>{const k=B.camino?CAMINOS[B.camino].atr:['FUE','VEL'],o=[...k,...Object.keys(ATR).filter(a=>!k.includes(a))];for(const a in ATR)B.atr[a]=0;let q=totalAtr(B),v=0;while(q>0&&v++<60)for(const t of [2,3,1,2,3,5])for(const a of (t===2||t===3?k:o))while(q>0&&B.atr[a]<Math.min(t,topeAtr(B,a))){B.atr[a]++;q--}cambio()};
ACC.hab=d=>{const v=(B.hab[d.n]||0)+ +d.d;if(v<0)return;B.hab[d.n]=v;cambio()};
ACC.rama=d=>{ramaAbierta=d.n;pintar()};
ACC.tal=d=>{const n=d.n;if(B.tal.includes(n))B.tal=B.tal.filter(x=>x!==n);else{const q=cuentaTal(B);if(!B.libre&&q.us>=q.total){avisar('No te quedan talentos por elegir. Quita uno para cambiarlo.');return}B.tal.push(n)}cambio()};
ACC.kit=d=>{if(B.kit===d.n)return;const v=B.kit&&KITS[B.kit].con;if(v)B.conex=B.conex.split('\n').filter(l=>l!==v).join('\n');B.comprado=[];ponerKit(B,d.n);cambio()};
ACC.marcos=()=>{const r=tirar(KITS[B.kit].dado);B.marcos=r.total;avisar(`${KITS[B.kit].dado}: ${r.ds.join(' + ')} = ${r.total} marcos`);cambio()};
ACC.marcosSup=d=>{B.marcos=+d.n;cambio()};
ACC.quitaEq=d=>{const x=B.equipo.splice(+d.n,1)[0];const i=B.comprado.indexOf(x);if(i>=0)B.comprado.splice(i,1);cambio()};
ACC.comprar=d=>{if(B.marcos!==null)B.marcos=Math.max(0,Math.round((B.marcos-d.p)*10)/10);if(d.t==='arma'){B.comprado.push(d.n);rehacerEquipo(B)}else{B.equipo.push(d.n);if(d.t==='armadura')B.comprado.push(d.n)}avisar(`Comprado: ${d.n}`);cambio()};
ACC.idea=d=>{B[d.n]=d.t;cambio()};
ACC.masMeta=()=>{B.metas.push({t:'',h:0});cambio()};
ACC.quitaMeta=d=>{B.metas.splice(+d.n,1);cambio()};
ACC.ideaMeta=()=>{const m=B.metas.find(x=>!x.t.trim()),t=azar(METAS.filter(x=>!B.metas.some(y=>y.t===x)));m?m.t=t:B.metas.push({t,h:0});cambio()};
ACC.terminar=()=>{B.est={sal:null,conc:null,inv:null};if(PJS.guardar(B)){const id=B.id;B=null;paso=0;try{localStorage.removeItem('roshar.borrador')}catch{}avisar('Personaje guardado en este navegador.');ir('ficha-'+id)}};
INP.ayudas=(v,d,e)=>{ayudas=e.checked;almacen.poner('ayudas',ayudas);pintar()};
/* Campos: los de texto no repintan mientras se escribe */
INP.nivel=v=>{B.nivel=+v;cambio()};INP.libre=(v,d,e)=>{B.libre=e.checked;cambio()};
INP.nombre=v=>{B.nombre=v;guardaBorrador();return 1};INP.jugador=v=>{B.jugador=v;guardaBorrador();return 1};
INP.txt=(v,d)=>{B[d.n]=v;guardaBorrador();return 1};INP.meta=(v,d)=>{B.metas[+d.n].t=v;guardaBorrador();return 1};
INP.per=(v,d)=>{B.per[+d.n]=v.trim();for(let i=0;i<B.per.length;i++)B.per[i]=B.per[i]||'';while(B.per.length&&!B.per.at(-1))B.per.pop();guardaBorrador();return 1};
INP.ilper=(v,d)=>{B.ilper[+d.n]=v.trim();for(let i=0;i<B.ilper.length;i++)B.ilper[i]=B.ilper[i]||'';guardaBorrador();return 1};
INP.kitPer=v=>{B.kitPer=v.trim();guardaBorrador();return 1};
INP.sel=(v,d)=>{const l=B.sel[d.n]||(B.sel[d.n]=[]);l[+d.j]=v;for(let i=0;i<l.length;i++)l[i]=l[i]||'';cambio()};
INP.ilus=(v,d)=>{const l=[...B.ilus];if(v)l[+d.n]=v;else l.splice(+d.n,1);B.ilus=l.filter(Boolean);cambio()};
INP.orden=v=>{B.orden=v;B.ideal=0;ramaAbierta=v||'';if(v)B.ordenPosible=v;cambio()};INP.ideal=v=>{B.ideal=+v;cambio()};INP.ordenPosible=v=>{B.ordenPosible=v;guardaBorrador();return 1};
INP.kitArma=(v,d)=>{B.kitArmas[+d.n]=v;for(let i=0;i<B.kitArmas.length;i++)B.kitArmas[i]=B.kitArmas[i]||'';rehacerEquipo(B);cambio()};
INP.armadura=v=>{B.armadura=v;cambio()};INP.tienda=v=>{tiendaQ=v;pintar()};
