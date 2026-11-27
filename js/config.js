/* ============================================================
   EDITOR CENTRAL DEL MUSEO
   La mayoría de los cambios cotidianos se hacen aquí:
   salas, exhibiciones, textos, preguntas, colores, posiciones,
   hitboxes, puertas, pedestales y decoraciones.
   ============================================================ */
window.MUSEUM = {
 SETTINGS:{
  speed:210, playerRadius:13, interactionDistance:68, tileSize:64,
  debugHitboxes:false, debugGrid:false,
  colors:{floor1:"#17374a",floor2:"#1b4052",wall:"#0b2032",wallTop:"#24485a",gold:"#d6b56d",cyan:"#55d9e8",player:"#e9c77c"}
 },
 
 ROOMS:[
  {id:"lobby",name:"Lobby",type:"lobby",width:900,height:620,spawn:{x:450,y:475},
   introTitle:"Bienvenido al museo",
   
   intro:"Un recorrido por preguntas, ideas y formas de comprender el mundo. Explora cada sala y descubre cómo la filosofía nos invita a pensar.",introSymbol:"Φ",
   
   doors:[{id:"lobby-s1",x:450,y:0,width:120,height:28,target:"socrates",spawn:{x:450,y:530},label:"Sala 1"}],

   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421},
    {type:"lamp",x:450,y:25}]},

  {id:"socrates",name:"Sala 1 · Sócrates y el diálogo",type:"gallery",width:900,height:620,spawn:{x:450,y:530},
   introTitle:"El arte de preguntar",intro:"Conoce el método socrático: una forma de investigar las ideas mediante preguntas, diálogo y examen crítico.",introSymbol:"Σ",
   introVideo: "assets/videos/socrates-intro.mp4",
   doors:[{id:"soc-back",x:450,y:592,width:120,height:28,target:"lobby",spawn:{x:450,y:85},label:"Vestíbulo"},{id:"soc-next",x:450,y:0,width:120,height:28,target:"identity",spawn:{x:450,y:530},label:"Sala 2"}],
   pedestal:{id:"soc-pedestal",x:400,y:300,width:100,height:85,title:"Desafío socrático",description:"Comprueba lo que aprendiste sobre Sócrates y el diálogo.",extra:"El método socrático examina definiciones, descubre contradicciones y ayuda a construir una comprensión más sólida mediante preguntas sucesivas."},
   
   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421}, 
    {type:"lamp",x:450,y:25},{type:"lamp",x:450,y:593}]},

  {id:"identity",name:"Sala 2 · Identidad y transformación",type:"gallery",width:900,height:620,spawn:{x:450,y:530},
   introTitle:"¿Seguimos siendo los mismos?",intro:"El barco de Teseo y el viaje de Odiseo permiten explorar la identidad, el cambio y la continuidad a través del tiempo.",introSymbol:"⌁",
   introVideo: "assets/videos/myths-intro.mp4",
   doors:[{id:"id-back",x:450,y:592,width:120,height:28,target:"socrates",spawn:{x:450,y:85},label:"Sala 1"},{id:"id-next",x:450,y:0,width:120,height:28,target:"knowledge",spawn:{x:450,y:530},label:"Sala 3"}],
   pedestal:{id:"id-pedestal",x:400,y:300,width:100,height:85,title:"Desafío de identidad",description:"Reflexiona sobre la identidad y el cambio.",extra:"El barco de Teseo pregunta si un objeto sigue siendo el mismo cuando sus piezas son reemplazadas. Odiseo permite pensar cómo las experiencias transforman a una persona."},
   
   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421}, 
    {type:"lamp",x:450,y:25},{type:"lamp",x:450,y:593}]},

  {id:"knowledge",name:"Sala 3 · Razón y conocimiento",type:"gallery",width:900,height:620,spawn:{x:450,y:530},
   introTitle:"Pensar para conocer",intro:"Explora cómo utilizamos la razón, evaluamos evidencias y justificamos aquello que consideramos verdadero.",introSymbol:"◇",
   introVideo: "assets/videos/thinking-intro.mp4",
   doors:[{id:"kn-back",x:450,y:592,width:120,height:28,target:"identity",spawn:{x:450,y:85},label:"Sala 2"}],
   pedestal:{id:"kn-pedestal",x:400,y:300,width:100,height:85,title:"Desafío del conocimiento",description:"Pon a prueba tu comprensión de la razón y el conocimiento.",extra:"La filosofía examina razones, evidencias y justificaciones para evaluar lo que afirmamos saber."},
   
   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421}
    ,{type:"lamp",x:450,y:593}]},
 ],

 /* Una exhibición = un objeto. Duplica y cambia id/room/posición/contenido. */
 EXHIBITS:[
  {id: "socrates",
  x: 270,
  y: 205,
  room: "socrates",
  title: "Sócrates",
  symbol: "Σ",
  color: "#a77a54",

  sprite: "assets/images/exhibits/socrates.png",
  spriteWidth: 50,
  spriteHeight: 45,
  spriteOffsetY: -1,
  
   description:"Sócrates fue un filósofo ateniense conocido por examinar las ideas mediante preguntas. En lugar de ofrecer respuestas definitivas, impulsaba a las personas a revisar sus creencias, reconocer contradicciones y buscar definiciones más claras. Su método invita a pensar críticamente.",
   question:"¿Por qué hacer preguntas puede ayudarnos a descubrir que una idea que parecía segura necesita ser revisada?",
   extra:"La ironía socrática permite reconocer los límites del propio conocimiento; la mayéutica acompaña al interlocutor para que examine y desarrolle sus ideas.",
   quiz:{question:"¿Cuál es el propósito principal del método socrático?",options:["Memorizar respuestas sin discutirlas","Examinar ideas mediante preguntas y diálogo","Evitar que las personas expresen dudas"],correct:1,explanation:"Sócrates utilizaba el diálogo y las preguntas para examinar las creencias."}},
  
   {id:"dialogue",room:"socrates",x:630,y:205,title:"El diálogo filosófico",symbol:"◌",color:"#55d9e8",hitbox:{width:86,height:86},

   sprite: "assets/images/exhibits/dialogue.png",
  spriteWidth: 50,
  spriteHeight: 40,
  spriteOffsetY: -1,

   description:"El diálogo filosófico es una conversación orientada a investigar una cuestión. No se trata solamente de ganar una discusión: requiere escuchar, argumentar, preguntar y estar dispuesto a revisar la propia postura cuando aparecen mejores razones.",
   question:"¿Qué diferencia una conversación filosófica de una discusión en la que cada persona solo quiere tener la razón?",
   extra:"Un diálogo productivo distingue opiniones de argumentos, solicita razones y considera objeciones.",
   quiz:{question:"¿Qué actitud favorece el diálogo filosófico?",options:["Escuchar argumentos y revisar la postura propia","Interrumpir para imponer la opinión","Rechazar cualquier objeción"],correct:0,explanation:"El diálogo filosófico exige apertura, escucha y evaluación de razones."}},
  
   {id:"ship",room:"identity",x:270,y:205,title:"El barco de Teseo",symbol:"⚓",color:"#d6b56d",hitbox:{width:86,height:86},

   sprite: "assets/images/exhibits/ship.png",
  spriteWidth: 50,
  spriteHeight: 40,
  spriteOffsetY: -1,

   description:"La paradoja del barco de Teseo pregunta si una embarcación continúa siendo la misma cuando sus piezas se reemplazan una por una. Invita a pensar qué hace que algo conserve su identidad: la materia, la forma, su historia o la continuidad.",
   question:"Si todas las piezas de un objeto fueran reemplazadas, ¿seguiría siendo el mismo objeto? ¿Por qué?",
   extra:"La paradoja también pregunta qué ocurriría si las piezas originales se reunieran para reconstruir otro barco. No existe una única respuesta aceptada.",
   quiz:{question:"¿Qué problema filosófico plantea el barco de Teseo?",options:["La velocidad de los barcos antiguos","La identidad de un objeto a través del cambio","La ubicación histórica de Troya"],correct:1,explanation:"Explora qué permite que algo siga siendo lo mismo pese a sus transformaciones."}},

  {id:"odyssey",room:"identity",x:630,y:205,title:"El viaje de Odiseo",symbol:"⌁",color:"#55d9e8",hitbox:{width:86,height:86},

  sprite: "assets/images/exhibits/odyssey.png",
  spriteWidth: 50,
  spriteHeight: 40,
  spriteOffsetY: -1,

   description:"El viaje de Odiseo, narrado en la Odisea, es una travesía marcada por obstáculos, decisiones y transformaciones. Su regreso a Ítaca permite reflexionar sobre la identidad personal, la memoria y la manera en que las experiencias cambian a quien las vive.",
   question:"¿En qué sentido las experiencias de un viaje pueden transformar la identidad de una persona?",
   extra:"Odiseo conserva el deseo de regresar a Ítaca, pero las pruebas que atraviesa modifican su manera de comprender el mundo.",
   quiz:{question:"¿Qué tema permite explorar el viaje de Odiseo?",options:["La identidad y la transformación personal","La clasificación de minerales","Las reglas de la geometría"],correct:0,explanation:"El viaje permite pensar cómo las experiencias transforman a una persona."}},

  {id:"reason",room:"knowledge",x:270,y:205,title:"La razón",symbol:"◎",color:"#d6b56d",hitbox:{width:86,height:86},

  sprite: "assets/images/exhibits/reason.png",
  spriteWidth: 50,
  spriteHeight: 40,
  spriteOffsetY: -1,

   description:"La razón es la capacidad de analizar información, relacionar ideas, formular argumentos y evaluar conclusiones. En filosofía, razonar permite examinar si una afirmación está bien fundamentada.",
   question:"¿Por qué no deberíamos aceptar una afirmación únicamente porque muchas personas la repiten?",
   extra:"El razonamiento crítico revisa la coherencia de los argumentos, identifica supuestos y compara afirmaciones con evidencias.",
   quiz:{question:"¿Qué hacemos cuando utilizamos la razón?",options:["Aceptamos cualquier afirmación popular","Analizamos ideas y evaluamos argumentos","Sustituimos evidencias por intuiciones"],correct:1,explanation:"La razón permite analizar ideas y evaluar argumentos."}},

  {id:"knowledge",room:"knowledge",x:630,y:205,title:"¿Qué es conocer?",symbol:"◇",color:"#55d9e8",hitbox:{width:86,height:86},

  sprite: "assets/images/exhibits/knowledge.png",
  spriteWidth: 50,
  spriteHeight: 40,
  spriteOffsetY: -1,

   description:"El conocimiento plantea preguntas sobre qué significa saber algo y cómo podemos justificarlo. No basta con creer que una afirmación es verdadera: también debemos considerar las razones y evidencias que la respaldan.",
   question:"¿Qué necesitarías para justificar que una información es confiable?",
   extra:"Una investigación puede contrastar fuentes, revisar evidencias, comprobar la coherencia y reconocer incertidumbres.",
   quiz:{question:"¿Qué elemento ayuda a justificar una afirmación?",options:["La repetición de un rumor","La cantidad de personas que la creen","Razones y evidencias pertinentes"],correct:2,explanation:"Las razones y evidencias permiten evaluar lo que afirmamos saber."}}
 ],
 ROOM_QUIZZES:{
  socrates:[
   {question:"¿Qué busca una pregunta socrática?",options:["Examinar una idea y sus fundamentos","Cambiar de tema","Evitar el razonamiento"],correct:0,explanation:"Las preguntas socráticas examinan los fundamentos de una idea."},
   {question:"En un diálogo filosófico, una persona debería...",options:["Ignorar objeciones","Escuchar y evaluar argumentos","Hablar sin permitir respuestas"],correct:1,explanation:"Escuchar y evaluar argumentos permite investigar conjuntamente."}],
  identity:[
   {question:"¿Qué aspecto de la identidad cuestiona el barco de Teseo?",options:["Si el cambio de partes altera la identidad","Si los barcos pueden navegar","Si la madera flota"],correct:0,explanation:"La paradoja cuestiona la continuidad de la identidad a través del cambio."},
   {question:"¿Qué puede representar el viaje de Odiseo?",options:["Una transformación a través de experiencias","Una demostración matemática","Una lista de leyes físicas"],correct:0,explanation:"El viaje permite reflexionar sobre la transformación personal."}],
  knowledge:[
   {question:"¿Qué diferencia una creencia justificada de una suposición?",options:["Que se repita muchas veces","Que tenga razones y evidencias","Que nadie la cuestione"],correct:1,explanation:"La justificación requiere razones y evidencias pertinentes."},
   {question:"¿Qué actitud corresponde al pensamiento crítico?",options:["Aceptar la primera respuesta","Evitar comparar fuentes","Examinar afirmaciones y evidencias"],correct:2,explanation:"El pensamiento crítico evalúa las afirmaciones antes de aceptarlas."}]
 },
 REWARDS:{
  socrates:{title:"Sello del diálogo",symbol:"Σ",description:"Reconoces el valor de preguntar, escuchar y examinar las ideas."},
  identity:{title:"Sello de la identidad",symbol:"⌁",description:"Has reflexionado sobre la continuidad y la transformación."},
  knowledge:{title:"Sello del conocimiento",symbol:"◇",description:"Sabes que conocer exige razones y evidencias."}
 }
};