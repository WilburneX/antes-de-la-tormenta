/* Aprende a jugar: tutorial con dados de verdad, una escena y un combate de práctica. */
let U=null;
const nuevoU=()=>({v:'n',t:null,tr:null,num:'def',e:0,er:null,log:[],c:null,q:''});
const KAL={n:'Kalira',sal:13,conc:5,def:15,h:{Atletismo:4,Percepción:3,Intimidación:3,Persuasión:2,Perspicacia:3,'Armamento ligero':4}};
const NUMS={def:['15','Defensa física','Para golpearte, un enemigo tiene que sacar 15 o más. También tienes una defensa para la mente y otra para el espíritu.'],
 sal:['13','Salud','Lo que aguantas. A 0 caes fuera de combate y te llevas una lesión, pero rara vez es el final.'],
 conc:['5','Concentración','Tu gasolina mental. Se gasta en esquivar, ayudar y usar talentos. Si te quedas a 0, estás vendido.'],
 mod:['+4','Atletismo','El número junto a cada habilidad es lo que sumas al d20. Es lo que más vas a mirar.'],
 desv:['1','Desvío','Tu armadura resta esto a cada golpe que recibes. Si te hacen 5 de daño, pierdes 4.'],
 mov:['7,5 m','Movimiento','Lo que avanzas con una acción de Moverse.']};
const ESC=[
 {t:'El mercado está a reventar. De pronto, un tirón: un ladrón se lleva la bolsa de tu amigo y salta por encima de un carro de fruta. El DJ te mira. «¿Qué haces?»',
  o:[['Salto el carro y corro detrás','Atletismo',15,'Pasas por encima del carro sin tirar ni una fruta. Lo tienes a diez pasos.','Tropiezas y la fruta sale rodando. Lo sigues de vista, pero te lleva ventaja.'],
     ['Busco con la mirada por dónde va a salir','Percepción',12,'Ves una escalera al fondo del callejón. Llegas antes que él.','Demasiada gente. Lo ves tarde, ya subiendo a los tejados.'],
     ['Le grito con mi peor voz','Intimidación',14,'Se gira, pálido, y pierde un segundo precioso.','Se gira, te hace un gesto feo y acelera.']],
  p:'Fíjate: primero dices **qué hace tu personaje** y después se decide qué habilidad encaja. Fallar no detiene la historia, la complica.'},
 {t:'Los tejados están mojados por la última tormenta. Entre tú y el ladrón hay un hueco de tres metros. «Esto se pone serio», dice el DJ. «Subo la apuesta.» Te pasa el dado de trama.',trama:1,
  o:[['Salto','Atletismo',15,'Caes al otro lado y lo agarras de la capa.','Te quedas colgando de una cornisa. Él duda y, en vez de huir, te mira.'],
     ['Le lanzo la lanza entre los pies para frenarlo','Armamento ligero',15,'La lanza se clava justo delante. Frena en seco.','La lanza pasa de largo, pero del susto resbala y se queda sentado en el tejado.']],
  p:'El **dado de trama** añade una segunda pregunta. Una es si lo consigues, y otra es qué más pasa. Puedes fallar y que ocurra algo bueno, o acertar y meterte en un lío.'},
 {t:'De cerca, el ladrón tiene doce años y tiembla. «Es para mi hermana», dice, y aprieta la bolsa. Quieres que te la devuelva sin hacerle daño.',
  o:[['Le hablo con calma y le ofrezco ayuda','Persuasión',12,'Baja la vista y te la da. «¿De verdad conoces a un cirujano?»','No se fía. «Eso dicen todos.»'],
     ['Intento averiguar si dice la verdad','Perspicacia',12,'No miente. Y hay algo más: alguien le obliga a robar.','No sabes qué pensar. Llora demasiado bien, o demasiado de verdad.']],
  p:'Al convencer a alguien, la dificultad es su **defensa** espiritual o cognitiva. Aunque aciertes, puede gastar **concentración** para resistirse: por eso las conversaciones importantes no se ganan con una sola tirada.'}];
