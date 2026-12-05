# ECLISSI — Piano della campagna

> **Stato corrente:** la campagna è stata estesa a 28 capitoli e 28 dungeon; le decisioni principali sono 28 con 84 alternative. L'Atlante contiene 22 profili regionali e 110 destinazioni procedurali. Il totale registrato è 448 incarichi, inclusi 420 facoltativi. Le stime di durata sono obiettivi progettuali, non risultati di playtest.
 completa

## Ambito

La campagna è progettata come RPG fantasy single-player per desktop e smartphone, con esplorazione 2D pixel art, combattimento dinamico, spada e magia, personaggi ricorrenti, progressione ed equipaggiamento.

Il percorso narrativo attraversa i sette regni di Eldoria e si articola in **28 capitoli**. Ogni capitolo definisce una regione, una guida narrativa, una minaccia ricorrente, un custode, una missione principale e sei incarichi secondari con nomi e ricompense.

## Obiettivo di durata: circa 172 ore (stima da verificare)

La stima di progetto è:

| Contenuto | Quantità | Durata obiettivo |
|---|---:|---:|
| Missioni principali | 24 × 2,4 ore | 57 h 36 min |
| Missioni secondarie | 144 × 30 minuti | 72 ore |
| Commissioni rapide | 120 × 7 minuti | 14 ore |
| Missioni di percorso | 24 × 10 minuti | 4 ore |
| Incarichi facoltativi nei dungeon | 72 (3 × 28 dungeon) | **non ancora stimato** |
| **Totale contenuti** | **448 incarichi in un percorso** | **circa 172 ore (stima da verificare) di obiettivo + dungeon non stimati** |

Le sei missioni secondarie del primo capitolo si sbloccano al completamento del prologo e si possono affrontare tornando a Lyth dalla scheda Capitoli. In questo modo sono previste sei missioni secondarie per ognuno dei 28 capitoli: 144 in totale. Si aggiungono cinque commissioni rapide e una missione di percorso legata alle scelte in ogni capitolo. Una singola partita offre quindi 360 incarichi facoltativi oltre alle 24 missioni principali, includendo i 60 incarichi dei dungeon.

**Trasparenza:** circa 172 ore (stima da verificare) è una stima di progettazione, non una durata verificata con un playtest completo. Le 140 commissioni rapide sono attività brevi; le missioni di percorso cambiano con il tratto dominante. Le alternative non incontrate in una partita richiedono una nuova run. L'attuale sistema implementa mission board, progressi, raccolta, combattimento a ondate, dispositivi di sigillo, custodi, crafting e premi; per poter garantire davvero 100 ore di gioco servono ancora bilanciamento, contenuti narrativi più profondi per ogni incarico, mappe overworld dedicate, test di durata e revisione della ripetitività. I 28 dungeon sono ora implementati come contenuti separati; il loro tempo non è ancora incluso nelle 172 ore (stima da verificare). Non bisogna confondere una stima con 100 ore già collaudate.

## Sistemi previsti nella build web

- Esplorazione in Canvas con grafica pixel art, palette e props regionali, collisioni, landmark e minimappa.
- Movimento da tastiera e comandi touch.
- Attacco con spada, magia a proiettile, scatto e combattimenti.
- Progressione esperienza/livelli, HP, MP, compagni, equipaggiamento e abilità; il Fendente Invisibile si sblocca nel capitolo 19.
- Motore di storia ramificata con 24 decisioni permanenti e tre esiti possibili per capitolo (72 esiti scritti).
- Mission board con 120 secondarie, 140 commissioni rapide con descrizioni regionali uniche, 24 missioni di percorso per run, 28 dungeon con 72 incarichi facoltativi e sei categorie di obiettivi.
- Le decisioni modificano i tratti del protagonista, i rapporti con gli alleati, le scene e gli obiettivi principali dei capitoli successivi (2–20), il tipo di missione di percorso e l'epilogo del capitolo 20. Le scelte di un regno possono riemergere in un altro: ad esempio le mappe di Sahr influenzano Orthea, il patto di Auralis riemerge al confine, e la scelta su Ashkar ha conseguenze al Trono delle Due Lune.
- Nelle regioni dei capitoli 1–20: tre ondate, tre dispositivi del sigillo e un custode finale.
- Materiali e creazione di equipaggiamento da spedizione.
- Diario, inventario, abilità, pannello capitoli e impostazioni.
- Atlante dei sette regni, diario, compagni, inventario ed equipaggiamento con bonus ad attacco/difesa/magia.
- Difficoltà Storia/Normale/Difficile, volume, scala UI, particelle, scosse e salvataggio automatico.
- Salvataggio locale con esportazione/importazione JSON.
- Temi chiptune regionali ed effetti sonori sintetizzati con Web Audio.
- Custodi con attacchi a distanza, pattern e seconda fase.

