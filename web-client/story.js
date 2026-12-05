(() => {
"use strict";
const core=window.EclissiCore,game=window.EclissiCampaign;
if(!core||!game)return;
const state=core.state;
function ensure(){
 state.storyChoices=state.storyChoices||{};
 state.storyTraits=state.storyTraits||{};
 state.relationships=state.relationships||{};
 state.storyFlags=Array.isArray(state.storyFlags)?state.storyFlags:[];
 state.storyJournal=Array.isArray(state.storyJournal)?state.storyJournal:[];
}
ensure();
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let pending=null;

/* One irreversible turning point per chapter: three authored paths each. */
const D=[
["Il primo segreto","Il marchio si è acceso. Leon vuole conoscere il sogno, Elena teme che la verità attiri il pericolo. A chi affidi il segreto?",[
["leon","Racconta tutto a Leon","Mostri il marchio e racconti la voce del tempio. Leon promette di cercare una lega capace di proteggerlo.","truth|bond","Leon","leon-knows-mark"],
["elena","Chiedi consiglio a Elena","Le racconti ciò che ti spaventa. Elena ti insegna a distinguere il richiamo del marchio dalla tua volontà.","mercy|trust","Elena","elena-guides-mark"],
["silence","Nascondi il sogno","Copri il marchio e tieni per te la voce. Il segreto resta al sicuro, ma impari quanto sia difficile portarlo da solo.","secrecy|resolve","","mark-kept-secret"]]],
["Il cristallo della nebbia","Il cristallo contiene i ricordi dei viandanti scomparsi. La sua energia minaccia Lyth, ma distruggerlo cancellerebbe quelle memorie.",[
["cleanse","Purificalo","Ascolti le voci e separi la paura dalla corruzione. Il bosco conserva la sua memoria.","mercy|nature","Sera","mist-cleansed"],
["break","Distruggilo","Spezzi il nucleo prima che la bruma raggiunga le case. La minaccia cessa, ma una parte della memoria va perduta.","resolve|protection","Sera","mist-shattered",-1],
["contain","Conservalo per studiarlo","Lo isoli con una cornice di ferro. Potrebbe svelare il marchio, ma la nebbia resta imprevedibile.","truth|power","Leon","mist-contained"]]],
["La pagina cancellata","Mira trova una pagina del Codice rimossa deliberatamente. Pubblicarla potrebbe cambiare la storia dei regni.",[
["publish","Rendila pubblica","La conoscenza non apparterrà a un solo archivio. I sovrani si adireranno, ma i cittadini potranno giudicare da sé.","truth|freedom","Mira","aster-page-public"],
["seal","Sigilla l'archivio","Nascondi la pagina finché non sarà verificata. Eviti il panico, ma lasci ai potenti il controllo della storia.","secrecy|protection","Mira","aster-page-sealed"],
["share","Condividila con gli abitanti","Affidi copie a persone diverse. Nessuno avrà tutta la verità, ma nessuno potrà cancellarla da solo.","unity|trust","Mira","aster-copies-shared"]]],
["La settima campana","Auralis teme un attacco. Kael può riparare la campana in segreto o avvisare tutti i quartieri, rischiando il panico.",[
["alarm","Suona l'allarme","Avvisi ogni quartiere. La città si prepara, ma la paura rischia di diventare sospetto.","resolve|protection","Kael","auralis-alert"],
["quiet","Riparala in segreto","Eviti il panico e lavori con pochi fidati. Se fallirai, nessuno sarà pronto.","secrecy|wisdom","Kael","auralis-secret-repair"],
["people","Coinvolgi i cittadini","Chiedi a ogni quartiere di contribuire. La riparazione sarà lenta, ma la campana apparterrà di nuovo alla città.","unity|trust","Kael","auralis-community"]]],
["Il patto dell'acqua","Una sorgente può guarire il sigillo, ma il suo uso priverebbe un villaggio della propria acqua per una stagione.",[
["spare","Risparmia la sorgente","Cerchi un'altra soluzione e lasci che il villaggio mantenga la sua acqua.","mercy|trust","Liora","spring-spared"],
["use","Usala per salvare il regno","Accetti un sacrificio temporaneo e prometti di ripristinare la sorgente. La fiducia dovrà essere riconquistata.","resolve|sacrifice","Liora","spring-used",-1],
["share","Dividi il rischio","Chiedi ai villaggi di condividere le riserve e stabilisci un limite per il cristallo.","unity|wisdom","Liora","spring-shared"]]],
["Il seme che ricorda","Il seme antico può guarire Sylvar oppure aiutare a comprendere il marchio. Nyra ti chiede di decidere a chi appartiene.",[
["return","Restituiscilo alla foresta","Il marchio dovrà aspettare, ma Sylvar potrà guarire. Nyra ricorderà che hai scelto di non prendere ciò che non ti appartiene.","nature|mercy","Nyra","sylvar-seed-returned"],
["study","Studialo prima","Cerchi di capire il legame con il marchio. Nyra accetta solo se ogni esperimento sarà reversibile.","truth|wisdom","Nyra","sylvar-seed-studied"],
["divide","Dividilo tra foresta e villaggi","Una parte torna alle radici, una agli studiosi e una agli abitanti. Nessuno avrà tutto, ma tutti avranno una responsabilità.","unity|balance","Nyra","sylvar-seed-divided"]]],
["Il cuore della miniera","Il conduttore sottrae energia ai minatori. Spegnerlo fermerà il problema, ma Bronzacava perderà una risorsa preziosa.",[
["free","Libera i minatori","Spegni il conduttore e restituisci il controllo alle squadre. Bronzacava dovrà trovare un'altra fonte di energia.","mercy|freedom","Tarek","miners-freed"],
["repair","Ripara il sistema","Riduci il consumo e mantieni la miniera attiva. Tarek supervisionerà ogni cambiamento.","wisdom|unity","Tarek","conductor-repaired"],
["claim","Assumi il controllo del nucleo","Usi la sua energia per rafforzare il marchio. La miniera sarà più sicura solo se riuscirai a governarla.","power|resolve","Tarek","conductor-claimed",-1]]],
["La rotta del vento","Eris deve scegliere tra salvare un messaggero disperso e mantenere stabile la torre. Le correnti non permettono entrambe le cose.",[
["messenger","Salva il messaggero","Rischi di perdere la torre, ma nessuna informazione vale una persona abbandonata.","mercy|trust","Eris","aerth-messenger-saved"],
["tower","Metti in sicurezza la torre","La torre proteggerà le rotte future. Il messaggero dovrà trovare una via di ritorno.","resolve|protection","","aerth-tower-secured"],
["route","Apri una rotta alternativa","Usi il vento laterale per tentare entrambe le cose. Potresti cambiare il modo in cui Aerth viaggia.","freedom|wisdom","Eris","aerth-new-route"]]],
["Il prezzo della lente","La lente solare appartiene a una città cancellata dai registri. Un mercante offre una ricompensa enorme per portargliela.",[
["expose","Mostrala al pubblico","La città sepolta tornerà nei racconti. I mercanti perderanno il monopolio sulle mappe.","truth|freedom","Samir","sahr-lens-exposed"],
["sell","Vendi la lente","Accetti una ricompensa utile per il viaggio. Samir non approva, ma la mappa potrà essere copiata.","power|resolve","Samir","sahr-lens-sold",-1],
["return","Restituiscila alle rovine","La lente appartiene al luogo che l'ha custodita. La città potrebbe rivelarsi senza diventare merce.","mercy|memory","Samir","sahr-lens-returned"]]],
["La biblioteca delle versioni","Mira prova che il Codice fu modificato dopo la scomparsa di Asterion. Pubblicarlo potrebbe rovesciare le storie ufficiali.",[
["open","Apri la biblioteca a tutti","Le pagine saranno accessibili a chiunque. Alcuni regni perderanno il controllo della propria storia.","truth|freedom","Mira","orthea-open-archive"],
["hidden","Conserva un archivio nascosto","Proteggi le pagine finché non avrai trovato tutte le prove. Il sapere resterà nelle mani di pochi.","secrecy|protection","Mira","orthea-hidden-archive",-1],
["voices","Aggiungi le testimonianze","Affianchi al Codice i racconti di chi ne è stato escluso. La storia diventa più complessa e più completa.","unity|memory","Mira","orthea-voices"]]],
["La luna che manca","Il frammento lunare può riparare l'orbita oppure mostrare un ricordo del Primo. Ayla ti chiede quale rischio accettare.",[
["orbit","Ripara l'orbita","Restituisci stabilità alla luna. Alcuni segreti resteranno nascosti ancora per un po'.","protection|unity","Ayla","valedorn-orbit-restored"],
["memory","Cerca il ricordo","Vuoi capire il passato prima di intervenire. Il cielo resterà instabile mentre osservi.","truth|memory","Ayla","valedorn-memory-opened"],
["share","Dividi il frammento","Affidi una parte all'osservatorio e una ai villaggi. Tutti potranno contribuire a ripararlo.","unity|freedom","Ayla","valedorn-fragment-shared"]]],
["Le isole che si allontanano","Neris può inseguire la bussola rubata o deviare la nave per soccorrere un'imbarcazione in difficoltà.",[
["crew","Soccorri l'equipaggio","Perdi la pista della bussola, ma nessuno verrà lasciato tra le correnti.","mercy|trust","Neris","pelagia-crew-saved"],
["compass","Insegui la bussola","La rotta verso l'isola centrale resta aperta. Neris si fida della tua decisione, ma ricorda il rischio.","resolve|truth","Neris","pelagia-compass-chased"],
["charts","Condividi le carte nautiche","Distribuisci le mappe alle navi vicine. Insieme potranno trovare sia i dispersi sia la bussola.","unity|freedom","","pelagia-charts-shared"]]],
["Il confine dei sette","Le prove mostrano che un regno ha sabotato i sigilli. Rivelarle ora potrebbe fermare il complotto o far esplodere il conflitto.",[
["reveal","Rendi pubbliche le prove","La verità non sarà più negoziabile. I responsabili dovranno rispondere davanti ai regni.","truth|resolve","Kael","treaty-evidence-public"],
["mediate","Cerca un accordo privato","Offri una via per fermare il sabotaggio senza umiliare un regno intero.","unity|mercy","Nyra","treaty-private-mediation"],
["hold","Conserva le prove","Aspetti di capire chi altro è coinvolto. Potrai agire con precisione, ma il rischio resta.","secrecy|wisdom","","treaty-evidence-held"]]],
["Le lanterne di Noctis","Vesper ti mostra i ricordi contenuti nelle lanterne. Alcuni abitanti non vogliono che il proprio passato venga riaperto.",[
["rekindle","Riaccendi tutte le lanterne","La città ritroverà la memoria collettiva. Alcuni ricordi dolorosi torneranno, ma nessuno verrà cancellato.","memory|mercy","Vesper","noctis-lanterns-lit"],
["ask","Chiedi il consenso","Ogni persona sceglierà cosa condividere. Il risveglio sarà lento, ma rispettoso.","trust|unity","Vesper","noctis-consent"],
["seal","Sigilla i ricordi","Proteggi gli abitanti dal ritorno improvviso del passato. La città resterà in silenzio finché non sarà pronta.","secrecy|protection","","noctis-memories-sealed"]]],
["Il respiro del drago","Il drago è intrappolato da un vincolo antico. Rukh teme che liberarlo possa destabilizzare il vulcano.",[
["soothe","Calma il drago","Ti avvicini al vincolo senza combatterlo. Rukh ti aiuta a trovare il ritmo del suo respiro.","mercy|nature","Rukh","dragon-soothed"],
["banish","Allontanalo dalla montagna","Lo conduci lontano dal vulcano. La regione sarà più sicura, ma il drago perderà la propria tana.","resolve|protection","Rukh","dragon-banished",-1],
["scale","Chiedi la scaglia","La scaglia potrebbe rafforzare il marchio. Chiedi al drago il permesso prima di prenderla.","power|truth","","dragon-scale-requested"]]],
["La prova dei maestri","I maestri vogliono che la prova abbia un vincitore. Leon ti ricorda che il controllo non si misura soltanto con la vittoria.",[
["team","Supera la prova insieme","Proponi una prova cooperativa. I maestri dovranno cambiare le regole, ma tutti impareranno qualcosa.","unity|mercy","Leon","eidon-team-trial"],
["win","Accetta la sfida","Affronti la prova alle condizioni stabilite. Dimostrerai quanto hai imparato, senza sapere cosa costerà.","resolve|power","","eidon-solo-trial"],
["reframe","Rifiuta la classifica","Chiedi ai maestri di valutare il controllo, non il vincitore. Alcuni non saranno d'accordo.","freedom|wisdom","Elena","eidon-trial-reframed"]]],
["Il nome del Primo","La memoria di Asterion rivela che cancellò una parte del giuramento per proteggere qualcuno. Vuoi ascoltare la testimonianza completa?",[
["listen","Ascolta tutta la memoria","Accetti una verità che potrebbe cambiare la tua idea del Primo e del marchio.","truth|memory","","asterion-memory-heard"],
["question","Metti Asterion alla prova","Chiedi prove e non accetti una memoria come verità assoluta.","resolve|wisdom","","asterion-questioned"],
["forgive","Accetta il suo errore","Riconosci che proteggere qualcuno può portare a scelte sbagliate, ma non per questo prive di significato.","mercy|trust","","asterion-forgiven"]]],
["La capitale divisa","I sette pilastri si stanno spegnendo. Devi scegliere tra difendere il centro, evacuare i quartieri o inseguire l'Araldo.",[
["center","Difendi il centro","Mantieni attivo il cuore della capitale. I quartieri esterni dovranno organizzarsi da soli.","resolve|protection","","capital-center-defended"],
["districts","Evacua i quartieri","Metti in salvo più persone possibile. L'Araldo guadagnerà terreno, ma la capitale non verrà abbandonata.","mercy|unity","","capital-evacuated"],
["herald","Insegui l'Araldo","Provi a fermare la minaccia alla fonte. La difesa passerà agli alleati che si sono fidati di te.","resolve|truth","","capital-herald-pursued"]]],
["La soglia del Vuoto","Il Vuoto usa i tuoi ricordi per confonderti. La voce del sigillo offre una via sicura, ma chiede di rinunciare a una parte della memoria.",[
["remember","Conserva i ricordi","Accetti di affrontare il passato senza cancellare nulla.","memory|truth","","void-memories-kept"],
["release","Lascia andare il peso","Non permetti al passato di governare ogni scelta. Una parte dei ricordi verrà affidata al sigillo.","freedom|mercy","","void-memories-released"],
["share","Condividi il ricordo","Nessuno dovrà portarlo da solo. La memoria diventa una responsabilità comune.","unity|trust","","void-memory-shared"]]],
["Il primo patto dopo l'Eclissi","L'Eclissi si ferma, ma i regni devono decidere come ricostruire. Quale principio guiderà i primi mesi di pace?",[
["share","Condividi le responsabilità","Affidi ai regni il compito di ricostruire insieme, con assemblee e verifiche pubbliche.","unity|mercy","","post-eclipse-shared"],
["bear","Custodisci i sigilli","Accetti di sorvegliare il fragile equilibrio finché i regni non saranno pronti.","sacrifice|resolve","","post-eclipse-guarded"],
["release","Restituisci autonomia ai regni","Riduci il ruolo dei sigilli e lasci che ogni comunità scelga come organizzarsi.","freedom|truth","","post-eclipse-autonomy"]]],
["Le memorie dei compagni","Dopo l'Eclissi, Mira e Sera scoprono che alcune pagine del Codice contengono ricordi incompleti degli alleati. Chi deve custodirli?",[
["public","Restituisci i ricordi a tutti","Ogni compagno potrà raccontare la propria versione e correggere il Codice.","truth|unity","Mira","chronicles-shared"],
["private","Affida ogni pagina al suo autore","I ricordi resteranno nelle mani di chi li ha vissuti. Proteggi la loro intimità, ma le versioni resteranno separate.","mercy|secrecy","Sera","chronicles-private"],
["weave","Crea una cronaca comune","Unisci le testimonianze senza cancellarne le differenze. Il Codice diventerà un racconto aperto.","unity|memory","Mira","chronicles-woven"]]],
["Il patto delle maree","Liora e Neris hanno trovato due rotte per salvare i villaggi costieri. Una favorisce i porti grandi, l'altra distribuisce il rischio.",[
["ports","Dai priorità ai porti maggiori","Metti in sicurezza le rotte commerciali e garantisci rifornimenti rapidi alle città più grandi.","resolve|protection","Neris","tides-major-ports"],
["villages","Proteggi i villaggi minori","Le comunità più isolate riceveranno aiuto per prime. I viaggi saranno più lenti, ma nessun porto resterà dimenticato.","mercy|trust","Liora","tides-small-villages"],
["network","Crea una rete condivisa","Ogni porto contribuirà con navi, mappe e riserve. Il patto sarà più difficile da coordinare, ma nessuno lo controllerà da solo.","unity|wisdom","Liora","tides-network"]]],
["Il giuramento delle radici","Nel giardino sotto Aster, Nyra e Rukh scoprono che il patto originario chiedeva di scegliere tra conservare la memoria o lasciare spazio a una nuova crescita.",[
["preserve","Conserva ogni memoria","Le radici custodiranno tutte le testimonianze, anche quelle contraddittorie. Il giardino non dimenticherà.","memory|truth","Nyra","roots-preserved"],
["renew","Lascia spazio alla crescita","Alcuni ricordi verranno affidati alla terra, perché il futuro non sia prigioniero del passato.","nature|freedom","Rukh","roots-renewed"],
["balance","Unisci memoria e crescita","Crei un ciclo in cui le radici conservano ciò che serve e lasciano andare ciò che non deve governare il domani.","unity|wisdom","Nyra","roots-balanced"]]],
["Il primo consiglio di ricostruzione","Dopo la prima vittoria, i regni devono decidere come ricostruire. Quale principio guiderà il consiglio?",[
["open","Rendi pubbliche le decisioni","Ogni comunità potrà seguire i lavori e chiedere conto ai delegati.","truth|freedom","Mira","rebuild-open"],
["regional","Lascia autonomia ai regni","Ogni territorio sceglierà le proprie priorità, mantenendo un patto comune.","freedom|wisdom","Nyra","rebuild-regional"],
["shared","Crea un consiglio condiviso","I delegati lavoreranno insieme e dovranno trovare un accordo prima di agire.","unity|trust","Leon","rebuild-shared"]]],

["Le maschere di Veyra","A Veyra le testimonianze si contraddicono. Quale verità vuoi proteggere quando ogni quartiere ricorda una storia diversa?",[["public","Apri il Teatro degli Specchi","Rendi accessibili le testimonianze e lascia che gli abitanti confrontino le versioni.","truth|freedom","Mira","veyra-records-public"],["private","Proteggi le testimonianze","Conservi le voci finché chi le ha raccontate non decide cosa condividere.","mercy|secrecy","Samir","veyra-records-protected"],["weave","Crea una cronaca comune","Affianchi le versioni senza costringerle a diventare identiche.","unity|memory","Mira","veyra-records-woven"]]],
["La carta del cielo","Le stelle indicano rotte diverse. Ayla vuole seguirne una, Eris propone di mantenere aperte più possibilità.",[["fixed","Stabilisci una rotta","Scegli una via stabile per i viaggiatori e rinunci alle rotte più imprevedibili.","resolve|protection","Ayla","caelora-route-fixed"],["explore","Segui la stella errante","Esplori la rotta nuova prima di renderla accessibile a tutti.","freedom|truth","Eris","caelora-route-explored"],["shared","Condividi le mappe","Distribuisci le carte e lascia che ogni comunità scelga il proprio percorso.","unity|wisdom","Eris","caelora-maps-shared"]]],
["La ferrovia ritrovata","Il convoglio può collegare i villaggi, ma il suo controllo darebbe grande influenza a chi gestisce i binari.",[["public","Affida la ferrovia alle comunità","Le stazioni vengono gestite insieme dai villaggi collegati.","unity|freedom","Neris","meridia-rail-public"],["guild","Affidala ai tecnici","Tarek coordina la manutenzione con regole trasparenti e verificabili.","wisdom|resolve","Tarek","meridia-rail-guild"],["pause","Rimanda l'apertura","Metti in sicurezza il percorso prima di permettere il passaggio dei passeggeri.","protection|mercy","Tarek","meridia-rail-paused"]]],
["Il consiglio dei nomi","Il registro è stato aperto, ma ogni regno propone regole diverse. Come proteggi la libertà appena riconquistata?",[["public","Rendi pubbliche tutte le regole","Ogni comunità potrà verificare le decisioni e proporre correzioni.","truth|freedom","Mira","names-public"],["regional","Lascia autonomia ai territori","Ogni regno custodirà i propri archivi secondo le proprie tradizioni.","freedom|wisdom","Elena","names-regional"],["shared","Crea un consiglio condiviso","I custodi lavoreranno insieme e nessuno potrà modificare il registro da solo.","unity|trust","Leon","names-shared"]]],
["Il Faro delle Maree Inverse","Le correnti di Thalassar si sono capovolte. Neris vuole riaprire tutte le rotte, Liora teme che alcune sorgenti non reggano il cambiamento.",[["all","Riapri ogni rotta","Le navi potranno muoversi liberamente, ma servirà una rete di soccorso condivisa.","freedom|unity","Neris","thalassar-open"],["source","Proteggi prima le sorgenti","Stabilizzi i canali interni prima di riaprire il mare aperto.","mercy|wisdom","Liora","thalassar-sources"],["balance","Crea un sistema di maree condiviso","Porti e villaggi gestiranno insieme il flusso e i segnali del faro.","unity|trust","Neris","thalassar-balanced"]]],
["La Cattedrale dei Sogni","I sogni di Vespera si stanno mescolando. Sera teme che la sua melodia venga usata per riscrivere i ricordi degli altri.",[["separate","Restituisci a ciascuno il proprio sogno","Le voci saranno distinte e nessuno dovrà condividere ciò che non desidera.","mercy|freedom","Sera","vespera-separated"],["archive","Conserva i sogni in un archivio","Gli studiosi potranno confrontare le melodie, con accesso regolato dai sognatori.","truth|wisdom","Mira","vespera-archive"],["chorus","Crea un coro volontario","Chi lo desidera potrà condividere frammenti senza perdere la propria voce.","unity|trust","Sera","vespera-chorus"]]],
["La Forgia delle Costellazioni","La lega celeste può diventare una lama perfetta, ma Leon e Tarek non concordano su chi debba decidere la sua forma.",[["adaptive","Forgiala per adattarsi a chi la usa","La lama cambierà assetto in base alle tecniche di Andrea.","freedom|wisdom","Leon","forge-adaptive"],["stable","Crea una lama stabile","Una forma affidabile proteggerà chi non può permettersi errori.","resolve|protection","Tarek","forge-stable"],["shared","Lascia che i compagni scelgano insieme","Ogni alleato contribuirà a una parte della lama e nessuno ne avrà il controllo esclusivo.","unity|trust","Leon","forge-shared"]]],
["Il Cuore Oltre le Lune","Il Cuore Senza Confini è sconfitto. Le possibilità di Eldoria sono di nuovo aperte: Andrea può condividere il potere, custodirlo o liberarlo.",[["share","Condividi il potere con i compagni","Nessuno guiderà Eldoria da solo. Le decisioni resteranno aperte al confronto.","unity|mercy","Tutti gli alleati","ending-shared"],["bear","Custodisci il Cuore","Andrea proteggerà il passaggio tra i futuri, ascoltando i regni prima di intervenire.","sacrifice|resolve","Leon","ending-guardian"],["release","Libera ogni possibilità","Il Cuore non potrà più chiudere il futuro in una sola forma. Ogni comunità sceglierà la propria strada.","freedom|truth","Mira","ending-free"]]]
];

const microNames=[
"Pane per il vicolo|Il messaggio di Leon|La lanterna di Elena|Tracce dietro la fucina|Il coraggio di Sera",
"Il nastro sul ponte|Erbe contro la bruma|Una voce nella nebbia|Le impronte spezzate|Il passo silenzioso",
"La carta ingiallita|Polvere di meridiana|Il nome sul muro|La stanza laterale|Una nota per Mira",
"Una campana da lucidare|Il filo del battaglio|La voce del portinaio|Il tetto più alto|Il ritmo dei passi",
"Una brocca per Liora|Acqua per i mulini|Il pescatore stanco|La chiusa minore|Il respiro della corrente",
"Un seme per Nyra|La corteccia chiara|Il canto del guardaboschi|La radura nascosta|Il ritmo delle radici",
"Il turno di Tarek|Scaglie di minerale|La mensa dei minatori|Il binario dimenticato|Il colpo preciso",
"La lettera di Eris|Piume per la vela|Il pilota disperso|La terrazza alta|L'equilibrio in volo",
"Una borraccia per Samir|Il vetro blu|Il mercante stanco|L'ombra della duna|Il riflesso perfetto",
"La pagina mancante|Inchiostro di quarzo|La voce dell'archivista|La scala segreta|La memoria esatta",
"Il vetro di Ayla|Polvere lunare|L'osservatore anziano|Il crinale freddo|Il battito della luna",
"La cima di Neris|Conchiglie sonore|Il mozzo disperso|La scogliera mobile|Il ritmo delle onde",
"Una lettera tra i regni|Il sigillo di cera|Il messaggero stanco|L'avamposto orientale|La guardia comune",
"Una luce per Vesper|Olio per lanterne|Il custode del portico|La piazza senza alba|Il passo nel buio",
"Acqua per Rukh|Scaglie di basalto|Il sentiero caldo|La grotta laterale|Il respiro controllato",
"La benda di Leon|Cristalli per Elena|L'allievo in attesa|Il cortile orientale|La forma perfetta",
"La frase scolpita|La polvere del tempio|La voce dell'eco|La sala senza ombra|Il taglio invisibile",
"Un messaggio alla capitale|Le schegge dei pilastri|Il rifugiato stanco|Il quartiere alto|La guardia coordinata",
"Un ricordo per il sigillo|Frammenti astrali|La voce del compagno|Il ponte sospeso|Il controllo del vuoto",
"L'ultima lettera|La reliquia smarrita|Il testimone silenzioso|La terrazza delle lune|Il gesto definitivo"
];
const microTypes=[
{type:"gather",label:"RAPIDA · RACCOLTA",target:2,reward:14,duration:"~7 MIN"},
{type:"hunt",label:"RAPIDA · CACCIA",target:2,reward:16,duration:"~7 MIN"},
{type:"talk",label:"RAPIDA · INCONTRO",target:1,reward:12,duration:"~5 MIN"},
{type:"explore",label:"RAPIDA · SCOPERTA",target:1,reward:14,duration:"~6 MIN"},
{type:"technique",label:"RAPIDA · PRATICA",target:3,reward:15,duration:"~7 MIN"}
];
const microDescriptions=[
 ["Raccogli due pagnotte calde dalla casa comune e consegnale alle famiglie vicino alla fucina.","Sconfiggi due manichini d'allenamento nel cortile dietro la fucina.","Chiedi a Elena di preparare una lanterna per il sentiero e porta gli ingredienti necessari.","Segui le impronte dietro la fucina: qualcuno ha lasciato un piccolo pacco vicino al muro.","Usa tre volte spada, magia o scatto per allenare il controllo prima di lasciare Lyth."],
 ["Raccogli due erbe resistenti alla bruma vicino al ponte vecchio.","Allontana due predatori di bruma che si avvicinano al sentiero dei viandanti.","Chiedi a Sera chi ha lasciato il nastro azzurro sul parapetto.","Trova la seconda impronta che scompare tra i due tronchi piegati.","Esercitati con tre scatti brevi per attraversare la nebbia senza perdere l'orientamento."],
 ["Raccogli due schegge di pietra incise vicino alla meridiana.","Sconfiggi due sentinelle che impediscono agli archivisti di entrare nella sala laterale.","Chiedi a Mira perché il nome sulla parete è stato raschiato via.","Raggiungi la stanza laterale e annota il simbolo inciso sulla soglia.","Esegui tre attacchi precisi sul bersaglio di pietra senza colpire il meccanismo."],
 ["Recupera due pezzi di ottone per lucidare la campana del quartiere basso.","Allontana due ombre risonanti dal tetto del portinaio.","Chiedi al custode del portico quale campana non suona da più tempo.","Raggiungi il tetto più alto e osserva il battaglio della settima campana.","Ripeti tre sequenze spada-magia per seguire il ritmo delle campane."],
 ["Raccogli due brocche d'acqua pulita per la casa di Liora.","Allontana due predoni di marea dal mulino del villaggio.","Parla con il pescatore stanco e ascolta perché non vuole più uscire in barca.","Raggiungi la chiusa minore e controlla il segno lasciato sulla paratoia.","Usa tre magie leggere per muovere l'acqua senza danneggiare il canale."],
 ["Raccogli due semi argentati per il vivaio di Nyra.","Sconfiggi due spine erranti che bloccano la radura dei guardaboschi.","Chiedi al guardaboschi quale albero non produce più foglie.","Trova la radura nascosta seguendo le radici che formano un arco.","Esercitati con tre schivate per muoverti tra le radici senza calpestare i germogli."],
 ["Raccogli due schegge di minerale per il turno di Tarek.","Sconfiggi due costrutti ferrei che si sono staccati dal binario.","Parla con i minatori alla mensa e chiedi cosa hanno sentito nei tunnel.","Raggiungi il binario dimenticato e recupera il numero inciso sul carrello.","Ripeti tre colpi controllati sull'incudine di prova senza sprecare energia."],
 ["Raccogli due piume conduttrici per la vela di Eris.","Sconfiggi due spiriti di corrente che disturbano la piattaforma di atterraggio.","Consegna la lettera di Eris al pilota che attende sulla terrazza.","Raggiungi la terrazza alta e osserva da dove arriva il vento contrario.","Esegui tre scatti tra le piattaforme per allenare l'equilibrio in volo."],
 ["Raccogli due frammenti di vetro blu per la borraccia di Samir.","Sconfiggi due custodi delle dune che sorvegliano la pista del mercante.","Chiedi al mercante stanco perché evita l'ombra della duna orientale.","Raggiungi l'ombra della duna e trova il riflesso che non segue il sole.","Allinea tre proiettili magici con il riflesso della lente."],
 ["Raccogli due gocce d'inchiostro di quarzo per la pagina mancante.","Sconfiggi due custodi delle pergamene che si sono svegliati nella scala segreta.","Parla con l'archivista e chiedi quale memoria non è mai stata registrata.","Raggiungi la scala segreta e leggi la frase sul gradino più basso.","Esegui tre fendenti controllati per riprodurre la forma del simbolo."],
 ["Raccogli due schegge di vetro lunare per Ayla.","Sconfiggi due echi crepuscolari sul crinale freddo.","Chiedi all'osservatore anziano quale luna ha smesso di brillare per prima.","Raggiungi il crinale e allinea il prisma con la luce della luna minore.","Mantieni il mana stabile per tre lanci consecutivi."],
 ["Raccogli due conchiglie sonore per la nave di Neris.","Sconfiggi due predoni delle correnti vicino alla scogliera mobile.","Parla con il mozzo disperso e ricostruisci la rotta che ha seguito.","Raggiungi la scogliera mobile e trova il segnale lasciato sullo scafo.","Esegui tre schivate sul ponte per seguire il ritmo delle onde."],
 ["Raccogli due sigilli di cera per il messaggio tra i regni.","Sconfiggi due sentinelle dissonanti all'avamposto orientale.","Chiedi al messaggero stanco quale delegazione non ha ancora risposto.","Raggiungi l'avamposto e registra il simbolo sulla guardia del portone.","Esegui tre contrattacchi controllati per allenare la difesa comune."],
 ["Raccogli due ampolle d'olio per la lanterna di Vesper.","Sconfiggi due ombre del crepuscolo nella piazza senza alba.","Chiedi al custode del portico quale lanterna non è mai stata riaccesa.","Raggiungi la piazza e cerca il passo inciso nella pietra scura.","Attraversa tre zone d'ombra usando il mana senza spegnere la lanterna."],
 ["Raccogli due frammenti di basalto per il sentiero di Rukh.","Sconfiggi due guardiani di cenere vicino alla grotta laterale.","Chiedi a Rukh perché evita il sentiero più caldo del cratere.","Raggiungi la grotta laterale e osserva le incisioni lasciate dal drago.","Esercitati con tre schivate al ritmo del respiro del vulcano."],
 ["Raccogli due cristalli di allenamento per Elena e i maestri.","Sconfiggi due echi del duellante nel cortile orientale.","Parla con l'allievo in attesa e ascolta quale prova teme di più.","Raggiungi il cortile orientale e trova il simbolo della terza disciplina.","Esegui tre sequenze complete di spada, magia e scatto."],
 ["Raccogli due frammenti della frase scolpita sul tempio.","Sconfiggi due custodi del giuramento nella sala senza ombra.","Ascolta la voce dell'eco e chiedi quale parte del giuramento manca.","Raggiungi la sala senza ombra e trova la seconda iscrizione.","Esegui tre fendenti con il mana al minimo per allenare il controllo."],
 ["Raccogli due schegge dei pilastri per il quartiere alto.","Sconfiggi due frammenti del Vuoto vicino al rifugio dei cittadini.","Consegna il messaggio alla capitale al responsabile della guardia coordinata.","Raggiungi il quartiere alto e controlla il simbolo sul pilastro spento.","Esegui tre scatti e contrattacchi per preparare la difesa coordinata."],
 ["Raccogli due frammenti astrali per il ricordo del sigillo.","Sconfiggi due frammenti astrali sul ponte sospeso.","Parla con la voce del compagno e ascolta il ricordo che non riconosce.","Raggiungi il ponte sospeso e trova il punto in cui il cielo sembra spezzato.","Mantieni una sequenza di tre magie senza far oscillare il nucleo."],
 ["Raccogli due schegge della reliquia smarrita per l'ultima lettera.","Sconfiggi due custodi dell'Eclissi sulla terrazza delle lune.","Parla con il testimone silenzioso e chiedi cosa ricorda del Primo.","Raggiungi la terrazza delle lune e osserva il riflesso della seconda luna.","Esegui tre tecniche con il Fendente o con la lama ordinaria, secondo ciò che hai appreso."]
];

const routeNames={
mercy:"Un rifugio per chi resta",
truth:"La traccia dimenticata",
unity:"Il patto degli abitanti",
secrecy:"Il passaggio invisibile",
resolve:"La prova del custode"
};
const routeDescriptions={
mercy:"Aiuta una persona della regione e scopri quale scelta può cambiare il suo destino.",
truth:"Segui una traccia dimenticata e porta alla luce un fatto che la storia ufficiale non racconta.",
unity:"Metti in contatto due gruppi della regione e costruisci un accordo che duri oltre il capitolo.",
secrecy:"Trova un passaggio nascosto e raccogli una prova senza attirare l'attenzione.",
resolve:"Affronta una prova facoltativa e dimostra di saper usare la forza con controllo."
};
function key(n){return "c"+n;}
function score(t){return Number(state.storyTraits[t]||0);}
function dominant(){
 const order=["unity","mercy","truth","freedom","resolve","secrecy","power","memory","nature","wisdom","sacrifice"];
 return order.reduce((best,t)=>score(t)>score(best)?t:best,"unity");
}
function save(){core.saveState(false);}
function extraQuests(chapter){
 const region=game.chapters[chapter-1];
 const bonusNames={21:"Le lettere di Mira|Il nastro di Sera|La voce di Leon|Le pagine disperse|Una storia da condividere",22:"Le reti di Liora|La bussola di Neris|Il porto silenzioso|Le boe del ritorno|Passi sulle onde",23:"Il seme di Nyra|La scaglia di Rukh|La radice nascosta|Il giardino perduto|Il ritmo della terra",24:"Il messaggio di Elena|La lama di Leon|Le sette promesse|La piazza delle lune|L'ultimo allenamento",25:"Le maschere di Veyra|I vetri del teatro|La memoria di Mira|I vicoli specchiati|Una voce senza volto",26:"Lenti per Caelora|Polvere di stelle|Le carte di Ayla|La terrazza orbitale|Rotta delle stelle",27:"Bulloni per Tarek|Provviste del treno|Il diario di Neris|Le stazioni perdute|Scorta ai vagoni",28:"Inchiostro per Elena|I nomi smarriti|Il registro di Leon|I villaggi della piana|La promessa originaria",29:"La rotta di Neris|Le reti di Liora|Il diario capovolto|Le boe sospese|La corrente giusta",30:"La melodia di Sera|Il taccuino di Mira|I sogni interrotti|La stanza quieta|Il risveglio lucido",31:"La lega di Leon|Gli stampi di Tarek|Il carbone stellare|Le incudini mobili|La lama mutevole",32:"Le lettere dei compagni|Le prove di Asterion|Il cerchio degli otto|Le mappe del futuro|L'ultimo giuramento"};
 const bonusDescriptions={
 21:["Raccogli due diari e riportali a Mira per il confronto delle testimonianze.","Sconfiggi due echi che custodiscono pagine del Codice.","Chiedi a Sera quale ricordo desidera raccontare per prima.","Esplora tre sale della Cittadella del Patto e trova le pagine mancanti.","Usa tre volte spada, magia o scatto per allenarti con gli alleati."],
 22:["Raccogli due reti riparabili lungo il molo.","Allontana due predoni del riflusso dalle boe.","Parla con Liora e Neris per confrontare le rotte.","Esplora tre boe sommerse e registra i segnali.","Esegui tre azioni di combattimento senza interrompere il movimento."],
 23:["Raccogli due semi antichi vicino alle radici d'argento.","Sconfiggi due guardiani delle radici fuori dal giardino.","Chiedi a Nyra quale memoria non deve essere dimenticata.","Esplora tre cerchi di pietra e cerca il giuramento inciso.","Esercitati tre volte con spada, magia o scatto nel giardino."],
 24:["Raccogli due provviste per la riunione dei regni.","Sconfiggi due echi dell'Eclissi nella piazza esterna.","Parla con Elena e ascolta il suo consiglio prima della scelta.","Esplora tre sentieri che conducono alla Piazza delle Due Lune.","Esegui tre tecniche per dimostrare il controllo del Fendente Invisibile."],
 25:["Raccogli vetri speciali e consegnali agli artigiani di Veyra.","Sconfiggi due imitatori di vetro nei vicoli.","Parla con Mira delle testimonianze che l'hanno sorpresa.","Esplora tre passaggi del Teatro degli Specchi.","Esercitati con una tecnica davanti agli specchi."],
 26:["Raccogli lenti per riparare l'osservatorio.","Sconfiggi due astrolabi erranti.","Confronta le mappe di Ayla ed Eris.","Esplora tre terrazze celesti.","Usa tre tecniche seguendo il ritmo delle stelle."],
 27:["Raccogli bulloni per il convoglio.","Sconfiggi due predoni del binario.","Parla con Tarek e Neris del futuro della ferrovia.","Esplora tre stazioni abbandonate.","Scorta un vagone fino al segnale successivo."],
 28:["Raccogli inchiostro per il registro pubblico.","Sconfiggi due echi senza nome.","Ascolta Leon ed Elena sul primo giuramento.","Esplora tre villaggi della Piana delle Origini.","Usa tre tecniche per attivare il sigillo dei nomi."],
 29:["Raccogli conchiglie che indicano il flusso delle correnti.","Sconfiggi due custodi del riflusso.","Confronta le rotte con Neris e Liora.","Esplora tre boe capovolte lungo la scogliera.","Usa tre scatti per attraversare le correnti ascendenti."],
 30:["Raccogli fili argentati per la campana del sonno.","Sconfiggi due sognatori erranti.","Ascolta Sera e Mira sulle memorie condivise.","Esplora tre stanze della cattedrale.","Esegui tre tecniche seguendo il ritmo della melodia."],
 31:["Raccogli frammenti di meteorite per la forgia.","Sconfiggi due sentinelle di meteorite.","Parla con Leon e Tarek della lega celeste.","Esplora tre passerelle sospese.","Usa tre combinazioni di spada e magia presso le incudini."],
 32:["Raccogli le mappe lasciate dai compagni.","Sconfiggi due echi delle possibilità.","Parla con tre alleati prima della prova finale.","Esplora tre ponti del firmamento.","Usa il Fendente Invisibile tre volte nella sala delle possibilità."]
 };
 const names=(microNames[chapter-1]||bonusNames[chapter]||bonusNames[24]).split("|");
 const descriptions=microDescriptions[chapter-1]||bonusDescriptions[chapter]||bonusDescriptions[24];
 if(chapter===2&&state.storyFlags.includes("mist-shattered"))descriptions[3]="Raggiungi il vecchio ponte e annota il punto in cui le memorie del cristallo si sono disperse.";
 if(chapter===5&&state.storyFlags.includes("spring-used"))descriptions[2]="Parla con il pescatore e ascolta come il sacrificio della sorgente ha cambiato la sua famiglia.";
 if(chapter===10&&state.storyFlags.includes("orthea-open-archive"))descriptions[2]="Parla con la nuova archivista pubblica e registra una testimonianza che mancava dal Codice.";
 if(chapter===13&&state.storyFlags.includes("treaty-evidence-public"))descriptions[0]="Raccogli copie delle prove rese pubbliche e consegnale ai testimoni del confine.";
 if(chapter===18&&state.storyFlags.includes("capital-evacuated"))descriptions[2]="Parla con una famiglia ospitata nel rifugio e annota cosa le serve per ripartire.";
 const quick=names.map((name,i)=>Object.assign({id:"c"+chapter+"-m"+(i+1),chapter,name,desc:descriptions[i],kind:"quick"},microTypes[i]));
 const route=dominant(),routeKey=({mercy:"mercy",nature:"mercy",sacrifice:"mercy",truth:"truth",memory:"truth",wisdom:"truth",unity:"unity",freedom:"unity",secrecy:"secrecy",resolve:"resolve",power:"resolve",protection:"resolve",trust:"unity",bond:"unity"})[route]||"unity";
 const idx=({mercy:0,truth:1,unity:2,secrecy:3,resolve:4})[routeKey]??2;
 const type=["talk","explore","talk","explore","hunt"][idx];
 const routeQuest={id:"c"+chapter+"-route",chapter,name:routeNames[routeKey]+" · "+region.region,type,label:"PERCORSO · "+route.toUpperCase(),desc:routeDescriptions[routeKey],target:idx===4?2:1,reward:30+chapter*2,duration:"~10 MIN",kind:"route",route};
 const personal=companionQuest(chapter);
 return quick.concat([routeQuest,...(personal?[personal]:[])]);
}

function companionQuest(chapter){
 const rel=state.relationships||{},flags=state.storyFlags||[];
 const trust=n=>Number(rel[n]||0);
 let q=null;
 if(chapter===29){
  const high=trust("Neris")>=2||flags.includes("pelagia-crew-saved"),low=trust("Neris")<=-1||flags.includes("pelagia-compass-chased");
  q={id:"companion-neris-29",chapter,name:high?"La rotta che Neris ti affida":low?"La mappa che Neris non vuole mostrarti":"Una rotta da meritare",label:"LEGAME · NERIS",type:high?"explore":"talk",desc:high?"Neris ti affida il diario di bordo: esplora tre boe e annota una rotta sicura per ogni equipaggio.":low?"Neris ti chiede di ascoltare l'equipaggio prima di toccare la bussola. Parla con lei e ricostruisci la decisione che ha incrinato la fiducia.":"Neris vuole verificare se sai ascoltare chi viaggia con te. Parla con lei e Liora prima di segnare una nuova rotta.",target:high?3:1,reward:95,kind:"companion",duration:"~20 MIN",companion:"Neris"};
 }else if(chapter===30){
  const high=trust("Sera")>=2||flags.includes("mist-cleansed"),low=trust("Sera")<=-1||flags.includes("mist-shattered");
  q={id:"companion-sera-30",chapter,name:high?"La melodia che Sera condivide":low?"Il silenzio tra te e Sera":"Una canzone da ricostruire",label:"LEGAME · SERA",type:high?"explore":low?"gather":"talk",desc:high?"Sera ti insegna la melodia originale. Trova tre campane e riproduci il ritmo senza alterarlo.":low?"Sera non vuole affidarti il suo ricordo. Raccogli due frammenti della melodia e restituisciglieli senza interpretarla.":"Ascolta Sera e Mira e ricostruisci il primo motivo della cattedrale.",target:high?3:low?2:1,reward:100,kind:"companion",duration:"~20 MIN",companion:"Sera"};
 }else if(chapter===31){
  const high=trust("Leon")>=2||trust("Tarek")>=2||flags.includes("conductor-repaired"),low=trust("Leon")<=-1||trust("Tarek")<=-1||flags.includes("conductor-claimed");
  q={id:"companion-forge-31",chapter,name:high?"La lega che Leon ti affida":low?"La forgia contesa":"La lama dei due maestri",label:"LEGAME · LEON E TAREK",type:high?"craft":"talk",desc:high?"Leon ti affida la lega adattiva: raccogli tre materiali e forgia una guardia equilibrata.":low?"Leon e Tarek non concordano sul nucleo. Ascoltali entrambi prima di toccare la forgia.":"Esegui tre sequenze spada-magia e confronta i risultati con i due maestri.",target:high?1:2,reward:110,kind:"companion",duration:"~25 MIN",companion:"Leon e Tarek"};
 }else if(chapter===32){
  const trusted=Object.values(rel).filter(v=>Number(v)>=2).length;
  const high=trusted>=3||score("unity")>=6,low=Object.values(rel).filter(v=>Number(v)<=-1).length>=2;
  q={id:"companion-allies-32",chapter,name:high?"Il cerchio dei compagni":low?"Le parole che mancano":"L'ultima riunione",label:"LEGAME · TUTTI GLI ALLEATI",type:"talk",desc:high?"Tre compagni si presentano alla prova perché si fidano delle tue decisioni. Parla con loro e assegna a ciascuno un ruolo.":low?"Alcuni alleati esitano. Raggiungi i compagni e ascolta ciò che ciascuno teme di perdere.":"Riunisci gli alleati e ascolta le loro condizioni prima di entrare nel cerchio.",target:3,reward:140,kind:"companion",duration:"~30 MIN",companion:"Tutti gli alleati"};
 }
 if(!q||(state.sideCompleted||[]).includes(q.id))return null;
 return q;
}
function prompt(chapter,after){
 if(state.storyChoices[key(chapter)]){if(after)after();return;}
 pending={chapter,after:after||null};game.openPanel("decision");
}
function choose(optionId){
 if(!pending)return;
 const d=D[pending.chapter-1],o=d&&d[2].find(x=>x[0]===optionId);if(!o)return;
 const k=key(pending.chapter);if(state.storyChoices[k]){pending=null;return;}
 const traits=o[3].split("|").filter(Boolean);
 traits.forEach(t=>state.storyTraits[t]=(state.storyTraits[t]||0)+1);
 if(o[4])state.relationships[o[4]]=(state.relationships[o[4]]||0)+(o[6]??1);
 if(o[5]&&!state.storyFlags.includes(o[5]))state.storyFlags.push(o[5]);
 state.storyChoices[k]={chapter:pending.chapter,optionId:o[0],title:o[1],body:o[2],traits,ally:o[4]||"",flag:o[5]||""};
 state.storyJournal.unshift({chapter:pending.chapter,title:o[1],body:o[2]});
 const badge=document.getElementById("choiceBadge");if(badge)badge.textContent=Object.keys(state.storyChoices).length+"/32";
 const callback=pending.after;pending=null;save();
 core.showDialogue([o[2],"La decisione è stata annotata nel Diario delle Scelte. I suoi effetti potranno riemergere molti capitoli dopo."],"SCELTA DI ANDREA",()=>{
  game.closePanel();if(callback)callback();
 });
}
function renderDecision(target){
 if(!pending){target.innerHTML='<p class="empty-note">Non ci sono decisioni in attesa.</p>';return;}
 const d=D[pending.chapter-1];
 target.innerHTML='<article class="decision-intro"><div class="decision-kicker">CAPITOLO '+String(pending.chapter).padStart(2,"0")+' · BIVIO NARRATIVO</div><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p><small>La scelta sarà permanente in questo salvataggio e potrà cambiare dialoghi, alleati, incarichi, rotte e finale.</small></article><div class="decision-options">'+d[2].map((o,i)=>'<button class="decision-option" type="button" data-story-choice="'+o[0]+'"><span class="decision-number">SCELTA '+(i+1)+'</span><b>'+esc(o[1])+'</b><p>'+esc(o[2])+'</p><small>Conseguenze: '+esc(o[3].replace("|"," · ").toUpperCase())+(o[4]?" · "+((o[6]??1)>0?"legame con ":"tensione con ")+esc(o[4]):"")+'</small></button>').join("")+'</div>';
}
function renderChoices(target){
 const badge=document.getElementById("choiceBadge");if(badge)badge.textContent=Object.keys(state.storyChoices).length+"/32";
 const rows=[];
 for(let n=1;n<=32;n++){
  const d=D[n-1],selected=state.storyChoices[key(n)];
  rows.push('<article class="choice-history '+(selected?"chosen":"pending")+'"><div class="choice-history-head"><span>CAP. '+String(n).padStart(2,"0")+' · BIVIO</span><b>'+(selected?"DECISA":"NON ANCORA DECISA")+'</b></div><h3>'+esc(d[0])+'</h3><p>'+esc(d[1])+'</p>'+(selected?'<div class="chosen-answer"><strong>'+esc(selected.title)+'</strong><small>'+esc(selected.body)+'</small></div>':'<small>La decisione apparirà durante il capitolo.</small>')+'</article>');
 }
 const traits=Object.entries(state.storyTraits).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
 const relations=Object.entries(state.relationships).sort((a,b)=>b[1]-a[1]);
 target.innerHTML='<div class="campaign-summary"><b>'+Object.keys(state.storyChoices).length+'/32</b><span>decisioni narrative registrate</span><p>Non esiste un percorso perfetto: ogni scelta protegge qualcosa e mette altre cose a rischio. Alcune conseguenze si vedranno solo diversi capitoli dopo.</p></div><div class="story-status-grid"><article class="info-card"><h3>TRATTI DEL PERCORSO</h3>'+(traits.length?traits.map(x=>'<p><b>'+esc(x[0].toUpperCase())+'</b> · '+x[1]+'</p>').join(""):'<small>Il tuo cammino deve ancora prendere forma.</small>')+'</article><article class="info-card"><h3>LEGAMI</h3>'+(relations.length?relations.map(x=>'<p><b>'+esc(x[0])+'</b> · fiducia '+x[1]+'</p>').join(""):'<small>Gli alleati ricorderanno come li hai trattati.</small>')+'</article></div><h3 class="subheading">CRONACA DELLE DECISIONI</h3><div class="choice-history-list">'+rows.join("")+'</div>';
}
function echo(chapter){
 const lines=[],has=f=>state.storyFlags.includes(f);
 if(score("mercy")>=2)lines.push("Le persone che hai aiutato parlano di te. In questa regione alcuni ti offriranno fiducia prima ancora di conoscere il tuo nome.");
 if(score("truth")>=2)lines.push("Le testimonianze raccolte nei capitoli precedenti hanno lasciato copie e contatti: una verità nascosta potrebbe essere più vicina.");
 if(score("unity")>=2)lines.push("I legami costruiti tra i regni hanno creato una rete di messaggeri. Non tutti i problemi dovranno essere affrontati da solo.");
 if(score("secrecy")>=2)lines.push("Le decisioni prese lontano dagli sguardi hanno lasciato una rete di passaggi e persone che preferiscono restare anonime.");
 if(chapter===10){
  if(has("orthea-open-archive")||score("truth")>=3)lines.push("A Orthea ti attende l'Archivio delle Voci, con pagine assenti dalla storia ufficiale.");
  else if(has("orthea-hidden-archive")||score("secrecy")>=3)lines.push("A Orthea si è aperto un corridoio riservato. Il suo contenuto non apparirà nell'atlante pubblico.");
 }
 if(chapter===13){
  if(score("unity")>=3)lines.push("Le delegazioni arrivano disposte a trattare: la rete di fiducia ha cambiato l'equilibrio del confine.");
  else if(score("resolve")>=3)lines.push("I comandanti si aspettano una risposta forte. Alcuni regni hanno preparato una catena di comando.");
  else lines.push("Il confine è fragile: ogni regno vuole una garanzia prima di firmare il patto.");
 }
 if(chapter===18){
  const friends=Object.entries(state.relationships).filter(x=>x[1]>0).map(x=>x[0]);
  lines.push(friends.length>=4?"Molti alleati hanno risposto alla chiamata: "+friends.slice(0,5).join(", ")+".":"Solo alcuni alleati hanno confermato il proprio aiuto. Dovrai proteggere la capitale con le forze che hai.");
 }
 if(chapter===20)lines.push("L'Eclissi è stata fermata, ma la pace è soltanto all'inizio: i regni dovranno imparare a vivere con le conseguenze delle proprie scelte.");
 if(chapter===21)lines.push("Mira e Sera hanno bisogno di testimonianze diverse: il modo in cui hai trattato gli alleati cambierà ciò che ciascuno sarà disposto a raccontare.");
 if(chapter===22)lines.push("Liora e Neris non sono d'accordo su quale rotta salvare per prima. Le scelte precedenti sui patti e sulle sorgenti peseranno sulle trattative.");
 if(chapter===23)lines.push("Nyra riconosce le decisioni prese a Sylvar; Rukh ricorda ciò che hai scelto ad Ashkar. Il giardino risponderà a entrambi.");
 if(chapter===24)lines.push("Il patto dei Sette è soltanto l'inizio: nuove comunità custodiscono indizi sull'origine dei nomi.");
 if(chapter===25)lines.push("Mira e Samir conoscono versioni diverse della stessa giornata a Veyra.");
 if(chapter===26)lines.push("Ayla ed Eris leggono il cielo in modo diverso: le tue scelte definiranno le rotte.");
 if(chapter===27)lines.push("Tarek e Neris vogliono che la ferrovia resti una via sicura e accessibile.");
 if(chapter===28)lines.push("Leon ed Elena aprono il registro ai sette regni: il patto dei nomi è solo l'inizio della ricostruzione.");

 if(chapter===29){const t=Number(state.relationships.Neris||0);lines.push(t>=2?"Neris ti consegna il diario di bordo senza esitazione: la fiducia costruita in mare torna utile.":t<=-1?"Neris controlla ogni rotta due volte prima di coinvolgerti. La scelta fatta a Pelagia non è stata dimenticata.":"Neris ti propone una prova comune prima di affidarti la bussola.");}
 if(chapter===30){const t=Number(state.relationships.Sera||0);lines.push(t>=2?"Sera riconosce in te una presenza sicura e condivide la melodia che custodiva da anni.":t<=-1?"Sera preferisce raccontare il sogno a Mira. Dovrai rispettare il suo tempo.":"Sera ti chiede di ascoltare la melodia prima di provare a cambiarla.");}
 if(chapter===31){const t=Number(state.relationships.Leon||0)+Number(state.relationships.Tarek||0);lines.push(t>=3?"Leon e Tarek hanno preparato insieme una lega speciale per la tua lama.":t<=-1?"I due maestri non sono d'accordo su come affidarti la forgia.":"Leon e Tarek ti chiedono di dimostrare equilibrio prima di scegliere la lega.");}
 if(chapter===32){const trusted=Object.values(state.relationships||{}).filter(v=>Number(v)>=2).length;lines.push(trusted>=3?"Più compagni hanno scelto di essere al tuo fianco senza esitazioni.":"I compagni arrivano con idee diverse: la prova finale dovrà lasciare spazio a tutte.");}
 return lines;
}
function chapterVariant(chapter){
 const v={};
 if(chapter===2){
  if(state.storyFlags.includes("mark-kept-secret"))v.intro="Sera nota che Andrea evita di mostrare la mano. Non insiste, ma la sua fiducia dipenderà da ciò che sceglierai di raccontare.";
  else if(state.storyFlags.includes("leon-knows-mark"))v.intro="Leon ha preparato un piccolo fermaglio di ferro per nascondere il marchio quando attraversi il villaggio. Sera vuole sapere perché il fabbro è così preoccupato.";
  else if(state.storyFlags.includes("elena-guides-mark"))v.intro="Elena ti ha insegnato a riconoscere il richiamo del marchio. Sera nota che riesci a distinguere la nebbia dai ricordi che porta con sé.";
 }
 if(chapter===3){
  if(state.storyFlags.includes("mist-shattered")){v.intro="La nebbia si è ritirata, ma le memorie del ponte sono andate perdute. Mira vuole ricostruire ciò che è stato cancellato.";v.mission="Ricostruisci le memorie del ponte e recupera la pagina del Codice.";}
  else if(state.storyFlags.includes("mist-cleansed")){v.intro="Il cristallo purificato ha lasciato una traccia luminosa sulle rovine. Le memorie dei viandanti indicano una stanza che non compare nelle mappe.";v.mission="Segui le memorie salvate dal cristallo e apri la stanza dimenticata di Aster.";}
  else if(state.storyFlags.includes("mist-contained")){v.intro="Il cristallo è stato isolato, ma continua a vibrare quando Mira pronuncia il nome del Primo. La studiosa teme che il contenimento non duri.";v.mission="Stabilizza il cristallo contenuto e recupera la pagina del Codice prima che si riattivi.";}
 }
 if(chapter===5){
  if(state.storyFlags.includes("spring-spared")){v.intro="La sorgente è stata risparmiata. Liora ha trovato una pista alternativa, ma le chiuse stanno cedendo.";v.mission="Trova una fonte alternativa e rinnova il patto delle acque senza prosciugare il villaggio.";}
  else if(state.storyFlags.includes("spring-used")){v.intro="Il villaggio ricorda il sacrificio della sorgente. Liora ti aiuterà, ma pretende che tu mantenga la promessa.";v.mission="Ripristina la sorgente contesa e riconquista la fiducia dei canali.";}
 }
 if(chapter===4){
  if(state.storyFlags.includes("auralis-alert")){v.intro="Le sette campane hanno dato l'allarme. Auralis ha chiuso i ponti e ogni quartiere attende un segnale.";v.mission="Riapri i ponti e impedisci che l'allarme diventi una rivolta.";}
  else if(state.storyFlags.includes("auralis-secret-repair")){v.intro="La riparazione segreta ha evitato il panico, ma una nota stonata continua a risuonare sotto la città.";v.mission="Trova la nota nascosta e ripara la campana senza rivelare il segreto.";}
  else if(state.storyFlags.includes("auralis-community")){v.intro="Gli abitanti hanno partecipato alla riparazione. Ora ogni quartiere vuole sapere chi ha alterato il sistema.";v.mission="Raccogli le testimonianze dei quartieri e ricomponi la settima campana.";}
 }
 if(chapter===6){
  if(state.storyFlags.includes("sylvar-seed-returned")){v.intro="Il seme è tornato alla foresta e le radici stanno guarendo. Nyra ti chiede di proteggere il risveglio.";v.mission="Difendi il Cuore di Radice mentre Sylvar ricostruisce la propria memoria.";}
  else if(state.storyFlags.includes("sylvar-seed-studied")){v.intro="Lo studio del seme ha rivelato una traccia verso il marchio. Nyra teme però che il suo equilibrio sia fragile.";v.mission="Confronta le incisioni del seme con il marchio senza alterare la foresta.";}
  else if(state.storyFlags.includes("sylvar-seed-divided")){v.intro="Il seme è stato diviso tra foresta, studiosi e abitanti. Ora le tre parti devono tornare a risuonare insieme.";v.mission="Riunisci le tre memorie del seme e risveglia il Cuore di Radice.";}
 }
 if(chapter===7&&state.storyFlags.includes("conductor-claimed")){
  v.intro="Il nucleo di Bronzacava reagisce al marchio. Tarek teme che la sua energia possa cambiare Andrea più di quanto il ragazzo immagini.";
  v.mission="Stabilizza il nucleo prima che il suo potere alteri il marchio.";
 }
 if(chapter===8){
  if(state.storyFlags.includes("aerth-messenger-saved")){v.intro="Il messaggero salvato ha portato una lettera alla torre. Eris ha scoperto che qualcuno devia le correnti per isolare i villaggi.";v.mission="Segui la rotta del messaggero e riapri il collegamento tra le piattaforme.";}
  else if(state.storyFlags.includes("aerth-tower-secured")){v.intro="La torre è stabile, ma il messaggero non è ancora tornato. Eris teme che conosca un segreto sulle correnti.";v.mission="Trova il messaggero disperso e ricostruisci la rotta che manca alla torre.";}
  else if(state.storyFlags.includes("aerth-new-route")){v.intro="La nuova rotta laterale ha aperto un passaggio mai usato. Eris vuole renderlo sicuro prima che i mercanti lo scoprano.";v.mission="Mappa la rotta alternativa e stabilizza le quattro vele.";}
 }
 if(chapter===9){
  if(state.storyFlags.includes("sahr-lens-exposed")){v.intro="La lente è stata mostrata al pubblico. I cartografi indipendenti sono arrivati a Sahr, ma i mercanti vogliono riprendersi la mappa.";v.mission="Proteggi i cartografi e rivela il percorso verso la città sepolta.";}
  else if(state.storyFlags.includes("sahr-lens-sold")){v.intro="La lente è stata venduta e una ricompensa ti ha permesso di acquistare provviste. Samir non si fida più dei mercanti.";v.mission="Recupera una copia della mappa e ripara il rapporto con Samir.";}
  else if(state.storyFlags.includes("sahr-lens-returned")){v.intro="La lente è tornata alle rovine. Le dune hanno mostrato un passaggio che prima era invisibile.";v.mission="Attraversa il passaggio antico e raggiungi la città senza sottrarre le sue reliquie.";}
 }
 if(chapter===10){
  if(state.storyFlags.includes("aster-page-public")){v.intro="La pagina di Aster è stata resa pubblica. Gli studiosi indipendenti hanno aperto una sala di lettura e vogliono confrontare le versioni del Codice.";v.mission="Riunisci le testimonianze pubbliche e impedisci che una versione venga cancellata.";}
  else if(state.storyFlags.includes("aster-page-sealed")){v.intro="La pagina di Aster è custodita in un archivio sigillato. Mira ha ricevuto un indizio su chi ha ordinato la cancellazione.";v.mission="Apri l'archivio sigillato e verifica l'ordine che ha riscritto il Codice.";}
  else if(state.storyFlags.includes("aster-copies-shared")){v.intro="Le copie della pagina di Aster sono arrivate in più città. A Orthea le testimonianze si contraddicono: devi capire quale parte è stata modificata.";v.mission="Confronta le copie del Codice e trova la frase che è stata riscritta.";}
  else if(state.storyFlags.includes("orthea-open-archive")){v.intro="L'Archivio delle Voci è aperto. Le pagine proibite sono state copiate e la biblioteca non potrà più tornare al silenzio.";v.mission="Proteggi l'Archivio delle Voci e ricostruisci il Codice davanti ai testimoni.";}
  else if(state.storyFlags.includes("orthea-hidden-archive")){v.intro="Mira ti conduce nel corridoio riservato. L'archivio nascosto conserva una versione del Codice che nessun sovrano ha letto.";v.mission="Entra nel corridoio riservato e recupera il volume segreto di Asterion.";}
 }
 if(chapter===11){
  if(state.storyFlags.includes("valedorn-orbit-restored")){v.intro="L'orbita è stabile, ma il ricordo del Primo resta nascosto. Ayla ha individuato una seconda anomalia nel cielo.";v.mission="Risolvi l'anomalia dell'osservatorio e proteggi la luna ricomposta.";}
  else if(state.storyFlags.includes("valedorn-memory-opened")){v.intro="Il ricordo del Primo ha mostrato una scena che contraddice le cronache. Ayla vuole confrontarla con le stelle.";v.mission="Ricostruisci la scena lunare e verifica il ricordo di Asterion.";}
  else if(state.storyFlags.includes("valedorn-fragment-shared")){v.intro="I villaggi custodiscono frammenti della luna. Ora ogni comunità possiede un pezzo della verità.";v.mission="Riunisci i frammenti affidati ai villaggi e riallinea l'orbita.";}
 }
 if(chapter===12){
  if(state.storyFlags.includes("pelagia-crew-saved")){v.intro="L'equipaggio soccorso ha raccontato di una corrente che trascina le isole verso una rotta proibita.";v.mission="Segui la corrente dei superstiti e recupera la bussola errante.";}
  else if(state.storyFlags.includes("pelagia-compass-chased")){v.intro="La bussola è vicina, ma l'equipaggio soccorso attende ancora. Neris ti chiede se la rotta vale il rischio.";v.mission="Raggiungi la bussola e torna a soccorrere la nave dispersa.";}
  else if(state.storyFlags.includes("pelagia-charts-shared")){v.intro="Le carte sono state condivise tra le navi. Per la prima volta l'arcipelago dispone di una rotta comune.";v.mission="Coordina le navi e raggiungi l'isola centrale prima che cambi posizione.";}
 }
 if(chapter===13){
  if(state.storyFlags.includes("treaty-private-mediation")){v.intro="Le delegazioni accettano una mediazione privata. Se manterrai il segreto, il patto potrà nascere senza umiliare nessuno.";v.mission="Riunisci i delegati e concludi la mediazione prima che il confine si spezzi.";}
  else if(state.storyFlags.includes("treaty-evidence-public")){v.intro="Le prove del sabotaggio sono pubbliche. Alcuni regni chiedono giustizia, altri vogliono chiudere le frontiere.";v.mission="Proteggi i testimoni e impedisci che la verità scateni una guerra tra i regni.";}
  else if(state.storyFlags.includes("treaty-evidence-held")){v.intro="Le prove sono ancora segrete. Il confine si riempie di sospetti e qualcuno sta cercando di recuperare i documenti.";v.mission="Scopri chi vuole sottrarre le prove e proteggi il dossier dei sette sigilli.";}
 }
 if(chapter===14){
  if(state.storyFlags.includes("noctis-lanterns-lit")){v.intro="Tutte le lanterne sono accese e Noctis ricorda il proprio passato. Alcuni abitanti chiedono di riscriverne la storia.";v.mission="Proteggi le lanterne della memoria e ricomponi il racconto della fondazione.";}
  else if(state.storyFlags.includes("noctis-consent")){v.intro="Gli abitanti hanno scelto quali ricordi condividere. Una lanterna è rimasta spenta e il suo custode non vuole parlare.";v.mission="Conquista la fiducia del custode e riaccendi la lanterna soltanto con il suo consenso.";}
  else if(state.storyFlags.includes("noctis-memories-sealed")){v.intro="I ricordi sono stati sigillati per proteggere gli abitanti. Ora una presenza cerca di spezzare il sigillo dall'interno.";v.mission="Difendi il sigillo dei ricordi e scopri cosa si nasconde nella lanterna centrale.";}
 }
 if(chapter===15){
  if(state.storyFlags.includes("dragon-soothed")){v.intro="Il drago delle ceneri riconosce Andrea e gli mostra un sentiero che solo chi ascolta il suo respiro può percorrere.";v.mission="Attraversa il sentiero del drago e spegni il vincolo che alimenta il vulcano.";}
  else if(state.storyFlags.includes("dragon-banished")){v.intro="Il drago è stato allontanato, ma il vulcano ha perso il suo custode. Rukh teme che il cratere stia per crollare.";v.mission="Stabilizza il cratere e impedisci che la montagna perda il proprio equilibrio.";}
  else if(state.storyFlags.includes("dragon-scale-requested")){v.intro="Il drago ha accettato di parlare, ma la sua scaglia è legata a un patto che non può essere forzato.";v.mission="Completa il patto con il drago e ottieni la sua scaglia senza spezzare il legame.";}
 }
 if(chapter===16){
  if(state.storyFlags.includes("eidon-team-trial")){v.intro="La prova cooperativa ha cambiato il giudizio dei maestri. Ora vogliono capire se i sette stili possono combattere insieme.";v.mission="Coordina i tre cortili e completa la prova delle discipline unite.";}
  else if(state.storyFlags.includes("eidon-solo-trial")){v.intro="Hai accettato la sfida individuale. I maestri riconoscono la tua forza, ma ti chiedono di dimostrare controllo.";v.mission="Supera la prova individuale e dimostra di saper fermare la lama al momento giusto.";}
  else if(state.storyFlags.includes("eidon-trial-reframed")){v.intro="La classifica è stata rifiutata. I maestri hanno preparato una prova senza vincitori, ma con tre giudizi diversi.";v.mission="Riunisci i tre giudizi e dimostra che la disciplina non ha bisogno di una classifica.";}
 }
 if(chapter===17){
  if(state.storyFlags.includes("asterion-memory-heard")){v.intro="La memoria completa di Asterion ha rivelato il nome che fu cancellato. Il tempio ora ti mostra una stanza che prima non esisteva.";v.mission="Apri la stanza della memoria e ricostruisci il giuramento del Primo.";}
  else if(state.storyFlags.includes("asterion-questioned")){v.intro="Hai messo in dubbio la memoria di Asterion. Il tempio offre una prova materiale che può confermare o smentire il suo racconto.";v.mission="Trova la prova del giuramento e verifica la testimonianza del Primo.";}
  else if(state.storyFlags.includes("asterion-forgiven")){v.intro="Hai accettato l'errore di Asterion. La memoria del Primo si è fatta più chiara, ma il tempio chiede una promessa nuova.";v.mission="Rinnova il giuramento senza ripetere l'errore che divise i regni.";}
 }
 if(chapter===18){
  if(state.storyFlags.includes("capital-evacuated")){v.intro="I quartieri evacuati ospitano famiglie e feriti. La capitale è più fragile, ma i cittadini ricordano chi li ha messi in salvo.";v.mission="Difendi i rifugi e riattiva i pilastri senza abbandonare i quartieri evacuati.";}
  else if(state.storyFlags.includes("capital-herald-pursued")){v.intro="Hai inseguito l'Araldo e conosci la sua traccia. Gli alleati hanno preso in carico la capitale, ma la loro fiducia è in gioco.";v.mission="Raggiungi l'Araldo e interrompi il legame che spegne i sette pilastri.";}
  else if(state.storyFlags.includes("capital-center-defended")){v.intro="Il centro della capitale è ancora attivo. I quartieri esterni chiedono aiuto e il tempo per rispondere si sta esaurendo.";v.mission="Rafforza il cuore della capitale e manda soccorsi ai quartieri esterni.";}
 }
 if(chapter===19){
  if(state.storyFlags.includes("asterion-memory-heard")){v.intro="La testimonianza completa di Asterion è rimasta con Andrea. Il Vuoto riproduce il nome che fu cancellato per salvare una persona.";v.mission="Confronta il ricordo di Asterion con le memorie intrappolate nel Vuoto.";}
  else if(state.storyFlags.includes("asterion-questioned")){v.intro="Andrea ha chiesto prove ad Asterion. Il Vuoto ora mostra una prova concreta che potrebbe smentire il Primo.";v.mission="Recupera la prova astrale e verifica la versione del Primo.";}
  else if(state.storyFlags.includes("asterion-forgiven")){v.intro="Andrea ha riconosciuto l'errore di Asterion. Il Vuoto mette alla prova quella scelta con il ricordo di chi fu dimenticato.";v.mission="Raggiungi il ricordo dimenticato e spezza il ciclo del giuramento.";}
  else if(state.storyFlags.includes("void-memories-kept")){v.intro="Hai conservato i ricordi, anche quelli difficili. Il Vuoto li usa come specchi, ma ora conosci la loro origine.";v.mission="Ricomponi i ricordi custoditi e raggiungi il nucleo del Vuoto.";}
  else if(state.storyFlags.includes("void-memories-released")){v.intro="Una parte dei ricordi è stata affidata al sigillo. La soglia è più stabile, ma alcuni volti sono diventati difficili da riconoscere.";v.mission="Ritrova i frammenti affidati al sigillo e raggiungi la soglia astrale.";}
  else if(state.storyFlags.includes("void-memory-shared")){v.intro="Gli alleati hanno condiviso il ricordo. Il Vuoto non può più isolare Andrea senza affrontare tutte le voci insieme.";v.mission="Coordina i ricordi degli alleati e apri il passaggio verso il nucleo.";}
 }
 if(chapter===20){
  const friends=Object.values(state.relationships).filter(v=>v>0).length;
  const trust=Object.entries(state.relationships).filter(([name,value])=>value>=2).map(([name])=>name);
  if(state.storyFlags.includes("asterion-memory-heard")){v.intro="La memoria completa di Asterion è stata ascoltata. Al Trono delle Due Lune la verità sul Primo diventa parte della scelta finale.";v.mission="Proteggi la testimonianza del Primo e scegli un futuro che non cancelli la sua verità.";}
  else if(state.storyFlags.includes("asterion-questioned")){v.intro="Hai chiesto prove ad Asterion e il tempio te le ha consegnate. Il Trono mette ora alla prova la tua capacità di distinguere memoria e leggenda.";v.mission="Confronta le prove del Primo e decidi chi potrà custodire i sigilli.";}
  else if(state.storyFlags.includes("asterion-forgiven")){v.intro="Hai riconosciuto l'errore di Asterion senza cancellarne la promessa. L'Eclissi tenta di trasformare quel perdono in obbedienza.";v.mission="Rinnova il giuramento senza consegnare a nessuno il diritto di decidere per tutti.";}
  else v.intro=friends>=5?"Gli alleati che ti hanno seguito sono arrivati al Trono delle Due Lune. "+trust.slice(0,4).join(", ")+" sono pronti a sostenerti, anche se non tutti la pensano allo stesso modo.":"Il Trono delle Due Lune è isolato. Alcuni alleati sono lontani e la decisione finale ricadrà soprattutto su Andrea.";
 }

 // Decisions made in one kingdom reshape later expeditions elsewhere.
 if(chapter===10){
  if(state.storyFlags.includes("sahr-lens-exposed")){v.intro="La lente resa pubblica a Sahr ha portato a Orthea cartografi e testimoni indipendenti. Mira vuole confrontare le loro mappe con il Codice.";v.mission="Confronta le mappe di Sahr con le pagine di Orthea e trova la rotta cancellata.";}
  else if(state.storyFlags.includes("sahr-lens-sold")){v.intro="La lente venduta a Sahr è finita nelle mani di un collezionista di Orthea. Mira teme che contenga la prova di una falsificazione.";v.mission="Rintraccia il collezionista e recupera la mappa prima che venga alterata.";}
  else if(state.storyFlags.includes("sahr-lens-returned")){v.intro="La lente restituita alle rovine ha rivelato una mappa precedente alla fondazione dei regni. Mira vuole inserirla nel Codice.";v.mission="Confronta la mappa antica con il Codice e trova la rotta verso il tempio.";}
 }
 if(chapter===12){
  if(state.storyFlags.includes("aerth-new-route")){v.intro="La rotta alternativa di Aerth si collega alle correnti di Pelagia. Eris ha inviato coordinate che nessuna carta nautica aveva mai registrato.";v.mission="Segui le coordinate di Eris e apri una rotta sicura tra le isole erranti.";}
  else if(state.storyFlags.includes("aerth-messenger-saved")){v.intro="Il messaggero salvato ad Aerth ha raggiunto Pelagia. Porta una richiesta di soccorso per una nave scomparsa.";v.mission="Trova la nave segnalata dal messaggero e recupera la sua bussola.";}
  else if(state.storyFlags.includes("aerth-tower-secured")){v.intro="La torre di Aerth è rimasta stabile, ma il messaggero non è mai tornato. Neris ha ricevuto una carta con il suo ultimo segnale.";v.mission="Segui l'ultimo segnale del messaggero e raggiungi la rotta che manca all'arcipelago.";}
 }
 if(chapter===13){
  if(state.storyFlags.includes("auralis-community")){v.intro="La rete di quartieri di Auralis ha inviato delegati al confine. Sono pronti a testimoniare insieme ai regni più piccoli.";v.mission="Organizza le delegazioni civili e presenta il patto dei quartieri al consiglio dei sette.";}
  else if(state.storyFlags.includes("auralis-alert")){v.intro="L'allarme di Auralis ha fatto arrivare al confine una delegazione di sicurezza. I regni temono un attacco imminente e chiedono un comando comune.";v.mission="Coordina le guardie dei sette regni e impedisci che la paura diventi una catena di comando assoluta.";}
  else if(state.storyFlags.includes("auralis-secret-repair")){v.intro="La riparazione segreta di Auralis ha lasciato domande senza risposta. Un delegato sospetta che qualcuno abbia manipolato le campane per influenzare il patto.";v.mission="Trova chi ha manipolato le campane e proteggi le prove al confine.";}
  else if(state.storyFlags.includes("sylvar-seed-returned")){v.intro="Il seme restituito a Sylvar ha fatto nascere un germoglio al confine. I regni si chiedono se la sua memoria debba essere custodita o lasciata libera.";v.mission="Proteggi il germoglio di Sylvar e impedisci che diventi proprietà di un solo regno.";}
  else if(state.storyFlags.includes("sylvar-seed-studied")){v.intro="Lo studio del seme ha rivelato una traccia verso il confine dei sigilli. Tarek vuole analizzarla prima che i delegati la usino.";v.mission="Verifica la traccia del seme e confronta i dati con i registri dei sette regni.";}
  else if(state.storyFlags.includes("sylvar-seed-divided")){v.intro="Le tre parti del seme di Sylvar sono arrivate al confine. Ogni regno vuole custodirne una e teme che gli altri la usino come leva.";v.mission="Riunisci i custodi del seme e impedisci che la sua memoria diventi un'arma politica.";}
  else if(state.storyFlags.includes("pelagia-charts-shared")){v.intro="Le carte condivise di Pelagia hanno rivelato una rotta usata dal sabotatore dei sigilli. Le delegazioni vogliono seguirla prima di firmare.";v.mission="Confronta le carte nautiche e identifica chi ha sabotato il patto dei sette.";}
  else if(state.storyFlags.includes("pelagia-crew-saved")){v.intro="L'equipaggio salvato a Pelagia ha riportato testimonianze sul sabotaggio. I delegati non possono più ignorare ciò che è accaduto in mare.";v.mission="Raccogli le testimonianze dell'equipaggio e presentale al consiglio dei sette.";}
  else if(state.storyFlags.includes("pelagia-compass-chased")){v.intro="La bussola è stata recuperata, ma l'equipaggio soccorso continua a chiedere aiuto. Il confine si trova davanti alla stessa scelta.";v.mission="Organizza i soccorsi e impedisci che la ricerca della rotta divida i regni.";}
 }
 if(chapter===17){
  if(state.storyFlags.includes("orthea-open-archive")){v.intro="L'Archivio delle Voci di Orthea è arrivato al Tempio di Asterion. Le testimonianze pubbliche contraddicono una parte della memoria del Primo.";v.mission="Confronta le testimonianze dell'Archivio delle Voci con il giuramento di Asterion.";}
  else if(state.storyFlags.includes("orthea-hidden-archive")){v.intro="Il corridoio riservato di Orthea custodisce una copia del giuramento che nessun sovrano ha letto. Mira teme che qualcuno la stia cercando.";v.mission="Proteggi il volume segreto e ricostruisci la parte mancante del giuramento.";}
  else if(state.storyFlags.includes("orthea-voices")){v.intro="Le testimonianze raccolte a Orthea hanno dato voce a persone escluse dal Codice. Al tempio arrivano racconti che contraddicono la leggenda di Asterion.";v.mission="Confronta le testimonianze e ricostruisci il giuramento con le voci dei sette regni.";}
  else if(state.storyFlags.includes("valedorn-orbit-restored")){v.intro="L'orbita riparata da Ayla ha rivelato una seconda luce sopra il tempio. Il Primo sembra aver lasciato un segno oltre la luna.";v.mission="Segui la seconda luce e ricostruisci la mappa celeste di Asterion.";}
  else if(state.storyFlags.includes("valedorn-memory-opened")){v.intro="Il ricordo lunare di Valedorn contraddice una parte della memoria di Asterion. Il tempio reagisce alla discrepanza e apre un secondo archivio.";v.mission="Confronta il ricordo lunare con le incisioni del Primo e trova la testimonianza mancante.";}
  else if(state.storyFlags.includes("valedorn-fragment-shared")){v.intro="I frammenti custoditi dai villaggi hanno formato una memoria collettiva. Il tempio riconosce le voci di chi ha partecipato alla ricostruzione.";v.mission="Riunisci le testimonianze dei villaggi e ricostruisci il giuramento originale.";}
 }
 if(chapter===18){
  if(state.storyFlags.includes("spring-used")){v.intro="La sorgente sacrificata a Nymira non è stata ancora ripristinata. I villaggi chiedono che la capitale mantenga la promessa prima di ricevere aiuto.";v.mission="Invia soccorsi a Nymira e riattiva i pilastri senza dimenticare la sorgente contesa.";}
  else if(state.storyFlags.includes("spring-spared")){v.intro="Nymira ha conservato la propria sorgente e invia acqua alla capitale. Liora chiede che i rifugiati non vengano lasciati indietro.";v.mission="Proteggi i rifugi e organizza una rotta d'acqua per i quartieri evacuati.";}
  else if(state.storyFlags.includes("spring-shared")){v.intro="I villaggi di Nymira hanno condiviso le riserve. La capitale riceve acqua, ma Liora chiede che ogni quartiere contribuisca alla distribuzione.";v.mission="Coordina la rete delle sorgenti e mantieni equo il rifornimento dei rifugi.";}
  else if(state.storyFlags.includes("treaty-private-mediation")){v.intro="La mediazione privata del confine ha evitato una rottura aperta. Ora i delegati chiedono che la capitale mantenga gli accordi.";v.mission="Difendi i delegati e mantieni unito il patto mentre i pilastri si spengono.";}
  else if(state.storyFlags.includes("treaty-evidence-public")){v.intro="Le prove pubbliche del sabotaggio hanno diviso la capitale. Alcuni chiedono giustizia, altri vogliono proteggere i propri rappresentanti.";v.mission="Proteggi i testimoni delle prove pubbliche e impedisci che il consiglio si sciolga.";}
  else if(state.storyFlags.includes("treaty-evidence-held")){v.intro="Le prove segrete del sabotaggio non sono ancora state rese pubbliche. L'Araldo cerca di recuperarle durante il caos della capitale.";v.mission="Proteggi il dossier segreto e impedisci che venga cancellata la prova del sabotaggio.";}
 }
 if(chapter===19){
  if(state.storyFlags.includes("conductor-claimed")){v.intro="Il nucleo di Bronzacava continua a risuonare nel marchio. Il Vuoto usa quella frequenza per raggiungere la memoria di Andrea.";v.mission="Spezza il collegamento tra il nucleo di Bronzacava e la soglia astrale.";}
  else if(state.storyFlags.includes("miners-freed")){v.intro="I minatori liberati da Bronzacava hanno inviato una squadra per aiutarti. Conoscono un accesso secondario alla soglia astrale.";v.mission="Apri l'accesso dei minatori e raggiungi il nucleo del Vuoto senza riattivare il conduttore.";}
  else if(state.storyFlags.includes("conductor-repaired")){v.intro="Il conduttore riparato di Bronzacava mantiene stabile il flusso di mana. La sua frequenza può aiutare a leggere i movimenti del Vuoto.";v.mission="Allinea la frequenza del conduttore e individua il nucleo nascosto.";}
  else if(state.storyFlags.includes("noctis-lanterns-lit")){v.intro="Le lanterne di Noctis hanno restituito alla città la memoria collettiva. Le voci dei suoi abitanti ora accompagnano Andrea nella soglia astrale.";v.mission="Proteggi le memorie recuperate e attraversa la soglia senza lasciarle al Vuoto.";}
  else if(state.storyFlags.includes("noctis-consent")){v.intro="I ricordi condivisi con il consenso degli abitanti di Noctis hanno lasciato una traccia luminosa nella soglia astrale.";v.mission="Proteggi le memorie affidate volontariamente e apri il passaggio verso il Vuoto.";}
  else if(state.storyFlags.includes("noctis-memories-sealed")){v.intro="Il sigillo dei ricordi di Noctis si è incrinato. Il Vuoto cerca di usare ciò che la città aveva scelto di proteggere.";v.mission="Rafforza il sigillo di Noctis prima di raggiungere il nucleo del Vuoto.";}
  else if(state.storyFlags.includes("eidon-team-trial")){v.intro="La prova cooperativa di Eidon ha insegnato agli alleati a condividere il mana. Ora possono sostenere Andrea nella soglia astrale.";v.mission="Coordina i maestri e stabilizza i tre punti della soglia astrale.";}
  else if(state.storyFlags.includes("eidon-solo-trial")){v.intro="La prova individuale di Eidon ha lasciato Andrea con una nuova tecnica, ma gli alleati vogliono capire se potrà contare su di loro.";v.mission="Dimostra che la disciplina individuale può sostenere anche i compagni nella soglia astrale.";}
  else if(state.storyFlags.includes("eidon-trial-reframed")){v.intro="La prova senza classifica di Eidon ha cambiato il modo in cui i maestri collaborano. Ora vogliono sostenere Andrea come squadra.";v.mission="Coordina le discipline dei maestri e stabilizza il passaggio astrale.";}
 }
 if(chapter===20){
  if(state.storyFlags.includes("dragon-soothed")){v.intro="Il drago delle ceneri ha inviato il proprio richiamo fino al Trono delle Due Lune. La montagna riconosce Andrea come custode, non come padrone.";v.mission="Accogli il richiamo del drago e affronta l'Eclissi senza spezzare il patto con Ashkar.";}
  else if(state.storyFlags.includes("dragon-banished")){v.intro="Il vulcano di Ashkar è stabile, ma il drago è lontano dalla sua tana. L'Eclissi usa quel vuoto per indebolire il confine del regno.";v.mission="Ristabilisci il confine di Ashkar e impedisci all'Eclissi di raggiungere il cratere.";}
  else if(state.storyFlags.includes("dragon-scale-requested")){v.intro="La scaglia chiesta al drago è arrivata al Trono delle Due Lune. Il suo patto con Andrea può impedire all'Eclissi di spezzare il confine di Ashkar.";v.mission="Attiva il patto della scaglia e proteggi il confine del drago.";}
  else if(state.storyFlags.includes("void-memory-shared")){v.intro="Gli alleati hanno condiviso i ricordi nella soglia astrale. Al Trono delle Due Lune Andrea non è più solo davanti alla scelta finale.";v.mission="Unisci le memorie degli alleati e scegli il destino dei venti sigilli.";}
  else if(state.storyFlags.includes("void-memories-released")){v.intro="Una parte dei ricordi è stata liberata nella soglia astrale. L'Eclissi offre ad Andrea un futuro senza il peso del passato.";v.mission="Respingi la promessa dell'Eclissi e scegli cosa lasciare ai sette regni.";}
  else if(state.storyFlags.includes("void-memories-kept")){v.intro="Andrea ha conservato i ricordi della soglia astrale. L'Eclissi mostra le memorie dei sette regni per convincerlo a diventare un custode assoluto.";v.mission="Proteggi i ricordi dei regni e rifiuta il patto che li vorrebbe controllare.";}
  if(state.storyFlags.includes("capital-evacuated"))v.intro=(v.intro||"Il Trono delle Due Lune attende Andrea.")+" I cittadini salvati nella capitale hanno raggiunto il trono e chiedono di partecipare alla decisione finale.";
  else if(state.storyFlags.includes("capital-herald-pursued"))v.intro=(v.intro||"Il Trono delle Due Lune attende Andrea.")+" Gli alleati hanno trattenuto l'Araldo mentre Andrea raggiunge il trono: ora la decisione è anche loro.";
  else if(state.storyFlags.includes("capital-center-defended"))v.intro=(v.intro||"Il Trono delle Due Lune attende Andrea.")+" Il centro della capitale è ancora protetto, ma i quartieri esterni aspettano la scelta di Andrea.";
 } 
 if(chapter===21){
  if(state.storyFlags.includes("aster-page-public")||state.storyFlags.includes("chronicles-shared")){v.intro="Le cronache sono già circolate tra i regni. Mira vuole confrontare le testimonianze pubbliche con i ricordi personali di Sera.";v.mission="Confronta le cronache pubbliche e restituisci ai compagni le pagine mancanti.";}
  else if(state.storyFlags.includes("aster-page-sealed")||state.storyFlags.includes("chronicles-private")){v.intro="Le cronache sono rimaste frammentarie e custodite da pochi. Sera chiede che ogni compagno possa scegliere cosa raccontare.";v.mission="Raccogli testimonianze private e ricostruisci il Codice senza forzare nessuno.";}
 }
 if(chapter===22){
  if(state.storyFlags.includes("spring-spared")||state.storyFlags.includes("tides-small-villages")){v.intro="I villaggi ricordano che hai protetto le sorgenti. Liora vuole estendere quel principio a tutte le rotte.";v.mission="Riapri le rotte minori e garantisci rifornimenti ai villaggi costieri.";}
  else if(state.storyFlags.includes("spring-used")||state.storyFlags.includes("tides-major-ports")){v.intro="I porti maggiori chiedono priorità, ma alcune comunità ricordano i sacrifici già sostenuti.";v.mission="Rinegozia il patto delle maree e ripara le rotte commerciali.";}
 }
 if(chapter===23){
  if(state.storyFlags.includes("sylvar-seed-returned")||state.storyFlags.includes("roots-preserved")){v.intro="Le radici conservano le memorie che hai restituito a Sylvar. Nyra riconosce il tuo rispetto per il giardino.";v.mission="Proteggi le memorie delle radici e affronta il Colosso senza spezzare il giardino.";}
  else if(state.storyFlags.includes("dragon-soothed")||state.storyFlags.includes("roots-renewed")){v.intro="Il giardino ha percepito che hai cercato un accordo con ciò che era antico. Rukh ti aiuta ad ascoltare la terra.";v.mission="Rinnova il patto delle radici e lascia spazio alla nuova crescita.";}
 }
 if(chapter===24){v.intro="Il Sovrano Senza Nome è stato sconfitto, ma la ricostruzione apre nuove domande. Leon, Elena e gli alleati preparano il viaggio verso terre che non compaiono nelle mappe.";v.mission="Organizza la ricostruzione e segui le nuove testimonianze oltre i sette regni.";}
 if(chapter===25){v.intro="A Veyra le maschere conservano le versioni che ogni quartiere racconta di sé. Mira e Samir cercano una cronaca che non cancelli le differenze.";v.mission="Confronta le testimonianze e raggiungi il Teatro degli Specchi.";}
 if(chapter===26){v.intro="Le stelle di Caelora si muovono in risposta alle decisioni dei regni. Ayla ed Eris cercano una mappa che lasci aperte più rotte.";v.mission="Riallinea gli osservatori e raggiungi il Cartografo del Firmamento.";}
 if(chapter===27){v.intro="La ferrovia di Meridia può riunire villaggi isolati, ma il convoglio è stato deviato verso una stazione scomparsa.";v.mission="Ripara i binari, libera le stazioni e ferma la Locomotiva del Vuoto.";}
 if(chapter===28){v.intro="Il registro è stato aperto, ma i sette regni devono decidere come custodire i nomi senza imporre un'unica regola.";v.mission="Riunisci i delegati, raccogli le richieste dei villaggi e prepara il consiglio dei nomi.";}
 if(chapter===29){v.intro="A Thalassar il faro capovolto inverte le correnti. Neris e Liora hanno bisogno di una rotta che protegga anche i villaggi lontani.";v.mission="Raggiungi il Faro delle Maree Inverse e scegli come condividere le rotte.";}
 if(chapter===30){v.intro="A Vespera i sogni si sovrappongono. Sera riconosce una melodia che appartiene al suo passato, ma non vuole che venga usata per decidere i ricordi altrui.";v.mission="Ricostruisci la melodia originale e libera la Cattedrale dei Sogni.";}
 if(chapter===31){v.intro="Ad Asterforge il metallo delle stelle reagisce alle tecniche di Andrea. Leon e Tarek devono forgiare una lama che non imponga una sola forma.";v.mission="Raccogli la lega celeste e affronta il Fabbro delle Stelle Cadute.";}
 if(chapter===32){v.intro="Oltre le due lune, il Cuore Senza Confini conserva i futuri mai scelti. I compagni si riuniscono per affrontare insieme la prova del Primo.";v.mission="Completa le prove dei compagni e scegli il futuro di Eldoria.";}


 if(chapter===21&&!v.intro){v.intro="La Cittadella del Patto ospita i compagni tornati dai sette regni. Mira e Sera hanno trovato pagine del Codice che riportano ricordi incompleti: per ricostruirli dovrai ascoltare chi li ha vissuti.";v.mission="Riunisci le testimonianze dei compagni e affronta il Custode delle Cronache.";}
 if(chapter===22&&!v.intro){v.intro="Le correnti di Nymira e Pelagia hanno cambiato direzione. Liora e Neris ti chiedono di ascoltare i villaggi prima di scegliere quali rotte riaprire.";v.mission="Riapri le rotte, ascolta le comunità costiere e supera la prova dell'Abissarca.";}
 if(chapter===23&&!v.intro){v.intro="Nel Giardino sotto Aster, Nyra e Rukh hanno trovato le radici del giuramento originario. Il terreno reagisce alle decisioni che hai preso nei regni.";v.mission="Segui le radici, ricostruisci il patto originario e scegli cosa restituire alla terra.";}

 return v;
}

function onQuestComplete(q){
 if(!q||q.kind!=="companion")return;
 const allies=q.id==="companion-allies-32"?["Mira","Sera","Neris","Liora","Leon","Elena","Tarek","Nyra","Rukh","Samir","Ayla","Eris","Kael"]:q.id==="companion-forge-31"?["Leon","Tarek"]:[q.companion];
 allies.forEach(name=>{if(name)state.relationships[name]=(Number(state.relationships[name])||0)+1;});
 const flag="companion-quest-"+q.chapter+"-complete";
 if(!state.storyFlags.includes(flag))state.storyFlags.push(flag);
 state.storyJournal.unshift({chapter:q.chapter,title:q.name,body:"Missione personale completata: la fiducia è cambiata e il compagno ricorderà questa scelta."});
 const scenes={
  "companion-neris-29":["Neris ripiega la carta nautica. «Ora so che non userai la bussola senza pensare a chi viaggia con te».","Liora aggiunge un segno sulla rotta: «Questa volta la marea non lascia indietro nessuno»."],
  "companion-sera-30":["Sera ripete la melodia senza interrompersi. «Grazie per avermi ascoltata senza decidere al posto mio».","Mira annota il motivo nel diario, lasciando uno spazio vuoto per le versioni future."],
  "companion-forge-31":["Leon posa la lama sull'incudine. «Non è la forma che la rende tua, ma il modo in cui scegli di usarla».","Tarek aggiunge il marchio della forgia: «La lega reggerà perché nessuno ha lavorato da solo»."],
  "companion-allies-32":["I compagni dispongono le proprie mappe intorno al cerchio. Le rotte non coincidono, ma nessuno chiede di cancellarle.","Asterion osserva il gruppo: «Questo è il giuramento che mancava: restare diversi e scegliere di collaborare»."]
 };
 core.showDialogue(scenes[q.id]||["La missione personale è completa. Il vostro legame è cambiato e questa scena resterà nel Diario delle Scelte."],q.companion||"COMPAGNI",()=>core.playCinematic?.({title:q.name,subtitle:"LEGAME RAFFORZATO · SCENA PERSONALE",style:(q.chapter+2)%8}));
 save();
}
function onChapterStart(chapter){
 const names={29:"Neris e Liora · Thalassar",30:"Sera e Mira · Vespera",31:"Leon e Tarek · Asterforge",32:"Tutti gli alleati · Oltre le Lune"};
 const style=({29:0,30:1,31:2,32:7})[chapter]??((chapter+2)%8);
 const scene=()=>core.playCinematic?.({title:names[chapter]||game.chapters[chapter-1].region,subtitle:"SCENA NARRATIVA · CAPITOLO "+String(chapter).padStart(2,"0"),style});
 if(!state.storyChoices[key(chapter)])prompt(chapter,scene);else scene();
}
function onPrologueComplete(){prompt(1,()=>{core.setMode("game");core.playCinematic?.({title:"Villaggio di Lyth",subtitle:"IL VIAGGIO DI ANDREA COMINCIA",style:0});core.toast("Il tuo cammino è iniziato. Le scelte restano nel diario.");});}
function beforeChapterFinish(after){prompt(game.currentChapter,after);}
function onResume(chapter,mainReady){if(!state.storyChoices[key(chapter)])prompt(chapter);else if(mainReady&&!pending)prompt(chapter,()=>{});}
function ending(chapter){
 if(chapter.id!==32)return chapter.ending;
 const final=state.storyChoices["c32"];
 if(final?.optionId==="share")return "L'Eredità Condivisa. I sigilli vengono affidati ai sette regni e nessuno possiede più il potere assoluto. Gli alleati restano custodi di un patto che dovrà essere rinnovato da ogni generazione.";
 if(final?.optionId==="bear")return "Il Custode delle Due Lune. Andrea porta il marchio oltre il trono e veglia sull'equilibrio. Eldoria è protetta, ma il suo futuro dipenderà da chi saprà mantenere viva la memoria.";
 if(final?.optionId==="release")return "Un'Alba Senza Sigilli. La magia che teneva uniti i regni si dissolve. Le persone dovranno ricostruire il proprio equilibrio, senza attendere un eroe eterno.";
 if(score("unity")>=6&&score("mercy")>=4)return "Il Patto Vivente. I regni condividono il potere e le comunità diventano la difesa più forte di Eldoria.";
 if(score("truth")>=6)return "La Cronaca Ritrovata. La storia di Asterion viene raccontata per intero e il marchio perde il suo potere di nascondere il passato.";
 if(score("secrecy")>=5)return "Il Sigillo Silenzioso. La minaccia viene contenuta lontano dagli occhi del mondo. La pace arriva, ma alcune verità restano affidate a pochi custodi.";
 return "Il Terzo Equilibrio. Andrea rifiuta il trono e costruisce un patto imperfetto ma libero.";
}
function handleClick(e){
 const b=e.target.closest("[data-story-choice]");if(b){choose(b.dataset.storyChoice);return true;}return false;
}
function onNewGame(){pending=null;state.storyChoices={};state.storyTraits={};state.relationships={};state.storyFlags=[];state.storyJournal=[];}
const api={initialize:ensure,extraQuests,onChapterStart,onQuestComplete,onPrologueComplete,beforeChapterFinish,onResume,getChapterEnding:ending,chapterEcho:echo,chapterVariant,renderDecision,renderChoices,handleClick,onNewGame,getBranchSummary(){return {choices:Object.keys(state.storyChoices).length,traits:state.storyTraits,relationships:state.relationships,flags:state.storyFlags};}};
game.registerNarrative(api);
})();