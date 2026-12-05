(() => {
"use strict";
const core=window.EclissiCore,game=window.EclissiCampaign;if(!core||!game)return;
const state=core.state,canvas=document.getElementById("gameCanvas");
const W=1280,H=768;
const R=[
 {id:"lyth",name:"Lyth",chapter:1,city:"Borgo delle Due Querce",village:"Villaggio di Lyth",npc:"Sera",role:"cartografa",accent:"#d9bd8a",ground:"#48694f",path:"#a58b65",water:"#527f91",wall:"#66564b",mob:"Luce errante",secret:"Pozzo delle Radici",line:"Ho segnato sentieri che non compaiono sulle mappe del villaggio."},
 {id:"auralis",name:"Auralis",chapter:4,city:"Città delle Campane",village:"Borgo dei Ponti",npc:"Iven",role:"accordatore",accent:"#e6c77e",ground:"#596d72",path:"#b5a17c",water:"#5c9eaf",wall:"#7c6d61",mob:"Risonanza spezzata",secret:"Galleria dell'Eco",line:"Le campane suonano anche quando nessuno le tocca. Segui il tono più basso."},
 {id:"nymira",name:"Nymira",chapter:5,city:"Porto delle Maree",village:"Borgo delle Chiuse",npc:"Maelis",role:"custode dei canali",accent:"#8ed5dc",ground:"#426d70",path:"#a5a17d",water:"#398da5",wall:"#526e79",mob:"Spora abissale",secret:"Cisterna della Luna",line:"La corrente nasconde una porta quando la marea si ritira."},
 {id:"sylvar",name:"Sylvar",chapter:6,city:"Corte delle Fronde",village:"Villaggio dei Germogli",npc:"Talin",role:"guida dei sentieri",accent:"#a8d58e",ground:"#3e694a",path:"#a18b60",water:"#477f78",wall:"#536d4c",mob:"Radice inquieta",secret:"Nido del Seme",line:"Gli alberi si spostano, ma le radici ricordano ogni passo."},
 {id:"bronzacava",name:"Bronzacava",chapter:7,city:"Città della Forgia",village:"Borgo dei Minatori",npc:"Dorga",role:"ingegnera",accent:"#e3a16b",ground:"#62584b",path:"#aa865e",water:"#477b82",wall:"#765b48",mob:"Scoria animata",secret:"Condotto del Tuono",line:"Sotto la fucina c'è un condotto che nessuno ha più il coraggio di aprire."},
 {id:"aerth",name:"Aerth",chapter:8,city:"Altopiano delle Vele",village:"Borgo dei Mulini",npc:"Eris",role:"pilota",accent:"#b9d9ed",ground:"#627c83",path:"#b6a77d",water:"#6795aa",wall:"#6c7180",mob:"Scheggia di vento",secret:"Nido delle Correnti",line:"Una corrente invisibile attraversa la parete orientale."},
 {id:"sahr",name:"Sahr",chapter:9,city:"Oasi del Vetro",village:"Villaggio delle Dune",npc:"Nadir",role:"studioso delle lenti",accent:"#efc879",ground:"#9a784f",path:"#c6a06a",water:"#4e8d9c",wall:"#80634b",mob:"Miraggio tagliente",secret:"Archivio sotto la Sabbia",line:"La sabbia si apre soltanto quando la luce colpisce la pietra da nord."},
 {id:"orthea",name:"Orthea",chapter:10,city:"Archivio di Orthea",village:"Borgo degli Scrivani",npc:"Elyra",role:"archivista",accent:"#c4b5e5",ground:"#625e70",path:"#aa9a82",water:"#687f9a",wall:"#77708b",mob:"Pagina divoratrice",secret:"Indice Proibito",line:"Una pagina mancante lascia sempre un'ombra sullo scaffale."},
 {id:"valedorn",name:"Valedorn",chapter:11,city:"Osservatorio Lunare",village:"Borgo del Crepuscolo",npc:"Oren",role:"astronomo",accent:"#b5a8e8",ground:"#454a6d",path:"#8c82a0",water:"#586a9c",wall:"#5d5c83",mob:"Eco orbitale",secret:"Camera della Seconda Luna",line:"La seconda luna proietta un'ombra anche quando il cielo è coperto."},
 {id:"pelagia",name:"Pelagia",chapter:12,city:"Città delle Maree Alte",village:"Porto delle Conchiglie",npc:"Neris",role:"capitana",accent:"#83d6e5",ground:"#426c79",path:"#a9a07c",water:"#348da9",wall:"#527b8b",mob:"Guardiano di corallo",secret:"Rotta sommersa",line:"Le vecchie carte indicano una scala sotto il molo orientale."},
 {id:"confine",name:"Confine dei Sette",chapter:13,city:"Piazza dei Patti",village:"Accampamento delle Delegazioni",npc:"Samir",role:"mediatore",accent:"#e3cf9b",ground:"#656653",path:"#b19b76",water:"#58828a",wall:"#77715d",mob:"Vincolo errante",secret:"Sala delle Promesse",line:"Ogni regno ha lasciato qui una promessa che non ha mantenuto."},
 {id:"noctis",name:"Noctis",chapter:14,city:"Città delle Lanterne",village:"Borgo della Bruma",npc:"Mira",role:"custode delle luci",accent:"#b39be8",ground:"#373b59",path:"#81718e",water:"#4e658c",wall:"#56506e",mob:"Ombra raminga",secret:"Cripta delle Lanterne",line:"Una lanterna spenta illumina il passaggio che cerchi."},
 {id:"ashkar",name:"Ashkar",chapter:15,city:"Fortezza delle Ceneri",village:"Borgo del Drago",npc:"Rukh",role:"messaggero",accent:"#e59b75",ground:"#735348",path:"#a77b5d",water:"#526d77",wall:"#805847",mob:"Scaglia ardente",secret:"Nido delle Ceneri",line:"Il drago non protegge un tesoro: protegge una promessa."},
 {id:"eidon",name:"Eidon",chapter:16,city:"Città delle Prove",village:"Villaggio dei Pellegrini",npc:"Tarek",role:"maestro di prova",accent:"#c8d0d7",ground:"#657078",path:"#a5a18e",water:"#5d8790",wall:"#727b83",mob:"Dubbio incarnato",secret:"Corridoio delle Scelte",line:"La prova più difficile è quella che nessuno può affrontare al posto tuo."},
 {id:"asterion",name:"Asterion",chapter:17,city:"Tempio di Asterion",village:"Borgo delle Voci",npc:"Liora",role:"custode del tempio",accent:"#c7a6ed",ground:"#514967",path:"#9a86a9",water:"#5d6e94",wall:"#706184",mob:"Memoria ostile",secret:"Vestibolo del Primo",line:"Le pareti ricordano ogni nome pronunciato davanti al Primo Spadaccino."},
 {id:"capitale",name:"Capitale",chapter:18,city:"Capitale dei Sette Regni",village:"Quartiere dei Rifugiati",npc:"Elena",role:"guaritrice",accent:"#e4c78c",ground:"#65666a",path:"#b0a18a",water:"#66818d",wall:"#77716d",mob:"Frammento del Vuoto",secret:"Sotterranei del Consiglio",line:"Le strade sicure cambiano ogni notte. Aiuta chi non ha più una casa."},
 {id:"vuoto",name:"Vuoto",chapter:19,city:"Margine del Vuoto",village:"Rifugio delle Memorie",npc:"Aveline",role:"custode delle memorie",accent:"#b9a2df",ground:"#3e4056",path:"#80758b",water:"#4f637e",wall:"#5a536d",mob:"Eco senza nome",secret:"Fenditura della Memoria",line:"Non tutto ciò che è perduto desidera essere ritrovato."},
 {id:"trono",name:"Trono delle Due Lune",chapter:20,city:"Santuario dell'Eclissi",village:"Ultimo Accampamento",npc:"Il Primo",role:"eco del Primo Spadaccino",accent:"#e0c1f3",ground:"#45405c",path:"#8e789b",water:"#53688c",wall:"#685c7d",mob:"Custode dell'Eclissi",secret:"Camera del Primo Giuramento",line:"Le due lune si allineano soltanto quando scegli cosa salvare."},

 {id:"veyra",name:"Veyra",chapter:25,city:"Città dei Mille Volti",village:"Borgo degli Specchi",npc:"Samir",role:"testimone e cartografo",accent:"#c49acb",ground:"#554b61",path:"#b09a83",water:"#657f91",wall:"#76617d",mob:"Imitatore di vetro",secret:"Teatro degli Specchi",line:"Ogni specchio mostra una testimonianza. Nessuno, da solo, racconta tutta Veyra."},
 {id:"caelora",name:"Caelora",chapter:26,city:"Osservatorio delle Stelle",village:"Borgo delle Costellazioni",npc:"Ayla",role:"osservatrice celeste",accent:"#91b8e8",ground:"#3d5270",path:"#a99a82",water:"#587e9b",wall:"#637b9a",mob:"Astrolabio errante",secret:"Cupola delle Rotte",line:"Le stelle non impongono una strada: mostrano possibilità da scegliere."},
 {id:"meridia",name:"Meridia",chapter:27,city:"Stazione delle Sette Vie",village:"Borgo del Binario",npc:"Tarek",role:"ingegnere ferroviario",accent:"#d3a36f",ground:"#625448",path:"#b7a17c",water:"#5c7c82",wall:"#79634c",mob:"Predone del binario",secret:"Deposito della Ferrovia Perduta",line:"Una ferrovia è utile soltanto se ogni villaggio può raggiungerla."},
 {id:"orun",name:"Orun",chapter:28,city:"Città dei Primi Nomi",village:"Villaggio delle Origini",npc:"Elena",role:"custode dei registri",accent:"#d8b8a0",ground:"#5b4b50",path:"#b5a187",water:"#657f91",wall:"#826b67",mob:"Eco senza nome",secret:"Archivio del Primo Nome",line:"Nessun registro dovrebbe decidere al posto delle persone chi possono diventare."},
 {id:"thalassar",name:"Thalassar",chapter:29,city:"Porto del Faro Inverso",village:"Borgo delle Maree Alte",npc:"Neris",role:"capitana delle rotte",accent:"#65c9d2",ground:"#244b60",path:"#b5a17e",water:"#3b9eb2",wall:"#416d7d",mob:"Custode del riflusso",secret:"Faro delle Maree Inverse",line:"La corrente cambia direzione, ma ogni equipaggio merita una rotta di ritorno."},
 {id:"vespera",name:"Vespera",chapter:30,city:"Cattedrale del Sonno Lucido",village:"Borgo delle Campane Quieti",npc:"Sera",role:"custode delle melodie",accent:"#b49bdf",ground:"#3b3557",path:"#a9959b",water:"#6d688f",wall:"#65537e",mob:"Sognatore errante",secret:"Sala del Risveglio",line:"Un sogno condiviso resta gentile solo quando ognuno può scegliere cosa raccontare."},
 {id:"asterforge",name:"Asterforge",chapter:31,city:"Forgia delle Costellazioni",village:"Borgo dei Fabbri Celesti",npc:"Leon",role:"maestro fabbro",accent:"#d89b67",ground:"#4b3b35",path:"#c1a477",water:"#6c7d82",wall:"#795c48",mob:"Sentinella di meteorite",secret:"Incudine delle Stelle Cadute",line:"Una lama eccellente si adatta alla mano, non costringe la mano ad adattarsi a lei."},
 {id:"asterion-beyond",name:"Oltre il Firmamento",chapter:32,city:"Santuario del Cuore Senza Confini",village:"Rifugio delle Possibilità",npc:"Asterion",role:"memoria del Primo",accent:"#a99be8",ground:"#292d50",path:"#9e94b4",water:"#596da2",wall:"#555c8c",mob:"Eco delle possibilità",secret:"Cerchio degli Otto Futuri",line:"Il futuro non è una strada da imporre: è uno spazio da lasciare aperto."}
];
let current=null,nearby=null,lastScene="";
const mapId=(r,type)=>"world:"+r.id+":"+type;
const mapParts=id=>String(id||"").split(":");
const active=()=>!!(current&&String(state.map).startsWith("world:"));
const chapterFor=()=>{const n=Number(game.currentChapter)||1;return R.filter(r=>r.chapter<=n).slice(-1)[0]||R[0];};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function mapsFor(r){return[
 {type:"city",title:r.city,desc:"Centro urbano con piazza, botteghe, mercato e personaggi locali."},
 {type:"village",title:r.village,desc:"Insediamento periferico, case, orti, sentieri e storie quotidiane."},
 {type:"depth1",title:"Dungeon · Primo livello",desc:"Ingresso sotterraneo, stanze di guardia, enigmi e creature regionali."},
 {type:"depth2",title:"Dungeon · Livello profondo",desc:"Cripta inferiore, sala del custode e tesoro protetto."},
 {type:"secret",title:r.secret,desc:"Percorso segreto: una camera nascosta che reagisce alle scelte di Andrea."}
];}
function currentRegion(){const p=mapParts(state.map);return R.find(r=>r.id===p[1])||R[0];}
function typeOf(){return mapParts(state.map)[2]||"village";}
function isUnlocked(r){return Number(state.unlockedChapter||1)>=r.chapter;}
function isSecretOpen(r){return !!(state.worldSecrets&&state.worldSecrets[r.id]);}
function positionFor(type){return type==="city"?{x:640,y:590}:type==="village"?{x:180,y:590}:type==="depth1"?{x:130,y:650}:type==="depth2"?{x:130,y:650}:{x:640,y:650};}
function spawnMap(id,fromPortal=false){
 if(id==="forest"){current=null;core.changeMap("forest",true);core.hero.x=90;core.hero.y=465;return true;}
 if(id==="home"){current=null;core.changeMap("village",false);core.hero.x=310;core.hero.y=465;core.saveState(false);return true;}
 const p=mapParts(id),r=R.find(x=>x.id===p[1]),type=p[2];if(!r||!isUnlocked(r)){core.toast("Questa rotta non è ancora stata scoperta.");return false;}
 if(type==="secret"&&!isSecretOpen(r)){core.toast("Il passaggio segreto è ancora celato.");return false;}
 if(type==="depth2"&&!state.worldDungeonFloors?.[r.id]){core.toast("La discesa al livello profondo è ancora sigillata.");return false;}
 current={r,type};state.map=id;const pos=positionFor(type);core.hero.x=fromPortal?pos.x:pos.x;core.hero.y=pos.y;core.hero.face=1;
 if((type==="city"||type==="village")&&window.EclissiItems)window.EclissiItems.setCheckpoint(id,core.hero.x,core.hero.y,r.name+" · "+(type==="city"?"Città":"Villaggio"));
 core.enemies.splice(0,core.enemies.length);core.projectiles.splice(0);core.enemyProjectiles.splice(0);
 if(type==="depth1"||type==="depth2"||type==="secret"){
  const count=type==="depth2"?4:type==="secret"?2:3;
  for(let i=0;i<count;i++)core.enemies.push({x:390+(i%2)*360,y:260+Math.floor(i/2)*170,hp:60+r.chapter*4,max:60+r.chapter*4,alive:true,cool:0,phase:i,worldMonster:true,name:r.mob,bodyColor:r.accent,lightColor:r.accent,speed:22+r.chapter,touchDamage:6+r.chapter*.35,attackInterval:1.05,contactRange:34,alertRange:260});
 }
 const label=r.name.toUpperCase()+" · "+mapsFor(r).find(m=>m.type===type).title.toUpperCase();
 const loc=document.getElementById("location"),area=document.getElementById("areaLabel"),quest=document.getElementById("questText");
 if(loc)loc.textContent=label;if(area)area.textContent=label;
 if(quest)quest.textContent=type.startsWith("depth")||type==="secret"?"Esplora il livello, parla con "+r.npc+" e cerca il passaggio nascosto.":"Esplora "+r.city+" e "+r.village+". Premi E vicino ai personaggi e ai varchi.";
 state.worldMapVisited=Array.isArray(state.worldMapVisited)?state.worldMapVisited:[];if(!state.worldMapVisited.includes(id))state.worldMapVisited.push(id);
 state.x=core.hero.x;state.y=core.hero.y;core.saveState(false);core.updateUI();
 if(!state.worldMapVisited.includes(id)||lastScene!==id){lastScene=id;core.showDialogue([r.name+": "+(type==="city"?"Le vie della città brulicano di voci, mercanti e notizie.":type==="village"?"Il villaggio conserva tradizioni che la capitale ha dimenticato.":type==="depth1"?"L'aria si fa fredda. Il primo livello del dungeon si apre davanti ad Andrea.":type==="depth2"?"Il livello profondo custodisce il cuore della rovina.":"Una soglia nascosta si apre dietro la pietra."),r.npc+", "+r.role+", potrebbe conoscere qualcosa di questo luogo."],"NARRATORE");}
 return true;
}
function portalList(r,type){
 const p=[];
 if(type==="city")p.push({x:1140,y:585,to:mapId(r,"village"),label:"VILLAGGIO"});
 if((type==="city"||type==="village")&&(game.currentChapter>1||state.chaptersCompleted?.includes(1)))p.push({x:1180,y:700,to:"forest",label:"SENTIERO"});
 if(r.id==="lyth"&&(type==="city"||type==="village")&&!state.chaptersCompleted?.includes(1))p.push({x:1180,y:700,to:"home",label:"CASA DI LYTH"});
 if(type==="village")p.push({x:1135,y:585,to:mapId(r,"city"),label:"CITTÀ"});
 if(type==="city")p.push({x:640,y:260,to:mapId(r,"depth1"),label:"DUNGEON"});
 if(type==="village")p.push({x:640,y:115,to:mapId(r,"depth1"),label:"DUNGEON"});
 if(type==="depth1"){p.push({x:1130,y:580,to:mapId(r,"depth2"),label:"LIVELLO II",condition:()=>!!state.worldDungeonFloors?.[r.id]});p.push({x:130,y:650,to:mapId(r,"village"),label:"USCITA"});}
 if(type==="depth2")p.push({x:130,y:650,to:mapId(r,"depth1"),label:"RISALITA"});
 if(type==="secret")p.push({x:130,y:650,to:mapId(r,"village"),label:"RITORNO"});
 if(isSecretOpen(r)&&type!=="secret")p.push({x:1100,y:300,to:mapId(r,"secret"),label:"PASSAGGIO SEGRETO"});
 return p;
}
function revealSecret(r){
 state.worldSecrets=state.worldSecrets||{};state.worldSecrets[r.id]=true;
 state.worldDungeonFloors=state.worldDungeonFloors||{};state.worldDungeonFloors[r.id]=true;
 const traits=state.storyTraits||{},paths=["truth","secrecy","unity","mercy","resolve"];
 const path=paths.sort((a,b)=>(Number(traits[b])||0)-(Number(traits[a])||0))[0]||"truth";
 state.worldSecretChoices=state.worldSecretChoices||{};state.worldSecretChoices[r.id]=path;
 const rewards={truth:"Mappa delle Iscrizioni",secrecy:"Chiave del Passaggio Muto",unity:"Frammento dell'Eco Alleata",mercy:"Fiala della Memoria Serena",resolve:"Scheggia del Sigillo Infranto"};
 const scenes={
  truth:"Le pareti rivelano una mappa che collega le rovine alla storia dimenticata del regno.",
  secrecy:"Un corridoio silenzioso si apre dietro la parete: nessuna traccia indica che sia mai esistito.",
  unity:"Un'eco alleata risponde al Marchio e illumina una seconda uscita.",
  mercy:"Una presenza inquieta trova pace e lascia ad Andrea una reliquia gentile.",
  resolve:"Il sigillo cede e rivela una camera che nessuno era riuscito ad aprire."
 };
 const reward=rewards[path];if(!state.inventory.includes(reward))state.inventory.push(reward);
 core.gainXP(12);core.logEvent("Passaggio segreto scoperto a "+r.name+": "+r.secret+".");
 core.showDialogue(["Una parete si sposta e rivela "+r.secret+".",scenes[path],"Il tuo percorso di "+path+" ha lasciato un segno in questa regione.","Oltre la soglia si trova anche la scala per il livello profondo del dungeon."],"SEGRETO");
 core.saveState(false);
}
function interact(){
 if(!active())return false;
 const r=current.r,type=current.type,h=core.hero,dist=(x,y)=>Math.hypot(h.x-x,h.y-y);
 const npc={x:390,y:365};
 if(dist(npc.x,npc.y)<82){
  state.worldTalked=state.worldTalked||{};const first=!state.worldTalked[r.id+":"+type];state.worldTalked[r.id+":"+type]=true;
  core.showDialogue(first?[r.npc+" è "+r.role+" di "+r.name+".",r.line,"«Se esplori con attenzione, troverai un varco che non appare sulle mappe comuni»." ]:[r.npc+": «Le strade cambiano, ma le storie restano. Hai già visitato "+r.name+"?»"],r.npc.toUpperCase());
  if(first)core.gainXP(8);core.saveState(false);return true;
 }
 const portals=portalList(r,type);
 const portal=portals.find(p=>dist(p.x,p.y)<95&&(!p.condition||p.condition()));
 if(portal){
  if(portal.to.endsWith(":depth2")&&!state.worldDungeonFloors?.[r.id]){core.toast("Trova prima il passaggio segreto.");return true;}
  spawnMap(portal.to,true);return true;
 }
 if((type==="depth1"||type==="depth2")&&core.enemies.every(e=>!e.alive)){
  state.worldDungeonFloors=state.worldDungeonFloors||{};state.worldDungeonFloors[r.id]=true;
  state.worldDungeonFloorRewards=state.worldDungeonFloorRewards||{};
  const rewardKey=r.id+":"+type;
  if(!state.worldDungeonFloorRewards[rewardKey]){
   state.worldDungeonFloorRewards[rewardKey]=true;
   core.gainXP(18);core.toast("Piano liberato: +18 EXP e passaggio sbloccato.");
  }else core.toast("Questo piano è già stato liberato e la ricompensa è stata riscossa.");
  core.saveState(false);return true;
 }
 if(dist(1100,300)<95&&!isSecretOpen(r)){revealSecret(r);return true;}
 core.toast("Esplora la zona, parla con "+r.npc+" o avvicinati a un varco.");return true;
}
function onEnemyDefeated(e){
 if(!active()||!e||!e.worldMonster)return false;
 const r=current.r;
 if(core.enemies.every(x=>!x.alive)){
  if(current.type==="depth1"){state.worldDungeonFloors=state.worldDungeonFloors||{};state.worldDungeonFloors[r.id]=true;core.showDialogue(["Il primo livello è stato liberato.","Una scala di pietra si illumina: il livello profondo è ora accessibile."],"NARRATORE");}
  else if(current.type==="depth2"){state.worldDungeonFloors=state.worldDungeonFloors||{};state.worldDungeonFloors[r.id]=true;core.showDialogue(["Il custode del livello profondo è caduto.","Una reliquia regionale emerge dal basamento."],"NARRATORE");const item="Reliquia di "+r.name; if(!state.inventory.includes(item))state.inventory.push(item);}
  else core.toast("La zona è stata liberata dalle creature.");
  core.saveState(false);
 }
 return true;
}
function isBlocked(x,y){
 if(!active())return false;
 if(x<22||x>W-22||y<45||y>H-25)return true;
 const r=current.r,type=current.type;
 const blocks=layout(r,type).blocks;
 return blocks.some(b=>x+11>b.x&&x-11<b.x+b.w&&y>b.y&&y-10<b.y+b.h);
}
function layout(r,type){
 const idx=R.indexOf(r),blocks=[];
 if(type==="city"){
  for(let i=0;i<5;i++){blocks.push({x:100+i*215,y:115,w:130+(i%2)*25,h:105});blocks.push({x:100+i*215,y:465,w:130,h:92});}
  blocks.push({x:525,y:285,w:220,h:85});
 }else if(type==="village"){
  for(let i=0;i<4;i++){blocks.push({x:90+i*280,y:130+(i%2)*250,w:125,h:95});}
  blocks.push({x:820,y:125,w:190,h:105});
 }else{
  for(let i=0;i<6;i++){blocks.push({x:100+(i%3)*390,y:100+Math.floor(i/3)*350,w:100+(idx%3)*15,h:115});}
  blocks.push({x:550,y:315,w:180,h:75});
 }
 if(idx%3===1)blocks.forEach((v,i)=>{v.x+=(i%2?28:-18);v.y+=(i%3)*12;});
 if(idx%3===2)blocks.forEach((v,i)=>{v.x+=(i%2?-24:20);v.y+=(i%3===0?16:-10);});
 return {blocks};
}
function draw(cameraX,cameraY){
 if(!active())return;
 const ctx=canvas.getContext("2d"),r=current.r,type=current.type,L=layout(r,type);
 ctx.fillStyle=r.ground;ctx.fillRect(cameraX,cameraY,W,H);
 // Distinct regional ground and path patterns.
 for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){
  const n=(x*7+y*13+R.indexOf(r)*17)%19;
  ctx.fillStyle=n<3?"#ffffff0b":n===8?"#00000012":"#ffffff04";ctx.fillRect(x,y,31,31);
  if(type==="city"&&(y>320&&y<430)){ctx.fillStyle=r.path;ctx.fillRect(x,y,31,31);}
  if(type==="village"&&(Math.abs(y-(390+Math.sin(x/170)*90))<30)){ctx.fillStyle=r.path;ctx.fillRect(x,y,31,31);}
  if(type.startsWith("depth")||type==="secret"){ctx.fillStyle=n%4===0?r.wall:"#171c2b";ctx.fillRect(x,y,31,31);ctx.fillStyle=r.accent+"22";ctx.fillRect(x+4,y+4,3,3);}
 }
 // Water channels in coastal or aquatic regions.
 if(["nymira","pelagia"].includes(r.id)){ctx.fillStyle=r.water;for(let x=0;x<W;x+=190)ctx.fillRect(x,0,42,H);ctx.fillStyle=r.path;ctx.fillRect(0,335,W,78);}
 // Buildings and walls are drawn as proper obstacles.
 L.blocks.forEach((b,i)=>{ctx.fillStyle="#00000044";ctx.fillRect(b.x+7,b.y+b.h-3,b.w,12);ctx.fillStyle=r.wall;ctx.fillRect(b.x,b.y,b.w,b.h);if(R.indexOf(r)%4===0){ctx.fillStyle=r.accent;ctx.fillRect(b.x-5,b.y-8,b.w+10,12);}else if(R.indexOf(r)%4===1){ctx.fillStyle=r.accent;ctx.fillRect(b.x,b.y-12,b.w,8);ctx.fillRect(b.x+8,b.y-19,Math.max(20,b.w-16),7);}else if(R.indexOf(r)%4===2){ctx.fillStyle=r.accent;ctx.fillRect(b.x,b.y,b.w,5);ctx.fillRect(b.x+b.w/2-5,b.y-14,10,14);}else{ctx.fillStyle=r.accent;ctx.fillRect(b.x,b.y-5,b.w,9);ctx.fillRect(b.x+8,b.y-12,8,7);ctx.fillRect(b.x+b.w-16,b.y-12,8,7);}ctx.fillStyle="#252637";ctx.fillRect(b.x+12,b.y+18,b.w-24,b.h-28);ctx.fillStyle=r.accent+"99";ctx.fillRect(b.x+b.w/2-13,b.y+b.h-37,26,37);ctx.fillStyle="#171b2a";ctx.fillRect(b.x+b.w/2-6,b.y+b.h-29,12,29);});
 // Dungeon pillars, crystals, and floor markings.
 if(type.startsWith("depth")||type==="secret"){for(let i=0;i<10;i++){const x=90+(i*113)%1090,y=95+(i*79)%560;ctx.fillStyle=r.accent+"66";ctx.fillRect(x,y,9,38);ctx.fillStyle="#ffffff55";ctx.fillRect(x-4,y-5,17,5);}}
 // Central plaza / village well.
 if(type==="city"){ctx.fillStyle=r.accent;ctx.beginPath();ctx.arc(640,365,45,0,Math.PI*2);ctx.fill();ctx.fillStyle=r.water;ctx.beginPath();ctx.arc(640,365,31,0,Math.PI*2);ctx.fill();}
 if(type==="village"){ctx.fillStyle=r.wall;ctx.fillRect(580,335,90,90);ctx.fillStyle=r.accent;ctx.fillRect(570,325,110,12);ctx.fillStyle=r.water;ctx.fillRect(610,355,30,30);}
 // NPC and portals.
 const npcX=390,npcY=365;ctx.fillStyle="#171b2a";ctx.fillRect(npcX-8,npcY-3,16,5);ctx.fillStyle=r.accent;ctx.fillRect(npcX-7,npcY-38,14,30);ctx.fillStyle="#e1b990";ctx.fillRect(npcX-6,npcY-53,12,14);ctx.fillStyle="#28233b";ctx.fillRect(npcX-8,npcY-57,16,6);ctx.fillStyle="#fff0cc";ctx.font="10px Courier New";ctx.textAlign="center";ctx.fillText(r.npc.toUpperCase(),npcX,npcY-68);
 portalList(r,type).forEach(p=>{ctx.fillStyle=r.accent+"55";ctx.fillRect(p.x-27,p.y-48,54,54);ctx.fillStyle=r.accent;ctx.fillRect(p.x-19,p.y-40,38,38);ctx.fillStyle="#171b2a";ctx.fillRect(p.x-11,p.y-32,22,30);ctx.fillStyle="#fff0cc";ctx.font="9px Courier New";ctx.fillText(p.label,p.x,p.y-56);});
 if(!isSecretOpen(r)&&type!=="secret"){ctx.fillStyle="#222337";ctx.fillRect(1078,270,44,55);ctx.fillStyle=r.accent+"66";ctx.fillRect(1088,280,24,35);ctx.fillStyle="#fff0cc";ctx.font="9px Courier New";ctx.fillText("?",1100,262);}
 // Region signature landmark.
 ctx.fillStyle=r.accent;ctx.fillRect(900,600,4,70);ctx.fillRect(880,620,44,5);ctx.fillRect(888,605,28,5);
 ctx.fillStyle="#fff0cc";ctx.font="11px Courier New";ctx.textAlign="left";ctx.fillText(r.name.toUpperCase()+" · "+type.toUpperCase(),cameraX+28,cameraY+34);
 // Regional enemies and projectiles must remain visible in non-forest combat maps.
 core.enemies.forEach(e=>{
  if(!e.alive)return;
  const bob=Math.sin(e.phase||0)*2,ex=e.x,ey=e.y+bob;
  ctx.fillStyle="#10151c99";ctx.fillRect(ex-13,ey-2,26,5);
  ctx.fillStyle=e.flash>0?"#fff4d8":(e.bodyColor||r.accent);
  ctx.fillRect(ex-10,ey-29,20,20);ctx.fillRect(ex-14,ey-22,28,12);
  ctx.fillStyle=e.lightColor||"#dff4e8";ctx.fillRect(ex-5,ey-22,4,4);ctx.fillRect(ex+2,ey-22,4,4);
  ctx.fillStyle="#f1e7d2";ctx.fillRect(ex-23,ey-43,46,3);
  ctx.fillStyle="#e58e8e";ctx.fillRect(ex-22,ey-42,44*Math.max(0,e.hp/e.max),2);
  ctx.font="8px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff0d0";
  ctx.fillText((e.name||r.mob)+" · HP "+Math.ceil(e.hp)+"/"+e.max,ex,ey-48);
 });
 core.projectiles.forEach(p=>{ctx.fillStyle="#a7eaff";ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle="#efffff";ctx.fillRect(p.x-2,p.y-2,4,4);});
 core.enemyProjectiles.forEach(p=>{ctx.fillStyle=p.color||r.accent;ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle="#fff3d4";ctx.fillRect(p.x-2,p.y-2,4,4);});
}
function drawMiniMap(m){
 if(!active())return;
 const r=current.r,type=current.type;
 m.fillStyle=r.ground;m.fillRect(0,0,160,100);
 m.fillStyle=r.path;m.fillRect(8,47,144,9);
 if(type==="city"){m.fillRect(20,18,22,18);m.fillRect(70,18,24,18);m.fillRect(116,18,22,18);}
 else if(type==="village"){m.fillRect(22,20,18,16);m.fillRect(68,20,18,16);m.fillRect(112,20,18,16);}
 else{m.fillStyle=r.wall;m.fillRect(18,18,25,24);m.fillRect(70,18,25,24);m.fillRect(115,18,25,24);}
 m.strokeStyle=r.accent;m.strokeRect(1,1,158,98);
}
function panelHTML(){
 const r=chapterFor(),unlocked=Number(state.unlockedChapter)||1,visited=state.worldMapVisited||[];
 return '<div class="world-atlas-intro"><b>Rotte esplorabili di Eldoria</b><p>Ogni regione possiede una città, un villaggio, due livelli sotterranei e un passaggio segreto. Le rotte si aprono con l&#39;avanzamento della campagna.</p><div class="world-current">REGIONE DEL CAPITOLO ATTIVO · '+esc(r.name)+'</div></div><div class="world-region-list">'+R.map((x,i)=>{
  const open=isUnlocked(x),maps=mapsFor(x);
  return '<article class="world-region-card '+(open?"open":"locked")+'"><div class="world-region-head"><div><small>REGIONE '+String(i+1).padStart(2,"0")+' · CAP. '+x.chapter+'</small><h3>'+esc(x.name)+'</h3></div><span>'+((visited.filter(v=>v.startsWith("world:"+x.id+":")).length))+'/5 LUOGHI</span></div><div class="world-map-buttons">'+maps.map(m=>'<button class="pixel-btn small" data-world-travel="'+mapId(x,m.type)+'" '+(!open||m.type==="secret"&&!isSecretOpen(x)||m.type==="depth2"&&!state.worldDungeonFloors?.[x.id]?"disabled":"")+'>'+esc(m.title.toUpperCase())+'</button>').join("")+'</div><p>'+esc(x.line)+'</p></article>';
 }).join("")+'</div>';
}
function handleClick(e){
 const b=e.target.closest("[data-world-travel]");if(!b)return false;
 spawnMap(b.dataset.worldTravel);game.closePanel();return true;
}
function tick(){
 if(!active())return;
 const r=current.r,type=current.type,h=core.hero;
 if(!isSecretOpen(r)&&type!=="secret"&&Math.hypot(h.x-1100,h.y-300)<60)nearby="secret";else nearby=null;
}
function restore(){if(active()){current={r:currentRegion(),type:typeOf()};}}
function register(){game.registerWorldMaps({draw,isBlocked,interact,tick,onEnemyDefeated,handleClick,panelHTML,spawnMap,restore,get active(){return active();},get combatEnabled(){return active()&&(current.type.startsWith("depth")||current.type==="secret");},drawMiniMap});}
game.registerWorldMaps?register():null;
window.EclissiWorldMaps={get active(){return active();},get combatEnabled(){return active()&&(current.type.startsWith("depth")||current.type==="secret");},spawnMap,restore};
})();
