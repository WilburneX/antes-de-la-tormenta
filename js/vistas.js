/* Portada, creación rápida, test, dados, talentos, Roshar, personajes y mesa. */
const vacio=(t,p,r,b)=>`<div class="ancho pag vacio"><h1>${t}</h1><p>${p}</p><a class="btn" href="#${r}">${b}</a></div>`;
const cab=(t,p)=>`<header class="cab"><div class="ancho"><h1>${t}</h1><p>${p}</p></div></header>`;

const esf=(id,cl='')=>`<img class="esf ${cl}" src="img/gemas/${id}.webp" alt="" width="300" height="300" loading="lazy">`;
function vPortada(){
  const n=PJS.todos().length, bor=almacen.leer('borrador',null);
  return `<section class="hero"><div class="hero-t"><h1>Tu historia en Roshar empieza aquí</h1>
   <p>Descubre quién serías, aprende a jugar y crea tu personaje para el Archivo de las Tormentas.</p>
   <div class="botones"><a class="btn" href="#test">¿Quién serías tú?</a><a class="btn claro" href="#crear">${bor?'Seguir con mi personaje':'Crear personaje'}</a></div></div></section>
  <section class="banda"><div class="ancho"><h2>¿Por dónde empiezo?</h2><div class="rutas">
   <a href="#test">${esf('tejedor')}<strong>No conozco nada de esto</strong><span>Contesta doce preguntas sobre tu vida normal y te decimos qué personaje te pega.</span></a>
   <a href="#aprender">${esf('blanca')}<strong>Nunca he jugado a rol</strong><span>Aprende tirando dados, viviendo una escena y ganando tu primer combate.</span></a>
   <a href="#crear">${esf('enviado')}<strong>Ya sé lo que quiero</strong><span>Crea tu personaje paso a paso. Si no entiendes una palabra, tócala.</span></a></div></div></section>
  <section class="banda noche"><div class="ancho mitad"><div><h2>Un mundo con tres lunas y una tormenta</h2><p>Un huracán cruza el continente cada semana, el dinero brilla y las emociones atraen espíritus. Léelo en cinco minutos, sin destripar las novelas.</p><a class="btn" href="#roshar">Conocer Roshar</a></div></div></section>
  <section class="banda"><div class="ancho"><h2>Seis maneras de ser alguien</h2><p>Todo personaje empieza por un camino. Luego puedes mezclarlos.</p><div class="seis">${Object.entries(CAMINOS).map(([id,k])=>`<a href="#talentos-${id}" style="--c:${k.color}">${esf(id)}<strong>${k.n}</strong><span>${k.lema}</span></a>`).join('')}</div></div></section>
  <section class="banda calma"><div class="ancho mitad"><div class="mini-ficha" aria-hidden="true">${muestra()}</div><div><h2>Una ficha para jugar, no solo para mirar</h2><p>Toca una habilidad y tira el dado. Lleva la cuenta de tu salud, tus estados y tus metas. Imprímela o pásasela a tu DJ con un enlace.</p><a class="btn" href="#${n?'personajes':'rapido'}">${n?'Ver mis personajes':'Tener un personaje ya'}</a></div></div></section>
  <section class="banda"><div class="ancho"><h2>Nueve órdenes que esperan a alguien</h2><p>Los Caballeros Radiantes están volviendo. Nadie empieza siéndolo: se gana jugando.</p><ul class="nueve">${Object.entries(ORDENES).map(([id,o])=>`<li><a href="#talentos-${id}">${esf(id)}<strong>${o.n}</strong><span>${o.fil}</span></a></li>`).join('')}</ul></div></section>
  <section class="banda dirige"><div class="ancho"><div><h2>¿Diriges tú?</h2><p>Reúne las fichas del grupo en una pantalla: defensas, salud, turnos, PNJ y notas de cada sesión.</p><a class="btn" href="#mesa">Abrir la mesa</a></div></div></section>`;
}
function muestra(){return `<div style="--c:#a3203f"><b>16</b><span>Física</span></div><div style="--c:#2f5fa8"><b>13</b><span>Cognitiva</span></div><div style="--c:#13807a"><b>13</b><span>Espiritual</span></div>${[['+5','Atletismo',2],['+4','Armamento pesado',1],['+3','Agilidad',0],['+4','Percepción',2]].map(x=>`<p><b>${x[0]}</b>${x[1]}${puntos(x[2],5)}</p>`).join('')}`}

