(() => {
 const $=id=>document.getElementById(id),modal=["exhibit-panel","pedestal-panel","quiz-panel","journal-panel","intro-panel","completion-panel"];
 
 let exhibit=null,room=null,tab="diary",toastTimer;
let pendingWelcomeAction = null;

 const open=id=>$(id).classList.remove("hidden"),close=id=>$(id).classList.add("hidden");

 function playWelcomeVideo(action) {
    
    pendingWelcomeAction = action;
  
    $("welcome-content").hidden = true;
    $("video-screen").hidden = false;
  
    const video = $("museum-video");
  
    video.pause();
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1;
  
    video.play().catch(error => {
      console.error("Error al reproducir el video general:", error);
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

    // Las introducciones particulares solo corresponden
    // a las salas de exposición.
    if (r.type === "gallery" && !s.introsSeen.includes(r.id)) {
        showIntro(r);
    }
}

 function closeAll(){modal.forEach(close)}
 function blocked(){return modal.some(id=>!$(id).classList.contains("hidden"))||!$("welcome-panel").classList.contains("hidden")}
 function setRoom(r){room=r;$("room-name").textContent=r.name;refresh()}
 function openExhibit(e){exhibit=e;$("exhibit-art").textContent=e.symbol;$("exhibit-art").style.color=e.color;$("exhibit-title").textContent=e.title;$("exhibit-description").textContent=e.description;$("exhibit-question").textContent=e.question;const done=Store.get().examined.includes(e.id);$("mark-examined").disabled=done;$("mark-examined").textContent=done?"Examinada ✓":"Marcar como examinada";$("examined-status").textContent=done?"Exhibición examinada ✓":"";open("exhibit-panel")}
 function openPedestal(r){$("pedestal-title").textContent=r.pedestal.title;$("pedestal-description").textContent=r.pedestal.description;$("extra-info").textContent=r.pedestal.extra;$("extra-info").classList.add("hidden");open("pedestal-panel")}
 function showQuestion(q,n,total){close("pedestal-panel");close("exhibit-panel");$("quiz-counter").textContent=`PREGUNTA ${n} DE ${total}`;$("quiz-question").textContent=q.question;$("quiz-feedback").textContent="";$("quiz-next").classList.add("hidden");$("quiz-options").innerHTML="";q.options.forEach((v,i)=>{let b=document.createElement("button");b.className="option";b.textContent=v;b.onclick=()=>Interactions.answer(i);$("quiz-options").appendChild(b)});open("quiz-panel")}
 function answerResult(ok,explain,correct,chosen){$("quiz-feedback").textContent=(ok?"¡Correcto! ":"No es correcto. ")+explain;$("quiz-feedback").style.color=ok?"var(--success)":"var(--danger)";document.querySelectorAll(".option").forEach((b,i)=>{b.disabled=true;if(i===correct)b.classList.add("correct");else if(i===chosen)b.classList.add("incorrect")})}
 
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

 function completion(r,reward,perfect){$("completion-title").textContent=r.name;$("completion-message").textContent=perfect?`¡Excelente! Conseguistes ${reward.title}. ${reward.description}`:"Has completado los objetivos de la sala. Para obtener el sello especial, todos los cuestionarios deben ser correctos desde el primer intento.";open("completion-panel")}
 function toast(t){$("toast").textContent=t;open("toast");clearTimeout(toastTimer);toastTimer=setTimeout(()=>close("toast"),2200)}
 function refresh(){let s=Store.get(),total=MUSEUM.EXHIBITS.length;$("progress-label").textContent=`${s.examined.length} / ${total}`;$("progress-fill").style.width=(s.examined.length/total*100)+"%";renderTab(tab)}
 function renderTab(t){tab=t;document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===t));let c=$("journal-content");c.innerHTML="";let s=Store.get(),rows=[];
  if(t==="diary")rows=s.diary.map(v=>[v,""]);
  if(t==="collectibles")rows=MUSEUM.ROOMS.filter(r=>r.type==="gallery").map(r=>[MUSEUM.REWARDS[r.id].symbol+" "+MUSEUM.REWARDS[r.id].title,MUSEUM.REWARDS[r.id].description,s.rewards.includes(r.id)?"OBTENIDO":"PENDIENTE"]);
  if(t==="exhibits")rows=MUSEUM.EXHIBITS.map(e=>[e.title,World.room(e.room).name,s.examined.includes(e.id)?"EXAMINADA":"PENDIENTE"]);
  rows.forEach(a=>{let d=document.createElement("div");d.className="journal-row";let l=document.createElement("div"),strong=document.createElement("strong");strong.textContent=a[0];l.append(strong);if(a[1]){let sm=document.createElement("small");sm.textContent=a[1];l.append(sm)}let p=document.createElement("span");p.className="pill";p.textContent=a[2]||"";d.append(l,p);c.append(d)})}
 
  function init(){document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>close(b.dataset.close));$("journal-open").onclick=()=>{renderTab(tab);open("journal-panel")};document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>renderTab(b.dataset.tab));
  $("mark-examined").onclick=()=>{if(exhibit){Interactions.examined(exhibit.id);$("mark-examined").disabled=true;$("mark-examined").textContent="Examinada ✓";$("examined-status").textContent="Exhibición examinada ✓"}};$("exhibit-quiz-button").onclick=()=>{if(exhibit)Interactions.startExhibit(exhibit)};
  $("extra-info-button").onclick=()=>$("extra-info").classList.toggle("hidden");$("quiz-start-button").onclick=()=>Interactions.startRoom(room);$("quiz-next").onclick=()=>Interactions.next();
  
  // Entrar al museo
    $("start-game").onclick = () => {
    startMuseum();
    };
    
    // Reiniciar progreso
    $("reset-game").onclick = () => {
        if (confirm("¿Borrar todo el progreso guardado?")) {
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
  
  $("completion-close").onclick=()=>close("completion-panel");refresh()}
 window.UI={init,blocked,open,close,closeAll,setRoom,openExhibit,openPedestal,showQuestion,answerResult,showIntro,completion,toast,refresh};
})();