## Comandi

| Azione | Tastiera | Touch |
|---|---|---|
| Movimento | WASD / frecce | D-pad |
| Interazione | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |

## Progressione narrativa

### Capitolo 01 — Il Marchio Risvegliato

**Regione:** Villaggio di Lyth · **Regno:** Lyth

**Guida/alleato:** Leon ed Elena · **Minaccia:** Scintilla oscura · **Custode:** Custode della Nebbia

**Trama:** Il marchio si è risvegliato. Il viaggio di Andrea inizia tra i sentieri di casa.

**Missione principale:** Scopri l'origine del marchio e raggiungi l'altare antico.

**Conclusione:** L'altare ha riconosciuto Andrea. I sette regni attendono.

**Sei incarichi secondari progettati:**

1. Le provviste di Elena
2. Il ferro della fucina
3. Le storie di Sera
4. I sentieri di Lyth
5. La lama ben bilanciata
6. Primi passi da spadaccino

---

### Capitolo 02 — Il Sentiero delle Nebbie

**Regione:** Bosco di Lyth · **Regno:** Lyth

**Guida/alleato:** Sera · **Minaccia:** Predatore di bruma · **Custode:** Custode della Nebbia

**Trama:** Sera ti accompagna a un ponte dimenticato. La nebbia custodisce un cristallo che protegge il bosco.

**Missione principale:** Raggiungi il santuario della bruma e stabilizza il suo cristallo.

**Conclusione:** La nebbia si apre. Il marchio proietta una mappa con sette simboli.

**Sei incarichi secondari progettati:**

1. Le impronte nella rugiada
2. Erbe per l'infermeria
3. Il diario di Sera
4. Tre scorci del bosco
5. Una lanterna resistente
6. Controllo del passo leggero

---

### Capitolo 03 — Le Rovine di Aster

**Regione:** Rovine di Aster · **Regno:** Lyth

**Guida/alleato:** Mira, archivista · **Minaccia:** Sentinella di pietra · **Custode:** Guardiano della Meridiana

**Trama:** Mira riconosce il simbolo sulla tua mano: appartiene all'ordine che custodiva la memoria delle lune.

**Missione principale:** Ricostruisci la meridiana e recupera la prima pagina del Codice.

**Conclusione:** La meridiana rivela il nome del Primo Spadaccino: Asterion.

**Sei incarichi secondari progettati:**

1. Frammenti d'archivio
2. Minerali delle mura
3. Il taccuino di Mira
4. Le terrazze
5. Ripara la meridiana
6. La precisione del fendente

---

### Capitolo 04 — Le Sette Campane

**Regione:** Città di Auralis · **Regno:** Auralis

**Guida/alleato:** Kael, corriere · **Minaccia:** Ombra risonante · **Custode:** Araldo delle Campane

**Trama:** Una delle sette campane di Auralis ha smesso di suonare. Il silenzio sta alterando la città.

**Missione principale:** Riacquista il diapason perduto e riattiva le sette campane.

**Conclusione:** Le sette campane risuonano insieme. Una voce pronuncia il nome di Nymira.

**Sei incarichi secondari progettati:**

1. Messaggi tra i quartieri
2. Cristalli per il liutaio
3. La promessa di Kael
4. I sette ponti
5. Ripara il diapason
6. Ritmo e contrattacco

