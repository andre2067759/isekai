(() => {
  const canvas=document.getElementById("battleCanvas");
  if(!canvas) return;
  const ctx=canvas.getContext("2d");
  const W=900,H=340;
  const keys=new Set();
  const hero={x:170,y:252,hp:100,mp:60,face:1,attack:0,dodge:0,magic:0,invuln:0};
  const dummy={x:675,hp:100,max:100,flash:0};
  const projectiles=[];
  let last=0, message="Il manichino attende il tuo primo colpo.", attackLock=0, magicLock=0, dodgeLock=0;
  const $=id=>document.getElementById(id);
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function setMessage(s){message=s;$("combatMessage").textContent=s;}
  function updateHud(){
    $("heroHp").style.width=hero.hp+"%";$("heroMp").style.width=(hero.mp/60*100)+"%";$("enemyHp").style.width=(dummy.hp/dummy.max*100)+"%";
  }
  function attack(){
    if(attackLock>0)return;attackLock=.38;hero.attack=.22;
    const dx=dummy.x-hero.x;
    if(Math.abs(dx)<112&&Math.sign(dx||1)===hero.face){dummy.hp=Math.max(0,dummy.hp-18);dummy.flash=.18;setMessage("Colpo di spada! Il manichino perde 18 punti resistenza.");}
    else setMessage("Il fendente taglia l'aria. Avvicinati e guarda verso il bersaglio.");
    updateHud();checkDummy();
  }
  function magic(){
    if(magicLock>0)return;if(hero.mp<20){setMessage("Mana insufficiente: attendi che l'energia si rigeneri.");return;}
    magicLock=.8;hero.mp-=20;projectiles.push({x:hero.x+hero.face*24,y:hero.y-35,vx:hero.face*430,life:1});
    setMessage("Lancio di una scintilla arcana: il mana prende forma.");updateHud();
  }
  function dodge(){
    if(dodgeLock>0)return;dodgeLock=.75;hero.dodge=.22;hero.invuln=.22;hero.x=clamp(hero.x+hero.face*88,42,858);setMessage("Scatto! Andrea si riposiziona rapidamente.");
  }
  function checkDummy(){if(dummy.hp===0)setMessage("Addestramento completato! Hai dimostrato il controllo di spada e magia.");}
  function action(name){if(name==="left"){hero.face=-1;hero.x=clamp(hero.x-26,42,858);}if(name==="right"){hero.face=1;hero.x=clamp(hero.x+26,42,858);}if(name==="attack")attack();if(name==="magic")magic();if(name==="dodge")dodge();}
  function keydown(e){
    const k=e.key.toLowerCase();if(["arrowleft","arrowright","arrowup","arrowdown"," "].includes(k))e.preventDefault();
    keys.add(k);if(e.repeat)return;
    if(k===" "||k==="j")attack();if(k==="e"||k==="k")magic();if(k==="shift"||k==="l")dodge();
  }
  function keyup(e){keys.delete(e.key.toLowerCase());}
  window.addEventListener("keydown",keydown);window.addEventListener("keyup",keyup);
  document.querySelectorAll("[data-control]").forEach(btn=>{
    const name=btn.dataset.control;
    btn.addEventListener("pointerdown",e=>{e.preventDefault();btn.setPointerCapture?.(e.pointerId);action(name);});
  });
  $("resetArena").addEventListener("click",()=>{hero.x=170;hero.hp=100;hero.mp=60;dummy.hp=100;projectiles.length=0;updateHud();setMessage("Arena ripristinata. Prova a combinare spada, scatto e magia.");});
  function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();}
  function drawBackground(){
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#29233f");sky.addColorStop(.7,"#44304f");sky.addColorStop(1,"#171421");ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    ctx.fillStyle="#c7b5dc";ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(730,65,28,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
    ctx.fillStyle="#29243b";for(let i=0;i<8;i++){const x=i*135-30;ctx.beginPath();ctx.moveTo(x,230);ctx.lineTo(x+65,125+(i%3)*16);ctx.lineTo(x+145,230);ctx.fill();}
    ctx.fillStyle="#292033";ctx.fillRect(0,250,W,90);
    ctx.strokeStyle="#78608b";ctx.globalAlpha=.25;for(let x=0;x<W;x+=48){ctx.beginPath();ctx.moveTo(x,250);ctx.lineTo(x-25,340);ctx.stroke();}ctx.globalAlpha=1;
    ctx.fillStyle="#9b80a8";ctx.fillRect(0,248,W,3);
  }
  function drawHero(){
    ctx.save();ctx.translate(hero.x,hero.y);if(hero.invuln>0)ctx.globalAlpha=.55;
    ctx.fillStyle="#100e18";roundedRect(-13,-49,26,38,8);
    ctx.fillStyle="#e5c4b5";ctx.beginPath();ctx.arc(0,-57,12,0,Math.PI*2);ctx.fill();
    ctx.fillStyle="#090912";ctx.beginPath();ctx.arc(0,-62,13,Math.PI,Math.PI*2);ctx.fill();ctx.fillRect(-13,-63,5,13);ctx.fillRect(8,-64,5,12);
    ctx.fillStyle="#38234d";ctx.beginPath();ctx.moveTo(-14,-38);ctx.lineTo(14,-38);ctx.lineTo(22,0);ctx.lineTo(-22,0);ctx.fill();
    ctx.fillStyle="#9d7ac3";ctx.fillRect(-2,-36,4,30);
    ctx.strokeStyle="#d8d0e8";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(hero.face*12,-27);ctx.lineTo(hero.face*34,-38);if(hero.attack>0){ctx.lineTo(hero.face*70,-61);}else{ctx.lineTo(hero.face*45,-48);}ctx.stroke();
    ctx.strokeStyle="#b6a1cb";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hero.face*31,-42);ctx.lineTo(hero.face*42,-49);ctx.stroke();
    if(hero.attack>0){ctx.strokeStyle="#c8e8ff";ctx.lineWidth=4;ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(hero.face*25,-43,43,-.9,.45);ctx.stroke();}
    if(hero.dodge>0){ctx.fillStyle="#9a7bc0";ctx.globalAlpha=.3;ctx.beginPath();ctx.ellipse(-hero.face*28,-10,28,8,0,0,Math.PI*2);ctx.fill();}
    ctx.restore();
  }
  function drawDummy(){
    ctx.save();ctx.translate(dummy.x,235);ctx.fillStyle=dummy.flash>0?"#d9b7a0":"#8a684d";ctx.fillRect(-7,-65,14,64);ctx.fillRect(-25,-58,50,9);ctx.fillStyle="#4a3440";ctx.fillRect(-19,-77,38,13);ctx.strokeStyle="#d1aa79";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-29,-66);ctx.lineTo(29,-66);ctx.stroke();ctx.restore();
    ctx.fillStyle="#d8c6df";ctx.font="11px DM Sans";ctx.textAlign="center";ctx.fillText("BERSAGLIO",dummy.x,143);
  }
  function draw(){
    drawBackground();drawDummy();projectiles.forEach(p=>{ctx.fillStyle="#9adfff";ctx.shadowColor="#8bdcff";ctx.shadowBlur=15;ctx.beginPath();ctx.arc(p.x,p.y,8,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;});drawHero();
    ctx.fillStyle="#e9d8f4";ctx.font="10px DM Sans";ctx.textAlign="left";ctx.fillText("LYTH · AREA DI ADDESTRAMENTO",16,22);
  }
  function frame(t){
    const dt=Math.min(.035,(t-last)/1000||0);last=t;
    attackLock=Math.max(0,attackLock-dt);magicLock=Math.max(0,magicLock-dt);dodgeLock=Math.max(0,dodgeLock-dt);
    hero.attack=Math.max(0,hero.attack-dt);hero.dodge=Math.max(0,hero.dodge-dt);hero.invuln=Math.max(0,hero.invuln-dt);
    let dx=0;if(keys.has("a")||keys.has("arrowleft"))dx--;if(keys.has("d")||keys.has("arrowright"))dx++;
    if(dx){hero.face=Math.sign(dx);hero.x=clamp(hero.x+dx*190*dt,42,858);}
    if(hero.mp<60){hero.mp=Math.min(60,hero.mp+5*dt);updateHud();}
    for(let i=projectiles.length-1;i>=0;i--){const p=projectiles[i];p.x+=p.vx*dt;p.life-=dt;if(Math.abs(p.x-dummy.x)<18&&p.life>0){dummy.hp=Math.max(0,dummy.hp-28);dummy.flash=.18;p.life=0;setMessage("Magia centrata! Il bersaglio perde 28 punti resistenza.");updateHud();checkDummy();}if(p.life<=0||p.x<0||p.x>W)projectiles.splice(i,1);}
    dummy.flash=Math.max(0,dummy.flash-dt);draw();requestAnimationFrame(frame);
  }
  updateHud();requestAnimationFrame(frame);
})();