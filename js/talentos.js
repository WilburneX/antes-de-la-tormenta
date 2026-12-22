/* Árboles de talentos.
   Fila: [nombre, activación, talentos que lo abren, requisitos, condición de historia, resumen, efectos]
   - Activación: 1, 2, 3 acciones · 0 gratuita · r reacción · * especial · i siempre activo
   - Abren: '' = se abre con el talento principal. 'A|B' = basta con uno de los dos.
   - Requisitos: abreviatura de habilidad + grados (per2), i1..i4 = Ideal pronunciado, n4 = nivel.
   Los resúmenes son propios y breves: para la regla completa, el manual manda (pág. indicada). */
const SEREN = ['Serenidad','i','','','','+2 a la Defensa cognitiva y a la espiritual.',{def:{cog:2,esp:2}}];
const con = (t, abre, req='') => { const c=[...t]; c[2]=abre; if(req) c[3]=req; return c; };
const ROBUSTO = ['Robusto','i','','','','+1 de salud máxima por cada nivel que tengas.',{sal:'nivel'}];
const PODEROSO = ['Poderoso','i','','','','Cada acción que gastas en un ataque con arma o sin armas suma 1 + tu rango al daño.'];
const FIRME = ['Paso firme','i','','','','+3 m de movimiento. Las caídas y el terreno peligroso te hacen menos daño (el doble de tu rango).',{mov:3}];
const COMPOST = ['Compostura','i','','','','Tu concentración máxima sube en tu rango.',{conc:'rango'}];
const TORVO = ['Torvo','i','','','','Resistirse a tu influencia cuesta más concentración: tanta como tu rango.'];
const ELEG = ['Elegante','*','','','','Pericia en Moda. Bien vestido, tienes ventaja en tu primera prueba de Engaño, Liderazgo o Persuasión.',{per:['Moda']}];
const VESTIM = ['Vestimenta tradicional','i','','','','+2 a las Defensas física y espiritual mientras vistas ropa adecuada o armadura Presentable.',{defc:{fis:2,esp:2}}];
const ALTA = ['Contactos en la alta sociedad','*','','','un patrocinador de la alta sociedad','Pericia en Alta sociedad. Por 2 de concentración, añades una Oportunidad al tratar con nobles.',{per:['Alta sociedad']}];
const ENTREN = ['Entrenamiento de combate','*','','','','Pericia en un arma, una armadura y Vida militar. Una vez por ronda haces un rasguño sin gastar concentración.',{per:['Vida militar'],sel:['arma','armadura']}];

