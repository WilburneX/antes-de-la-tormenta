/* Datos del juego: atributos, habilidades, culturas, equipo, estados, modelos rápidos. */
const ATR = {
 FUE:{n:'Fuerza',d:'Potencia y aguante. Da salud, carga y golpes contundentes.',f:'fis'},
 VEL:{n:'Velocidad',d:'Rapidez y destreza. Decide cuánto te mueves.',f:'fis'},
 INT:{n:'Intelecto',d:'Ingenio y memoria. Cada punto te da una pericia.',f:'cog'},
 VOL:{n:'Voluntad',d:'Determinación. Da concentración y mejor recuperación.',f:'cog'},
 DIS:{n:'Discernimiento',d:'Intuición y atención al mundo. Agudiza los sentidos.',f:'esp'},
 PRE:{n:'Presencia',d:'Carisma y porte. Abre puertas y mueve a la gente.',f:'esp'}
};
const FACETAS = {fis:{n:'Físico',color:'#a3203f'},cog:{n:'Cognitivo',color:'#2f5fa8'},esp:{n:'Espiritual',color:'#13807a'}};
const HAB = {
 agi:{n:'Agilidad',a:'VEL',d:'Equilibrio, acrobacias, apartarte a tiempo'},
 apes:{n:'Armamento pesado',a:'FUE',d:'Mandobles, martillos, arcos largos'},
 alig:{n:'Armamento ligero',a:'VEL',d:'Cuchillos, lanzas cortas, arcos cortos'},
 atl:{n:'Atletismo',a:'FUE',d:'Trepar, saltar, nadar, pelear sin armas'},
 hur:{n:'Hurto',a:'VEL',d:'Robar, abrir cerraduras, trucos de manos'},
 sig:{n:'Sigilo',a:'VEL',d:'Moverte sin que te vean ni te oigan'},
 ded:{n:'Deducción',a:'INT',d:'Atar cabos y resolver enigmas'},
 dis:{n:'Disciplina',a:'VOL',d:'Mantener la calma y el control'},
 int:{n:'Intimidación',a:'VOL',d:'Imponerte y amedrentar'},
 man:{n:'Manufactura',a:'INT',d:'Fabricar y reparar'},
 med:{n:'Medicina',a:'INT',d:'Curar heridas y diagnosticar'},
 sab:{n:'Saber',a:'INT',d:'Historia, ciencia, religión, cultura'},
 eng:{n:'Engaño',a:'PRE',d:'Mentir, disfrazarte, despistar'},
 lid:{n:'Liderazgo',a:'PRE',d:'Dirigir e inspirar a otros'},
 per:{n:'Percepción',a:'DIS',d:'Ver, oír y notar lo que pasa'},
 psp:{n:'Perspicacia',a:'DIS',d:'Leer intenciones y mentiras'},
 psn:{n:'Persuasión',a:'PRE',d:'Convencer y negociar'},
 sup:{n:'Supervivencia',a:'DIS',d:'Rastrear, orientarte, tratar con animales'}
};
const CULT = {
 Alezi:{z:'Alezkar',d:'El reino más poderoso y belicoso. Honor en la guerra, castas por color de ojos y duelos entre nobles.',i:['Ada','Dal','Ela','Har','Jan','Kal','Lar','Mer','Sel','Tar','Val','Yan'],f:['din','an','ina','eth','ar','ira','is','or']},
 Azishiana:{z:'Azir y su imperio',d:'Un imperio que funciona a base de leyes, exámenes y formularios. Túnicas de colores que dicen quién eres.',i:['Ade','Bax','Dal','Eto','Gan','Hau','Kun','Mal','Nin','Rau','Sig','Tig'],f:['zir','wa','sha','xi','kir','eka','tol','ima']},
 Herdaziana:{z:'Herdaz',d:'Familias enormes, buen humor y mucho cerdo. Uñas de cristal que sacan chispas. Todo el mundo es «primo».',i:['Alo','Du','Ero','Ha','Jo','Ku','Lu','Pa','Pi','Su','To','Yo'],f:['ro','nal','na','rio','nor','lio','ino','ran']},
 Iriali:{z:'Iri',d:'Gente de piel y pelo dorados que se cree en mitad de un larguísimo viaje entre mundos.',i:['By','Dri','Ilo','Im','Jys','La','Ly','My','Ra','Re','Sy','Yn'],f:['rle','n','ri','ral','te','lys','sna','llin']},
 Kharbranthiana:{z:'Kharbranth',d:'La Ciudad de las Campanas: la mayor biblioteca del mundo y hospitales gratuitos para todos.',i:['Ari','Bar','Dor','Har','Kin','Kor','Lar','Ler','Lor','Na','Sar','Tel'],f:['vian','anam','val','nith','tar','venth','vis','ena']},
 Natana:{z:'Nueva Natanan',d:'Restos de un gran imperio perdido, de piel azulada y pelo blanco, donde las tormentas pegan más fuerte.',i:['Ata','Ba','Cet','Far','Ge','Li','Lor','Na','Ora','Tali','Tso','Val'],f:['rel','lar','sa','rem','narat','tan','lina','nat']},
 Oyente:{z:'Llanuras Quebradas',solo:'cantora',d:'Cantores que eligieron ser libres. Guardan su historia en canciones y hablan con ritmos.',i:['Bre','El','Fen','Gro','Ista','Jar','Ke','Ko','Lu','Ni','Or','Ri'],f:['dol','dir','ral','mil','rin','nak','than','shai']},
 Reshi:{z:'Islas Reshi',d:'Islas vivas: algunas son grancaparazones que caminan por el mar. Discuten a gritos y se reconcilian pronto.',i:['A','Ca','Fa','Hai','Ile','Is','Je','Li','Nai','Ne','Ri','Ta'],f:['shi','vand','lsi','shan','lor','na','rsa','fta']},
 Shin:{z:'Shinovar',d:'Una tierra con hierba y tierra de verdad, tras las montañas. La piedra es sagrada y el guerrero, el último de la fila.',i:['Al','Eth','Gesh','La','Lor','Na','Sha','Szu','Ve','Ko'],f:['lo','sono','son','neth','seth','ma','lan','rin'],shin:1},
 Thayleña:{z:'Thaylenah',d:'Reino de islas, barcos y mercaderes. Cejas blancas larguísimas y los mejores fabriales del continente.',i:['Als','Bn','Brek','Caz','Cre','Dva','El','Kla','Mra','Pra','Tlk','Uv'],f:['trym','lath','mynv','merk','yn','lnm','zmn','dlvk']},
 Unkalaki:{z:'Picos Comecuernos',d:'Clanes que viven junto a lagos cálidos en cumbres heladas. Algunos ven spren que nadie más ve. Su nombre es un poema.',i:['Arlu','Hala','Ina','Kalo','Luau','Tha','Unla','Yamo'],f:['’nora','’tuka','’lanu','’rathi','’maio','’kelai'],largo:1},
 Veden:{z:'Jah Keved',d:'Vecinos y rivales de Alezkar: tradición, religión e intrigas de palacio.',i:['Ama','Ber','Cem','Dor','El','Ler','Rid','Shu','Var','Za'],f:['llan','vash','don','liva','naha','inda','vish','li']},
 Peregrina:{z:'Todas partes',d:'Creciste en los caminos: rutas, caravanas, cambio de esferas y saludos en diez idiomas.',i:['Bri','Cal','Do','Eri','Jo','Mar','Ni','Ro','Sa','Ven'],f:['na','der','ven','ka','ris','el','ta','nor']},
 'Alta sociedad':{z:'Salones y palacios',d:'Sabes comportarte entre nobles, y lo que esconde cada reverencia.'},
 'Vida militar':{z:'Cuarteles',d:'Rangos, guardias, rancho y órdenes. Te sientes en casa en un campamento.'},
 'Bajos fondos':{z:'Callejones',d:'Conoces la jerga, los precios y a quién no hay que mirar a los ojos.'}
};
const PERICIAS = {
 'De utilidad':['Cuidado de animales','Estrategia militar','Fabricar armaduras','Fabricar armas','Fabricar equipo','Historia','Ingeniería','Montar a caballo','Religión','Literatura','Navegación','Meteorología','Botánica','Música','Pintura'],
 'Culturales':Object.keys(CULT)
};
const A2='A dos manos', PR='Preparación rápida', MS='Mano secundaria', CC='Cuerpo a cuerpo';
/* [nombre, habilidad, daño, tipo, alcance, rasgos, rasgos de experto, precio] */
const ARMAS = [
 ['Arco corto','alig','1d6','laceración','24/96 m',A2,PR,80],
 ['Bastón','alig','1d6','golpe',CC,'Discreta, '+A2,'Defensiva',1],
 ['Cuchillo','alig','1d4','laceración',CC,'Discreta',MS+', Arrojadiza 6/18',8],
 ['Espada lateral','alig','1d6','laceración',CC,PR,MS,40],
 ['Espada ropera','alig','1d6','laceración',CC,PR,'Defensiva',100],
 ['Honda','alig','1d4','golpe','9/36 m','Discreta','Indirecta',2],
 ['Jabalina','alig','1d6','laceración',CC,'Arrojadiza 10/40','Indirecta',20],
 ['Lanza corta','alig','1d8','laceración',CC,A2,'A una mano',10],
 ['Maza','alig','1d6','golpe',CC,'','Inercia',20],
 ['Alabarda','apes','1d10','laceración',CC,A2,'Alcance +1,5 m',40],
 ['Arco largo','apes','1d6','laceración','45/180 m',A2,'Indirecta',100],
 ['Ballesta','apes','1d8','laceración','30/120 m','Cargada 1, '+A2,'Mortífera',200],
 ['Escudo','apes','1d4','golpe',CC,'Defensiva',MS,10],
 ['Espada larga','apes','1d8','laceración',CC,PR+', '+A2,'A una mano',60],
 ['Hacha','apes','1d6','laceración',CC,'Arrojadiza 6/18',MS,20],
 ['Lanza larga','apes','1d8','laceración',CC+' +1,5 m',A2,'Defensiva',15],
 ['Mandoble','apes','1d10','laceración',CC,A2,'Mortífera',200],
 ['Martillo','apes','1d10','golpe',CC,A2,'Inercia',40]
].map(a=>({n:a[0],h:a[1],dado:a[2],tipo:a[3],al:a[4],ras:a[5],exp:a[6],mc:a[7]}));
const LIGERAS = ARMAS.filter(a=>a.h==='alig').map(a=>a.n), TODAS = ARMAS.map(a=>a.n);
/* vol = Fuerza necesaria para no quedar Ralentizado; volx = con pericia */
const ARMADURAS = [
 {n:'Sin armadura',d:0,mc:0,ras:''},{n:'Uniforme',d:0,mc:40,ras:'Presentable',pre:1},
 {n:'Cuero',d:1,mc:60,ras:'Presentable con pericia'},{n:'Malla',d:2,mc:80,vol:3,volx:0,ras:'Voluminosa 3 (no con pericia)'},
 {n:'Coraza',d:2,mc:120,vol:3,ras:'Voluminosa 3, Presentable con pericia'},{n:'Placas y malla',d:3,mc:400,vol:4,volx:3,ras:'Voluminosa 4 (3 con pericia)'},
 {n:'Armadura completa',d:4,mc:1600,vol:5,ras:'Voluminosa 5'}
];
const KITS = {
 Académico:{d:'Libros, tinta y un poco de veneno, por si acaso.',armas:[['Cuchillo','Honda','Bastón']],armaduras:['Uniforme'],dado:'3d12',per:'Literatura',
  eq:['Mochila','Ropa común','Cálamo y frasco de tinta','10 hojas de papel','3 viales vacíos','Bloque de cera','Libro de referencia (tema a elegir)','1 dosis de veneno débil']},
 Artesano:{d:'Un oficio en las manos y botiquín a cuestas.',armas:[['Martillo',...LIGERAS]],armaduras:['Cuero'],dado:'4d8',
  eq:['Cofre','Ropa común','Suministros quirúrgicos','5 dosis de antiséptico suave','Cálamo y frasco de tinta','5 hojas de pergamino','5 velas','Pedernal y acero','3 botellas de cristal','Diapasón','Instrumento musical','Balanza']},
 Militar:{d:'Listo para marchar al amanecer.',armas:[TODAS,TODAS],armaduras:['Malla','Uniforme'],dado:'2d6',
  eq:['Mochila','Ropa común','Odre de agua','Pedernal y acero','Piedra de afilar','Manta','Raciones para 10 días']},
 Cortesano:{d:'Buena ropa, buen vino y alguien importante que responde por ti.',armas:[['Espada lateral','Espada ropera','Mandoble','Espada larga','Arco largo']],armaduras:['Sin armadura'],dado:'4d20',
  eq:['Botella de vino violeta','Ropa elegante'],con:'Patrocinador: tu casa noble (alojamiento y cierto nivel de vida)'},
 Prisionero:{d:'No tienes nada. Salvo algo brillante que ha empezado a seguirte.',armas:[],armaduras:['Sin armadura'],dado:'',
  eq:['Grilletes','Ropa raída'],con:'Un spren Radiante se ha fijado en ti. Al tomar su Primer Ideal, empiezas con dos hitos marcados',spren:1},
 'Bajos fondos':{d:'Todo lo necesario para entrar, y para salir corriendo.',armas:[LIGERAS,LIGERAS],armaduras:['Cuero'],dado:'1d20',
  eq:['Mochila','Ropa común','Botella de blanco comecuernos','Palanca','Ganzúa','15 m de cuerda','Pedernal y acero','Lámpara de aceite','Frasco de aceite','Comida callejera para 5 días']}
};
const TIENDA = [['Aceite (frasco)',1],['Anestésico (5 dosis)',75],['Antiséptico débil (5)',25],['Antiséptico potente (5)',50],['Balanza',20],['Cadena gruesa (3 m)',20],['Catalejo',500],['Cerradura y llave',50],['Comida callejera (1 día)',3],['Cuerda (15 m)',30],['Escalera (3 m)',5],['Espejo de mano',25],['Ganzúa',5],['Garfio de escalada',10],['Grilletes',10],['Instrumento musical',10],['Lámpara de aceite',20],['Linterna de esferas',20],['Lupa',5],['Manta',2],['Mochila',8],['Odre',1],['Pala',8],['Palanca',10],['Pedernal y acero',4],['Perfume',20],['Ración (1 día)',0.2],['Red de caza',4],['Ropa buena',50],['Ropa común',2],['Sistema de poleas',100],['Suministros quirúrgicos',20],['Tienda de campaña',10],['Tinta (vial)',40],['Tratamiento médico',10],['Veneno débil',20],['Veneno efectivo',50],['Vela',0.2]];
const ESTADOS = {
 Afligido:'Sufres daño al final de cada turno.',Agotado:'Penalización a todas tus pruebas; baja 1 por descanso largo.',Aturdido:'Dos acciones menos y sin reacciones.',
 Concentrado:'Lo que cuesta concentración te cuesta 1 menos.',Desorientado:'Sin reacciones y con los sentidos ofuscados.',Empoderado:'Ventaja en todo e Investidura al máximo cada turno.',
 Inconsciente:'No puedes moverte ni actuar.',Inmovilizado:'Tu movimiento es 0.',Mejorado:'Un atributo sube temporalmente.',Ralentizado:'Tu movimiento se reduce a la mitad.',
 Resuelto:'Tras fallar una prueba, puedes sacarle una Oportunidad.',Retenido:'No puedes moverte y tus pruebas se resienten.',Sorprendido:'Pierdes reacciones y una acción.',Tumbado:'En el suelo: lento y expuesto.'
};
const PROPOSITOS = ['Defender a quienes no pueden defenderse solos','Descubrir la verdad, cueste lo que cueste','Superar mis propios límites, siempre','Encontrar a los míos y cuidarlos','Que quien abusa de otros rinda cuentas','Salvar tantas vidas como pueda','Dejar algo que me sobreviva','Demostrar que valgo más que mi cuna'];
const OBSTACULOS = ['Un error del pasado que no me perdono','Un miedo concreto que vuelve cuando menos lo espero','Guardo rencores y salto a la primera','No creo merecer lo que consigo','No me fío de nadie, ni cuando debería','Me lanzo antes de pensar','Cargo con todo y no pido ayuda','El orgullo me cierra puertas'];
const METAS = ['Averiguar quién traicionó a mi unidad','Ganarme el apoyo de un patrocinador influyente','Aprender a fabricar un fabrial','Saldar la deuda de mi familia','Encontrar a alguien que desapareció','Conseguir un título por méritos propios','Volver a casa con la cabeza alta','Entender qué es la luz que me sigue'];