/* --- Creación rápida --- */
function vRapido(){
  return `${cab('Un personaje ya','Elige una idea y te llevas una ficha completa y legal de nivel 1. Luego cambia lo que quieras.')}<div class="ancho pag"><button class="btn" data-a="azarPJ">Sorpréndeme</button>
  <div class="modelos">${Object.entries(CAMINOS).map(([id,k])=>`<section style="--c:${k.color}"><h2>${esf(id)}${k.n}</h2>${Object.entries(k.esp).map(([n,e])=>`<button data-a="rapido" data-n="${n}"><strong>${n}</strong><span>${e.d}</span></button>`).join('')}</section>`).join('')}</div></div>`;
}
ACC.rapido=d=>{empezar(rapido(d.n,{orden:d.o}),7);avisar('Personaje creado. Repásalo y guárdalo.')};
ACC.azarPJ=()=>ACC.rapido({n:azar(Object.keys(MODELOS)),o:azar(Object.keys(ORDENES))});

/* --- Test --- */
let T={i:-1,r:[],esp:''};
/* Afinidad: cuánto te apartas de lo que saldría contestando al azar, para que ningún resultado parta con ventaja */
const ESPERADO=(()=>{const m={};for(const k of [...Object.keys(CAMINOS),...Object.keys(ORDENES)]){let e=0,v=0;for(const p of PREGUNTAS){const n=p.r.map(r=>r.slice(1).filter(x=>x===k).length),q=n.reduce((a,b)=>a+b)/4;e+=q;v+=n.reduce((a,b)=>a+(b-q)**2,0)/4}m[k]=[e,Math.sqrt(v)]}return m})();
function puntuar(r){const s={};r.forEach((v,i)=>PREGUNTAS[i].r[v].slice(1).forEach(k=>s[k]=(s[k]||0)+1));const o=ks=>ks.map(k=>[k,Math.max(.03,Math.min(1,(((s[k]||0)-ESPERADO[k][0])/ESPERADO[k][1]+2)/5.5))]).sort((a,b)=>b[1]-a[1]);return {c:o(Object.keys(CAMINOS)),o:o(Object.keys(ORDENES))}}
function vTest(){
  const N=PREGUNTAS.length;
  if(T.i<0) return `<section class="test ini"><div class="ancho"><h1>¿Quién serías en Roshar?</h1><p>Doce preguntas sobre situaciones normales, de las que te pasan cualquier martes. No hace falta saber nada del juego. Contesta lo que harías de verdad.</p><button class="btn" data-a="t0">Empezar</button></div></section>`;
  if(T.i<N){const p=PREGUNTAS[T.i];return `<section class="test"><div class="ancho"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${N+1}" aria-valuenow="${T.i}" aria-label="Progreso del test">${Array.from({length:N+1},(_,i)=>`<i class="${i<T.i?'si':i===T.i?'ya':''}"></i>`).join('')}</div><h1>${p.q}</h1><div class="resp">${p.r.map((r,i)=>`<button data-a="resp" data-n="${i}" class="${T.r[T.i]===i?'sel':''}">${r[0]}</button>`).join('')}</div>${T.i?'<button class="btn claro" data-a="tAtras">Pregunta anterior</button>':''}</div></section>`}
  const P=puntuar(T.r),c=P.c[0][0],k=CAMINOS[c];
  if(!T.esp) return `<section class="test"><div class="ancho"><div class="prog">${'<i class="si"></i>'.repeat(N)}<i class="ya"></i></div><h1>Y para acabar, ¿qué frase es más tuya?</h1><div class="resp">${Object.keys(k.esp).map(n=>`<button data-a="tEsp" data-n="${n}">${ULTIMA[n]}</button>`).join('')}</div><button class="btn claro" data-a="tAtras">Pregunta anterior</button></div></section>`;
  const [o1,o2]=P.o.map(x=>ORDENES[x[0]]),id1=P.o[0][0];
  const barras=(l,D)=>l.map(([id,v])=>`<li style="--c:${D[id].color}"><span>${D[id].s||D[id].n}</span><i><b style="width:${Math.round(v*100)}%"></b></i></li>`).join('');
  const mias=T.r.map((v,i)=>PREGUNTAS[i].r[v]).filter(r=>r[1]===c).slice(0,3);
  return `<section class="resultado" style="--c:${k.color}"><div class="ancho mitad"><div><p class="pre">Si vivieras en Roshar, serías</p><h1>${k.n}</h1><p class="lema">${COTIDIANO[c]}</p>
   ${mias.length?`<div class="porque"><p>Lo decimos porque has contestado:</p><ul>${mias.map(r=>`<li>${r[0]}</li>`).join('')}</ul></div>`:''}
   <div class="botones"><button class="btn" data-a="rapido" data-n="${T.esp}" data-o="${id1}">Ver mi personaje</button><button class="btn linea" data-a="tPaso" data-n="${c}" data-o="${id1}">Crearlo yo, paso a paso</button></div></div>${esf(c,'enorme')}</div></section>
  <div class="ancho pag"><section class="explica"><h2>Qué significa esto en el juego</h2><div class="fichas3"><div><h3>${k.n}, tu camino</h3><p>Un camino es como tu profesión de aventurero. ${k.desc}</p></div><div><h3>${T.esp}, tu especialidad</h3><p>Dentro de cada camino hay tres formas de llevarlo. La tuya: ${k.esp[T.esp].d[0].toLowerCase()+k.esp[T.esp].d.slice(1)}</p></div><div><h3>Tu primer truco</h3><p><b>${k.core[0]}.</b> ${k.core[2]}</p></div></div></section>
  <section class="orden-r" style="--c:${o1.color}">${esf(id1,'grande')}<div><h2>Y si despertaras un poder, serías de los ${o1.n}</h2><p>En Roshar, algunas personas se unen a un espíritu inteligente, un spren, que les da poderes a cambio de cumplir una promesa. Se llaman Caballeros Radiantes y hay nueve órdenes a las que puedes unirte.</p><p><b>${o1.fil}</b> ${o1.vive}</p><p>Tus poderes: <b>${POTENCIAS[o1.p[0]].n}</b> (${POTENCIAS[o1.p[0]].d.toLowerCase().replace(/\.$/,'')}) y <b>${POTENCIAS[o1.p[1]].n}</b> (${POTENCIAS[o1.p[1]].d.toLowerCase().replace(/\.$/,'')}).</p><p class="nota">Muy cerca te quedan los ${o2.n}. Nadie empieza siendo Radiante: se consigue jugando, a partir del nivel 2.</p></div></section>
  <div class="mitad arriba"><section><h2>Tu afinidad con los caminos</h2><ul class="barras">${barras(P.c,CAMINOS)}</ul></section><section><h2>Tu afinidad con las órdenes</h2><ul class="barras">${barras(P.o,ORDENES)}</ul></section></div>
  <div class="botones"><a class="btn plano" href="#aprender">Aprender a jugar</a><a class="btn plano" href="#roshar">Qué es Roshar</a><button class="btn plano" data-a="t0">Repetir el test</button></div></div>`;
}
ACC.t0=()=>{T={i:0,r:[],esp:''};pintar(true)};
ACC.resp=d=>{T.r[T.i]=+d.n;T.i++;T.esp='';pintar(true)};
ACC.tAtras=()=>{T.i--;pintar(true)};
ACC.tEsp=d=>{T.esp=d.n;pintar(true)};
ACC.tPaso=d=>{const c=nuevoPJ();c.camino=d.n;c.ordenPosible=d.o;empezar(c,0)};