---

### Capitolo 05 — Il Patto delle Acque

**Regione:** Canali di Nymira · **Regno:** Nymira

**Guida/alleato:** Liora, guardiana · **Minaccia:** Predone di marea · **Custode:** Sentinella dell'Abisso Chiaro

**Trama:** L'acqua di Nymira si sta ritirando. Liora racconta di un patto dimenticato tra le sorgenti e gli abitanti.

**Missione principale:** Riapri le tre chiuse e rinnova il patto delle sorgenti.

**Conclusione:** Le acque tornano a scorrere e il sigillo mostra una foresta mutevole.

**Sei incarichi secondari progettati:**

1. Le reti dei pescatori
2. Alghe curative
3. Il canto di Liora
4. Le passerelle sommerse
5. Un filtro per l'acqua
6. Magia di precisione

---

### Capitolo 06 — La Foresta che Ricorda

**Regione:** Bosco di Sylvar · **Regno:** Sylvar

**Guida/alleato:** Nyra, custode dei semi · **Minaccia:** Spina errante · **Custode:** Cuore di Radice

**Trama:** I sentieri di Sylvar si spostano quando nessuno li osserva. Nyra ti insegna ad ascoltare la memoria degli alberi.

**Missione principale:** Raccogli tre semi antichi e risveglia il Cuore di Radice.

**Conclusione:** Il Cuore di Radice consegna ad Andrea un ramo d'argento.

**Sei incarichi secondari progettati:**

1. Semi dispersi
2. Corteccia per gli artigiani
3. Il consiglio di Nyra
4. Le radure nascoste
5. Un talismano di corteccia
6. Passi senza rumore

---

### Capitolo 07 — Le Miniere del Tuono

**Regione:** Bronzacava · **Regno:** Bronzacava

**Guida/alleato:** Tarek, minatore · **Minaccia:** Costrutto ferreo · **Custode:** Colosso del Fulmine

**Trama:** Fulmini attraversano i tunnel di Bronzacava. Un macchinario assorbe il mana dalle vene minerarie.

**Missione principale:** Disattiva il conduttore sotterraneo e stabilizza la vena di tuono.

**Conclusione:** Il minerale si stabilizza. Leon riceve un progetto per una nuova spada.

**Sei incarichi secondari progettati:**

1. Attrezzi per Tarek
2. Schegge di minerale
3. Il turno dei minatori
4. I tunnel laterali
5. Forgia una guardia
6. La resistenza della lama

---

### Capitolo 08 — La Torre del Vento

**Regione:** Altopiano di Aerth · **Regno:** Aerth

**Guida/alleato:** Eris, messaggera · **Minaccia:** Spirito di corrente · **Custode:** Falco delle Quattro Vele

**Trama:** La torre di Aerth si apre solo con il vento giusto. Eris ha perduto la chiave delle correnti.

**Missione principale:** Allinea le quattro vele e raggiungi la camera del vento.

**Conclusione:** Dalla torre vedi il Deserto di Vetro e una stella che si muove contro il cielo.

**Sei incarichi secondari progettati:**

1. Lettere perdute
2. Piume conduttrici
3. La rotta di Eris
4. Le piattaforme
5. Un gancio da scalata
6. Scatto tra le correnti

---

### Capitolo 09 — Il Deserto di Vetro

**Regione:** Dune di Sahr · **Regno:** Sahr

**Guida/alleato:** Samir, cartografo · **Minaccia:** Custode delle dune · **Custode:** Miraggio del Sole

**Trama:** Le città sepolte di Sahr appaiono soltanto all'alba. La mappa di Samir cambia quando il marchio si illumina.

**Missione principale:** Trova la città sepolta e recupera la lente solare.

**Conclusione:** La lente rivela che l'eclissi è un sigillo che si sta consumando.

**Sei incarichi secondari progettati:**

1. Otri per i viandanti
2. Vetro lunare
3. La mappa di Samir
4. Le pietre miliari
5. Una bussola solare
6. Mirare senza sprecare mana

---

