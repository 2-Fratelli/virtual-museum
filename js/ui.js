(() => {
  const $=id=>document.getElementById(id),
  modal=[
      "exhibit-panel",
      "pedestal-panel",
      "quiz-panel",
      "journal-panel",
      "intro-panel",
      "completion-panel",
      "tutorial-panel"
  ];
 
 let exhibit=null,room=null,tab="diary",toastTimer;
let pendingWelcomeAction = null;

 const open=id=>$(id).classList.remove("hidden"),close=id=>$(id).classList.add("hidden");

 function playWelcomeVideo(action) {
  pendingWelcomeAction = action;

  open("welcome-panel");

  $("welcome-content").hidden = true;
  $("video-screen").hidden = false;

  const video = $("museum-video");

  video.pause();
  video.currentTime = 0;
  video.muted = false;
  video.volume = 1;

  video.play().catch(error => {
      console.error("Error when reproducing the general video:", error);
  });
}
  
  function finishWelcomeVideo() {
    if (!pendingWelcomeAction) return;
  
    const action = pendingWelcomeAction;
    pendingWelcomeAction = null;
  
    const video = $("museum-video");
  
    video.pause();
    video.currentTime = 0;
  
    $("video-screen").hidden = true;
    $("welcome-content").hidden = false;
  
    if (action === "enter") {
      startMuseum();
  
      // Allow the visitor to reopen the tutorial.
      $("show-tutorial").classList.remove("hidden");
    }
  
    if (action === "reset") {
      Store.reset();
      location.reload();
    }
  }
  
  function startMuseum() {
    let s = Store.get();

    s.started = true;
    Store.save();

    close("welcome-panel");

    const r = World.room(s.currentRoom) || World.room("lobby");

    Game.changeRoom(r, r.spawn);

    // Las salas conservan sus introducciones particulares.
    if (r.type === "gallery" && !s.introsSeen.includes(r.id)) {
        showIntro(r);
    }
}

 function closeAll(){modal.forEach(close)}

  // =========================================
  // QUICK TUTORIAL
  // =========================================

  const TUTORIAL_KEY = "museumQuickTutorialSeen_v1";

  let tutorialIndex = 0;
  let tutorialFirstRun = false;

  const tutorialSteps = [
      {
          title: "Go to the next room",
          description: 'Approach the door and press the "E" key.',
          image: "assets/images/tutorial/step-1.png"
      },
      {
          title: "Examine exhibits",
          description: 'Get closer to the exhibits and press the "E" key.',
          image: "assets/images/tutorial/step-2.png"
      },
      {
          title: "Let us know your progress",
          description: "Mark every exhibit as examined and complete the questionnaire.",
          image: "assets/images/tutorial/step-3.png"
      },
      {
          title: "Complete the room",
          description: "After reviewing all the information, complete the room questionnaire.",
          image: "assets/images/tutorial/step-4.png"
      },
      {
          title: "It's time to advance",
          description: "Once you have completed everything, you will be able to visit other rooms.",
          image: "assets/images/tutorial/step-5.png"
      }
  ];

  function hasSeenTutorial() {
      try {
          return localStorage.getItem(TUTORIAL_KEY) === "true";
      } catch (error) {
          return false;
      }
  }

  function openQuickTutorial(firstRun = false) {
      tutorialIndex = 0;
      tutorialFirstRun = firstRun;

      renderTutorial();

      open("tutorial-panel");

      if (firstRun) {
          try {
              localStorage.setItem(TUTORIAL_KEY, "true");
          } catch (error) {
              console.warn("Tutorial preference could not be saved.");
          }
      }
  }

  function renderTutorial() {
      const step = tutorialSteps[tutorialIndex];
      const lastStep = tutorialIndex === tutorialSteps.length - 1;

      $("tutorial-step").textContent =
          `STEP ${tutorialIndex + 1} OF ${tutorialSteps.length}`;

      $("tutorial-title").textContent = step.title;

      $("tutorial-image").src = step.image;

      $("tutorial-description").textContent = step.description;

      $("tutorial-progress-fill").style.width =
          `${((tutorialIndex + 1) / tutorialSteps.length) * 100}%`;

      $("tutorial-ready").classList.toggle("hidden", !lastStep);

      $("tutorial-next").textContent =
          lastStep ? "Start →" : "Next →";
  }

  function nextTutorial() {
      if (tutorialIndex < tutorialSteps.length - 1) {
          tutorialIndex++;
          renderTutorial();
          return;
      }

      close("tutorial-panel");

      // First visit: continue to the introductory video.
      if (tutorialFirstRun) {
          tutorialFirstRun = false;
          playWelcomeVideo("enter");
      }
  }

 function blocked(){return modal.some(id=>!$(id).classList.contains("hidden"))||!$("welcome-panel").classList.contains("hidden")}
 function setRoom(r){room=r;$("room-name").textContent=r.name;refresh()}

 function openExhibit(e) {
  exhibit = e;

  const art = $("exhibit-art");

  if (e.sprite) {
      art.style.backgroundImage = `url("${e.sprite}")`;
      art.textContent = "";
  } else {
      art.style.backgroundImage = "none";
      art.textContent = e.symbol || "Φ";
      art.style.color = e.color || "#ffffff";
  }

  $("exhibit-title").textContent = e.title;

  // Nuevo encabezado secundario
  $("exhibit-subtitle").textContent = e.subtitle || "";

  const sections = $("exhibit-sections");
  sections.innerHTML = "";

  (e.sections || []).forEach(section => {
      const block = document.createElement("div");
      block.className = "exhibit-section";

      const heading = document.createElement("h3");
      heading.textContent = section.title;

      const paragraph = document.createElement("p");
      paragraph.textContent = section.text;

      block.appendChild(heading);
      block.appendChild(paragraph);

      sections.appendChild(block);
  });
  
  $("exhibit-question").textContent = e.question;

  const done = Store.get().examined.includes(e.id);

  $("mark-examined").disabled = done;
  $("mark-examined").textContent = done
      ? "Examined ✓"
      : "Mark as examined";

  $("examined-status").textContent = done
      ? "Examined exhibition ✓"
      : "";

  open("exhibit-panel");
}

 function openPedestal(r){$("pedestal-title").textContent=r.pedestal.title;$("pedestal-description").textContent=r.pedestal.description;$("extra-info").textContent=r.pedestal.extra;$("extra-info").classList.add("hidden");open("pedestal-panel")}
 function showQuestion(q,n,total){close("pedestal-panel");close("exhibit-panel");$("quiz-counter").textContent=`PREGUNTA ${n} DE ${total}`;$("quiz-question").textContent=q.question;$("quiz-feedback").textContent="";$("quiz-next").classList.add("hidden");$("quiz-options").innerHTML="";q.options.forEach((v,i)=>{let b=document.createElement("button");b.className="option";b.textContent=v;b.onclick=()=>Interactions.answer(i);$("quiz-options").appendChild(b)});open("quiz-panel")}
 
 function answerResult(ok,explain,correct,chosen){$("quiz-feedback").textContent=(ok?"Correct! ":"Incorrect. ")+explain;$("quiz-feedback").style.color=ok?"var(--success)":"var(--danger)";document.querySelectorAll(".option").forEach((b,i)=>{b.disabled=true;if(i===correct)b.classList.add("correct");else if(i===chosen)b.classList.add("incorrect")})}
 
 function showIntro(r){
 const video = $("room-intro-video");
 const videoWrap = $("room-video-wrap");
 const content = $("intro-content");

 if(!video || !videoWrap || !content){
  console.error("Faltan elementos del reproductor de introducción en index.html");
  return;
 }

 $("intro-symbol").textContent = r.introSymbol;
 $("intro-title").textContent = r.introTitle;
 $("intro-text").textContent = r.intro;

 function finishVideo(){
  video.pause();
  videoWrap.classList.add("hidden");
  content.classList.remove("hidden");
 }

 const done = () => {
  let s = Store.get();

  if(!s.introsSeen.includes(r.id)){
   s.introsSeen.push(r.id);
  }

  Store.save();

  video.pause();
  video.removeAttribute("src");
  video.load();

  close("intro-panel");
 };

 $("room-video-skip").onclick = finishVideo;
 $("intro-skip").onclick = done;
 $("intro-continue").onclick = done;

 if(r.introVideo){
  content.classList.add("hidden");
  videoWrap.classList.remove("hidden");

  video.pause();
  video.src = r.introVideo;

  // Permitir reproducción automática
  video.muted = false;
    video.volume = 1;
    video.playsInline = true;
    video.controls = true;
  video.currentTime = 0;

  video.onended = finishVideo;
  video.onerror = () => {
   console.error("No se pudo cargar el video:", r.introVideo);
   finishVideo();
  };

  open("intro-panel");

  video.load();

  video.play().catch(error => {
   console.error("Error de reproducción:", error);
   // No ocultar el video: el visitante puede reproducirlo manualmente.
  });

 }else{
  videoWrap.classList.add("hidden");
  content.classList.remove("hidden");
  open("intro-panel");
 }
}

 function completion(r,reward,perfect){$("completion-title").textContent=r.name;$("completion-message").textContent=perfect?`Excelent! You obteined ${reward.title}. ${reward.description}`:"You have completed the room's objectives. To earn the special stamp, all quizzes must be answered correctly on the first attempt.";open("completion-panel")}
 function toast(t){$("toast").textContent=t;open("toast");clearTimeout(toastTimer);toastTimer=setTimeout(()=>close("toast"),2200)}
 function refresh(){let s=Store.get(),total=MUSEUM.EXHIBITS.length;$("progress-label").textContent=`${s.examined.length} / ${total}`;$("progress-fill").style.width=(s.examined.length/total*100)+"%";renderTab(tab)}
 function renderTab(t){tab=t;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===t));let c=$("journal-content");c.innerHTML="";let s=Store.get(),rows=[];
  if(t==="diary")rows=s.diary.map(v=>[v,""]);
  if(t==="collectibles")rows=MUSEUM.ROOMS.filter(r=>r.type==="gallery").map(r=>[MUSEUM.REWARDS[r.id].symbol+" "+MUSEUM.REWARDS[r.id].title,MUSEUM.REWARDS[r.id].description,s.rewards.includes(r.id)?"OBTENIDO":"PENDIENTE"]);
  if(t==="exhibits")rows=MUSEUM.EXHIBITS.map(e=>[e.title,World.room(e.room).name,s.examined.includes(e.id)?"EXAMINADA":"PENDIENTE"]);
  rows.forEach(a=>{let d=document.createElement("div");d.className="journal-row";let l=document.createElement("div"),strong=document.createElement("strong");strong.textContent=a[0];l.append(strong);if(a[1]){let sm=document.createElement("small");sm.textContent=a[1];l.append(sm)}let p=document.createElement("span");p.className="pill";p.textContent=a[2]||"";d.append(l,p);c.append(d)})}
 
  function init(){document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>close(b.dataset.close));$("journal-open").onclick=()=>{renderTab(tab);open("journal-panel")};document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>renderTab(b.dataset.tab));
    $("mark-examined").onclick=()=>{if(exhibit){Interactions.examined(exhibit.id);$("mark-examined").disabled=true;$("mark-examined").textContent="Examined ✓";$("examined-status").textContent="Examined exhibition ✓"}};$("exhibit-quiz-button").onclick=()=>{if(exhibit)Interactions.startExhibit(exhibit)};
    $("extra-info-button").onclick=()=>$("extra-info").classList.toggle("hidden");$("quiz-start-button").onclick=()=>Interactions.startRoom(room);$("quiz-next").onclick=()=>Interactions.next();
  
    $("toggle-music").addEventListener("click", async () => {
      const playing = MuseumAudio.toggle();
  
      $("toggle-music").textContent = playing
          ? "Stop music"
          : "Play music";
    });

    // Quick tutorial navigation
    $("tutorial-next").onclick = nextTutorial;

    // Reopen tutorial whenever requested
    $("show-tutorial").onclick = () => {
        openQuickTutorial(false);
    };

    // Entrar al museo
    $("start-game").onclick = () => {
      MuseumAudio.start();
  
      if (
          Game.room.id === "lobby" &&
          !hasSeenTutorial()
      ) {
          close("welcome-panel");
          openQuickTutorial(true);
      } else {
          playWelcomeVideo("enter");
      }
    };
    
    // Reiniciar progreso
    $("reset-game").onclick = () => {
        if (confirm("Delete all saved progress?")) {
        playWelcomeVideo("reset");
        }
    };
    
    // Botón SKIP
    $("skip-video").onclick = finishWelcomeVideo;
    
    // Cuando termina el video
    $("museum-video").addEventListener(
        "ended",
        finishWelcomeVideo
  );
  
  // Cerrar paneles con la tecla ESC
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {

        // No cerrar si está abierta la bienvenida.
        if (!$("welcome-panel").classList.contains("hidden")) {
            return;
        }

        // Cerrar el panel que esté abierto.
        const activePanel = modal.find(id =>
            !$(id).classList.contains("hidden")
        );

        if (activePanel) {
            close(activePanel);
        }
    }
  }); 
  
  $("completion-close").onclick=()=>close("completion-panel");refresh()}


 window.UI={init,blocked,open,close,closeAll,setRoom,openExhibit,openPedestal,showQuestion,answerResult,showIntro,completion,toast,refresh};
})();