/* --- Dados --- */
let D={mod:0,n:'',v:'n',trama:false,tv:'n',dano:'',log:[]};
const TRAMA=[['Complicación +2',2,'C'],['Complicación +4',4,'C'],['En blanco',0,''],['En blanco',0,''],['Oportunidad',0,'O'],['Oportunidad',0,'O']];
function lanza(o){
  const ds=[dado(20)]; if(o.v!=='n') ds.push(dado(20));
  const d=o.v==='v'?Math.max(...ds):o.v==='d'?Math.min(...ds):ds[0], r={n:o.n||'Prueba',m:+o.mod||0,ds,d,v:o.v,h:Date.now()};
  if(o.trama){const t=[TRAMA[dado(6)-1]];if(o.tv!=='n')t.push(TRAMA[dado(6)-1]);const w=x=>x[2]==='O'?2:x[2]===''?1:0;t.sort((a,b)=>w(b)-w(a)||b[1]-a[1]);r.t=o.tv==='d'?t.at(-1):t[0];r.tt=t.length>1?t.map(x=>x[0]).join(' / '):''}
  r.total=r.d+r.m+(r.t?r.t[1]:0);
  if(o.dano){const x=/^\d+$/.test(o.dano)?{ds:[+o.dano],total:+o.dano}:tirar(o.dano);if(x) r.dano={f:o.dano,ds:x.ds,ras:x.total,imp:x.total+r.m}}
  r.op=(r.d===20?1:0)+(r.t&&r.t[2]==='O'?1:0); r.co=(r.d===1?1:0)+(r.t&&r.t[2]==='C'?1:0);
  D.log.unshift(r); D.log=D.log.slice(0,30); return r;
}
const cara=r=>`<div class="res"><div class="d20 ${r.d===20?'bien':r.d===1?'mal':''}"><svg viewBox="0 0 100 110" aria-hidden="true"><path d="M50 3l44 26v52L50 107 6 81V29z"/><path d="M50 22l30 50H20zM50 3v19M6 29l14 43M94 29L80 72M6 81l14-9M94 81l-14-9M50 107L20 72M50 107l30-35M50 22L6 29M50 22l44 7" fill="none"/></svg><b>${r.d}</b></div><div><p class="tot">${r.total}</p><p>${esc(r.n)}: ${r.ds.length>1?`${r.ds.join(' y ')}, cuenta el ${r.d}`:r.d} ${sg(r.m)}${r.t&&r.t[1]?` +${r.t[1]} de la trama`:''}</p>${r.t?`<p>Dado de trama: <b>${r.t[0]}</b>${r.tt?` (${r.tt})`:''}</p>`:''}${r.dano?`<p>Daño: <b>${r.dano.imp}</b> si impactas, ${r.dano.ras} si es un rasguño</p>`:''}</div></div>${r.op?`<p class="op">${r.op>1?'Dos Oportunidades':'Oportunidad'}: ayuda a un aliado, recupera 1 de concentración, haz un crítico o cambia algo de la escena a tu favor.</p>`:''}${r.co?`<p class="co">${r.co>1?'Dos Complicaciones':'Complicación'}: el DJ añade un problema.</p>`:''}`;
const tri=(k,t)=>`<fieldset><legend>${t}</legend>${[['d','Desventaja'],['n','Normal'],['v','Ventaja']].map(([v,l])=>`<button data-a="dv" data-n="${k}" data-v="${v}" aria-pressed="${D[k]===v}" class="${D[k]===v?'sel':''}">${l}</button>`).join('')}</fieldset>`;
const mandos=()=>`${tri('v','d20')}<label class="check"><input type="checkbox" data-i="trama" ${D.trama?'checked':''}> Subir la apuesta (dado de trama)</label>${D.trama?tri('tv','Dado de trama'):''}`;
function vDados(){
  return `${cab('Dados','El d20, el dado de trama y todos los demás.')}<div class="ancho pag dados"><section class="bloque"><h2>Prueba</h2><div class="fila"><label class="crece">Qué tiras<input id="dn" data-i="dn" value="${esc(D.n)}" maxlength="60" placeholder="Percepción"></label><label>Modificador<input id="dm" type="number" data-i="dm" value="${D.mod}"></label><label>Dado de daño<input id="dd" data-i="dd" value="${esc(D.dano)}" maxlength="12" placeholder="1d8"></label></div>${mandos()}<button class="btn" data-a="lanza">Tirar</button>
  <h2>Dados sueltos</h2><div class="sueltos">${[4,6,8,10,12,20].map(n=>`<button data-a="suelto" data-n="1d${n}">d${n}</button>`).join('')}<button data-a="strama">Trama</button></div></section>
  <section class="bloque" aria-live="polite"><h2>Resultado</h2>${D.log[0]?(D.log[0].libre?`<p class="tot">${esc(D.log[0].libre)}</p><p>${esc(D.log[0].n)}</p>`:cara(D.log[0])):'<p>Todavía no has tirado nada.</p>'}${D.log.length>1?`<h3>Antes</h3><ol class="log">${D.log.slice(1).map(r=>`<li><b>${esc(r.libre||r.total)}</b> ${esc(r.n)}${r.t?', '+r.t[0].toLowerCase():''}</li>`).join('')}</ol>`:''}</section></div>`;
}
ACC.dv=d=>{D[d.n]=d.v;if(!$('dialog[open]'))pintar();else refrescaTiro()};
INP.trama=(v,d,e)=>{D.trama=e.checked;if(!$('dialog[open]'))pintar();else refrescaTiro()};
INP.dn=v=>{D.n=v;return 1};INP.dm=v=>{D.mod=+v||0;return 1};INP.dd=v=>{D.dano=v.trim();return 1};
ACC.lanza=()=>{if(D.dano&&!/^\d+$/.test(D.dano)&&!tirar(D.dano)){avisar('Escribe el daño así: 1d8 o 2d6+1.');return}lanza(D);pintar()};
ACC.suelto=d=>{const r=tirar(d.n);D.log.unshift({n:d.n,libre:r.total});pintar()};
ACC.strama=()=>{const t=TRAMA[dado(6)-1];D.log.unshift({n:'Dado de trama',libre:t[0]});pintar()};
let tiro=null;
function refrescaTiro(){const d=$('dialog[open]');if(!d||!tiro)return;cierraG();$('.dlg',d).innerHTML=`<h2>${esc(tiro.n)} ${sg(tiro.mod)}</h2>${tiro.r?cara(tiro.r):''}${mandos()}<button class="btn" data-a="tiraYa">${tiro.r?'Tirar otra vez':'Tirar'}</button>`;marcar($('.dlg',d))}
ACC.tira=d=>{tiro={n:d.n,mod:+d.m,dano:d.dano||''};D.v='n';D.tv='n';D.trama=false;dialogo('',()=>{});refrescaTiro()};
ACC.tiraYa=()=>{tiro.r=lanza({...D,...tiro});refrescaTiro()};

