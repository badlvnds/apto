// DELE B2 · version 4. Original texts by Apto, in the format of the Instituto Cervantes specifications.
lvlAdd('B2', 4, {
r: [
{type:'mc', title:'¿Trabajar cuatro días a la semana?',
 instr:'Lea el texto y responda a las preguntas (1-6). Seleccione la respuesta correcta (a, b o c).',
 text:`La idea de trabajar cuatro días a la semana cobrando lo mismo ha pasado en pocos años de ser una utopía a ocupar titulares en toda Europa. Varias empresas españolas, sobre todo del sector tecnológico y de servicios, ya la han puesto en marcha, y algunos gobiernos autonómicos han financiado programas piloto para estudiar sus efectos. Pero ¿funciona realmente?

Los primeros resultados son prometedores, aunque conviene leerlos con cautela. En la mayoría de las empresas que han participado en estos experimentos, la productividad se ha mantenido o incluso ha aumentado ligeramente, mientras que las bajas por enfermedad y el estrés de los trabajadores han disminuido. Muchas de ellas, de hecho, han decidido mantener el nuevo horario una vez terminada la prueba. También ha mejorado algo que preocupa a muchos directivos: la capacidad de atraer y retener talento, ya que los candidatos valoran cada vez más el tiempo libre por encima de otros beneficios.

Los defensores de la medida explican estos datos con un argumento sencillo: un trabajador descansado rinde más. Además, al disponer de menos tiempo, las empresas se ven obligadas a revisar su organización: se eliminan reuniones innecesarias, se reducen las interrupciones y se aprende a priorizar. «Descubrimos que una parte de nuestra jornada era puro hábito», reconoce la directora de una agencia de publicidad de Valencia que adoptó el modelo hace dos años.

Los críticos, sin embargo, señalan varias limitaciones. La primera es que las empresas que se ofrecen voluntariamente a participar suelen ser las que mejor preparadas están para el cambio, por lo que sus resultados no pueden extenderse sin más al conjunto de la economía. La segunda tiene que ver con el tipo de trabajo: en un hospital, en un supermercado o en una fábrica que funciona sin interrupción, reducir la jornada exige contratar a más personal, lo que supone un coste considerable que muchas pequeñas empresas no pueden asumir.

Existe además un riesgo que mencionan algunos sindicatos: que la semana de cuatro días se convierta en cuatro jornadas mucho más intensas, con la misma carga de trabajo comprimida en menos horas. En ese caso, advierten, el cansancio no desaparecería; simplemente cambiaría de día.

Con todo, el debate ha tenido un efecto que pocos discuten: ha obligado a empresas y trabajadores a preguntarse para qué sirve cada hora de trabajo. Puede que la semana de cuatro días no sea la solución para todos, pero difícilmente volveremos a pensar en el horario laboral como algo inamovible.`,
 qs:[
  {q:'Según el texto, la semana laboral de cuatro días…', o:['ya es obligatoria en algunas regiones.','se está probando en algunas empresas.','solo existe en el sector público.'], a:1, tip:'Varias empresas «ya la han puesto en marcha» y hay «programas piloto». No es obligatoria.'},
  {q:'En las empresas que han participado en los experimentos…', o:['la productividad ha bajado.','los trabajadores han sufrido más estrés.','muchas han mantenido el nuevo horario.'], a:2, tip:'«Muchas de ellas… han decidido mantener el nuevo horario».'},
  {q:'La directora de la agencia de Valencia reconoce que…', o:['parte del tiempo de trabajo no era realmente necesario.','el cambio fue muy difícil de organizar.','sus empleados trabajan ahora más horas.'], a:0, tip:'«Una parte de nuestra jornada era puro hábito».'},
  {q:'Una de las críticas es que las empresas participantes…', o:['no representan al conjunto de la economía.','ocultan sus resultados reales.','pertenecen todas al sector sanitario.'], a:0, tip:'Suelen ser las mejor preparadas, «por lo que sus resultados no pueden extenderse sin más».'},
  {q:'Algunos sindicatos temen que…', o:['se reduzcan los salarios.','el trabajo se concentre en menos horas.','las empresas contraten a menos personal.'], a:1, tip:'«La misma carga de trabajo comprimida en menos horas».'},
  {q:'Según la conclusión del texto, el debate…', o:['ha demostrado que la medida es perfecta.','ha hecho reflexionar sobre el uso del tiempo de trabajo.','ha perdido interés.'], a:1, tip:'«Ha obligado a empresas y trabajadores a preguntarse para qué sirve cada hora de trabajo».'}
 ]},
{type:'match', title:'Compartir piso después de los treinta',
 instr:'Lea los textos y relacione las preguntas (7-16) con los textos (A, B, C o D).',
 texts:[
  {t:'Alba, 34 años', b:`Comparto piso en Madrid, en el barrio de Chamberí, con dos chicas a las que no conocía de nada. Cuando me mudé aquí por trabajo, pagar sola un alquiler era impensable con mi sueldo, así que no tuve opción. Al principio me costó: después de años viviendo con mi pareja, volver a tener horarios para la cocina y el baño me parecía un retroceso. Con el tiempo he aprendido a verle el lado bueno. Mis compañeras se han convertido en mi familia en la ciudad. Eso sí, tenemos un calendario de limpieza en la nevera y lo cumplimos a rajatabla; si no, la convivencia sería imposible. Y una norma de oro: nada de invitados a dormir entre semana sin avisar antes al grupo.`},
  {t:'Gonzalo, 38 años', b:`Yo elegí compartir piso, no fue por necesidad. Tengo un buen trabajo y podría vivir solo, pero después de una separación descubrí que no soportaba llegar a una casa vacía. Ahora vivo con un amigo de la universidad y con su hermana, en un piso grande y antiguo cerca del Retiro, y es una de las mejores decisiones que he tomado. Cenamos juntos casi todas las noches y los fines de semana organizamos comidas con más gente. Mis padres no lo entienden y me preguntan a menudo cuándo voy a «sentar la cabeza», pero yo estoy encantado. Lo único que echo de menos es tener un despacho: teletrabajo dos días por semana y, a veces, tengo que hacer las videollamadas desde la cama.`},
  {t:'Natalia, 31 años', b:`He vivido en cuatro pisos compartidos en seis años, en Barcelona y en Valencia, y te puedo decir que la experiencia depende totalmente de con quién te toque. En uno de ellos, un compañero no pagaba nunca su parte de las facturas y acabé discutiendo con el casero por su culpa. En el actual, en cambio, todo funciona bien porque firmamos un acuerdo por escrito al entrar: quién paga qué, qué se comparte y qué no. Parece exagerado, pero evita muchos problemas. Incluimos hasta cosas como el uso de la lavadora o qué hacer si alguien quiere traer una mascota. Mi objetivo es comprarme un piso antes de los treinta y cinco, aunque con los precios actuales no sé si lo conseguiré.`},
  {t:'Rafael, 42 años', b:`Soy profesor interino y cada año me destinan a un instituto distinto, a veces en otra provincia. Comprar o alquilar algo para mí solo no tiene sentido, porque no sé dónde estaré el curso siguiente. Por eso alquilo habitaciones en pisos compartidos, casi siempre con estudiantes mucho más jóvenes que yo. Al principio me miraban como a un bicho raro, pero suelo acabar siendo el que les ayuda con los trámites, les explica cómo funciona la factura de la luz o les da consejos sobre los exámenes. A veces me agota tanta fiesta entre semana, lo reconozco, pero también me mantiene joven. Y he aprendido a cocinar para seis personas con muy poco dinero, una habilidad que no viene en ningún currículum.`}
 ],
 qs:[
  {q:'¿Quién comparte piso aunque podría permitirse vivir solo?', a:1, tip:'Gonzalo: «Yo elegí compartir piso, no fue por necesidad… podría vivir solo».'},
  {q:'¿Quién cambia de residencia por motivos laborales con frecuencia?', a:3, tip:'Rafael: «cada año me destinan a un instituto distinto».'},
  {q:'¿Quién tuvo un conflicto económico por culpa de otra persona?', a:2, tip:'Natalia: un compañero no pagaba las facturas y discutió con el casero.'},
  {q:'¿Quién vio al principio la experiencia como un paso atrás?', a:0, tip:'Alba: volver a tener horarios para la cocina y el baño «me parecía un retroceso».'},
  {q:'¿Quién no tiene un espacio adecuado para trabajar en casa?', a:1, tip:'Gonzalo: «echo de menos tener un despacho».'},
  {q:'¿Quién recomienda poner las normas por escrito?', a:2, tip:'Natalia: «firmamos un acuerdo por escrito al entrar».'},
  {q:'¿Quién vive con personas de una generación diferente?', a:3, tip:'Rafael vive «con estudiantes mucho más jóvenes».'},
  {q:'¿Quién considera a sus compañeras de piso como su familia?', a:0, tip:'Alba: «Mis compañeras se han convertido en mi familia en la ciudad».'},
  {q:'¿Quién tiene un objetivo relacionado con la vivienda que quizá no alcance?', a:2, tip:'Natalia quiere comprarse un piso, «aunque… no sé si lo conseguiré».'},
  {q:'¿Quién se queja a veces del ruido o la vida social de sus compañeros?', a:3, tip:'Rafael: «A veces me agota tanta fiesta entre semana».'}
 ]},
{type:'frag', title:'La música y el cerebro',
 instr:'Lea el texto, del que se han extraído seis fragmentos. A continuación, lea los ocho fragmentos propuestos (A-H) y decida en qué lugar del texto (17-22) hay que colocar cada uno. Hay dos fragmentos que no tiene que elegir.',
 text:`¿Por qué una canción puede hacernos llorar o ponernos de buen humor en cuestión de segundos? Durante mucho tiempo, la relación entre la música y las emociones fue un terreno reservado a filósofos y poetas. [1] Gracias a las técnicas de imagen cerebral, hoy podemos observar qué ocurre en nuestra cabeza cuando escuchamos una melodía.

Lo primero que llama la atención es que la música no activa una única zona del cerebro, sino muchas a la vez. [2] Y, al mismo tiempo, se activan las áreas relacionadas con el placer, las mismas que responden a la comida o a una buena noticia. Por eso escuchar nuestra canción favorita puede producir una sensación física de bienestar, e incluso ese escalofrío que muchas personas sienten en determinados momentos de una melodía.

La memoria también desempeña un papel importante. Seguramente usted recuerda la música que sonaba en algún momento especial de su vida. [3] Este vínculo es tan fuerte que algunas residencias de mayores utilizan la música con personas que padecen alzhéimer: hay pacientes que apenas reconocen a sus familiares, pero que son capaces de cantar enteras las canciones de su juventud.

Los investigadores se han preguntado también si aprender a tocar un instrumento tiene efectos en otras capacidades. [4] Los niños que reciben clases de música durante varios años obtienen, en algunas pruebas, mejores resultados en atención y memoria verbal. Sin embargo, los científicos advierten de que no está claro si es la música la que produce esa mejora o si influyen otros factores, como el nivel económico de las familias.

Lo que sí parece demostrado es el efecto de la música en el ejercicio físico. [5] Los atletas que escuchan música con un ritmo adecuado tienden a mantener el esfuerzo durante más tiempo y a percibir menos el cansancio.

En definitiva, la ciencia empieza a explicar algo que la humanidad sabe desde hace miles de años. [6] Quizá por eso no se conoce ninguna cultura en el mundo que no haya creado su propia música.`,
 frags:[
  'Unas regiones procesan el ritmo, otras la melodía y otras la letra de la canción.',
  'Basta con escucharla de nuevo para que vuelvan las imágenes, los olores e incluso las emociones de aquel día.',
  'La música no es un simple entretenimiento, sino una parte esencial de lo que somos.',
  'En las últimas décadas, sin embargo, la neurociencia ha empezado a estudiarla con rigor.',
  'Los resultados, por ahora, son interesantes pero no definitivos.',
  'Correr o pedalear con música resulta, para muchas personas, menos pesado.',
  'Por eso los músicos profesionales nunca escuchan música mientras trabajan.',
  'La música clásica, en concreto, es la única que produce estos efectos.'
 ],
 ans:[3,0,1,4,5,2],
 tips:[
  'Contraste entre el pasado (filósofos y poetas) y el presente: «sin embargo, la neurociencia…». La frase siguiente habla de técnicas de imagen cerebral.',
  '«Muchas zonas a la vez»: A las enumera (ritmo, melodía, letra) y la frase siguiente añade «al mismo tiempo» otra.',
  'Tras recordar la música de un momento especial, B explica qué pasa al volver a oírla.',
  'Ante la pregunta de si aprender un instrumento tiene efectos, E adelanta que los resultados no son definitivos, como se explica después.',
  'Efecto en el ejercicio: F lo presenta y la frase siguiente lo concreta con los atletas.',
  'Conclusión general: la música como parte esencial del ser humano. G y H no tienen apoyo (H contradice el texto).'
 ]},
{type:'cloze', title:'Rosalía de Castro',
 instr:'Lea el texto y rellene los huecos (23-36) con la opción correcta (a, b o c).',
 text:`Rosalía de Castro nació en Santiago de Compostela en 1837. Su infancia no fue fácil: era hija de una joven de familia hidalga y de un sacerdote, una situación que en la época se consideraba un escándalo, [1] fue registrada como hija de padres desconocidos. Pasó sus primeros años al cuidado de unas tías en una aldea, donde aprendió el gallego que más tarde convertiría en su lengua literaria.

Ya en su adolescencia mostró una gran afición por la poesía y la música. Con poco más de veinte años se trasladó a Madrid, [2] conoció al historiador Manuel Murguía, con quien se casó en 1858. Su marido, gran defensor de la cultura gallega, la animó a publicar y a escribir en la lengua de su tierra, algo [3] entonces muy pocos se atrevían a hacer.

En 1863 apareció «Cantares gallegos», un libro escrito íntegramente en gallego que [4] un enorme éxito. En él, Rosalía recogía la vida, las costumbres y las penas del pueblo gallego, especialmente de las mujeres que se quedaban solas [5] los hombres emigraban a América. Hoy se considera la obra que inició el llamado «Rexurdimento», el renacimiento de la literatura en gallego. No es casualidad [6] el Día de las Letras Gallegas se celebre cada 17 de mayo, fecha de la dedicatoria de aquel libro.

Su vida, sin embargo, estuvo marcada por las dificultades económicas, la enfermedad y la muerte de algunos de sus hijos. Esa tristeza se refleja en sus obras posteriores, [7] destaca «En las orillas del Sar», escrita en castellano y considerada una de las cumbres de la poesía española del siglo XIX. En ella aparecen temas como la soledad, el paso del tiempo y una melancolía que los gallegos llaman «saudade».

Durante mucho tiempo, la crítica la presentó como una poeta sencilla y sentimental, una imagen [8] hoy la mayoría de los especialistas considera injusta. Sus textos contienen, además, una clara denuncia de la situación de las mujeres, [9] la sociedad de su tiempo negaba casi todo tipo de libertad. En uno de sus escritos llegó a quejarse de que una mujer escritora fuera vista con desconfianza [10] el simple hecho de serlo.

Rosalía murió en Padrón en 1885, a los cuarenta y ocho años. Sus restos descansan hoy en el Panteón de Gallegos Ilustres, en Santiago. [11] su obra tardó en ser valorada fuera de Galicia, actualmente se la considera, junto a Bécquer, una de las precursoras de la poesía moderna en lengua española. Si [12] vivido más años, probablemente habría escrito mucho más; aun así, su legado es inmenso. Muchos poetas posteriores reconocieron su influencia, y su nombre aparece hoy en calles, colegios y premios de toda España. Pocas figuras literarias han conseguido que un pueblo entero [13] identifique tanto con sus versos, y es difícil encontrar a un gallego que no [14] de memoria algún poema suyo.`,
 opts:[['por lo que','para que','con tal de que'],['donde','cuando','que'],['que','lo que','cual'],['tuvo','tenía','tuviera'],['cuando','aunque','para que'],['que','de que','porque'],['entre las que','con las que','por las que'],['que','la que','cual'],['a las que','que','las cuales'],['por','para','con'],['Aunque','Como','Sin embargo'],['hubiera','habría','había'],['se','le','lo'],['sepa','sabe','supiera']],
 ans:[0,0,0,0,0,0,0,0,0,0,0,0,0,0],
 tips:[
  'Consecuencia: «una situación que se consideraba un escándalo, por lo que fue registrada…». «Para que» y «con tal de que» expresan finalidad y condición.',
  'Lugar: «se trasladó a Madrid, donde conoció…».',
  '«Algo que muy pocos se atrevían a hacer»: «algo» + relativo «que». «Lo que» ya incluye el antecedente.',
  'Hecho puntual del pasado: «tuvo un enorme éxito».',
  '«Se quedaban solas cuando los hombres emigraban»: momento habitual del pasado. «Aunque» y «para que» no tienen sentido aquí.',
  '«No es casualidad que» + subjuntivo («se celebre»). «De que» o «porque» no encajan con esta expresión.',
  '«Sus obras posteriores, entre las que destaca…»: se elige una dentro de un grupo. «Con las que» y «por las que» no expresan esa idea.',
  '«Una imagen que la mayoría considera injusta»: relativo especificativo. «La que» exigiría otro contexto y «cual» necesita artículo.',
  '«Las mujeres, a las que la sociedad negaba…»: «negar algo a alguien» → preposición «a».',
  'Causa: «por el simple hecho de serlo».',
  'Concesión al inicio: «Aunque su obra tardó en ser valorada, actualmente se la considera…».',
  'En la condición irreal del pasado se usa el pluscuamperfecto de subjuntivo: «si hubiera vivido».',
  'Verbo pronominal «identificarse con»: «que un pueblo se identifique».',
  'Antecedente negado o inexistente («no hay un gallego que…») → subjuntivo presente: «que no sepa».'
 ]}
],
a: [
{type:'amc', title:'Conversaciones breves',
 instr:'Va a escuchar seis conversaciones breves. Escuchará cada conversación dos veces. Después debe contestar a las preguntas (1-6). Seleccione la opción correcta (a, b o c).',
 items:[
  {lines:[{s:'f',t:'¿Te has enterado? Han cancelado el vuelo de las ocho a Lisboa por la niebla.'},{s:'m',t:'Sí, me ha llegado un mensaje. Me han ofrecido el de las tres de la tarde o devolverme el dinero. Voy a coger el de la tarde, porque la reunión es mañana a las diez y llego de sobra.'}],
   q:'¿Qué va a hacer el hombre?', o:['Pedir que le devuelvan el dinero.','Viajar más tarde ese mismo día.','Cambiar la reunión a otro día.'], a:1, tip:'«Voy a coger el de la tarde».'},
  {lines:[{s:'m',t:'Mamá, ¿puedo ir a la excursión del instituto a Granada? Cuesta ciento veinte euros.'},{s:'f',t:'Me parece bien que vayas, pero es mucho dinero. Te pago la mitad y la otra mitad la pones tú, con lo que has ahorrado dando clases particulares.'}],
   q:'¿Quién va a pagar la excursión?', o:['La madre, completa.','El hijo, completa.','Los dos, a partes iguales.'], a:2, tip:'«Te pago la mitad y la otra mitad la pones tú».'},
  {lines:[{s:'f',t:'Quería pedir cita con la doctora Ruiz, por favor.'},{s:'m',t:'La doctora Ruiz está de vacaciones hasta el día veinte. Si es urgente, puedo darle cita mañana con el doctor Alonso, que la sustituye. Si no, le doy para la semana que viene con ella.'},{s:'f',t:'No es urgente. Prefiero esperar a la doctora.'}],
   q:'¿Con quién tendrá cita la mujer?', o:['Con el doctor Alonso, mañana.','Con la doctora Ruiz, después de sus vacaciones.','Con ninguno de los dos.'], a:1, tip:'«No es urgente. Prefiero esperar a la doctora».'},
  {lines:[{s:'m',t:'¿Qué tal tu nuevo piso?'},{s:'f',t:'Es luminoso y está muy bien comunicado, pero los vecinos de arriba tienen tres niños y hacen un ruido increíble. Estoy pensando en hablar con ellos, a ver si se puede hacer algo, porque así no hay quien duerma.'}],
   q:'¿Qué le molesta a la mujer de su piso?', o:['La falta de luz.','El ruido de los vecinos.','Que está mal comunicado.'], a:1, tip:'«Los vecinos de arriba… hacen un ruido increíble».'},
  {lines:[{s:'f',t:'¿Por qué no vienes a la clase de yoga conmigo?'},{s:'m',t:'Lo intenté el año pasado y me aburría muchísimo. Yo necesito algo más dinámico. Me he apuntado a un club de escalada que abre los martes y los jueves, y la primera clase es gratis.'}],
   q:'¿Qué actividad va a hacer el hombre?', o:['Yoga.','Escalada.','Ninguna, se aburre con el deporte.'], a:1, tip:'«Me he apuntado a un club de escalada».'},
  {lines:[{s:'m',t:'He visto que el restaurante de la esquina ha cerrado.'},{s:'f',t:'Sí, pero no por falta de clientes, que siempre estaba lleno. Los dueños se jubilan y ninguno de sus hijos quiere seguir con el negocio. Una pena, porque la tortilla era la mejor del barrio.'}],
   q:'¿Por qué ha cerrado el restaurante?', o:['Porque tenía pocos clientes.','Porque los dueños se retiran.','Porque los hijos lo han vendido.'], a:1, tip:'«Los dueños se jubilan y ninguno de sus hijos quiere seguir».'}
 ]},
{type:'awho', title:'Vacaciones con amigos',
 instr:'Va a escuchar una conversación entre dos amigos, Irene y Sergio. La escuchará dos veces. Después debe decidir si los enunciados (7-12) se refieren a Irene (A), a Sergio (B) o a ninguno de los dos (C).',
 names:['Irene','Sergio'],
 lines:[
  {s:'m',t:'Irene, ¿has pensado algo para las vacaciones de agosto? Los demás quieren alquilar una casa entre todos.'},
  {s:'f',t:'Sí, me lo dijo Paula. A mí me apetece mucho, pero no quiero ir a la playa otra vez. Llevo tres veranos seguidos en la costa y estoy cansada del calor y de la gente.'},
  {s:'m',t:'Pues a mí la playa me encanta. Pero vale, podemos buscar algo en la montaña. ¿Qué te parece Asturias o Cantabria? Allí hay playa y montaña a la vez.'},
  {s:'f',t:'¡Perfecto! Así contentamos a todos. Yo estuve en los Picos de Europa hace años y es precioso. Me encantaría hacer alguna ruta a pie.'},
  {s:'m',t:'Yo no he estado nunca, así que me apunto. Eso sí, el tema del dinero hay que hablarlo bien. El año pasado, con el grupo de la oficina, acabamos discutiendo porque unos gastaban mucho más que otros.'},
  {s:'f',t:'Podemos hacer un bote común para la comida y la casa, y el resto que lo pague cada uno.'},
  {s:'m',t:'Buena idea. ¿Y cómo vamos? Yo no tengo coche.'},
  {s:'f',t:'Yo sí, pero solo caben cuatro personas. Si somos seis, habría que alquilar otro o que alguien vaya en tren.'},
  {s:'m',t:'Yo puedo ir en tren, no me importa. Además, me mareo en los viajes largos en coche.'},
  {s:'f',t:'Vale. Oye, ¿y quién se encarga de buscar la casa? Yo este mes estoy desbordada de trabajo.'},
  {s:'m',t:'Ya me encargo yo. Tengo más tiempo libre y me gusta organizar estas cosas. Te mando varias opciones esta semana.'},
  {s:'f',t:'Genial. Gracias, Sergio. Y busca algo con jardín, que así podemos cenar fuera por las noches.'}
 ],
 qs:[
  {q:'No quiere pasar las vacaciones en la costa otra vez.', a:0, tip:'Irene: «no quiero ir a la playa otra vez».'},
  {q:'Ya conoce la zona que proponen.', a:0, tip:'Irene: «Yo estuve en los Picos de Europa hace años». Sergio no ha estado nunca.'},
  {q:'Tuvo problemas por el dinero en un viaje anterior.', a:1, tip:'Sergio: «acabamos discutiendo porque unos gastaban mucho más que otros».'},
  {q:'Va a llevar su coche.', a:0, tip:'Irene tiene coche; Sergio no.'},
  {q:'Prefiere no viajar mucho tiempo en coche.', a:1, tip:'Sergio: «me mareo en los viajes largos en coche».'},
  {q:'Ha reservado ya el alojamiento.', a:2, tip:'Nadie lo ha reservado: Sergio mandará opciones esta semana.'}
 ]},
{type:'along', title:'Entrevista en la radio',
 instr:'Va a escuchar una entrevista radiofónica a un apicultor. La escuchará dos veces. Después debe contestar a las preguntas (13-18). Seleccione la respuesta correcta (a, b o c).',
 intro:'Entrevista a Manuel Ortega, apicultor y divulgador.',
 lines:[
  {s:'f',t:'Manuel, usted lleva treinta años cuidando abejas. ¿Cómo empezó?'},
  {s:'m',t:'Por casualidad. Mi abuelo tenía unas colmenas en el pueblo y, cuando murió, nadie quería ocuparse de ellas. Yo trabajaba en un banco y no sabía nada del tema, pero me dio pena perderlas. Empecé a leer, a preguntar a otros apicultores… y acabé dejando el banco. Al principio mi familia pensó que era una locura, porque ganaba mucho menos, pero nunca me he arrepentido. Hoy tengo más de doscientas colmenas y doy cursos para quien quiera empezar.'},
  {s:'f',t:'Se habla mucho del declive de las abejas. ¿Es tan grave como dicen?'},
  {s:'m',t:'Es un problema serio, sí. En muchas zonas de Europa las colonias de abejas han disminuido de forma preocupante. Las causas son varias: el uso de ciertos pesticidas, la pérdida de flores silvestres por los monocultivos, algunos parásitos y, cada vez más, el cambio climático, que altera los ciclos de floración.'},
  {s:'f',t:'¿Por qué debería preocuparnos a quienes no comemos miel?'},
  {s:'m',t:'Porque la miel es lo de menos. Las abejas, junto con otros insectos, polinizan una gran parte de los cultivos que comemos: frutas, verduras, frutos secos… Sin polinizadores, muchos alimentos serían mucho más escasos y caros. Es decir, no estamos hablando solo de un insecto, sino de nuestra alimentación. Y no solo de la nuestra: también de la de muchos animales que dependen de esas plantas.'},
  {s:'f',t:'Últimamente se ven colmenas en azoteas de ciudades. ¿Qué opina de la apicultura urbana?'},
  {s:'m',t:'Tiene un valor educativo enorme, porque acerca las abejas a la gente. Pero hay que tener cuidado: si se instalan demasiadas colmenas en una ciudad sin suficientes flores, las abejas domésticas compiten con las abejas silvestres por el alimento. A veces, lo más útil no es poner una colmena, sino plantar flores.'},
  {s:'f',t:'¿Qué puede hacer un ciudadano para ayudar?'},
  {s:'m',t:'Muchas cosas sencillas. Tener en el balcón plantas con flores, mejor si son autóctonas, como el romero o la lavanda. No usar insecticidas en el jardín. Y comprar miel local, de apicultores de la zona, porque así se mantiene esta actividad en el medio rural. Ah, y otra cosa: si ven un enjambre, no lo maten; llamen a los bomberos o a una asociación de apicultores, que vendrán a recogerlo.'},
  {s:'f',t:'Para terminar, ¿qué le han enseñado las abejas en estos treinta años?'},
  {s:'m',t:'Paciencia. Y que el trabajo en equipo funciona. Cada abeja hace una tarea pequeña, pero juntas consiguen algo extraordinario.'},
  {s:'f',t:'Muchas gracias, Manuel.'}
 ],
 qs:[
  {q:'Manuel empezó en la apicultura porque…', o:['siempre había querido ser apicultor.','no quería que se perdieran las colmenas de su abuelo.','lo despidieron del banco.'], a:1, tip:'«Me dio pena perderlas»; dejó el banco después, por decisión propia.'},
  {q:'Entre las causas del declive de las abejas, Manuel NO menciona…', o:['los pesticidas.','la contaminación del agua.','el cambio climático.'], a:1, tip:'Menciona pesticidas, monocultivos, parásitos y cambio climático, pero no el agua.'},
  {q:'Según Manuel, el problema de las abejas nos afecta porque…', o:['la miel es un alimento básico.','muchos cultivos dependen de la polinización.','las abejas son peligrosas en las ciudades.'], a:1, tip:'«La miel es lo de menos»: polinizan gran parte de lo que comemos.'},
  {q:'Sobre la apicultura urbana, opina que…', o:['es la mejor solución al problema.','puede perjudicar a las abejas silvestres si se exagera.','debería prohibirse.'], a:1, tip:'Demasiadas colmenas sin flores hacen que las domésticas compitan con las silvestres.'},
  {q:'Entre sus consejos al ciudadano está…', o:['comprar miel de la zona.','instalar una colmena en casa.','tener plantas exóticas.'], a:0, tip:'«Comprar miel local». Las plantas, mejor autóctonas.'},
  {q:'Si alguien encuentra un enjambre, Manuel recomienda…', o:['eliminarlo con insecticida.','avisar a profesionales.','dejarlo tranquilo y no hacer nada.'], a:1, tip:'«Llamen a los bomberos o a una asociación de apicultores».'}
 ]},
{type:'amatch', title:'Vivir en el extranjero',
 instr:'Va a escuchar a seis personas que hablan de su experiencia viviendo en otro país. Escuchará a cada persona dos veces. Seleccione el enunciado (A-I) que corresponde al tema del que habla cada persona (19-24). Hay nueve enunciados, pero debe seleccionar solamente seis.',
 stmts:['Le sorprendieron los horarios de las comidas.','Echaba de menos el clima de su tierra.','El idioma fue su mayor dificultad.','Tuvo problemas con los trámites administrativos.','Encontró pareja en el nuevo país.','Volvió antes de lo previsto.','Sus hijos se adaptaron mejor que él o ella.','Cambió su forma de entender el trabajo.','Hizo amigos sobre todo entre otros extranjeros.'],
 items:[
  {lines:[{s:'f',t:'Me mudé a Noruega por trabajo y lo que peor llevé fue la oscuridad del invierno. Hay semanas en que apenas ves el sol, y yo, que soy de Cádiz, lo pasaba fatal. En verano, en cambio, era maravilloso, pero se me hacía muy corto, y nunca me acostumbré.'}]},
  {lines:[{s:'m',t:'Viví dos años en Alemania. Llevaba unos meses estudiando alemán antes de ir y creía que me defendería, pero el primer día no entendía nada. En el trabajo hablábamos inglés, así que me costó muchísimo avanzar. Al final del segundo año, por fin, podía mantener una conversación sin traducir mentalmente.'}]},
  {lines:[{s:'f',t:'Nos fuimos a Canadá con los niños pequeños. Yo estuve meses sintiéndome perdida, pero ellos en tres semanas ya tenían amigos en el colegio y hablaban inglés mejor que yo. Ahora soy yo la que les pregunta cómo se dice algo, y se ríen de mi acento.'}]},
  {lines:[{s:'m',t:'Pensaba quedarme cinco años en Londres, pero al año y medio regresé. El alquiler se comía casi todo mi sueldo y mi madre se puso enferma. No me arrepiento de haber ido, pero tampoco de haber vuelto. Fue lo que tenía que hacer.'}]},
  {lines:[{s:'f',t:'En Japón aprendí a trabajar de otra manera. Allí todo se planifica con muchísimo detalle y se respeta muchísimo el trabajo de los demás. Al volver a España me costó readaptarme, y desde entonces organizo mi equipo de forma muy distinta, con menos improvisación.'}]},
  {lines:[{s:'m',t:'En Holanda me costó mucho entrar en los grupos locales; la gente era amable, pero muy reservada. Al final, mis mejores amigos allí eran un italiano, una brasileña y un chico de Corea. Supongo que nos unía estar lejos de casa y entender lo que sentíamos.'}]}
 ],
 ans:[1,2,6,5,7,8],
 tips:['Lo pasaba fatal por la oscuridad: echaba de menos el sol de Cádiz.','«El primer día no entendía nada… me costó muchísimo avanzar» con el alemán.','«Ellos… hablaban inglés mejor que yo».','Iba a estar cinco años y volvió al año y medio.','«Aprendí a trabajar de otra manera… organizo mi equipo de forma muy distinta».','Sus amigos eran un italiano, una brasileña y un coreano.']},
{type:'along', title:'Una conferencia',
 instr:'Va a escuchar parte de una conferencia sobre el flamenco. La escuchará dos veces. Después debe contestar a las preguntas (25-30). Seleccione la respuesta correcta (a, b o c).',
 lines:[
  {s:'m',t:'Buenas tardes. Cuando se habla de España en el extranjero, pocas imágenes son tan reconocibles como la de una bailaora de flamenco. Sin embargo, detrás de esa imagen, a menudo convertida en un tópico turístico, hay un arte muy complejo y con una historia apasionante.'},
  {s:'m',t:'El flamenco nació en Andalucía, aunque es difícil fijar una fecha exacta. Las primeras referencias escritas son del siglo dieciocho, pero sus raíces son mucho más antiguas. En su origen confluyen tradiciones muy diversas: la música popular andaluza, la herencia árabe y judía y, de forma decisiva, la aportación del pueblo gitano, que convivió durante siglos en las mismas regiones.'},
  {s:'m',t:'Es importante recordar que el flamenco no es solo baile. Tiene tres elementos fundamentales: el cante, el toque, es decir, la guitarra, y el baile. Para muchos especialistas, el cante es el corazón del flamenco, porque es donde se expresan las emociones más profundas: el dolor, la pena, pero también la alegría y la fiesta. A estos tres elementos hay que sumar las palmas y el jaleo, los gritos de ánimo del público y de los propios artistas, que forman parte de la música tanto como la guitarra.'},
  {s:'m',t:'Durante mucho tiempo, el flamenco se transmitió de forma oral, dentro de las familias y en reuniones privadas. En el siglo diecinueve aparecieron los cafés cantantes, locales donde el público pagaba por ver actuaciones, y eso supuso su profesionalización. Más tarde, en el siglo veinte, llegaron las grabaciones, la radio y los grandes espectáculos en teatros de todo el mundo.'},
  {s:'m',t:'En 2010, la UNESCO lo declaró Patrimonio Cultural Inmaterial de la Humanidad. Este reconocimiento, que celebraron artistas de todas las generaciones, ayudó a que se valorara más dentro de España, donde durante décadas había sido visto por una parte de la sociedad con cierto desprecio, como algo marginal o folclórico.'},
  {s:'m',t:'Hoy el flamenco vive un momento muy creativo. Muchos artistas jóvenes lo mezclan con el pop, el jazz o la música electrónica, algo que provoca debates entre los puristas, que temen que se pierda su esencia, y quienes creen que la tradición solo sobrevive si se renueva. Yo, personalmente, pienso que el flamenco siempre ha sido mestizo: nació de la mezcla, y mezclarse es, en cierto modo, su forma natural de seguir vivo.'},
  {s:'m',t:'En la segunda parte de la conferencia escucharemos algunos ejemplos de los distintos palos del flamenco, como las soleares, las bulerías o las alegrías.'}
 ],
 qs:[
  {q:'Según el conferenciante, la imagen habitual del flamenco en el extranjero…', o:['refleja toda su complejidad.','es a menudo un tópico.','es completamente falsa.'], a:1, tip:'Una imagen «a menudo convertida en un tópico turístico».'},
  {q:'Sobre el origen del flamenco, dice que…', o:['tiene una fecha de nacimiento conocida.','combina varias tradiciones culturales.','procede únicamente del pueblo gitano.'], a:1, tip:'«Confluyen tradiciones muy diversas». La aportación gitana fue decisiva, pero no la única.'},
  {q:'Para muchos especialistas, el elemento central del flamenco es…', o:['el baile.','la guitarra.','el cante.'], a:2, tip:'«El cante es el corazón del flamenco».'},
  {q:'Los cafés cantantes del siglo XIX…', o:['hicieron del flamenco una profesión.','prohibieron el flamenco en público.','fueron los primeros en grabar discos.'], a:0, tip:'«Eso supuso su profesionalización». Las grabaciones llegaron en el siglo XX.'},
  {q:'El reconocimiento de la UNESCO…', o:['no tuvo efectos dentro de España.','mejoró la valoración del flamenco en España.','convirtió el flamenco en algo marginal.'], a:1, tip:'«Ayudó a que se valorara más dentro de España».'},
  {q:'Sobre la mezcla del flamenco con otros estilos, el conferenciante opina que…', o:['pone en peligro su esencia.','es coherente con su origen.','solo interesa a los puristas.'], a:1, tip:'«El flamenco siempre ha sido mestizo… mezclarse es su forma natural de seguir vivo».'}
 ]}
],
w: [
{title:'Correo para pedir información', words:[150,180], letter:true,
 input:{kind:'audio', lines:[
  {s:'f',t:'Y terminamos el informativo con una noticia que puede interesar a muchos jóvenes. La Fundación Horizonte ha abierto el plazo de inscripción para su programa de voluntariado internacional del próximo verano. El programa ofrece a personas de entre dieciocho y treinta y cinco años la posibilidad de colaborar durante un mes en proyectos educativos, medioambientales o sanitarios en países de América Latina y África. La fundación cubre el alojamiento y la manutención, pero los participantes deben pagar el billete de avión, aunque existen algunas becas para quienes no puedan permitírselo. No se exige experiencia previa, pero sí un nivel básico de inglés o de francés, según el destino, y asistir a un curso de formación de dos fines de semana antes de la partida. Durante la estancia, cada grupo contará con un coordinador de la fundación y con un seguro médico. Al volver, los voluntarios recibirán un certificado que acredita las horas de colaboración. Las plazas son limitadas y se adjudicarán después de una entrevista personal. El plazo de inscripción termina el treinta de marzo. Para más información, los interesados pueden escribir a la dirección de correo electrónico que aparece en la página web de la fundación.'}]},
 instr:'Le interesa participar en este programa. Escriba un correo electrónico a la fundación en el que deberá: presentarse y explicar por qué le interesa el programa; indicar en qué tipo de proyecto le gustaría participar y por qué; mencionar su experiencia o sus habilidades; pedir información sobre al menos dos aspectos que no han quedado claros.',
 model:`Estimados señores:

Me llamo Daniel Ferrer, tengo veintiséis años y soy enfermero en un centro de salud de Zaragoza. He escuchado en la radio que han abierto la inscripción para su programa de voluntariado internacional y me gustaría participar.

Me interesan especialmente los proyectos sanitarios, ya que creo que mi formación podría ser útil y, además, siempre he querido conocer de cerca cómo se trabaja con pocos recursos. Hablo inglés con fluidez y tengo un nivel intermedio de francés. El año pasado colaboré como voluntario en un comedor social de mi ciudad.

Sin embargo, me gustaría que me aclararan algunas dudas. En primer lugar, ¿cuándo se celebrarán los cursos de formación y dónde? En segundo lugar, ¿qué requisitos hay que cumplir para solicitar una de las becas para el billete de avión? Por último, ¿podría elegir el país de destino?

Agradeciendo de antemano su atención, les saluda atentamente,
Daniel Ferrer`,
 check:['¿He usado un registro formal (Estimados señores, ustedes, Atentamente)?','¿Me he presentado y he explicado mi interés?','¿He dicho en qué proyecto quiero participar y por qué?','¿He mencionado experiencia o habilidades?','¿He hecho al menos dos preguntas concretas (formación, becas, destino…)?','¿Estoy entre 150 y 180 palabras?']},
{title:'Texto de opinión', words:[150,180],
 opts:[
  {label:'Opción 1 · Gráfico', input:{kind:'chart', title:'¿Cómo va a trabajar? (residentes en una gran ciudad española)', unit:' %', rows:[['Transporte público',38],['Coche privado',29],['A pie',18],['Bicicleta',8],['Patinete eléctrico',4],['Moto',3]], src:'Datos ficticios elaborados para este ejercicio.'},
   instr:'Escriba un artículo de opinión para un blog sobre movilidad urbana. Deberá: comentar los datos más destacados del gráfico; compararlos con la situación de su ciudad; explicar por qué cree que la bicicleta no se usa más; proponer alguna medida para mejorar la movilidad.',
   model:`¿Por qué no vamos en bici al trabajo?

Según los datos del gráfico, el transporte público es la forma más habitual de ir a trabajar en una gran ciudad española, con casi un cuarenta por ciento. El coche privado sigue muy presente, con un veintinueve por ciento, mientras que la bicicleta apenas llega al ocho.

En mi ciudad la situación es parecida, aunque creo que hay todavía más coches, porque el metro no llega a muchos barrios de las afueras.

¿Por qué se usa tan poco la bicicleta? En mi opinión, la razón principal es la seguridad: muchos carriles bici están mal conectados y obligan a circular entre coches. Además, no todas las empresas tienen duchas o un lugar seguro para dejar la bicicleta.

Para mejorar la movilidad, propondría crear una red de carriles bici continua y protegida, y que las empresas ofrecieran incentivos a quienes van al trabajo pedaleando. Si ir en bici fuera más seguro y cómodo, seguro que mucha más gente se animaría.`},
  {label:'Opción 2 · Blog', input:{kind:'text', from:'Noticia', text:`Un restaurante del centro de Málaga ha sustituido a sus camareros por tabletas. Los clientes eligen los platos en una pantalla, pagan con el móvil y un robot lleva la comida hasta la mesa. Según el propietario, el sistema reduce los errores y los tiempos de espera, y le ha permitido bajar los precios un diez por ciento. Los antiguos camareros han sido recolocados en la cocina. Sin embargo, algunos clientes se quejan de que el restaurante ha perdido «el trato humano», y las asociaciones de hostelería temen que el modelo se extienda.`},
   instr:'Escriba una entrada para su blog en la que comente esta noticia. Deberá: resumir la noticia; explicar qué ventajas e inconvenientes tiene este modelo; dar su opinión sobre si le gustaría comer en un restaurante así; reflexionar sobre el futuro de la hostelería.',
   model:`Comer sin camareros: ¿progreso o pérdida?

Un restaurante de Málaga ha decidido prescindir de los camareros: los clientes piden en una tableta, pagan con el móvil y un robot les lleva la comida. El propietario asegura que así hay menos errores, se espera menos y los precios han bajado.

Reconozco que el sistema tiene ventajas. Nadie se olvida de tu pedido, no tienes que esperar para pagar y, si los precios bajan, todos salimos ganando. Además, me parece positivo que los camareros no hayan perdido su empleo.

Sin embargo, yo no iría a comer allí a menudo. Para mí, salir a comer no es solo alimentarse: es la conversación con el camarero, la recomendación del plato del día, esa sonrisa cuando vuelves. Un robot no puede sustituir eso.

Creo que en el futuro habrá dos tipos de restaurantes: los rápidos y automatizados, para comer deprisa, y los tradicionales, donde pagaremos un poco más por el trato humano.`}
 ],
 check:['¿He elegido una opción y respondido a todos sus puntos?','¿He equilibrado ventajas e inconvenientes antes de dar mi opinión?','¿He usado condicionales (si fuera…, propondría…) y conectores (sin embargo, además, en mi opinión)?','¿He cerrado con una conclusión o una reflexión?','¿Estoy entre 150 y 180 palabras?']}
],
s: [
{kind:'prop', title:'La vida en el barrio', min:6,
 instr:'Hable durante 3-4 minutos sobre la situación y las propuestas: diga qué ventajas e inconvenientes ve en cada una, cuál le parece mejor y por qué. Después, converse con el examinador.',
 situation:'En muchos barrios de las ciudades los vecinos apenas se conocen y los comercios pequeños están cerrando. El ayuntamiento ha recibido estas propuestas para mejorar la vida de barrio:',
 props:['Organizar fiestas y mercadillos vecinales una vez al mes.','Dar ayudas económicas a los comercios pequeños para que no cierren.','Convertir algunas calles en zonas peatonales con bancos y árboles.','Crear un centro cívico con actividades gratuitas para todas las edades.','Poner en marcha un banco del tiempo, donde los vecinos intercambian servicios.','Crear una aplicación para que los vecinos se comuniquen y se ayuden.'],
 q:['¿Qué propuesta le parece más útil?','¿Cree que alguna podría no funcionar? ¿Por qué?','¿Conoce a sus vecinos? ¿Qué relación tiene con ellos?','¿Cómo es la vida de barrio en su país?'],
 model:`Creo que la falta de relación entre vecinos es un problema muy común en las ciudades grandes, y que las propuestas van en buena dirección, aunque no todas me parecen igual de eficaces.

Las fiestas y mercadillos mensuales son una forma sencilla y barata de que la gente se conozca, pero quizá solo participarían los vecinos que ya son sociables. Las ayudas a los comercios pequeños me parecen fundamentales, porque las tiendas de barrio son precisamente lugares de encuentro.

Las calles peatonales con bancos y árboles me encantan, aunque podrían molestar a quienes necesitan el coche. El centro cívico es probablemente la propuesta más completa, porque atrae a niños, jóvenes y mayores.

El banco del tiempo me parece una idea muy original, aunque requiere confianza. Y la aplicación es útil, pero no sustituye al contacto real.

En mi opinión, lo mejor sería combinar el centro cívico con las ayudas al comercio local.`},
{kind:'photo', title:'En una cafetería', photo:'cafeteria', min:5,
 instr:'Imagine la situación de la fotografía y hable de ella durante 2-3 minutos: dónde están, quiénes son esas personas, qué están haciendo, qué ha pasado antes y qué va a pasar después. Después, conteste a las preguntas del examinador.',
 q:['¿Le gusta trabajar o estudiar en cafeterías? ¿Por qué?','¿Cree que las cafeterías deberían limitar el tiempo que se puede estar con el ordenador?','¿Cómo son las cafeterías en su país?'],
 model:`La foto muestra una cafetería grande y moderna, con mesas de madera, lámparas negras colgando del techo y ventanas enormes con plantas. Hay muy poca gente, así que imagino que es entre semana, a media mañana.

A la derecha, un chico está trabajando con su ordenador portátil. Quizá es un trabajador autónomo que prefiere salir de casa para concentrarse, o un estudiante preparando un examen. A la izquierda, una mujer está sentada cerca de la barra, tal vez esperando a alguien. Detrás de la barra, los camareros preparan los cafés y quizá empiezan a organizar las comidas.

Me imagino que la mujer ha quedado con una amiga a la que no ve desde hace tiempo y que, en unos minutos, llegará la otra persona y se pasarán una hora charlando. El chico, en cambio, seguirá trabajando hasta que la cafetería se llene a la hora de comer.

A mí me encantan estos lugares para leer o escribir con tranquilidad.`},
{kind:'survey', title:'¿Por qué aprendemos idiomas?', min:4,
 instr:'Comente con el examinador los datos de esta encuesta: diga si le sorprenden, compárelos con su experiencia y dé su opinión.',
 chart:{title:'Principal motivo para aprender un idioma extranjero (adultos que estudian uno)', unit:' %', rows:[['Mejorar en el trabajo',41],['Viajar',22],['Vivir en otro país',15],['Placer personal',12],['Comunicarse con familia o pareja',7],['Otros',3]], src:'Datos ficticios elaborados para este ejercicio.'},
 q:['¿Le sorprende algún dato?','¿Por qué aprende usted español?','¿Cuál cree que es la mejor manera de aprender un idioma?'],
 model:`El dato principal no me sorprende: es lógico que la mayoría aprenda idiomas para mejorar en el trabajo, porque hoy casi todas las empresas lo valoran. Lo que sí me llama la atención es que solo un doce por ciento lo haga por placer; pensaba que serían más.

En mi caso, la razón es vivir en otro país: me mudé a España hace unos años y necesito el español para todo, desde ir al médico hasta hablar con mis vecinos. Además, ahora me estoy preparando para el DELE B2.

Creo que la mejor manera de aprender es combinar las clases con la práctica real: hablar con nativos, ver series sin subtítulos y no tener miedo a equivocarse.`}
]
});