const CAMINOS = {
 agente:{n:'Agente',hab:'psp',pag:74,arbol:76,color:'#0f6e73',
  lema:'Tuercen la suerte a su favor',
  desc:'Gente de recursos: observan, engañan, abren cerraduras y resuelven lo que otros dan por imposible. Aprenden en la calle o sobre el terreno, y solo obedecen a su propio código.',
  atr:['DIS','INT','VEL'],habs:['agi','alig','ded','eng','hur','psp'],
  core:['Oportunista','*','Una vez por ronda, cuando tiras el dado de trama, puedes repetirlo y quedarte con el nuevo resultado.'],
  esp:{
   Investigador:{d:'Escucha, ata cabos y pregunta lo que a nadie se le ocurre.',t:[
    ['Ojo avizor','r','','ded1','','Usas Oportunista sobre el dado de trama de un aliado que esté a 6 m o menos.'],
    ['Haz que hablen','2','','psp2','','Por 1 de concentración, prueba de Deducción contra Espiritual para descubrir qué mueve a alguien. Durante la escena puedes subir la apuesta al explotarlo.'],
    ['Análisis rápido','0','Ojo avizor','','','Por 2 de concentración obtienes 2 acciones para pruebas cognitivas: usar una habilidad, obtener ventaja o talentos de Agente.'],
    con(TORVO,'Haz que hablen'),
    ['Recopilar pruebas','i','Análisis rápido','psp2','','Pericia en Códigos legales. Al superar una prueba cognitiva contra alguien, quedas Concentrado.',{per:['Códigos legales']}],
    con(ROBUSTO,'Torvo'),
    ['Instintos de sabueso','i','Robusto','ded3','','Ventaja en pruebas cognitivas contra quien conoces sus motivos, y sabes cuándo te miente.'],
    ['Cerrar el caso','3','Robusto','ded3','','Por 3 de concentración, prueba de Deducción contra Cognitiva para que el objetivo se rinda. Si fallas, él gana ventaja contra ti.']]},
   Espía:{d:'Se cuela donde no debe y sale con una excusa perfecta.',t:[
    ['Desenlace seguro','*','','psp2','','Al usar Oportunista, 2 de concentración convierten una Oportunidad en Complicación +4, o cualquier Complicación en Oportunidad.'],
    ['Excusa plausible','r','','eng1','','Pericia en Juegos de manos. Si te pillan merodeando, 2 de concentración te permiten fingir inocencia.',{per:['Juegos de manos']}],
    con(SEREN,'Desenlace seguro'),
    ['Tapadera','i','Excusa plausible','','','Tienes una identidad falsa y la pericia cultural que la sostiene.',{sel:['cultura']}],
    ['Derribo sutil','2','Tapadera','psp3','','Ataque sin armas con Perspicacia contra la Cognitiva de alguien desprevenido, subiendo la apuesta. Si impactas, no puede dar la alarma.'],
    con(PODEROSO,'Tapadera'),
    ['Fachada volátil','*','Derribo sutil','eng3','','Te disfrazas con Engaño sin materiales. El primero que te descubra queda Sorprendido.'],
    con(ALTA,'Tapadera')]},
   Ladrón:{d:'Manos rápidas, pies ligeros y muy poco respeto por las puertas.',t:[
    ['Comportamiento arriesgado','*','','','','Por 1 de concentración, subes la apuesta de tu propia prueba.'],
    ['Golpe bajo','1','','','','Por 1 de concentración, ataque sin armas contra Cognitiva subiendo la apuesta. Si impactas, el objetivo queda Aturdido.'],
    ['Obstinarse','*','Comportamiento arriesgado','','','Puedes repetir otra vez tras Oportunista, pero si sale Complicación pierdes 2 de concentración.'],
    con(FIRME,'Golpe bajo'),
    ['Contactos en los bajos fondos','*','Obstinarse','','un patrocinador o seguidor del mundo criminal','Pericia en Grupos delictivos. Por 2 de concentración, añades una Oportunidad al tratar con delincuentes.',{per:['Grupos delictivos']}],
    ['Paso sombrío','0','Paso firme','hur3','','Tras Destrabarte, 2 de concentración y una prueba de Hurto contra Cognitiva para desaparecer de la vista.'],
    ['Charlatanería','0','Obstinarse','psp3','','Por 2 de concentración obtienes 2 acciones para pruebas espirituales: usar una habilidad, obtener ventaja o talentos de Agente.'],
    ['Mano embaucadora','0','Paso firme','hur3','','Por 2 de concentración obtienes 2 acciones para pruebas físicas: usar una habilidad, obtener ventaja o talentos de Agente.']]}}},
 cazador:{n:'Cazador',hab:'per',pag:82,arbol:84,color:'#5d7a1f',
  lema:'Encuentran lo que se esconde',
  desc:'Rastreadores, tiradores y supervivientes. Se mueven mejor bajo el cielo abierto que entre muros, y cuando fijan una presa no la sueltan.',
  atr:['DIS','FUE','VEL'],habs:['agi','per','sig','sup','alig'],
  core:['Buscar presa','*','Eliges a alguien como presa: tienes ventaja para encontrarla, atacarla y estudiarla.'],
  esp:{
   Arquero:{d:'Un disparo, una decisión. Siempre desde lejos.',t:[
    ['Disparo de seguimiento','3','','per2','','Te mueves 1,5 m y disparas. Con impacto o rasguño, el objetivo pasa a ser tu presa.'],
    ENTREN,
    ['Ojo agudo','*','Disparo de seguimiento','','','Prueba de Percepción contra Cognitiva para saber la defensa o atributo más bajo de alguien, o qué reservas tiene a menos de la mitad.'],
    ['Puntería firme','1','Entrenamiento de combate','agi1','','Tu arma alcanza la mitad más lejos y suma tus grados en Percepción al daño.'],
    ['Explotar debilidad','0','Ojo agudo','per3','','Obtienes ventaja sobre tu presa sin gastar acción.'],
    ['Paso atrás','0','Puntería firme','agi2','','Tras disparar, 2 de concentración para Destrabarte gratis y Prevenirte si acabas a cubierto.'],
    con(ROBUSTO,'Puntería firme'),
    ['Salva implacable','i','Robusto','agi3','','Puedes repetir Acometida con la misma arma a distancia contra tu presa en un mismo turno.']]},
   Asesino:{d:'Paciencia, sombra y un filo bien cuidado.',t:[
    ['Golpe sorprendente','1','','sig1','','Ataque sin armas o improvisado contra Cognitiva. Con impacto o rasguño, el objetivo queda Sorprendido.'],
    ['Filo asesino','i','','per2','','Pericia en Cuchillo y Honda, que además ganan Mortífera y Preparación rápida.',{per:['Cuchillo','Honda']}],
    ['Estocada fatal','2','Golpe sorprendente','per3','','Ataque cuerpo a cuerpo contra la Cognitiva de alguien desprevenido, con 4d4 de daño extra (crece con el rango) y doble ventaja si el arma es Discreta.'],
    ['Seguimiento','*','Filo asesino','sig2','','A tu presa le cuesta percibirte. Oculto o a cubierto, por 3 de concentración marcas a otro objetivo como presa.'],
    ['Mirada fría','i','Seguimiento','','','Al derrotar a tu presa recuperas 1 de concentración y eliges otra.'],
    con(PODEROSO,'Mirada fría'),
    ['Acometidas rápidas','1','Mirada fría','','','Por 1 de concentración, segunda Acometida con la misma arma.'],
    ['Eludir','*','Seguimiento','sig3','','Una reacción extra para Esquivar si tu armadura tiene desvío inferior a 2.']]},
   Rastreador:{d:'Trampas, huellas y un compañero de cuatro (o más) patas.',t:[
    ['Trampa mortal','2','','sup1','','Escondes una trampa que inmoviliza (2d4 por golpe) o empala (2d4 por laceración y deja Afligido).'],
    ['Vínculo animal','*','','','un compañero animal','Con tu compañero a 3 m, +1 a tus defensas. Puedes cederle acciones y puede marcar presas por ti.'],
    ['Trampero experimentado','*','Trampa mortal','per2','','Encuentras recursos para el grupo e improvisas herramientas. Tus trampas suben a 2d6 y duran 2 rondas.'],
    ['Vínculo protector','1','Vínculo animal','','','Tu compañero protege a un aliado a 9 m, que recibe tu bonificación de Vínculo animal.'],
    con(FIRME,'Trampero experimentado'),
    ['Conexión salvaje','i','Vínculo protector','sup2','','Pericia en Cuidado de animales. Tu compañero gana salud, defensas y mejores pruebas.',{per:['Cuidado de animales']}],
    ['Ventaja del cazador','i','Trampero experimentado','sup3','','Tu compañero tiene ventaja contra tu presa. Trampas a 2d8 y 3 rondas.'],
    ['Caza en manada','r','Vínculo protector','per3','','Por 1 de concentración, sumas tus grados en Supervivencia al ataque o daño de un aliado contra tu presa.']]}}},
 enviado:{n:'Enviado',hab:'dis',pag:90,arbol:92,color:'#b4562a',
  lema:'Cambian una sala con su presencia',
  desc:'Mercaderes, fervorosos, maestros y diplomáticos. Hablan, escuchan y sostienen a los demás cuando todo se tambalea.',
  atr:['PRE','VOL'],habs:['dis','eng','lid','psn','sab'],
  core:['Presencia imponente','1','Un aliado queda Resuelto hasta el final de la escena.'],
  esp:{
   Diplomático:{d:'Gana batallas antes de que empiecen.',t:[
    ['Desafío inalterable','1','','dis1','','Por 1 de concentración, prueba de Disciplina contra Espiritual: el enemigo queda Desorientado y con desventaja contra ti.'],
    SEREN,
    ['Réplica fulminante','r','Desafío inalterable','dis2','','Lanzas tu Desafío antes de un ataque y sumas tus grados en Disciplina al desvío.'],
    con(ELEG,'Desafío inalterable'),
    ['Llamamiento a la calma','*','Réplica fulminante','dis2','','Si tu Desafío desorienta, 1 de concentración calma al objetivo. Resistirlo le cuesta más.'],
    con(ALTA,'Elegante'),
    ['Solución sosegada','0','Llamamiento a la calma','dis3','','Si los enemigos importantes están calmados, termina el combate.'],
    ['Oratoria ensayada','*','Contactos en la alta sociedad','psn3','','Gasta concentración (hasta tus grados en Persuasión) para añadir objetivos a tu Presencia o tu Desafío.']]},
   Fiel:{d:'Cree en algo, y su fe se contagia.',t:[
    VESTIM,
    ['Galvanizar','2','','','','Un aliado tira su dado de recuperación y recupera esa concentración.'],
    ['Presencia devota','*','Vestimenta tradicional','sab1','','Tu Presencia imponente también quita Aturdido, Ralentizado, Sorprendido y Tumbado (1 de concentración).'],
    con(COMPOST,'Galvanizar'),
    ['Presencia incondicional','*','Presencia devota','dis2','','Tu Presencia imponente sube 2 una defensa del aliado (1 de concentración).'],
    ['Motivación aplicada','i','Galvanizar','dis2','','Cuando haces recuperar concentración, das además la mitad de tus grados en Saber.'],
    ['Consejo sabio','*','Presencia incondicional','sab3','','Al Ayudar a alguien, 1 de concentración le da también tu Presencia imponente.'],
    ['Fervor inspirado','*','Motivación aplicada|Presencia incondicional','dis3','','Cuando un aliado usa Resuelto, otros recuperan 1 de concentración (hasta tus grados en Disciplina).']]},
   Mentor:{d:'Hace mejores a los que tiene cerca.',t:[
    ['Buen consejo','r','','','','Por 1 de concentración, usas Presencia imponente sobre un aliado que acaba de fallar una prueba.'],
    ['Demostración práctica','0','','lid1','','Tras obtener ventaja o impactar, usas Presencia imponente gratis.'],
    ['Lecciones de paciencia','i','Buen consejo','dis2','','Pericia en Discurso motivador. Tu Presencia imponente devuelve 1 de concentración.',{per:['Discurso motivador']}],
    con(PODEROSO,'Demostración práctica'),
    ['Infundir confianza','*','Lecciones de paciencia','','un compañero','Tu Presencia imponente puede dejar al aliado Concentrado en vez de Resuelto.'],
    ['Alocución orientadora','i','Poderoso','lid2','','Cuando obtienes ventaja sobre alguien, un aliado cercano también la tiene contra él.'],
    ['Presciencia','i','Infundir confianza','dis3','','Una reacción extra cada turno.'],
    ['Grito de guerra','i','Alocución orientadora','lid3','','Tu Presencia imponente despierta a un aliado Inconsciente y le devuelve salud.']]}}},
 erudito:{n:'Erudito',hab:'sab',pag:98,arbol:102,color:'#2f5fa8',
  lema:'La respuesta está en los detalles',
  desc:'Cirujanos, inventores y estrategas. Leen el mundo como un problema por resolver y llegan preparados a la solución.',
  atr:['INT','PRE','VEL'],habs:['ded','man','med','sab'],
  core:['Ilustración','*','Ganas temporalmente una pericia cultural o de utilidad y +1 grado en dos habilidades cognitivas. Lo reasignas tras un descanso largo con biblioteca.',{ilus:2,ilp:1}],
  esp:{
   Artifabriano:{d:'Construye maravillas con gemas, metal y spren.',t:[
    ['Ingeniería eficiente','i','','man1','','Pericia en fabricar armas, armaduras o equipo, y un fabrial. Fabricas con más Oportunidades y a mitad de coste.',{sel:['fabricar']}],
    ['Adquisición preciada','*','','','','Pericia en Fabricación de fabriales y una gema única para crear (y rehacer) un fabrial de tu rango.',{per:['Fabricación de fabriales']}],
    ['Estudio profundo','i','Ingeniería eficiente','','','Ilustración te da otra pericia y dos habilidades cognitivas más.',{ilus:2,ilp:1}],
    ['Diseño inventivo','i','Adquisición preciada','man2','','El fabrial de tu gema puede tener un efecto un rango superior.'],
    ['Destreza refinada','*','Ingeniería eficiente','','','Al fabricar, las características avanzadas cuestan una mejora en vez de dos.'],
    ['Sobrecargar','*','Adquisición preciada','man3','','Una vez por turno subes la apuesta con un fabrial; con una Oportunidad, repites Acometida gratis.'],
    ['Trasteo experimental','*','Destreza refinada','','','Más Oportunidades y la mitad de tiempo al fabricar. En un descanso largo reconfiguras tu fabrial preciado.'],
    ['Abrumar con detalles','*','Trasteo experimental','sab3','','Por 2 de concentración, usas tu Saber en otra prueba cognitiva o espiritual.']]},
   Estratega:{d:'Piensa tres pasos por delante, y avisa a los demás.',t:[
    ['Planificar','*','','ded1','','La ventaja que obtienes con habilidades de Ilustración puedes dársela a un aliado; por 2 de concentración, además impides que el objetivo reaccione contra él.'],
    ['Cuerpo y mente','i','','','','Pericia en un arma y una habilidad más de Ilustración, que ahora puede ser física.',{sel:['arma'],ilus:1,ilfis:1}],
    con(COMPOST,'Planificar'),
    ['Conoce tu momento','i','Cuerpo y mente','ded2','','+2 a tus defensas desde el inicio de la ronda hasta tu turno.'],
    ['Contemplación profunda','2','Compostura','sab2','','Reasignas hasta 2 habilidades y pericias de Ilustración.'],
    ['Conocimientos aplicados','i','Contemplación profunda','','','Tras obtener ventaja, el objetivo debe resistirse o sufrirá desventaja en su próxima prueba.'],
    ['Contingencia','r','Compostura','sab3','','Por 2 de concentración, borras la Complicación de un aliado a 6 m.'],
    ['Punto de inflexión','2','Contingencia','ded3','','Por 2 de concentración, prueba de Deducción contra el líder enemigo: si la superas, tu grupo gana una acción en su próximo turno.']]},
   Cirujano:{d:'Mantiene vivos a los demás, cueste lo que cueste.',t:[
    ['Medicina de campo','1','','med1','','Por 1 de concentración y Medicina CD 15, el herido tira su dado de recuperación y suma tus grados en Medicina.'],
    ['Inteligencia emocional','i','','','','Pericia en Diagnóstico y una habilidad más de Ilustración, que ahora puede ser espiritual.',{per:['Diagnóstico'],ilus:1,ilesp:1}],
    ['Conocimientos de anatomía','*','Medicina de campo','','','Al impactar sin armas, 1 de concentración o una Oportunidad deja al objetivo Agotado.'],
    con(SEREN,'Inteligencia emocional'),
    ['Sanación ágil','0','Medicina de campo','med2','','Medicina de campo pasa a ser gratuita y tus curas suman tus grados en Medicina.'],
    ['Medicina aplicada','i','Serenidad','sab2','','Tus curas suman tus grados en Saber.'],
    ['Cuidados continuos','*','Sanación ágil','sab3','','Pericia en Cuidados en salud mental. En un descanso, Medicina CD 10 quita un estado causado por una lesión.',{per:['Cuidados en salud mental']}],
    ['Resucitación','*','Sanación ágil','med3','','Por 3 de concentración, tu Medicina de campo revive a un Inconsciente o a alguien que acaba de morir.']]}}},
 guerrero:{n:'Guerrero',hab:'atl',pag:106,arbol:108,color:'#a3203f',
  lema:'Aguantan donde otros ceden',
  desc:'Soldados, duelistas y portadores de esquirlada. Viven por su entrenamiento y cambian de posición de combate como otros cambian de tono.',
  atr:['FUE','VEL','DIS','VOL'],habs:['atl','alig','apes','int','lid','psn'],
  core:['Posición vigilante','1','Adoptas la Posición vigilante: Esquivar y Acometida reactiva cuestan 1 de concentración menos, y cambias a otras posiciones gratis.'],
  esp:{
   Duelista:{d:'El combate es una conversación, y siempre tiene la última palabra.',t:[
    ['Kata entrenada','*','','','','Usas posiciones también en conversaciones y empeños, y empiezas las escenas en Posición vigilante si no estás Sorprendido.'],
    ['Posición de fuego','1','','int1','','Ventaja en Intimidación; en un uno contra uno ganas una acción para atacar u obtener ventaja.'],
    ['Posición de hierro','1','Kata entrenada','atl2','','Ventaja en Perspicacia; si te fallan o te hacen un rasguño, puedes responder con Acometida reactiva.'],
    ['Arma distintiva','i','Posición de fuego','','','Pericia en un arma. Una de tus armas saca Oportunidad más a menudo.',{sel:['arma']}],
    con(FIRME,'Posición de hierro'),
    ['Acometida con finta','1','Posición de fuego','int2','','Por 2 de concentración, ataque contra Cognitiva que además le quita reacción y concentración.'],
    ['Posición de la enredadera','1','Acometida con finta','atl3','','+1 a Defensas física y cognitiva; puedes castigar a quien te ataca quitándole concentración y empujándolo.'],
    ['A la desesperada','2','Acometida con finta','int3','','Por 1 de concentración, avanzas y golpeas a alguien sin concentración: 4d6 de daño extra que ignora el desvío.']]},
   'Portador de esquirlada':{d:'Entrena para empuñar las armas de las leyendas.',t:[
    ['Entrenamiento de esquirlada','*','','','acceso a una hoja o armadura esquirlada','Pericia en Armadura esquirlada y en Gran arco, Hoja esquirlada o Martillo de guerra. Tu armadura aguanta 2 cargas más.',{per:['Armadura esquirlada'],sel:['esquirla']}],
    ['Posición de la piedra','1','','','','+1 de desvío, y a los enemigos cercanos les cuesta más atacar a tus aliados que a ti.'],
    ['Posición de viento','1','Entrenamiento de esquirlada','per1','','Ventaja en Agilidad; rodeado de enemigos, ganas una acción para Destrabarte o atacar.'],
    con(PODEROSO,'Posición de la piedra'),
    ['Golpe demoledor','*','Posición de viento','per2','','Al impactar cuerpo a cuerpo, 2 de concentración rompen una carga de armadura y empujan.'],
    ['Posición de la sangre','1','Poderoso|Entrenamiento de esquirlada','atl2','','Más Oportunidades en ataques y pruebas físicas, a cambio de −2 a todas tus defensas.'],
    ['Parada precisa','r','Golpe demoledor','per3','','Por 1 de concentración, intentas convertir un impacto cuerpo a cuerpo en rasguño.'],
    ['Salto meteórico','2','Posición de la sangre','atl3','','Por 2 de concentración, saltas y golpeas a varios a la vez con daño doble; los débiles caen Tumbados.']]},
   Soldado:{d:'Disciplina, escudo y alguien al lado.',t:[
    ['Avance cauteloso','2','','dis1','','Avanzas media velocidad sin sufrir terreno difícil y ganas 2 acciones para Prevenirte u obtener ventaja.'],
    ENTREN,
    ['Posición defensiva','i','Avance cauteloso','atl2','','Prevenirte impone dos desventajas en vez de una, y tu escudo cubre a otros.'],
    ['Golpe devastador','2','Entrenamiento de combate','atl3','','Ataque cuerpo a cuerpo con 2d8 de daño extra.'],
    ['Ejercicios de formación','i','Posición defensiva','dis2','','Los aliados a 3 m que se Previenen reciben tu Posición defensiva.'],
    con(ROBUSTO,'Entrenamiento de combate'),
    ['Precaución','i','Posición defensiva','dis3','','No quedas Sorprendido si tienes concentración, y pierdes menos cuando te la quitan.'],
    ['Acometidas veloces','1','Robusto','','','Por 1 de concentración, segunda Acometida con la misma arma.']]}}},
 lider:{n:'Líder',hab:'lid',pag:114,arbol:116,color:'#6a3b8f',
  lema:'Donde van ellos, van los demás',
  desc:'Oficiales, campeones y políticos. No siempre son los más fuertes de la sala, pero sí a quienes todos miran cuando hay que decidir.',
  atr:['FUE','PRE','VOL'],habs:['apes','atl','eng','int','lid','psn'],
  core:['Mando decisivo','1','Por 1 de concentración das un dado de mando (d4) a un aliado a 6 m, que lo suma a un dado de su próxima prueba.'],
  esp:{
   Campeón:{d:'Manda desde la primera fila.',t:[
    ['Coordinación en combate','0','','lid2','','Tras una Acometida, usas Mando decisivo gratis; si impactaste, tampoco gastas concentración.'],
    ['Intervención valiente','1','','atl1','','Por 1 de concentración, avanzas 3 m y provocas a un enemigo: tendrá desventaja contra tus aliados.'],
    ['Posición formidable','i','Coordinación en combate','atl2','','Quien se resiste a tu influencia al alcance de tu arma queda Desorientado.'],
    con(ROBUSTO,'Intervención valiente'),
    con(PODEROSO,'Posición formidable'),
    ['Postura resuelta','*','Robusto','atl1','','Tu Intervención valiente evita Acometidas reactivas y puede afectar a más enemigos.'],
    ['Resiliencia heroica','r','Postura resuelta','atl3','','Cuando ibas a caer a 0 de salud, te quedas con tanta como tu modificador de Atletismo.'],
    ['Mando demostrativo','*','Postura resuelta','lid2','','Tu dado de mando crece, y puedes sumarlo a tus tiradas de Agilidad, Atletismo o Liderazgo (1 de concentración).']]},
   Oficial:{d:'Convierte a un grupo en una unidad.',t:[
    COMPOST,
    ['A través de la refriega','1','','psn1','','Un aliado a 6 m puede Destrabarse u obtener ventaja como reacción.'],
    ['Abastecimiento adecuado','*','Compostura','psn2','','Pericia en Logística militar. Por 2 de concentración, añades una Oportunidad al pedir suministros.',{per:['Logística militar']}],
    con(VESTIM,'A través de la refriega'),
    ['Marcha implacable','i','Mando confiado','psn3','','Tu Mando decisivo da +3 m de movimiento e ignora Agotado, Ralentizado y Sorprendido.'],
    ['Mando confiado','*','Vestimenta tradicional','lid2','','Tu dado de mando crece, y puedes sumarlo a tus tiradas de Intimidación, Liderazgo o Persuasión (1 de concentración).'],
    ['Asalto sincronizado','3','Autoridad','lid3','','Por 2 de concentración, prueba de Liderazgo: varios aliados ganan una Acometida extra contra el mismo enemigo.'],
    ['Autoridad','i','Mando confiado','','un título que te ponga al mando de 5 o más personas','Tus talentos de Líder llegan el doble de lejos y al doble de aliados.']]},
   Político:{d:'Sabe qué decir, a quién y cuándo callárselo.',t:[
    ['Tácticas despiadadas','*','','eng1','','Tu aliado puede subir la apuesta en vez de tirar el dado de mando; si sale Complicación, recuperas 1 de concentración.'],
    ['Ardid táctico','1','','','','Prueba de Engaño contra Cognitiva: el objetivo pierde una reacción y tendrá desventaja.'],
    ['Difundir rumores','*','Tácticas despiadadas','','un patrocinador','Pericia en Escándalos. Por 2 de concentración, añades una Oportunidad al esparcir o recoger rumores.',{per:['Escándalos']}],
    con(ELEG,'Difundir rumores'),
    con(TORVO,'Difundir rumores'),
    ['Poner en desacuerdo','2','Torvo','lid3','','Gastas 1 de concentración por enemigo para que se enfrenten entre ellos.'],
    ['Mando astuto','*','Difundir rumores','lid2','','Tu dado de mando crece, y puedes sumarlo a tus tiradas de Engaño, Liderazgo o Perspicacia (1 de concentración).'],
    ['Gran engaño','3','Mando astuto','eng3','','Por 3 de concentración y Engaño CD 15, revelas que un detalle de la escena era parte de tu plan.']]}}}
};

