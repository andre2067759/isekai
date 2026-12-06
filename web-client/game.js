(() => {
"use strict";
const $ = id => document.getElementById(id);
const canvas = $("gameCanvas");
const ctx = canvas.getContext("2d");
const miniCanvas = $("miniMap");
const miniCtx = miniCanvas ? miniCanvas.getContext("2d") : null;
ctx.imageSmoothingEnabled = false;
const VIEW_W = 960, VIEW_H = 540, TILE = 32, MAP_W = 40, MAP_H = 24;
const SAVE_KEY = "eclissi-pixel-save-v1";
const MAX_LEVEL = 100;
const defaults = {
  age: 6, level: 1, xp: 0, hp: 100, maxHp: 100, mp: 60, maxMp: 60,
  quest: 0, talkedElena: false, talkedLeon: false, trained: false, manaAwake: false,
  map: "village", x: 310, y: 465, kills: 0, sound: true, inventory: ["Coperta di lino", "Pozione curativa"],
  skill: ["Percezione del mana (latente)"], companions: [], equipment: {weapon:"Spada da allenamento",armor:"Abiti da viaggio",accessory:"Marchio del Primo"}, equipmentStats:{attack:0,defense:0,magic:0}, log: ["Andrea è nato a Lyth.", "Il Marchio del Primo Spadaccino è ricomparso."],
  campaignChapter: 1, unlockedChapter: 1, chaptersCompleted: [], sideCompleted: [], activeSideQuests: [],
  playSeconds: 0, coins: 25, materials: {legno: 0, minerale: 0, erbe: 0, cristalli: 0}, difficulty: "normal",
  settings: {volume: 0.65, particles: true, screenShake: true, autosave: true, uiScale: 1}
};
let state = loadState();
let mode = "title";
let keys = new Set();
let dialogueLines = [];
let dialogueIndex = 0;
let dialogueAfter = null;
let enemies = [];
let projectiles = [];
let enemyProjectiles = [];
let dummy = {x: 760, y: 462, hp: 70, max: 70, active: false, defeated: false};
let hero = {x: state.x, y: state.y, face: 1, attack: 0, dash: 0, hurt: 0, invuln: 0, walk: 0};
let attackCooldown = 0, magicCooldown = 0, dashCooldown = 0, ultimateCooldown = 0, enemyHitClock = 0;
let previous = 0, uiClock = 0, toastClock = 0;
let bossCinematic=null;
let audioContext = null, musicTimer = null, musicIndex = 0, masterVolume = state.settings?.volume ?? 0.65;
let soundEnabled = state.sound !== false;
const melody = [392,494,587,494,440,587,659,587,392,494,587,784,659,587,494,440];
const notes = {village:"LYTH · VILLAGGIO",forest:"BOSCO DI LYTH · RADURA"};
const questNames = [
  "Parla con Leon ed Elena",
  "Raggiungi Leon al cortile della fucina",
  "Completa l'allenamento con la spada",
  "Parla con Elena e risveglia il mana",
  "Raggiungi il sentiero della foresta",
  "Libera la radura dalle tre scintille oscure",
  "Esamina l'antico altare",
  "Capitolo I completato"
];
const questShort = ["UNA NUOVA VITA","LEGAMI DI FAMIGLIA","PRIMA LEZIONE","IL FILO DEL MANA","VERSO LA FORESTA","LA RADURA","IL SIGILLO ANTICO","IL RICHIAMO DEL PRIMO"];
const npcList = [
  {id:"elena",x:235,y:415,name:"ELENA",kind:"mother"},
  {id:"leon",x:600,y:415,name:"LEON",kind:"father"},
  {id:"sera",x:900,y:505,name:"SERA",kind:"villager"}
];
const villageTrees = [[2,3],[3,4],[12,3],[13,3],[25,4],[26,5],[34,3],[36,5],[3,19],[11,20],[28,20],[35,18],[37,19]];
const forestTrees = [[3,5],[5,4],[8,7],[11,4],[14,6],[17,3],[20,5],[23,4],[26,7],[29,3],[32,5],[35,4],[37,8],[6,19],[10,20],[15,18],[19,20],[25,19],[30,20],[34,18],[37,20]];
const blockedVillage = [
  {x:160,y:170,w:155,h:155},{x:520,y:170,w:170,h:155},{x:720,y:350,w:90,h:60},
  ...villageTrees.map(([x,y])=>({x:x*TILE+2,y:y*TILE+4,w:28,h:26}))
];
const blockedForest = forestTrees.map(([x,y])=>({x:x*TILE+2,y:y*TILE+4,w:28,h:28}));
function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    if(!saved || typeof saved !== "object" || Array.isArray(saved)) return structuredClone(defaults);
    const loaded = {...structuredClone(defaults), ...saved};
    const safeArray = (value, fallback) => Array.isArray(value) ? value.filter(x => typeof x === "string") : [...fallback];
    loaded.inventory = safeArray(saved.inventory, defaults.inventory);
    loaded.skill = [...new Set(safeArray(saved.skill, defaults.skill))];
    loaded.log = safeArray(saved.log, defaults.log).slice(0, 40);
    loaded.companions = safeArray(saved.companions, defaults.companions);
    loaded.chaptersCompleted = Array.isArray(saved.chaptersCompleted) ? saved.chaptersCompleted.filter(Number.isInteger) : [];
    loaded.sideCompleted = safeArray(saved.sideCompleted, []);
    loaded.activeSideQuests = Array.isArray(saved.activeSideQuests) ? saved.activeSideQuests.filter(q => q && typeof q === "object") : [];
    loaded.storyFlags = safeArray(saved.storyFlags, []);
    loaded.level = Math.max(1, Math.min(MAX_LEVEL, Math.floor(Number(saved.level) || 1)));
    loaded.xp = Math.max(0, Number(saved.xp) || 0);
    loaded.maxHp = Math.max(1, Number(saved.maxHp) || defaults.maxHp);
    loaded.maxMp = Math.max(1, Number(saved.maxMp) || defaults.maxMp);
    loaded.hp = Math.max(0, Math.min(loaded.maxHp, Number(saved.hp ?? loaded.maxHp) || 0));
    loaded.mp = Math.max(0, Math.min(loaded.maxMp, Number(saved.mp ?? loaded.maxMp) || 0));
    loaded.x = Number.isFinite(Number(saved.x)) ? Number(saved.x) : defaults.x;
    loaded.y = Number.isFinite(Number(saved.y)) ? Number(saved.y) : defaults.y;
    loaded.settings = {...defaults.settings, ...(saved.settings && typeof saved.settings === "object" ? saved.settings : {})};
    loaded.settings.volume = Math.max(0, Math.min(1, Number(loaded.settings.volume) || 0));
    loaded.settings.uiScale = Math.max(.8, Math.min(1.3, Number(loaded.settings.uiScale) || 1));
    loaded.settings.difficulty = ["story","normal","hard"].includes(loaded.settings.difficulty) ? loaded.settings.difficulty : "normal";
    loaded.equipment = {...defaults.equipment, ...(saved.equipment && typeof saved.equipment === "object" ? saved.equipment : {})};
    loaded.equipmentStats = {...defaults.equipmentStats, ...(saved.equipmentStats && typeof saved.equipmentStats === "object" ? saved.equipmentStats : {})};
    loaded.equipmentStats.attack = Math.max(0, Math.min(68, Number(loaded.equipmentStats.attack) || 0));
    loaded.equipmentStats.magic = Math.max(0, Math.min(68, Number(loaded.equipmentStats.magic) || 0));
    loaded.equipmentStats.defense = Math.max(0, Math.min(.5, Number(loaded.equipmentStats.defense) || 0));
    loaded.materials = {...defaults.materials, ...(saved.materials && typeof saved.materials === "object" ? saved.materials : {})};
    if(loaded.level >= MAX_LEVEL) loaded.xp = 0;
    else loaded.xp = Math.min(loaded.xp, xpForNextLevel(loaded.level) - 1);
    return loaded;
  } catch {
    return structuredClone(defaults);
  }
}
function saveState(showToast){
  state.x = hero.x; state.y = hero.y; state.sound = soundEnabled;
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); $("saveBtn").textContent = "SALVATO"; if(showToast) toast("Partita salvata su questo dispositivo."); setTimeout(()=>{$("saveBtn").textContent="SALVA";},900); }
  catch { toast("Impossibile salvare: memoria del browser non disponibile."); }
}
function logEvent(text){ state.log.unshift(text); state.log=state.log.slice(0,8); }
function toast(text){
  const el=$("toast"); el.textContent=text; el.classList.add("show");
  clearTimeout(toastClock); toastClock=setTimeout(()=>el.classList.remove("show"),2200);
}
function initAudio(){
  if(!soundEnabled) return;
  try{
    if(!audioContext) audioContext = new (window.AudioContext||window.webkitAudioContext)();
    if(audioContext.state==="suspended") audioContext.resume();
    if(!musicTimer){
      // Original ambient score: soft minor-key arpeggios, warm pads and a slow bass pulse.
      const scales={
        village:[196,233.08,261.63,293.66,349.23,392,349.23,293.66],
        forest:[174.61,207.65,233.08,261.63,311.13,349.23,311.13,261.63],
        default:[164.81,196,220,246.94,293.66,329.63,293.66,246.94]
      };
      musicTimer=setInterval(()=>{
        if(!soundEnabled || !audioContext || audioContext.state!=="running") return;
        const map=window.EclissiCore?.state?.map||"default";
        const scale=scales[map]||scales.default;
        const step=musicIndex%scale.length, root=scale[step];
        if(step===0||step===4||step===6) tone(root*2,.72,"sine",.018);
        tone(root,.58,"triangle",.014);
        if(step%2===0) tone(root/2,.95,"sine",.022);
        if(step%4===0){tone(root*1.25,1.05,"sine",.008);tone(root*1.5,1.15,"triangle",.006);}
        musicIndex++;
      },620);
    }
  }catch(e){ soundEnabled=false; $("soundBtn").textContent="♫ AUDIO OFF"; }
}
function tone(freq,duration,wave,gain){
  if(!soundEnabled || !audioContext) return;
  try{
    const osc=audioContext.createOscillator(), vol=audioContext.createGain();
    osc.type=wave||"square"; osc.frequency.value=freq; vol.gain.setValueAtTime((gain||0.035)*masterVolume,audioContext.currentTime);
    vol.gain.exponentialRampToValueAtTime(0.001,audioContext.currentTime+duration);
    osc.connect(vol); vol.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime+duration);
  }catch(e){}
}
function sfx(kind){
  if(!soundEnabled) return;
  const patterns={confirm:[[587,.09],[784,.16]],sword:[[180,.08],[330,.1],[520,.13]],magic:[[440,.12],[660,.16],[880,.24]],hit:[[130,.12],[98,.16]],level:[[392,.16],[494,.16],[587,.2],[784,.35]],step:[[220,.04]],dash:[[260,.06],[520,.12]],ultimate:[[110,.18],[220,.2],[440,.3]]};
  (patterns[kind]||patterns.confirm).forEach((n,i)=>setTimeout(()=>tone(n[0],n[1],"square",kind==="step"?.006:.026),i*65));
}
function toggleSound(){
  soundEnabled=!soundEnabled; state.sound=soundEnabled;
  $("soundBtn").textContent=soundEnabled?"♫ AUDIO ON":"♫ AUDIO OFF";
  if(soundEnabled){initAudio();sfx("confirm");} else if(audioContext){audioContext.suspend();}
  saveState(false);
}