### Capitolo 10 — La Biblioteca Sepolta

**Regione:** Catacombe di Orthea · **Regno:** Orthea

**Guida/alleato:** Mira, archivista · **Minaccia:** Custode delle pergamene · **Custode:** Bibliotecario Senza Volto

**Trama:** Sotto Orthea si trova una biblioteca che nessun sovrano ha mai dichiarato propria. Le porte reagiscono alla memoria.

**Missione principale:** Risolvi gli enigmi dell'archivio e trova il secondo volume del Codice.

**Conclusione:** Il Codice racconta che il Primo divise il proprio potere in venti sigilli.

**Sei incarichi secondari progettati:**

1. Pagine fuori posto
2. Inchiostro di quarzo
3. Una lettera per Mira
4. Le sale dimenticate
5. Rilega il Codice
6. Equilibrio tra spada e magia

---

### Capitolo 11 — La Luna Spezzata

**Regione:** Valedorn · **Regno:** Valedorn

**Guida/alleato:** Ayla, osservatrice · **Minaccia:** Eco crepuscolare · **Custode:** Riflesso della Luna

**Trama:** La seconda luna appare incrinata. Ayla studia il cielo da una torre di vetro e il marchio mostra ricordi lontani.

**Missione principale:** Riallinea l'osservatorio e ricomponi il frammento lunare.

**Conclusione:** La luna si ricompone per un istante. Asterion indica il mare.

**Sei incarichi secondari progettati:**

1. Vetri per l'osservatorio
2. Polvere di stella
3. Le osservazioni di Ayla
4. Il crinale argentato
5. Un prisma lunare
6. Tempismo del contrattacco

---

### Capitolo 12 — Le Isole Erranti

**Regione:** Arcipelago di Pelagia · **Regno:** Pelagia

**Guida/alleato:** Neris, capitana · **Minaccia:** Predone delle correnti · **Custode:** Leviatano delle Nebbie

**Trama:** Le isole di Pelagia cambiano posizione seguendo le correnti magiche. Neris deve recuperare le bussole rubate.

**Missione principale:** Riunisci le bussole e raggiungi l'isola che non compare sulle carte.

**Conclusione:** La rotta conduce a un antico confine: i regni erano uniti da un giuramento.

**Sei incarichi secondari progettati:**

1. Provviste per la nave
2. Conchiglie risonanti
3. Il diario di bordo
4. Le scogliere mobili
5. Ripara la bussola
6. Magia sopra le onde

---

### Capitolo 13 — La Guerra dei Sigilli

**Regione:** Confine dei Sette Regni · **Regno:** Alleanza

**Guida/alleato:** Kael e Nyra · **Minaccia:** Sentinella dissonante · **Custode:** Maestro delle Catene

**Trama:** Una forza sconosciuta alimenta la diffidenza tra i regni. Kael e Nyra chiedono prove prima che l'alleanza si spezzi.

**Missione principale:** Riunisci le prove e proteggi il Patto dei Sette.

**Conclusione:** I regni firmano una nuova alleanza. Il sigillo successivo si trova a Noctis.

**Sei incarichi secondari progettati:**

1. Rifornimenti di frontiera
2. Frammenti dei trattati
3. La fiducia di due regni
4. I tre avamposti
5. Crea un emblema comune
6. Tecniche senza rancore

---

### Capitolo 14 — Il Regno Senza Alba

**Regione:** Noctis · **Regno:** Noctis

**Guida/alleato:** Vesper, custode · **Minaccia:** Ombra del crepuscolo · **Custode:** Cavaliere dell'Alba Perduta

**Trama:** Noctis vive sotto un cielo che non conosce il mattino. Le sue lanterne conservano i ricordi dei viandanti.

**Missione principale:** Riaccendi le lanterne e libera il campanile dalla notte immobile.

**Conclusione:** Nel campanile trovi una frase: il potere del Primo nacque da una promessa.

**Sei incarichi secondari progettati:**

1. Olio per le lanterne
2. Ceneri luminose
3. I ricordi di Vesper
4. Le piazze silenziose
5. Una lanterna del viandante
6. Luce e oscurità

