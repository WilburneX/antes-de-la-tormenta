/* Glosario: definiciones que aparecen al tocar o pasar el cursor.
   Fila: [término, grupo, definición, otras formas en que aparece escrito]
   Si el término empieza por mayúscula, solo se marca escrito con mayúscula. */
const GRUPOS={mesa:'En la mesa',dados:'Dados y pruebas',pj:'Tu personaje',atr:'Atributos',hab:'Habilidades',comb:'Combate',est:'Estados',eq:'Armas y equipo',mundo:'Roshar y los Radiantes'};
const GLOS=[
['DJ','mesa','Director o directora de juego. Cuenta lo que pasa, interpreta al resto del mundo y decide cuándo hay que tirar.'],
['PNJ','mesa','Personaje no jugador: cualquiera a quien interpreta el DJ, desde un tabernero hasta el villano.',['PNJs']],
['escena','mesa','Un trozo de historia, como en una película: una pelea, una conversación, una persecución. Muchos efectos duran «hasta el final de la escena».'],
['empeño','mesa','Escena con un objetivo que no se resuelve a golpes ni hablando: investigar, explorar, infiltrarse o perseguir a alguien.',['empeños']],
['d20','dados','Un dado de 20 caras. Es el que decide casi todo.'],
['prueba','dados','Tiras un d20 y sumas tu habilidad. Si igualas o superas la dificultad, lo consigues.',['pruebas']],
['modificador','dados','Lo que sumas al dado: tus grados en la habilidad más el atributo del que depende.',['modificadores']],
['CD','dados','Clase de dificultad: el número que tienes que igualar o superar. 10 es fácil, 15 normal, 20 difícil.'],
['ventaja','dados','Algo juega a tu favor. Eliges uno de los dados, lo tiras dos veces y te quedas con el resultado que prefieras.'],
['desventaja','dados','Algo juega en tu contra. Un dado se tira dos veces y el DJ elige con cuál te quedas. Una ventaja y una desventaja se anulan.',['desventajas']],
['dado de trama','dados','Un dado especial de seis caras para momentos tensos: dos dan Oportunidad, dos Complicación y dos están en blanco.'],
['subir la apuesta','dados','Añadir el dado de trama a una prueba. Lo decide el DJ, o tú si un talento te lo permite. La escena se vuelve más imprevisible.',['subes la apuesta','subiendo la apuesta','subir la apuesta en']],
['Oportunidad','dados','Un golpe de suerte, aciertes o falles. Puedes ayudar a un aliado, recuperar 1 de concentración, hacer un crítico o pedir que pase algo bueno. Sale en el dado de trama o con un 20.',['Oportunidades']],
['Complicación','dados','Algo se tuerce, aciertes o falles, y el DJ decide qué. Si sale en el dado de trama, a cambio sumas 2 o 4 a la tirada. También sale con un 1.',['Complicaciones']],
['camino','pj','Tu profesión de aventurero, parecida a la «clase» de otros juegos. Empiezas con uno y luego puedes mezclarlos.',['caminos','camino heroico','caminos heroicos']],
['ascendencia','pj','Tu especie: humana o cantora.'],
['talento','pj','Una capacidad especial que otros no tienen. Ganas uno, como mínimo, cada vez que subes de nivel.',['talentos']],
['talento principal','pj','El primero de cada camino. Hay que tenerlo para poder elegir los demás.'],
['pericia','pj','Un tema que dominas. Sabes lo básico sin tirar dados y puedes intentar cosas que para otros serían imposibles.',['pericias']],
['grado','pj','Cada punto de entrenamiento en una habilidad. Suma 1 a esa tirada.',['grados']],
['nivel','pj','Tu experiencia, de 1 a 20 o más. Subes cuando la historia alcanza un momento importante.',['niveles']],
['rango','pj','Etapa de la campaña. Rango 1: niveles 1 a 5. Rango 2: 6 a 10. Rango 3: 11 a 15. Rango 4: 16 a 20.'],
['salud','pj','Tu aguante. Cuando llega a 0, sufres una lesión y caes Inconsciente.'],
['concentración','pj','Tu energía mental. La gastas en talentos, en esquivar, en ayudar y en resistirte cuando intentan convencerte. Vuelve al descansar.'],
['Investidura','pj','La energía mágica de los Radiantes: la luz tormentosa que llevas dentro. Al empezar no tienes.'],
['Defensa física','pj','Lo difícil que es golpearte. Vale 10 + Fuerza + Velocidad.'],
['Defensa cognitiva','pj','Lo difícil que es engañarte o doblegar tu mente. Vale 10 + Intelecto + Voluntad.'],
['Defensa espiritual','pj','Lo difícil que es influir en tu ánimo. Vale 10 + Discernimiento + Presencia.'],
['Defensa','pj','El número que un enemigo tiene que igualar para afectarte. Tienes tres: física, cognitiva y espiritual.',['Defensas','defensas']],
['Físico','pj','Todo lo que haces con el cuerpo: Fuerza y Velocidad.'],['Cognitivo','pj','Todo lo que haces con la mente: Intelecto y Voluntad.'],['Espiritual','pj','Tu conexión con los demás y con el mundo: Discernimiento y Presencia.'],
['movimiento','pj','Los metros que avanzas con una acción de Moverse.'],
['recuperación','pj','El dado que tiras al descansar para recuperar salud y concentración. Mejora con tu Voluntad.',['dado de recuperación']],
['sentidos','pj','Hasta dónde percibes cuando no ves u oyes bien, por ejemplo a oscuras o en plena tormenta.'],
['propósito','pj','Lo que te empuja en la vida, por debajo de todo lo demás. No da números, da motivos.'],
['obstáculo','pj','El defecto o la herida que te pone la zancadilla. Interpretarlo bien suele tener premio.'],
['meta','pj','Algo concreto que quieres lograr. Tiene tres hitos y, al completarla, recibes una recompensa.',['metas']],
['patrocinador','pj','Alguien con dinero o poder que te apoya. Se gana en la historia, con permiso del DJ.'],
['compañero animal','pj','Un animal que viaja y lucha contigo. Se consigue como recompensa en la historia.'],
['descanso corto','pj','Una hora de calma. Tiras tu dado de recuperación y lo repartes entre salud y concentración.'],
['descanso largo','pj','Ocho horas. Recuperas toda la salud y la concentración.'],
['Fuerza','atr',ATR.FUE.d+' Mueve Atletismo y Armamento pesado.'],['Velocidad','atr',ATR.VEL.d+' Mueve Agilidad, Armamento ligero, Hurto y Sigilo.'],['Intelecto','atr',ATR.INT.d+' Mueve Deducción, Manufactura, Medicina y Saber.'],
['Voluntad','atr',ATR.VOL.d+' Mueve Disciplina e Intimidación.'],['Discernimiento','atr',ATR.DIS.d+' Mueve Percepción, Perspicacia y Supervivencia.'],['Presencia','atr',ATR.PRE.d+' Mueve Engaño, Liderazgo y Persuasión.'],
['Agilidad','hab','Acrobacias, equilibrio y reflejos. Para cruzar una cornisa o apartarte de una roca que cae.'],
['Armamento pesado','hab','Pelear con armas grandes: mandobles, martillos, lanzas largas, escudos, arcos largos.'],
['Armamento ligero','hab','Pelear con armas rápidas: cuchillos, espadas finas, lanzas cortas, arcos cortos.'],
['Atletismo','hab','Trepar, saltar, nadar, empujar y pelear con los puños.'],['Hurto','hab','Robar carteras, forzar cerraduras y hacer desaparecer cosas.'],['Sigilo','hab','Esconderte y moverte sin que te oigan.'],
['Deducción','hab','Atar cabos, resolver enigmas y encontrar fallos en un argumento.'],
['Disciplina','hab','Mantener la cabeza fría: aguantar el miedo, el dolor o una provocación. Muchos Enviados la usan para imponerse sin levantar la voz.'],
['Intimidación','hab','Conseguir algo dando miedo, con la voz, la mirada o la fama.'],['Manufactura','hab','Fabricar y reparar cosas, desde una lanza hasta un fabrial.'],['Medicina','hab','Curar heridas, tratar enfermedades y reconocer venenos.'],
['Saber','hab','Lo que has estudiado: historia, religión, ciencia, culturas.'],['Engaño','hab','Mentir, disfrazarte y despistar.'],['Liderazgo','hab','Animar, coordinar y conseguir que te sigan.'],
['Percepción','hab','Notar lo que pasa a tu alrededor: un ruido, una emboscada, un detalle.'],['Perspicacia','hab','Leer a las personas: qué sienten, qué quieren, si mienten.'],['Persuasión','hab','Convencer por las buenas.'],['Supervivencia','hab','Rastrear, orientarte, buscar comida y tratar con animales.'],
['acción','comb','Lo que puedes hacer en tu turno: moverte, atacar, usar una habilidad. Tienes dos si actúas rápido y tres si actúas lento.',['acciones','1 acción','2 acciones','3 acciones']],
['reacción','comb','Algo que haces fuera de tu turno, en respuesta a otro. Tienes una por ronda.',['reacciones']],
['Gratuita','comb','No gasta ninguna de tus acciones.',['acción gratuita']],
['Siempre activo','comb','Funciona solo. No tienes que hacer nada para usarlo.'],
['Especial','comb','Se activa en el momento que diga su descripción, sin gastar acciones.'],
['ronda','comb','Una vuelta completa de combate en la que todos actúan. Unos diez segundos.',['rondas']],
['turno','comb','Tu momento de actuar. Rápido: actúas antes, con dos acciones. Lento: después, con tres.',['turno rápido','turno lento','turnos']],
['Acometida','comb','El ataque básico con un arma o con los puños. Cuesta una acción.'],
['Acometida reactiva','comb','Si un enemigo se aleja de ti, puedes gastar tu reacción y 1 de concentración para golpearlo.',['Acometidas reactivas']],
['Acometidas','comb','Ataques básicos con un arma o con los puños. Cada uno cuesta una acción.'],
['impacto','comb','Tu ataque iguala o supera la defensa del rival. Hace los dados de daño más tu modificador.'],
['rasguño','comb','Has fallado, pero gastas 1 de concentración para rozar al enemigo. Hace solo los dados de daño, sin modificador.',['rasguños']],
['crítico','comb','Un golpe perfecto: gastas una Oportunidad y los dados de daño cuentan como si sacaran el máximo.'],
['Obtener ventaja','comb','Gastas una acción y usas una habilidad para ponerte en mejor posición. Tu siguiente prueba con otra habilidad contra ese rival tiene ventaja.',['obtener ventaja','obtienes ventaja']],
['Esquivar','comb','Reacción. Gastas 1 de concentración y el ataque que viene hacia ti tiene desventaja.'],
['Evitar peligro','comb','Reacción. Prueba de Agilidad para apartarte de algo peligroso, como un derrumbe.'],
['Destrabarte','comb','Te alejas 1,5 m de un enemigo sin que pueda golpearte por la espalda.',['Destrabarse']],
['Prevenirte','comb','Te cubres tras algo sólido o tras tu escudo. Los ataques contra ti tienen desventaja hasta que ataques o te muevas.',['Prevenirse','Previenen']],
['Ayudar','comb','Reacción. Gastas 1 de concentración y un aliado tiene ventaja en su prueba.'],
['Agarrar','comb','Sujetas a alguien para que no se mueva.'],
['lesión','comb','Una herida seria que tarda en curar y tiene efectos, como cojear. Cuantas más acumulas, más peligrosa es la siguiente.',['lesiones']],
['terreno difícil','comb','Suelo que cuesta cruzar: escombros, barro, maleza. Avanzas más despacio.'],
['daño','comb','Lo que restas a la salud. Puede ser por golpe, laceración, energía, espiritual o vital.'],
...Object.entries({Afligido:'Un veneno, un sangrado o algo parecido te hace daño al final de cada turno.',Agotado:'El cansancio te resta en todas las pruebas. Baja 1 con cada descanso largo.',Aturdido:'Te han dejado grogui: pierdes tus reacciones y tienes dos acciones menos.',
Concentrado:'Estás muy metido en lo tuyo. Todo lo que cuesta concentración te cuesta 1 menos.',Desorientado:'No sabes bien qué pasa. Sin reacciones y con desventaja para percibir.',Empoderado:'Acabas de jurar un Ideal: ventaja en todo y tu Investidura se recarga cada turno, hasta el final de la escena.',
Inconsciente:'Estás fuera de combate. No puedes moverte ni actuar.',Inmovilizado:'No puedes moverte del sitio.',Mejorado:'Uno de tus atributos sube durante un rato.',Ralentizado:'Te mueves la mitad.',Resuelto:'Alguien te ha dado ánimos. Cuando falles una prueba, puedes añadirle una Oportunidad.',
Retenido:'Te tienen sujeto o atado. No te mueves y tienes desventaja en todo, menos en intentar soltarte.',Sorprendido:'Te han pillado desprevenido: sin reacciones, sin turno rápido y con una acción menos.',Tumbado:'Estás en el suelo. Te mueves más despacio y es más fácil golpearte de cerca.'}).map(([n,d])=>[n,'est',d]),
['desvío','eq','Lo que tu armadura absorbe. Se resta a cada golpe, corte o quemadura que recibes.'],
['marcos','eq','La moneda de Roshar. Un arma sencilla cuesta entre 1 y 40.'],
['A dos manos','eq','Necesitas las dos manos para usarla.'],['Discreta','eq','Pasa desapercibida. Ideal para entrar donde no dejan entrar armas.'],['Defensiva','eq','Te sirve de cobertura: puedes Prevenirte en cualquier sitio.'],
['Mortífera','eq','Al impactar, una Oportunidad causa una lesión.'],['Preparación rápida','eq','La desenvainas sin gastar acción.'],['Mano secundaria','eq','Atacar con ella en la otra mano cuesta 1 de concentración en vez de 2.'],
['Arrojadiza','eq','Se puede lanzar. Los números son los metros: cómodos y máximos.'],['Indirecta','eq','Dispara en arco, por encima de la cobertura.'],['Inercia','eq','Si corres 3 m en línea recta hacia el enemigo, atacas con ventaja.'],['Cargada','eq','Hay que recargarla después de disparar, con una acción.'],
['Voluminosa','eq','Pesa. Si tu Fuerza no llega al número, vas Ralentizado.'],['Presentable','eq','Puedes llevarla en público sin que te miren mal.'],
['Roshar','mundo','El mundo donde ocurre todo: un continente de roca barrido por tormentas gigantescas.'],
['alta tormenta','mundo','Un huracán que cruza Roshar de este a oeste más o menos cada semana. Destruye, pero deja las gemas cargadas de luz.',['altas tormentas']],
['luz tormentosa','mundo','La energía que dejan las tormentas en las gemas. Alumbra, mueve máquinas y alimenta los poderes de los Radiantes.'],
['esferas','mundo','El dinero de Roshar: cuentas de cristal con una gema dentro que brilla.',['esfera']],
['spren','mundo','Pequeños espíritus que aparecen con las emociones y los fenómenos naturales. Algunos, muy pocos, piensan y hablan.'],
['Radiante','mundo','Persona unida a un spren inteligente que le da poderes a cambio de cumplir unos juramentos. Se puede ser a partir del nivel 2.',['Radiantes','Caballero Radiante','Caballeros Radiantes']],
['orden','mundo','Cada una de las familias de Radiantes, con sus poderes y su manera de ver el mundo.',['órdenes']],
['Ideal','mundo','Un juramento. Cada vez que pronuncias uno, tu vínculo y tus poderes crecen.',['Ideales','Primer Ideal','Segundo Ideal','Tercer Ideal','Cuarto Ideal']],
['vínculo spren','mundo','La unión entre un Radiante y su spren. Al principio, el spren puede alejarse unos 9 metros.'],
['potencia','mundo','Cada uno de los diez poderes de los Radiantes. Cada orden maneja dos.',['potencias']],
['infusiones','mundo','Luz tormentosa que dejas en un objeto para que tu poder siga funcionando.',['infusa','infunde','infusas']],
['Enlaces','mundo','La forma en que un Radiante cambia la gravedad de algo o lo pega a otra cosa.',['Enlaces completos']],
['fabrial','mundo','Aparato que funciona con una gema y un spren atrapado. Hay de calor, de alarma, para escribir a distancia…',['fabriales']],
['esquirlada','mundo','Dicho de una espada o armadura: arma legendaria. La espada corta la piedra; la armadura te hace casi invencible.',['hoja esquirlada','armadura esquirlada']],
['cantor','mundo','Habitante de Roshar de piel jaspeada y caparazón, capaz de cambiar de cuerpo en las tormentas.',['cantores','cantora']],
['Odium','mundo','Un poder antiguo y enemigo. Las formas de poder de los cantores lo atraen.'],
['Shadesmar','mundo','El Reino Cognitivo: el mundo de las ideas, donde viven los spren.',['Reino Cognitivo']],
['Puerta Jurada','mundo','Portal antiguo que une lugares muy lejanos.']
];
/* Palabras demasiado comunes para subrayarlas: solo salen en el glosario */
const COMUNES=new Set(['escena','daño','nivel','niveles','orden','movimiento','sentidos','Especial']);
const GMAP=new Map();GLOS.forEach((g,i)=>[g[0],...(g[3]||[])].forEach(t=>{if(COMUNES.has(t))return;const cs=/^[A-ZÁÉÍÓÚ]/.test(t);GMAP.set(cs?t:t.toLowerCase(),i)}));
const GRE=new RegExp('(?<![\\p{L}\\d])('+[...GMAP.keys()].sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\d])','giu');
const busca=t=>GMAP.has(t)?GMAP.get(t):GMAP.get(t.toLowerCase());
let ayudas=almacen.leer('ayudas',true);
/* Marca los términos de una zona. Uno por bloque, para no llenar la página de subrayados. */
function marcar(raiz){
  if(!ayudas) return;
  const w=document.createTreeWalker(raiz,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\p{L}{2}|CD|d20/u.test(n.data)&&!n.parentElement.closest('h1,h2:not(.faceta),h3:not(.gsi),.btn,nav,.pasos,.pest,input,textarea,select,datalist,svg,.g,.nog,.miga,.ideas,.modelos,.hero,.seis,.nueve,.mini-ficha,.barras,.caras,.barra,.lista,script,style,a')?1:2}),ns=[];
  while(w.nextNode()) ns.push(w.currentNode);
  const vistos=new Map();
  for(const n of ns){
    const caja=n.parentElement.closest('button,li,tr,dl>div,label,.hab,.atr,.tal,p')||n.parentElement; if(!vistos.has(caja)) vistos.set(caja,new Set());
    const v=vistos.get(caja), t=n.data; let i=0,f=null,m; GRE.lastIndex=0;
    while(m=GRE.exec(t)){const k=busca(m[1]);if(k===undefined||v.has(k)||/Escultor(es)? de $/.test(t.slice(0,m.index)))continue;v.add(k);f=f||document.createDocumentFragment();f.append(t.slice(i,m.index));
      const s=document.createElement('span');s.className='g';s.dataset.g=k;s.textContent=m[1];if(!n.parentElement.closest('button')){s.tabIndex=0;s.setAttribute('role','button');s.setAttribute('aria-label',m[1]+', ver qué significa')}
      f.append(s);i=m.index+m[1].length}
    if(f){f.append(t.slice(i));n.replaceWith(f)}
  }
}
const nube=document.createElement('div');nube.id='nube';nube.setAttribute('role','tooltip');if('popover' in nube)nube.popover='manual';document.body.append(nube);
let gA=null,gT=0;
function abreG(s){
  const g=GLOS[+s.dataset.g];if(!g)return;gA=s;clearTimeout(gT);
  nube.innerHTML=`<small>${GRUPOS[g[1]]}</small><strong>${esc(g[0][0].toUpperCase()+g[0].slice(1))}</strong><p>${esc(g[2])}</p>`;
  nube.classList.add('ver');if(nube.showPopover&&!nube.matches(':popover-open'))nube.showPopover();
  s.setAttribute('aria-describedby','nube');
  const r=s.getClientRects()[0]||s.getBoundingClientRect(),w=nube.offsetWidth,h=nube.offsetHeight,W=document.documentElement.clientWidth;
  nube.style.left=Math.max(10,Math.min(W-w-10,r.left+r.width/2-w/2))+'px';nube.style.top=(r.top-h-10<66?r.bottom+10:r.top-h-10)+'px';
}
function cierraG(){clearTimeout(gT);gA?.removeAttribute('aria-describedby');gA=null;nube.classList.remove('ver');if(nube.hidePopover&&nube.matches(':popover-open'))nube.hidePopover()}
let tipoP='mouse';
document.addEventListener('pointerdown',e=>{tipoP=e.pointerType},true);
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const s=e.target.closest?.('.g');clearTimeout(gT);if(s){if(s!==gA)gT=setTimeout(()=>abreG(s),160)}else if(gA&&!nube.contains(e.target))gT=setTimeout(cierraG,180)});
/* Tocar una palabra subrayada la explica. Con ratón, dentro de un botón, el clic sigue haciendo lo del botón. */
document.addEventListener('click',e=>{const s=e.target.closest?.('.g');
  if(!s){if(gA&&!nube.contains(e.target))cierraG();return}
  const b=s.closest('button');
  if(b&&(tipoP==='mouse'||b.matches('.tira,.estados button'))) {cierraG();return}
  e.preventDefault();e.stopPropagation();gA===s&&tipoP!=='mouse'?cierraG():abreG(s)},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&gA){cierraG();return}const s=e.target.closest?.('.g');if(s&&(e.key==='Enter'||e.key===' ')){e.preventDefault();gA===s?cierraG():abreG(s)}});
addEventListener('scroll',()=>{if(gA)cierraG()},{passive:true});