const CANTOR = {n:'Cantor',pag:31,arbol:32,color:'#c4483a',
 core:['Cambiar de forma','3','Durante una alta tormenta cambias a forma gris, carnal o cualquier otra que hayas aprendido.'],
 esp:{Formas:{d:'Cada spren que aceptas te da un cuerpo distinto.',t:[
  ['Formas de delicadeza','i','','','','Aprendes la forma artística y la forma diestra.',{formas:['artistica','diestra']}],
  ['Formas de sabiduría','i','','','','Aprendes la forma de mediación y la forma sabia.',{formas:['mediacion','sabia']}],
  ['Formas de determinación','i','','','','Aprendes la forma de guerra y la forma de trabajo.',{formas:['guerra','trabajo']}],
  ['Mente ambiciosa','i','Formas de delicadeza|Formas de sabiduría|Formas de determinación','dis3','','+2 a la Defensa cognitiva. Te abre las formas de poder, a cambio de que Odium pueda alcanzarte: el DJ puede exigirte Disciplina CD 15 o quedas Aturdido.',{def:{cog:2}}],
  ['Formas de destrucción','i','Mente ambiciosa','','','Aprendes la forma funesta y la forma tormenta.',{formas:['funesta','tormenta']}],
  ['Formas de expansión','i','Mente ambiciosa','','','Aprendes la forma emisaria y la forma comunicadora.',{formas:['emisaria','comunicadora']}],
  ['Formas de misterio','i','Mente ambiciosa','','','Aprendes la forma pútrida y la forma nocturna.',{formas:['putrida','nocturna']}]]}}};

