(() => {
"use strict";
const core=window.EclissiCore,game=window.EclissiCampaign;
if(!core||!game)return;
const state=core.state;
const D=[
{id:1,name:"Cripta del Primo Respiro",theme:"LYTH · PIETRA ANTICA",npc:"Aveline",role:"custode delle iscrizioni",mob:"Scintilla sepolcrale",boss:"Sentinella del Primo Respiro",relic:"Scheggia del Primo Giuramento",accent:"#c6a9ef",floor:"#242c3e",wall:"#626078",trim:"#d7c6a1",intro:"Sotto le radici di Lyth, una cripta custodisce il primo giuramento degli spadaccini. Le iscrizioni reagiscono al Marchio di Andrea.",npcLine:"Aveline protegge le iscrizioni da quando il vecchio tempio è stato abbandonato. Ti avverte che la cripta mette alla prova le intenzioni, non la forza.",bossLine:"La Sentinella emerge dalla pietra. «Dimostra che il Marchio non è una corona, ma una promessa».",puzzles:["Lastra del Primo Nome","Braciere della Memoria","Porta del Giuramento"],scenes:["Una lastra restituisce il nome di un guardiano dimenticato.","Il braciere mostra Leon ed Elena in un ricordo che non hai vissuto.","La porta si apre quando il marchio smette di brillare per un istante."],cache:"Tessere del Primo Mosaico",q1:"Il mosaico disperso",q2:"Le scintille della cripta",closing:"Aveline ricopia le iscrizioni: il primo giuramento parlava di protezione reciproca."},
{id:2,name:"Galleria delle Nebbie",theme:"LYTH · BRUMA AZZURRA",npc:"Dalia",role:"erborista del sentiero",mob:"Lupo di bruma",boss:"Cervo delle Nebbie",relic:"Ampolla della Rugiada Antica",accent:"#8bd9e8",floor:"#203641",wall:"#527180",trim:"#b3e3df",intro:"La galleria si riempie di una nebbia che prende la forma dei ricordi di chi vi entra. I sentieri cambiano quando Andrea distoglie lo sguardo.",npcLine:"Dalia cerca una cura per i viandanti che hanno perso la strada nella bruma. Riconosce in te un'eco della foresta.",bossLine:"Il Cervo delle Nebbie appare tra due colonne d'acqua sospesa. I suoi passi fanno riaffiorare ricordi cancellati.",puzzles:["Specchio della Rugiada","Campana di Vetro","Radice del Sentiero"],scenes:["Lo specchio rivela un passaggio nascosto nella foschia.","La campana suona solo quando il mana è quieto.","La radice ricorda la strada che il bosco aveva dimenticato."],cache:"Gocce di Nebbia Solidificata",q1:"La rugiada perduta",q2:"I lupi della foschia",closing:"Dalia riporta la rugiada al villaggio; la nebbia smette di confondere i viandanti."},
{id:3,name:"Sala della Meridiana Cieca",theme:"ASTER · ROVINE SOLARI",npc:"Oren",role:"cartografo delle rovine",mob:"Sentinella scheggiata",boss:"Golem della Meridiana Cieca",relic:"Ago di Aster",accent:"#e5c27c",floor:"#453f35",wall:"#8d765b",trim:"#f0d7a1",intro:"Sotto le rovine di Aster, una meridiana senza ombra misura il tempo dei ricordi. Ogni stanza mostra una versione diversa della storia.",npcLine:"Oren ha mappato le rovine per anni, ma la sala finale non compare mai sulle sue carte. Ti chiede di osservare le incisioni prima di toccarle.",bossLine:"Il Golem si ricompone con ingranaggi di pietra. La sua ombra punta in una direzione che il sole non conosce.",puzzles:["Quadrante dell'Alba","Clessidra di Pietra","Ombra Mancante"],scenes:["Il quadrante si allinea con una stella che non è ancora sorta.","La clessidra restituisce sabbia luminosa invece del tempo.","L'ombra appare e indica il secondo volume del Codice."],cache:"Schegge della Meridiana",q1:"Le ore smarrite",q2:"I guardiani di Aster",closing:"Oren aggiunge la sala alla mappa: da oggi le rovine non potranno più cancellarsi dalle carte."},
{id:4,name:"Campanile Invertito",theme:"AURALIS · RISONANZA",npc:"Nilo",role:"campanaro apprendista",mob:"Ombra risonante",boss:"Araldo della Nota Spezzata",relic:"Diapason delle Sette Voci",accent:"#e3a8d1",floor:"#393047",wall:"#78617c",trim:"#e6c6a0",intro:"Il campanile di Auralis scende sottoterra invece di salire. Le campane sono sospese a testa in giù e i loro rintocchi alterano la gravità.",npcLine:"Nilo ha seguito il suono fin sotto le fondamenta. Può distinguere le sette note, ma una di esse sembra provenire da una persona scomparsa.",bossLine:"L'Araldo raccoglie il silenzio in una lama di vibrazioni. Le pareti rispondono a ogni suo movimento.",puzzles:["Nota del Ponte","Pendolo Capovolto","Campana Senza Batacchio"],scenes:["Una nota apre un ponte che non esisteva un istante prima.","Il pendolo si ferma quando ritrovi il ritmo del tuo respiro.","La campana muta restituisce la voce perduta di Auralis."],cache:"Frammenti di Bronzo Armonico",q1:"Le note disperse",q2:"Le ombre del campanile",closing:"Nilo porta il diapason in città: i quartieri possono finalmente accordare le proprie campane."},
{id:5,name:"Cattedrale delle Chiuse",theme:"NYMIRA · ACQUE PROFONDE",npc:"Iara",role:"palombara delle sorgenti",mob:"Morso di marea",boss:"Leviatano delle Chiuse",relic:"Cuore della Sorgente",accent:"#6bd2e0",floor:"#183c4c",wall:"#477f8d",trim:"#b3f0e5",intro:"La cattedrale è sommersa da una corrente che scorre verso l'alto. Tre chiuse regolano il respiro delle sorgenti di Nymira.",npcLine:"Iara conosce le gallerie sommerse e vuole evitare che l'acqua venga controllata da un solo casato. Ti racconta chi resterà senz'acqua se le chiuse falliranno.",bossLine:"Il Leviatano avvolge la sala centrale. Non difende un tesoro: protegge l'ultima sorgente libera.",puzzles:["Valvola della Fonte","Vasca delle Maree","Cuore del Canale"],scenes:["La valvola restituisce l'acqua al canale più antico.","La vasca mostra le case che dipendono dalla sorgente.","Il cuore della chiusa si apre solo con un flusso condiviso."],cache:"Perle di Corrente",q1:"Le perle della sorgente",q2:"I morsi della marea",closing:"Iara riapre una condotta pubblica: la sorgente non appartiene più a un solo quartiere."},
{id:6,name:"Radici del Primo Albero",theme:"SYLVAR · FORESTA VIVA",npc:"Fen",role:"raccoglitore di semi",mob:"Spora errante",boss:"Cervoradice",relic:"Seme della Prima Stagione",accent:"#9acb85",floor:"#243b31",wall:"#527c54",trim:"#d1df9b",intro:"Le radici di Sylvar formano un labirinto che cresce lentamente. Le pareti respirano e i corridoi si spostano quando una promessa viene dimenticata.",npcLine:"Fen raccoglie semi senza staccarli dalle radici. Ti insegna a riconoscere le piante che chiedono aiuto e quelle che stanno solo riposando.",bossLine:"Il Cervoradice si solleva dal terreno. Ogni ramo porta il ricordo di una foresta che non esiste più.",puzzles:["Nido dei Semi","Coro delle Radici","Germoglio Specchio"],scenes:["Il nido si apre quando restituisci un seme al terreno.","Le radici ripetono i nomi degli alberi abbattuti.","Il germoglio mostra una via che cambia con la stagione."],cache:"Semi di Corteccia Lunare",q1:"La semina nascosta",q2:"Le spore del sottobosco",closing:"Fen pianta il seme nel cuore della foresta: Sylvar potrà scegliere come crescere."},
{id:7,name:"Forgia a Cielo Chiuso",theme:"BRONZACAVA · FERRO E TUONO",npc:"Brann",role:"ingegnere delle gallerie",mob:"Costrutto di scoria",boss:"Colosso del Tuono Cavo",relic:"Nucleo Conduttore",accent:"#f0b66f",floor:"#3b3532",wall:"#78624d",trim:"#efca86",intro:"La forgia è costruita attorno a una vena di fulmine solidificato. Macchinari abbandonati continuano a lavorare senza sapere per chi.",npcLine:"Brann vuole fermare il conduttore senza far crollare i tunnel. Ha salvato una squadra di minatori, ma due gallerie restano isolate.",bossLine:"Il Colosso si attiva quando il conduttore riceve energia. Il suo martello richiama fulmini dalle pareti.",puzzles:["Valvola di Raffreddamento","Binario Magnetico","Incudine di Ritorno"],scenes:["La valvola riduce il calore nella galleria abitata.","Il binario conduce energia lontano dai minatori.","L'incudine assorbe il fulmine e lo restituisce alla vena."],cache:"Bulloni di Ferro Celeste",q1:"La ferramenta perduta",q2:"I costrutti fuori controllo",closing:"Brann riporta in funzione la forgia senza prosciugare la vena di tuono."},
{id:8,name:"Nido delle Correnti",theme:"AERTH · ALTOPIANO DEL VENTO",npc:"Tessa",role:"pilota di alianti",mob:"Falena di corrente",boss:"Falco delle Quattro Vele",relic:"Piuma del Vento Primo",accent:"#9ed8e8",floor:"#2c4657",wall:"#66869a",trim:"#d9eef0",intro:"Il nido è sospeso dentro una torre scavata nella montagna. Il vento attraversa stanze aperte e ponti sottili che appaiono solo quando le correnti coincidono.",npcLine:"Tessa trasporta messaggi tra gli altopiani. Ha perso un aliante e non vuole lasciare indietro il compagno che viaggiava con lei.",bossLine:"Il Falco chiude le quattro vele e scatena una corrente circolare. Per raggiungerlo devi leggere il ritmo dell'aria.",puzzles:["Vela di Levante","Anello delle Correnti","Campana d'Aria"],scenes:["La prima vela orienta il vento verso i ponti sospesi.","L'anello crea un passaggio tra due piattaforme.","La campana richiama il pilota scomparso."],cache:"Piume di Vento Compresso",q1:"Le vele smarrite",q2:"Le falene delle correnti",closing:"Tessa ricostruisce il suo aliante e apre una rotta sicura tra i villaggi."},
{id:9,name:"Tomba degli Specchi",theme:"SAHR · VETRO E SABBIA",npc:"Zahir",role:"restauratore di mappe",mob:"Scorpione di vetro",boss:"Sfinge del Sole Falso",relic:"Lente del Sole Sepolto",accent:"#edc47d",floor:"#574832",wall:"#a38a5d",trim:"#f7e1a2",intro:"La tomba cambia forma quando la luce colpisce gli specchi. Ogni riflesso mostra una scelta che Andrea avrebbe potuto compiere.",npcLine:"Zahir restaura mappe che scompaiono all'alba. Cerca una via per riportare alla luce una città senza sottrarle la sua acqua.",bossLine:"La Sfinge parla con la voce di chi conosce i tuoi segreti. Ogni suo riflesso nasconde un attacco diverso.",puzzles:["Prisma del Mezzogiorno","Vasca di Sabbia","Specchio Senza Volto"],scenes:["Il prisma rivela un passaggio orientato verso la stella più pallida.","La sabbia ricompone la pianta di una città sepolta.","Lo specchio restituisce un volto che non ha mai scelto per te."],cache:"Schegge di Vetro Lunare",q1:"La mappa in frantumi",q2:"Gli scorpioni sepolti",closing:"Zahir aggiorna la mappa: la città può essere ritrovata senza essere saccheggiata."},
{id:10,name:"Archivio Senza Nome",theme:"ORTHEA · MEMORIA E INCHIOSTRO",npc:"Celia",role:"copista degli archivi",mob:"Pergamena predatrice",boss:"Bibliotecario dei Sussurri",relic:"Indice delle Voci Perdute",accent:"#b7a5e8",floor:"#34314b",wall:"#71618c",trim:"#e0d1f6",intro:"L'archivio conserva libri che nessuno ha mai scritto. Le pagine si riordinano da sole e alcune frasi cambiano quando vengono lette ad alta voce.",npcLine:"Celia ha trovato un registro con il nome di persone che non sono mai esistite nei censimenti. Vuole restituire loro una traccia senza inventare una storia.",bossLine:"Il Bibliotecario lega le pagine in una corazza. Ogni colpo fa apparire una nuova versione del passato.",puzzles:["Scaffale delle Versioni","Inchiostro di Quarzo","Indice dei Testimoni"],scenes:["Lo scaffale separa i ricordi dalle copie contraffatte.","L'inchiostro svela una frase sotto la cancellatura.","L'indice riconosce le testimonianze che si confermano a vicenda."],cache:"Pagine di Quarzo",q1:"Le pagine fuori posto",q2:"Le pergamene erranti",closing:"Celia crea un archivio condiviso nel quale nessuna testimonianza può essere cancellata in segreto."},
{id:11,name:"Osservatorio del Perigeo",theme:"VALEDORN · LUCE LUNARE",npc:"Eno",role:"astrologo di vetro",mob:"Eco lunare",boss:"Guardiano del Perigeo",relic:"Prisma della Seconda Luna",accent:"#c7d2ef",floor:"#36384d",wall:"#777f9b",trim:"#e3e8fa",intro:"L'osservatorio è sepolto sotto una distesa di cristallo. Le finestre mostrano due cieli: quello attuale e quello che esisteva prima della frattura lunare.",npcLine:"Eno ha registrato la posizione della luna per tutta la vita. Teme che riallinearla significhi cancellare i ricordi di chi ha vissuto sotto la sua luce.",bossLine:"Il Guardiano si muove in un'orbita irregolare. Le sue copie appaiono un istante prima dell'originale.",puzzles:["Lente del Perigeo","Orbita di Vetro","Quadrante della Seconda Luna"],scenes:["La lente mette a fuoco una costellazione nascosta.","L'orbita ricuce il riflesso senza cancellare la crepa.","Il quadrante indica la rotta verso Pelagia."],cache:"Polvere di Stelle Fredde",q1:"Le costellazioni perdute",q2:"Le eco lunari",closing:"Eno registra la luna come appare davvero: la crepa resta visibile, ma non è più un presagio."},
{id:12,name:"Relitto della Marea Inversa",theme:"PELAGIA · ABISSO MARINO",npc:"Nami",role:"sommozzatrice delle isole",mob:"Granchio corallino",boss:"Leviatano delle Nebbie",relic:"Bussola delle Isole Erranti",accent:"#68c9d2",floor:"#1c4352",wall:"#477e88",trim:"#b8eee2",intro:"Il relitto è capovolto sul fondo di una corrente che trascina le isole. La gravità cambia tra i ponti e le stive.",npcLine:"Nami cerca il diario di bordo della nave. A bordo viaggiavano persone provenienti da isole che oggi non compaiono più sulle carte.",bossLine:"Il Leviatano attraversa lo scafo come nebbia densa. Le sue onde spostano le stanze e spezzano la rotta.",puzzles:["Timone Capovolto","Lanterna Abissale","Bussola delle Tre Rotte"],scenes:["Il timone riporta la nave verso la corrente calma.","La lanterna rivela nomi incisi sul fondale.","La bussola indica un'isola che tutti avevano dimenticato."],cache:"Conchiglie di Rotta",q1:"Il diario del relitto",q2:"I granchi del fondale",closing:"Nami aggiorna le carte di Pelagia e restituisce alle isole i loro nomi."},
{id:13,name:"Fortezza delle Sette Chiavi",theme:"FRONTIERA · PATTO DEI REGNI",npc:"Deren",role:"mediatore di frontiera",mob:"Sentinella dissonante",boss:"Maestro delle Catene",relic:"Chiave del Patto Comune",accent:"#d3a28d",floor:"#45373b",wall:"#826260",trim:"#ead1a8",intro:"La fortezza è stata costruita da sette regni e poi divisa in sette settori. Ogni porta obbedisce a una legge diversa.",npcLine:"Deren cerca di riunire le delegazioni senza consegnare a nessuna il controllo della fortezza. Ti chiede di ascoltare ogni sala prima di decidere.",bossLine:"Il Maestro delle Catene combatte usando sigilli presi dai sette regni. Il suo potere aumenta quando le porte vengono chiuse una dopo l'altra.",puzzles:["Chiave della Frontiera","Bilancia dei Trattati","Pietra delle Sette Voci"],scenes:["La chiave apre un settore senza cancellare il suo stemma.","La bilancia misura le promesse mantenute, non il peso dell'oro.","Le sette voci trovano una frase comune."],cache:"Sigilli delle Delegazioni",q1:"Le chiavi disperse",q2:"Le sentinelle del confine",closing:"Deren consegna una chiave a ogni delegazione: la fortezza torna a essere un luogo comune."},
{id:14,name:"Cripta delle Lanterne",theme:"NOCTIS · NOTTE IMMOBILE",npc:"Vela",role:"lanternista dei ricordi",mob:"Ombra di stoppino",boss:"Cavaliere dell'Alba Perduta",relic:"Lanterna della Memoria Consenziente",accent:"#9295df",floor:"#24283e",wall:"#50567a",trim:"#ddd0ac",intro:"Le lanterne della cripta custodiscono ricordi affidati dai viandanti. Nessuna luce può essere riaccesa senza il consenso di chi l'ha lasciata.",npcLine:"Vela protegge le lanterne e non vuole che i ricordi diventino strumenti di potere. Una luce si è accesa senza che nessuno la reclamasse.",bossLine:"Il Cavaliere avanza con una lanterna spenta. La sua armatura riflette un'alba che Noctis non ha mai visto.",puzzles:["Stoppino del Consenso","Specchio della Notte","Luce del Viandante"],scenes:["Lo stoppino si accende solo dopo aver ascoltato il ricordo.","Lo specchio mostra chi ha affidato la lanterna.","La luce si libera senza strappare il ricordo a nessuno."],cache:"Gocce di Luce Notturna",q1:"Le lanterne silenziose",q2:"Le ombre dello stoppino",closing:"Vela restituisce ogni lanterna al suo proprietario, o la lascia spenta quando nessuno la reclama."},
{id:15,name:"Caldera delle Ceneri",theme:"ASHKAR · FUOCO DORMIENTE",npc:"Koru",role:"custode draconico",mob:"Salamandra di cenere",boss:"Cuore del Cratere",relic:"Scaglia del Fuoco Quieto",accent:"#e68a5b",floor:"#49312c",wall:"#875142",trim:"#f3c078",intro:"La caldera custodisce una fiamma che non brucia: conserva il calore di un patto tra draghi e abitanti di Ashkar.",npcLine:"Koru conosce il respiro del drago e sa che il vulcano reagisce alla paura. Ti chiede di non confondere il silenzio con la resa.",bossLine:"Il Cuore del Cratere emerge dalla lava solidificata. Alterna ondate di calore a momenti di quiete.",puzzles:["Condotto del Respiro","Vasca di Cenere","Sigillo del Calore"],scenes:["Il condotto devia il calore lontano dalle abitazioni.","La cenere conserva l'impronta di un'ala antica.","Il sigillo distingue il fuoco che protegge da quello che consuma."],cache:"Nuclei di Cenere Lieve",q1:"Le scaglie del vulcano",q2:"Le salamandre della caldera",closing:"Koru insegna agli abitanti a convivere con il calore del cratere senza risvegliare il drago."},
{id:16,name:"Labirinto delle Tre Lame",theme:"EIDON · SANTUARIO DEI MAESTRI",npc:"Maestra Yuna",role:"istruttrice del santuario",mob:"Eco del duellante",boss:"Campione delle Tre Lame",relic:"Filo dell'Equilibrio",accent:"#b9a2df",floor:"#343047",wall:"#76658a",trim:"#e8d7b4",intro:"Il labirinto di Eidon non premia la velocità. Ogni sala verifica una disciplina: controllo, ascolto e responsabilità.",npcLine:"Yuna ha allenato spadaccini di ogni regno. Ti chiede di mostrare una tecnica senza ferire il manichino che la custodisce.",bossLine:"Il Campione cambia stile a ogni fase: lama, magia e movimento devono sostenersi a vicenda.",puzzles:["Cortile del Controllo","Vasca dell'Ascolto","Pietra della Responsabilità"],scenes:["Il primo cortile reagisce a un colpo preciso e misurato.","La vasca si illumina quando attendi il momento giusto.","La pietra riconosce chi non usa la forza per dominare."],cache:"Nodi di Seta da Allenamento",q1:"Gli strumenti dei maestri",q2:"Le eco del duello",closing:"Yuna apre il santuario a nuovi allievi: la tecnica non sarà più custodita da una sola scuola."},
{id:17,name:"Sala dei Giuramenti",theme:"ASTERION · TEMPIO ORIGINARIO",npc:"Elya",role:"custode della memoria",mob:"Eco del giuramento",boss:"Ombra del Primo",relic:"Frammento del Giuramento Originario",accent:"#d0a6d8",floor:"#3c3042",wall:"#795b7e",trim:"#eed8c0",intro:"La sala conserva la voce di chi pronunciò il primo giuramento. Le sue pareti mostrano una storia diversa da quella raccontata dai sovrani.",npcLine:"Elya protegge le testimonianze lasciate dai primi abitanti di Eldoria. Non ti chiede di credere: ti chiede di verificare.",bossLine:"L'Ombra del Primo impugna una lama che non riflette luce. «Hai ascoltato la mia storia. Ora dimmi cosa ne farai».",puzzles:["Pietra della Testimonianza","Anello della Promessa","Archivio delle Voci"],scenes:["La pietra mostra una testimonianza che contraddice il mito ufficiale.","L'anello si apre solo quando le due versioni vengono affiancate.","L'archivio conserva entrambe le voci senza cancellarne una."],cache:"Schegge del Primo Tempio",q1:"Le testimonianze mancanti",q2:"Le eco del giuramento",closing:"Elya apre il tempio agli studiosi dei sette regni: la memoria non appartiene più a un eroe."},
{id:18,name:"Bastione dei Sette Pilastri",theme:"CAPITALE · ALLEANZA",npc:"Orin",role:"capitano dei quartieri",mob:"Frammento del Vuoto",boss:"Araldo del Bastione",relic:"Emblema dei Sette Quartieri",accent:"#d8b27f",floor:"#403a3b",wall:"#81715f",trim:"#ecd7a6",intro:"Il bastione collega sette quartieri della capitale. I passaggi cambiano in base alle scelte prese dai regni durante la crisi.",npcLine:"Orin coordina i quartieri e ha promesso che nessuno verrà lasciato indietro. Le sue squadre hanno bisogno di una via sicura.",bossLine:"L'Araldo divide il campo in sette settori e tenta di isolare ogni alleato. La battaglia cambia quando i pilastri si sincronizzano.",puzzles:["Ponte del Quartiere","Segnale dei Difensori","Pietra dell'Alleanza"],scenes:["Il ponte apre una via per il quartiere evacuato.","Il segnale richiama le squadre che avevano perso contatto.","La pietra sincronizza i sette pilastri."],cache:"Contrassegni dei Quartieri",q1:"I segnali della capitale",q2:"I frammenti del bastione",closing:"Orin affida i pilastri ai sette quartieri: la capitale non dipenderà da un solo comando."},
{id:19,name:"Giardino dei Ricordi Sospesi",theme:"SOGLIA ASTRALE · OLTRE ELDORIA",npc:"Sibil",role:"guida astrale",mob:"Frammento astrale",boss:"Il Custode del Silenzio",relic:"Fiore della Memoria Condivisa",accent:"#b69bf0",floor:"#29243f",wall:"#66548b",trim:"#e8dcff",intro:"Il giardino cresce nello spazio tra un ricordo e l'altro. I sentieri sono fatti di immagini che Andrea ha quasi dimenticato.",npcLine:"Sibil non ricorda da dove proviene. Può però riconoscere le persone che hanno lasciato un segno nel giardino.",bossLine:"Il Custode del Silenzio assorbe le voci e le trasforma in onde astrali. La sua forza dipende da ciò che scegli di trattenere.",puzzles:["Albero delle Voci","Ponte dei Ricordi","Fiore del Ritorno"],scenes:["L'albero restituisce un nome pronunciato da un alleato.","Il ponte si materializza quando due ricordi vengono condivisi.","Il fiore apre la strada senza cancellare ciò che è stato."],cache:"Petali di Memoria Astrale",q1:"I petali dispersi",q2:"I frammenti del giardino",closing:"Sibil ritrova il proprio nome e lascia il giardino aperto a chiunque voglia ricordare."},
{id:20,name:"Camera dell'Alba Doppia",theme:"TRONO DELLE DUE LUNE · ELDORIA",npc:"Luma",role:"archivista delle lune",mob:"Custode del trono",boss:"Eclissi Vivente",relic:"Scheggia dell'Alba Doppia",accent:"#f1d59a",floor:"#45403c",wall:"#928064",trim:"#fff0c6",intro:"Sotto il Trono delle Due Lune si trova la camera in cui furono separati i venti sigilli. Le due lune si riflettono in ogni parete.",npcLine:"Luma ha custodito il registro delle lune per generazioni. Sa che il finale non è scritto nei sigilli, ma nella scelta che farai con loro.",bossLine:"L'Eclissi Vivente appare come un'alba senza orizzonte. Ogni fase richiama le decisioni dei regni visitati.",puzzles:["Luna della Memoria","Luna della Scelta","Soglia della Rinascita"],scenes:["La prima luna mostra le conseguenze delle scelte passate.","La seconda luna si illumina quando accetti che non esista una strada perfetta.","La soglia si apre soltanto quando il potere viene affidato a una scelta consapevole."],cache:"Frammenti dell'Alba Doppia",q1:"Le schegge delle due lune",q2:"I custodi del trono",closing:"Luma registra la scelta di Andrea: le due lune tornano a illuminare un Eldoria cambiata."},
{id:21,name:"Archivio delle Voci Unite",theme:"CITTADELLA DEL PATTO · CRONACHE",npc:"Mira",role:"archivista delle testimonianze",mob:"Eco di pergamena",boss:"Custode delle Cronache",relic:"Indice delle Voci",accent:"#b9c9e8",floor:"#30394b",wall:"#66748b",trim:"#e1d5b8",intro:"Sotto la Cittadella del Patto, un archivio conserva ricordi che non appartengono a un solo regno. Le pagine cambiano quando le testimonianze vengono ascoltate.",npcLine:"Mira ha trovato le pagine mancanti, ma non vuole scegliere quale versione debba prevalere. Ti chiede di proteggere le voci senza uniformarle.",bossLine:"Il Custode delle Cronache ordina le memorie in un'unica storia. «Una sola versione porterà finalmente ordine», dichiara.",puzzles:["Indice delle Testimonianze","Sala delle Voci","Rilegatura del Patto"],scenes:["Una pagina si completa quando ascolti due ricordi diversi.","Le voci dei compagni si sovrappongono senza cancellarsi.","Il Codice si apre quando ogni testimonianza conserva il proprio nome."],cache:"Pagina dell'Eco Condiviso",q1:"Le pagine senza autore",q2:"Le voci della cittadella",closing:"Mira restituisce l'Indice ai sette regni: nessuna cronaca potrà più parlare al posto di tutti."},
{id:22,name:"Abisso delle Correnti Incrociate",theme:"SANTUARIO DELLE MAREE · PELAGIA",npc:"Neris",role:"capitana delle rotte",mob:"Predone del riflusso",boss:"Abissarca delle Correnti",relic:"Bussola delle Maree Unite",accent:"#80d6e0",floor:"#1d3947",wall:"#477b89",trim:"#b9edf0",intro:"Il santuario sorge dove le correnti di Nymira e Pelagia si scontrano. Le passerelle cambiano direzione e le camere si riempiono d'acqua luminosa.",npcLine:"Neris conosce le rotte, Liora conosce le sorgenti. Il dungeon mette alla prova la capacità di farle collaborare.",bossLine:"L'Abissarca solleva due correnti opposte. «Ogni rotta che salva qualcuno ne lascia un altro indietro».",puzzles:["Valvola del Porto","Mappa delle Correnti","Faro Sommerso"],scenes:["La prima valvola si apre quando due canali ricevono la stessa quantità d'acqua.","La mappa mostra rotte diverse in base al patto scelto.","Il faro illumina una via che nessuna nave può percorrere da sola."],cache:"Perla della Rotta Comune",q1:"Le valvole bloccate",q2:"Le boe sommerse",closing:"Liora e Neris affidano la bussola alle comunità costiere, che potranno aggiornarla insieme."},
{id:23,name:"Giardino delle Radici Antiche",theme:"ASTER · MEMORIA DELLA TERRA",npc:"Nyra",role:"custode del giuramento",mob:"Radice guardiana",boss:"Colosso della Memoria",relic:"Cuore del Primo Giardino",accent:"#a7d69a",floor:"#263f35",wall:"#55775d",trim:"#d3e2ad",intro:"Il Giardino sotto Aster cresce attorno a un giuramento precedente ai sette regni. Le radici custodiscono ricordi e reagiscono alle scelte di Andrea.",npcLine:"Nyra cerca un equilibrio tra conservare il passato e permettere al giardino di cambiare. Rukh riconosce il ritmo del terreno.",bossLine:"Il Colosso della Memoria si solleva tra le radici. «Se tutto viene ricordato, nulla può crescere».",puzzles:["Cerchio del Seme","Radice del Giuramento","Fonte della Rinascita"],scenes:["Il seme germoglia quando viene restituito alla terra.","La radice mostra una scelta antica di Asterion.","La fonte si apre quando memoria e crescita trovano un equilibrio."],cache:"Germoglio del Primo Patto",q1:"I semi fuori stagione",q2:"Le radici smarrite",closing:"Nyra e Rukh custodiscono il giardino senza chiuderlo al mondo: la memoria diventa una radice, non una catena."},
{id:24,name:"Santuario dell'Alba dei Sette",theme:"PIAZZA DELLE DUE LUNE · ELDORIA",npc:"Elena",role:"guaritrice del patto",mob:"Eco dell'Eclissi",boss:"Sovrano Senza Nome",relic:"Sigillo dell'Alba Condivisa",accent:"#f0d7a0",floor:"#403d48",wall:"#8b7b68",trim:"#fff0c8",intro:"Sotto la Piazza delle Due Lune si trova il santuario in cui il primo patto fu pronunciato. Le pareti riflettono le scelte compiute nei ventiquattro capitoli.",npcLine:"Elena ricorda il bambino arrivato a Lyth e il giovane che ha scelto di proteggere Eldoria. Ti chiede di non confondere il destino con un ordine.",bossLine:"Il Sovrano Senza Nome tenta di riunire i sigilli sotto un'unica volontà. «Un mondo senza dissenso sarà finalmente in pace».",puzzles:["Specchio delle Scelte","Cerchio dei Sette","Soglia dell'Alba"],scenes:["Lo specchio mostra una conseguenza diversa per ogni decisione importante.","Il cerchio si accende quando gli alleati rispondono insieme.","La soglia si apre soltanto quando Andrea sceglie liberamente."],cache:"Frammento dell'Alba Comune",q1:"I simboli della piazza",q2:"Le ultime eco",closing:"Elena registra la scelta di Andrea nel Codice: il futuro di Eldoria non sarà deciso da una sola voce."},

{id:25,name:"Teatro degli Specchi",theme:"VEYRA · CITTÀ DELLE MASCHERE",npc:"Mira",role:"archivista delle versioni",mob:"Imitatore di vetro",boss:"Maestra delle Maschere",relic:"Specchio delle Voci Autentiche",accent:"#c49acb",floor:"#352d42",wall:"#69556f",trim:"#ead5ee",intro:"Il teatro riproduce le strade di Veyra, ma ogni specchio mostra una testimonianza diversa. Le porte si aprono quando le versioni vengono confrontate.",npcLine:"Mira vuole conservare le differenze tra i racconti. Samir ha trovato una mappa che cambia a ogni testimonianza.",bossLine:"La Maestra delle Maschere cambia volto a ogni passo. «Una sola versione renderà tutto più semplice».",puzzles:["Maschera del Testimone","Specchio delle Versioni","Palco Comune"],scenes:["La maschera si illumina quando ascolti chi l'ha indossata.","Lo specchio mostra due ricordi senza fonderli.","Il palco si apre quando nessuna voce viene esclusa."],cache:"Schegge di Vetro Narrante",q1:"Le maschere smarrite",q2:"Gli imitatori del teatro",closing:"Mira apre il teatro alle testimonianze di tutti i quartieri."},
{id:26,name:"Osservatorio delle Costellazioni Mobili",theme:"CAELORA · BIBLIOTECA DELLE STELLE",npc:"Ayla",role:"osservatrice celeste",mob:"Astrolabio errante",boss:"Cartografo del Firmamento",relic:"Astrolabio delle Rotte Libere",accent:"#91b8e8",floor:"#26354e",wall:"#536d91",trim:"#d9e7ff",intro:"Le sale dell'osservatorio ruotano seguendo costellazioni che cambiano posizione. Ogni mappa mostra un futuro possibile, non una strada obbligata.",npcLine:"Ayla vuole capire il movimento delle stelle; Eris insiste che ogni rotta debba restare una scelta.",bossLine:"Il Cartografo del Firmamento sposta le costellazioni e tenta di fissare un unico percorso per Eldoria.",puzzles:["Sestante delle Lune","Carta delle Rotte","Cupola Mobile"],scenes:["Il sestante si allinea quando le due lune sono osservate insieme.","La carta rivela più rotte ugualmente valide.","La cupola si apre quando nessuna stella viene forzata in una posizione."],cache:"Polvere di Cometa",q1:"Le lenti celesti",q2:"Gli astrolabi erranti",closing:"Ayla ed Eris condividono le mappe con tutti i viaggiatori."},
{id:27,name:"Deposito della Ferrovia Perduta",theme:"MERIDIA · TRENO DELLE TERRE PERDUTE",npc:"Tarek",role:"ingegnere ferroviario",mob:"Predone del binario",boss:"Locomotiva del Vuoto",relic:"Fischietto delle Vie Riconnesse",accent:"#d3a36f",floor:"#39342f",wall:"#79634c",trim:"#ecd0a0",intro:"Il deposito custodisce un convoglio che continua a viaggiare anche senza macchinista. I binari si ricompongono dietro di lui.",npcLine:"Tarek può riparare la locomotiva, ma Neris vuole prima verificare che ogni stazione sia sicura.",bossLine:"La Locomotiva del Vuoto avanza senza binari visibili e richiama echi delle stazioni abbandonate.",puzzles:["Scambio dei Binari","Segnale del Ritorno","Freno del Convoglio"],scenes:["Lo scambio collega due villaggi isolati.","Il segnale risponde quando una stazione viene liberata.","Il freno si attiva quando il convoglio non è più controllato da una sola persona."],cache:"Bulloni di Ferro Celeste",q1:"I pezzi del convoglio",q2:"I predoni della ferrovia",closing:"Tarek e Neris affidano la manutenzione alle comunità collegate."},
{id:28,name:"Archivio del Primo Nome",theme:"ORUN · PIANA DELLE ORIGINI",npc:"Elena",role:"guaritrice e custode dei registri",mob:"Eco senza nome",boss:"Il Notaio Eterno",relic:"Registro dei Nomi Liberi",accent:"#d8b8a0",floor:"#40343a",wall:"#826b67",trim:"#f0ddc8",intro:"Sotto la Piana delle Origini si trova il registro pronunciato prima della nascita dei sette regni. Le pagine cercano di assegnare a ogni persona un'identità immutabile.",npcLine:"Elena protegge il diritto di ogni abitante a raccontarsi. Leon ha trovato una nota del Primo che parla di libertà, non di obbedienza.",bossLine:"Il Notaio Eterno vuole scrivere ogni nome una volta per tutte, cancellando la possibilità di cambiare.",puzzles:["Pagina del Primo Nome","Sigillo della Scelta","Registro Aperto"],scenes:["La pagina si completa quando ascolti il nome scelto dalla persona.","Il sigillo si spezza quando nessuno impone la propria definizione agli altri.","Il registro si apre a chiunque desideri correggere la propria storia."],cache:"Inchiostro delle Origini",q1:"I nomi dimenticati",q2:"Le eco del registro",closing:"Elena e Leon aprono il registro: nessuno potrà più essere cancellato da una sola firma."},
{id:29,name:"Faro delle Maree Inverse",theme:"THALASSAR · CORRENTI CAPOVOLTE",npc:"Neris",role:"capitana delle rotte",mob:"Custode del riflusso",boss:"Regina delle Maree Inverse",relic:"Cuore del Faro Capovolto",accent:"#65c9d2",floor:"#18394b",wall:"#416d7d",trim:"#c8f5ef",intro:"Il faro è capovolto e il pavimento alterna correnti ascendenti e discendenti. Neris e Liora cercano di salvare le rotte senza imporre un'unica direzione.",npcLine:"Neris ti affida la mappa solo dopo aver verificato che ogni equipaggio abbia una via di ritorno.",bossLine:"La Regina delle Maree Inverse solleva barriere d'acqua e tenta di spingerti fuori dal ritmo del campo.",puzzles:["Valvola dell'Alta Marea","Specchio del Riflusso","Faro a Doppia Rotta"],scenes:["La prima valvola cambia il flusso della sala.","Lo specchio mostra la stessa rotta vista da due rive.","Il faro si accende quando le correnti opposte vengono bilanciate."],cache:"Perle del Riflusso",q1:"Le perle sommerse",q2:"I custodi della corrente",closing:"Neris e Liora ridisegnano le rotte con le comunità costiere."},
{id:30,name:"Cattedrale del Sonno Lucido",theme:"VESPERA · CORO ONIRICO",npc:"Sera",role:"custode delle melodie",mob:"Sognatore errante",boss:"Direttrice del Coro Onirico",relic:"Campana del Risveglio",accent:"#b49bdf",floor:"#302846",wall:"#65537e",trim:"#eadcff",intro:"La cattedrale si compone di stanze che cambiano quando distogli lo sguardo. Le melodie di Sera indicano quali passaggi appartengono ai ricordi reali.",npcLine:"Sera non vuole che tu scelga quale sogno sia giusto: ti chiede di ascoltare chi lo ha vissuto.",bossLine:"La Direttrice crea copie illusorie e alterna una melodia lenta a una sequenza di echi rapidi.",puzzles:["Campana del Primo Sonno","Corridoio delle Voci","Coro del Risveglio"],scenes:["Una campana restituisce un ricordo che Sera aveva dimenticato.","Il corridoio si apre seguendo la voce originale tra gli echi.","Il coro si scioglie quando ogni voce torna distinta."],cache:"Cristalli di Sogno",q1:"I frammenti del sonno",q2:"Gli echi della cattedrale",closing:"Sera e Mira fondano una casa dei sogni in cui nessun ricordo viene imposto."},
{id:31,name:"Forgia delle Costellazioni",theme:"ASTERFORGE · METALLO CELESTE",npc:"Leon",role:"maestro fabbro",mob:"Sentinella di meteorite",boss:"Fabbro delle Stelle Cadute",relic:"Incudine delle Costellazioni",accent:"#d89b67",floor:"#3d2e2a",wall:"#795c48",trim:"#ffe0aa",intro:"Le incudini sospese reagiscono alle tecniche di Andrea. Leon e Tarek devono scegliere una lega che non spezzi l'equilibrio della lama.",npcLine:"Leon ti chiede di osservare il metallo prima di colpirlo. Tarek ha preparato tre stampi con proprietà differenti.",bossLine:"Il Fabbro cambia corazza dopo ogni martellata: osserva il colore della lega per capire quando è vulnerabile.",puzzles:["Crogiolo Stellare","Stampo delle Tre Leghe","Incudine Mobile"],scenes:["Il crogiolo separa il metallo senza consumarlo.","Lo stampo cambia forma in base alla lega scelta.","L'incudine si stabilizza quando spada e magia lavorano insieme."],cache:"Schegge di Meteorite",q1:"Le leghe perdute",q2:"Le sentinelle celesti",closing:"Leon e Tarek condividono la tecnica della lega mutevole con i fabbri dei sette regni."},
{id:32,name:"Santuario del Cuore Senza Confini",theme:"ASTERION · OLTRE LE DUE LUNE",npc:"Asterion",role:"memoria del Primo",mob:"Eco delle possibilità",boss:"Il Cuore Senza Confini",relic:"Sigillo delle Possibilità Aperte",accent:"#a99be8",floor:"#202542",wall:"#555c8c",trim:"#f0e9ff",intro:"Il santuario contiene otto futuri mai scelti. Le pareti cambiano forma in base alle decisioni registrate nel diario di Andrea.",npcLine:"Asterion non ti chiede di ripetere il suo cammino. Vuole sapere se hai imparato a lasciare spazio alle scelte dei compagni.",bossLine:"Il Cuore Senza Confini alterna otto schemi: mira, ventaglio, anello, croce, onda e scatto. La seconda fase li combina.",puzzles:["Specchio delle Scelte","Cerchio degli Otto Futuri","Sigillo della Libertà"],scenes:["Il primo specchio mostra una scelta che Andrea non ha compiuto.","Il cerchio si illumina quando i compagni completano la loro prova.","Il sigillo si apre solo se nessun futuro viene cancellato."],cache:"Frammenti del Firmamento",q1:"Le possibilità smarrite",q2:"Le eco del Primo",closing:"Andrea lascia aperti i futuri di Eldoria: nessuna scelta passata impedirà a qualcuno di cambiare."}

];
const LAYOUTS=[
[[300,115,28,190],[300,430,28,190],[455,285,175,26],[735,105,26,220],[900,410,220,26]],
[[340,105,26,215],[340,420,26,180],[500,175,210,26],[770,335,26,230],[930,235,180,26]],
[[275,175,26,240],[465,110,195,26],[465,440,195,26],[760,180,26,230],[970,350,180,26]],
[[350,105,26,190],[350,430,26,180],[525,290,210,26],[820,105,26,220],[990,430,150,26]],
[[285,110,26,220],[445,280,190,26],[445,520,190,26],[760,105,26,205],[910,395,230,26]],
[[390,110,26,170],[390,420,26,190],[540,180,220,26],[790,330,26,220],[960,170,170,26]],
[[300,180,200,26],[300,180,26,170],[540,110,26,240],[690,430,210,26],[990,300,26,210]],
[[360,110,26,220],[510,330,210,26],[510,520,210,26],[820,110,26,190],[990,400,170,26]],
[[280,120,26,210],[440,290,200,26],[440,510,200,26],[760,130,26,210],[920,380,230,26]],
[[370,110,26,180],[370,430,26,180],[540,250,190,26],[800,110,26,210],[980,420,170,26]]
];
let run=null;
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function cfg(id){return D[Math.max(0,Math.min(31,Number(id)-1))]||D[0];}
function branchFor(id){
 const traits=state.storyTraits||{},keys=["mercy","truth","unity","secrecy","resolve"];
 let best=Math.max(...keys.map(k=>Number(traits[k])||0));
 const ties=keys.filter(k=>(Number(traits[k])||0)===best);
 return ties[(Math.max(1,id)-1)%ties.length];
}
function wallsFor(id){
 const base=LAYOUTS[(id-1)%LAYOUTS.length].map(r=>r.slice());
 if(id>10)base.forEach(r=>{r[0]=1280-r[0]-r[2];});
 const offset=(id*37)%85;
 base.push([580+offset,405+(id%3)*25,24,34],[700-(id%4)*21,125+(id%3)*18,28,32]);
 return [
 [50,45,1180,26],[50,695,1180,26],[50,45,26,676],[1204,45,26,676],
 ...base
 ];
}
function pointFor(i){
 const p=[[430,215],[690,560],[1010,215]][i].slice();
 if(run&&run.branch==="truth"&&i===2)return [1090,180];
 if(run&&run.branch==="resolve"&&i===1)return [720,590];
 if(run&&run.branch==="secrecy"&&i===0)return [380,250];
 return p;
}
function makeEnemy(index){
 const d=cfg(run.chapter),p=[[455,555],[780,300],[1000,515],[590,500]][index]||[500,500];
 const hp=60+run.chapter*6+(index===2?24:0);
 return {x:p[0],y:p[1],hp,max:hp,alive:true,cool:0,phase:index*2+run.chapter,flash:0,kind:"dungeon",isDungeonMob:true,name:index===2?("Elite · "+d.mob):d.mob,speed:25+(run.chapter%5)*3+(index===2?10:0),touchDamage:7+Math.floor(run.chapter/4),attackInterval:1.2,alertRange:260,contactRange:34,bodyColor:d.accent,lightColor:d.trim,bossStyle:run.chapter%5};
}
function bossEnemy(){
 const d=cfg(run.chapter),hp=320+run.chapter*32+(run.branch==="resolve"?70:run.branch==="mercy"?-45:0);
 return {x:1090,y:555,hp,max:hp,alive:true,cool:0,phase:2,flash:0,kind:"boss",isBoss:true,isDungeonBoss:true,name:d.boss,speed:18+(run.chapter%4)*3,touchDamage:12+Math.floor(run.chapter/3),attackInterval:1.25,alertRange:360,contactRange:48,pattern:(run.chapter+2)%8,bossArchetype:(run.chapter+2)%8,specialTimer:1.9,bodyColor:d.accent,lightColor:d.trim,bossStyle:(run.chapter+2)%8,phaseTwo:false};
}
function enemiesClear(){return !core.enemies.some(e=>e.alive);}
function addTrait(name,amount){state.storyTraits=state.storyTraits||{};state.storyTraits[name]=(Number(state.storyTraits[name])||0)+amount;}
function addFlag(flag){state.storyFlags=state.storyFlags||[];if(!state.storyFlags.includes(flag))state.storyFlags.push(flag);}
function recordQuest(index){
 const key="d"+run.chapter+"-q"+index;
 state.dungeonSideCompleted=state.dungeonSideCompleted||[];
 if(state.dungeonSideCompleted.includes(key))return;
 state.dungeonSideCompleted.push(key);state.coins=(state.coins||0)+45+run.chapter*4;
 core.gainXP(35+run.chapter*2);state.inventory.push("Ricompensa · "+cfg(run.chapter)[index===1?"cache":"mob"]);
 core.logEvent("Incarico del dungeon completato: "+key+".");
 core.toast("Incarico del dungeon completato · ricompensa ottenuta");
}
function addCache(index){
 if(run.caches[index])return;
 run.caches[index]=true;run.cacheCount++;
 state.dungeonCacheRewards=state.dungeonCacheRewards||{};
 const rewardKey=run.chapter+":"+index;
 if(!state.dungeonCacheRewards[rewardKey]){
  state.dungeonCacheRewards[rewardKey]=true;
  state.materials=state.materials||{legno:0,minerale:0,erbe:0,cristalli:0};
  state.materials.cristalli=(state.materials.cristalli||0)+1;
  state.inventory.push(cfg(run.chapter).cache);
  core.gainXP(8);core.sfx("confirm");
  core.logEvent("Hai trovato un frammento: "+cfg(run.chapter).cache+".");
 }else core.toast("Questo frammento è già stato raccolto in precedenza.");
 if(run.cacheCount>=3)recordQuest(1);
 save();
}
function save(){state.dungeonState=snapshot();if(game&&game.saveState)game.saveState();}
function snapshot(){
 if(!run)return null;
 return JSON.parse(JSON.stringify(run));
}
function setLocation(){
 const d=cfg(run.chapter);
 const label="DUNGEON · "+d.name.toUpperCase();
 const loc=document.getElementById("location"),area=document.getElementById("areaLabel"),quest=document.getElementById("questText");
 if(loc)loc.textContent=d.name.toUpperCase();
 if(area)area.textContent=label;
 if(quest)quest.textContent="Esplora "+d.name+", riallinea i tre sigilli e affronta "+d.boss+".";
}
function enter(id){
 const chapter=Number(id||game.currentChapter);
 if(chapter<1||chapter>32||chapter!==game.currentChapter){core.toast("Apri il dungeon del capitolo attivo.");return;}
 if(run&&run.active){core.toast("Sei già nel dungeon.");return;}
 if(run&&run.paused&&run.chapter===chapter){
  run.active=true;run.paused=false;run.walls=wallsFor(chapter);
  core.hero.x=260;core.hero.y=620;core.hero.face=1;
  core.enemies.splice(0,core.enemies.length,...(run.savedDungeonEnemies||[]).map(e=>({...e})));
  core.projectiles.splice(0);core.enemyProjectiles.splice(0);core.setMode("game");setLocation();game.closePanel();
  core.showDialogue(["Riprendi l'esplorazione di "+cfg(chapter).name+".","I sigilli riallineati e le prove già superate sono stati conservati."],"NARRATORE");save();return;
 }
 const d=cfg(chapter),branch=branchFor(chapter),saved=core.enemies.map(e=>({...e}));
 run={active:true,paused:false,chapter,branch,puzzles:[false,false,false],caches:[false,false,false],cacheCount:0,npcTalked:false,mobsDefeated:0,bossSpawned:false,bossDefeated:false,outcome:null,returnPosition:{x:core.hero.x,y:core.hero.y},savedWorldEnemies:saved,enteredAtChapter:chapter,sceneSeen:false};
 if(branch==="resolve")run.extraTrial=true;
 if(branch==="truth"||branch==="secrecy")run.hiddenCache=true;run.secrecyPassage=branch==="secrecy";
 if(branch==="unity")run.allyEcho=true;
 const layout=wallsFor(chapter);
 run.walls=layout;
 core.hero.x=260;core.hero.y=620;core.hero.face=1;
 core.enemies.splice(0,core.enemies.length,makeEnemy(0),makeEnemy(1),makeEnemy(2),...(run.extraTrial?[makeEnemy(3)]:[]));
 core.projectiles.splice(0);core.enemyProjectiles.splice(0);
 state.dungeonState=snapshot();
 core.setMode("game");setLocation();
 core.showDialogue([d.intro,"Incontra "+d.npc+", attiva i tre sigilli e cerca i frammenti nascosti.","Il percorso riflette il tuo tratto dominante: "+branch.toUpperCase()+". "+(branch==="truth"?"Una camera segreta conserva una testimonianza aggiuntiva.":branch==="mercy"?"Un incontro può essere risolto con ascolto e pazienza.":branch==="unity"?"Un'eco alleata renderà più sicuro il passaggio.":branch==="secrecy"?"Un passaggio laterale nasconde un premio.":"La prova aggiuntiva metterà alla prova la tua risolutezza.")],"NARRATORE",()=>{run.sceneSeen=true;save();});
 game.closePanel();save();
}
function restore(saved){
 if(!saved){run=null;return;}
 run=saved;run.walls=wallsFor(run.chapter);
 if(!Array.isArray(run.puzzles))run.puzzles=[false,false,false];
 if(!Array.isArray(run.caches))run.caches=[false,false,false];
 if(run.active){core.setMode("game");setLocation();}
}
function reset(){run=null;state.dungeonState=null;}
function exit(force){
 if(!run||!run.active)return;
 const d=cfg(run.chapter);
 const leave=()=>{
  run.savedDungeonEnemies=core.enemies.map(e=>({...e}));
  const back=run.savedWorldEnemies||[];
  core.enemies.splice(0,core.enemies.length,...back.map(e=>({...e})));
  core.projectiles.splice(0);core.enemyProjectiles.splice(0);
  core.hero.x=90;core.hero.y=465;core.hero.face=1;
  state.x=90;state.y=465;state.map="forest";
  run.active=false;run.paused=true;state.dungeonState=snapshot();
  const loc=document.getElementById("location"),area=document.getElementById("areaLabel");
  if(loc)loc.textContent=game.chapters[game.currentChapter-1].region.toUpperCase();
  if(area)area.textContent=game.chapters[game.currentChapter-1].region.toUpperCase();
  core.updateUI();save();core.toast("Sei tornato nella regione.");
 };
 if(force){leave();return;}
 if(!run.bossDefeated)core.showDialogue(["Puoi lasciare il dungeon, ma il custode e gli incarichi non completati resteranno qui.","Vuoi uscire? Avvicinati di nuovo alla soglia quando desideri rientrare."],"SOGLIA",leave);
 else if(!run.outcome)core.showDialogue(["Il boss è stato sconfitto, ma la reliquia attende una decisione.","Parla con "+d.npc+" e scegli cosa farne prima di uscire."],"NARRATORE");
 else core.showDialogue([d.closing,"La soglia è aperta. Puoi tornare alla regione."],"NARRATORE",leave);
}
function interact(){
 if(!run||!run.active)return false;
 const d=cfg(run.chapter),h=core.hero,dist=(x,y)=>Math.hypot(h.x-x,h.y-y);
 if(dist(125,657)<78){exit(false);return true;}
 if(dist(205,605)<82){
  if(run.bossDefeated){
   if(run.outcome){core.showDialogue([d.closing,"La tua decisione è stata registrata nel diario."],d.npc);}
   else game.openPanel("dungeon");
  }else if(!run.npcTalked){
   run.npcTalked=true;
   core.showDialogue([d.npcLine,run.branch==="unity"?"Un'eco di un alleato si unisce alla sua voce: non dovrai affrontare tutto da solo.":run.branch==="mercy"?"Ti chiede di osservare le creature prima di decidere se siano davvero nemiche.":run.branch==="truth"?"Ti mostra un'iscrizione che non compare nelle cronache ufficiali.":run.branch==="secrecy"?"Ti indica un corridoio laterale che può essere aperto soltanto in silenzio.":"Ti propone una prova supplementare per dimostrare la tua determinazione."],d.npc,()=>{recordQuest(3);save();});
  }else core.showDialogue([d.npc+" indica le tre prove. «Non confondere il custode con il luogo che protegge»."],d.npc);
  return true;
 }
 const cachePoints=[[535,145],[850,610],[1110,330],[1080,150]];
 for(let i=0;i<cachePoints.length;i++){
  if(i===3&&!run.hiddenCache)continue;
  const p=cachePoints[i];
  if(dist(p[0],p[1])<62){
   if(i===3){
    state.dungeonHiddenRewards=state.dungeonHiddenRewards||{};
    const firstHidden=!state.dungeonHiddenRewards[run.chapter];
    run.hiddenFound=true;
    if(firstHidden){
     state.dungeonHiddenRewards[run.chapter]=true;
     state.inventory.push("Testimonianza nascosta · "+d.name);
     core.gainXP(30);addTrait("truth",1);addFlag("dungeon-"+run.chapter+"-hidden-truth");
     core.showDialogue(["Dietro la parete trovi una testimonianza che non era destinata agli archivi pubblici.","La tua ricerca della verità ha aperto una stanza che altre strade non avrebbero mostrato."],"CAMERA SEGRETA");
    }else core.toast("La testimonianza di questo dungeon è già nel Diario.");
    save();
   }
   else addCache(i);
   return true;
  }
 }
 for(let i=0;i<3;i++){
  const p=pointFor(i);
  if(dist(p[0],p[1])<64){
   if(run.puzzles[i]){core.toast("Questo sigillo è già riallineato.");return true;}
   if(!enemiesClear()){core.showDialogue(["Le creature del dungeon ostacolano la risonanza. Sconfiggile prima di toccare il sigillo."],"SIGILLO");return true;}
   run.puzzles[i]=true;
   state.dungeonPuzzleRewards=state.dungeonPuzzleRewards||{};
   const puzzleRewardKey=run.chapter+":"+i;
   if(!state.dungeonPuzzleRewards[puzzleRewardKey]){
    state.dungeonPuzzleRewards[puzzleRewardKey]=true;
    core.gainXP(15+run.chapter);
   }
   core.sfx("magic");
   core.showDialogue([d.scenes[i],"Prove completate: "+run.puzzles.filter(Boolean).length+"/3."],"SIGILLO",()=>{
    if(run.puzzles.every(Boolean)&&!run.bossSpawned){
     run.bossSpawned=true;core.enemies.splice(0,core.enemies.length,bossEnemy());
     core.showDialogue([d.bossLine,"Il custode ha iniziato la prova finale. Osserva il suo schema: ogni boss ha un ritmo e una seconda fase differenti."],d.boss,()=>core.playCinematic?.({title:d.boss,subtitle:"BOSS DEL DUNGEON · CAPITOLO "+String(run.chapter).padStart(2,"0"),style:(run.chapter+2)%8}));
    }
    save();
   });
   save();return true;
  }
 }
 if(run.bossDefeated&&dist(1080,550)<105){
  if(!run.outcome)game.openPanel("dungeon");
  else exit(false);
  return true;
 }
 core.toast("Esplora la sala: cerca "+d.npc+", i frammenti e i tre sigilli.");
 return true;
}
function onEnemyDefeated(enemy){
 if(!run||!run.active)return false;
 if(enemy&&enemy.isDungeonBoss){
  run.bossDefeated=true;run.bossSpawned=true;
  state.dungeonCompletions=state.dungeonCompletions||[];
  if(!state.dungeonCompletions.includes(run.chapter)){
   state.dungeonCompletions.push(run.chapter);state.coins=(state.coins||0)+160+run.chapter*12;
   state.inventory.push(dFor(run.chapter).relic);core.gainXP(115+run.chapter*8);
   addFlag("dungeon-"+run.chapter+"-cleared");
   core.logEvent("Dungeon completato: "+dFor(run.chapter).name+".");
  }
  core.showDialogue(["Il custode si dissolve e lascia la reliquia al centro della sala.","La vittoria non decide il destino della reliquia: dovrai parlarne con "+dFor(run.chapter).npc+"."],dFor(run.chapter).boss,()=>{game.openPanel("dungeon");save();});
  save();return true;
 }
 if(enemy&&enemy.isDungeonMob){
  run.mobsDefeated++;
  if(run.mobsDefeated>=3)recordQuest(2);
  save();return true;
 }
 return false;
}
function dFor(id){return cfg(id);}
function chooseOutcome(option){
 if(!run||!run.active||!run.bossDefeated||run.outcome)return;
 const d=cfg(run.chapter),id=run.chapter;
 if(state.dungeonChoices&&state.dungeonChoices[id]){run.outcome=state.dungeonChoices[id];core.toast("Hai già deciso il destino di questa reliquia in questa partita.");save();return;}
 state.dungeonChoices=state.dungeonChoices||{};
 const outcomes={
  share:{trait:"unity",title:"Condividi la reliquia",line:"La reliquia viene affidata a "+d.npc+" e a una comunità di custodi. Il suo potere diventa una responsabilità comune.",item:"Sigillo condiviso · "+d.theme},
  study:{trait:"truth",title:"Studia la reliquia",line:"La reliquia viene studiata insieme agli archivi. Le sue iscrizioni diventano accessibili a chi vorrà verificarle.",item:"Appunti della reliquia · "+d.theme},
  seal:{trait:"secrecy",title:"Sigilla la reliquia",line:"La reliquia viene custodita in una camera protetta. La regione guadagna tempo, ma dovrà decidere un giorno se riaprirla.",item:"Custodia sigillata · "+d.theme}
 };
 const pick=outcomes[option];if(!pick)return;
 state.dungeonChoices[id]=option;run.outcome=option;
 addTrait(pick.trait,2);addFlag("dungeon-"+id+"-"+option);
 state.relationships=state.relationships||{};state.relationships[d.npc]=(Number(state.relationships[d.npc])||0)+2;
 state.companions=state.companions||[];if(option==="share"&&!state.companions.includes(d.npc))state.companions.push(d.npc);
 state.inventory.push(pick.item);
 if(option==="study"){state.equipmentStats=state.equipmentStats||{attack:0,defense:0,magic:0};state.equipmentStats.magic=(state.equipmentStats.magic||0)+2;}
 if(option==="seal"){state.equipmentStats=state.equipmentStats||{attack:0,defense:0,magic:0};state.equipmentStats.defense=Math.min(.5,(state.equipmentStats.defense||0)+.02);}
 if(option==="share"){state.maxHp+=5;state.hp=Math.min(state.maxHp,state.hp+5);}
 core.logEvent("Decisione del dungeon "+id+": "+pick.title+".");
 core.showDialogue([pick.line,"Questa scelta influenzerà i dialoghi e le prove dei dungeon successivi."],d.npc,()=>{game.openPanel("dungeon");save();});
 save();core.updateUI();
}
function drawEnemy(ctx,e){
 const x=e.x,y=e.y+Math.sin(e.phase||0)*2,scale=e.isBoss?2:1;
 ctx.fillStyle="#10151c99";ctx.fillRect(x-13*scale,y-3,26*scale,5);
 ctx.fillStyle=e.flash>0?"#fff4d8":(e.bodyColor||cfg(run.chapter).accent);
 ctx.fillRect(x-9*scale,y-24*scale,18*scale,18*scale);
 ctx.fillRect(x-14*scale,y-17*scale,28*scale,9*scale);
 const style=(e.bossStyle??e.bossArchetype??0)%8;
 if(e.isBoss){
  ctx.fillRect(x-18*scale,y-30*scale,8*scale,18*scale);ctx.fillRect(x+10*scale,y-30*scale,8*scale,18*scale);
  if(style===0){ctx.fillRect(x-6*scale,y-42*scale,12*scale,16*scale);ctx.fillRect(x-26*scale,y-5*scale,9*scale,16*scale);ctx.fillRect(x+17*scale,y-5*scale,9*scale,16*scale);}
  if(style===1){ctx.fillRect(x-26*scale,y-35*scale,9*scale,24*scale);ctx.fillRect(x+17*scale,y-35*scale,9*scale,24*scale);ctx.fillRect(x-5*scale,y-48*scale,10*scale,9*scale);}
  if(style===2){ctx.fillRect(x-22*scale,y-40*scale,12*scale,20*scale);ctx.fillRect(x+10*scale,y-40*scale,12*scale,20*scale);ctx.fillRect(x-4*scale,y-52*scale,8*scale,20*scale);}
  if(style===3){ctx.fillRect(x-30*scale,y-20*scale,10*scale,28*scale);ctx.fillRect(x+20*scale,y-20*scale,10*scale,28*scale);ctx.fillRect(x-7*scale,y-44*scale,14*scale,12*scale);}
  if(style===4){ctx.fillRect(x-25*scale,y-35*scale,10*scale,26*scale);ctx.fillRect(x+15*scale,y-35*scale,10*scale,26*scale);ctx.fillRect(x-9*scale,y-48*scale,18*scale,9*scale);}
  if(style===5){ctx.fillRect(x-34*scale,y-13*scale,16*scale,7*scale);ctx.fillRect(x+18*scale,y-13*scale,16*scale,7*scale);ctx.fillRect(x-5*scale,y-56*scale,10*scale,20*scale);}
  if(style===6){ctx.fillRect(x-30*scale,y-42*scale,8*scale,30*scale);ctx.fillRect(x+22*scale,y-42*scale,8*scale,30*scale);ctx.fillRect(x-12*scale,y-50*scale,24*scale,8*scale);}
  if(style===7){ctx.fillRect(x-36*scale,y-24*scale,12*scale,22*scale);ctx.fillRect(x+24*scale,y-24*scale,12*scale,22*scale);ctx.fillRect(x-6*scale,y-60*scale,12*scale,24*scale);}

 }else{
  if(style===0){ctx.fillRect(x-19,y-22,9,13);ctx.fillRect(x+10,y-22,9,13);}
  if(style===1){ctx.fillRect(x-9,y-34,5,12);ctx.fillRect(x+4,y-34,5,12);ctx.fillRect(x-3,y-38,6,8);}
  if(style===2){ctx.fillRect(x-17,y-13,8,7);ctx.fillRect(x+9,y-13,8,7);ctx.fillRect(x-3,y-30,6,8);}
  if(style===3){ctx.fillRect(x-15,y-29,30,9);ctx.fillRect(x-19,y-19,7,12);ctx.fillRect(x+12,y-19,7,12);}
  if(style===4){ctx.fillRect(x-13,y-35,5,12);ctx.fillRect(x+8,y-35,5,12);ctx.fillRect(x-18,y-29,7,8);ctx.fillRect(x+11,y-29,7,8);}
 }
 ctx.fillStyle=e.lightColor||cfg(run.chapter).trim;ctx.fillRect(x-5*scale,y-19*scale,4*scale,4*scale);ctx.fillRect(x+2*scale,y-19*scale,4*scale,4*scale);
 ctx.fillStyle="#e9e5d8";ctx.fillRect(x-22*scale,y-(e.isBoss?67:42)*scale,44*scale,4);
 ctx.fillStyle=e.isBoss?"#d39beb":"#e58e8e";ctx.fillRect(x-21*scale,y-(e.isBoss?66:41)*scale,42*scale*Math.max(0,e.hp/e.max),2);
 ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff0d0";ctx.fillText(e.name||"Creatura",x,y-(e.isBoss?74:49)*scale);ctx.font="8px Courier New";ctx.fillText("HP "+Math.ceil(e.hp)+"/"+e.max,x,y-(e.isBoss?84:57)*scale);
}
function draw(cameraX,cameraY){
 if(!run||!run.active)return;
 const ctx=document.getElementById("gameCanvas").getContext("2d"),d=cfg(run.chapter),walls=run.walls||wallsFor(run.chapter);
 ctx.fillStyle=d.floor;ctx.fillRect(cameraX,cameraY,960,540);
 ctx.fillStyle=d.floor;ctx.fillRect(60,70,1160,620);
 for(let y=75;y<690;y+=42)for(let x=65;x<1215;x+=42){
  ctx.fillStyle=((x/42+y/42+run.chapter)%2===0)?"#ffffff0a":"#00000012";ctx.fillRect(x,y,38,38);
 }
 for(let i=0;i<80;i++){
  const x=75+((i*137+run.chapter*31)%1120),y=78+((i*73+run.chapter*19)%600);
  ctx.fillStyle=i%3===0?d.trim+"33":"#ffffff12";ctx.fillRect(x,y,2+(i%3),2+(i%2));
 }
 walls.forEach((w,i)=>{
  const [x,y,ww,hh]=w;
  ctx.fillStyle=d.wall;ctx.fillRect(x,y,ww,hh);
  ctx.fillStyle=d.trim+"88";ctx.fillRect(x,y,ww,4);ctx.fillRect(x,y,4,hh);
  ctx.fillStyle="#0a0c1599";ctx.fillRect(x+4,y+hh-5,ww-4,5);
  if(i>=4){ctx.fillStyle=d.accent+"77";ctx.fillRect(x+ww/2-3,y+hh/2-3,6,6);}
 });
 // Region-specific landmarks: each dungeon uses a distinct structure.
 ctx.fillStyle=d.trim;ctx.fillRect(590,80,100,8);ctx.fillRect(635,55,10,48);
 ctx.fillStyle=d.accent;ctx.fillRect(625,92,30,18);ctx.fillRect(638,75,4,45);
 for(let i=0;i<3;i++){
  const p=pointFor(i),active=!run.puzzles[i];
  ctx.fillStyle=active?d.accent:"#9aa5a0";ctx.fillRect(p[0]-12,p[1]-15,24,28);
  ctx.fillStyle=d.trim;ctx.fillRect(p[0]-5,p[1]-23,10,8);
  ctx.fillStyle="#0f1822";ctx.fillRect(p[0]-3,p[1]-9,6,15);
  ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff2cf";
  ctx.fillText(active?"✦":"✓",p[0],p[1]-31);ctx.fillText(d.puzzles[i],p[0],p[1]+28);
 }
 const cp=[[535,145],[850,610],[1110,330],[1080,150]];
 cp.forEach((p,i)=>{
  if(i===3&&!run.hiddenCache)return;
  if(i===3&&run.hiddenFound)return;
  if(i<3&&run.caches[i])return;
  ctx.fillStyle=i===3?"#f3e8a4":d.trim;ctx.fillRect(p[0]-9,p[1]-8,18,16);
  ctx.fillStyle=d.accent;ctx.fillRect(p[0]-5,p[1]-13,10,6);
  ctx.fillStyle="#fff6d5";ctx.fillRect(p[0]-2,p[1]-5,4,4);
  ctx.font="8px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff0d0";ctx.fillText(i===3?"SEGRETO":d.cache.slice(0,20),p[0],p[1]+22);
 });
 // NPC, entrance, and final chamber.
 drawPerson(ctx,205,605,d);
 ctx.fillStyle="#f1d59a";ctx.fillRect(115,643,20,20);ctx.fillRect(121,637,8,7);
 ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff0c9";ctx.fillText("USCITA",125,680);
 ctx.fillStyle=d.accent;ctx.fillRect(1060,520,48,55);ctx.fillRect(1070,510,28,12);
 ctx.fillStyle=d.trim;ctx.fillRect(1080,530,8,32);
 ctx.font="9px Courier New";ctx.fillStyle="#fff0d0";ctx.fillText(run.bossDefeated?"CAMERA APERTA":d.boss,1080,505);
 core.enemies.forEach(e=>{if(e.alive)drawEnemy(ctx,e);});
 core.projectiles.forEach(p=>{ctx.fillStyle="#b8eeff";ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle="#fff";ctx.fillRect(p.x-2,p.y-2,4,4);});
 core.enemyProjectiles.forEach(p=>{ctx.fillStyle=d.accent;ctx.fillRect(p.x-5,p.y-5,10,10);ctx.fillStyle=d.trim;ctx.fillRect(p.x-2,p.y-2,4,4);});
 ctx.fillStyle=d.trim;ctx.font="bold 11px Courier New";ctx.textAlign="left";ctx.fillText(d.name.toUpperCase(),cameraX+18,cameraY+25);
 ctx.font="9px Courier New";ctx.fillStyle="#f3e8d0";ctx.fillText("SIGILLI "+run.puzzles.filter(Boolean).length+"/3 · FRAMMENTI "+run.cacheCount+"/3",cameraX+18,cameraY+42);
}
function drawPerson(ctx,x,y,d){
 ctx.fillStyle="#15131d99";ctx.fillRect(x-12,y-2,24,5);
 ctx.fillStyle="#d6b49b";ctx.fillRect(x-7,y-42,14,13);
 ctx.fillStyle=d.accent;ctx.fillRect(x-10,y-29,20,23);
 ctx.fillStyle=d.wall;ctx.fillRect(x-9,y-7,7,9);ctx.fillRect(x+2,y-7,7,9);
 ctx.fillStyle="#171522";ctx.fillRect(x-9,y-47,18,8);ctx.fillRect(x-8,y-42,4,7);
 ctx.fillStyle=d.trim;ctx.fillRect(x-2,y-25,5,10);
 ctx.font="9px Courier New";ctx.textAlign="center";ctx.fillStyle="#fff0d0";ctx.fillText(d.npc,x,y-54);
}
function isBlocked(x,y){
 if(!run||!run.active)return false;
 if(x<70||x>1190||y<72||y>690)return true;
 return (run.walls||wallsFor(run.chapter)).some(w=>x+10>w[0]&&x-10<w[0]+w[2]&&y>w[1]&&y-9<w[1]+w[3]);
}
function tick(){
 if(!run||!run.active||run.branch!=="unity"||!run.allyEcho||run.allyEchoClaimed||run.puzzles.filter(Boolean).length<1)return;
 run.allyEchoClaimed=true;
 state.dungeonAllyEchoRewards=state.dungeonAllyEchoRewards||{};
 if(!state.dungeonAllyEchoRewards[run.chapter]){
  state.dungeonAllyEchoRewards[run.chapter]=true;
  core.toast("Un'eco alleata ti indica il prossimo sigillo.");
  core.gainXP(10);
 }else core.toast("L'eco alleata è già stata ascoltata in questo dungeon.");
 save();
}
function panelHTML(chapter){
 const d=cfg(chapter),completed=(state.dungeonCompletions||[]).includes(chapter);
 const sideDone=state.dungeonSideCompleted||[];
 const q1=sideDone.includes("d"+chapter+"-q1"),q2=sideDone.includes("d"+chapter+"-q2"),q3=sideDone.includes("d"+chapter+"-q3");
 if(run&&run.active&&run.chapter===chapter&&run.bossDefeated&&!run.outcome){
  const prior=state.dungeonChoices&&state.dungeonChoices[chapter];
  if(prior)return '<article class="dungeon-panel"><h3>'+esc(d.name)+'</h3><p>La reliquia ha già una destinazione in questo salvataggio: <b>'+esc(prior)+'</b>.</p><button class="pixel-btn" data-dungeon-exit>TORNA ALLA REGIONE</button></article>';
  return '<article class="dungeon-panel"><div class="dungeon-kicker">SCELTA DELLA RELIQUIA · CAPITOLO '+String(chapter).padStart(2,"0")+'</div><h3>'+esc(d.relic)+'</h3><p>'+esc(d.closing)+'</p><p>La decisione sarà permanente in questa partita e influenzerà i tratti di Andrea, il legame con '+esc(d.npc)+' e le prove dei dungeon successivi.</p><div class="dungeon-outcomes"><button class="pixel-btn" data-dungeon-outcome="share"><b>CONDIVIDI</b><small>La comunità custodisce la reliquia · Unità +2</small></button><button class="pixel-btn" data-dungeon-outcome="study"><b>STUDIA</b><small>Rendi pubblica la conoscenza · Verità +2</small></button><button class="pixel-btn" data-dungeon-outcome="seal"><b>SIGILLA</b><small>Proteggi la reliquia · Segretezza +2</small></button></div><button class="pixel-btn small" data-dungeon-exit>ESCI SENZA DECIDERE</button></article>';
 }
 const active=!!(run&&run.active&&run.chapter===chapter);
 const status=active?"DUNGEON IN CORSO":completed?"COMPLETATO · RIGIOCABILE":"DUNGEON FACOLTATIVO";
 const btn=active?"RIPRENDI DUNGEON":completed?"RIGIOCA DUNGEON":"ENTRA NEL DUNGEON";
 return '<article class="dungeon-panel"><div class="dungeon-kicker">'+esc(status)+' · '+esc(d.theme)+'</div><h3>'+esc(d.name)+'</h3><p>'+esc(d.intro)+'</p><div class="dungeon-meta"><span><b>PNG</b>'+esc(d.npc)+' · '+esc(d.role)+'</span><span><b>CREATURE</b>'+esc(d.mob)+'</span><span><b>BOSS</b>'+esc(d.boss)+'</span></div><div class="dungeon-rooms"><b>PROVE DEL DUNGEON</b><ol>'+d.puzzles.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div><div class="dungeon-sidequests"><b>INCARICHI FACOLTATIVI</b><p class="'+(q1?"done":"")+'">'+(q1?"✓ ":"○ ")+esc(d.q1)+' · frammenti: '+(active?run.cacheCount:0)+'/3</p><p class="'+(q2?"done":"")+'">'+(q2?"✓ ":"○ ")+esc(d.q2)+' · creature: '+(active?Math.min(3,run.mobsDefeated):0)+'/3</p><p class="'+(q3?"done":"")+'">'+(q3?"✓ ":"○ ")+'Conosci '+esc(d.npc)+' e ascolta la sua storia</p></div><div class="dungeon-progress"><span>Sigilli riallineati: '+(active?run.puzzles.filter(Boolean).length:0)+'/3</span><span>Ricompensa: '+esc(d.relic)+'</span></div><button class="pixel-btn primary" data-enter-dungeon="'+chapter+'">'+btn+'</button></article>';
}
function clickPanel(e){
 const enterBtn=e.target.closest("[data-enter-dungeon]");
 if(enterBtn){enter(Number(enterBtn.dataset.enterDungeon));return true;}
 const outcome=e.target.closest("[data-dungeon-outcome]");
 if(outcome){chooseOutcome(outcome.dataset.dungeonOutcome);return true;}
 if(e.target.closest("[data-dungeon-exit]")){exit(false);return true;}
 return false;
}
game.registerDungeons({enter,restore,reset,exit,handleInteract:interact,onEnemyDefeated,draw,isBlocked,tick,panelHTML,clickPanel,snapshot,get active(){return !!(run&&run.active);}});
})();