const neg=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const suma=(d,m,x=0)=>`<span class="cu-d">${d}</span> <i>dado</i> + <span class="cu-m">${m}</span> <i>habilidad</i>${x?` + <span class="cu-m">${x}</span> <i>trama</i>`:''} = <b>${d+m+x}</b>`;

function vAprender(){
  if(!U) U=nuevoU();
  const u=U, IDX=[['mesa','Qué haces en la mesa'],['tirar','Tu primera tirada'],['trama','El dado de trama'],['numeros','Los números de tu ficha'],['escena','Vive una escena'],['combate','Tu primer combate'],['despues','Después de la pelea'],['sesion','Tu primera sesión'],['glosario','Glosario']];
  return `<div class="tuto">${cab('Aprende a jugar','Desde cero y con dados de verdad. Prueba, falla y repite: aquí no pasa nada.')}
  <div class="ancho pag"><nav class="indice" aria-label="Lecciones">${IDX.map((x,i)=>`<button data-a="uIr" data-n="${x[0]}"><b>${i+1}</b>${x[1]}</button>`).join('')}</nav>
  <section class="lec" id="l-mesa"><div class="lec-t"><h2>Qué haces en la mesa</h2><p>Un juego de rol es una historia contada entre varios. Una persona, el DJ, describe el mundo. Las demás lleváis un personaje cada una y decidís qué hace. No hay ganador ni tablero: gana la historia.</p><p>Todo el juego es esta rueda, una y otra vez:</p></div>
   <ol class="rueda"><li><b>El DJ describe</b>«El puente se balancea. Al otro lado, alguien pide ayuda.»</li><li><b>Tú dices qué haces</b>«Cruzo despacio, agarrada a la cuerda.»</li><li><b>Si hay duda, tiras</b>«Haz una prueba de Agilidad.»</li><li><b>El DJ cuenta qué pasa</b>«Una tabla cruje… y aguanta.»</li></ol></section>

  <section class="lec dosl" id="l-tirar"><div class="lec-t"><h2>Tu primera tirada</h2><p>Casi todo se resuelve igual: tiras un d20, sumas tu habilidad y comparas con la dificultad. Si igualas o superas, lo consigues.</p><p>Hay un abismo de cuatro metros. La CD es 15 y tu Atletismo es +4. ¿Saltas?</p>
    <fieldset><legend>¿Cómo está la cosa?</legend>${[['d','Llueve (desventaja)'],['n','Normal'],['v','Llevas impulso (ventaja)']].map(([v,l])=>`<button data-a="uV" data-n="${v}" class="${u.v===v?'sel':''}" aria-pressed="${u.v===v}">${l}</button>`).join('')}</fieldset><button class="btn" data-a="uTira">${u.t?'Saltar otra vez':'Saltar'}</button></div>
   <div class="panel" aria-live="polite">${u.t?`<div class="res">${d20(u.t.d)}<div><p class="cuenta">${suma(u.t.d,4)}</p><p class="${u.t.d+4>=15?'si':'no'}">${u.t.d+4>=15?'¡Saltas! 15 o más es éxito.':'No llegas. Necesitabas 15.'}</p></div></div>${u.t.ds.length>1?`<p>Has tirado dos dados: ${u.t.ds.join(' y ')}. Con ${u.v==='v'?'ventaja eliges el que prefieras, casi siempre el mejor':'desventaja elige el DJ, casi siempre el peor'}.</p>`:''}${u.t.d===20?'<p>Un 20 en el dado da además una Oportunidad.</p>':u.t.d===1?'<p>Un 1 en el dado trae además una Complicación.</p>':''}`:'<p class="hueco">Pulsa «Saltar» para tirar el dado.</p>'}</div></section>

  <section class="lec dosl" id="l-trama"><div class="lec-t"><h2>El dado de trama</h2><p>En los momentos tensos, el DJ «sube la apuesta» y añades este dado al d20. No decide si aciertas. Decide si, además, ocurre algo.</p><button class="btn" data-a="uTrama">Tirar el dado de trama</button></div>
   <div class="panel" aria-live="polite"><div class="caras">${TRAMA.map((t,i)=>`<span class="${t[2]==='O'?'op':t[2]==='C'?'co':''} ${u.tr===i?'sale':''}">${t[2]==='O'?'Oportunidad':t[2]==='C'?`Complicación<b>+${t[1]}</b>`:'Nada'}</span>`).join('')}</div>${u.tr===null?'<p class="hueco">Dos caras buenas, dos malas y dos en blanco.</p>':`<p><b>${TRAMA[u.tr][2]==='O'?'Oportunidad.':TRAMA[u.tr][2]==='C'?'Complicación.':'En blanco.'}</b> ${TRAMA[u.tr][2]==='O'?'Tú eliges: ayudar a un aliado, recuperar 1 de concentración, convertir un impacto en crítico o que pase algo bueno en la historia.':TRAMA[u.tr][2]==='C'?`El DJ añade un problema. A cambio, sumas ${TRAMA[u.tr][1]} a tu tirada: a veces te salva.`:'La tirada se resuelve como siempre.'}</p>`}</div></section>

  <section class="lec dosl" id="l-numeros"><div class="lec-t"><h2>Los números de tu ficha</h2><p>Una ficha impone, pero en una partida normal miras media docena de números. Toca cada uno.</p><div class="nums">${Object.entries(NUMS).map(([k,x])=>`<button data-a="uNum" data-n="${k}" class="${u.num===k?'sel':''}" aria-pressed="${u.num===k}"><b>${x[0]}</b>${x[1]}</button>`).join('')}</div></div>
   <div class="panel" aria-live="polite"><p class="grande">${NUMS[u.num][0]}</p><h3>${NUMS[u.num][1]}</h3><p>${NUMS[u.num][2]}</p></div></section>

  <section class="lec" id="l-escena"><div class="lec-t"><h2>Vive una escena</h2><p>Ahora juntas todo. Eres Kalira, exsoldado con buen corazón y mal despertar. Elige qué haces y el dado dirá el resto.</p></div>${uEscena(u)}</section>
  <section class="lec" id="l-combate"><div class="lec-t"><h2>Tu primer combate</h2><p>Cada ronda decides si actúas <b>rápido</b>, antes que el enemigo pero con dos acciones, o <b>lento</b>, después de él pero con tres. Cada acción se usa una vez por turno. Un bandido te corta el paso: practica con él.</p></div>${uCombate(u)}</section>

  <section class="lec" id="l-despues"><div class="lec-t"><h2>Después de la pelea</h2></div><div class="fichas3"><div><h3>Descansar</h3><p>Con una hora de calma tiras tu dado de recuperación y lo repartes entre salud y concentración. Durmiendo una noche lo recuperas todo.</p></div><div><h3>Heridas</h3><p>Caer a 0 de salud no es morir. Quedas Inconsciente y sufres una lesión. Un d20 dice cuánto te dura: desde un rato hasta para siempre. Con varias lesiones a la vez, ya es peligroso.</p></div><div><h3>Hablar</h3><p>Las conversaciones importantes son un tira y afloja. Quien se resiste gasta concentración, y cuando se le acaba, cede. Ayudar, escuchar y animar también cuentan.</p></div><div><h3>Investigar y explorar</h3><p>Son empeños: el grupo se reparte tareas y va sumando éxitos antes de acumular demasiados fallos.</p></div><div><h3>Subir de nivel</h3><p>Ocurre cuando la historia llega a un momento importante. Ganas salud, dos grados de habilidad y un talento. En tu ficha, el botón «Subir de nivel» te guía.</p></div><div><h3>Metas</h3><p>Cuando avances hacia algo que tu personaje quiere, marca un hito. Con tres, el DJ te da una recompensa: un objeto, un aliado, un título.</p></div></div></section>

  <section class="lec dosl" id="l-sesion"><div class="lec-t"><h2>Tu primera sesión</h2><ul class="marca"><li>Lleva tu ficha abierta en el móvil o impresa, y unos dados si tienes.</li><li>No te aprendas las reglas. Di qué quieres hacer y el grupo te ayuda con el resto.</li><li>Piensa una frase que diría tu personaje. Con eso basta para empezar.</li><li>Si dudas, mira tu obstáculo y tu propósito: casi siempre te dicen qué harías.</li><li>Deja hueco a los demás y pregúntales cosas dentro de la historia.</li><li>Si algo te incomoda, dilo y se cambia. Se juega para pasarlo bien.</li></ul></div>
   <div class="panel frases"><h3>Frases que siempre funcionan</h3><p>«¿Qué veo?»</p><p>«¿Puedo usar Hurto para eso?»</p><p>«Quiero convencerle, pero sin mentir.»</p><p>«Gasto uno de concentración para ayudarla.»</p><p>«¿Esto merece subir la apuesta?»</p></div></section>
  <div class="botones centro"><a class="btn" href="#crear">Crear mi personaje</a><a class="btn plano" href="#rapido">Prefiero uno ya hecho</a></div>

  <section class="lec" id="l-glosario"><div class="lec-t"><h2>Glosario</h2><label>Buscar una palabra<input id="gq" data-i="gq" value="${esc(u.q)}" placeholder="concentración, Aturdido, CD…" autocomplete="off"></label></div><div id="glista">${uGlos(u.q)}</div></section></div></div>`;
}
const sinT=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function uGlos(q){const k=sinT(q.trim()),l=GLOS.filter(g=>g[0]!=='Acometidas'&&(!k||sinT(g[0]+' '+(g[3]||[]).join(' ')).includes(k)||(k.length>3&&sinT(g[2]).includes(k))));
  return l.length?Object.entries(GRUPOS).map(([id,n])=>{const x=l.filter(g=>g[1]===id);return x.length?`<h3>${n}</h3><dl class="glos nog">${x.map(g=>`<div><dt>${esc(g[0][0].toUpperCase()+g[0].slice(1))}</dt><dd>${esc(g[2])}</dd></div>`).join('')}</dl>`:''}).join(''):'<p>No encuentro esa palabra. Prueba con otra o pregunta a tu DJ.</p>'}
