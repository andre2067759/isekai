(() => {
"use strict";
const core=window.EclissiCore;if(!core)return;
const $=id=>document.getElementById(id);
const state=new Proxy({}, {get:(_,key)=>core.state[key],set:(_,key,value)=>(core.state[key]=value,true)});
state.settings=Object.assign({volume:.65,particles:true,screenShake:true,autosave:true,uiScale:1,difficulty:"normal"},state.settings||{});
state.materials=state.materials||{legno:0,minerale:0,erbe:0,cristalli:0};
state.chaptersCompleted=Array.isArray(state.chaptersCompleted)?state.chaptersCompleted:[];
state.sideCompleted=Array.isArray(state.sideCompleted)?state.sideCompleted:[];
state.activeSideQuests=Array.isArray(state.activeSideQuests)?state.activeSideQuests:[];
const S=[
["Il Marchio Risvegliato","Villaggio di Lyth","Lyth","Leon ed Elena","Scintilla oscura","Custode della Nebbia",7,"Il marchio si è risvegliato. Il viaggio di Andrea inizia tra i sentieri di casa.","Scopri l'origine del marchio e raggiungi l'altare antico.","L'altare ha riconosciuto Andrea. I sette regni attendono.","Le provviste di Elena|Il ferro della fucina|Le storie di Sera|I sentieri di Lyth|La lama ben bilanciata|Primi passi da spadaccino"],
["Il Sentiero delle Nebbie","Bosco di Lyth","Lyth","Sera","Predatore di bruma","Custode della Nebbia",7,"Sera ti accompagna a un ponte dimenticato. La nebbia custodisce un cristallo che protegge il bosco.","Raggiungi il santuario della bruma e stabilizza il suo cristallo.","La nebbia si apre. Il marchio proietta una mappa con sette simboli.","Le impronte nella rugiada|Erbe per l'infermeria|Il diario di Sera|Tre scorci del bosco|Una lanterna resistente|Controllo del passo leggero"],
["Le Rovine di Aster","Rovine di Aster","Lyth","Mira, archivista","Sentinella di pietra","Guardiano della Meridiana",8,"Mira riconosce il simbolo sulla tua mano: appartiene all'ordine che custodiva la memoria delle lune.","Ricostruisci la meridiana e recupera la prima pagina del Codice.","La meridiana rivela il nome del Primo Spadaccino: Asterion.","Frammenti d'archivio|Minerali delle mura|Il taccuino di Mira|Le terrazze|Ripara la meridiana|La precisione del fendente"],
["Le Sette Campane","Città di Auralis","Auralis","Kael, corriere","Ombra risonante","Araldo delle Campane",9,"Una delle sette campane di Auralis ha smesso di suonare. Il silenzio sta alterando la città.","Riacquista il diapason perduto e riattiva le sette campane.","Le sette campane risuonano insieme. Una voce pronuncia il nome di Nymira.","Messaggi tra i quartieri|Cristalli per il liutaio|La promessa di Kael|I sette ponti|Ripara il diapason|Ritmo e contrattacco"],
["Il Patto delle Acque","Canali di Nymira","Nymira","Liora, guardiana","Predone di marea","Sentinella dell'Abisso Chiaro",9,"L'acqua di Nymira si sta ritirando. Liora racconta di un patto dimenticato tra le sorgenti e gli abitanti.","Riapri le tre chiuse e rinnova il patto delle sorgenti.","Le acque tornano a scorrere e il sigillo mostra una foresta mutevole.","Le reti dei pescatori|Alghe curative|Il canto di Liora|Le passerelle sommerse|Un filtro per l'acqua|Magia di precisione"],
["La Foresta che Ricorda","Bosco di Sylvar","Sylvar","Nyra, custode dei semi","Spina errante","Cuore di Radice",10,"I sentieri di Sylvar si spostano quando nessuno li osserva. Nyra ti insegna ad ascoltare la memoria degli alberi.","Raccogli tre semi antichi e risveglia il Cuore di Radice.","Il Cuore di Radice consegna ad Andrea un ramo d'argento.","Semi dispersi|Corteccia per gli artigiani|Il consiglio di Nyra|Le radure nascoste|Un talismano di corteccia|Passi senza rumore"],
["Le Miniere del Tuono","Bronzacava","Bronzacava","Tarek, minatore","Costrutto ferreo","Colosso del Fulmine",10,"Fulmini attraversano i tunnel di Bronzacava. Un macchinario assorbe il mana dalle vene minerarie.","Disattiva il conduttore sotterraneo e stabilizza la vena di tuono.","Il minerale si stabilizza. Leon riceve un progetto per una nuova spada.","Attrezzi per Tarek|Schegge di minerale|Il turno dei minatori|I tunnel laterali|Forgia una guardia|La resistenza della lama"],
["La Torre del Vento","Altopiano di Aerth","Aerth","Eris, messaggera","Spirito di corrente","Falco delle Quattro Vele",11,"La torre di Aerth si apre solo con il vento giusto. Eris ha perduto la chiave delle correnti.","Allinea le quattro vele e raggiungi la camera del vento.","Dalla torre vedi il Deserto di Vetro e una stella che si muove contro il cielo.","Lettere perdute|Piume conduttrici|La rotta di Eris|Le piattaforme|Un gancio da scalata|Scatto tra le correnti"],
["Il Deserto di Vetro","Dune di Sahr","Sahr","Samir, cartografo","Custode delle dune","Miraggio del Sole",11,"Le città sepolte di Sahr appaiono soltanto all'alba. La mappa di Samir cambia quando il marchio si illumina.","Trova la città sepolta e recupera la lente solare.","La lente rivela che l'eclissi è un sigillo che si sta consumando.","Otri per i viandanti|Vetro lunare|La mappa di Samir|Le pietre miliari|Una bussola solare|Mirare senza sprecare mana"],
["La Biblioteca Sepolta","Catacombe di Orthea","Orthea","Mira, archivista","Custode delle pergamene","Bibliotecario Senza Volto",12,"Sotto Orthea si trova una biblioteca che nessun sovrano ha mai dichiarato propria. Le porte reagiscono alla memoria.","Risolvi gli enigmi dell'archivio e trova il secondo volume del Codice.","Il Codice racconta che il Primo divise il proprio potere in venti sigilli.","Pagine fuori posto|Inchiostro di quarzo|Una lettera per Mira|Le sale dimenticate|Rilega il Codice|Equilibrio tra spada e magia"],
["La Luna Spezzata","Valedorn","Valedorn","Ayla, osservatrice","Eco crepuscolare","Riflesso della Luna",12,"La seconda luna appare incrinata. Ayla studia il cielo da una torre di vetro e il marchio mostra ricordi lontani.","Riallinea l'osservatorio e ricomponi il frammento lunare.","La luna si ricompone per un istante. Asterion indica il mare.","Vetri per l'osservatorio|Polvere di stella|Le osservazioni di Ayla|Il crinale argentato|Un prisma lunare|Tempismo del contrattacco"],
["Le Isole Erranti","Arcipelago di Pelagia","Pelagia","Neris, capitana","Predone delle correnti","Leviatano delle Nebbie",13,"Le isole di Pelagia cambiano posizione seguendo le correnti magiche. Neris deve recuperare le bussole rubate.","Riunisci le bussole e raggiungi l'isola che non compare sulle carte.","La rotta conduce a un antico confine: i regni erano uniti da un giuramento.","Provviste per la nave|Conchiglie risonanti|Il diario di bordo|Le scogliere mobili|Ripara la bussola|Magia sopra le onde"],
["La Guerra dei Sigilli","Confine dei Sette Regni","Alleanza","Kael e Nyra","Sentinella dissonante","Maestro delle Catene",13,"Una forza sconosciuta alimenta la diffidenza tra i regni. Kael e Nyra chiedono prove prima che l'alleanza si spezzi.","Riunisci le prove e proteggi il Patto dei Sette.","I regni firmano una nuova alleanza. Il sigillo successivo si trova a Noctis.","Rifornimenti di frontiera|Frammenti dei trattati|La fiducia di due regni|I tre avamposti|Crea un emblema comune|Tecniche senza rancore"],
["Il Regno Senza Alba","Noctis","Noctis","Vesper, custode","Ombra del crepuscolo","Cavaliere dell'Alba Perduta",14,"Noctis vive sotto un cielo che non conosce il mattino. Le sue lanterne conservano i ricordi dei viandanti.","Riaccendi le lanterne e libera il campanile dalla notte immobile.","Nel campanile trovi una frase: il potere del Primo nacque da una promessa.","Olio per le lanterne|Ceneri luminose|I ricordi di Vesper|Le piazze silenziose|Una lanterna del viandante|Luce e oscurità"],
["Il Drago delle Ceneri","Vulcani di Ashkar","Ashkar","Rukh, custode","Guardiano di cenere","Drago delle Ceneri",14,"Un drago antico dorme sotto il vulcano di Ashkar. Il suo respiro agita la montagna; Rukh conosce un sentiero sicuro.","Raggiungi il cratere e placa il Drago delle Ceneri.","Il drago ti consegna una scaglia che ricorda il colore del marchio.","Acqua per i rifugi|Minerale vulcanico|La promessa di Rukh|I ponti di lava|Un talismano termico|Schivare il respiro ardente"],
["La Prova dei Maestri","Santuario di Eidon","Eidon","Leon, Elena e i maestri","Eco del duellante","Maestro delle Tre Lame",15,"I maestri dei sette regni si riuniscono a Eidon. La prova misura forza, ascolto, movimento e controllo.","Supera le tre prove e unisci lama, mana e giudizio.","I maestri riconoscono la tua crescita. Il Fendente Invisibile è vicino.","Preparare il santuario|Cristalli per gli istruttori|Le lezioni di Elena|I tre cortili|Il set da viaggio|Una sequenza senza errori"],
["Il Nome del Primo","Tempio di Asterion","Antico Eldoria","La memoria di Asterion","Custode del giuramento","Ombra di Asterion",15,"Il tempio sorge dove le mappe dei sette regni si incontrano. La storia sulle pareti contraddice quella dei sovrani.","Ricostruisci il giuramento originario e affronta l'ombra del Primo.","Il Fendente Invisibile recide i legami della corruzione, non le persone.","Incisioni da tradurre|Pietra di memoria|Le domande di Mira|Le sale del tempio|Il mantello del Primo|Controllo del mana"],
["L'Eclissi Imminente","Capitale di Eldoria","Alleanza","Gli alleati dei sette regni","Frammento del Vuoto","Araldo dell'Eclissi",16,"Le due lune si avvicinano. Un'ombra attraversa la capitale e i sigilli si spengono uno dopo l'altro.","Difendi la capitale e riattiva i sette pilastri dell'alleanza.","I sette pilastri si accendono. L'ombra si ritira oltre il cielo.","Rifornimenti per la capitale|Schegge dei pilastri|Le lettere degli alleati|I sette quartieri|L'armatura finale|La guardia dell'Eclissi"],
["La Lama e il Vuoto","Soglia Astrale","Oltre Eldoria","La voce del sigillo","Frammento astrale","Il Vuoto Insonne",17,"Oltre la soglia restano ricordi sospesi. Il Vuoto mostra una versione di Andrea priva di legami.","Ricomponi i ricordi e raggiungi il nucleo del Vuoto.","Il Fendente Invisibile si manifesta. Ora sai cosa protegge davvero.","Ricordi dispersi|Cristalli astrali|Le voci dei compagni|I frammenti del cielo|Il sigillo completo|La prova della lama invisibile"],
["Rebirth of the Sword","Trono delle Due Lune","Eldoria","Tutti gli alleati","Custode dell'Eclissi","L'Eclissi Vivente",18,"Le due lune si fermano sopra Eldoria. Il trono antico appare tra le stelle e venti sigilli attendono la scelta di Andrea.","Affronta l'Eclissi Vivente e scegli il destino dei sette regni.","L'Eclissi si dissolve. Il futuro di Eldoria appartiene a tutti i suoi abitanti.","L'ultimo rifornimento|Le reliquie dei sette regni|Un messaggio per ogni alleato|Il percorso delle due lune|L'equipaggiamento del Primo|La tecnica senza esitazione"],
["Le Cronache dei Compagni","Cittadella del Patto","Eldoria","Mira e Sera","Eco del ricordo","Il Custode delle Cronache",16,"Dopo l'Eclissi, i racconti dei sette regni non coincidono. Mira e Sera scoprono che alcuni ricordi degli alleati sono stati separati dal Codice.","Riunisci le testimonianze dei compagni e affronta il Custode delle Cronache.","Le voci ritrovano il loro posto: il passato non appartiene a un solo archivio.","Diari da restaurare|Inchiostro delle cronache|Le lettere di Sera|Le sale della cittadella|Rilegatura del Codice|La memoria condivisa"],
["Il Mare delle Promesse","Santuario delle Maree","Nymira e Pelagia","Liora e Neris","Predone del riflusso","Abissarca delle Correnti",17,"Le rotte cambiano e le sorgenti si dividono. Liora e Neris chiedono ad Andrea di ricucire un patto che non può essere imposto dall'alto.","Riapri le rotte, ascolta le comunità costiere e supera la prova dell'Abissarca.","Le acque tornano a collegare i villaggi: ogni porto avrà voce nel patto.","Reti da riparare|Perle di marea|Il messaggio di Liora|Le boe sommerse|Una bussola affidabile|Passo sulle onde"],
["Le Radici del Primo","Giardino sotto Aster","Antico Eldoria","Nyra e Rukh","Guardiano delle radici","Colosso della Memoria",18,"Una radice attraversa le rovine di Aster e raggiunge un luogo che non compare in alcuna mappa. Nyra riconosce il segno di un patto precedente ad Asterion.","Segui le radici, ricostruisci il patto originario e scegli cosa restituire alla terra.","Il giardino risponde al Marchio: il potere del Primo era nato da una scelta condivisa.","Semi del giardino|Pietre radicate|La paura di Rukh|I cerchi di pietra|Un innesto antico|Equilibrio della lama"],
["L'Alba dei Sette","Piazza delle Due Lune","Eldoria","Leon, Elena e tutti gli alleati","Echi dell'Eclissi","Il Sovrano Senza Nome",20,"Un'ultima ombra tenta di riscrivere il patto appena ricostruito. Leon ed Elena raggiungono Andrea: questa volta il futuro non può essere deciso da una sola persona.","Riunisci gli alleati, supera la prova delle Due Lune e decidi come custodire il nuovo equilibrio.","Eldoria sceglie il proprio domani. Il viaggio di Andrea diventa una storia raccontata da molti.","Provviste per la piazza|Frammenti delle due lune|Le parole di Leon ed Elena|I sette sentieri|La veste dell'alba|Il Fendente Invisibile perfetto"],
["La Città delle Maschere","Veyra, città dei mille volti","Veyra","Mira e Samir","Imitatore di vetro","Maestra delle Maschere",18,"A Veyra ogni quartiere racconta una versione diversa della stessa giornata. Mira riconosce nelle maschere il simbolo di un patto cancellato dagli archivi.","Raccogli le testimonianze dei quartieri, smaschera le false memorie e raggiungi il Teatro degli Specchi.","Le maschere vengono deposte: Veyra custodisce le differenze senza nascondersi dietro di esse.","Maschere da restaurare|Specchi per gli artigiani|Il dubbio di Mira|I vicoli sovrapposti|Una voce autentica|Duello delle apparenze"],
["La Biblioteca delle Stelle","Osservatorio di Caelora","Caelora","Ayla ed Eris","Astrolabio errante","Cartografo del Firmamento",19,"Le stelle sopra Caelora si spostano seguendo le decisioni prese nei regni. Ayla teme che una mappa celeste stia riscrivendo le rotte del mondo.","Riallinea gli osservatori, recupera tre mappe stellari e scopri chi sta cambiando il cielo.","Le costellazioni tornano leggibili e rivelano una strada oltre le due lune.","Lenti da lucidare|Polvere di cometa|Le note di Ayla|Le terrazze celesti|Un sestante stellare|Rotta tra le costellazioni"],
["Il Treno delle Terre Perdute","Ferrovia di Meridia","Meridia","Tarek e Neris","Predone del binario","Locomotiva del Vuoto",20,"Un'antica ferrovia attraversa territori che non compaiono più sulle mappe. Tarek vuole ripararla, Neris teme che conduca le comunità in una trappola.","Rimetti in funzione le stazioni, libera i vagoni bloccati e raggiungi il convoglio senza macchinista.","La ferrovia diventa una via pubblica che collega villaggi dimenticati.","Bulloni per la locomotiva|Carbone cristallino|Il turno di Tarek|Le stazioni abbandonate|Un fischio di segnalazione|Scorta al convoglio"],
["Il Patto dei Nomi","Piana delle Origini","Orun","Leon ed Elena","Eco senza nome","Il Notaio Eterno",21,"Nella Piana delle Origini, i nomi delle persone scompaiono dai registri e dai ricordi. Leon ed Elena scoprono che il fenomeno è legato al primo giuramento pronunciato prima di Asterion.","Raccogli i nomi restituiti dalle comunità e ricostruisci il patto che protegge l'identità di ogni abitante.","Il registro viene aperto a tutti: nessuno dovrà più dipendere da un unico custode per essere ricordato.","Inchiostro per i registri|Pietre con iscrizioni|Le parole di Elena|I villaggi della piana|Un sigillo personale|La promessa dei nomi"]
,["Il Faro delle Maree Inverse","Scogliere di Thalassar","Thalassar","Neris e Liora","Custode del riflusso","Regina delle Maree Inverse",22,"Le correnti di Thalassar scorrono verso il cielo. Neris riconosce una rotta impossibile e Liora teme che le sorgenti dei regni siano collegate.","Raggiungi il faro capovolto, riallinea le correnti e scopri chi sta invertendo le maree.","Il faro torna a indicare entrambe le direzioni: il mare è una memoria in movimento.","Conchiglie del faro|Mappe sommerse|Il diario di Neris|Le scogliere alte|Le boe capovolte|La danza delle correnti"],
["La Cattedrale dei Sogni","Vespera","Vespera","Sera e Mira","Sognatore errante","Direttrice del Coro Onirico",23,"A Vespera i sogni condivisi si sovrappongono. Sera riconosce una melodia ascoltata a Lyth, mentre Mira trova pagine scritte durante il sonno.","Raccogli i frammenti dei sogni, distingui i ricordi autentici dalle immagini costruite e raggiungi la cattedrale.","I sogni tornano personali e la melodia di Sera rivela una stanza esclusa dalle mappe.","Fili argentati|Campanelli del sonno|Il quaderno di Sera|Le terrazze quiete|La sala dei cuscini|Il ritmo del risveglio"],
["La Forgia delle Costellazioni","Asterforge","Asterforge","Leon e Tarek","Sentinella di meteorite","Fabbro delle Stelle Cadute",23,"Una pioggia di stelle lascia metallo vivo sulle montagne. Leon e Tarek riconoscono la lega della prima lama, ma reagisce alle decisioni di Andrea.","Raccogli le leghe celesti, riattiva le incudini e forgia una lama capace di cambiare forma senza perdere equilibrio.","La nuova lama non appartiene a un solo regno: ogni compagno ha contribuito alla sua forma.","Frammenti stellari|Carbone azzurro|Le note di Leon|Le passerelle della forgia|Le incudini sospese|La forma mutevole"],
["Il Cuore Oltre le Lune","Oltre il Firmamento","Asterion","Tutti i compagni","Eco del Primo","Il Cuore Senza Confini",24,"Oltre le due lune esiste un luogo che conserva le possibilità mai scelte. Il Cuore Senza Confini vuole chiudere ogni futuro in una sola versione di Eldoria.","Riunisci i compagni, supera le quattro prove del Primo e scegli quale futuro lasciare aperto.","Andrea scopre che la forza più grande è permettere agli altri di scegliere.","Le mappe dei compagni|Le ultime provviste|Le parole di Asterion|I ponti del firmamento|Il cerchio delle possibilità|La tecnica senza confini"]

];
const chapters=S.map((r,i)=>({id:i+1,title:r[0],region:r[1],kingdom:r[2],guide:r[3],enemy:r[4],boss:r[5],count:r[6],intro:r[7],mission:r[8],ending:r[9],side:r[10].split("|")}));
const deviceNames=[
 ["Scintilla d'origine","Eco familiare","Primo sigillo"],
 ["Cristallo della bruma","Nodo del ponte","Campana nascosta"],
 ["Quadrante spezzato","Stella di Aster","Meridiana antica"],
 ["Campana del ponte","Rintocco del porto","Accordo maggiore"],
 ["Chiusa del nord","Fonte silenziosa","Cuore delle acque"],
 ["Seme antico","Radice del ricordo","Cuore verde"],
 ["Conduttore spento","Vena del tuono","Nucleo ferreo"],
 ["Vela d'oriente","Vela dell'alto","Occhio del vento"],
 ["Specchio di Sahr","Lente di sabbia","Sole sepolto"],
 ["Tomo perduto","Sigillo dell'inchiostro","Indice del Codice"],
 ["Frammento lunare","Prisma di Valedorn","Orbita d'argento"],
 ["Bussola errante","Rotta delle maree","Faro di Pelagia"],
 ["Trattato spezzato","Nodo dell'alleanza","Sigillo comune"],
 ["Lanterna del ricordo","Fiamma del campanile","Alba sepolta"],
 ["Pietra di cenere","Scaglia sopita","Cuore del cratere"],
 ["Prova della lama","Prova del mana","Prova dell'equilibrio"],
 ["Giuramento scolpito","Memoria di Asterion","Verità del Primo"],
 ["Pilastro dell'alba","Pilastro delle maree","Pilastro dell'ombra"],
 ["Frammento del cielo","Ricordo di Andrea","Nucleo del Vuoto"],
 ["Sigillo della spada","Sigillo dello spirito","Trono delle due lune"],
 ["Diario restaurato","Voce ritrovata","Codice condiviso"],
 ["Boa del ritorno","Bussola del patto","Cuore delle maree"],
 ["Radice d’argento","Pietra del giuramento","Giardino originario"],
 ["Sigillo dell’alba","Risonanza dei regni","Trono condiviso"],
 ["Maschera incrinata","Specchio sincero","Teatro degli Specchi"],
 ["Lente di Caelora","Carta celeste","Costellazione guida"],
 ["Binario riparato","Fischio del convoglio","Stazione ritrovata"],
 ["Nome restituito","Registro aperto","Patto delle Origini"],
 ["Boa inversa","Faro delle due correnti","Marea concorde"],
 ["Campana del sogno","Specchio del risveglio","Coro liberato"],
 ["Incudine celeste","Lega mutevole","Lama delle costellazioni"],
 ["Prova dei compagni","Prova delle possibilità","Cuore senza confini"],
];
chapters.forEach((c,i)=>{c.devices=deviceNames[i];});
if(state.chaptersCompleted.includes(20))state.unlockedChapter=Math.max(Number(state.unlockedChapter)||1,21);
if(state.chaptersCompleted.includes(24))state.unlockedChapter=Math.max(Number(state.unlockedChapter)||1,25);
if(state.chaptersCompleted.includes(28))state.unlockedChapter=Math.max(Number(state.unlockedChapter)||1,29);
const guideDialogue=[["Leon ti parla senza distogliere lo sguardo dalla lama. «La forza inizia da un gesto semplice ripetuto con attenzione».","«Non devi dimostrare nulla a nessuno, Andrea. Impara a proteggere e a scegliere quando fermarti»."],["Sera abbassa la voce. «La nebbia conserva i suoni di chi ha attraversato il ponte. Alcuni non sono mai tornati».","«Non inseguire ogni luce. Cerca quella che resta ferma quando il vento cambia»."],["Mira apre il suo taccuino. «Aster non era una città di guerrieri, ma di osservatori. Il suo segreto è scritto nella meridiana».","«Leggi le ombre come leggeresti una mappa. Il tempo è una parte dell'enigma»."],["Kael indica le campane. «Ogni quartiere ha una nota diversa. Quando una manca, gli altri finiscono per dimenticare il ritmo».","«Ascolta prima di intervenire. Una risposta affrettata può spezzare un accordo»."],["Liora sfiora l'acqua. «La sorgente ricorda ogni promessa fatta sulle sue rive. Il patto non è un ordine: è uno scambio».","«Riaprire le chiuse sarà solo il primo passo. Dovrai restituire fiducia alla gente»."],["Nyra posa un seme nel terreno. «La foresta non dimentica chi ha cura di lei. Ricorda anche chi passa senza ascoltare».","«Il cuore di Sylvar non si trova con una bussola. Ti riconoscerà quando avrai imparato ad attendere»."],["Tarek batte il manico del piccone sulla roccia. «Il tuono segue le vene del minerale, ma qualcuno lo sta forzando».","«Non rompere ciò che non comprendi. Trova prima il punto in cui il flusso perde equilibrio»."],["Eris guarda le nubi sotto il ponte. «Il vento non ha una sola direzione. La torre prova chi sa cambiare rotta».","«Le vele devono essere allineate, non dominate. Fidati del ritmo delle correnti»."],["Samir stende la mappa sulla sabbia. «Le dune spostano i confini. La città sepolta compare solo quando la luce colpisce la lente giusta».","«Segna ogni punto e non affidarti alla memoria. Qui anche il paesaggio cambia idea»."],["Mira sfoglia le pagine rovinate. «Questa biblioteca archivia anche le domande che nessuno ha avuto il coraggio di porre».","«Non cercare una sola versione della storia. Il Codice si ricompone mettendo a confronto le differenze»."],["Ayla indica la luna. «La sua luce non è scomparsa: è stata divisa in riflessi che non combaciano».","«Riallinea l'osservatorio e guarda il cielo senza cercare una risposta già pronta»."],["Neris controlla la bussola. «Le isole seguono correnti che non appaiono sulle carte. Una rotta sicura è una promessa da mantenere».","«La nave non appartiene al capitano. Tutti a bordo devono poter tornare a casa»."],["Kael e Nyra si scambiano uno sguardo. «I regni non si fidano più l'uno dell'altro, ma i sigilli non riconoscono le bandiere».","«Trova le prove e lascia che siano i fatti a parlare. Una nuova alleanza deve essere scelta»."],["Vesper accende una lanterna. «Noctis non è privo di alba. Ha dimenticato come riconoscerla».","«Ogni luce custodisce un ricordo. Riaccendile senza cancellare ciò che le persone hanno vissuto»."],["Rukh osserva il cratere. «Il drago non è il nemico della montagna. Qualcosa lo sta costringendo a respirare cenere».","«Non cercare una vittoria. Trova la causa del dolore e proteggi il sentiero»."],["Leon ed Elena ti accompagnano all'ingresso del santuario. «La prova non riguarda soltanto quanto sei diventato forte».","«Lama, mana e giudizio devono muoversi insieme. Se una parte domina le altre, il sigillo non si aprirà»."],["La memoria di Asterion parla con voce quieta. «Il Primo Spadaccino non lasciò un trono. Lasciò una promessa incompiuta».","«Scopri perché il Fendente Invisibile fu creato. La tecnica è una responsabilità, non un trofeo»."],["Gli alleati si riuniscono nella piazza. «I sette pilastri rispondono a persone diverse, ma nessuno può riaccenderli da solo».","«La capitale ha bisogno di coordinazione. Proteggi i quartieri e lascia che ogni regno faccia la propria parte»."],["La voce del sigillo risuona tra i frammenti. «Il Vuoto si nutre di ricordi lasciati soli».","«Non combattere ciò che sei stato. Ricomponi i legami che ti hanno portato fin qui»."],["Tutti gli alleati ti salutano prima della soglia. «Non sei arrivato fin qui da solo, Andrea».","«Quando le due lune si uniranno, scegli ciò che vuoi lasciare a Eldoria. Il potere non deciderà al posto tuo»."],["Mira dispone i diari sul tavolo. «Non voglio decidere quale ricordo sia vero. Voglio che ogni compagno possa raccontarlo con la propria voce».","Sera aggiunge: «Una cronaca non è completa se chi l'ha vissuta non può riconoscersi nelle sue pagine»."],["Liora osserva la carta delle correnti. «Una rotta sicura non serve se lascia indietro chi vive lontano dai porti».","Neris annuisce: «La bussola indica il nord, non ciò che dobbiamo proteggere. Quello dobbiamo deciderlo insieme»."],["Nyra posa una mano sulla radice d'argento. «La memoria non è una catena: è una radice che nutre ciò che deve ancora crescere».","Rukh ascolta il terreno. «Il drago mi ha insegnato che anche la forza più antica può imparare a custodire»."],["Elena sistema il mantello di Andrea. «Non devi diventare una leggenda per meritare fiducia. Resta capace di ascoltare».","Leon posa la mano sull'elsa. «Questa volta non ti chiedo di essere il più forte. Ti chiedo di ricordare perché hai iniziato»."],["Mira osserva le maschere. «Non tutte le persone nascondono qualcosa: a volte cambiano volto per sentirsi al sicuro».","Samir aggiunge: «Confronta le testimonianze. Una mappa onesta mostra anche le strade che non coincidono»."],["Ayla indica le costellazioni. «Le stelle non sono ferme, ma non per questo mentono».","Eris aggiunge: «Una rotta nuova non cancella quella vecchia. Può aprire un'altra possibilità»."],["Tarek posa una mano sul vecchio binario. «Questa ferrovia fu costruita da persone che non si conoscevano, eppure lavorarono insieme».","Neris controlla il convoglio. «Una via vale quanto la possibilità di tornare indietro in sicurezza»."],["Elena apre il registro. «Un nome non è una proprietà da custodire: è una storia che una persona può scegliere di raccontare».","Leon annuisce: «Il primo giuramento chiedeva che nessuno venisse cancellato»."],["Neris indica il faro inclinato. «Le correnti si sono invertite, ma non hanno dimenticato il loro corso».","Liora aggiunge: «Se ascolti entrambe le rive, troverai un passaggio che nessuna mappa possiede». "],["Sera riconosce la melodia. «Questo sogno non è mio, ma la paura che contiene sì».","Mira annota: «Restituire ogni voce significa anche lasciarle una stanza tutta sua». "],["Leon osserva il metallo celeste. «Una lama non deve imporre una forma a chi la impugna».","Tarek aggiunge: «La lega migliore si adatta senza perdere la propria resistenza». "],["Asterion parla attraverso le stelle. «Hai cercato la forza per proteggere. Ora lascia che anche gli altri scelgano cosa proteggere».","I compagni si dispongono attorno al sigillo: «Questa prova non appartiene a uno solo». "]];
const bossIntros=[
 "Una scintilla si raccoglie sopra l'altare. Il Custode della Nebbia emerge dal velo e cerca di proteggere il cristallo che lo tiene legato al bosco.",
 "Il Custode della Nebbia compare tra i tronchi. La sua forma cambia con ogni folata, come se il sentiero stesso avesse preso vita.",
 "Il Guardiano della Meridiana si solleva dalla pietra. Le sue ombre si muovono in ritardo rispetto al corpo.",
 "L'Araldo delle Campane scende dal campanile. Ogni suo movimento fa vibrare l'aria con una nota dissonante.",
 "La Sentinella dell'Abisso Chiaro emerge dai canali. L'acqua si raccoglie attorno a lei come uno scudo.",
 "Il Cuore di Radice si anima. Le radici si intrecciano in una figura che protegge il seme più antico.",
 "Il Colosso del Fulmine si accende nel tunnel. Le rune sul suo corpo assorbono l'energia della miniera.",
 "Il Falco delle Quattro Vele apre le ali sopra la torre. Le correnti girano attorno al suo corpo come lame d'aria.",
 "Il Miraggio del Sole si separa dal riflesso della lente. La sua forma scintilla come vetro sotto il sole.",
 "Il Bibliotecario Senza Volto chiude il tomo. Le pagine si sollevano e formano un cerchio attorno all'archivio.",
 "Il Riflesso della Luna scende dall'osservatorio. Due immagini si sovrappongono, ma solo una proietta un'ombra.",
 "Il Leviatano delle Nebbie emerge tra le isole. Le correnti si fermano per un istante attorno alla sua sagoma.",
 "Il Maestro delle Catene stringe i trattati spezzati. Le catene si tendono tra i pilastri del confine.",
 "Il Cavaliere dell'Alba Perduta attraversa la piazza. La sua lanterna è spenta, ma conserva una luce che non riconosci.",
 "Il Drago delle Ceneri apre gli occhi nel cratere. La montagna pulsa sotto le sue zampe.",
 "Il Maestro delle Tre Lame compare nel cortile. Tre spade ruotano intorno a lui, ognuna legata a una disciplina.",
 "L'Ombra di Asterion si stacca dalla parete del tempio. La sua lama non cerca un avversario: cerca una risposta.",
 "L'Araldo dell'Eclissi si manifesta sopra la capitale. Le ombre dei sette regni si raccolgono dietro di lui.",
 "Il Vuoto Insonne assume una forma davanti alla soglia astrale. I ricordi che hai ricomposto tremano attorno al suo nucleo.",
 "L'Eclissi Vivente appare tra le due lune. I venti sigilli brillano, pronti a sostenere la scelta finale di Andrea.",
 "Il Custode delle Cronache si forma da pagine e voci discordanti. Non vuole distruggere la memoria: vuole imporre una sola versione del passato.",
 "L'Abissarca delle Correnti emerge dove due maree si scontrano. Ogni suo movimento altera il terreno e divide il campo in correnti opposte.",
 "Il Colosso della Memoria si solleva tra le radici. Le sue corazze custodiscono ricordi antichi e cambiano ritmo a ogni fase dello scontro.",
 "Il Sovrano Senza Nome appare tra le due lune. Non cerca un regno: vuole cancellare ogni scelta diversa dalla propria.",

 "La Maestra delle Maschere cambia volto a ogni passo. Le immagini rivelano ricordi che non appartengono a nessuno dei presenti.",
 "Il Cartografo del Firmamento dispiega una volta stellata. Le costellazioni si muovono come mappe vive.",
 "La Locomotiva del Vuoto avanza senza binari visibili. Il suo fischio richiama echi delle stazioni liberate.",
 "Il Notaio Eterno emerge dal registro originario. Le sue pagine cercano di assegnare a ogni persona un nome deciso da altri.",
 "La Regina delle Maree Inverse ruota il faro capovolto. Il mare si solleva in archi e le correnti diventano sentieri instabili.",
 "La Direttrice del Coro Onirico apre le ali di carta. Ogni nota crea una copia di un ricordo, ma solo una segue il ritmo autentico.",
 "Il Fabbro delle Stelle Cadute batte il martello e cambia la propria corazza. Ogni colpo trasforma il terreno in una nuova lega.",
 "Il Cuore Senza Confini appare tra le due lune. Otto possibilità si accendono intorno a lui, ma tenta di lasciarne vivere una sola."
];
chapters.forEach((c,i)=>{
 c.guideDialogue=guideDialogue[i];
 c.bossIntro=bossIntros[i];
 c.deviceScenes=c.devices.map((name,j)=>"Le incisioni di "+name+" si accendono. Un ricordo di "+c.region+" attraversa il marchio: "+(j===0?"il primo legame viene riconosciuto":j===1?"la memoria del luogo viene riallineata":"il cuore del sigillo ritrova il proprio ritmo")+".");
});
const types=[
 {type:"hunt",label:"CACCIA",desc:"Sconfiggi {n} avversari nella regione.",target:4},
 {type:"gather",label:"RACCOLTA",desc:"Raccogli {n} materiali dai punti luminosi.",target:4},
 {type:"talk",label:"LEGAMI",desc:"Parla con la guida della regione.",target:1},
 {type:"explore",label:"ESPLORAZIONE",desc:"Raggiungi tre punti segnati nella regione.",target:3},
 {type:"craft",label:"ARTIGIANATO",desc:"Raccogli risorse e crea un oggetto al campo.",target:1},
 {type:"technique",label:"ALLENAMENTO",desc:"Usa una tecnica in combattimento {n} volte.",target:6}
];
const colors=["rgba(87,130,159,.14)","rgba(107,121,165,.16)","rgba(146,116,91,.16)","rgba(128,93,136,.17)","rgba(48,126,150,.16)","rgba(66,125,94,.16)","rgba(160,115,73,.18)","rgba(90,143,169,.16)","rgba(182,143,80,.15)","rgba(91,91,144,.17)","rgba(157,157,191,.16)","rgba(51,131,144,.17)","rgba(151,87,83,.16)","rgba(53,61,103,.2)","rgba(160,87,57,.16)","rgba(109,120,165,.17)","rgba(116,93,154,.18)","rgba(152,92,122,.18)","rgba(102,96,164,.19)","rgba(207,179,128,.18)"];
const regionalThemes=[
 [392,494,587,494,440,587,659,587,392,494,587,784,659,587,494,440],
 [440,523,659,523,494,659,698,659,440,523,659,880,698,659,523,494],
 [330,392,494,392,370,494,523,494,330,392,494,659,523,494,392,370],
 [349,440,523,440,415,523,587,523,349,440,523,698,587,523,440,415],
 [294,370,440,370,349,440,494,440,294,370,440,587,494,440,370,349],
 [415,523,622,523,466,622,698,622,415,523,622,831,698,622,523,466],
 [370,466,554,466,440,554,622,554,370,466,554,740,622,554,466,440]
];
const chapterSkills=[
 "Scintilla arcana","Passo nella Nebbia","Lettura della Meridiana","Risonanza delle Campane",
 "Marea Curativa","Radice di Sylvar","Pelle di Bronzacava","Scatto del Vento",
 "Lente Solare","Memoria Arcana","Velo Lunare","Corrente di Pelagia",
 "Patto dei Sette","Lanterna dell'Alba","Respiro delle Ceneri","Equilibrio delle Tre Lame",
 "Giuramento di Asterion","Sincronia dei Sigilli","Fendente Invisibile","Rebirth: Unione dei Sigilli",
 "Eco dei Compagni","Patto delle Maree","Radice del Primo","Fendente dell’Alba","Velo delle Maschere","Astrolabio Vivente","Scatto del Convoglio","Giuramento dei Nomi","Marea Inversa","Sogno Lucido","Lama delle Costellazioni","Rebirth: Cuore Senza Confini"
];
const palettes=[
{ground1:"#284b46",ground2:"#315b4b",grass:"#426c56",path:"#897455",treeDark:"#244a45",tree:"#376c59",treeLight:"#59846b",enemy:"#5c9db1",enemyLight:"#a9e9ea"},
{ground1:"#293e57",ground2:"#38536b",grass:"#54748a",path:"#9c8468",treeDark:"#263b50",tree:"#385e70",treeLight:"#6f91a0",enemy:"#8d9fc6",enemyLight:"#c9d8ef"},
{ground1:"#4b463d",ground2:"#5b5345",grass:"#756a55",path:"#ad9671",treeDark:"#3d3c3a",tree:"#6a5947",treeLight:"#9d8865",enemy:"#8d8a9e",enemyLight:"#d6d1df"},
{ground1:"#44384e",ground2:"#57425e",grass:"#715a76",path:"#9d816b",treeDark:"#352c41",tree:"#5a4567",treeLight:"#91739b",enemy:"#ae7dba",enemyLight:"#e1b5e7"},
{ground1:"#244b60",ground2:"#32627a",grass:"#4b8596",path:"#ad9a79",treeDark:"#203f52",tree:"#32677a",treeLight:"#6ba2af",enemy:"#4aa8bc",enemyLight:"#b0edf0"},
{ground1:"#26483c",ground2:"#35634c",grass:"#578365",path:"#a28b62",treeDark:"#203b30",tree:"#34634a",treeLight:"#78a77d",enemy:"#6d9876",enemyLight:"#c5e1a9"},
{ground1:"#55483d",ground2:"#6d5845",grass:"#8b6a4d",path:"#b09a77",treeDark:"#42372f",tree:"#70533b",treeLight:"#aa8052",enemy:"#a87d59",enemyLight:"#e7c394"},
{ground1:"#345469",ground2:"#456c82",grass:"#638da0",path:"#a79a77",treeDark:"#2d475b",tree:"#456b7a",treeLight:"#7da7ae",enemy:"#82bfd0",enemyLight:"#d8f6f0"},
{ground1:"#65503b",ground2:"#806546",grass:"#a08456",path:"#c6a678",treeDark:"#473b32",tree:"#72563b",treeLight:"#b69a66",enemy:"#d09d5b",enemyLight:"#f6d79a"},
{ground1:"#3f3d62",ground2:"#52517a",grass:"#73709a",path:"#a09281",treeDark:"#32314f",tree:"#514e77",treeLight:"#8783ae",enemy:"#8580c7",enemyLight:"#d0cafa"},
{ground1:"#56576d",ground2:"#6c6d83",grass:"#9696a7",path:"#b2a48e",treeDark:"#414459",tree:"#666b84",treeLight:"#a5abc0",enemy:"#9b9db9",enemyLight:"#e1e2f4"},
{ground1:"#255166",ground2:"#347186",grass:"#5596a2",path:"#b3a17a",treeDark:"#1f4257",tree:"#2f6d7f",treeLight:"#77b5bb",enemy:"#55b9c9",enemyLight:"#cff9ed"},
{ground1:"#593d42",ground2:"#734b4b",grass:"#91625a",path:"#b69a78",treeDark:"#452f39",tree:"#74454a",treeLight:"#a56b65",enemy:"#b66b71",enemyLight:"#f2c0a5"},
{ground1:"#282e4c",ground2:"#353d61",grass:"#545b82",path:"#8e806f",treeDark:"#20253c",tree:"#3f456a",treeLight:"#777da3",enemy:"#676caa",enemyLight:"#bfc8ee"},
{ground1:"#5d382e",ground2:"#784a35",grass:"#9a6340",path:"#b28a5c",treeDark:"#472b2a",tree:"#74412f",treeLight:"#b46c42",enemy:"#c66c4e",enemyLight:"#f6c184"},
{ground1:"#46506c",ground2:"#5d6682",grass:"#7c86a3",path:"#9d927d",treeDark:"#333c55",tree:"#5c6585",treeLight:"#929cb7",enemy:"#929bd0",enemyLight:"#d8e2ff"},
{ground1:"#40334f",ground2:"#584369",grass:"#785c8e",path:"#a18b79",treeDark:"#30283f",tree:"#59436d",treeLight:"#9677a9",enemy:"#a487d5",enemyLight:"#e0cafa"},
{ground1:"#52374d",ground2:"#6a4962",grass:"#8e6682",path:"#b09a85",treeDark:"#3d2c40",tree:"#6d4669",treeLight:"#a5759c",enemy:"#bf7eaa",enemyLight:"#f4c5dc"},
{ground1:"#37365e",ground2:"#4a4778",grass:"#6d68a2",path:"#9890a5",treeDark:"#292847",tree:"#494771",treeLight:"#8984bb",enemy:"#8d7bd1",enemyLight:"#ded0ff"},
{ground1:"#67553d",ground2:"#89734d",grass:"#b39b67",path:"#c7b28b",treeDark:"#4b4234",tree:"#837047",treeLight:"#c1a875",enemy:"#c59b5e",enemyLight:"#fff0c1"}
 ,
{ground1:"#24445a",ground2:"#2f6072",grass:"#4b8790",path:"#b5a17e",treeDark:"#1d394e",tree:"#326477",treeLight:"#79b7bd",enemy:"#5bb6c5",enemyLight:"#d1fbf3"},
{ground1:"#3b3557",ground2:"#51466f",grass:"#776b92",path:"#a9959b",treeDark:"#2d2944",tree:"#594d76",treeLight:"#9b8cb2",enemy:"#a38bd2",enemyLight:"#eadcff"},
{ground1:"#4b3b35",ground2:"#6b5140",grass:"#8c7050",path:"#c1a477",treeDark:"#382d2a",tree:"#70503c",treeLight:"#b58c5d",enemy:"#cf9a62",enemyLight:"#f7d8a1"},
{ground1:"#292d50",ground2:"#3d4774",grass:"#5b6797",path:"#9e94b4",treeDark:"#20233d",tree:"#454d7a",treeLight:"#888ec1",enemy:"#a18be0",enemyLight:"#e7ddff"}
];
while(palettes.length<32)palettes.push({...palettes[palettes.length%24]});
palettes.forEach((p,i)=>{p.bossScale=1.65+(i%3)*.18;p.accent=p.enemyLight;});
palettes.forEach((p,i)=>{p.bossScale=1.65+(i%3)*.18;p.accent=p.enemyLight;});

let current=Math.max(1,Math.min(32,Number(state.campaignChapter)||1)),mainKills=0,mainReady=false,bossSpawned=false,nodes=[],mainDevices=[],normalCleared=false,waveNo=1,waveSize=0,visited=new Set(),guideTalked=false,saveClock=0,panel="missions",narrative=null,dungeonSystem=null,worldMaps=null;
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function ch(){return chapters[current-1];}
function getPalette(){return palettes[current-1]||palettes[0];}
function onNewGame(){current=1;mainKills=0;mainReady=false;bossSpawned=false;nodes=[];mainDevices=[];normalCleared=false;waveNo=1;waveSize=0;visited=new Set();guideTalked=false;if(dungeonSystem)dungeonSystem.reset();if(narrative)narrative.onNewGame();}
function sideId(c,i){return "c"+c+"-s"+(i+1);}
function quests(c){
 const region=chapters[c-1];
 const coreQuests=region.side.map((name,i)=>{
  const descriptions=[
   "Dai la caccia a "+region.enemy+" nei pressi di "+region.region+". Il bosco e i sentieri hanno bisogno di tranquillità.",
   "Raccogli quattro materiali luminosi a "+region.region+" e riportali al campo artigianale.",
   "Parla con "+region.guide+" e scopri quale ricordo lega la guida al sigillo della regione.",
   "Esplora tre punti nascosti di "+region.region+" e registra ciò che trovi nel diario.",
   "Prepara un oggetto da spedizione usando tre materiali trovati nella regione.",
   "Esercitati con spada, magia e scatto per affinare il controllo durante il viaggio."
  ];
  return {id:sideId(c,i),chapter:c,name,type:types[i].type,label:types[i].label,desc:descriptions[i],target:types[i].target,reward:40+c*3+i*5,kind:"side"};
 });
 return coreQuests.concat(narrative?narrative.extraQuests(c):[]);
}
function save(){
 state.settings=state.settings||defaults;
 if(current>1||state.chaptersCompleted.includes(1)){
  state.campaignMainKills=mainKills;state.campaignMainReady=mainReady;state.campaignBossSpawned=bossSpawned;
  state.campaignNodes=nodes.map(n=>Object.assign({},n));state.campaignDevices=mainDevices.map(n=>Object.assign({},n));state.campaignNormalCleared=normalCleared;state.campaignWaveNo=waveNo;
  state.campaignVisited=[...visited];state.campaignGuideTalked=guideTalked;
  state.campaignEnemies=core.enemies.map(e=>({x:e.x,y:e.y,hp:e.hp,max:e.max,alive:e.alive,cool:e.cool,phase:e.phase,flash:e.flash,kind:e.kind,isBoss:e.isBoss,name:e.name,speed:e.speed,touchDamage:e.touchDamage,attackInterval:e.attackInterval,alertRange:e.alertRange,contactRange:e.contactRange,pattern:e.pattern,specialTimer:e.specialTimer,phaseTwo:e.phaseTwo}));
 }
 core.saveState(false);
}
function active(qid){return state.activeSideQuests.find(q=>q.id===qid);}
function progress(type,n=1){
 state.activeSideQuests.forEach(q=>{if(q.chapter===current&&q.type===type&&!q.done){q.progress=Math.min(q.target,q.progress+n);if(q.progress>=q.target)completeSide(q);}});
 refresh();
}
function slotForItem(item){
 const name=String(item).toLowerCase();
 if(name.includes("lama")||name.includes("spada")||name.includes("arma"))return "weapon";
 if(name.includes("armatura")||name.includes("abiti")||name.includes("corazza"))return "armor";
 return "accessory";
}
function equipItem(index){
 const item=state.inventory[Number(index)];if(!item)return;
 const slot=slotForItem(item);
 state.equipment=state.equipment||{weapon:"Spada da allenamento",armor:"Abiti da viaggio",accessory:"Marchio del Primo"};
 state.equipmentStats=state.equipmentStats||{attack:0,defense:0,magic:0};
 const tier=Math.min(32,Math.max(current,Math.floor(Number(index)/3)+1));
 state.equipment[slot]=item;
 if(slot==="weapon")state.equipmentStats.attack=4+tier*2;
 if(slot==="armor")state.equipmentStats.defense=Math.min(.35,.05+tier*.012);
 if(slot==="accessory")state.equipmentStats.magic=4+tier*2;
 save();render("inventory");core.toast(item+" equipaggiato.");
}
function completeSide(q){
 if(q.done)return;q.done=true;
 if(!state.sideCompleted.includes(q.id))state.sideCompleted.push(q.id);
 state.coins=(state.coins||0)+45+current*4;state.inventory.push("Ricompensa · "+q.name);
 core.gainXP(q.reward);core.logEvent("Missione secondaria completata: "+q.name+".");
 core.toast("Missione completata: "+q.name+" · ricompensa ottenuta");
 state.activeSideQuests=state.activeSideQuests.filter(a=>a.id!==q.id);
 if(q.kind==="companion"&&narrative&&narrative.onQuestComplete)narrative.onQuestComplete(q);
 save();refresh();
}
function acceptSide(id){
 const q=quests(current).find(x=>x.id===id);
 if(!q||state.sideCompleted.includes(id)||active(id))return;
 if(q.type==="explore")visited=new Set();
 if(q.type==="gather")nodes.forEach(n=>{n.active=true;});
 if(q.type==="hunt"&&!core.enemies.some(e=>e.alive)){
  const bonus=makeEnemies(2);
  bonus.forEach((e,i)=>{e.x=500+i*110;e.y=430;e.hp=28+current*2;e.max=e.hp;e.isSideQuest=true;e.name="Cercatore errante";});
  core.enemies.push(...bonus);
 }
 state.activeSideQuests.push(Object.assign({progress:0,done:false},q));save();render("missions");
 core.toast("Missione accettata: "+q.name);
}
function damageMultiplier(){return state.settings.difficulty==="story"?.55:state.settings.difficulty==="hard"?1.45:1;}
function onContinueGame(){
 current=Math.max(1,Math.min(32,Number(state.campaignChapter)||1));
 if((current>1&&!state.chaptersCompleted.includes(current))||(current===1&&state.chaptersCompleted.includes(1))){
  mainKills=Number(state.campaignMainKills)||0;mainReady=!!state.campaignMainReady;bossSpawned=!!state.campaignBossSpawned;
  normalCleared=!!state.campaignNormalCleared;waveNo=Number(state.campaignWaveNo)||1;waveSize=Math.ceil(ch().count/3);
  nodes=Array.isArray(state.campaignNodes)?state.campaignNodes.map(n=>Object.assign({},n)):[[430,330,"erbe"],[610,555,"minerale"],[865,330,"legno"],[1000,560,"cristalli"]].map((p,i)=>({x:p[0],y:p[1],kind:p[2],active:true,id:i}));
  mainDevices=Array.isArray(state.campaignDevices)?state.campaignDevices.map(n=>Object.assign({},n)):[];
  visited=new Set(state.campaignVisited||[]);guideTalked=!!state.campaignGuideTalked;
  const restored=Array.isArray(state.campaignEnemies)?state.campaignEnemies.map(e=>Object.assign({},e,e.isBoss?{pattern:e.pattern??(current%3),specialTimer:e.specialTimer??2.2,speed:e.speed??(16+(current%4)*2),touchDamage:e.touchDamage??(10+Math.floor(current/3)),attackInterval:e.attackInterval??1.2}:{})):[];
  core.enemies.splice(0,core.enemies.length,...(restored.length?restored:makeEnemies(normalCleared?0:waveSize)));
  if(normalCleared&&!bossSpawned&&mainDevices.length&&mainDevices.every(d=>!d.active))spawnBoss();
  $("questText").textContent=getCurrentMission();$("questShort").textContent="CAPITOLO "+String(current).padStart(2,"0")+" · "+ch().title.toUpperCase();
  $("location").textContent=ch().region.toUpperCase();$("areaLabel").textContent=ch().region.toUpperCase();
  refresh();
  if(narrative)narrative.onResume(current,mainReady);
 }else if(state.chaptersCompleted.includes(current)){open("chapters");}
}
function makeEnemies(n){
 const a=[];for(let i=0;i<n;i++){const row=Math.floor(i/5),col=i%5,hp=60+current*5;
 a.push({x:330+col*175,y:Math.min(690,350+row*115+(col%2)*24),hp,max:hp,alive:true,cool:0,phase:i+waveNo,flash:0,kind:"normal",name:ch().enemy,
  speed:22+(current%5)*3+(waveNo-1)*3,touchDamage:6+Math.floor(current/4),attackInterval:1.15-(current%4)*.06,alertRange:190+(current%3)*25});
 }
 return a;
}
function spawnBoss(){
 const hp=220+current*22;
 core.enemies.splice(0,core.enemies.length,{x:1085,y:460,hp,max:hp,alive:true,cool:0,phase:2,flash:0,kind:"boss",isBoss:true,name:ch().boss,
  speed:16+(current%4)*2,touchDamage:10+Math.floor(current/3),attackInterval:1.45-(current%3)*.08,alertRange:310,contactRange:46,pattern:(current+2)%8,bossArchetype:(current+2)%8,specialTimer:2.2});
 bossSpawned=true;mainReady=false;core.toast("Custode apparso: "+ch().boss+".");
 core.showDialogue([ch().bossIntro,"Osserva il suo schema: ogni custode ha un ritmo e una seconda fase differenti."],"NARRATORE",()=>core.playCinematic?.({title:ch().boss,subtitle:"BOSS DEL CAPITOLO "+String(current).padStart(2,"0"),style:(current+2)%8}));
}
function getCurrentMission(){
 const v=narrative&&narrative.chapterVariant?narrative.chapterVariant(current):null;
 return v&&v.mission?v.mission:ch().mission;
}
function startChapter(id){
 const n=Number(id);
 if(!Number.isInteger(n)||n<1||n>32||n>Number(state.unlockedChapter||1)||(n===1&&!state.chaptersCompleted.includes(1)))return;
 current=n;state.campaignChapter=n;state.map="forest";state.quest=7;
 mainKills=0;mainReady=false;bossSpawned=false;normalCleared=false;waveNo=1;waveSize=Math.ceil(ch().count/3);mainDevices=[];guideTalked=false;visited=new Set();
 nodes=[[430,330,"erbe"],[610,555,"minerale"],[865,330,"legno"],[1000,560,"cristalli"]].map((p,i)=>({x:p[0],y:p[1],kind:p[2],active:true,id:i}));
 core.changeMap("forest",true);core.hero.x=90;core.hero.y=465;core.hero.face=1;
 core.enemies.splice(0,core.enemies.length,...makeEnemies(waveSize));
 core.projectiles.splice(0);core.setMode("game");$("endScreen").hidden=true;$("startScreen").hidden=true;
 $("location").textContent=ch().region.toUpperCase();$("areaLabel").textContent=ch().region.toUpperCase();
 const variant=narrative&&narrative.chapterVariant?narrative.chapterVariant(n):null;
 const mission=variant&&variant.mission?variant.mission:ch().mission;
 const intro=variant&&variant.intro?variant.intro:ch().intro;
 $("questText").textContent=mission;$("questShort").textContent="CAPITOLO "+String(n).padStart(2,"0")+" · "+ch().title.toUpperCase();
 const echo=narrative?narrative.chapterEcho(n):[];
 core.showDialogue([intro,...echo,"Il tuo obiettivo: "+mission],ch().guide,()=>{if(narrative)narrative.onChapterStart(n);});
 core.updateUI();save();render("missions");
}
function onChapterOneComplete(){
 current=1;mainKills=0;mainReady=false;bossSpawned=false;nodes=[];visited=new Set();guideTalked=false;
 state.companions=state.companions||[];
 ["Leon","Elena","Sera"].forEach(name=>{if(!state.companions.includes(name))state.companions.push(name);});
 if(!state.chaptersCompleted.includes(1))state.chaptersCompleted.push(1);
 state.unlockedChapter=Math.max(2,Number(state.unlockedChapter)||1);state.campaignChapter=1;save();refresh();
 $("questText").textContent="Capitolo I completato · scegli il prossimo viaggio";
 $("endScreen").hidden=true;core.setMode("game");
 if(narrative)narrative.onPrologueComplete();
}
function finishChapter(){
 const finished=ch(),firstClear=!state.chaptersCompleted.includes(finished.id);
 if(firstClear){
  state.chaptersCompleted.push(finished.id);
  state.unlockedChapter=Math.max(Number(state.unlockedChapter)||1,Math.min(32,finished.id+1));
  state.coins=(state.coins||0)+100+finished.id*10;
  state.inventory.push("Reliquia · "+finished.region);
  state.equipment=state.equipment||{weapon:"Spada da allenamento",armor:"Abiti da viaggio",accessory:"Marchio del Primo"};
  const slot=["weapon","armor","accessory"][(finished.id-1)%3];
  const gearLabel={weapon:"Lama",armor:"Armatura",accessory:"Talismano"}[slot]+" di "+finished.region;
  state.equipment[slot]=gearLabel;state.inventory.push(gearLabel);
  state.companions=state.companions||[];
  if(finished.guide!=="Tutti gli alleati"&&!state.companions.includes(finished.guide))state.companions.push(finished.guide);
  state.skill=state.skill||[];
  const unlockedSkill=chapterSkills[finished.id-1];
  if(unlockedSkill&&!state.skill.includes(unlockedSkill))state.skill.push(unlockedSkill);
  state.maxHp+=8;state.maxMp+=5;state.hp=state.maxHp;state.mp=state.maxMp;
  if(finished.id===19)state.skill=state.skill.filter(x=>x!=="Fendente Invisibile · bloccato");
  core.logEvent("Capitolo "+finished.id+" completato: "+finished.title+".");
  core.gainXP(90+finished.id*4);core.updateUI();save();
 }else{
  core.toast("Capitolo già completato: nessuna ricompensa aggiuntiva.");
 }
 const last=finished.id===32;
 const chapterEnding=narrative?narrative.getChapterEnding(finished):finished.ending;
 const unlockedSkill=chapterSkills[finished.id-1];
 const skillLine=!firstClear?"Hai già ottenuto la ricompensa di questo capitolo. Puoi continuare a esplorare e completare le attività ancora disponibili.":finished.id===19?"Il marchio si apre come una linea di luce. Hai appreso il Fendente Invisibile: premi X per usarlo, consuma 40 MP e ha una ricarica.":"Nuova tecnica appresa: "+unlockedSkill+".";
 core.showDialogue([chapterEnding,skillLine,last?"Hai completato la storia principale. Le missioni secondarie non svolte restano disponibili.":"Il capitolo successivo è ora disponibile nel registro dei viaggi."],"NARRATORE",()=>{
   core.setMode(last?"ending":"game");
   if(last){
    const endingCard=$("endScreen");endingCard.hidden=false;
    if(endingCard.querySelector){
     const over=endingCard.querySelector(".overline"),title=endingCard.querySelector("h2"),copy=endingCard.querySelector(".intro-copy");
     if(over)over.textContent="CAPITOLO XXXII · EPILOGO";
     if(title)title.textContent="Le tue scelte\nEldoria";
     if(copy)copy.textContent=chapterEnding;
    }
   }
   render("chapters");$("campaignPanel").hidden=false;
 });
}
function onEnemyDefeated(enemy){
 if(window.EclissiItems)window.EclissiItems.onEnemyDefeated(enemy);
 if(dungeonSystem&&dungeonSystem.active&&dungeonSystem.onEnemyDefeated(enemy))return;
 if(worldMaps&&worldMaps.active&&worldMaps.onEnemyDefeated(enemy))return;
 if(current<=1&&!state.chaptersCompleted.includes(1))return;
 if(enemy&&enemy.isSideQuest){progress("hunt",1);save();return;}
 if(enemy&&enemy.isBoss){mainReady=true;core.toast("Sigillo scoperto. Raggiungi l'altare e premi E.");}
 else{
  mainKills++;progress("hunt",1);
  if(core.enemies.every(e=>!e.alive)&&!normalCleared){
   if(waveNo<3){
    waveNo++;core.enemies.splice(0,core.enemies.length,...makeEnemies(waveSize));
    core.showDialogue(["Una nuova ondata di "+ch().enemy+" si avvicina. Resta in guardia.","Ondata "+waveNo+" di 3."],"NARRATORE");
   }else{
    normalCleared=true;
    mainDevices=[[440,310,ch().devices[0]],[790,565,ch().devices[1]],[1010,270,ch().devices[2]]].map((p,i)=>({x:p[0],y:p[1],name:p[2],active:true,id:i}));
    core.showDialogue(["La zona è libera dagli avversari. Tre dispositivi antichi si sono attivati nella regione.","Raggiungili e premi E per riallineare il sigillo."],"NARRATORE");
   }
  }else if(!normalCleared)core.toast("Progresso trama: "+mainKills+"/"+ch().count);
 }
 save();
}
function drawWorldOverlay(cameraX,cameraY){
 if(worldMaps&&worldMaps.active){worldMaps.draw(cameraX,cameraY);return;}
 if(dungeonSystem&&dungeonSystem.active){dungeonSystem.draw(cameraX,cameraY);return;}
 if((current<=1&&!state.chaptersCompleted.includes(1))||state.map!=="forest")return;
 const ctx=$("gameCanvas").getContext("2d");
 ctx.fillStyle=colors[current-1]||"rgba(100,100,140,.12)";ctx.fillRect(cameraX,cameraY,960,540);
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
 function label(x,y,t,color){ctx.fillStyle=color||"#f7e6bd";ctx.font="10px Courier New";ctx.textAlign="center";ctx.fillText(t,x,y);}
 rect(275,443,18,19,"#29334b");rect(280,429,9,13,"#e1b990");rect(277,425,15,7,"#423449");rect(281,446,4,8,"#d4b8e4");
 label(284,418,ch().guide.toUpperCase().slice(0,22));
 rect(790,463,30,7,"#4d3b39");rect(802,443,7,22,"#76513e");rect(794,440,23,5,"#b68a65");rect(801,430,8,12,"#f4a65e");label(806,420,"CAMPO");
 nodes.forEach(n=>{if(!n.active)return;const p={erbe:"#80ca8a",minerale:"#9faab8",legno:"#c39160",cristalli:"#8bd9ed"};rect(n.x-7,n.y-9,14,14,p[n.kind]);rect(n.x-3,n.y-14,6,6,"#eff4dc");label(n.x,n.y-20,n.kind.toUpperCase());});
 mainDevices.forEach(d=>{if(!d.active)return;rect(d.x-12,d.y-28,24,44,"#30354b");rect(d.x-6,d.y-36,12,10,"#a98bd9");rect(d.x-3,d.y-19,6,22,"#d4c5f1");rect(d.x-17,d.y+13,34,6,"#9d8767");label(d.x,d.y-44,d.name.toUpperCase().slice(0,18),"#f4dda9");});
 rect(1097,325,27,42,"#30354b");rect(1106,311,9,16,"#ae8bdf");rect(1097,331,27,5,"#e0ca91");label(1110,300,mainReady?"SIGILLO PRONTO":"SIGILLO");
 label(cameraX+480,cameraY+34,"CAPITOLO "+String(current).padStart(2,"0")+" · "+ch().title.toUpperCase(),"#f3d9a0");
 if(core.enemies.some(e=>e.isBoss&&e.alive)){label(1085,370,ch().boss,"#f2d89d");ctx.strokeStyle="#d2a7f1";ctx.lineWidth=2;ctx.strokeRect(1055,380,60,55);}
 // Pixel landmark unique to the current chapter.
 const lx=690,ly=260,pal=getPalette();
 switch(current){
  case 2: rect(lx,ly-75,12,95,"#5b839c");rect(lx-16,ly-37,44,58,"#8ac8d0");rect(lx+4,ly-90,5,20,"#c4f1ef");break;
  case 3: rect(lx-28,ly-58,15,100,"#827b72");rect(lx+18,ly-75,16,117,"#aaa08d");rect(lx-35,ly-63,30,7,"#d1c5a6");rect(lx+12,ly-80,28,8,"#d1c5a6");break;
  case 4: rect(lx-18,ly-70,36,110,"#6b526d");rect(lx-28,ly-80,56,12,"#c7a86f");rect(lx-7,ly-44,14,22,"#e3c77f");rect(lx-3,ly-22,6,12,"#f5e1a1");break;
  case 5: rect(lx-36,ly-6,75,12,"#6b9ca4");rect(lx-30,ly+8,60,32,"#4b7f91");rect(lx-12,ly-54,24,48,"#7fcbd0");rect(lx-4,ly-64,8,15,"#d5f3e5");break;
  case 6: rect(lx-8,ly-98,18,140,"#5a493a");rect(lx-58,ly-94,120,28,"#477c5c");rect(lx-38,ly-122,82,32,"#5d9867");rect(lx-17,ly-139,45,24,"#80b77b");break;
  case 7: rect(lx-48,ly+17,115,5,"#967d5d");rect(lx-48,ly+33,115,5,"#967d5d");rect(lx-35,ly+6,10,26,"#c0a26f");rect(lx+42,ly+6,10,26,"#c0a26f");rect(lx-5,ly-18,45,22,"#98704e");rect(lx+2,ly-25,30,8,"#d9b677");break;
  case 8: rect(lx-5,ly-90,10,135,"#7d9bac");rect(lx-48,ly-74,96,7,"#b7d5de");rect(lx-44,ly-80,14,24,"#98c9d4");rect(lx+30,ly-80,14,24,"#98c9d4");rect(lx-2,ly-100,4,18,"#ecdfb0");break;
  case 9: rect(lx-45,ly-27,90,54,"#a38e6b");rect(lx-32,ly-54,64,28,"#c1a977");rect(lx-9,ly-90,18,35,"#e5c27b");rect(lx-4,ly-98,8,8,"#fff0b4");break;
  case 10: rect(lx-58,ly-62,22,105,"#6e5470");rect(lx-24,ly-62,22,105,"#6e5470");rect(lx+10,ly-62,22,105,"#6e5470");rect(lx-65,ly-70,86,8,"#b79a75");rect(lx-52,ly-38,12,5,"#d3b87c");rect(lx-18,ly-38,12,5,"#d3b87c");break;
  case 11: rect(lx-9,ly-95,18,137,"#7980a4");rect(lx-30,ly-55,60,10,"#b6b8cf");rect(lx-22,ly-84,45,8,"#a9afd3");rect(lx-3,ly-111,6,17,"#e5e0ff");break;
  case 12: rect(lx-5,ly-90,10,132,"#8a6e53");rect(lx-54,ly-65,100,55,"#a66e5e");rect(lx-38,ly-55,68,33,"#d0a079");rect(lx-2,ly-115,4,30,"#e5d6b1");break;
  case 13: rect(lx-62,ly-42,124,80,"#665d61");rect(lx-40,ly-72,12,112,"#ad8e6d");rect(lx+28,ly-72,12,112,"#ad8e6d");rect(lx-36,ly-66,80,25,"#b66f68");rect(lx-8,ly-59,16,12,"#e1c28e");break;
  case 14: rect(lx-48,ly-50,98,90,"#34314d");rect(lx-34,ly-83,13,35,"#d8ae79");rect(lx+21,ly-83,13,35,"#d8ae79");rect(lx-30,ly-48,60,12,"#a88fd1");rect(lx-3,ly-32,6,28,"#e6bb82");break;
  case 15: rect(lx-58,ly-5,116,48,"#4e3435");rect(lx-42,ly-48,84,47,"#75433c");rect(lx-24,ly-77,48,32,"#a85e42");rect(lx-8,ly-98,16,24,"#e18a4d");rect(lx-3,ly-114,6,18,"#f4c078");break;
  case 16: rect(lx-60,ly+19,120,7,"#876d4e");rect(lx-36,ly-56,16,76,"#8f765d");rect(lx+20,ly-56,16,76,"#8f765d");rect(lx-44,ly-65,32,8,"#d3ad79");rect(lx+12,ly-65,32,8,"#d3ad79");break;
  case 17: rect(lx-56,ly-68,16,110,"#7b7186");rect(lx+40,ly-68,16,110,"#7b7186");rect(lx-60,ly-78,120,12,"#b7a4c4");rect(lx-4,ly-96,8,18,"#d4c2ed");break;
  case 18: for(let i=0;i<7;i++){rect(lx-72+i*21,ly-32-(i%2)*18,10,75,"#7b6e89");rect(lx-69+i*21,ly-41-(i%2)*18,4,9,"#f0d48f");}break;
  case 19: ctx.strokeStyle="#9f88dc";ctx.lineWidth=8;ctx.beginPath();ctx.arc(lx,ly-10,52,0,Math.PI*2);ctx.stroke();rect(lx-3,ly-67,6,112,"#c9b5f1");rect(lx-54,ly-13,108,6,"#d6c6ff");break;
  case 20: rect(lx-65,ly+5,130,38,"#796445");rect(lx-49,ly-42,98,50,"#a48a61");rect(lx-36,ly-79,18,48,"#d4bc8b");rect(lx+18,ly-79,18,48,"#d4bc8b");rect(lx-9,ly-103,18,23,"#f0d7a4");break;
 }
 ctx.fillStyle=pal.accent||"#d6c28a";ctx.fillRect(lx-3,ly+44,6,5);
 if(state.settings.particles){for(let i=0;i<8;i++){const x=cameraX+((i*137+Math.floor(performance.now()/90))%900),y=cameraY+65+((i*71)%410);rect(x,y,2,2,"#e8d8a8aa");}}
}
function handleInteract(){
 if(worldMaps&&worldMaps.active&&worldMaps.interact())return true;
 if(dungeonSystem&&dungeonSystem.active&&dungeonSystem.handleInteract())return true;
 if(current<=1&&!state.chaptersCompleted.includes(1))return false;
 const h=core.hero,dist=(x,y)=>Math.hypot(h.x-x,h.y-y);
 const node=nodes.filter(n=>n.active).sort((a,b)=>dist(a.x,a.y)-dist(b.x,b.y))[0];
 if(node&&dist(node.x,node.y)<65){
  node.active=false;state.materials[node.kind]=(state.materials[node.kind]||0)+1;progress("gather",1);core.gainXP(5);
  core.logEvent("Materiale raccolto: "+node.kind+".");core.sfx("confirm");
  core.toast("Raccolto: "+node.kind+". Torna al campo artigianale.");save();return true;
 }
 if(dist(284,445)<90){
  progress("talk",1);
  if(!guideTalked){guideTalked=true;core.gainXP(12);core.showDialogue(ch().guideDialogue,ch().guide);}
  else core.showDialogue(["«Il cammino è ancora lungo. Il sigillo è il tuo prossimo obiettivo», ricorda "+ch().guide+"."],ch().guide);
  save();return true;
 }
 if(dist(805,455)<92){
  state.campaignCraftedRegions=state.campaignCraftedRegions||{};
  if(state.campaignCraftedRegions[current]){
   core.showDialogue(["In questa regione hai già preparato l'equipaggiamento da spedizione.","Puoi usare gli altri materiali per completare incarichi e scoprire reliquie."],"CAMPO ARTIGIANALE");
   return true;
  }
  const m=state.materials,total=(m.legno||0)+(m.minerale||0)+(m.erbe||0)+(m.cristalli||0);
  if(total<3)core.showDialogue(["Il campo artigianale è pronto. Per creare un oggetto servono tre materiali qualsiasi.","Cerca i frammenti luminosi nella regione e torna qui."],"CAMPO ARTIGIANALE");
  else{
   let left=3;["legno","minerale","erbe","cristalli"].forEach(k=>{const take=Math.min(left,m[k]||0);m[k]-=take;left-=take;});
   const item="Equipaggiamento da spedizione · "+ch().region;state.inventory.push(item);
   state.equipment=state.equipment||{weapon:"Spada da allenamento",armor:"Abiti da viaggio",accessory:"Marchio del Primo"};
   state.equipment.accessory=item;state.maxHp+=8;state.hp=Math.min(state.maxHp,state.hp+8);
   state.campaignCraftedRegions[current]=true;
   progress("craft",1);core.gainXP(20);
   core.showDialogue(["Hai creato: "+item+".","Ogni regione offre materiali diversi; completa gli incarichi per trovare reliquie migliori."],"ARTIGIANATO");save();
  }
  return true;
 }
 const device=mainDevices.filter(d=>d.active).sort((a,b)=>dist(a.x,a.y)-dist(b.x,b.y))[0];
 if(device&&normalCleared&&dist(device.x,device.y)<75){
  device.active=false;core.gainXP(12);core.sfx("magic");
  const remaining=mainDevices.filter(d=>d.active).length;
  core.showDialogue([ch().deviceScenes[device.id],"Dispositivi ancora da attivare: "+remaining+"."],"SIGILLO",()=>{
   if(remaining===0)spawnBoss();save();
  });
  save();return true;
 }
 if(dist(1110,350)<125){
  if(mainReady){if(narrative)narrative.beforeChapterFinish(()=>finishChapter());else finishChapter();}
  else core.showDialogue(["Il sigillo è protetto. Sconfiggi prima il custode che veglia sulla regione.","Avversari principali sconfitti: "+mainKills+"/"+ch().count+"."],"NARRATORE");
  return true;
 }
 core.toast("Avvicinati alla guida, al campo, a un materiale o al sigillo.");return true;
}
function onAction(action){if((current>1||state.chaptersCompleted.includes(1))&&["attack","magic","dash"].includes(action)){progress("technique",1);save();}}
function tick(dt){
 state.playSeconds=(state.playSeconds||0)+dt;
 if(dungeonSystem&&dungeonSystem.active)dungeonSystem.tick(dt);
 if(worldMaps&&worldMaps.active)worldMaps.tick();
 if(current>1||state.chaptersCompleted.includes(1)){
  const h=core.hero,points=[[145,520],[640,245],[1000,610]];
  points.forEach((p,i)=>{if(Math.hypot(h.x-p[0],h.y-p[1])<70&&!visited.has(i)){visited.add(i);progress("explore",1);core.toast("Nuova zona esplorata.");}});
 }
 if(state.settings.autosave){saveClock+=dt;if(saveClock>=30){saveClock=0;save();}}
}
function refresh(){const badge=$("missionBadge");if(badge)badge.textContent=String(state.activeSideQuests.length||0);if(!$("campaignPanel").hidden)render(panel);}
function open(type){render(type);$("campaignPanel").hidden=false;}
function header(type,title,kicker){$("panelTitle").textContent=title;$("panelKicker").textContent=kicker||"ECLISSI · "+type.toUpperCase();}
function render(type){
 panel=type;const target=$("campaignPanelContent");if(!target)return;
 if(type==="missions"){
  const c=ch(),all=quests(current),completed=state.sideCompleted||[],active=(state.activeSideQuests||[]).filter(q=>q.chapter===current);
  const variant=narrative&&narrative.chapterVariant?narrative.chapterVariant(current):null;
  const mainMission=variant&&variant.mission?variant.mission:c.mission;
  const mainIntro=variant&&variant.intro?variant.intro:c.intro;
  const main='<article class="main-mission-card"><div class="mission-top"><span class="mission-kind">MISSIONE PRINCIPALE</span><span class="mission-hours">~2,4 ORE</span></div><h3>'+esc(c.title)+': '+esc(mainMission)+'</h3><p>'+esc(mainIntro)+'</p><div class="mission-progress"><i style="width:'+(state.chaptersCompleted.includes(current)?100:mainReady?95:0)+'%"></i></div><small>'+(state.chaptersCompleted.includes(current)?"Completata":mainReady?"Sigillo pronto: raggiungi l'altare":"Esplora la regione, segui la guida e sconfiggi il custode")+'</small></article>';
  const activeHtml=active.length?'<h3 class="subheading">INCARICHI ATTIVI ('+active.length+')</h3>'+active.map(q=>'<div class="side-card active"><div><span class="mission-kind">'+esc(q.label)+'</span><b>'+esc(q.name)+'</b><small>'+esc(q.desc.replace("{n}",q.target))+'</small><div class="mini-progress"><i style="width:'+Math.min(100,q.progress/q.target*100)+'%"></i></div><small>'+q.progress+'/'+q.target+'</small></div><span class="quest-reward">+'+q.reward+' EXP</span></div>').join(""):'<p class="empty-note">Non hai ancora incarichi secondari attivi.</p>';
  const card=q=>{
   const done=completed.includes(q.id),ongoing=active.some(a=>a.id===q.id),duration=q.duration||(q.kind==="quick"?"~7 MIN":q.kind==="route"?"~10 MIN":"~30 MIN");
   return '<article class="side-card '+(done?"done":ongoing?"active":q.kind==="route"?"route-quest":"")+'"><div><span class="mission-kind">'+esc(q.label)+' · '+duration+'</span><b>'+esc(q.name)+'</b><small>'+esc(q.desc.replace("{n}",q.target))+'</small></div>'+(done?'<span class="status-complete">COMPLETATA ✓</span>':ongoing?'<span class="status-active">ATTIVA</span>':current===1&&!state.chaptersCompleted.includes(1)?'<span class="status-active">DOPO IL PROLOGO</span>':'<button class="pixel-btn tiny" data-accept-side="'+q.id+'">ACCETTA</button>')+'</article>';
  };
  const regular=all.filter(q=>q.kind==="side"||!q.kind),quick=all.filter(q=>q.kind==="quick"),route=all.filter(q=>q.kind==="route");
  const list='<h3 class="subheading">MISSIONI SECONDARIE · 6 PER CAPITOLO</h3><div class="side-list">'+regular.map(card).join("")+'</div><h3 class="subheading">COMMISSIONI RAPIDE · 5 PER CAPITOLO</h3><div class="side-list">'+quick.map(card).join("")+'</div><h3 class="subheading">MISSIONE DI PERCORSO · CAMBIA CON LE TUE SCELTE</h3><div class="side-list">'+route.map(card).join("")+'</div>'+(dungeonSystem?dungeonSystem.panelHTML(current):"");
  header(type,"Missioni · Capitolo "+current,c.region.toUpperCase());
  target.innerHTML=main+activeHtml+list+'<p class="hours-note">Obiettivo di progetto: circa 6,1 ore per capitolo, con missione principale, sei secondarie, cinque commissioni rapide e una missione di percorso ramificata. Stima, da verificare con playtest.</p>';
 }else if(type==="dungeon"){
  header(type,"Dungeon · Capitolo "+current,ch().region.toUpperCase());
  target.innerHTML=dungeonSystem?dungeonSystem.panelHTML(current):"<p class=empty-note>Il sistema dei dungeon non è disponibile.</p>";
 }else if(type==="chapters"){
  header(type,"Viaggio nei sette regni","32 CAPITOLI · CAMPAGNA COMPLETA");
  target.innerHTML='<div class="campaign-summary"><b>'+state.chaptersCompleted.length+'/32</b><span>capitoli completati</span><div class="mini-progress"><i style="width:'+state.chaptersCompleted.length/32*100+'%"></i></div><p>Durata obiettivo: circa 148 ore tra trama, secondarie, commissioni e percorsi; i dungeon sono esclusi. Stima di progetto, da verificare con playtest.</p></div><div class="chapter-grid">'+chapters.map(c=>{
   const done=state.chaptersCompleted.includes(c.id),unlocked=c.id<=Number(state.unlockedChapter||1),currentHere=c.id===current;
   const button=done?"COMPLETATO":currentHere&&c.id===1?"IN CORSO":unlocked?"INIZIA":"BLOCCATO";
   return '<article class="chapter-card '+(done?"done":currentHere?"current":unlocked?"unlocked":"locked")+'"><div class="chapter-number">CAPITOLO '+String(c.id).padStart(2,"0")+'</div><h3>'+esc(c.title)+'</h3><p>'+esc(c.region)+' · '+esc(c.kingdom)+'</p><small>'+esc(c.mission)+'</small>'+(c.id===1?(done?'<button class="pixel-btn tiny" data-start-chapter="1">RIGIOCA · INCARICHI</button>':'<span class="chapter-status">'+button+'</span>'):'<button class="pixel-btn tiny" data-start-chapter="'+c.id+'" '+(unlocked?"":"disabled")+'>'+button+'</button>')+'</article>';
  }).join("")+'</div>';
 }else if(type==="map"){
  if(worldMaps){header(type,"Atlante di Eldoria","CITTÀ · VILLAGGI · DUNGEON A PIÙ LIVELLI");target.innerHTML=worldMaps.panelHTML();return;}
  const realms=[
   {name:"Lyth",tag:"La culla del Marchio",chapters:[1,2,3],desc:"Boschi, villaggi e le prime rovine del Primo."},
   {name:"Auralis",tag:"La città delle campane",chapters:[4],desc:"Ponti sospesi, quartieri e antiche risonanze."},
   {name:"Nymira",tag:"Il regno delle acque",chapters:[5],desc:"Canali, sorgenti e patti dimenticati."},
   {name:"Sylvar",tag:"La foresta vivente",chapters:[6],desc:"Sentieri mutevoli, radici e semi della memoria."},
   {name:"Bronzacava",tag:"Le miniere del tuono",chapters:[7],desc:"Fucine, minerali e conduttori di mana."},
   {name:"Aerth",tag:"Il regno del vento",chapters:[8],desc:"Altopiani, vele e torri sopra le nubi."},
   {name:"Sahr",tag:"Il deserto di vetro",chapters:[9],desc:"Dune, città sepolte e lenti solari."}
  ];
  const unlocked=Number(state.unlockedChapter)||1;
  header(type,"Atlante dei Sette Regni","ELDORIA · ROTTE CONOSCIUTE");
  target.innerHTML='<div class="atlas-intro"><b>Sette regni, un solo equilibrio.</b><p>Il marchio collega luoghi distanti. I territori visitati si aprono nel registro dei capitoli; i domini antichi appariranno man mano che la storia avanza.</p></div><div class="atlas-grid">'+realms.map((r,i)=>{
   const open=r.chapters.some(n=>n<=unlocked),completed=r.chapters.every(n=>state.chaptersCompleted.includes(n));
   return '<article class="realm-card '+(completed?"done":open?"open":"locked")+'"><div class="realm-index">REGNO '+String(i+1).padStart(2,"0")+'</div><h3>'+esc(r.name)+'</h3><b>'+esc(r.tag)+'</b><p>'+esc(r.desc)+'</p><div class="realm-chapters">'+r.chapters.map(n=>'<span class="'+(state.chaptersCompleted.includes(n)?"done":n<=unlocked?"open":"locked")+'">CAP. '+String(n).padStart(2,"0")+'</span>').join("")+'</div><small>'+(completed?"Esplorazione registrata":open?"Rotta parzialmente aperta":"Rotta non ancora scoperta")+'</small></article>';
  }).join("")+'</div><article class="outer-realms"><div class="realm-index">OLTRE I SETTE REGNI</div><h3>Domini antichi e soglie astrali</h3><p>Orthea, Valedorn, Pelagia, il Confine dei Sette, Noctis, Ashkar, Eidon, il Tempio di Asterion, la Capitale e il Trono delle Due Lune.</p><div class="mini-progress"><i style="width:'+Math.min(100,Math.max(0,(unlocked-9)/11*100))+'%"></i></div><small>Rotte scoperte: '+Math.max(0,Math.min(11,unlocked-9))+'/11</small></article>';
  }else if(type==="decision"){
  header(type,"Una scelta che cambia il cammino","BIVIO NARRATIVO · CONSEGUENZE PERMANENTI");
  if(narrative)narrative.renderDecision(target);
 }else if(type==="choices"){
  header(type,"Diario delle Scelte","IL PERCORSO DI ANDREA");
  if(narrative)narrative.renderChoices(target);
 }else if(type==="journal"){
  header(type,"Diario dell'avventura","APPUNTI E CRONACA");
  target.innerHTML='<div class="journal-grid"><article class="info-card"><h3>MISSIONE ATTUALE</h3><p>'+esc(ch().mission)+'</p><small>'+esc(ch().region)+'</small></article><article class="info-card"><h3>IL MARCHIO</h3><p>Il rombo nero sulla mano di Andrea appartiene al Primo Spadaccino. I venti sigilli custodiscono l armonia dei sette regni.</p></article><article class="info-card"><h3>CRONACA</h3><div class="log-list">'+(state.log||[]).slice(0,30).map(x=>'<p>✦ '+esc(x)+'</p>').join("")+'</div></article><article class="info-card"><h3>TEMPO DI GIOCO</h3><b>'+Math.floor((state.playSeconds||0)/3600)+' h '+Math.floor((state.playSeconds||0)%3600/60)+' min</b><small>Tempo registrato da questa versione in poi</small></article></div>';
 }else if(type==="inventory"){
  header(type,"Inventario e materiali","BORSA DI ANDREA");
  state.equipment=state.equipment||{weapon:"Spada da allenamento",armor:"Abiti da viaggio",accessory:"Marchio del Primo"};state.equipmentStats=state.equipmentStats||{attack:0,defense:0,magic:0};const combatStats=core.getBattleStats();target.innerHTML='<div class="inventory-stats"><span>MONETE <b>'+(state.coins||0)+'</b></span><span>OGGETTI <b>'+state.inventory.length+'</b></span></div><h3 class="subheading">MATERIALI</h3><div class="material-grid">'+Object.entries(state.materials).map(x=>'<div class="material-card"><b>'+esc(x[0].toUpperCase())+'</b><strong>'+x[1]+'</strong></div>').join("")+'</div><h3 class="subheading">SLOT EQUIPAGGIAMENTO</h3><div class="equipment-grid">'+Object.entries(state.equipment).map(x=>'<div class="equipment-slot"><small>'+esc(x[0].toUpperCase())+'</small><b>'+esc(x[1]||"Vuoto")+'</b></div>').join("")+'</div><div class="attribute-grid gear-stats"><div class="attribute-card"><small>BONUS ATTACCO</small><b>+'+(state.equipmentStats.attack||0)+'</b></div><div class="attribute-card"><small>DIFESA</small><b>'+Math.round((state.equipmentStats.defense||0)*100)+'%</b></div><div class="attribute-card"><small>BONUS MAGIA</small><b>+'+(state.equipmentStats.magic||0)+'</b></div></div><h3 class="subheading">STATISTICHE DI COMBATTIMENTO</h3><div class="attribute-grid gear-stats"><div class="attribute-card"><small>DANNO SPADA</small><b>+'+combatStats.swordDamage+'</b></div><div class="attribute-card"><small>DANNO MAGIA</small><b>+'+combatStats.magicDamage+'</b></div><div class="attribute-card"><small>FENDENTE</small><b>+'+combatStats.ultimateDamage+'</b></div><div class="attribute-card"><small>RIDUZIONE DANNI</small><b>'+combatStats.damageReduction+'%</b></div></div><p class="hours-note">Danni indicativi per colpo, prima di difficoltà, difesa nemica o altri effetti. La riduzione si applica ai danni ricevuti.</p><h3 class="subheading">OGGETTI · EQUIPAGGIA</h3><div class="inventory-list">'+state.inventory.map((x,i)=>'<div class="inventory-item"><span>◆</span><b>'+esc(x)+'</b><small>#'+(i+1)+'</small><button class="pixel-btn tiny" data-equip-item="'+i+'">EQUIP.</button></div>').join("")+'</div><p class="hours-note">Lame: bonus attacco. Armature: riduzione danni. Talismani: bonus magia.</p>';
 }else if(type==="companions"){
  header(type,"Compagni di viaggio","ALLEATI E LEGAMI");
  const people=state.companions||[];
  target.innerHTML='<div class="campaign-summary"><b>'+people.length+'</b><span>alleati incontrati</span><p>I compagni ricordano le decisioni prese: la fiducia può crescere o diminuire. Alcuni dialoghi e aiuti dipendono da questi legami.</p></div><div class="companion-grid">'+(people.length?people.map((name,i)=>{const bond=(state.relationships&&state.relationships[name])||0;const status=bond>=2?"Fiducia profonda":bond===1?"Si fida di te":bond===0?"Rapporto in sospeso":"Il rapporto si è incrinato";return '<article class="companion-card"><div class="companion-avatar">'+esc(name.slice(0,1).toUpperCase())+'</div><div><b>'+esc(name)+'</b><small>'+status+'</small></div><span>✦ '+(bond>0?"+"+bond:String(bond))+'</span></article>';}).join(""):'<p class="empty-note">Non hai ancora compagni. Completa il prologo per incontrare i primi alleati.</p>')+'</div><h3 class="subheading">EQUIPAGGIAMENTO ATTUALE</h3><div class="equipment-grid">'+Object.entries(state.equipment||{}).map(([k,v])=>'<div class="equipment-slot"><small>'+esc(k.toUpperCase())+'</small><b>'+esc(v||"Vuoto")+'</b></div>').join("")+'</div>';
 }else if(type==="skills"){
  header(type,"Tecniche e attributi","CRESCITA DELLO SPADACCINO DIVINO");
  const attr=[["Vitalità",state.maxHp],["Mana",state.maxMp],["Livello",state.level],["Esperienza",state.xp],["Avversari sconfitti",state.kills||0]];
  target.innerHTML='<div class="attribute-grid">'+attr.map(x=>'<div class="attribute-card"><small>'+esc(x[0])+'</small><b>'+x[1]+'</b></div>').join("")+'</div><h3 class="subheading">TECNICHE CONOSCIUTE</h3><div class="skill-list">'+(state.skill||[]).map((s,i)=>'<div class="skill-row"><span>✦</span><b>'+esc(s)+'</b><small>'+(i===0?"Risveglio e controllo":"Tecnica appresa")+'</small></div>').join("")+'</div><div class="locked-skill"><span>◈</span><div><b>Fendente Invisibile</b><small>'+(state.skill.includes("Fendente Invisibile")?"Appreso · premi X in combattimento per usarlo.":"Bloccato · la sua origine sarà rivelata nei capitoli avanzati.")+'</small></div></div>';
 }else if(type==="settings"){
  header(type,"Impostazioni","ACCESSIBILITÀ E PREFERENZE");
  target.innerHTML='<div class="settings-grid"><label class="setting-row"><span><b>Difficoltà</b><small>Regola il danno ricevuto.</small></span><select id="settingDifficulty"><option value="story" '+(state.settings.difficulty==="story"?"selected":"") +'>Storia · rilassata</option><option value="normal" '+(state.settings.difficulty!=="story"&&state.settings.difficulty!=="hard"?"selected":"") +'>Normale</option><option value="hard" '+(state.settings.difficulty==="hard"?"selected":"") +'>Difficile</option></select></label><label class="setting-row"><span><b>Volume generale</b><small>Musica ed effetti sonori.</small></span><input id="settingVolume" type="range" min="0" max="1" step=".05" value="'+state.settings.volume+'"><strong id="volumeValue">'+Math.round(state.settings.volume*100)+'%</strong></label><label class="setting-row"><span><b>Dimensione interfaccia</b><small>Ingrandisce pannelli e testi.</small></span><input id="settingScale" type="range" min=".9" max="1.2" step=".05" value="'+state.settings.uiScale+'"><strong>'+Math.round(state.settings.uiScale*100)+'%</strong></label><label class="setting-row"><span><b>Effetti ambientali</b><small>Scintille e dettagli luminosi.</small></span><input id="settingParticles" type="checkbox" '+(state.settings.particles?"checked":"")+'></label><label class="setting-row"><span><b>Scosse schermo</b><small>Feedback visivo durante gli impatti.</small></span><input id="settingShake" type="checkbox" '+(state.settings.screenShake?"checked":"")+'></label><label class="setting-row"><span><b>Salvataggio automatico</b><small>Salva ogni 30 secondi.</small></span><input id="settingAutosave" type="checkbox" '+(state.settings.autosave?"checked":"")+'></label><label class="setting-row"><span><b>Audio</b><small>Musica chiptune ed effetti.</small></span><button id="settingSound" class="pixel-btn tiny">'+(state.sound===false?"ATTIVA AUDIO":"AUDIO ATTIVO")+'</button></label></div><div class="settings-actions"><button id="settingsSave" class="pixel-btn primary">APPLICA IMPOSTAZIONI</button><button id="settingsReset" class="pixel-btn">RIPRISTINA DEFAULT</button><button id="exportSave" class="pixel-btn">ESPORTA SALVATAGGIO</button><button id="importSave" class="pixel-btn">IMPORTA SALVATAGGIO</button><input id="importSaveFile" type="file" accept="application/json,.json" hidden></div><p class="hours-note">I salvataggi restano nel browser. Esporta una copia JSON per conservarla o trasferirla su un altro dispositivo.</p>';
 }
 if(type==="inventory"&&window.EclissiItems)window.EclissiItems.decorateInventory(target);
 refreshBadge();
}
function refreshBadge(){const b=$("missionBadge");if(b)b.textContent=String(state.activeSideQuests.length||0);}
function applySettings(){
 const d=$("settingDifficulty"),v=$("settingVolume"),s=$("settingScale"),p=$("settingParticles"),sh=$("settingShake"),a=$("settingAutosave");
 if(d)state.settings.difficulty=d.value;if(v)state.settings.volume=Number(v.value);if(s)state.settings.uiScale=Number(s.value);
 if(p)state.settings.particles=p.checked;if(sh)state.settings.screenShake=sh.checked;if(a)state.settings.autosave=a.checked;
 core.setVolume(state.settings.volume);document.documentElement.style.setProperty("--ui-scale",state.settings.uiScale);save();core.toast("Impostazioni applicate.");render("settings");
}
function resetSettings(){state.settings=Object.assign({},defaults);core.setVolume(state.settings.volume);save();render("settings");core.toast("Impostazioni ripristinate.");}
function clickPanel(e){
 if(worldMaps&&worldMaps.handleClick(e))return;
 if(dungeonSystem&&dungeonSystem.clickPanel(e))return;
 if(window.EclissiItems&&window.EclissiItems.handleClick(e))return;
 if(narrative&&narrative.handleClick(e))return;
 const equip=e.target.closest("[data-equip-item]");if(equip){equipItem(equip.dataset.equipItem);return;}
 const accept=e.target.closest("[data-accept-side]");if(accept){acceptSide(accept.dataset.acceptSide);return;}
 const start=e.target.closest("[data-start-chapter]");if(start){startChapter(start.dataset.startChapter);return;}
 if(e.target.closest("#settingsSave")){applySettings();return;}
 if(e.target.closest("#settingsReset")){resetSettings();return;}
 if(e.target.closest("#exportSave")){
  const raw=localStorage.getItem(core.saveKey);
  if(!raw){core.toast("Non esiste ancora un salvataggio da esportare.");return;}
  const blob=new Blob([raw],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="eclissi-salvataggio.json";a.click();URL.revokeObjectURL(url);core.toast("Salvataggio esportato.");return;
 }
 if(e.target.closest("#importSave")){$("importSaveFile").click();return;}
 if(e.target.closest("#settingSound")){const on=state.sound===false;core.setSound(on);$("settingSound").textContent=on?"AUDIO ATTIVO":"ATTIVA AUDIO";save();}
}
function bind(){
 document.querySelectorAll("[data-open-panel]").forEach(b=>b.addEventListener("click",()=>open(b.dataset.openPanel)));
 $("closeCampaignPanel").addEventListener("click",()=>$("campaignPanel").hidden=true);
 $("titleSettingsBtn").addEventListener("click",()=>open("settings"));
 $("campaignPanelContent").addEventListener("click",clickPanel);
 $("campaignPanelContent").addEventListener("input",e=>{if(e.target.id==="settingVolume")$("volumeValue").textContent=Math.round(Number(e.target.value)*100)+"%";});
 $("campaignPanelContent").addEventListener("change",e=>{
  if(e.target.id!=="importSaveFile"||!e.target.files?.[0])return;
  const reader=new FileReader();
  reader.onload=()=>{
   try{
    const parsed=JSON.parse(String(reader.result));
    if(!parsed||typeof parsed!=="object"||!Number.isFinite(parsed.level)||!Array.isArray(parsed.inventory))throw new Error("Formato non riconosciuto");
    if(confirm("Importare questo salvataggio? I progressi attuali in questo browser verranno sostituiti.")){
     localStorage.setItem(core.saveKey,JSON.stringify(parsed));location.reload();
    }
   }catch(err){core.toast("File di salvataggio non valido.");}
  };
  reader.readAsText(e.target.files[0]);e.target.value="";
 });
 $("saveBtn").addEventListener("click",save);
 $("soundBtn").addEventListener("click",()=>{setTimeout(save,0);});
}
function boot(){
 if(state.quest>=7&&!state.chaptersCompleted.includes(1))onChapterOneComplete();
 current=Math.max(1,Math.min(32,Number(state.campaignChapter)||1));
 if(current>1){$("questText").textContent=ch().mission;$("questShort").textContent="CAPITOLO "+String(current).padStart(2,"0")+" · "+ch().title.toUpperCase();}
 bind();refreshBadge();document.documentElement.style.setProperty("--ui-scale",state.settings.uiScale);core.setVolume(state.settings.volume);
}
window.EclissiCampaign={chapters,get dungeonActive(){return !!(dungeonSystem&&dungeonSystem.active);},get worldMapActive(){return !!(worldMaps&&worldMaps.active);},get worldMapCombat(){return !!(worldMaps&&worldMaps.combatEnabled);},drawWorldMiniMap(m){if(worldMaps&&worldMaps.active)worldMaps.drawMiniMap(m);},saveState:save,registerWorldMaps(api){worldMaps=api;worldMaps.restore();},registerDungeons(api){dungeonSystem=api;if(state.dungeonState&&state.dungeonState.active)dungeonSystem.restore(state.dungeonState);},isBlocked(x,y){if(worldMaps&&worldMaps.active)return worldMaps.isBlocked(x,y);return dungeonSystem?dungeonSystem.isBlocked(x,y):false},get currentChapter(){return current;},get mainReady(){return mainReady;},getPalette,getMusicTheme:()=>regionalThemes[Math.floor((current-1)/3)%regionalThemes.length],handleInteract,onEnemyDefeated,onAction,tick,drawWorldOverlay,getDamageMultiplier:damageMultiplier,onChapterOneComplete,onNewGame,onContinueGame,startChapter,openPanel:open,closePanel(){$("campaignPanel").hidden=true;},renderPanel:render,acceptSide,getCurrentMission,registerNarrative(api){narrative=api;if(narrative&&narrative.initialize)narrative.initialize();}};
boot();
})();