/* Modelos para la creación rápida: atr en orden FUE VEL INT VOL DIS PRE */
const MODELOS = {
 Investigador:{c:'agente',a:[0,2,3,2,3,2],h:{psp:1,ded:2,alig:1},t:'Haz que hablen',k:'Académico',ar:['Cuchillo'],p:['Historia','Bajos fondos','Literatura']},
 Espía:{c:'agente',a:[0,2,2,2,3,3],h:{eng:2,sig:1,alig:1},t:'Excusa plausible',k:'Bajos fondos',ar:['Cuchillo','Espada lateral'],p:['Alta sociedad','Cuchillo']},
 Ladrón:{c:'agente',a:[1,3,1,2,3,2],h:{hur:2,sig:1,alig:1},t:'Golpe bajo',k:'Bajos fondos',ar:['Cuchillo','Honda'],p:['Bajos fondos']},
 Arquero:{c:'cazador',a:[2,3,1,2,3,1],h:{alig:2,agi:1,sup:1},t:'Entrenamiento de combate',s:['Arco corto','Malla'],k:'Militar',ar:['Arco corto','Cuchillo'],p:['Cuidado de animales']},
 Asesino:{c:'cazador',a:[1,3,1,2,3,2],h:{per:1,sig:2,alig:1},t:'Filo asesino',k:'Bajos fondos',ar:['Cuchillo','Honda'],p:['Bajos fondos']},
 Rastreador:{c:'cazador',a:[2,2,2,2,3,1],h:{sup:2,sig:1,alig:1},t:'Trampa mortal',k:'Militar',ar:['Lanza corta','Arco corto'],p:['Cuidado de animales','Lanza corta']},
 Diplomático:{c:'enviado',a:[0,1,2,3,3,3],h:{psn:2,dis:1,psp:1},t:'Desafío inalterable',k:'Cortesano',ar:['Espada ropera'],p:['Alta sociedad','Historia']},
 Fiel:{c:'enviado',a:[1,1,2,3,2,3],h:{dis:1,sab:1,psn:2},t:'Galvanizar',k:'Académico',ar:['Bastón'],p:['Religión','Historia']},
 Mentor:{c:'enviado',a:[2,1,2,3,1,3],h:{lid:2,dis:1,apes:1},t:'Demostración práctica',k:'Militar',ar:['Lanza larga','Escudo'],p:['Vida militar','Estrategia militar']},
 Artifabriano:{c:'erudito',a:[1,2,3,2,2,2],h:{man:2,ded:1,alig:1},t:'Ingeniería eficiente',s:['Fabricar equipo'],il:['man','ded'],ip:'Navegación',k:'Artesano',ar:['Honda'],p:['Ingeniería','Fabricar armas','Historia']},
 Estratega:{c:'erudito',a:[1,1,3,3,2,2],h:{ded:2,sab:1,lid:1},t:'Planificar',il:['ded','dis'],ip:'Meteorología',k:'Académico',ar:['Bastón'],p:['Estrategia militar','Historia','Vida militar']},
 Cirujano:{c:'erudito',a:[0,2,3,2,3,2],h:{med:2,psp:1,alig:1},t:'Medicina de campo',il:['med','ded'],ip:'Botánica',k:'Artesano',ar:['Cuchillo'],p:['Literatura','Historia','Ingeniería']},
 Duelista:{c:'guerrero',a:[3,3,0,3,2,1],h:{alig:2,int:1,per:1},t:'Posición de fuego',k:'Militar',ar:['Espada ropera','Escudo'],p:[]},
 'Portador de esquirlada':{c:'guerrero',a:[3,2,0,3,2,2],h:{apes:2,atl:1,per:1},t:'Posición de la piedra',k:'Militar',ar:['Mandoble','Cuchillo'],p:[]},
 Soldado:{c:'guerrero',a:[3,2,1,3,2,1],h:{apes:2,dis:1,per:1},t:'Entrenamiento de combate',s:['Lanza larga','Malla'],k:'Militar',ar:['Lanza larga','Escudo'],p:['Escudo']},
 Campeón:{c:'lider',a:[3,1,0,3,2,3],h:{atl:2,apes:1,lid:1},t:'Intervención valiente',k:'Militar',ar:['Hacha','Escudo'],p:[]},
 Oficial:{c:'lider',a:[2,1,2,3,1,3],h:{lid:1,apes:1,psn:1,dis:1},t:'A través de la refriega',k:'Militar',ar:['Espada larga','Escudo'],p:['Vida militar','Estrategia militar']},
 Político:{c:'lider',a:[0,1,2,3,3,3],h:{eng:2,psn:1,lid:1},t:'Tácticas despiadadas',k:'Cortesano',ar:['Espada lateral'],p:['Alta sociedad','Historia']}
};
