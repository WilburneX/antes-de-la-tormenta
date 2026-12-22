/* Test de personalidad, con situaciones de la vida normal. Cada respuesta: [texto, camino, orden, orden]. */
const PREGUNTAS = [
 {q:'Se va la luz en tu edificio y hay gente atrapada en el ascensor.',r:[
  ['Me quedo hablando con ellos hasta que salgan, tarde lo que tarde.','guerrero','corredor','custodio'],
  ['Reparto tareas: tú llama al técnico, tú busca linternas, tú avisa a los mayores.','lider','custodio','escultor'],
  ['Bajo a oscuras a buscar el cuadro de luces.','cazador','portador','vigilante'],
  ['Averiguo qué ha saltado exactamente antes de tocar nada.','erudito','nominador','portador']]},
 {q:'Te encuentras una cartera en un banco del parque.',r:[
  ['Me siento cerca, a ver quién vuelve con cara de susto.','agente','tejedor','vigilante'],
  ['La llevo a la policía tal cual está.','guerrero','rompedor','corredor'],
  ['Busco un teléfono dentro y llamo. Tiene que estar pasándolo fatal.','enviado','danzante','escultor'],
  ['Miro los tickets, deduzco dónde ha estado y voy para allá.','cazador','vigilante','rompedor']]},
 {q:'Sois ocho y nadie se decide sobre dónde cenar.',r:[
  ['Dejo que hablen un rato y luego elijo yo. Si no, no cenamos.','lider','rompedor','nominador'],
  ['Pregunto a quien todavía no ha dicho nada.','enviado','danzante','custodio'],
  ['Saco una lista con precios, opiniones y distancia.','erudito','nominador','rompedor'],
  ['Me voy adelantando a mirar si hay mesa en el de la esquina.','cazador','portador','escultor']]},
 {q:'Son las tres de la mañana y no puedes dormir. ¿Por qué?',r:[
  ['Creo que alguien cercano lo está pasando mal y no me lo ha dicho.','guerrero','corredor','danzante'],
  ['Hoy he dicho que estaba bien, y no era verdad.','agente','tejedor','tejedor'],
  ['Tengo un problema a medio resolver y la cabeza no para.','erudito','vigilante','nominador'],
  ['Mañana dependen de mí demasiadas cosas.','lider','custodio','corredor']]},
 {q:'Llegáis al hotel y han perdido vuestra reserva. «No puedo hacer nada», dice el recepcionista.',r:[
  ['Le cuento una historia tan buena que acaba encontrando habitación.','agente','tejedor','escultor'],
  ['Le enseño la confirmación y le explico, con calma, a qué se comprometieron.','enviado','rompedor','custodio'],
  ['No me muevo del mostrador hasta que haya una solución.','guerrero','portador','corredor'],
  ['Pido hablar con quien manda.','lider','rompedor','tejedor']]},
 {q:'Vas a una fiesta donde no conoces a casi nadie. ¿Dónde estás al cabo de una hora?',r:[
  ['Cotilleando la estantería, o hablando de un tema rarísimo con alguien.','erudito','nominador','vigilante'],
  ['Ya sé quién se lleva mal con quién.','agente','vigilante','portador'],
  ['En la cocina, con alguien que me está contando su vida.','enviado','danzante','tejedor'],
  ['En la terraza, tomando el aire. O camino de casa.','cazador','escultor','portador']]},
 {q:'Una persona que te hizo daño te escribe: necesita un favor importante.',r:[
  ['Se lo hago. Una cosa no quita la otra.','erudito','corredor','danzante'],
  ['Se lo hago, pero antes hablamos claro de lo que pasó.','lider','rompedor','custodio'],
  ['Quedo con ella. Quiero entender por qué hizo lo que hizo.','enviado','vigilante','escultor'],
  ['Se lo hago, pero guardando las distancias.','cazador','nominador','portador']]},
 {q:'¿Qué te gustaría que tus amigos dijeran de ti?',r:[
  ['«Siempre está cuando las cosas se tuercen.»','guerrero','custodio','corredor'],
  ['«Nunca sé por dónde me va a salir, y me encanta.»','agente','tejedor','vigilante'],
  ['«Me hizo creer que yo podía.»','enviado','escultor','nominador'],
  ['«Sin esta persona, no habría salido adelante.»','lider','escultor','nominador']]},
 {q:'La lavadora empieza a hacer un ruido horrible.',r:[
  ['La desmonto. Puede que me sobre algún tornillo.','erudito','portador','portador'],
  ['Pregunto por ahí quién la arregla bien y quién cobra de más.','agente','vigilante','rompedor'],
  ['La desenchufo y que nadie la toque hasta que sea seguro.','guerrero','custodio','rompedor'],
  ['Escucho, miro debajo y busco de dónde viene.','cazador','vigilante','nominador']]},
 {q:'En el trabajo o en clase ponen una norma que te parece injusta.',r:[
  ['Reúno a la gente y pedimos que la cambien.','lider','escultor','corredor'],
  ['Busco a la persona a la que más perjudica y le pregunto cómo está.','enviado','danzante','vigilante'],
  ['Me la salto con elegancia.','agente','escultor','tejedor'],
  ['La cumplo, pero si afecta a los míos, me planto.','guerrero','custodio','rompedor']]},
 {q:'Tienes un día libre entero. ¿Qué haces?',r:[
  ['Cojo la mochila y me voy a un sitio que no conozco.','cazador','escultor','portador'],
  ['Practico eso que todavía no me sale.','guerrero','nominador','portador'],
  ['Pinto, toco, escribo o me monto una película en la cabeza.','agente','tejedor','tejedor'],
  ['Organizo una comida con toda mi gente.','lider','custodio','danzante']]},
 {q:'Tienes que hacerte una promesa para el año que viene.',r:[
  ['No mirar hacia otro lado cuando vea algo que está mal.','cazador','corredor','danzante'],
  ['Aprender algo que hoy me viene grande.','erudito','nominador','vigilante'],
  ['Que nadie de los míos se sienta solo.','lider','corredor','danzante'],
  ['Llamar a la gente de la que me he ido olvidando.','enviado','danzante','tejedor']]}
];
/* Última pregunta, según el camino que va ganando: la respuesta decide la especialidad */
const ULTIMA = {
 Investigador:'Hago las preguntas que nadie más hace.',Espía:'Me adapto a cualquier ambiente. Nadie nota que no encajo.',Ladrón:'Si está cerrado, me entran más ganas de abrirlo.',
 Arquero:'Prefiero pensarlo bien y acertar a la primera.',Asesino:'Hablo poco. Cuando actúo, ya está hecho.',Rastreador:'Me entiendo mejor con los animales que con mucha gente.',
 Diplomático:'Sé poner de acuerdo a dos personas que no se soportan.',Fiel:'Hay algo en lo que creo de verdad, y se me nota.',Mentor:'Disfruto más enseñando que luciéndome.',
 Artifabriano:'Si no existe, lo construyo.',Estratega:'Siempre tengo un plan B. Y un plan C.',Cirujano:'En una emergencia, me vuelvo la persona más tranquila de la sala.',
 Duelista:'Me crezco en el cara a cara.','Portador de esquirlada':'Apunto alto. Si hay que soñar, que sea a lo grande.',Soldado:'Rindo más cuando tengo un equipo al lado.',
 Campeón:'Doy ejemplo poniéndome delante.',Oficial:'Se me da bien que cada cual haga lo que mejor sabe hacer.',Político:'Sé qué decir, a quién decírselo y en qué momento.'
};
/* Los seis caminos contados sin jerga, para quien no conoce el juego */
const COTIDIANO = {
 agente:'Eres de quienes encuentran la rendija. Observas, improvisas y sales de los líos con más estilo del que deberías.',
 cazador:'Vas a tu ritmo y te fijas en lo que otros pasan por alto. Prefieres moverte a dar vueltas a las cosas, y mejor si es al aire libre.',
 enviado:'La gente te cuenta cosas. Sabes escuchar y decir lo justo, y cuando te vas, el ambiente suele estar mejor que cuando llegaste.',
 erudito:'Necesitas entender cómo funcionan las cosas. Donde otros ven un problema, tú ves un rompecabezas con las piezas revueltas.',
 guerrero:'Cuando algo va mal, das un paso adelante. No hace falta que te lo pidan, y no te vas hasta que se arregla.',
 lider:'Acabas organizando los planes aunque no quieras. La gente te mira cuando hay que decidir, y sueles tener una respuesta.'
};

