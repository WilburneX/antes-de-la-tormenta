/* Test de personalidad. Cada respuesta: [texto, camino, orden, orden]. */
const PREGUNTAS = [
 {q:'La muralla de una alta tormenta asoma por el este. En el refugio no cabe todo el mundo. ¿Qué haces?',r:[
  ['Me quedo en la puerta hasta que entra el último. Aunque el último sea yo.','guerrero','corredor','custodio'],
  ['Organizo a la gente: niños y ancianos al fondo, los demás aguantando la puerta.','lider','custodio','escultor'],
  ['Conozco una grieta en la roca a cien pasos. Quien se fíe de mí, que corra.','cazador','portador','vigilante'],
  ['Calculo cuánta gente cabe de verdad si movemos los baúles.','erudito','nominador','portador']]},
 {q:'Encuentras una bolsa llena de esferas brillantes en mitad del mercado.',r:[
  ['Miro quién la busca con la mirada antes de decidir nada.','agente','tejedor','vigilante'],
  ['Se la llevo a la guardia. Lo que no es mío, no es mío.','guerrero','rompedor','corredor'],
  ['Pregunto por el dueño, y si no aparece, hay un orfanato aquí cerca.','enviado','danzante','escultor'],
  ['Sigo el rastro: el barro de la bolsa dice de dónde viene.','cazador','vigilante','rompedor']]},
 {q:'Tu grupo discute a gritos sobre qué camino tomar.',r:[
  ['Dejo que hablen todos y luego decido. Alguien tiene que hacerlo.','lider','rompedor','nominador'],
  ['Bajo la voz. Cuando uno habla bajito, los demás se callan para escuchar.','enviado','danzante','custodio'],
  ['Despliego el mapa y comparo tiempos, riesgos y suministros.','erudito','nominador','rompedor'],
  ['Cuando terminen, yo ya habré explorado los dos.','cazador','portador','escultor']]},
 {q:'¿Qué te quita el sueño?',r:[
  ['No haber llegado a tiempo cuando alguien me necesitaba.','guerrero','corredor','danzante'],
  ['Las cosas que he contado de mí y no son del todo ciertas.','agente','tejedor','tejedor'],
  ['Un problema que sé que tiene solución y no la encuentro.','erudito','vigilante','nominador'],
  ['La gente que depende de lo que yo decida mañana.','lider','custodio','corredor']]},
 {q:'Un guardia corrupto os cierra el paso.',r:[
  ['Le cuento una historia tan buena que acaba abriéndonos la puerta.','agente','tejedor','escultor'],
  ['Le recuerdo, con calma, qué juró cuando se puso ese uniforme.','enviado','rompedor','custodio'],
  ['Me planto delante. No hace falta decir mucho.','guerrero','portador','corredor'],
  ['Averiguo a quién responde y hablo con quien manda sobre él.','lider','rompedor','tejedor']]},
 {q:'En una biblioteca enorme, ¿dónde te encuentran al cabo de una hora?',r:[
  ['Con diez libros abiertos a la vez y tinta en los dedos.','erudito','nominador','vigilante'],
  ['En la sección a la que no se puede entrar.','agente','vigilante','portador'],
  ['Charlando con la persona que friega los suelos. Sabe más que nadie.','enviado','danzante','tejedor'],
  ['Fuera. Me ahogo entre cuatro paredes.','cazador','escultor','portador']]},
 {q:'Alguien que te hizo mucho daño está herido y te pide ayuda.',r:[
  ['Le ayudo. No se merece menos por ser quien es.','erudito','corredor','danzante'],
  ['Le ayudo, y después tendrá que responder por lo que hizo.','lider','rompedor','custodio'],
  ['Le escucho primero. Quiero entender por qué.','enviado','vigilante','escultor'],
  ['Le ayudo, pero no le quito el ojo de encima.','cazador','nominador','portador']]},
 {q:'¿Qué te gustaría que dijeran de ti?',r:[
  ['«Cuando todo se vino abajo, seguía en pie.»','guerrero','custodio','corredor'],
  ['«Nunca supe quién era en realidad, y aun así la echo de menos.»','agente','tejedor','vigilante'],
  ['«Me enseñó que podía hacerlo sin ayuda de nadie.»','enviado','escultor','nominador'],
  ['«Lo que construimos no existiría sin su empeño.»','lider','escultor','nominador']]},
 {q:'Cae en tus manos un artefacto antiguo que nadie entiende.',r:[
  ['Lo desmonto. Con cuidado. Más o menos.','erudito','portador','portador'],
  ['Pregunto quién más lo busca, y por qué.','agente','vigilante','rompedor'],
  ['Lo guardo bajo llave hasta saber si puede hacer daño.','guerrero','custodio','rompedor'],
  ['Vuelvo al lugar donde apareció y miro qué hay alrededor.','cazador','vigilante','nominador']]},
 {q:'¿Qué norma romperías sin dudar?',r:[
  ['Cualquiera que encadene a una persona.','lider','escultor','corredor'],
  ['La que obliga a callar a quien sufre.','enviado','danzante','vigilante'],
  ['Las normas son sugerencias mal redactadas.','agente','escultor','tejedor'],
  ['Ninguna a la ligera. Pero primero va mi gente.','guerrero','custodio','rompedor']]},
 {q:'Tienes un día libre. Entero. ¿Qué haces?',r:[
  ['Salgo antes del alba, sin rumbo, a ver qué hay al otro lado de esa cresta.','cazador','escultor','portador'],
  ['Entreno. Ayer se me resistió un movimiento.','guerrero','nominador','portador'],
  ['Pinto, toco o cuento historias hasta que se apaguen las esferas.','agente','tejedor','tejedor'],
  ['Reúno a los míos alrededor de una olla enorme.','lider','custodio','danzante']]},
 {q:'Una voz pequeña y luminosa te pregunta qué vale la pena prometer.',r:[
  ['Que no miraré hacia otro lado.','cazador','corredor','danzante'],
  ['Que mañana sabré un poco más que hoy.','erudito','nominador','vigilante'],
  ['Que nadie a mi cargo se quedará atrás.','lider','corredor','danzante'],
  ['Que recordaré los nombres que los demás olvidan.','enviado','danzante','tejedor']]}
];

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
