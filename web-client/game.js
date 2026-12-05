(() => {
  const KEY = "eclissi-save-v1";
  const initial = {
    name: "Andrea", ageMonths: 0, xp: 0, stats: { vitality: 10, mana: 10, strength: 1, agility: 1, control: 1 },
    flags: [], events: ["Andrea è nato a Lyth.", "Il Marchio ha reagito alla luce."], chapter: 0, day: 1, sound: false
  };
  const chapters = [
    { title:"Una nuova vita", location:"Villaggio di Lyth · Eldoria", time:"PRIMA INFANZIA · GIORNO 1" },
    { title:"Il filo invisibile", location:"Casa di Leon ed Elena · Lyth", time:"PRIMI MESI · GIORNO 12" },
    { title:"Una scintilla nel buio", location:"La stanza di Andrea · Lyth", time:"PRIMI MESI · GIORNO 30" },
    { title:"Il segreto del fabbro", location:"Officina di Leon · Lyth", time:"SECONDO ANNO · GIORNO 1" }
  ];
  const scenes = {
    observe: {
      text: ["Resti quieto e lasci che il mondo venga da te. Impari a distinguere il passo pesante di Leon da quello leggero di Elena, il cigolio della porta e il canto degli uccelli fuori dalla finestra.", "Non puoi ancora parlare, ma ogni dettaglio si deposita nella tua memoria. In questo mondo, conoscere ciò che ti circonda potrebbe essere importante quanto saper impugnare una spada."],
      event:"Andrea ha sviluppato l'abitudine di osservare.", xp:20, stat:"control", amount:1, next:1
    },
    mana: {
      text:["Chiudi gli occhi e cerchi qualcosa che non appartiene ai cinque sensi. All'inizio c'è solo silenzio. Poi, per un istante, percepisci un tenue calore che pulsa nell'aria, come stelle lontane dietro una tenda.", "Il rombo sulla tua mano diventa tiepido. Una scintilla azzurra appare tra le tue dita e svanisce subito. Nessuno sembra averla notata."],
      event:"Prima percezione del mana: una scintilla azzurra.", xp:35, stat:"control", amount:1, flag:"mana_glimpse", next:1
    },
    family: {
      text:["Allunghi la piccola mano e afferri il dito di Leon. Il fabbro si immobilizza, poi sorride con una dolcezza che non mostra spesso agli altri.", "Elena ti sistema la coperta. «Qualunque cosa diventerai, Andrea, spero che tu sappia di non essere solo». Le sue parole ti restano dentro."],
      event:"Il legame con Leon ed Elena si è rafforzato.", xp:25, stat:"vitality", amount:1, flag:"family_bond", next:1
    },
    hide: {
      text:["Decidi di non reagire al bagliore del marchio. Lasci che il tuo viso resti quello di un neonato assonnato e nascondi la mano sotto la coperta.", "È una scelta prudente. Non sai ancora cosa significhi quel simbolo, né cosa farebbe la gente se lo vedesse. Per ora, il segreto resta tuo."],
      event:"Il Marchio resta nascosto agli occhi degli altri.", xp:20, stat:"agility", amount:1, flag:"secret_kept", next:1
    },
    custom: {
      text:["La tua volontà prende una direzione tutta sua. Anche se il tuo corpo è ancora quello di un neonato, la mente cerca un modo per trasformare quell'intenzione in un primo passo.", "Il mondo non si piega immediatamente ai tuoi desideri, ma ogni tentativo lascia esperienza. Dovrai trovare il momento giusto per mettere in pratica ciò che immagini."],
      event:"Andrea ha seguito un'iniziativa personale.", xp:15, stat:"control", amount:1, next:1
    }
  };
  let state = load();
  const $ = id => document.getElementById(id);
  function load(){ try { const saved=JSON.parse(localStorage.getItem(KEY)); return saved ? {...structuredClone(initial),...saved,stats:{...initial.stats,...saved.stats}} : structuredClone(initial); } catch { return structuredClone(initial); } }
  function save(){ localStorage.setItem(KEY,JSON.stringify(state)); $("saveState").textContent="● Salvato"; setTimeout(()=>$("saveState").textContent="● Salvataggio locale",1200); }
  function render(){
    const chapter=chapters[Math.min(state.chapter,chapters.length-1)];
    $("playerName").textContent=state.name; $("age").textContent=state.ageMonths<12?state.ageMonths+" mesi":Math.floor(state.ageMonths/12)+" anni";
    $("chapterTitle").textContent=chapter.title; $("location").textContent=chapter.location; $("timeLabel").textContent=chapter.time;
    $("xpText").textContent=state.xp+" / 100"; $("xpBar").style.width=Math.min(100,state.xp)+"%";
    const labels=[["❤ Vitalità","vitality"],["✧ Mana","mana"],["⚔ Forza","strength"],["➶ Agilità","agility"],["◈ Controllo","control"]];
    $("stats").innerHTML=labels.map(([label,key])=>'<div class="stat"><span>'+label+'</span><b>'+state.stats[key]+'</b></div>').join("");
    $("eventLog").innerHTML=state.events.slice(-5).reverse().map(e=>'<p><i></i>'+escapeHtml(e)+'</p>').join("");
    const buttons=[...document.querySelectorAll(".choice")]; buttons.forEach(b=>b.disabled=state.chapter>=chapters.length);
    save();
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
  function choose(key){
    if(state.chapter>=chapters.length){toast("Questa demo termina qui: nuovi capitoli arriveranno presto.");return;}
    const scene=scenes[key]||scenes.custom;
    $("storyText").innerHTML=scene.text.map((p,i)=>'<p class="'+(i===0?'dropcap':'')+'">'+escapeHtml(p)+'</p>').join("");
    state.xp+=scene.xp; state.stats[scene.stat]+=scene.amount; if(scene.flag&&!state.flags.includes(scene.flag))state.flags.push(scene.flag);
    state.events.push(scene.event); state.chapter=scene.next; state.day+=11;
    if(state.xp>=100){state.xp-=100;state.ageMonths=2;state.stats.vitality+=1;state.events.push("La crescita naturale ha rafforzato Andrea.");}
    render();
    const chapter=chapters[Math.min(state.chapter,chapters.length-1)];
    $("chapterTitle").textContent=chapter.title;$("location").textContent=chapter.location;$("timeLabel").textContent=chapter.time;
    toast("Esperienza ottenuta · "+scene.xp+" XP");
    if(state.chapter===1){
      document.querySelectorAll(".choice").forEach((b,i)=>{const data=[["observe","Ascoltare i suoni della casa","Riconosci le voci e i ritmi quotidiani."],["mana","Seguire la scintilla azzurra","Prova a percepire di nuovo il mana."],["family","Cercare i tuoi genitori","Il legame familiare può diventare una forza."],["hide","Tenere il marchio coperto","Continua a proteggere il tuo segreto."]][i];b.dataset.choice=data[0];b.querySelector("b").textContent=data[1];b.querySelector("small").textContent=data[2];});
    } else if(state.chapter>=chapters.length){$("choices").innerHTML='<div class="quest-card"><b>Fine del prologo</b><p>La prossima versione aggiungerà la crescita, la casa e i primi anni di allenamento.</p></div>';}
    save();
  }
  document.querySelectorAll(".choice").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.choice)));
  $("customBtn").addEventListener("click",()=>{const v=$("customAction").value.trim();if(!v){toast("Scrivi prima la tua azione.");return;}choose("custom");state.events.push("Azione: "+v);$("customAction").value="";render();});
  $("customAction").addEventListener("keydown",e=>{if(e.key==="Enter")$("customBtn").click();});
  $("resetBtn").addEventListener("click",()=>{if(confirm("Vuoi iniziare una nuova partita? Il salvataggio attuale verrà cancellato.")){state=structuredClone(initial);$("storyText").innerHTML='<p class="dropcap">Il primo respiro nel nuovo mondo è leggero, quasi un sussurro.</p><p>La luce del mattino filtra dalle tende di una piccola casa di pietra. Tra le braccia di Elena, un neonato apre gli occhi: sono di un azzurro intenso.</p><p>Accanto a lei, Leon osserva il bambino. Sulla tua mano destra riposa un piccolo rombo scuro, simile a un sigillo.</p>'; $("choices").innerHTML='<button class="choice" data-choice="observe"><span class="choice-key">A</span><span><b>Osservare in silenzio</b><small>Studia volti, voci e dettagli della nuova casa.</small></span><i>↗</i></button><button class="choice" data-choice="mana"><span class="choice-key">B</span><span><b>Concentrarsi sul mana</b><small>Cerca di percepire l’energia che lo circonda.</small></span><i>↗</i></button><button class="choice" data-choice="family"><span class="choice-key">C</span><span><b>Cercare il calore della famiglia</b><small>Stringi il dito di tuo padre e ascolta tua madre.</small></span><i>↗</i></button><button class="choice" data-choice="hide"><span class="choice-key">D</span><span><b>Nascondere ogni stranezza</b><small>Non attirare attenzioni sul marchio o sui ricordi.</small></span><i>↗</i></button>';$("choices").querySelectorAll(".choice").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.choice)));render();toast("Nuova partita iniziata.");}});
  $("soundBtn").addEventListener("click",()=>{state.sound=!state.sound;toast(state.sound?"Effetti sonori: attivi in una prossima versione":"Effetti sonori: disattivati");});
  render();
})();