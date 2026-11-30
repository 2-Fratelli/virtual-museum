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
   introTitle:"Welcome to the museum!",
   
   intro:"A journey through questions, ideas, and ways of understanding the world. Explore each room and discover how philosophy invites us to think.",introSymbol:"Φ",
   
   doors:[{id:"lobby-s1",x:450,y:0,width:120,height:28,
   target:"understanding",spawn:{x:450,y:530},label:"Room 1"}],

   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421},
    {type:"lamp",x:450,y:25}]},

  {id:"understanding",name:"Room 1 · Understanding the Topic",type:"gallery",width:900,height:620,spawn:{x:450,y:530},
   introTitle:"The art of asking questions",
   
   intro:"Discover the Socratic method: a way of investigating ideas through questioning, dialogue, and critical examination.",introSymbol:"Σ",
   introVideo: "assets/videos/socrates-intro.mp4",
   
   doors:[{id:"soc-back",x:450,y:592,width:120,height:28,
   target:"lobby",spawn:{x:450,y:85},label:"Lobby"},
   
   {id:"soc-next",x:450,y:0,width:120,height:28,
   target:"reflection",spawn:{x:450,y:530},label:"Room 2"}],
   
   pedestal:{id:"soc-pedestal",x:400,y:250,width:100,height:85,title:"Socratic challenge",description:"Test what you have learned about Socrates and the dialogue.",extra:"The socratic method examines definitions, discover contradictions and help build a more solid comprehension through making successive questions."},
   
   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421}, 
    {type:"lamp",x:450,y:25},{type:"lamp",x:450,y:593}]},


  {id:"reflection",name:"Room 2 · Final Reflection",type:"gallery",width:900,height:620,spawn:{x:450,y:530},
   introTitle:"Final Reflection",
   
   intro:"Explore how we employ reason, evaluate evidence, and justify what we consider to be true.",introSymbol:"◇",
   introVideo: "assets/videos/thinking-intro.mp4",
   
   doors:[{id:"kn-back",x:450,y:592,width:120,height:28,
   target:"understanding",spawn:{x:450,y:85},label:"Room 1"}],
   
   pedestal:{id:"kn-pedestal",x:400,y:300,width:100,height:85,title:"Knowlege challenge",description:"Test your understanding of reason and knowledge.",extra:"Philosophy examines reasons, evidences and justifications to evaluate what we think we know."},
   
   floorImage: "assets/images/floors/floor.png",
   floorImageMode: "cover",
   
   decorations:[{type:"column",x:97,y:98},{type:"column",x:97,y:227},{type:"column",x:97,y:354},{type:"column",x:97,y:482},
    {type:"column",x:800,y:98},{type:"column",x:800,y:227},{type:"column",x:800,y:354},{type:"column",x:800,y:482},
    {type:"plant",x:162,y:165},{type:"plant",x:162,y:293},{type:"plant",x:162,y:421},
    {type:"plant",x:735,y:165},{type:"plant",x:735,y:293},{type:"plant",x:735,y:421}
    ,{type:"lamp",x:450,y:593}]},
 ],


  EXHIBITS:[

    //Sala 1 Exposición 1

    {id: "Greek Mythology",
    x: 280,
    y: 190,
    room: "understanding",
    title: "Greek Mythology",
    symbol: "Σ",
    color: "#a77a54",

    sprite: "assets/images/exhibits/ship.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,
      
    sections: [
      {
          title: "The Origin of Beliefs",
          text: "In ancient Greece, people used myths and religious stories to explain nature, human existence, and events they did not understand. Hesiod, a Greek poet, wrote about the origins of the gods in his poem Theogony."
      },
      {
          title: "The Importance of Greek Values",
          text: "Greek myths were not only stories about gods and heroes. They also taught important values such as justice, courage, wisdom, honesty, harmony, and honor. These values helped prepare Greek society for the development of philosophy."
      },
    ],

    question:"Why did ancient Greeks use myths to explain the world?",
    extra:"La ironía socrática permite reconocer los límites del propio conocimiento; la mayéutica acompaña al interlocutor para que examine y desarrolle sus ideas.",

    quiz:{question:"Why did ancient Greeks use myths to explain the world?",
    options:["To explain nature, human existence, and unknown events","To develop modern technology","To replace all religious beliefs"],
    correct:0,explanation:"Ancient Greeks used myths before modern science to make sense of their world."
    }
  
    },

    //Sala 1 Exposición 2

    {id:"Homer and Odysseus",
    room:"understanding",
    x:620,
    y:190,
    title:"Homer and Odysseus",
    symbol:"◌",
    color:"#55d9e8",

    sprite: "assets/images/exhibits/dialogue.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,

    sections: [
      {
          title: "From Chaos to Order",
          text: "Homer was a Greek poet traditionally known as the author of two famous poems: The Iliad and The Odyssey. These stories presented important values such as courage, intelligence, and justice. After the Trojan War, Odysseus faced many challenges during his ten-year journey back to Ithaca. He used his intelligence and leadership to overcome difficult situations and restore order in his homeland. His story shows us that intelligence, reason, and ethical values are important for creating an organized and fair society."
      },
    ],

    question:"How did Odysseus use his intelligence to overcome challenges?",
    extra:"Un diálogo productivo distingue opiniones de argumentos, solicita razones y considera objeciones.",
    
    quiz:{question:"How did Odysseus use his intelligence to overcome challenges?",
    options:["By depending only on physical strength","By avoiding all responsibilities","By solving problems and using his leadership skills"],
    correct:2,explanation:"Odysseus overcame challenges by pairing creative problem-solving with tactical leadership."}

    },
  
    //Sala 1 Exposición 3

    {id:"From Myth to Reason",
    room:"understanding",
    x:280,
    y:375,
    title:"From Myth to Reason",
    symbol:"⚓",
    color:"#d6b56d",

    sprite: "assets/images/exhibits/knowledge.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,

    sections: [
      {
          title: "The Birth of Philosophy",
          text: 'Philosophy means "love of wisdom." In ancient Greece, philosophy began when people started asking questions instead of simply accepting traditional beliefs. Between 600 and 500 BCE, the first pre-Socratic philosophers began using reason and observation to understand nature and the universe.'
      },
      {
          title: "The Pre-Socratic Philosophers",
          text: "Thales: Believed that water was the basic element of the universe. Anaximenes: Believed that air was the basic element. Heraclitus: Connected fire with the idea that everything is constantly changing. Democritus: Proposed that matter was made of small, indivisible particles called atoms. Their ideas helped prepare the way for important philosophers such as Socrates, Plato, and Aristotle."
      },
    ],
    
    question:"Why is it important to question traditional beliefs?",
    extra:"La paradoja también pregunta qué ocurriría si las piezas originales se reunieran para reconstruir otro barco. No existe una única respuesta aceptada.",
    
    quiz:{question:"What did pre-Socratic philosophers use to understand nature and the universe?",
    options:["Magic and superstition","Reason and observation","Mythological stories alone"],
    correct:1,explanation:"Pre-Socratic philosopher used reason, logic, and observation to explain nature and the universe."
    
    }},

    //Sala 1 Exposición 4

    {id:"Socrates: Awakening the Mind",
    room:"understanding",
    x:620,
    y:375,
    title:"Socrates: Awakening the Mind",
    symbol:"⌁",
    color:"#55d9e8",

    sprite: "assets/images/exhibits/socrates.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,

    sections: [
      {
          title: "A Model for Humanity",
          text: "Socrates (469–399 BCE) was a Greek philosopher who encouraged people to question their beliefs, think independently, and examine their lives. He compared himself to a gadfly, a small insect that wakes others through its bites. In a similar way, Socrates wanted to awaken people's minds by challenging their ideas and asking questions. His way of thinking teaches us that philosophy is not only about gaining knowledge but also about understanding ourselves, reflecting on our actions, and becoming better people."
      }
    ],

    question:"Is intelligence more important than physical strength? Why?",
    extra:"Odiseo conserva el deseo de regresar a Ítaca, pero las pruebas que atraviesa modifican su manera de comprender el mundo.",
    
    quiz:{question:"How can questioning our beliefs help us make better decisions?",
    options:["By making us ignore other opinions","By encouraging us to accept everything without thinking","By helping us reflect, recognize mistakes, and understand different perspectives"],
    correct:2,explanation:"Questioning your beliefs improves decision-making by helping you separate facts from assumptions, spot blind spots, and weigh options more objectively."}},

    {id:"reason",
    room:"reflection",
    x:270,
    y:205,
    title:"Reason",
    symbol:"◎",
    color:"#d6b56d",

    sprite: "assets/images/exhibits/reason.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,

    sections: [
      {
          title: "Important lesson",
          text: "The most important lesson that we have learned from this topic is that some stories can teach essential values and principles. However, it is important to implement the tools that critical thinking provides us to distinguish what can be used in reality and what is false. For example, we all know that the greek myths are called that way because they didn't really happened."
      }
    ],

    question:"What is the most important lesson we can learn from this topic?",
    extra:"El razonamiento crítico revisa la coherencia de los argumentos, identifica supuestos y compara afirmaciones con evidencias.",
    quiz:{question:"What is the most important lesson we can learn from this topic?",
    options:["All stories should be accepted as true","Stories can teach important values, but we should use critical thinking to distinguish truth from fiction","Ancient stories have no important lessons"],
    correct:1,explanation:"The most important lesson of this topic is discernment."}},

    {id:"knowledge",
    room:"reflection",
    x:630,
    y:205,
    title:"The Socratic examined life",
    symbol:"◇",
    color:"#55d9e8",

    sprite: "assets/images/exhibits/examinedlife.png",
    spriteWidth: 50,
    spriteHeight: 40,
    spriteOffsetY: -1,

    sections: [
      {
          title: "Socrates's way of thinking",
          text: "This topic can help us understand Socrates's way of thinking by encouraging us to examine the different stories that we consume. And identify if what they teach can be applied in the real world or if it is, in contrast, baseless indoctrination."
      },
      {
          title: "The Importance of Greek Values",
          text: "People today should continue questioning their beliefs because if we rouse ourselves to full alertness, our minds can become catalysts of creativity, producing vibrant emotions, relevant ideas, and fruitful experiences."
      },
    ],

    question:"Why should people continue questioning their beliefs today?",
    extra:"Una investigación puede contrastar fuentes, revisar evidencias, comprobar la coherencia y reconocer incertidumbres.",
    
    quiz:{question:"How can we apply Socrates's way of thinking to the stories we hear or read?",
    options:["By examining their messages and deciding if they can be applied in real life","By accepting every story without questioning it","By ignoring the meaning of every story"],
    correct:0,explanation:"As explained before, it is important to differentiate fiction from reality."}}
 ],

 ROOM_QUIZZES:{
  understanding:[
   {question:"What does the word philosophy mean?",options:["Love of power","Love of mythology","Love of wisdom"],
   correct:2,explanation:'The word philosophy literally means "love of wisdom".'},

   {question:"How should we approach traditional beliefs?",options:["We should respect them but also question and understand them","We should accept them without thinking","We should reject every tradition"],
   correct:0,explanation:"The best way to approach traditional beliefs is through cultural humility paired with critical curiosity."}],

   reflection:[
   {question:"Why should people continue questioning their beliefs today?",
   options:["Because questioning prevents creativity","Because everyone should think the same way","Because questioning helps us develop creativity, new ideas, and meaningful experiences"],
   correct:2,explanation:"We cannot passively accept everything that others say."},

   {question:"What is one of the main goals of our museum?",
   options:["To encourage critical thinking and reflection","To teach people about modern inventions","To explain military strategies"],
   correct:0,explanation:"Question the past. Understand the present. Discover the truth."}],
  
   knowledge:[
   {question:"¿Qué diferencia una creencia justificada de una suposición?",options:["Que se repita muchas veces","Que tenga razones y evidencias","Que nadie la cuestione"],correct:1,explanation:"La justificación requiere razones y evidencias pertinentes."},
   {question:"¿Qué actitud corresponde al pensamiento crítico?",options:["Aceptar la primera respuesta","Evitar comparar fuentes","Examinar afirmaciones y evidencias"],correct:2,explanation:"El pensamiento crítico evalúa las afirmaciones antes de aceptarlas."}]
 },

 REWARDS:{
  understanding:{title:"Dialogue seal",symbol:"Σ",description:"You recognize the value of questioning, listening to, and examining your ideas."},
  reflection:{title:"Exploration seal",symbol:"⌁",description:"You have examined all the information that we have provided you."},
  knowledge:{title:"Sello del conocimiento",symbol:"◇",description:"Sabes que conocer exige razones y evidencias."}
 }
};