const FORMAS = {
 gris:{n:'Forma gris',a:{},t:'Sin especializar. Pasas desapercibido entre los humanos.'},
 carnal:{n:'Forma carnal',a:{},t:'Especializada en la reproducción. Sin beneficios de juego.'},
 artistica:{n:'Forma artística',a:{DIS:1},t:'Pericias en Pintura y Música. Ventaja en Manufactura y al entretener.',per:['Pintura','Música']},
 diestra:{n:'Forma diestra',a:{VEL:1},conc:2,t:'Más ágil y centrada: +2 de concentración.'},
 mediacion:{n:'Forma de mediación',a:{PRE:1},t:'Ayudar no te cuesta concentración.'},
 sabia:{n:'Forma sabia',a:{INT:1},t:'Ganas una pericia cultural o de utilidad y un grado en una habilidad cognitiva mientras la mantengas. Apúntalos en las notas.'},
 guerra:{n:'Forma de guerra',a:{FUE:1},desv:1,t:'Caparazón (+1 de desvío, no se suma a la armadura). Saltas tu movimiento en horizontal sin prueba.'},
 trabajo:{n:'Forma de trabajo',a:{VOL:1},t:'Ignoras Agotado. Puedes pasar por «parshmenio».'},
 funesta:{n:'Forma funesta',a:{FUE:2},desv:2,t:'Forma de poder. Puedes Agarrar con tu Acometida reactiva.'},
 tormenta:{n:'Forma tormenta',a:{FUE:1,VEL:1},desv:1,t:'Forma de poder. Desatas rayos: 2 acciones y 1 de concentración, 2d8 por energía a 18 m.'},
 emisaria:{n:'Forma emisaria',a:{INT:1,PRE:1},t:'Forma de poder. Conoces todos los idiomas y lees mejor las intenciones.'},
 comunicadora:{n:'Forma comunicadora',a:{VEL:2},t:'Forma de poder. Ignoras Ralentizado; 1 de concentración da ventaja en Agilidad, Sigilo o Hurto.'},
 putrida:{n:'Forma pútrida',a:{VOL:2},t:'Forma de poder. Por 1 de concentración o Investidura, impides que alguien cercano se recupere.'},
 nocturna:{n:'Forma nocturna',a:{DIS:1,INT:1},conc:2,t:'Forma de poder. Antes de cada sesión tiras 2d20 y puedes usarlos para sustituir tiradas.'}
};