const d20=(d)=>`<div class="d20 ${d===20?'bien':d===1?'mal':''}"><svg viewBox="0 0 100 110" aria-hidden="true"><path d="M50 3l44 26v52L50 107 6 81V29z"/><path d="M50 22l30 50H20zM50 3v19M6 29l14 43M94 29L80 72M6 81l14-9M94 81l-14-9M50 107L20 72M50 107l30-35M50 22L6 29M50 22l44 7" fill="none"/></svg><b>${d}</b></div>`;

function uEscena(u){
  if(u.e>=ESC.length) return `<div class="escena fin"><h3>Fin de la escena</h3><p>Has jugado a rol. Has descrito lo que hacías, has tirado, y lo que salió mal fue tan interesante como lo que salió bien. Con tu grupo será igual, pero nadie sabrá cómo acaba.</p><button class="btn plano" data-a="uReE">Repetir la escena</button></div>`;
  const s=ESC[u.e],r=u.er;
  return `<div class="escena"><p class="narra">${s.t}</p>${!r?`<div class="resp">${s.o.map((o,i)=>`<button data-a="uOp" data-n="${i}">${o[0]}<small>${o[1]} ${sg(KAL.h[o[1]])}, CD ${o[2]}</small></button>`).join('')}</div>`:`<div class="res">${d20(r.d)}<div><p><b>${s.o[r.i][0]}</b></p><p class="cuenta">${suma(r.d,KAL.h[s.o[r.i][1]],r.t?r.t[1]:0)}, contra ${s.o[r.i][2]}</p></div></div><p class="narra ${r.ok?'si':'no'}">${s.o[r.i][r.ok?3:4]}</p>${r.t?`<p class="${r.t[2]==='O'?'op':r.t[2]==='C'?'co':'nada'}">${r.t[2]==='O'?'<b>Oportunidad.</b> Desde ahí arriba ves a alguien que os vigila. Una pista que no buscabas.':r.t[2]==='C'?`<b>Complicación.</b> Sumas ${r.t[1]}, pero rompes tejas y un vecino llama a la guardia.`:'<b>Dado de trama en blanco.</b> Esta vez no pasa nada más.'}</p>`:''}<p class="pista-u">${neg(s.p)}</p><button class="btn" data-a="uSig">${u.e<ESC.length-1?'Seguir':'Terminar'}</button>`}</div>`;
}
/* --- Combate de práctica. El bandido siempre actúa rápido --- */
const B0=()=>({fase:'elige',r:1,sal:KAL.sal,conc:KAL.conc,ene:14,ac:0,ven:false,cub:false,rec:false,usado:[],reac:true,roz:0,log:['El bandido desenvaina y se planta delante de ti.']});
function uCombate(u){
  if(!u.c) return `<div class="escena"><button class="btn" data-a="uC0">Empezar el combate</button></div>`;
  const c=u.c,b=(id,t,d,n,ok)=>`<button data-a="uAc" data-n="${id}" ${ok?'':'disabled'}><b>${t}</b><i>${n===1?'1 acción':n+' acciones'}</i><span>${d}</span></button>`;
  const bar=(n,v,m,col)=>`<div class="reserva" style="--c:${col}"><span>${n}</span> <b>${Math.max(0,v)}</b> / ${m}<div class="nivel"><i style="width:${100*Math.max(0,v)/m}%"></i></div></div>`;
  const cuerpo=c.fase==='elige'?`<h3>Ronda ${c.r}. ¿Cómo actúas?</h3><div class="resp dosr"><button data-a="uTurno" data-n="r"><b>Turno rápido</b><small>Dos acciones, antes que el bandido</small></button><button data-a="uTurno" data-n="l"><b>Turno lento</b><small>Tres acciones, pero él ataca primero</small></button></div>`
   :c.fase==='yo'?`<h3>Tu turno. Te ${c.ac===1?'queda 1 acción':`quedan ${c.ac} acciones`}</h3><div class="accs">${b('ven','Obtener ventaja','Lees sus movimientos: Perspicacia +3 contra 12. Si aciertas, atacas con ventaja.',1,c.ac>=1&&!c.usado.includes('ven')&&!c.ven)}${b('ata','Acometida','Lanza corta: +4 contra su Defensa física 13, 1d8 de daño.',1,c.ac>=1&&!c.usado.includes('ata'))}${b('cub','Prevenirte','Levantas el escudo: su próximo ataque tiene desventaja. Se pierde si después atacas.',1,c.ac>=1&&!c.cub)}${b('rec','Recuperarte','Tiras 1d8 y lo recuperas en salud. Una vez por escena.',2,c.ac>=2&&!c.rec&&c.sal<KAL.sal)}</div>${c.roz?`<p class="co">Has fallado, pero puedes gastar 1 de concentración para hacerle un rasguño de ${c.roz}. <button class="btn peq" data-a="uRoz" ${c.conc?'':'disabled'}>Hacer rasguño</button></p>`:''}<button class="btn plano" data-a="uFin">Terminar turno</button>`
   :c.fase==='esq'?`<h3>¡El bandido ataca!</h3><p>¿Usas tu reacción para Esquivar? Cuesta 1 de concentración y su ataque tendrá desventaja.</p><div class="botones"><button class="btn" data-a="uEsq" data-n="1" ${c.conc?'':'disabled'}>Esquivar</button><button class="btn plano" data-a="uEsq" data-n="0">Aguantar el golpe</button></div>`
   :`<h3>${c.fase==='gana'?'¡Has ganado!':'Has caído'}</h3><p>${c.fase==='gana'?'El bandido suelta el arma y sale corriendo. ¿Te has fijado? Obtener ventaja y luego atacar suele salir mejor que lanzarse a lo loco.':'Quedas Inconsciente y sufrirías una lesión. Tus amigos te sacarían de ahí: para eso está el grupo. Prueba a actuar lento, buscar ventaja y cubrirte con el escudo.'}</p><button class="btn" data-a="uC0">Pelear otra vez</button>`;
  return `<div class="escena comb"><div class="reservas">${bar('Tu salud',c.sal,KAL.sal,'#d1433f')}${bar('Tu concentración',c.conc,KAL.conc,'#2f7fd1')}${bar('Bandido',c.ene,14,'#5b6b73')}</div>${cuerpo}<ol class="log" aria-live="polite">${c.log.slice(0,6).map(l=>`<li>${l}</li>`).join('')}</ol></div>`;
}
const uDi=t=>U.c.log.unshift(t);
function uEne(esq){const c=U.c;const a=dado(20),b=dado(20),des=esq||c.cub,d=des?Math.min(a,b):a,t=d+3;c.cub=false;
  if(t>=KAL.def){const x=Math.max(0,dado(6)+3-1);c.sal-=x;uDi(`El bandido saca ${t}${des?' con desventaja':''} contra tu defensa ${KAL.def}: te da. Pierdes ${x} de salud (tu armadura ha parado 1).`)}else uDi(`El bandido saca ${t}${des?' con desventaja':''} contra tu defensa ${KAL.def}: falla.`);
  if(c.sal<=0){c.sal=0;c.fase='pierde';return true}return false}