/* --- Compendio de talentos --- */
function vTalentos(q){
  const L=[...Object.entries(CAMINOS).map(([id,k])=>[id,k.n,k.color]),['cantor','Cantor',CANTOR.color],...Object.entries(ORDENES).map(([id,o])=>[id,o.s,o.color])],id=L.some(x=>x[0]===q)?q:'agente';
  const k=CAMINOS[id],o=ORDENES[id],t=k?{id,n:k.n,color:k.color,pag:k.arbol,core:k.core,ramas:k.esp}:o?arbolOrden(id):{id,n:'Cantor',color:CANTOR.color,pag:CANTOR.arbol,core:CANTOR.core,ramas:CANTOR.esp};
  return `${cab('Caminos y talentos','Los seis caminos heroicos, los cantores y las nueve órdenes Radiantes.')}<div class="ancho pag"><nav class="pest" aria-label="Caminos">${L.map(x=>`<a href="#talentos-${x[0]}" style="--c:${x[2]}" ${x[0]===id?'aria-current="page"':''}>${x[1]}</a>`).join('')}</nav>
  <section class="intro" style="--c:${t.color}">${esf(id,'grande')}<div><h2>${o?o.n:t.n}</h2>${k?`<p>${k.desc}</p><p>Empieza con un grado en <b>${HAB[k.hab].n}</b>. Le sientan bien ${k.atr.map(a=>ATR[a].n).join(', ')}.</p>`:o?`<p><b>${o.fil}</b> ${o.vive}</p><p>Se vinculan con ${o.spren}. Buenos comienzos: ${o.rec.join('; ')}.</p><p class="nota">Desde el nivel 2. Presentación de la orden en el manual, pág. ${o.pag}.</p>`:`<p>Los cantores cambian de cuerpo al vincularse con un spren durante una alta tormenta.</p><ul class="formas">${Object.values(FORMAS).map(f=>`<li><b>${f.n}.</b> ${Object.entries(f.a).map(([a,v])=>`${ATR[a].n} +${v}`).join(', ')}${Object.keys(f.a).length?'. ':''}${f.t}</li>`).join('')}</ul>`}</div></section>${vArbol(t,null,false)}</div>`;
}