/* Roshar en cinco minutos. Texto propio, sin destripar las novelas. */
const ROSHAR = {
 claves:[
  ['Altas tormentas','Más o menos una vez por semana (que aquí tiene cinco días), un huracán capaz de lanzar rocas cruza el continente de este a oeste. Todo se ha adaptado a ellas: las casas dan la espalda al este, las plantas se esconden en su concha y los animales llevan caparazón.'],
  ['Luz tormentosa','La tormenta destruye, pero también carga las gemas de energía. Una gema infusa brilla durante días. Esa luz alumbra las casas y mueve máquinas y, según cuentan, en otro tiempo daba poderes.'],
  ['Esferas','El dinero son cuentas de cristal con una gema dentro. Si brilla, es buena. Si está opaca, el mercader te mirará mal. Un marco vale 5 chips; un broam, 4 marcos.'],
  ['Spren','Pequeños espíritus que aparecen cuando pasa algo: llamas, viento, miedo, alegría, dolor. Todo el mundo los ve a diario y casi nadie se pregunta qué son.'],
  ['Esquirladas','Espadas que atraviesan la piedra como si fuera agua y armaduras que hacen de una persona un ejército. Hay muy pocas. Se han librado guerras por una sola.'],
  ['Fabriales','Máquinas que funcionan con una gema, luz tormentosa y un spren atrapado dentro. Calientan, avisan del dolor o permiten escribir a distancia.']],
 glos:[
  ['Chull','Cangrejo del tamaño de un carro. Lento, terco y muy útil para tirar de cosas.'],
  ['Sabueso-hacha','El «perro» de Roshar, con caparazón y seis patas.'],
  ['Abismoide','Monstruo de los abismos de las Llanuras Quebradas. Para cazar uno hace falta un ejército.'],
  ['Ryshadio','Caballo enorme e inteligente que elige a su jinete, y no al revés.'],
  ['Cremlino','Bichillo con concha. Hay miles de tipos y están por todas partes.'],
  ['Crem','Barro que deja la tormenta. Se endurece como la piedra si no lo limpias.'],
  ['Rocabrote','Planta con cáscara que se cierra cuando hay tormenta. Algunas se comen.'],
  ['Ojos claros y ojos oscuros','En los reinos vorin, el color de los ojos decide si naces noble o plebeyo.'],
  ['Mano segura','La izquierda. Las mujeres vorin la llevan tapada en público.'],
  ['Fervoroso','Sacerdote vorin. Puede estudiar y ejercer cualquier oficio, sea hombre o mujer.'],
  ['Glifos','Dibujos con significado. Los hombres vorin no aprenden a leer, pero los glifos sí los reconocen.'],
  ['Parshmenios','Trabajadores callados de piel jaspeada a los que casi nadie presta atención.'],
  ['Moldear almas','Transformar una cosa en otra, como piedra en grano, con un artefacto sagrado.'],
  ['Radiantes Perdidos','Los caballeros que, según la leyenda, protegieron a la humanidad y un día la abandonaron.']],
 lunas:'Salas, violeta, sale primero. Le siguen Nomon, azul, y Mishim, verde.',
 heraldos:['Jezrien','Nale','Chana','Vedel','Pailiah','Shalash','Battar','Kalak','Taln','Ishar']
};
