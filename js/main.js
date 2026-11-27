(() => {
 const canvas=document.getElementById("game"),player=new Player();let room=World.room(Store.get().currentRoom)||World.room("lobby"),last=0,near=null,pressed=false;
 function frame(now){const dt=Math.min((now-last)/1000||0,.04);last=now;if(Store.get().started){player.update(dt,room);World.render(room,player,dt);near=UI.blocked()?null:World.nearest(player,room);const hint=document.getElementById("hint");if(near){hint.textContent=near.type==="door"?"E · Entrar: "+near.data.label:near.type==="exhibit"?"E · Examinar: "+near.data.title:"E · Interactuar";hint.classList.remove("hidden")}else hint.classList.add("hidden");if(player.keys.e&&!pressed){pressed=true;if(near)Interactions.interact(near,room)}if(!player.keys.e)pressed=false}else World.render(room,player,dt);requestAnimationFrame(frame)}
 
 function init(){
    World.init(canvas);
    UI.init();
    UI.setRoom(room);
    player.set(room.spawn.x,room.spawn.y);

    requestAnimationFrame(frame);
}

 window.Game={player,get room(){return room},changeRoom(r,spawn){room=r;player.set(spawn.x,spawn.y);UI.setRoom(r)}};
 addEventListener("DOMContentLoaded",init);
})();