/* --- Roshar --- */
function vRoshar(){
  return `${cab('Roshar para quien acaba de llegar','Cinco minutos de lectura. Sin destripar las novelas.')}<div class="ancho pag roshar">
  <section class="claves">${ROSHAR.claves.map(([t,d])=>`<div><h2>${t}</h2><p>${d}</p></div>`).join('')}</section></div>
  <section class="banda sol"><div class="ancho"><h2>De un lado a otro de la tormenta</h2><p>La tormenta nace en el este y se va apagando. Por eso el este es roca pelada y en el oeste crece la hierba.</p>
   <div class="corte"><div class="panorama" role="img" aria-label="De oeste a este: praderas tranquilas a la izquierda y la muralla de la tormenta a la derecha"></div><ol><li><b>Shinovar</b>Hierba, tierra blanda y llovizna.</li><li><b>Azir</b>Imperio de leyes y formularios.</li><li><b>Jah Keved</b>Tradición e intrigas.</li><li><b>Alezkar</b>Guerra, honor y duelos.</li><li><b>Llanuras Quebradas</b>Mesetas, abismos y una guerra que no acaba.</li></ol></div></div></section>
  <div class="ancho pag"><section><h2>Los pueblos</h2><div class="pueblos">${Object.entries(CULT).filter(([,k])=>k.i&&k.z!=='Todas partes').map(([n,k])=>`<div><h3>${n}</h3><em>${k.z}</em><p>${k.d}</p></div>`).join('')}</div></section></div>
  <section class="banda noche"><div class="ancho mitad"><div><h2>En qué punto empieza la historia</h2><p>Alezkar, el reino más temido, celebraba un tratado con los parshendi, un pueblo de las Llanuras Quebradas que se llama a sí mismo «los oyentes». Esa misma noche, un asesino vestido de blanco mató al rey Gavilar. Los parshendi lo reconocieron, y nadie sabe por qué.</p><p>Desde entonces, diez altos príncipes hacen la guerra en las Llanuras. Empezó como venganza. Ahora compiten entre ellos por las gemas gigantes que esconden los abismoides.</p></div>
  <div><h2>En qué cree la gente</h2><p>El este es vorin: adora al Todopoderoso y valora los juramentos. También reparte la vida según el color de tus ojos y según seas hombre o mujer. En el oeste se venera a los Heraldos, a la piedra o al Único.</p><p>Todos recuerdan a los diez Heraldos: ${ROSHAR.heraldos.join(', ')}. Y a los Caballeros Radiantes, que un día dejaron sus armas y se marcharon. Su nombre se dice en voz baja.</p></div></div></section>
  <div class="ancho pag"><section><h2>Palabras que vas a oír</h2><dl class="glos">${ROSHAR.glos.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>
  <section class="reglas"><h2>Cómo se juega, en cuatro ideas</h2><ol><li><b>Tiras un d20 y sumas tu habilidad.</b> Si igualas o superas la dificultad, lo consigues. Fácil es 10, normal 15, difícil 20.</li><li><b>En los momentos tensos se añade el dado de trama.</b> Puede darte una Oportunidad o una Complicación, tengas éxito o no.</li><li><b>La concentración es tu gasolina mental.</b> La gastas en talentos, en ayudar y en que no te líen.</li><li><b>En combate eliges:</b> turno rápido con dos acciones, o turno lento con tres.</li></ol><div class="botones"><a class="btn" href="#aprender">Aprender jugando</a><a class="btn plano" href="#crear">Crear personaje</a></div></section></div>`;
}