---

### Capitolo 15 — Il Drago delle Ceneri

**Regione:** Vulcani di Ashkar · **Regno:** Ashkar

**Guida/alleato:** Rukh, custode · **Minaccia:** Guardiano di cenere · **Custode:** Drago delle Ceneri

**Trama:** Un drago antico dorme sotto il vulcano di Ashkar. Il suo respiro agita la montagna; Rukh conosce un sentiero sicuro.

**Missione principale:** Raggiungi il cratere e placa il Drago delle Ceneri.

**Conclusione:** Il drago ti consegna una scaglia che ricorda il colore del marchio.

**Sei incarichi secondari progettati:**

1. Acqua per i rifugi
2. Minerale vulcanico
3. La promessa di Rukh
4. I ponti di lava
5. Un talismano termico
6. Schivare il respiro ardente

---

### Capitolo 16 — La Prova dei Maestri

**Regione:** Santuario di Eidon · **Regno:** Eidon

**Guida/alleato:** Leon, Elena e i maestri · **Minaccia:** Eco del duellante · **Custode:** Maestro delle Tre Lame

**Trama:** I maestri dei sette regni si riuniscono a Eidon. La prova misura forza, ascolto, movimento e controllo.

**Missione principale:** Supera le tre prove e unisci lama, mana e giudizio.

**Conclusione:** I maestri riconoscono la tua crescita. Il Fendente Invisibile è vicino.

**Sei incarichi secondari progettati:**

1. Preparare il santuario
2. Cristalli per gli istruttori
3. Le lezioni di Elena
4. I tre cortili
5. Il set da viaggio
6. Una sequenza senza errori

---

### Capitolo 17 — Il Nome del Primo

**Regione:** Tempio di Asterion · **Regno:** Antico Eldoria

**Guida/alleato:** La memoria di Asterion · **Minaccia:** Custode del giuramento · **Custode:** Ombra di Asterion

**Trama:** Il tempio sorge dove le mappe dei sette regni si incontrano. La storia sulle pareti contraddice quella dei sovrani.

**Missione principale:** Ricostruisci il giuramento originario e affronta l'ombra del Primo.

**Conclusione:** Il Fendente Invisibile recide i legami della corruzione, non le persone.

**Sei incarichi secondari progettati:**

1. Incisioni da tradurre
2. Pietra di memoria
3. Le domande di Mira
4. Le sale del tempio
5. Il mantello del Primo
6. Controllo del mana

---

### Capitolo 18 — L'Eclissi Imminente

**Regione:** Capitale di Eldoria · **Regno:** Alleanza

**Guida/alleato:** Gli alleati dei sette regni · **Minaccia:** Frammento del Vuoto · **Custode:** Araldo dell'Eclissi

**Trama:** Le due lune si avvicinano. Un'ombra attraversa la capitale e i sigilli si spengono uno dopo l'altro.

**Missione principale:** Difendi la capitale e riattiva i sette pilastri dell'alleanza.

**Conclusione:** I sette pilastri si accendono. L'ombra si ritira oltre il cielo.

**Sei incarichi secondari progettati:**

1. Rifornimenti per la capitale
2. Schegge dei pilastri
3. Le lettere degli alleati
4. I sette quartieri
5. L'armatura finale
6. La guardia dell'Eclissi

---

### Capitolo 19 — La Lama e il Vuoto

**Regione:** Soglia Astrale · **Regno:** Oltre Eldoria

**Guida/alleato:** La voce del sigillo · **Minaccia:** Frammento astrale · **Custode:** Il Vuoto Insonne

**Trama:** Oltre la soglia restano ricordi sospesi. Il Vuoto mostra una versione di Andrea priva di legami.

**Missione principale:** Ricomponi i ricordi e raggiungi il nucleo del Vuoto.

**Conclusione:** Il Fendente Invisibile si manifesta. Ora sai cosa protegge davvero.

**Sei incarichi secondari progettati:**

