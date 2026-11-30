(() => {
 let canvas,ctx,time=0;
 const room=id=>MUSEUM.ROOMS.find(r=>r.id===id);
 // Cargador de imágenes del suelo
 const floorImages = new Map();

 function loadFloorImage(src) {
  if (!src) return null;

  if (!floorImages.has(src)) {
   const img = new Image();
   img.src = src;
   floorImages.set(src, img);
  }

  return floorImages.get(src);
 }

 // Cargador de sprites de exhibiciones
  const exhibitImages = new Map();

  function loadExhibitImage(src) {
    if (!src) return null;

    if (!exhibitImages.has(src)) {
      const img = new Image();
      img.src = src;
      exhibitImages.set(src, img);
    }

    return exhibitImages.get(src);
  }

 function drawDefaultFloor(r, c, t) {
  for (let y = 0; y < r.height; y += t) {
    for (let x = 0; x < r.width; x += t) {

      ctx.fillStyle = ((x / t + y / t) % 2)
        ? c.floor2
        : c.floor1;

      ctx.fillRect(x, y, t, t);

      ctx.strokeStyle = "#8bc8d022";
      ctx.strokeRect(x, y, t, t);
    }
  }
}

  function drawExhibitSprite(e) {
    const img = loadExhibitImage(e.sprite);

    if (!img || !img.complete || img.naturalWidth === 0) {
      return false;
    }

    const w = e.spriteWidth || 100;
    const h = e.spriteHeight || 100;
    const offsetY = e.spriteOffsetY || 0;

    ctx.drawImage(
      img,
      e.x - w / 2,
      e.y - h / 2 + offsetY,
      w,
      h
    );

    return true;
  }

  // Dibujar suelo con patrón de respaldo
  function drawFloor(r, c, t) {
    const img = loadFloorImage(r.floorImage);
  
    if (img && img.complete && img.naturalWidth > 0) {
  
      ctx.save();
  
      if (r.floorImageMode === "cover") {
        // Mantener proporciones y cubrir toda la sala
        const scale = Math.max(
          r.width / img.width,
          r.height / img.height
        );
  
        const sw = r.width / scale;
        const sh = r.height / scale;
  
        const sx = (img.width - sw) / 2;
        const sy = (img.height - sh) / 2;
  
        ctx.drawImage(
          img,
          sx, sy, sw, sh,
          0, 0, r.width, r.height
        );
  
      } else if (r.floorImageMode === "stretch") {
        // Ajustar exactamente, aunque puede deformarse
        ctx.drawImage(img, 0, 0, r.width, r.height);
  
      } else {
        // Repetir la textura
        const pattern = ctx.createPattern(img, "repeat");
  
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, r.width, r.height);
        } else {
          ctx.restore();
          drawDefaultFloor(r, c, t);
          return;
        }
      }
  
      ctx.restore();
      return;
    }
  
    drawDefaultFloor(r, c, t);
  }

 function resize(){canvas.width=canvas.clientWidth*devicePixelRatio;canvas.height=canvas.clientHeight*devicePixelRatio}
 
 function render(r,p,dt){time+=dt;ctx.fillStyle="#071321";ctx.fillRect(0,0,canvas.width,canvas.height);
  const s=Math.min(canvas.width/r.width,canvas.height/r.height)*.94,ox=(canvas.width-r.width*s)/2,oy=(canvas.height-r.height*s)/2;ctx.save();ctx.translate(ox,oy);ctx.scale(s,s);

  // Limitar todo el dibujo al marco de la sala.
    ctx.beginPath();
    ctx.rect(0, 0, r.width, r.height);
    ctx.clip();

  const c = MUSEUM.SETTINGS.colors;
  const t = MUSEUM.SETTINGS.tileSize;
    
  drawFloor(r, c, t);

  const glow=ctx.createRadialGradient(r.width/2,r.height/2,20,r.width/2,r.height/2,350);glow.addColorStop(0,"#55d9e810");glow.addColorStop(1,"#55d9e800");ctx.fillStyle=glow;ctx.fillRect(0,0,r.width,r.height);
  walls(r);
  const items=[];(r.decorations||[]).forEach(d=>items.push({y:d.y,fn:()=>decoration(d)}));
  if(r.pedestal)items.push({y:r.pedestal.y+r.pedestal.height/2,fn:()=>pedestal(r.pedestal)});
  MUSEUM.EXHIBITS.filter(e=>e.room===r.id).forEach(e=>items.push({y:e.y+22,fn:()=>exhibit(e)}));
  items.push({y:p.y,fn:()=>p.draw(ctx)});items.sort((a,b)=>a.y-b.y).forEach(i=>i.fn());
  if(MUSEUM.SETTINGS.debugHitboxes)debug(r);ctx.restore();
 }
 function wallBlock(x,y,w,h){const c=MUSEUM.SETTINGS.colors;ctx.fillStyle="#07111d";ctx.fillRect(x,y,w,h);ctx.fillStyle=c.wall;ctx.fillRect(x,y,w,h-16);ctx.fillStyle=c.wallTop;ctx.fillRect(x,y,w,7);ctx.fillStyle="#376176";ctx.fillRect(x,y+h-16,w,16);ctx.strokeStyle="#6aa4b355";ctx.strokeRect(x,y,w,h)}
 function walls(r){const t=25,W=r.width,H=r.height;function edge(y,doors){let parts=[[0,W]];doors.forEach(d=>{let a=d.x-d.width/2,b=d.x+d.width/2;parts=parts.flatMap(([l,h])=>b<=l||a>=h?[[l,h]]:[[l,Math.max(l,a)],[Math.min(h,b),h]].filter(q=>q[1]>q[0]))});parts.forEach(([x,w])=>wallBlock(x,y,w,t))}
  edge(0,r.doors.filter(d=>d.y<50));edge(H-t,r.doors.filter(d=>d.y>H/2));wallBlock(0,t,t,H-2*t);wallBlock(W-t,t,t,H-2*t);
  r.doors.forEach(d=>{ctx.fillStyle="#55d9e833";ctx.fillRect(d.x-d.width/2,d.y,d.width,25);ctx.strokeStyle="#d6b56d";ctx.strokeRect(d.x-d.width/2,d.y,d.width,25)})}
 
  function pedestal(p) {
    ctx.save();

    const x = p.x;
    const y = p.y;
    const w = p.width;
    const h = p.height;
    const gold = MUSEUM.SETTINGS.colors.gold;

    // 1. Iluminación sobre el suelo
    const glow = ctx.createRadialGradient(
        x + w / 2, y + h + 8, 2,
        x + w / 2, y + h + 8, w * 0.85
    );
    glow.addColorStop(0, "rgba(75, 165, 210, 0.22)");
    glow.addColorStop(1, "rgba(75, 165, 210, 0)");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.ellipse(
        x + w / 2, y + h + 8,
        w * 0.85, 20, 0, 0, Math.PI * 2
    );
    ctx.fill();

    // 2. Sombra
    ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
    ctx.beginPath();
    ctx.ellipse(
        x + w / 2, y + h + 10,
        w * 0.7, 12, 0, 0, Math.PI * 2
    );
    ctx.fill();

    // 3. Cuerpo principal con degradado
    const body = ctx.createLinearGradient(x, y, x + w, y);
    body.addColorStop(0, "#0B2638");
    body.addColorStop(0.5, "#17435A");
    body.addColorStop(1, "#0A2233");

    ctx.fillStyle = body;
    ctx.fillRect(x, y + 15, w, h - 10);

    // Borde exterior dorado
    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y + 15, w, h - 10);

    // 4. Franja superior
    const top = ctx.createLinearGradient(x, y, x, y + 22);
    top.addColorStop(0, "#3C7185");
    top.addColorStop(1, "#1C465C");

    ctx.fillStyle = top;
    ctx.fillRect(x - 5, y + 5, w + 10, 20);

    ctx.strokeStyle = gold;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - 5, y + 5, w + 10, 20);

    // 5. Detalles luminosos laterales
    ctx.fillStyle = "#75B5CB";

    ctx.fillRect(x + 5, y + 32, 3, h - 35);
    ctx.fillRect(x + w - 8, y + 32, 3, h - 35);

    // 6. Panel interior
    ctx.strokeStyle = "rgba(120, 183, 204, 0.35)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 10, y + 31, w - 20, h - 32);

    // 7. Signo de interrogación
    ctx.shadowColor = "#E7BD69";
    ctx.shadowBlur = 12;

    ctx.fillStyle = "#E6BC69";
    ctx.font = "bold 34px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText("?", x + w / 2, y + h * 0.62);

    ctx.shadowBlur = 0;

    // 8. Pequeño detalle decorativo inferior
    ctx.fillStyle = gold;
    ctx.fillRect(x + w / 2 - 12, y + h - 2, 24, 2);

    ctx.restore();
}
 function exhibit(e) {
  // Animación vertical original
  const bob = Math.sin(time * 1.8 + e.x) * 5;

  ctx.save();
  ctx.translate(e.x, e.y + bob);

  // Sombra
  ctx.fillStyle = "#0007";
  ctx.beginPath();
  ctx.ellipse(0, 48, 38, 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Plataforma flotante
  ctx.fillStyle = "#1b4b62";
  ctx.beginPath();
  ctx.ellipse(0, 37, 38, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = e.color;
  ctx.stroke();

  // Círculo luminoso de la exhibición
  ctx.shadowColor = e.color;
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#153b50";
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = e.color;
  ctx.stroke();
  ctx.shadowBlur = 0;

  // Sprite o símbolo original
  const img = e.sprite ? loadExhibitImage(e.sprite) : null;

  if (img && img.complete && img.naturalWidth > 0) {
    const w = e.spriteWidth || 65;
    const h = e.spriteHeight || 65;
    const offsetY = e.spriteOffsetY || 0;

    ctx.drawImage(
      img,
      -w / 2,
      -h / 2 + offsetY,
      w,
      h
    );
  } else {
    ctx.fillStyle = e.color;
    ctx.font = "30px Georgia";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(e.symbol || "Φ", 0, 1);
  }

  ctx.restore();
}

 function decoration(d){ctx.save();if(d.type==="column"){ctx.fillStyle="#31566a";ctx.fillRect(d.x-12,d.y-22,24,38);ctx.fillStyle="#6b8790";ctx.fillRect(d.x-16,d.y-25,32,7);ctx.fillRect(d.x-16,d.y+12,32,7)}else if(d.type==="plant"){ctx.fillStyle="#173d40";ctx.beginPath();ctx.ellipse(d.x,d.y+7,19,10,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#5eaa88";for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(d.x+Math.cos(i*1.25)*9,d.y-8+Math.sin(i*1.25)*7,5,13,i*.7,0,Math.PI*2);ctx.fill()}}else if(d.type==="lamp"){ctx.fillStyle="#d6b56d";ctx.beginPath();ctx.arc(d.x,d.y,7,0,Math.PI*2);ctx.fill()}ctx.restore()}
 function collides(x,y,rad,r){const t=30;if(x-rad<t||x+rad>r.width-t)return true;const top=y-rad<t,bottom=y+rad>r.height-t;if(top||bottom){const d=r.doors.find(d=>Math.abs(x-d.x)<d.width/2-rad&&(top?d.y<50:d.y>r.height/2));if(!d)return true}
  if(r.pedestal&&x+rad>r.pedestal.x&&x-rad<r.pedestal.x+r.pedestal.width&&y+rad>r.pedestal.y&&y-rad<r.pedestal.y+r.pedestal.height)return true;
  return (r.decorations||[]).some(d=>d.type==="column"&&Math.hypot(x-d.x,y-d.y)<25+rad)}
 function nearest(p,r){let arr=[];MUSEUM.EXHIBITS.filter(e=>e.room===r.id).forEach(e=>arr.push({type:"exhibit",data:e,x:e.x,y:e.y}));if(r.pedestal)arr.push({type:"pedestal",data:r.pedestal,x:r.pedestal.x+r.pedestal.width/2,y:r.pedestal.y+r.pedestal.height/2});r.doors.forEach(d=>arr.push({type:"door",data:d,x:d.x,y:d.y<r.height/2?d.y+22:d.y-5}));let best=null,dist=Infinity;arr.forEach(a=>{let n=Math.hypot(p.x-a.x,p.y-a.y);if(n<dist){best=a;dist=n}});return dist<MUSEUM.SETTINGS.interactionDistance?best:null}
 function debug(r){ctx.strokeStyle="#ff5e5e";ctx.lineWidth=2;MUSEUM.EXHIBITS.filter(e=>e.room===r.id).forEach(e=>ctx.strokeRect(e.x-e.hitbox.width/2,e.y-e.hitbox.height/2,e.hitbox.width,e.hitbox.height));if(r.pedestal)ctx.strokeRect(r.pedestal.x,r.pedestal.y,r.pedestal.width,r.pedestal.height)}
 function init(c){canvas=c;ctx=c.getContext("2d");resize();addEventListener("resize",resize)}
 window.World={init,render,collides,nearest,room};
})();