const REC = z=>['Reclamación de luz tormentosa','0','','i1','',`Terminas las infusiones de ${z} que tengas cerca y recuperas su Investidura.`];
const DIST = ['Potenciación distante','i','','','','Usas tus potencias a 6 m como si estuvieras al lado.'];
const POTENCIAS = {
 abr:{n:'Abrasión',atr:'VEL',pag:212,d:'Anula o aumenta la fricción.',t:[
  ['Movimiento sin fricción','i','','i1','','Con Abrasión sobre ti, +3 m de movimiento y no te afecta Ralentizado.'],
  ['Abrasión inversa','*','','i1','','Aumentas la fricción de un objeto o zona: se acaba el terreno difícil y da ventaja al manejarlo.'],
  ['Patinaje grácil','i','Movimiento sin fricción','','','Al Patinar ya no tienes que ir en línea recta.'],
  con(REC('Abrasión'),'Abrasión inversa',' '),
  ['Objetivo resbaladizo','i','Patinaje grácil','','','No te hacen rasguños y las Acometidas reactivas contra ti tienen desventaja.'],
  con(DIST,'Abrasión inversa'),
  ['Combatiente escurridizo','*','Objetivo resbaladizo','','','Intercalas otras acciones en tu movimiento y haces daño extra si atacas en marcha.'],
  ['Patinaje fluido','i','Potenciación distante|Objetivo resbaladizo','','','Con Investidura, siempre tienes Abrasión sobre ti y Patinar cuesta 1 de concentración menos.']]},
 adh:{n:'Adhesión',atr:'PRE',pag:215,d:'Une objetos entre sí con luz tormentosa.',t:[
  REC('Adhesión'),
  ['Acometida vinculante','*','','i1','','Al impactar cuerpo a cuerpo, una Oportunidad o 2 de concentración pegan lo que el enemigo sujeta.'],
  con(DIST,'Reclamación de luz tormentosa'),
  ['Disparo vinculante','*','Acometida vinculante','','','Haces lo mismo con ataques a distancia.'],
  ['Adhesión extendida','i','Potenciación distante','','','Tus Enlaces completos gastan muy poca Investidura durante varias rondas.'],
  ['Trampa adhesiva','*','Disparo vinculante','','','Dejas una superficie pegajosa que atrapa a quien la toca.'],
  ['Adhesión viviente','i','Adhesión extendida','','','Pegas a personajes: quedan Retenidos y vendidos ante los ataques.'],
  ['Vínculo superior','i','Trampa adhesiva|Adhesión extendida','','','Nadie con menos Fuerza que tus grados en Adhesión se suelta de tus Enlaces.']]},
 coh:{n:'Cohesión',atr:'VOL',pag:217,d:'Moldea la piedra como si fuera arcilla.',t:[
  ['Lanza de piedra','2','','i1','','Por 1 de Investidura, ataque a 18 m con roca: 2d4 por golpe.'],
  ['Recuerdos de piedra','2','','i1','','Por 1 de Investidura, la piedra te cuenta lo que ha visto.'],
  ['Socavón','1','Lanza de piedra','','','El suelo se traga a tus enemigos y los deja Inmovilizados.'],
  ['Excavar túnel','1','Socavón','','','Atraviesas la piedra y dejas un túnel tras de ti.'],
  ['A través de la piedra','i','Socavón','','','Usas tus potencias a 6 m si hay piedra entre tú y el objetivo.'],
  ['Escultura de piedra verdadera','i','Excavar túnel','coh2','','Esculpes piedra con detalle y sin tiempo extra.'],
  ['Cohesión suelta','i','A través de la piedra','coh4','','Moldeas cualquier sólido inerte, no solo piedra.'],
  ['Tierra fluida','*','Escultura de piedra verdadera','','','Tras usar Cohesión, el suelo te lanza en la dirección que quieras.']]},
 div:{n:'División',atr:'INT',pag:220,d:'Descompone la materia y la hace arder.',t:[
  ['Deterioro corporal','*','','i1','','Al impactar con División, una Oportunidad causa una lesión.'],
  ['Fuga erosionada','1','','i1','','Gastas Investidura para librarte de lo que te retiene o inmoviliza.'],
  ['División inflamable','*','Deterioro corporal','','','Prendes fuego al espacio del objetivo.'],
  ['Mandar chispas','i','Deterioro corporal|Fuga erosionada','','','Tu División viaja por superficies sólidas hasta 6 m.'],
  ['Ráfaga de llamas','2','División inflamable','','','Por 3 de Investidura, atacas a todos los que estén en una zona.'],
  ['Chispa ineludible','i','Mandar chispas','','','Tus chispas llegan al alcance de tu vínculo spren y no hay cobertura que valga.'],
  ['División devastadora','i','Ráfaga de llamas','','','Un dado de daño más con División.'],
  ['Entropía desatada','i','Mandar chispas|Ráfaga de llamas','','','Usar División cuesta una acción menos y es más fácil bajo presión.']]},
 gra:{n:'Gravitación',atr:'DIS',pag:223,d:'Cambia hacia dónde cae cada cosa. Vuelas cayendo.',t:[
  ['As del vuelo','1','','i1','','Tu valor de gravitación sube a 12 m y, por 1 de concentración, atacas en pleno vuelo.'],
  ['Impacto gravitacional','i','','i1','','Estrellas a alguien contra una superficie: 1d4 por golpe cada 3 m recorridos.'],
  ['Vuelo estable','i','As del vuelo','','','Disparas volando sin desventaja.'],
  ['Enlaces múltiples','*','Impacto gravitacional','','','Alargas el efecto al desplazar a quien no quiere.'],
  ['Vuelo en grupo','*','Vuelo estable','','','Fuera del combate, llevas volando a tantos aliados como tus grados.'],
  ['Disparo con Enlace','2','Impacto gravitacional','','','Lanzas un objeto como un proyectil: 2d4 por golpe.'],
  ['Escuadrón aéreo','i','Vuelo en grupo','gra3','','Tu Vuelo en grupo también sirve en combate.'],
  ['Maestro de los cielos','i','Vuelo en grupo|Disparo con Enlace','','','Mientras tengas Investidura, vuelas sin gastar más.']]},
 ilu:{n:'Iluminación',atr:'PRE',pag:226,d:'Teje ilusiones de luz y sonido.',t:[
  ['Ilusión distractiva','1','','i1','','Una copia tuya o de un aliado: los ataques contra él tienen desventaja hasta que uno falle.'],
  ['Tejidos de luz persistentes','*','','i1','','Fijas una ilusión a una esfera y se mueve con ella.'],
  ['Destello desorientador','2','Ilusión distractiva','','','Fogonazo en una zona que deja a los enemigos Desorientados.'],
  con(REC('Iluminación'),'Ilusión distractiva',' '),
  ['Iluminación espiritual','1','Destello desorientador','','','Por 2 de Investidura, un aliado queda Resuelto y Concentrado.'],
  ['Tejido de luz multiplicador','i','Reclamación de luz tormentosa','','','Creas ilusiones extra sin gastar más.'],
  ['Verdad dolorosa','1','Iluminación espiritual','','','Muestras a alguien lo que no quiere ver: queda Ralentizado y huye de ti.'],
  ['Ilusiones infinitas','i','Tejido de luz multiplicador|Iluminación espiritual','','','Tus ilusiones cercanas ya no gastan Investidura.']]},
 pro:{n:'Progresión',atr:'DIS',pag:229,d:'Hace crecer plantas y cierra heridas.',t:[
  ['Regeneración de lesión','2','','i1','','Curas una lesión temporal (2 de Investidura) o permanente (3).'],
  ['Crecimiento explosivo','2','','i1','','Brotan plantas de golpe en una zona y hieren a quien elijas: 2d4.'],
  ['Revitalización rápida','*','Regeneración de lesión','pro2','','Revitalizar cura mucho más y resistes mejor las lesiones.'],
  ['Crecimiento desmesurado','i','Crecimiento explosivo','','','Haces crecer una planta mucho más allá de lo natural (CD 15).'],
  ['Regeneración extendida','i','Revitalización rápida','','','Tus curaciones prolongadas gastan muy poca Investidura.'],
  ['Progresión fiable','*','Crecimiento desmesurado','pro2','','Puedes sustituir un dado de Progresión por tus grados.'],
  ['Desde el abismo','3','Regeneración extendida','pro3','','Por 3 de Investidura, devuelves la vida a quien murió hace menos de un minuto.'],
  ['Fuente de vida','i','Regeneración extendida|Progresión fiable','','','Usar Progresión cuesta una acción menos.']]},
 ten:{n:'Tensión',atr:'FUE',pag:231,d:'Vuelve rígido lo flexible: tela dura como el acero.',t:[
  ['Parada de tensión','r','','i1','','Endureces la ropa de un aliado justo antes del golpe: +2 a su Defensa física.'],
  REC('Tensión'),
  ['Armamento trucado','*','Parada de tensión','','','Tu arma alcanza 3 m y puede volver rígido lo que el enemigo sujeta.'],
  ['Tensión extendida','i','Reclamación de luz tormentosa','','','Tus infusiones de Tensión gastan muy poco y son gratis en lo que sujetas.'],
  ['Maestría de tejidos','i','Armamento trucado','ten2','','Creas objetos complejos y detallados con tela.'],
  ['Tensión superficial','i','Tensión extendida','','','Caminas sobre líquidos.'],
  ['Control delicado','2','Maestría de tejidos','','','Animas un objeto que se mueve, trabaja y ataca por ti.'],
  ['Urdidor','i','Maestría de tejidos|Tensión superficial','','','Tu protección sube a +4 y tus armas de tela hacen 1d4 más.']]},
 tfm:{n:'Transformación',atr:'VOL',pag:234,d:'Moldea almas: convierte una cosa en otra.',t:[
  ['Defensa moldeadora de almas','r','','i1','','Conviertes un proyectil en otra cosa antes de que impacte.'],
  ['Moldeado de almas viviente','2','','i1','','Ataque cuerpo a cuerpo que transforma carne: 3d4 espiritual.'],
  ['Parada moldeadora de almas','i','Defensa moldeadora de almas','','','Tu Defensa moldeadora también sirve contra ataques cuerpo a cuerpo.'],
  ['Moldeado de sangre','2','Moldeado de almas viviente','','','CD 15: limpias venenos y aceleras 5 días la cura de una lesión.'],
  con(DIST,'Parada moldeadora de almas'),
  ['Moldeado de llamas','i','Parada moldeadora de almas','','','Puedes crear llamas, y al hacerlo quemas a quien esté cerca: 2d4.'],
  ['Transformación persistente','i','Potenciación distante','tfm2','','Transformar objetos nunca pasa de CD 15 y puedes reintentarlo.'],
  ['Transmutación expansiva','i','Moldeado de llamas','','','Moldear materia inorgánica cuesta 2 de Investidura menos.']]},
 tpt:{n:'Transportación',atr:'INT',pag:237,d:'Mira y viaja entre el mundo físico y Shadesmar.',t:[
  ['Previsión cognitiva','i','','i1','','Percibes el Reino Cognitivo a tu alrededor y siempre sabes orientarte.'],
  ['Evasión entre reinos','r','','i2','','Por 1 de Investidura, te asomas al otro reino para esquivar un golpe.'],
  ['Visión cognitiva','i','Previsión cognitiva','','','Al asomarte a Shadesmar lees intenciones y ves lo que te rodea.'],
  ['Paso entre reinos','1','Evasión entre reinos','','','CD 15 y 2 de Investidura: te teletransportas cerca.'],
  ['Nominar lo otro','2','Paso entre reinos','i3','','Viajas entero entre el Reino Físico y el Cognitivo.'],
  ['Transportación compartida','*','Nominar lo otro','tpt4','','Llevas a otros contigo: 1 de Investidura por persona.'],
  ['Caminareinos','i','Nominar lo otro','','','Tus pruebas de Transportación para talentos salen siempre.'],
  ['Puerta de lo otro','*','Transportación compartida','i4','','Viajas con hasta diez personas a una Puerta Jurada que ya conozcas.']]}
};

