(() => {
 class Player{
  constructor(){this.x=450;this.y=470;this.r=MUSEUM.SETTINGS.playerRadius;this.speed=MUSEUM.SETTINGS.speed;this.keys={};this.walk=0;this.moving=false;
   addEventListener("keydown",e=>{const k=e.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","e"].includes(k))e.preventDefault();this.keys[k]=true});
   addEventListener("keyup",e=>this.keys[e.key.toLowerCase()]=false);addEventListener("blur",()=>this.keys={});}
  set(x,y){this.x=x;this.y=y}
  update(dt,room){if(UI.blocked()){this.moving=false;return}let dx=0,dy=0;
   if(this.keys.w||this.keys.arrowup)dy--;if(this.keys.s||this.keys.arrowdown)dy++;if(this.keys.a||this.keys.arrowleft)dx--;if(this.keys.d||this.keys.arrowright)dx++;
   const n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;this.moving=!!(dx||dy);if(this.moving){this.walk+=dt;const nx=this.x+dx*this.speed*dt,ny=this.y+dy*this.speed*dt;if(!World.collides(nx,this.y,this.r,room))this.x=nx;if(!World.collides(this.x,ny,this.r,room))this.y=ny}
   this.x=Math.max(35,Math.min(room.width-35,this.x));this.y=Math.max(35,Math.min(room.height-35,this.y))}
  draw(c){const bob=this.moving?Math.sin(this.walk*13)*2:0;c.save();c.translate(this.x,this.y+bob);c.fillStyle="#0007";c.beginPath();c.ellipse(0,8,15,7,0,0,Math.PI*2);c.fill();c.fillStyle="#18384b";c.beginPath();c.roundRect(-10,-2,20,23,7);c.fill();c.fillStyle=MUSEUM.SETTINGS.colors.player;c.beginPath();c.arc(0,-9,9,0,Math.PI*2);c.fill();c.fillStyle="#10283b";c.beginPath();c.arc(0,-12,9,Math.PI,Math.PI*2);c.fill();c.restore()}
 }
 window.Player=Player;
})();