/* --- Mis personajes --- */
function vPersonajes(){
  const l=PJS.todos();
  return `${cab('Mis personajes','Se guardan solo en este navegador. Descarga una copia si te importan.')}<div class="ancho pag"><div class="acciones"><button class="btn" data-a="nuevo">Crear personaje</button><a class="btn plano" href="#rapido">Creación rápida</a><label class="btn plano">Abrir archivo<input type="file" accept=".json,application/json" data-i="abrir" id="abrir" multiple hidden></label></div>
  ${l.length?`<ul class="lista">${l.map(c=>{const k=CAMINOS[c.camino];return `<li style="--c:${k?k.color:'#12404f'}"><a href="#ficha-${c.id}">${k?ico(c.camino):'<span class="ico"></span>'}<span><strong>${esc(c.nombre)||'Sin nombre'}</strong><small>${k?k.n:'Sin camino'}, nivel ${c.nivel}</small></span></a><div><button data-a="bajar" data-n="${c.id}">Descargar</button><button data-a="duplicar" data-n="${c.id}">Duplicar</button><button data-a="aMesa" data-n="${c.id}">A la mesa</button><button data-a="borrar" data-n="${c.id}">Borrar</button></div></li>`}).join('')}</ul>`:'<p class="nota">Aún no tienes ninguno. Crea el primero, o haz el test si no sabes por dónde empezar.</p>'}</div>`;
}
ACC.nuevo=()=>empezar(nuevoPJ(),0);
ACC.duplicar=d=>{const c=PJS.uno(d.n);c.id=nuevoId();c.nombre+=' (copia)';PJS.guardar(c);pintar()};
ACC.borrar=d=>{const c=PJS.uno(d.n);confirma(`¿Borrar a ${c.nombre||'este personaje'}?`,'No se puede deshacer.','Borrar',()=>{PJS.borrar(d.n);if(F?.id===d.n)F=null;pintar()})};
ACC.aMesa=d=>{alaMesa(PJS.uno(d.n));avisar('Añadido a la mesa.')};
INP.abrir=async(v,d,e)=>{const m=location.hash==='#mesa',fs=[...e.files];let n=0;for(const f of fs){try{const c=sanear(JSON.parse(await f.text()));if(!c||(!c.nombre&&!c.camino))throw 0;if(m)alaMesa(c);else{if(PJS.uno(c.id))c.id=nuevoId();PJS.guardar(c)}n++}catch{avisar(`«${f.name}» no es una ficha de esta web.`)}}if(n){avisar(n>1?`${n} fichas abiertas.`:'Ficha abierta.');pintar()}};

