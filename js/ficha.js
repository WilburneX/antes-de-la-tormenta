/* Ficha de personaje: para jugar, imprimir y compartir. */
let F=null, soloLeer=false;
const act={1:'1',2:'2',3:'3',0:'Gratis',r:'Reac.','*':'Esp.',i:'Siempre'};
function ataques(c,K){
  const l=[...new Set(c.armas)].map(n=>ARMAS.find(a=>a.n===n)).filter(Boolean).map(a=>{const p=pericias(c).some(x=>x.n===a.n);return {n:a.n,m:K.mod[a.h],dado:a.dado,t:a.tipo,x:[a.al,a.ras,p&&a.exp?'Pericia: '+a.exp:''].filter(Boolean).join('. ')}});
  l.push({n:'Sin armas',m:K.mod.atl,dado:K.puno,t:'golpe',x:'Cuerpo a cuerpo'}); return l;
}
function cuerpoFicha(c,quieta){
  const K=calc(c),k=c.camino&&CAMINOS[c.camino],o=c.orden&&ORDENES[c.orden],ps=potencias(c),off=quieta?'disabled':'';
  const reserva=(id,n,col)=>K[id]||id!=='inv'?`<div class="reserva" style="--c:${col}"><span>${n}</span><div class="cifra">${quieta?'':`<button data-a="est" data-n="${id}" data-d="-1" aria-label="Restar ${n}">−</button>`}<b>${actual(c,id,K)}</b><i>/ ${K[id]}</i>${quieta?'':`<button data-a="est" data-n="${id}" data-d="1" aria-label="Sumar ${n}">+</button>`}</div><div class="nivel"><i style="width:${K[id]?100*Math.max(0,actual(c,id,K))/K[id]:0}%"></i></div></div>`:'';
  const col=(f,F_)=>`<section class="col" style="--c:${F_.color}"><header><h2>${F_.n}</h2><div class="def"><b>${K.d[f]}</b><span>Defensa${K.dc[f]?` (${K.d[f]+K.dc[f]} bien vestido)`:''}</span></div></header>
   <div class="atrs">${Object.entries(ATR).filter(([,a])=>a.f===f).map(([a,x])=>`<div><b>${K.A[a]}</b><span>${x.n}</span></div>`).join('')}</div>
   ${[...Object.entries(HAB).filter(([,h])=>ATR[h.a].f===f).map(([h,x])=>[h,x.n,x.a]),...ps.filter(p=>ATR[POTENCIAS[p].atr].f===f).map(p=>[p,POTENCIAS[p].n,POTENCIAS[p].atr])].map(([h,n])=>`<button class="tira" data-a="tira" data-n="${n}" data-m="${K.mod[h]}" ${off}><b>${sg(K.mod[h])}</b><span>${n}</span>${puntos(grado(c,h)+(c.ilus.includes(h)?1:0),5)}</button>`).join('')}</section>`;
  const tal=misTal(c).map(n=>({n,...datosTal(n)}));
  return `<article class="ficha" style="--c:${k?k.color:'#12404f'}">
  <header class="ficha-cab"><div class="sello">${k?`<img class="esf" src="img/gemas/${c.camino}.webp" alt="" width="300" height="300">`:''}</div><div><h1>${esc(c.nombre)||'Sin nombre'}</h1><p>Ascendencia ${c.asc}. ${c.cult.filter(Boolean).map(esc).join(' y ')||'Sin cultura'}. ${k?k.n:'Sin camino'}${o?` y ${tiene(c,o.primer)&&c.ideal?'':'aspirante a '}${o.s}`:''}.</p>${c.jugador?`<p class="jug">Juega ${esc(c.jugador)}</p>`:''}</div><div class="nv"><span>Nivel</span><b>${c.nivel}</b></div></header>
  <div class="reservas">${reserva('sal','Salud','#a3203f')}${reserva('conc','Concentración','#2f5fa8')}${reserva('inv','Investidura','#13807a')}</div>
  <dl class="datos"><div><dt>Desvío</dt><dd>${K.desv}</dd></div><div><dt>Movimiento</dt><dd>${m2(K.mov)} m</dd></div><div><dt>Recuperación</dt><dd>${K.rec}</dd></div><div><dt>Sentidos</dt><dd>${K.sent}</dd></div><div><dt>Levanta</dt><dd>${K.lev}</dd></div><div><dt>Rango</dt><dd>${K.R}</dd></div></dl>
  ${K.lenta?`<p class="alerta">${esc(c.armadura)}: necesitas Fuerza ${K.lenta}. Estás Ralentizado y con desventaja en pruebas de Velocidad.</p>`:''}
  ${c.asc==='cantora'?`<section class="forma"><label>Forma actual<select id="forma" data-i="forma" ${off}>${formasDe(c).map(f=>`<option value="${f}" ${f===c.forma?'selected':''}>${FORMAS[f].n}</option>`).join('')}</select></label><p>${FORMAS[c.forma].t} ${Object.entries(FORMAS[c.forma].a).map(([a,v])=>`${ATR[a].n} +${v}`).join(', ')}</p></section>`:''}
  <div class="cols">${Object.entries(FACETAS).map(([f,x])=>col(f,x)).join('')}</div>
  ${quieta?'':`<section class="estados"><h2>Estados</h2><div>${Object.entries(ESTADOS).map(([n,d])=>`<button data-a="estado" data-n="${n}" title="${esc(d)}" aria-pressed="${c.estados.includes(n)}" class="${c.estados.includes(n)?'sel':''}">${n}</button>`).join('')}</div>${c.estados.length?`<ul>${c.estados.filter(e=>ESTADOS[e]).map(e=>`<li><b>${e}.</b> ${ESTADOS[e]}</li>`).join('')}</ul>`:''}</section>`}
  <div class="dosf"><section><h2>Ataques</h2><table><thead><tr><th>Arma</th><th>Prueba</th><th>Daño</th></tr></thead><tbody>${ataques(c,K).map(a=>`<tr><td><b>${esc(a.n)}</b><small>${esc(a.x)}</small></td><td><button class="tira peq" data-a="tira" data-n="${esc(a.n)}" data-m="${a.m}" data-dano="${a.dado}" ${off}>${sg(a.m)}</button></td><td>${a.dado} ${sg(a.m)}<small>${a.t}</small></td></tr>`).join('')}</tbody></table><p class="nota">El modificador se suma al daño solo si impactas. Un rasguño hace solo el dado.</p></section>
  <section><h2>Armadura y equipo</h2><p><b>${esc(c.armadura)}</b></p><ul class="chips">${c.equipo.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="marcos"><b>${c.marcos===null?'?':m2(c.marcos)}</b> marcos ${quieta?'':`<input id="mc" type="number" step="0.1" inputmode="decimal" aria-label="Cantidad de marcos" placeholder="0"><button class="btn plano peq" data-a="mc" data-d="1">Ganar</button><button class="btn plano peq" data-a="mc" data-d="-1">Gastar</button>`}</p></section></div>
  <section><h2>Talentos</h2><ul class="tals">${tal.map(t=>`<li><b>${esc(t.n)}</b><i>${ACT[t.act]}</i><span>${esc(t.d)}${t.pag?` <small>Manual, árbol en pág. ${t.pag}</small>`:''}</span></li>`).join('')}${c.inv||K.inv?`<li><b>Absorber luz tormentosa</b><i>2 acciones</i><span>Recuperas toda tu Investidura si tienes cerca esferas infusas suficientes.</span></li><li><b>Aumentar</b><i>1 acción</i><span>Por 1 de Investidura, +1 a Fuerza y Velocidad hasta tu próximo turno. Puedes mantenerlo.</span></li><li><b>Revitalizar</b><i>Gratuita</i><span>Por 1 de Investidura, recuperas 1d6 + ${K.R} de salud.</span></li>`:''}</ul></section>
  <div class="dosf"><section><h2>Pericias</h2><ul class="chips">${pericias(c).map(p=>`<li>${esc(p.n)}</li>`).join('')||'<li>Ninguna</li>'}</ul></section>
  <section><h2>Metas</h2><ul class="metas">${c.metas.map((m,i)=>m.t.trim()||!quieta?`<li><span class="hitos">${[1,2,3].map(h=>`<button data-a="hito" data-n="${i}" data-h="${h}" aria-label="Hito ${h}" aria-pressed="${m.h>=h}" ${off}></button>`).join('')}</span>${esc(m.t)||'<em>Sin escribir</em>'}</li>`:'').join('')}</ul></section></div>
  <div class="dosf"><section><h2>Propósito</h2><p>${esc(c.proposito)||'Sin decidir'}</p><h2>Obstáculo</h2><p>${esc(c.obstaculo)||'Sin decidir'}</p>${c.ordenPosible&&!c.orden?`<h2>Le tienta la orden de los</h2><p>${ORDENES[c.ordenPosible].n}</p>`:''}</section>
  <section>${[['Aspecto',c.aspecto],['Conexiones',c.conex],['Trasfondo',c.historia]].filter(x=>x[1].trim()).map(([t,x])=>`<h2>${t}</h2><p class="libre">${esc(x)}</p>`).join('')||'<h2>Aspecto</h2><p>Sin describir</p>'}</section></div>
  ${quieta?(c.notas.trim()?`<section><h2>Notas</h2><p class="libre">${esc(c.notas)}</p></section>`:''):`<section><h2>Notas de partida</h2><textarea id="notas" data-i="notasF" rows="5" maxlength="20000" aria-label="Notas de partida">${esc(c.notas)}</textarea></section>`}
  </article>`;
}
function vFicha(id){
  if(!F||F.id!==id) F=PJS.uno(id);
  if(!F) return vacio('Esa ficha no está en este navegador','Quizá la creaste en otro dispositivo. Pide el enlace o el archivo a quien la tenga.','personajes','Ver mis personajes');
  return `<div class="ancho pag"><div class="acciones"><button class="btn" data-a="editar">Editar</button><button class="btn plano" data-a="subir" ${F.nivel>19?'disabled':''}>Subir de nivel</button><button class="btn plano" data-a="corto">Descanso corto</button><button class="btn plano" data-a="largo">Descanso largo</button><button class="btn plano" data-a="compartir">Copiar enlace</button><button class="btn plano" data-a="bajar" data-n="${F.id}">Descargar archivo</button><button class="btn plano" data-a="imprimir">Imprimir o PDF</button></div>${cuerpoFicha(F,false)}</div>`;
}
const gF=()=>{PJS.guardar(F);pintar()};
ACC.est=d=>{const K=calc(F);F.est[d.n]=Math.max(0,Math.min(K[d.n],actual(F,d.n,K)+ +d.d));gF()};
ACC.estado=d=>{const i=F.estados.indexOf(d.n);i<0?F.estados.push(d.n):F.estados.splice(i,1);gF()};
ACC.hito=d=>{const m=F.metas[+d.n];m.h=m.h===+d.h?m.h-1:+d.h;if(m.h===3)avisar('¡Meta cumplida! Habla con tu DJ sobre la recompensa.');gF()};
ACC.mc=d=>{const v=Math.abs(+$('#mc').value||0);if(!v)return;const n=Math.round(((F.marcos||0)+v*d.d)*10)/10;if(n<0){avisar('No tienes tantos marcos.');return}F.marcos=n;gF()};
ACC.editar=()=>{const c=sanear(JSON.parse(JSON.stringify(F)));F=null;empezar(c,7)};
ACC.subir=()=>{const c=sanear(JSON.parse(JSON.stringify(F)));c.nivel=Math.min(20,c.nivel+1);F=null;empezar(c,totalAtr(c)>usadosAtr(c)?2:3);avisar(`Nivel ${c.nivel}: ${c.nivel%3===0&&c.nivel<19?'1 punto de atributo, ':''}2 grados y ${[6,11,16].includes(c.nivel)?'2 talentos':'1 talento'}. Guarda al final para confirmarlo.`)};
ACC.largo=()=>{F.est.sal=null;F.est.conc=null;gF();avisar('Salud y concentración al máximo. Si estabas Agotado, tu penalización baja en 1.')};
ACC.corto=()=>{const K=calc(F),r=tirar(K.rec).total;dialogo(`<h2>Descanso corto</h2><p>Tu dado de recuperación (${K.rec}) da <b class="gordo">${r}</b>. Repártelo entre salud y concentración.</p><label>Para salud: <output id="ds">${r}</output><input id="rs" type="range" min="0" max="${r}" value="${r}"></label><p>Para concentración: <b id="dc">0</b></p><button class="btn" id="okc">Aplicar</button>`,d=>{const e=$('#rs',d);e.oninput=()=>{$('#ds',d).value=e.value;$('#dc',d).textContent=r-e.value};$('#okc',d).onclick=()=>{F.est.sal=Math.min(K.sal,actual(F,'sal',K)+ +e.value);F.est.conc=Math.min(K.conc,actual(F,'conc',K)+(r-e.value));d.close();gF()}})};
async function copiar(t,ok){try{await navigator.clipboard.writeText(t);avisar(ok)}catch{dialogo(`<h2>Copia el enlace</h2><textarea rows="6" readonly>${esc(t)}</textarea>`,d=>$('textarea',d).select())}}
ACC.compartir=async()=>copiar(location.href.split('#')[0]+'#ver='+await aCodigo(F),'Enlace copiado. Quien lo abra verá la ficha y podrá guardarla.');
ACC.bajar=d=>{const c=PJS.uno(d.n);if(!c)return;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(c,null,1)],{type:'application/json'}));a.download=(c.nombre||'personaje').normalize('NFD').replace(/[^\w -]/g,'').trim().replace(/ +/g,'-')+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
ACC.imprimir=()=>window.print();
INP.notasF=v=>{F.notas=v;PJS.guardar(F);return 1};
INP.forma=v=>{F.forma=v;gF()};

/* Ficha recibida por enlace */
let visto=null,vistoCod='';
function vVer(cod){
  if(vistoCod!==cod){vistoCod=cod;visto=null;deCodigo(cod).then(c=>{visto=c||'mal';if(vistoCod===cod)pintar()}).catch(()=>{visto='mal';pintar()});}
  if(!visto) return '<div class="ancho pag"><p>Abriendo la ficha…</p></div>';
  if(visto==='mal') return vacio('Este enlace está incompleto','Pide que te lo copien otra vez, entero.','personajes','Ver mis personajes');
  return `<div class="ancho pag"><div class="acciones"><button class="btn" data-a="guardaVisto">Guardar en mis personajes</button><button class="btn plano" data-a="vistoMesa">Añadir a la mesa</button><button class="btn plano" data-a="imprimir">Imprimir o PDF</button></div>${cuerpoFicha(visto,true)}</div>`;
}
ACC.guardaVisto=()=>{const c=sanear(JSON.parse(JSON.stringify(visto)));c.id=nuevoId();if(PJS.guardar(c)){avisar('Guardado.');ir('ficha-'+c.id)}};
ACC.vistoMesa=()=>{alaMesa(visto);avisar('Añadido a la mesa.');ir('mesa')};