/* Talento propio de cada vínculo; el resto del árbol de vínculo es común a todas las órdenes. */
const ORDENES = {
 corredor:{n:'Corredores del Viento',s:'Corredor del Viento',spren:'honorspren',p:['adh','gra'],pag:132,arbol:136,color:'#2b6cb8',
  fil:'Proteger a quien no puede protegerse.',vive:'Vuelan, pegan enemigos a las paredes y se plantan delante de los inocentes. Buscan el honor en lo que hacen, no en lo que dicen.',
  rec:['Agente: Espía','Cazador: Arquero','Enviado: Mentor','Guerrero: Duelista o Soldado','Líder: Campeón u Oficial'],esc:'el doble de tu nivel',
  u:['Enlace inverso','*','','i1','','Haces que un objeto atraiga hacia sí un tipo de cosas, como todas las flechas de una sala.']},
 custodio:{n:'Custodios de la Piedra',s:'Custodio de la Piedra',spren:'cumbrespren',p:['coh','ten'],pag:140,arbol:144,color:'#a86a1d',
  fil:'Estar ahí cuando te necesitan.',vive:'Los más fiables de los Radiantes. Dan un paso adelante cuando el resto retrocede, y disfrutan de un buen reto.',
  rec:['Cazador: Rastreador','Enviado: Mentor','Guerrero: cualquiera','Líder: Campeón u Oficial'],esc:'tu nivel',
  u:['Trabajo en equipo cohesivo','i','','i1 coh2 ten2','','Con Investidura, tu ventaja también ayuda al siguiente aliado, y nada te mueve ni te tumba.']},
 danzante:{n:'Danzantes del Filo',s:'Danzante del Filo',spren:'cultivacispren',p:['abr','pro'],pag:148,arbol:152,color:'#2f8a57',
  fil:'Recordar a los olvidados.',vive:'Se deslizan entre el caos curando a quien nadie mira. Prefieren servir a mandar, aunque pelean con una gracia temible.',
  rec:['Agente: Ladrón','Cazador: Rastreador','Enviado: cualquiera','Erudito: Cirujano','Líder: Campeón'],esc:'tu número de Ideal',
  u:['Gracia del Danzante del Filo','i','','i1 abr2 pro2','','Con Investidura, una reacción extra gratis para Esquivar o Evitar peligro.']},
 escultor:{n:'Escultores de Voluntad',s:'Escultor de Voluntad',spren:'lumispren',p:['coh','tpt'],pag:156,arbol:160,color:'#8a3fa0',
  fil:'Libertad para que cada cual elija.',vive:'Constructores y libertadores. Abren muros, rompen cadenas y levantan casas nuevas donde solo había escombros.',
  rec:['Enviado: Mentor','Erudito: Artifabriano o Cirujano','Guerrero: Soldado','Líder: cualquiera'],esc:'tu número de Ideal',
  u:['Cohesión espiritual','2','','i1','','Tantos aliados como tu Ideal quedan Resueltos, con +2 a Cognitiva y Espiritual al usarlo.']},
 nominador:{n:'Nominadores de lo Otro',s:'Nominador de lo Otro',spren:'tintaspren',p:['tfm','tpt'],pag:164,arbol:168,color:'#3b3f78',
  fil:'Llegar a ser lo que puedes ser.',vive:'Estudiosos exigentes consigo mismos, con un pie siempre en el Reino Cognitivo. Mejorar es su forma de cuidar a los demás.',
  rec:['Agente: Investigador','Enviado: Fiel o Mentor','Erudito: Cirujano o Estratega','Guerrero: Soldado','Líder: Oficial'],esc:'tu número de Ideal',
  u:['Sagacidad del Nominador de lo Otro','i','','i1 tfm2 tpt2','','Con Investidura, ventaja en reacciones, en Deducción y al mirar entre reinos.']},
 portador:{n:'Portadores del Polvo',s:'Portador del Polvo',spren:'cenizaspren',p:['abr','div'],pag:172,arbol:176,color:'#c23b22',
  fil:'Un gran poder pide una gran disciplina.',vive:'Desmontan cosas para entenderlas y se lanzan de cabeza al peligro. Su reto es dominar el fuego que llevan dentro.',
  rec:['Agente: Investigador o Ladrón','Cazador: cualquiera','Erudito: Artifabriano o Estratega'],esc:'tu número de Ideal',
  u:['Tormenta de polvo abrasadora','*','','i1','','Al moverte levantas una nube de polvo que hiere a los enemigos que quedan dentro.']},
 rompedor:{n:'Rompedores del Cielo',s:'Rompedor del Cielo',spren:'altospren',p:['div','gra'],pag:180,arbol:184,color:'#22506b',
  fil:'La ley, y la justicia que hay detrás.',vive:'Investigadores, jueces y agentes de la ley que patrullan desde el aire. Siguen un código aunque les cueste.',
  rec:['Agente: Espía o Investigador','Cazador: Arquero o Asesino','Enviado: Diplomático','Erudito: Estratega','Guerrero: Duelista'],esc:'tu número de Ideal',
  u:['Destrucción desorbitada','0','','i1','','Tras moverte volando, 1 de concentración te da una acción para usar División.']},
 tejedor:{n:'Tejedores de Luz',s:'Tejedor de Luz',spren:'crípticos',p:['ilu','tfm'],pag:188,arbol:192,color:'#b8327a',
  fil:'Decirse la verdad a uno mismo.',vive:'Artistas, espías y cuentacuentos. En lugar de juramentos, avanzan confesando verdades propias que preferirían callar.',
  rec:['Agente: cualquiera','Cazador: Asesino','Enviado: Diplomático','Erudito: Estratega','Líder: Político'],esc:'tu número de Ideal',
  u:['Ilusión física','2','Regeneración de heridas','i4','','Creas una ilusión con cuerpo, defensas y salud que pelea por ti.']},
 vigilante:{n:'Vigilantes de la Verdad',s:'Vigilante de la Verdad',spren:'brumaspren',p:['ilu','pro'],pag:196,arbol:200,color:'#13807a',
  fil:'Buscar la verdad y compartirla.',vive:'Curiosos, discretos y difíciles de engañar. Persiguen lo que otros prefieren tener enterrado y curan a quien encuentran por el camino.',
  rec:['Agente: Investigador o Ladrón','Enviado: Diplomático o Fiel','Erudito: cualquiera'],esc:'tu número de Ideal',
  u:['Sanación espiritual','*','','i1 ilu2 pro2','','En vez de curar salud, por 2 de Investidura devuelves concentración.']}
};
for (const o of Object.values(ORDENES)) {
  o.primer = `Primer Ideal (${o.s})`;
  const propio = o.u[0], tejedor = o.s==='Tejedor de Luz';
  o.vinculo = [
   ['Segundo Ideal','*','','n4 i1','','Al pronunciarlo quedas Empoderado, y Aumentar pasa a ser gratuito.'],
   ...(tejedor?[]:[o.u]),
   ['Tercer Ideal','*','Segundo Ideal','n8 i2','','Al pronunciarlo quedas Empoderado y tu spren se vuelve tu hoja esquirlada.'],
   ['Investido','i',tejedor?'':propio,tejedor?'i1':'','','Tu Investidura máxima sube en tu rango.',{inv:'rango'}],
   ['Cuarto Ideal','*','Tercer Ideal','n13 i3','','Al pronunciarlo quedas Empoderado y puedes manifestar una armadura esquirlada.'],
   ['Regeneración de heridas','*','Investido','','','Al Revitalizarte puedes curar lesiones gastando más Investidura.'],
   ['Vínculo estrechado','i','Tercer Ideal','i3','','Tu vínculo spren llega a 30 m y pedirle cosas cuesta menos.'],
   ['Adoptar escudero','*','Tercer Ideal','i3','',`Compartes tus potencias con escuderos: hasta ${o.esc}.`],
   ...(tejedor?[o.u]:[])];
}