ACC.uIr=d=>$('#l-'+d.n).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
ACC.uV=d=>{U.v=d.n;U.t=null;pintar()};
ACC.uTira=()=>{const ds=[dado(20)];if(U.v!=='n')ds.push(dado(20));U.t={ds,d:U.v==='v'?Math.max(...ds):Math.min(...ds)};pintar()};
ACC.uTrama=()=>{U.tr=dado(6)-1;pintar()};ACC.uNum=d=>{U.num=d.n;pintar()};
ACC.uOp=d=>{const s=ESC[U.e],o=s.o[+d.n],x=dado(20),t=s.trama?TRAMA[dado(6)-1]:null;U.er={i:+d.n,d:x,t,ok:x+KAL.h[o[1]]+(t?t[1]:0)>=o[2]};pintar()};
ACC.uSig=()=>{U.e++;U.er=null;pintar()};ACC.uReE=()=>{U.e=0;U.er=null;pintar()};
ACC.uC0=()=>{U.c=B0();pintar()};
ACC.uTurno=d=>{const c=U.c;c.lento=d.n==='l';c.usado=[];c.roz=0;if(c.lento){c.fase='esq'}else{c.fase='yo';c.ac=2}pintar()};
ACC.uEsq=d=>{const c=U.c;if(d.n==='1'){c.conc--;uDi('Usas tu reacción: Esquivar (−1 de concentración).')}if(!uEne(d.n==='1')){if(c.lento){c.fase='yo';c.ac=3}else{c.fase='elige';c.r++}}pintar()};
ACC.uAc=d=>{const c=U.c,n=d.n;c.roz=0;
  if(n==='ven'){c.ac--;c.usado.push('ven');const x=dado(20)+3;c.ven=x>=12;uDi(`Obtener ventaja: ${x} contra 12. ${c.ven?'Le has pillado el ritmo: tu próximo ataque tiene ventaja.':'No le encuentras el hueco.'}`)}
  if(n==='ata'){c.ac--;c.usado.push('ata');const a=dado(20),b=dado(20),x=c.ven?Math.max(a,b):a,t=x+4,k=dado(8);if(c.cub){c.cub=false;uDi('Al atacar, bajas el escudo.')}if(t>=13){c.ene-=k+4;uDi(`Acometida: ${t} contra 13${c.ven?' con ventaja':''}. ¡Impacto! ${k} + 4 = ${k+4} de daño.`)}else{c.roz=k;uDi(`Acometida: ${t} contra 13${c.ven?' con ventaja':''}. Fallas.`)}c.ven=false}
  if(n==='cub'){c.ac--;c.cub=true;uDi('Levantas el escudo: el próximo ataque contra ti tendrá desventaja.')}
  if(n==='rec'){c.ac-=2;c.rec=true;const k=dado(8);c.sal=Math.min(KAL.sal,c.sal+k);uDi(`Respiras hondo y recuperas ${k} de salud.`)}
  if(c.ene<=0)c.fase='gana';else if(c.ac<=0&&!c.roz)uAcaba();pintar()};
ACC.uRoz=()=>{const c=U.c;c.conc--;c.ene-=c.roz;uDi(`Rasguño: ${c.roz} de daño por 1 de concentración.`);c.roz=0;if(c.ene<=0)c.fase='gana';else if(c.ac<=0)uAcaba();pintar()};
function uAcaba(){const c=U.c;c.roz=0;if(c.lento){c.fase='elige';c.r++}else c.fase='esq'}
ACC.uFin=()=>{uAcaba();pintar()};
INP.gq=v=>{U.q=v;$('#glista').innerHTML=uGlos(v);return 1};