function playCinematic(data){
 bossCinematic={title:String(data?.title||"CUSTODE"),subtitle:String(data?.subtitle||"UN NUOVO AVVERSARIO"),style:Number(data?.style||0)%8,start:performance.now(),duration:2600};
}
function drawCinematic(time){
 if(!bossCinematic)return;
 const c=bossCinematic,progress=(time-c.start)/c.duration;
 if(progress>=1){bossCinematic=null;return;}
 const fade=Math.min(1,progress*5,(1-progress)*4);
 ctx.save();ctx.globalAlpha=Math.max(0,fade);
 ctx.fillStyle="#080b16a8";ctx.fillRect(0,0,VIEW_W,VIEW_H);
 const cx=VIEW_W/2,cy=VIEW_H*.43,pulse=1+Math.sin(time/95)*.06;
 ctx.strokeStyle=["#8ed5dc","#b49bdf","#d89b67","#a99be8","#e2bd82","#8bc9c1","#c8a4df","#f0dfb8"][c.style];
 ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,cy,78*pulse,0,Math.PI*2);ctx.stroke();
 ctx.lineWidth=1;ctx.beginPath();ctx.arc(cx,cy,98/pulse,0,Math.PI*2);ctx.stroke();
 for(let i=0;i<12;i++){const a=i*Math.PI/6+time/700,r=78+Math.sin(time/180+i)*9;ctx.fillStyle="#f5e8c8";ctx.fillRect(cx+Math.cos(a)*r-2,cy+Math.sin(a)*r-2,4,4);}
 ctx.textAlign="center";ctx.shadowColor="#05060c";ctx.shadowBlur=12;ctx.fillStyle="#f6e8cb";ctx.font="bold 23px Courier New";ctx.fillText(c.title.toUpperCase(),cx,cy+145);
 ctx.fillStyle="#c7b9df";ctx.font="10px Courier New";ctx.fillText(c.subtitle.toUpperCase(),cx,cy+168);
 ctx.restore();
}
function showDialogue(lines,speaker,after){
  if(!Array.isArray(lines)) lines=[lines];
  dialogueLines=lines; dialogueIndex=0; dialogueAfter=after||null;
  $("speaker").textContent=speaker||"NARRATORE";
  $("dialogueText").textContent=dialogueLines[0]||"";
  $("dialogueBox").hidden=false;
}
function nextDialogue(){
  if($("dialogueBox").hidden) return;
  dialogueIndex++;
  if(dialogueIndex<dialogueLines.length){$("dialogueText").textContent=dialogueLines[dialogueIndex];sfx("confirm");}
  else{
    $("dialogueBox").hidden=true;
    const fn=dialogueAfter; dialogueAfter=null;
    if(fn) fn();
  }
}
function setPlaying(){
  $("startScreen").hidden=true; $("endScreen").hidden=true;
  mode="game"; hero.x=state.x; hero.y=state.y; changeMap(state.map,false);
  $("location").textContent=notes[state.map]||notes.village;
  updateUI(); saveState(false);
}
function newGame(){
  initAudio(); sfx("confirm");
  state=structuredClone(defaults); hero={x:310,y:465,face:1,attack:0,dash:0,hurt:0,invuln:0,walk:0};
  if(window.EclissiCampaign)window.EclissiCampaign.onNewGame();
  enemies=[];projectiles=[];enemyProjectiles=[];dummy={x:760,y:462,hp:70,max:70,active:false,defeated:false};
  $("startScreen").hidden=true; mode="game"; changeMap("village",false);
  showDialogue([
    "Il primo respiro nel nuovo mondo è leggero, quasi un sussurro. La luce di due lune lascia lentamente spazio al mattino.",
    "Nella piccola casa di pietra del Villaggio di Lyth, Elena stringe al petto il suo bambino. Accanto a lei, Leon, il fabbro, non riesce a distogliere lo sguardo.",
    "Il neonato apre gli occhi: azzurri e luminosi. Sulla mano destra compare un rombo nero. Per un istante il simbolo emana una luce viola.",
    "Lontano, sotto le rovine di un tempio, una voce attraversa la pietra: «Il Marchio del Primo Spadaccino è ricomparso».",
    "Sei anni dopo. Andrea è cresciuto tra il calore della famiglia e il rumore della fucina. Oggi qualcosa lo attende oltre la porta."
  ],"NARRATORE",()=>{
    state.age=6; state.map="village"; state.x=310; state.y=465; hero.x=310; hero.y=465;
    logEvent("Il Marchio del Primo Spadaccino si è risvegliato.");
    setPlaying(); updateUI(); saveState(false);
    toast("Usa E per parlare e scopri il Villaggio di Lyth.");
  });
}
function continueGame(){
  initAudio(); state=loadState(); soundEnabled=state.sound!==false;
  $("soundBtn").textContent=soundEnabled?"♫ AUDIO ON":"♫ AUDIO OFF";
  sfx("confirm"); setPlaying();
  if(window.EclissiCampaign)window.EclissiCampaign.onContinueGame();
  toast("Bentornato a Eldoria.");
}
function changeMap(name,save){
  const entering = state.map !== name;
  state.map=name;
  if(name==="forest"){
    if(entering){hero.x=90;hero.y=465;}
    if(state.quest===4) state.quest=5;
    enemies=[
      {x:360,y:445,hp:42,max:42,alive:true,cool:0,phase:0},
      {x:690,y:500,hp:42,max:42,alive:true,cool:0,phase:1},
      {x:930,y:420,hp:42,max:42,alive:true,cool:0,phase:2}
    ];
    projectiles=[];enemyProjectiles=[];
  } else { enemies=[]; projectiles=[];enemyProjectiles=[]; }
  $("location").textContent=notes[name];
  $("areaLabel").textContent=notes[name];
  if((name==="village"||name==="forest")&&window.EclissiItems)window.EclissiItems.setCheckpoint(name,hero.x,hero.y,name==="village"?"Casa di Lyth":"Ingresso del Bosco");
  if(save) saveState(false);
}
function updateUI(){
  const hpMax=Math.max(1,Number(state.maxHp)||100),mpMax=Math.max(1,Number(state.maxMp)||60);
  const xpNeed=xpForNextLevel(state.level);
  $("hpBar").style.width=(Math.max(0,Math.min(hpMax,Number(state.hp)||0))/hpMax*100)+"%";
  $("mpBar").style.width=(Math.max(0,Math.min(mpMax,Number(state.mp)||0))/mpMax*100)+"%";
  $("xpBar").style.width=(state.level>=MAX_LEVEL?100:Math.max(0,Math.min(100,(state.xp/xpNeed)*100)))+"%";
  $("hpText").textContent=Math.ceil(state.hp)+"/"+hpMax;
  $("mpText").textContent=Math.floor(state.mp)+"/"+mpMax;
  $("xpText").textContent=state.level>=MAX_LEVEL?"MAX":Math.floor(state.xp)+"/"+xpNeed;
  $("levelLabel").textContent="LV "+state.level+(state.level>=MAX_LEVEL?" · MAX":" · "+state.age+" ANNI");
  const activeCampaign=window.EclissiCampaign;
  if(activeCampaign && (activeCampaign.currentChapter>1 || state.chaptersCompleted?.includes(1))){
    const c=activeCampaign.chapters[activeCampaign.currentChapter-1];
    $("questText").textContent=activeCampaign.getCurrentMission?.()||c.mission;
    $("questShort").textContent="CAPITOLO "+String(c.id).padStart(2,"0")+" · "+c.title.toUpperCase();
  }else{
    $("questText").textContent=questNames[state.quest]||"Continua il viaggio";
    $("questShort").textContent="MISSIONE: "+(questShort[state.quest]||"AVVENTURA");
  }
  $("inventoryText").textContent="BORSA · "+state.inventory.length+" OGGETTI";
}
function xpForNextLevel(level=state.level){
  return 100 + Math.max(0, Math.floor(Number(level)||1)-1)*15;
}
function getBattleStats(){
  const level=Math.max(1,Math.min(MAX_LEVEL,Math.floor(Number(state.level)||1)));
  const skills=Math.min(24,new Set((state.skill||[]).filter(Boolean)).size);
  const attack=Math.max(0,Math.min(68,Number(state.equipmentStats?.attack)||0));
  const magic=Math.max(0,Math.min(68,Number(state.equipmentStats?.magic)||0));
  const defense=Math.max(0,Math.min(.5,Number(state.equipmentStats?.defense)||0));
  return {
    swordDamage:Math.round(18+Math.min(level,50)*.8+skills*.75+attack*.4),
    magicDamage:Math.round(28+Math.min(level,50)*.65+skills*.6+magic*.4),
    ultimateDamage:Math.round(100+Math.min(level,60)*2+attack),
    damageReduction:Math.round(defense*100),
    uniqueSkills:skills,
    level,
    maxLevel:MAX_LEVEL
  };
}
function incomingDamage(raw){
  const difficulty=window.EclissiCampaign?.getDamageMultiplier?.()??1;
  const reduction=Math.max(0,Math.min(.5,Number(state.equipmentStats?.defense)||0));
  const multiplier=Math.max(.55,Math.min(1.45,Number(difficulty)||1));
  return Math.max(.1,Math.round(Math.max(0,Number(raw)||0)*multiplier*(1-reduction)*10)/10);
}
function gainXP(amount){
  if(state.level>=MAX_LEVEL){state.level=MAX_LEVEL;state.xp=0;updateUI();return;}
  state.xp+=Math.max(0,Number(amount)||0);
  while(state.xp>=xpForNextLevel()&&state.level<MAX_LEVEL){
    state.xp-=xpForNextLevel();
    state.level++;
    state.maxHp+=8;
    state.maxMp+=5;
    state.hp=state.maxHp;
    state.mp=state.maxMp;
    logEvent("Andrea è salito al livello "+state.level+".");
    sfx("level");
  }
  if(state.level>=MAX_LEVEL)state.xp=0;
  updateUI();
}
function checkFamily(){
  if(state.quest===0 && state.talkedElena && state.talkedLeon){
    state.quest=1; logEvent("Leon ed Elena ti hanno affidato la prima giornata di allenamento.");
    showDialogue(["Leon si sistema il grembiule da fabbro e ti indica il cortile dietro la fucina. «Se vuoi imparare a proteggere qualcuno, comincia dalle basi. Vieni da me quando sei pronto».","Elena annuisce. «E ricordati: la forza senza attenzione non serve a nessuno»."],"ELENA E LEON");
    updateUI(); saveState(false);
  }
}
function interactNPC(npc){
  sfx("confirm");
  if(npc.id==="elena"){
    if(state.quest===3 && !state.manaAwake){
      showDialogue(["Elena posa una mano sulla tua. «La magia non si conquista con la forza. Ascolta il respiro, poi cerca il ritmo che senti sotto la pelle».","Una scintilla azzurra compare sul palmo. Il marchio risponde con un bagliore viola, poi torna silenzioso.","Hai risvegliato la Percezione del Mana. Ora puoi usare la magia con Q."],"ELENA",()=>{
        state.manaAwake=true; state.quest=4; state.mp=state.maxMp;
        state.skill=state.skill.filter(x=>x!=="Percezione del mana (latente)");state.skill.push("Scintilla arcana");
        logEvent("Percezione del mana risvegliata.");gainXP(25);updateUI();saveState(false);
      });
    } else if(!state.talkedElena){
      showDialogue(["Elena ti accoglie con un sorriso. «Andrea, oggi hai sei anni. Sei curioso di tutto e fai domande persino alle galline».","Ti sistema il mantello viola. «Qualunque strada sceglierai, ricorda che casa sarà sempre qui»."],"ELENA",()=>{
        state.talkedElena=true;logEvent("Hai parlato con Elena.");gainXP(10);checkFamily();updateUI();saveState(false);
      });
    } else {
      showDialogue(["«Non dimenticare di riposare e di ascoltare ciò che ti circonda», dice Elena. «Anche la magia ha bisogno di pazienza»."],"ELENA");
    }
  } else if(npc.id==="leon"){
    if(state.quest===1){
      showDialogue(["Leon ti conduce nel cortile della fucina. Un manichino di legno è pronto per l'allenamento.","«Piedi ben piantati. Guarda il bersaglio e non sprecare il movimento. Prova con la spada: premi SPAZIO o J».","Non è ancora il momento del Fendente Invisibile. Prima imparerai a controllare ogni singolo colpo."],"LEON",()=>{
        state.quest=2;state.trained=false;dummy={x:760,y:462,hp:70,max:70,active:true,defeated:false};
        state.inventory.push("Spada da allenamento");logEvent("È iniziato l'allenamento con Leon.");updateUI();saveState(false);
      });
    } else if(!state.talkedLeon){
      showDialogue(["Leon interrompe il lavoro e ti saluta con un cenno. «Un giorno costruirò una spada degna di te. Ma prima dovrai imparare a usarla».","La sua voce è severa, ma nei suoi occhi riconosci orgoglio."],"LEON",()=>{
        state.talkedLeon=true;logEvent("Hai parlato con Leon.");gainXP(10);checkFamily();updateUI();saveState(false);
      });
    } else {
      showDialogue(["«La lama segue il braccio, ma il braccio segue la mente», dice Leon. «Non avere fretta di imparare le tecniche più difficili»."],"LEON");
    }
  } else {
    showDialogue(["Sera, una viaggiatrice che vive a Lyth, indica il sentiero orientale. «Il bosco è tranquillo, ma al tramonto si vedono luci che non appartengono alle lucciole».","«Vicino alle rovine c'è un altare più antico del villaggio. Nessuno sa chi l'abbia costruito»."],"SERA");
  }
}
function interact(){
  if(mode!=="game" || !$("dialogueBox").hidden) return;
  if(window.EclissiCampaign && window.EclissiCampaign.handleInteract()) return;
  if(state.map==="village"){
    let closest=null,dist=100;
    npcList.forEach(n=>{const d=Math.hypot(n.x-hero.x,n.y-hero.y);if(d<dist){dist=d;closest=n;}});
    if(closest){interactNPC(closest);return;}
    if(dummy.active && Math.hypot(dummy.x-hero.x,dummy.y-hero.y)<82){showDialogue(["«Concentrati e colpisci quando sei a distanza», ricorda Leon dalla soglia della fucina."],"LEON");return;}
    if(state.quest>=4 && hero.x>1120 && hero.y>390){
      showDialogue(["Il sentiero oltre il villaggio scende verso il Bosco di Lyth. Tra i rami filtra una luce azzurra.","È il momento di scoprire da dove proviene."],"NARRATORE",()=>{
        changeMap("forest",true);toast("Nuova area: Bosco di Lyth.");saveState(false);
      });return;
    }
  } else {
    if(state.quest===6 && Math.hypot(1110-hero.x,350-hero.y)<105){
      showDialogue(["L'altare è composto da pietre nere, incise con lo stesso rombo che porti sulla mano.","Quando ti avvicini, le incisioni si accendono. Una figura fatta di luce appare per un istante: un guerriero con una spada rivolta verso il cielo.","«Erede del Primo… la lama non si mostra a chi cerca gloria. Si mostra a chi sceglie di proteggere».","Il marchio pulsa. Oltre le due lune, qualcosa risponde al richiamo."],"VOCE DEL SIGILLO",()=>{
        state.quest=7;state.inventory.push("Scheggia del Primo Sigillo");state.skill.push("Fendente Invisibile · bloccato");
        logEvent("L'antico altare ha riconosciuto Andrea.");gainXP(60);updateUI();saveState(false);
        $("endScreen").hidden=false;mode="ending";sfx("level");
      if(window.EclissiCampaign) window.EclissiCampaign.onChapterOneComplete();
      });return;
    }
  }
  toast("Non c'è nessuno abbastanza vicino. Avvicinati e premi E.");
}
function startAttack(){
  if(mode!=="game"||!$("dialogueBox").hidden||attackCooldown>0)return;
  attackCooldown=.38;hero.attack=.22;sfx("sword");
  if(state.map==="village" && dummy.active && !dummy.defeated){
    const dx=dummy.x-hero.x;
    if(Math.abs(dx)<100 && Math.sign(dx||1)===hero.face){
      dummy.hp=Math.max(0,dummy.hp-25);toast("Colpo preciso!");if(dummy.hp===0){
        dummy.active=false;dummy.defeated=true;state.trained=true;state.quest=3;
        state.skill.push("Taglio preciso");logEvent("Hai completato l'allenamento con Leon.");
        showDialogue(["Il manichino oscilla e si ferma. Leon annuisce. «Bene. Hai imparato a controllare il colpo, non solo a lanciarlo».","«Adesso vai da Elena. Il tuo marchio reagisce al mana: è ora di capire perché»."],"LEON",()=>{
          gainXP(45);updateUI();saveState(false);
        });
      }
    } else toast("Sei troppo lontano o stai guardando dalla parte sbagliata.");
  } else if(state.map==="forest"||window.EclissiCampaign?.worldMapCombat||window.EclissiCampaign?.dungeonActive){
    const enemy=enemies.find(e=>e.alive && Math.hypot(e.x-hero.x,e.y-hero.y)<92 && Math.sign(e.x-hero.x||1)===hero.face);
    if(enemy){damageEnemy(enemy,getBattleStats().swordDamage);}
    else toast("Il colpo non raggiunge nessun bersaglio.");
  } else toast("Non ci sono bersagli da colpire in quest'area.");
}
function damageEnemy(enemy,damage){
  enemy.hp=Math.max(0,enemy.hp-damage);enemy.flash=.18;sfx("hit");
  if(enemy.hp===0){enemy.alive=false;state.kills++;gainXP(18);logEvent("Una minaccia è stata sconfitta.");toast("Avversario sconfitto · +18 EXP");
    if(window.EclissiItems)window.EclissiItems.onEnemyDefeated(enemy);
    if(window.EclissiCampaign) window.EclissiCampaign.onEnemyDefeated(enemy);
  }
  if(state.map==="forest" && enemies.every(e=>!e.alive) && state.quest===5){
    state.quest=6;logEvent("La radura è libera dalle scintille oscure.");showDialogue(["Le ultime luci oscure si dissolvono. Il bosco torna silenzioso.","Al centro della radura, un altare di pietra nera si illumina al tuo arrivo. Il marchio sulla mano risponde."],"NARRATORE",()=>{updateUI();saveState(false);});
  }
  updateUI();
}
function castMagic(){
  if(mode!=="game"||!$("dialogueBox").hidden||magicCooldown>0)return;
  if(!state.manaAwake){toast("La magia non è ancora risvegliata. Parla con Elena.");return;}
  if(state.mp<18){toast("Mana insufficiente.");return;}
  state.mp-=18;magicCooldown=.48;projectiles.push({x:hero.x+hero.face*22,y:hero.y-25,vx:hero.face*390,life:1.7});sfx("magic");updateUI();
}
function startUltimate(){
  if(mode!=="game"||!$("dialogueBox").hidden||ultimateCooldown>0)return;
  if(!state.skill.includes("Fendente Invisibile")){toast("Il Fendente Invisibile sarà sbloccato nella storia avanzata.");return;}
  if(state.mp<40){toast("Mana insufficiente: il Fendente richiede 40 MP.");return;}
  const targets=enemies.filter(e=>e.alive&&Math.hypot(e.x-hero.x,e.y-hero.y)<290);
  if(!targets.length){toast("Nessun bersaglio nel raggio del Fendente.");return;}
  state.mp-=40;ultimateCooldown=9;sfx("magic");
  const damage=getBattleStats().ultimateDamage;
  targets.forEach(e=>damageEnemy(e,damage));
  hero.attack=.55;toast("FENDENTE INVISIBILE · "+targets.length+" bersagli colpiti");
  updateUI();
}
function dash(){
  if(mode!=="game"||!$("dialogueBox").hidden||dashCooldown>0)return;
  const dx=(keys.has("arrowleft")||keys.has("a")?-1:0)+(keys.has("arrowright")||keys.has("d")?1:0);
  const dy=(keys.has("arrowup")||keys.has("w")?-1:0)+(keys.has("arrowdown")||keys.has("s")?1:0);
  const dirX=dx||hero.face,dirY=dy;
  hero.x=clamp(hero.x+dirX*88,22,MAP_W*TILE-22);hero.y=clamp(hero.y+dirY*88,42,MAP_H*TILE-22);
  hero.invuln=.32;hero.dash=.22;dashCooldown=.8;sfx("step");
}
function nearestQuestMarker(){
  if(state.map==="village" && state.quest===1)return {x:600,y:415};
  if(state.map==="village" && state.quest>=4)return {x:1195,y:465};
  if(state.map==="forest" && state.quest===6)return {x:1110,y:350};
  return null;
}
function collision(x,y){
  if(x<18||y<40||x>MAP_W*TILE-18||y>MAP_H*TILE-20)return true;
  const blocks=state.map==="village"?blockedVillage:blockedForest;
  const inDungeon=!!window.EclissiCampaign?.dungeonActive;
  const inWorld=!!window.EclissiCampaign?.worldMapActive;
  const blockedByTrees=!inDungeon&&!inWorld&&blocks.some(b=>x+10>b.x&&x-10<b.x+b.w&&y>b.y&&y-9<b.y+b.h);
  return blockedByTrees||(window.EclissiCampaign?.isBlocked?.(x,y)||false);
}
function moveHero(dt){
  let dx=0,dy=0;
  if(keys.has("arrowleft")||keys.has("a"))dx--;
  if(keys.has("arrowright")||keys.has("d"))dx++;
  if(keys.has("arrowup")||keys.has("w"))dy--;
  if(keys.has("arrowdown")||keys.has("s"))dy++;
  if(dx||dy){
    const len=Math.hypot(dx,dy);dx/=len;dy/=len;hero.face=dx?Math.sign(dx):hero.face;hero.walk+=dt*10;
    const nx=hero.x+dx*154*dt,ny=hero.y+dy*154*dt;
    if(!collision(nx,hero.y))hero.x=nx;
    if(!collision(hero.x,ny))hero.y=ny;
  }
  if(state.map==="village" && state.quest>=4 && hero.x>1170 && hero.y>390){
    showDialogue(["Lasci le ultime case alle spalle. Il sentiero si inoltra tra alberi sempre più fitti."],"NARRATORE",()=>{changeMap("forest",true);});
  }
}
function updateEnemies(dt){
  enemies.forEach(e=>{
    if(!e.alive)return;
    const d=Math.hypot(hero.x-e.x,hero.y-e.y);
    if(d<(e.alertRange||255) && d>30){
      const vx=(hero.x-e.x)/d,vy=(hero.y-e.y)/d,speed=e.speed||27;
      e.x+=vx*speed*dt;e.y+=vy*speed*dt;
    }
    e.phase+=dt*(e.isBoss?2.2:4);e.cool=Math.max(0,e.cool-dt);e.flash=Math.max(0,(e.flash||0)-dt);
    if(e.isBoss && !e.phaseTwo && e.hp<=e.max*.5){
      e.phaseTwo=true;e.speed=(e.speed||16)*1.4;e.touchDamage=(e.touchDamage||10)+4;
      e.attackInterval=Math.max(.55,(e.attackInterval||1.1)*.78);
      playCinematic({title:"FASE II · "+e.name,subtitle:"IL CUSTODE CAMBIA SCHEMA",style:e.bossArchetype??e.pattern??0});
      if(window.EclissiCore)window.EclissiCore.toast("Il custode cambia schema: osserva il nuovo ritmo!");
    }
    if(d<(e.contactRange||34) && e.cool<=0 && hero.invuln<=0){
      const incoming=incomingDamage(e.touchDamage||8);state.hp=Math.max(0,state.hp-incoming);hero.hurt=.2;hero.invuln=.7;e.cool=e.attackInterval||1.05;sfx("hit");
      if(state.settings?.screenShake){canvas.classList.remove("impact-shake");void canvas.offsetWidth;canvas.classList.add("impact-shake");}
      updateUI();
      if(state.hp===0){
        if(window.EclissiItems)window.EclissiItems.onPlayerDefeated();
        else{state.hp=state.maxHp;hero.x=90;hero.y=465;state.x=hero.x;state.y=hero.y;showDialogue(["Le scintille oscure ti costringono a ritirarti. Ritrovi le forze sul sentiero, poco lontano dalla radura.","Puoi riprovare: le creature rimaste ti attendono."],"NARRATORE",()=>{updateUI();});}
      }
    }
  });
  for(const e of enemies){
    if(!e.alive||!e.isBoss)continue;
    e.specialTimer=(e.specialTimer??2.3)-dt;
    if(e.specialTimer<=0){
      const dx=hero.x-e.x,dy=hero.y-(e.y-28),baseAngle=Math.atan2(dy,dx);
      const style=(e.bossArchetype??e.pattern??0)%8,speed=(e.phaseTwo?320:230)+(style*9);
      let angles=[];
      if(style===0)angles=[baseAngle];
      else if(style===1)angles=[baseAngle-.34,baseAngle,baseAngle+.34];
      else if(style===2)angles=[baseAngle-.62,baseAngle+.62];
      else if(style===3)angles=Array.from({length:8},(_,i)=>i*Math.PI/4+e.phase*.12);
      else if(style===4)angles=[0,Math.PI/2,Math.PI,Math.PI*1.5];
      else if(style===5)angles=[baseAngle-.9,baseAngle-.45,baseAngle,baseAngle+.45,baseAngle+.9];
      else if(style===6)angles=[baseAngle-.22,baseAngle,baseAngle+.22,baseAngle-.66,baseAngle+.66];
      else angles=Array.from({length:6},(_,i)=>baseAngle+i*Math.PI/3+e.phase*.2);
      const colors=["#d9b8ff","#8fe5ef","#f4bf83","#c8a6f5","#fff0bd","#e6a16c","#b6d9ff","#f4d8ff"];
      angles.forEach((angle,i)=>{
        const velocity=style===3?speed*.78:speed;
        enemyProjectiles.push({x:e.x,y:e.y-28,vx:Math.cos(angle)*velocity,vy:Math.sin(angle)*velocity,life:style===3?3:2.5,damage:(e.touchDamage||10)*(style===3?.48:.58),color:colors[style],bossStyle:style});
      });
      e.specialTimer=e.phaseTwo?Math.max(.9,1.65-style*.06):Math.max(1.35,2.7-style*.1);
    }
  }
  for(let i=enemyProjectiles.length-1;i>=0;i--){
    const p=enemyProjectiles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;
    if(Math.hypot(hero.x-p.x,hero.y-25-p.y)<17&&hero.invuln<=0){
      const incoming=incomingDamage(p.damage);
      state.hp=Math.max(0,state.hp-incoming);hero.hurt=.18;hero.invuln=.55;sfx("hit");
      if(state.settings?.screenShake){canvas.classList.remove("impact-shake");void canvas.offsetWidth;canvas.classList.add("impact-shake");}
      updateUI();
      if(state.hp<=0){if(window.EclissiItems)window.EclissiItems.onPlayerDefeated();else{state.hp=state.maxHp;hero.x=90;hero.y=465;showDialogue(["Un'onda di energia ti costringe a riprendere fiato. Il custode resta nella radura.","Osserva il ritmo dei suoi colpi e scegli quando avvicinarti."],"NARRATORE",()=>updateUI());}}
      p.life=0;
    }
    if(p.life<=0||p.x<0||p.x>MAP_W*TILE||p.y<0||p.y>MAP_H*TILE)enemyProjectiles.splice(i,1);
  }
  for(let i=projectiles.length-1;i>=0;i--){
    const p=projectiles[i];p.x+=p.vx*dt;p.life-=dt;
    const target=enemies.find(e=>e.alive&&Math.hypot(e.x-p.x,e.y-p.y)<22);
    if(target){damageEnemy(target,getBattleStats().magicDamage);p.life=0;}
    if(p.life<=0||p.x<0||p.x>MAP_W*TILE)projectiles.splice(i,1);
  }
}
function drawPixelPerson(x,y,palette,frame,face){
  const px=(a,b,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x+a),Math.round(y+b),w,h);};
  ctx.fillStyle="#10131d88";ctx.fillRect(x-12,y-2,24,5);
  px(-8,-31,16,15,palette.coat);px(-10,-19,8,15,palette.coatDark);px(2,-19,8,15,palette.coatDark);
  px(-7,-16,5,11,"#29253b");px(3,-16,5,11,"#29253b");
  px(-7,-43,14,13,palette.skin);px(-9,-47,18,8,palette.hair);
  px(-9,-42,4,8,palette.hair);px(5,-44,4,7,palette.hair);
  px(face>=0?2:-5,-38,3,3,palette.eye);
  px(-2,-24,4,4,palette.trim);px(-1,-30,3,5,palette.trim);
  if(frame){px(-10,-15,6,3,palette.trim);px(4,-15,6,3,palette.trim);}
}
function drawHero(){
  const palette={coat:"#49396b",coatDark:"#26233e",skin:"#e9bd9c",hair:"#10111d",eye:"#66d5f3",trim:"#bda0e8"};
  const moving=Math.floor(hero.walk)%2;
  ctx.save();
  const aura=ctx.createRadialGradient(hero.x,hero.y-18,3,hero.x,hero.y-18,39);
  aura.addColorStop(0,"#a98be52b");aura.addColorStop(1,"#a98be500");
  ctx.fillStyle=aura;ctx.beginPath();ctx.ellipse(hero.x,hero.y-17,39,43,0,0,Math.PI*2);ctx.fill();
  ctx.restore();
  drawPixelPerson(hero.x,hero.y,palette,moving,hero.face);
  ctx.fillStyle="#6e5797";ctx.fillRect(hero.x-10,hero.y-29,2,12);ctx.fillRect(hero.x+8,hero.y-29,2,12);
  ctx.fillStyle="#d0b4f4";ctx.fillRect(hero.x-8,hero.y-32,4,2);ctx.fillRect(hero.x+4,hero.y-32,4,2);
  ctx.fillStyle="#11101d";ctx.fillRect(hero.x+hero.face*8,hero.y-15,3,4);
  ctx.fillStyle="#9de9ff";ctx.fillRect(hero.x+hero.face*8,hero.y-15,2,2);
  ctx.fillStyle="#d8d2e8";ctx.fillRect(hero.x-13,hero.y-25,3,10);
  ctx.fillStyle="#765f9e";ctx.fillRect(hero.x-14,hero.y-27,5,3);
  ctx.fillStyle="#b49ae8";ctx.fillRect(hero.x-2,hero.y-23,4,4);
  if(hero.attack>0){
    ctx.save();ctx.shadowColor="#8bdfff";ctx.shadowBlur=12;
    ctx.strokeStyle="#d8efff";ctx.lineWidth=4;ctx.beginPath();
    ctx.arc(hero.x+hero.face*19,hero.y-29,29,hero.face>0?-1.35:-1.8,hero.face>0?.55:2.1,hero.face<0);ctx.stroke();
    ctx.fillStyle="#f1e9d4";ctx.fillRect(hero.x+hero.face*22-2,hero.y-54,4,26);
    ctx.restore();
  }
  if(hero.dash>0){
    ctx.save();ctx.globalAlpha=.72;ctx.fillStyle="#bba0e6";ctx.fillRect(hero.x-24,hero.y-24,12,22);
    ctx.globalAlpha=.42;ctx.fillRect(hero.x-43,hero.y-18,10,16);ctx.restore();
  }
}
function drawNpc(npc){
  const palettes={
    elena:{coat:"#728a91",coatDark:"#425e68",skin:"#edc7ad",hair:"#925d49",eye:"#6cb9d0",trim:"#d6c6a6"},
    leon:{coat:"#9a6348",coatDark:"#5b3e39",skin:"#d9a77e",hair:"#51403b",eye:"#91c9ce",trim:"#d9ab6e"},
    sera:{coat:"#637b65",coatDark:"#3a5746",skin:"#c99470",hair:"#cab27d",eye:"#8cdae3",trim:"#d9c99c"}
  };
  drawPixelPerson(npc.x,npc.y,palettes[npc.id],0,1);
  ctx.fillStyle="#f1e8d2";ctx.font="10px Courier New";ctx.textAlign="center";ctx.fillText(npc.name,npc.x,npc.y-55);
}
function drawTree(tx,ty,forest){
  const x=tx*TILE,y=ty*TILE,p=window.EclissiCampaign?.getPalette?.();
  ctx.fillStyle="#151c25";ctx.fillRect(x+12,y+16,9,23);
  ctx.fillStyle=forest?(p?.treeDark||"#244a45"):"#315d4a";ctx.fillRect(x+2,y+2,29,21);
  ctx.fillStyle=forest?(p?.tree||"#376c59"):"#447859";ctx.fillRect(x+7,y-4,18,25);
  ctx.fillStyle=forest?(p?.treeLight||"#59846b"):"#6c9860";ctx.fillRect(x+8,y+1,7,5);
  ctx.fillStyle="#7a9e70";ctx.fillRect(x+20,y+8,4,4);
  ctx.fillStyle="#1d382f";ctx.fillRect(x+3,y+17,5,5);
}
function drawHouse(x,y,w,h,smith){
  ctx.fillStyle="#121725";ctx.fillRect(x-5,y+h-3,w+10,11);
  ctx.fillStyle=smith?"#75634c":"#9d8269";ctx.fillRect(x,y+24,w,h-24);
  ctx.fillStyle=smith?"#514c4c":"#65526a";
  ctx.beginPath();ctx.moveTo(x-12,y+30);ctx.lineTo(x+w/2,y-18);ctx.lineTo(x+w+12,y+30);ctx.closePath();ctx.fill();
  ctx.fillStyle=smith?"#8e7357":"#ad8e75";ctx.fillRect(x+8,y+31,w-16,h-39);
  ctx.fillStyle="#46364c";ctx.fillRect(x+w/2-13,y+h-48,26,48);
  ctx.fillStyle="#d3ac6f";ctx.fillRect(x+w/2+7,y+h-26,3,3);
  ctx.fillStyle="#8ac4d2";ctx.fillRect(x+17,y+43,19,17);ctx.fillRect(x+w-36,y+43,19,17);
  ctx.fillStyle="#314b59";ctx.fillRect(x+25,y+43,3,17);ctx.fillRect(x+17,y+50,19,3);
  ctx.fillStyle="#d7bb8b";ctx.fillRect(x+7,y+24,w-14,4);
  if(smith){ctx.fillStyle="#ef9a52";ctx.fillRect(x+w-25,y+h-40,12,14);ctx.fillStyle="#ffe09a";ctx.fillRect(x+w-22,y+h-38,6,8);}
  ctx.fillStyle="#efe1bd";ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillText(smith?"FUCINA DI LEON":"CASA DI FAMIGLIA",x+w/2,y+h+14);
}
function drawTile(x,y,forest){
  const seed=(x*73+y*131+(forest?917:17))%11,p=window.EclissiCampaign?.getPalette?.();
  ctx.fillStyle=forest?(seed<3?(p?.ground1||"#284b46"):(p?.ground2||"#315b4b")):(seed<3?"#527d52":"#5d8959");
  ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
  if(seed===4||seed===8){ctx.fillStyle=forest?(p?.grass||"#426c56"):"#78a766";ctx.fillRect(x*TILE+8,y*TILE+10,3,3);ctx.fillRect(x*TILE+22,y*TILE+22,3,3);}
  const path=forest?(y>=14&&y<=16 || (x>=32&&y>=10&&y<=16)):(y>=13&&y<=16 || (x>=6&&x<=7&&y>=8&&y<=14) || (x>=17&&x<=18&&y>=8&&y<=14) || (x>=28&&x<=36&&y>=13&&y<=15));
  if(path){
    ctx.fillStyle=forest?(p?.path||"#897455"):"#a68b64";ctx.fillRect(x*TILE,y*TILE,TILE,TILE);
    ctx.fillStyle="#c6a879";ctx.fillRect(x*TILE+5,y*TILE+6,5,3);ctx.fillRect(x*TILE+21,y*TILE+23,4,3);
    ctx.fillStyle="#745f4d";ctx.fillRect(x*TILE+14,y*TILE+15,3,2);
  }
  if(!forest && x>=22&&x<=24&&y>=8&&y<=10){ctx.fillStyle="#4a8ba0";ctx.fillRect(x*TILE,y*TILE,TILE,TILE);ctx.fillStyle="#83c2ce";ctx.fillRect(x*TILE+5,y*TILE+5,9,3);}
  if(forest && ((x===20&&y===11)||(x===21&&y===11)||(x===20&&y===12))){ctx.fillStyle="#416f7e";ctx.fillRect(x*TILE,y*TILE,TILE,TILE);}
}
function drawDummy(){
  if(!dummy.active)return;
  const x=dummy.x,y=dummy.y;
  ctx.fillStyle="#171821";ctx.fillRect(x-5,y-3,10,5);
  ctx.fillStyle="#96714d";ctx.fillRect(x-5,y-57,10,53);ctx.fillRect(x-23,y-48,46,8);
  ctx.fillStyle="#553c39";ctx.fillRect(x-13,y-69,26,13);
  ctx.fillStyle="#d4ae76";ctx.fillRect(x-2,y-67,4,8);ctx.fillRect(x-29,y-51,5,8);ctx.fillRect(x+24,y-51,5,8);
  ctx.fillStyle="#e8d6ac";ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillText("BERSAGLIO",x,y-78);
  ctx.fillStyle="#191622";ctx.fillRect(x-25,y-88,50,5);ctx.fillStyle="#d77e7e";ctx.fillRect(x-24,y-87,48*dummy.hp/dummy.max,3);
}
function drawWisp(e){
  const p=window.EclissiCampaign?.getPalette?.();
  const pulse=Math.sin(e.phase)*(e.isBoss?2:3),x=e.x,y=e.y+pulse,scale=e.isBoss?(p?.bossScale||1.8):1;
  ctx.fillStyle="#16263099";ctx.fillRect(x-13*scale,y-3,26*scale,5);
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  const body=e.flash>0?"#f5f3dd":(e.isBoss?(p?.accent||e.bodyColor||"#ac89df"):(p?.enemy||"#5c9db1"));
  ctx.fillStyle=body;
  ctx.fillRect(-9,-25,18,19);ctx.fillRect(-14,-19,28,10);
  if(e.isBoss){
    const style=(e.bossArchetype??e.pattern??0)%8;
    if(style===0){ctx.fillRect(-19,-29,8,17);ctx.fillRect(11,-29,8,17);ctx.fillRect(-5,-38,10,14);ctx.fillRect(-25,-8,7,16);ctx.fillRect(18,-8,7,16);}
    if(style===1){ctx.fillRect(-28,-28,12,24);ctx.fillRect(16,-28,12,24);ctx.fillRect(-5,-45,10,18);}
    if(style===2){ctx.fillRect(-31,-22,17,8);ctx.fillRect(14,-22,17,8);ctx.fillRect(-7,-42,14,16);}
    if(style===3){ctx.strokeStyle="#d9c4ff";ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,-22,28+Math.sin(e.phase)*3,0,Math.PI*2);ctx.stroke();ctx.fillRect(-4,-49,8,12);}
    if(style===4){ctx.fillRect(-22,-34,10,20);ctx.fillRect(12,-34,10,20);ctx.fillRect(-15,-46,30,7);ctx.fillRect(-4,-55,8,9);}
    if(style===5){ctx.fillRect(-27,-27,54,10);ctx.fillRect(-22,-38,44,12);ctx.fillRect(-16,-7,8,14);ctx.fillRect(8,-7,8,14);}
    if(style===6){ctx.fillRect(-23,-35,8,20);ctx.fillRect(15,-35,8,20);ctx.fillRect(-12,-44,24,7);ctx.fillRect(-4,-18,8,13);}
    if(style===7){ctx.fillRect(-26,-23,10,10);ctx.fillRect(16,-23,10,10);ctx.fillRect(-5,-49,10,20);ctx.fillRect(-17,-39,34,5);}
  }
  ctx.fillStyle=p?.enemyLight||"#a9e9ea";ctx.fillRect(-5,-20,4,4);ctx.fillRect(3,-20,4,4);
  ctx.fillStyle="#d2f3e8";ctx.fillRect(-3,-9,6,5);
  ctx.fillStyle="#162c45";ctx.fillRect(-5,-2,4,5);ctx.fillRect(2,-2,4,5);
  ctx.restore();
  const barW=e.isBoss?76:44;
  ctx.fillStyle="#f0ead4";ctx.fillRect(x-barW/2,y-(e.isBoss?60:42),barW,4);
  ctx.fillStyle=e.isBoss?"#b48de0":"#d77e7e";ctx.fillRect(x-barW/2+1,y-(e.isBoss?59:41),(barW-2)*Math.max(0,e.hp/e.max),2);
  if(e.isBoss||e.hp<e.max){
    ctx.font="8px Courier New";ctx.textAlign="center";ctx.fillStyle="#f5ead0";
    ctx.fillText("HP "+Math.ceil(e.hp)+"/"+e.max,x,y-(e.isBoss?66:48));
  }
}
function drawAltar(){
  const x=1110,y=350;
  ctx.fillStyle="#17202b";ctx.fillRect(x-40,y+6,80,24);
  ctx.fillStyle="#596477";ctx.fillRect(x-34,y-5,68,16);ctx.fillRect(x-25,y-20,50,15);
  ctx.fillStyle="#20283b";ctx.fillRect(x-17,y-47,34,29);
  ctx.fillStyle="#ac89df";ctx.fillRect(x-3,y-40,6,22);ctx.fillRect(x-12,y-32,24,6);
  ctx.fillStyle="#d5c7f5";ctx.fillRect(x-2,y-54,4,4);
  ctx.fillStyle="#f0dfb8";ctx.font="10px Courier New";ctx.textAlign="center";ctx.fillText("ALTARE ANTICO",x,y+45);
}
function drawWorld(){
  const forest=state.map==="forest";
  const cameraX=clamp(hero.x-VIEW_W/2,0,MAP_W*TILE-VIEW_W);
  const cameraY=clamp(hero.y-VIEW_H/2,0,MAP_H*TILE-VIEW_H);
  ctx.save();ctx.translate(-Math.floor(cameraX),-Math.floor(cameraY));
  for(let y=0;y<MAP_H;y++)for(let x=0;x<MAP_W;x++)drawTile(x,y,forest);
  if(forest){
    if(!window.EclissiCampaign?.dungeonActive){
      forestTrees.forEach(([x,y])=>drawTree(x,y,true));
      drawAltar();
      enemies.forEach(e=>{if(e.alive)drawWisp(e);});
      enemyProjectiles.forEach(p=>{ctx.fillStyle=p.color||"#f1ba79";ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle="#fff3d4";ctx.fillRect(p.x-2,p.y-2,4,4);});
      projectiles.forEach(p=>{ctx.fillStyle="#a7eaff";ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle="#efffff";ctx.fillRect(p.x-2,p.y-2,4,4);});
    }
  }else{
    villageTrees.forEach(([x,y])=>drawTree(x,y,false));
    drawHouse(160,170,155,155,false);drawHouse(520,170,170,155,true);
    ctx.fillStyle="#879c9c";ctx.fillRect(730,362,70,42);ctx.fillStyle="#c8d6c1";ctx.fillRect(743,370,44,23);
    npcList.forEach(drawNpc);drawDummy();
    ctx.fillStyle="#8d7b5c";ctx.fillRect(1174,440,40,66);ctx.fillStyle="#d6c28a";ctx.fillRect(1182,448,23,50);
    ctx.fillStyle="#f0e2bd";ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillText("BOSCO",1195,430);
  }
  if(window.EclissiCampaign) window.EclissiCampaign.drawWorldOverlay(cameraX,cameraY);
  drawHero();
  const marker=nearestQuestMarker();
  if(marker){
    const bob=Math.sin(performance.now()/190)*4;
    ctx.fillStyle="#f8da8e";ctx.fillRect(marker.x-3,marker.y-67+bob,6,6);ctx.fillRect(marker.x-7,marker.y-63+bob,14,3);
  }
  ctx.restore();
  const grad=ctx.createLinearGradient(0,0,0,VIEW_H);grad.addColorStop(0,"#101a2800");grad.addColorStop(1,"#070b1580");
  ctx.fillStyle=grad;ctx.fillRect(0,0,VIEW_W,VIEW_H);
  // Slow drifting motes and a restrained vignette add depth to both regions.
  const ambience=performance.now()/1000,forestMood=state.map==="forest";
  ctx.save();
  for(let i=0;i<22;i++){
    const px=((i*97+Math.sin(ambience*.23+i*2.1)*25+ambience*(forestMood?5:2))%VIEW_W+VIEW_W)%VIEW_W;
    const py=((i*53+Math.cos(ambience*.19+i*1.7)*19-ambience*(forestMood?3:1))%VIEW_H+VIEW_H)%VIEW_H;
    const alpha=.18+.22*(.5+.5*Math.sin(ambience*1.4+i));
    ctx.globalAlpha=alpha;ctx.fillStyle=forestMood?"#a8e7d2":"#f4d7a2";
    ctx.fillRect(Math.floor(px),Math.floor(py),2,2);
  }
  ctx.globalAlpha=1;
  const vignette=ctx.createRadialGradient(VIEW_W/2,VIEW_H/2,VIEW_H*.2,VIEW_W/2,VIEW_H/2,VIEW_W*.72);
  vignette.addColorStop(0,"#05091700");vignette.addColorStop(1,"#05091755");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,VIEW_W,VIEW_H);
  ctx.restore();
  drawMiniMap();
}
function drawMiniMap(){
  if(!miniCtx||mode==="title")return;
  const m=miniCtx;m.imageSmoothingEnabled=false;
  m.fillStyle=state.map==="forest"?"#203b3d":"#476648";m.fillRect(0,0,160,100);
  m.fillStyle=state.map==="forest"?"#857353":"#a88a60";
  if(state.map==="forest"){m.fillRect(0,52,160,17);m.fillRect(144,26,10,45);}
  else{m.fillRect(24,18,14,24);m.fillRect(80,18,18,24);m.fillRect(112,60,8,9);}
  if(window.EclissiCampaign?.worldMapActive)window.EclissiCampaign.drawWorldMiniMap(m);
  m.strokeStyle="#c1b18b";m.strokeRect(1,1,158,98);
  const sx=x=>Math.max(3,Math.min(157,x/ (MAP_W*TILE)*160));
  const sy=y=>Math.max(3,Math.min(97,y/ (MAP_H*TILE)*100));
  if(state.map==="village"){
    m.fillStyle="#c9a078";m.fillRect(sx(230)-3,sy(300)-2,7,5);m.fillRect(sx(605)-3,sy(300)-2,7,5);
    npcList.forEach(n=>{m.fillStyle=n.id==="leon"?"#e6a56c":n.id==="elena"?"#86c7d0":"#d4c17e";m.fillRect(sx(n.x)-2,sy(n.y)-2,4,4);});
    if(state.quest>=4){m.fillStyle="#f1db9a";m.fillRect(sx(1195)-2,sy(465)-2,5,5);}
  }else{
    m.fillStyle="#f0d48d";m.fillRect(1110/(MAP_W*TILE)*160-3,350/(MAP_H*TILE)*100-3,6,6);
    m.fillStyle="#9fdb94";m.fillRect(284/(MAP_W*TILE)*160-2,445/(MAP_H*TILE)*100-2,4,4);
    enemies.forEach(e=>{if(e.alive){m.fillStyle=e.isBoss?"#d39beb":"#e58f8e";m.fillRect(sx(e.x)-2,sy(e.y)-2,4,4);}});
  }
  m.fillStyle="#fff4cc";m.fillRect(sx(hero.x)-2,sy(hero.y)-2,5,5);
  m.fillStyle="#162033";m.font="7px Courier New";m.fillText(window.EclissiCampaign?.dungeonActive?"DUNGEON":state.map==="forest"?"BOSCO":"LYTH",5,9);
}
function drawTitleBackdrop(time){
  ctx.fillStyle="#172238";ctx.fillRect(0,0,VIEW_W,VIEW_H);
  ctx.fillStyle="#283752";ctx.fillRect(0,330,VIEW_W,210);
  ctx.fillStyle="#394b61";
  for(let i=0;i<8;i++){const x=i*150-20;ctx.beginPath();ctx.moveTo(x,350);ctx.lineTo(x+65,110+(i%3)*26);ctx.lineTo(x+160,350);ctx.fill();}
  ctx.fillStyle="#f1e1c4";ctx.beginPath();ctx.arc(740,120,40,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#b3a5cc";ctx.beginPath();ctx.arc(825,160,20,0,Math.PI*2);ctx.fill();
  for(let i=0;i<20;i++){const x=(i*173)%960,y=(i*97)%300;ctx.fillStyle="#f0d99c";ctx.fillRect(x,y,2,2);}
  const pulse=4+Math.sin(time/500)*3;ctx.fillStyle="#6b4c83";ctx.fillRect(453,305,54,130+pulse);
  ctx.fillStyle="#c2a1e9";ctx.fillRect(476,281,8,27);ctx.fillRect(462,295,36,6);
}
function draw(time){
  ctx.imageSmoothingEnabled=false;
  if(mode==="title"){drawTitleBackdrop(time);}
  else if(mode==="game"||mode==="ending"){drawWorld();drawCinematic(time);}
  else {drawTitleBackdrop(time);}
}
function loop(time){
  const dt=Math.min(.04,(time-previous)/1000||0);previous=time;
  if(mode==="game"){
    state.mp=Math.min(state.maxMp,(Number(state.mp)||0)+4*dt);
    state.playSeconds=(Number(state.playSeconds)||0)+dt;
  }
  if(mode==="game" && $("dialogueBox").hidden){
    moveHero(dt);
    attackCooldown=Math.max(0,attackCooldown-dt);magicCooldown=Math.max(0,magicCooldown-dt);dashCooldown=Math.max(0,dashCooldown-dt);ultimateCooldown=Math.max(0,ultimateCooldown-dt);
    hero.attack=Math.max(0,hero.attack-dt);hero.dash=Math.max(0,hero.dash-dt);hero.hurt=Math.max(0,hero.hurt-dt);hero.invuln=Math.max(0,hero.invuln-dt);
    if(state.map==="forest"||window.EclissiCampaign?.worldMapCombat||window.EclissiCampaign?.dungeonActive)updateEnemies(dt);
    if(window.EclissiCampaign) window.EclissiCampaign.tick(dt);
    if(state.map==="village" && dummy.active){/* training dummy waits for the player's strikes */}
    uiClock+=dt;if(uiClock>.18){uiClock=0;updateUI();}
    if(Math.random()<.01 && (keys.size>0))sfx("step");
  }
  draw(time);
  requestAnimationFrame(loop);
}
function startAction(action){
  if(mode!=="game" || !$("dialogueBox").hidden) return;
  if(action==="attack")startAttack();
  else if(action==="magic")castMagic();
  else if(action==="dash")dash();
  else if(action==="ultimate")startUltimate();
  else if(action==="item")window.EclissiItems?.useQuick();
  else if(action==="interact")interact();
  if(window.EclissiCampaign) window.EclissiCampaign.onAction(action);
}
window.addEventListener("keydown",e=>{
  const k=e.key.toLowerCase();
  if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(k))e.preventDefault();
  if(k==="enter" && !$("dialogueBox").hidden){nextDialogue();return;}
  if(k==="escape" && mode==="game") {showDialogue(["La partita viene salvata automaticamente. Puoi continuare quando vuoi."],"PAUSA");return;}
  if(mode!=="game"||!$("dialogueBox").hidden)return;
  keys.add(k);
  if(k===" "||k==="j")startAction("attack");
  if(k==="q"||k==="k")startAction("magic");
  if(k==="x")startAction("ultimate");
  if(k==="r")startAction("item");
  if(k==="e")startAction("interact");
  if(k==="shift"||k==="l")startAction("dash");
});
window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
window.addEventListener("blur",()=>keys.clear());
$("newGameBtn").addEventListener("click",newGame);
$("continueBtn").addEventListener("click",continueGame);
$("nextDialogue").addEventListener("click",nextDialogue);
$("soundBtn").addEventListener("click",toggleSound);
$("saveBtn").addEventListener("click",()=>saveState(true));
$("helpBtn").addEventListener("click",()=>showDialogue([
  "MOVIMENTO: WASD oppure FRECCE DIREZIONALI.",
  "INTERAZIONE: E. SPADA: SPAZIO oppure J. MAGIA: Q. SCATTO: SHIFT. FENDENTE (dopo averlo appreso): X. OGGETTO RAPIDO: R.",
  "Su telefono usa i pulsanti touch sotto la mappa. La musica e gli effetti si attivano dal pulsante AUDIO.",
  "ATLANTE: apri il menu ATLANTE per raggiungere città e villaggi già sbloccati. Nei dungeon sconfiggi tutte le creature del primo livello per aprire la discesa; cerca i passaggi segreti premendo E vicino ai simboli nascosti.",
  "Suggerimento: avvicinati ai personaggi e guarda verso i bersagli prima di attaccare."
],"COMANDI"));
$("returnTitleBtn").addEventListener("click",()=>{$("endScreen").hidden=true;$("startScreen").hidden=false;mode="title";$("location").textContent="Schermata del titolo";});
$("keepPlayingBtn").addEventListener("click",()=>{$("endScreen").hidden=true;mode="game";});
document.querySelectorAll("[data-hold]").forEach(btn=>{
  const k=btn.dataset.hold;
  btn.addEventListener("pointerdown",e=>{e.preventDefault();btn.setPointerCapture?.(e.pointerId);keys.add(k);});
  ["pointerup","pointercancel","lostpointercapture"].forEach(ev=>btn.addEventListener(ev,()=>keys.delete(k)));
});
document.querySelectorAll("[data-tap]").forEach(btn=>btn.addEventListener("pointerdown",e=>{e.preventDefault();startAction(btn.dataset.tap);}));
$("dialogueBox").hidden=true;
$("endScreen").hidden=true;
$("continueBtn").hidden=!localStorage.getItem(SAVE_KEY);
$("soundBtn").textContent=soundEnabled?"♫ AUDIO ON":"♫ AUDIO OFF";
updateUI();
window.EclissiCore = {
  get state(){return state;}, get saveKey(){return SAVE_KEY;}, get hero(){return hero;}, get enemies(){return enemies;}, get projectiles(){return projectiles;}, get enemyProjectiles(){return enemyProjectiles;},
  get dummy(){return dummy;}, get mode(){return mode;}, setMode(value){mode=value;},
  showDialogue, logEvent, gainXP, updateUI, saveState, changeMap, toast, sfx, playCinematic, getBattleStats, xpForNextLevel,
  setSound(value){soundEnabled=!!value;state.sound=soundEnabled;if(soundEnabled)initAudio();else if(audioContext)audioContext.suspend();const b=$("soundBtn");if(b)b.textContent=soundEnabled?"♫ AUDIO ON":"♫ AUDIO OFF";},
  setVolume(value){masterVolume=Math.max(0,Math.min(1,Number(value)));state.settings=state.settings||{};state.settings.volume=masterVolume;},
  get notes(){return notes;}, get questNames(){return questNames;}
};
requestAnimationFrame(loop);
})();