1. Ricordi dispersi
2. Cristalli astrali
3. Le voci dei compagni
4. I frammenti del cielo
5. Il sigillo completo
6. La prova della lama invisibile

---

### Capitolo 20 — Rebirth of the Sword

**Regione:** Trono delle Due Lune · **Regno:** Eldoria

**Guida/alleato:** Tutti gli alleati · **Minaccia:** Custode dell'Eclissi · **Custode:** L'Eclissi Vivente

**Trama:** Le due lune si fermano sopra Eldoria. Il trono antico appare tra le stelle e venti sigilli attendono la scelta di Andrea.

**Missione principale:** Affronta l'Eclissi Vivente e scegli il destino dei sette regni.

**Conclusione:** L'Eclissi si dissolve. Il futuro di Eldoria appartiene a tutti i suoi abitanti.

**Sei incarichi secondari progettati:**

1. L'ultimo rifornimento
2. Le reliquie dei sette regni
3. Un messaggio per ogni alleato
4. Il percorso delle due lune
5. L'equipaggiamento del Primo
6. La tecnica senza esitazione


## Milestone di completamento

1. **Struttura narrativa:** 28 capitoli e 144 nomi di incarichi secondari definiti (sei per capitolo).
2. **Implementazione di gioco:** registro, accesso ai capitoli, incarichi, ondate, dispositivi, boss, materiali, crafting, impostazioni e backup del salvataggio.
3. **Da completare prima di dichiarare la campagna pronta per la pubblicazione:** mappe/dungeon unici per tutti i regni, missioni secondarie con scene e dialoghi dedicati, boss con pattern e fasi distinti, bilanciamento della progressione, test su desktop/mobile e playtest del tempo totale.


## Nuovo livello di avventura: 28 dungeon regionali

Il modulo `web-client/dungeons.js` aggiunge un dungeon narrativo per ogni capitolo della campagna. Ogni dungeon ha identità locale (nome, palette, architettura, tre prove e tre scene), un PNG con ruolo e dialogo dedicati, una creatura regionale, un boss nominativo, una reliquia e tre incarichi facoltativi. I boss usano silhouette, colori, statistiche e pattern selezionati per capitolo.

Le decisioni di storia determinano il tratto dominante (misericordia, verità, unità, segretezza o risolutezza). Questo può aprire una camera segreta, aggiungere una prova o attivare un'eco alleata. Dopo il boss, il giocatore decide se condividere, studiare o sigillare la reliquia. La decisione modifica tratti, legami, inventario e flag persistenti, così i dungeon successivi possono riconoscere le scelte precedenti.

Ogni dungeon propone:
- 3 sigilli/enigmi con scene locali;
- 3 incarichi opzionali: tre frammenti, tre creature e un incontro con il personaggio;
- 1 boss e 1 reliquia regionale;
- uscita con conservazione del progresso e ripresa successiva;
- ricompense e decisioni permanenti per quel salvataggio.

**Stato QA:** sintassi JavaScript controllata per `game.js`, `campaign.js`, `dungeons.js` e `story.js`. Non è ancora stato eseguito un playtest umano nel browser; collisioni, percorsi, bilanciamento, mobile e durata effettiva restano da verificare. La stima di 172 ore (stima da verificare) è un obiettivo di progetto, non una misurazione.


## Atlante esplorabile: città, villaggi e dungeon

Il modulo `web-client/worldmaps.js` collega 18 profili regionali, dal nucleo dei Sette Regni ai domini antichi della parte finale. Per ogni regione vengono generate cinque destinazioni esplorabili: città, villaggio, primo livello sotterraneo, livello profondo e area segreta. L'insieme comprende 110 destinazioni accessibili dall'Atlante, con sblocco legato al capitolo.

Le città e i villaggi hanno geometrie di edifici e percorsi differenti e un personaggio locale con dialoghi. I due livelli del dungeon sono aree distinte: il primo ospita gruppi di creature regionali e, una volta liberato, apre la scala al livello profondo. Le camere segrete si rivelano interagendo con un punto nascosto e possono aprire anche l'accesso al livello inferiore. La scena e la ricompensa della camera variano in base al tratto dominante (verità, segretezza, unità, misericordia o risolutezza), così le partite successive possono scoprire un esito diverso. Ogni regione usa una palette, un terreno, un'architettura e una descrizione propri.