/* --- Mesa del DJ --- */
const mesaVacia=()=>({n:'Mi campaña',pjs:[],pnj:[],ses:[],notas:''});
let mesa=null;
function leeMesa(){if(!mesa){const m=almacen.leer('mesa',null)||{};mesa={...mesaVacia(),n:String(m.n??'Mi campaña'),notas:String(m.notas??'')};for(const k of ['pjs','pnj','ses'])mesa[k]=Array.isArray(m[k])?m[k]:[];mesa.pjs=mesa.pjs.map(x=>{const c=sanear(x);if(c)c.turno=x.turno==='l'?'l':'r';return c}).filter(Boolean)}return mesa}
const gM=()=>almacen.poner('mesa',mesa);
function alaMesa(c){leeMesa();const x=sanear(JSON.parse(JSON.stringify(c)));x.turno='r';const i=mesa.pjs.findIndex(y=>y.id===x.id||(y.nombre===x.nombre&&y.jugador===x.jugador));i<0?mesa.pjs.push(x):mesa.pjs[i]=x;gM()}
function vMesa(){
  const m=leeMesa(),Ks=m.pjs.map(calc);
  const mejor=Object.entries(HAB).map(([h,x])=>{let b=-1,q='';m.pjs.forEach((c,i)=>{if(Ks[i].mod[h]>b){b=Ks[i].mod[h];q=c.nombre}});return [x.n,b,q]});
  return `${cab('Mesa del DJ','Todo el grupo a la vista. Se guarda en este navegador, y tus jugadores no lo ven.')}<div class="ancho pag"><label>Campaña<input id="mn" data-i="mn" value="${esc(m.n)}" maxlength="120"></label>
  <section><h2>Grupo</h2><div class="acciones"><button class="btn" data-a="pegar">Añadir por enlace</button><label class="btn plano">Abrir archivo<input type="file" accept=".json,application/json" data-i="abrir" id="abrirm" multiple hidden></label></div>
  ${m.pjs.length?`<div class="scroll"><table class="grupo"><thead><tr><th>Personaje</th><th>Turno</th><th>Salud</th><th>Conc.</th><th>Fís.</th><th>Cog.</th><th>Esp.</th><th>Desvío</th><th>Mov.</th><th></th></tr></thead><tbody>${m.pjs.map((c,i)=>{const K=Ks[i];return `<tr><td><b>${esc(c.nombre)}</b><small>${CAMINOS[c.camino]?.n||''} ${c.nivel}${c.jugador?', '+esc(c.jugador):''}</small></td><td><button class="peqb" data-a="turno" data-n="${i}">${c.turno==='l'?'Lento, 3':'Rápido, 2'}</button></td>${['sal','conc'].map(k=>`<td class="cu"><button data-a="mEst" data-n="${i}" data-k="${k}" data-d="-1" aria-label="Restar">−</button><b>${actual(c,k,K)}</b>/${K[k]}<button data-a="mEst" data-n="${i}" data-k="${k}" data-d="1" aria-label="Sumar">+</button></td>`).join('')}<td>${K.d.fis}</td><td>${K.d.cog}</td><td>${K.d.esp}</td><td>${K.desv}</td><td>${m2(K.mov)} m</td><td><button class="peqb" data-a="mQuita" data-n="${i}">Quitar</button></td></tr>`}).join('')}</tbody></table></div><h3>Quién es mejor en qué</h3><ul class="chips">${mejor.map(x=>`<li>${x[0]} <small>${esc(x[2])} ${sg(x[1])}</small></li>`).join('')}</ul>`:'<p class="nota">Pide a tus jugadores que pulsen «Copiar enlace» en su ficha y pégalo aquí.</p>'}</section>
  <section><h2>PNJ</h2>${m.pnj.map((p,i)=>`<div class="fila"><label>Nombre<input id="pn${i}" data-i="pnj" data-n="${i}" data-k="n" value="${esc(p.n)}" maxlength="120"></label><label class="crece">Quién es y qué quiere<input id="pd${i}" data-i="pnj" data-n="${i}" data-k="d" value="${esc(p.d)}" maxlength="500"></label><button class="btn plano" data-a="pnjQuita" data-n="${i}">Quitar</button></div>`).join('')}<button class="btn plano" data-a="pnjMas">Añadir PNJ con nombre al azar</button></section>
  <section><h2>Sesiones</h2><button class="btn plano" data-a="sesMas">Nueva sesión</button>${m.ses.map((s,i)=>`<details ${i===0?'open':''}><summary>${esc(s.t)||'Sesión'}</summary><label>Título<input id="st${i}" data-i="ses" data-n="${i}" data-k="t" value="${esc(s.t)}" maxlength="200"></label><label>Notas<textarea id="sx${i}" data-i="ses" data-n="${i}" data-k="x" rows="6" maxlength="30000">${esc(s.x)}</textarea></label><button class="btn plano" data-a="sesQuita" data-n="${i}">Borrar sesión</button></details>`).join('')}</section>
  <section><h2>Notas de campaña</h2><textarea id="mnotas" data-i="mnotas" rows="6" maxlength="60000" aria-label="Notas de campaña">${esc(m.notas)}</textarea></section></div>`;
}
ACC.pegar=()=>dialogo(`<h2>Añadir por enlace</h2><label>Pega el enlace de la ficha<textarea id="pega" rows="5"></textarea></label><button class="btn" id="okp">Añadir</button>`,d=>{$('#okp',d).onclick=async()=>{const m=/#ver=([\w-]+)/.exec($('#pega',d).value);try{if(!m)throw 0;const c=await deCodigo(m[1]);if(!c)throw 0;alaMesa(c);d.close();pintar()}catch{avisar('Ese enlace no contiene una ficha. Tiene que incluir «#ver=».')}}});
ACC.turno=d=>{const c=mesa.pjs[+d.n];c.turno=c.turno==='l'?'r':'l';gM();pintar()};
ACC.mEst=d=>{const c=mesa.pjs[+d.n],K=calc(c);c.est[d.k]=Math.max(0,Math.min(K[d.k],actual(c,d.k,K)+ +d.d));gM();pintar()};
ACC.mQuita=d=>confirma(`¿Quitar a ${mesa.pjs[+d.n].nombre} de la mesa?`,'Su ficha original no se toca.','Quitar',()=>{mesa.pjs.splice(+d.n,1);gM();pintar()});
ACC.pnjMas=()=>{const k=azar(Object.keys(CULT).filter(x=>CULT[x].i));mesa.pnj.push({n:nombreDe(k),d:k+'. '});gM();pintar()};
ACC.pnjQuita=d=>{mesa.pnj.splice(+d.n,1);gM();pintar()};
ACC.sesMas=()=>{mesa.ses.unshift({t:`Sesión ${mesa.ses.length+1}, ${new Date().toLocaleDateString('es-ES')}`,x:''});gM();pintar()};
ACC.sesQuita=d=>confirma('¿Borrar esta sesión?','Perderás sus notas.','Borrar',()=>{mesa.ses.splice(+d.n,1);gM();pintar()});
INP.mn=v=>{mesa.n=v;gM();return 1};INP.mnotas=v=>{mesa.notas=v;gM();return 1};
INP.pnj=(v,d)=>{mesa.pnj[+d.n][d.k]=v;gM();return 1};INP.ses=(v,d)=>{mesa.ses[+d.n][d.k]=v;gM();return 1};
