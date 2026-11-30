(() => {
 let list=[],index=0,firstTry=true,kind="",target="";
 function interact(o,r){if(!o)return;if(o.type==="exhibit")UI.openExhibit(o.data);else if(o.type==="pedestal")UI.openPedestal(r);else enter(o.data)}
 
 function enter(d){
    const s = Store.get();

    // Permitir siempre el acceso desde el vestíbulo a la Sala 1.
    const desdeVestibulo = Game.room.id === "lobby";
    const esSala1 = d.target === "understanding";

    if(!s.unlocked.includes(d.target) && !(desdeVestibulo && esSala1)){
        UI.toast("Complete the actual room to unlock this space.");
        return;
    }

    const r = World.room(d.target);
    s.currentRoom = r.id;

    if(!s.visited.includes(r.id)){
        s.visited.push(r.id);
    }

    // Registrar el desbloqueo de la Sala 1.
    if(esSala1 && !s.unlocked.includes("understanding")){
        s.unlocked.push("understanding");
    }

    Store.save();
    Game.changeRoom(r, d.spawn);
    UI.closeAll();

    if(r.type === "gallery" && !s.introsSeen.includes(r.id)){
        UI.showIntro(r);
    }

    Store.log("You entered " + r.name + ".");
}

 function examined(id){const s=Store.get();if(!s.examined.includes(id)){s.examined.push(id);Store.log("You have examined: "+MUSEUM.EXHIBITS.find(e=>e.id===id).title+".")}Store.save();check(Game.room);UI.refresh()}
 function startExhibit(e){kind="exhibit";target=e.id;list=[e.quiz];index=0;firstTry=true;question()}
 function startRoom(r){kind="room";target=r.id;list=MUSEUM.ROOM_QUIZZES[r.id]||[];index=0;firstTry=true;question()}
 function question(){UI.showQuestion(list[index],index+1,list.length)}
 function answer(n){const q=list[index],ok=n===q.correct;if(!ok)firstTry=false;UI.answerResult(ok,q.explanation,q.correct,n);document.getElementById("quiz-next").classList.remove("hidden")}
 function next(){index++;if(index<list.length){question();return}const s=Store.get(),key=kind==="exhibit"?"exhibitQuiz":"roomQuiz",old=s[key][target]||{completed:false,firstTry:false,attempts:0};s[key][target]={completed:true,firstTry:old.attempts===0&&firstTry,attempts:old.attempts+1};Store.log("You completed a questionnaire: "+target+".");Store.save();UI.close("quiz-panel");UI.toast("Completed questionnaire.");check(Game.room);UI.refresh()}
 function check(r){if(!r||r.type!=="gallery")return;const s=Store.get(),ex=MUSEUM.EXHIBITS.filter(e=>e.room===r.id);
 
 const exhibitsCompleted = ex.every(e =>
    s.examined.includes(e.id) &&
    s.exhibitQuiz[e.id]?.completed
);

const roomQuizCompleted = s.roomQuiz[r.id]?.completed;

if(!exhibitsCompleted || !roomQuizCompleted) return;
 
 if(s.completedRooms.includes(r.id))return;s.completedRooms.push(r.id);const perfect=ex.every(e=>s.exhibitQuiz[e.id]?.firstTry)&&s.roomQuiz[r.id]?.firstTry;const reward=MUSEUM.REWARDS[r.id];if(perfect&&!s.rewards.includes(r.id)){s.rewards.push(r.id);Store.log("You obtained "+reward.title+".")}const i=MUSEUM.ROOMS.findIndex(x=>x.id===r.id),next=MUSEUM.ROOMS[i+1];if(next&&!s.unlocked.includes(next.id))s.unlocked.push(next.id);Store.save();UI.completion(r,reward,perfect)}
 window.Interactions={interact,examined,startExhibit,startRoom,answer,next,check};
})();