I luoghi visitati, le conversazioni e i passaggi segreti sono registrati nel salvataggio. Le mappe sono attualmente generate da profili e modelli procedurali: non sono 90 mappe disegnate singolarmente. La verifica tecnica comprende il caricamento del modulo, la generazione delle 90 voci nell'Atlante, ingresso in città, dialogo con il PNG, combattimenti del primo livello, sblocco e accesso al secondo livello e rivelazione del passaggio segreto. La verifica nel browser reale, il bilanciamento e il controllo di tutte le collisioni restano da fare.


## Nuovo arco narrativo post-Eclissi: capitoli XXI–XXIV

La storia principale prosegue con quattro capitoli di epilogo giocabile, portando la campagna a 28 capitoli e le decisioni permanenti a 24 (72 alternative complessive).

| Capitolo | Arco | Personaggi centrali | Boss |
|---|---|---|---|
| XXI | Le Cronache dei Compagni | Mira, Sera, Leon | Il Custode delle Cronache |
| XXII | Il Mare delle Promesse | Liora, Neris | Abissarca delle Correnti |
| XXIII | Le Radici del Primo | Nyra, Rukh | Colosso della Memoria |
| XXIV | L'Alba dei Sette | Leon, Elena, tutti gli alleati | Il Sovrano Senza Nome |

Ogni capitolo aggiunge dialoghi specifici per i personaggi, una missione principale, un boss nominato, tre dispositivi narrativi, sei incarichi secondari (cinque commissioni brevi e una missione di percorso) e una decisione a tre vie. Le scelte pregresse sui ricordi, le sorgenti, il drago e i semi influenzano le introduzioni e gli obiettivi dell'epilogo. Il bivio del capitolo XX è stato trasformato nella scelta del primo patto di ricostruzione; il finale definitivo viene scelto al capitolo XXIV.

I salvataggi che avevano già completato il capitolo XX sbloccano il capitolo XXI. Il totale progettuale passa a 24 missioni principali, 168 missioni secondarie di base, 140 commissioni rapide, 24 missioni di percorso e 72 incarichi nei dungeon: 448 incarichi complessivi, dei quali 360 opzionali. Questi numeri descrivono contenuti registrati nel sistema, non una durata verificata: servono playtest, bilanciamento e revisione della progressione prima di fissare una nuova stima di ore.


## Espansione XXV–XXVIII — le Terre oltre le Due Lune

La campagna prosegue con quattro capitoli giocabili aggiuntivi, portando il totale a 28. L'arco esplora l'identità, le rotte e il primo giuramento di Eldoria:

| Capitolo | Regione | Personaggi centrali | Boss |
|---|---|---|---|
| XXV — La Città delle Maschere | Veyra | Mira, Samir | Maestra delle Maschere |
| XXVI — La Biblioteca delle Stelle | Caelora | Ayla, Eris | Cartografo del Firmamento |
| XXVII — Il Treno delle Terre Perdute | Meridia | Tarek, Neris | Locomotiva del Vuoto |
| XXVIII — Il Patto dei Nomi | Orun | Leon, Elena | Notaio Eterno |

Ogni capitolo aggiunge una decisione a tre vie, una missione principale, sei secondarie di base, cinque commissioni rapide, una missione di percorso, un dungeon con tre prove e tre incarichi opzionali. L'arco finale è ora al capitolo XXVIII. Le mappe di Veyra, Caelora, Meridia e Orun sono profili esplorabili procedurali nell'Atlante, non mappe disegnate singolarmente.

Il catalogo passa a 28 missioni principali, 168 secondarie, 140 commissioni rapide, 28 missioni di percorso e 84 incarichi nei dungeon: 448 incarichi registrati, di cui 420 facoltativi. La stima di durata va ricalcolata e verificata con playtest; il conteggio degli incarichi non dimostra da solo una durata effettiva.
