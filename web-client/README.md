# ECLISSI — Rebirth of the Sword

RPG fantasy single-player in pixel art, pensato per browser desktop e smartphone.

## Campagna

- 28 capitoli attraverso i sette regni e le nuove terre oltre le Due Lune.ni di Eldoria, con quattro capitoli di epilogo giocabile.
- 28 missioni principali con guide, minacce, custodi, introduzioni e conclusioni.n guide, minacce, custodi, introduzioni e conclusioni.
- 28 decisioni narrative permanenti, tre alternative ciascuna (84 alternative scritte), con conseguenze su tratti, legami, dialoghi successivi e missioni di percorso.nenti, tre alternative ciascuna (72 alternative scritte), con conseguenze su tratti, legami, dialoghi successivi, missioni di percorso e finali.
- 168 missioni secondarie, 140 commissioni rapide, 28 missioni di percorso e 84 incarichi nei dungeon: 420 incarichi facoltativi oltre alle 28 missioni principali.ni rapide, 24 missioni di percorso e 72 incarichi nei dungeon: 372 incarichi facoltativi oltre alle 24 missioni principali.
- Le 100 commissioni rapide hanno titoli e descrizioni regionali distinti; le missioni di percorso cambiano in base al tratto dominante, con fino a 100 combinazioni tra regioni e percorsi.
- Obiettivo di durata di progetto: circa 172 ore (obiettivo di progetto da verificare) per trama principale, secondarie, commissioni rapide e missioni di percorso; i dungeon restano fuori da questa stima. Le scelte rendono inoltre le partite successive differenti.
- Questa durata è una stima, non un risultato validato da 100 ore di playtest. Mappe overworld dedicate, quest narrative ancora più approfondite, bilanciamento e playtest restano necessari. I nuovi dungeon ampliano il contenuto, ma il loro tempo non è ancora incluso nella stima di 123 ore.

## Sistemi presenti

- Esplorazione 2D pixel art con palette, landmark, props regionali con collisioni e minimappa.
- Combattimento in tempo reale con spada, magia, scatto, custodi a due fasi e attacchi a distanza.
- Mission board, commissioni rapide, missioni di percorso ramificate, Diario delle Scelte, inventario, abilità, compagni, atlante dei sette regni e pannello capitoli.
- 24 bivi narrativi salvati in modo permanente, con 72 possibili esiti, legami con i personaggi e conseguenze a distanza negli obiettivi e nei dialoghi dei capitoli 2–20, nei legami e nell'epilogo.
- Incarichi secondari e commissioni rapide con progressione, XP e ricompense.
- Raccolta di materiali e creazione di equipaggiamento.
- Impostazioni: difficoltà, volume, scala UI, effetti ambientali, scosse schermo e salvataggio automatico.
- Temi chiptune regionali ed effetti sintetizzati via Web Audio.
- Salvataggio locale esportabile/importabile in JSON.
- Controlli touch e tastiera.

## Avvio

Apri `web-client/index.html` in un browser moderno. Non è richiesta una connessione a servizi esterni per il gameplay. Per la pubblicazione GitHub Pages occorre abilitare Pages nelle impostazioni del repository con sorgente GitHub Actions; la pubblicazione non viene eseguita in questa fase.

## Comandi

| Azione | Tastiera | Touch |
|---|---|---|
| Muovi | WASD / frecce | D-pad |
| Interagisci | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |
| Fendente Invisibile (dal capitolo 19) | X | FENDENTE |

## Documentazione

- [Piano dei 24 capitoli e missioni](../docs/CAMPAIGN_DESIGN.md)
- [Sistema di storia ramificata e decisioni](../docs/STORY_BRANCHING.md)
- [Guida del Capitolo I](../docs/CHAPTER_I_GUIDE.md)

## Nota di sviluppo

Questa è una build di sviluppo estesa. Le circa 172 ore (obiettivo di progetto da verificare) sono un obiettivo di progettazione, non una durata verificata con un playtest umano completo. La campagna è giocabile come struttura ramificata, ma dialoghi, missioni, mappe e conseguenze richiedono ancora playtest e bilanciamento prima di poter garantire una durata reale.


## Dungeon regionali e avventure ramificate

La build include ora un modulo dedicato a **28 dungeon narrativi**, uno per capitolo, con:
- ambientazione, palette, nome e struttura di sala distinti;
- un personaggio secondario originale per dungeon, con dialogo e ruolo regionale;
- creature regionali e un boss nominativo con statistiche e silhouette variabili;
- tre sigilli/enigmi con scene narrative specifiche;
- tre incarichi facoltativi per dungeon (raccolta di frammenti, caccia alle creature, incontro con il PNG);
- reliquia e ricompensa uniche, più una decisione finale tra condivisione, studio o sigillo;
- una stanza segreta condizionata dal tratto Verità, una prova supplementare per Risolutezza e un'eco alleata per Unità;
- salvataggio del dungeon e possibilità di uscire e riprendere la stessa esplorazione.

Le decisioni sulle reliquie aggiornano tratti, legami, inventario e flag narrativi, che possono modificare i dialoghi e le prove dei dungeon successivi. Il modulo è una nuova base giocabile da rifinire: la varietà di layout, l'accessibilità dei passaggi, il bilanciamento e i tempi reali richiedono ancora playtest su browser desktop e mobile. Le 123 ore restano una stima-obiettivo di progetto, non una durata verificata.


## Regioni esplorabili e dungeon multilivello

Il nuovo modulo `web-client/worldmaps.js` introduce 18 regioni collegate all'avanzamento della campagna e cinque destinazioni per ciascuna regione: città, villaggio, primo livello del dungeon, livello profondo e area segreta. L'Atlante consente di raggiungere i luoghi già sbloccati.

Le mappe hanno palette, terreni, percorsi, architetture e punti d'interesse regionali. Città e villaggi ospitano un personaggio locale con dialoghi; i dungeon hanno incontri con creature regionali. Sconfiggere tutte le creature del primo livello apre la discesa al livello profondo; il passaggio segreto può rivelare una camera nascosta e sbloccare la discesa. I luoghi visitati e i segreti scoperti vengono conservati nel salvataggio. La rivelazione segreta assume una forma diversa in base al tratto dominante (verità, segretezza, unità, misericordia o risolutezza) e assegna una ricompensa coerente.

Il sistema genera 90 destinazioni da 18 profili regionali e cinque tipi di mappa. Si tratta di mappe procedurali con strutture e geometrie regionali, non ancora di 90 livelli disegnati a mano. Sono ancora necessari playtest su browser, verifica dei passaggi e delle collisioni, revisione dei dialoghi e bilanciamento degli incontri. Nessun deployment automatico è stato avviato.


## Espansione della campagna: capitoli XXI–XXIV

La campagna passa da 20 a 24 capitoli. I capitoli XXI–XXIV sono un arco successivo all'Eclissi:

- **XXI – Le Cronache dei Compagni:** Mira e Sera ricostruiscono i ricordi degli alleati e affrontano il Custode delle Cronache.
- **XXII – Il Mare delle Promesse:** Liora e Neris devono rinnovare il patto delle rotte e affrontare l'Abissarca delle Correnti.
- **XXIII – Le Radici del Primo:** Nyra e Rukh seguono il giuramento originario nel Giardino sotto Aster e affrontano il Colosso della Memoria.
- **XXIV – L'Alba dei Sette:** Leon, Elena e gli alleati affrontano il Sovrano Senza Nome. La scelta conclusiva determina il finale.

Ogni nuovo capitolo contiene dialoghi dedicati, una missione principale, un boss nominato, tre dispositivi narrativi, sei missioni secondarie di base (cinque commissioni rapide e una missione di percorso) e un bivio permanente con tre alternative. Le decisioni dei capitoli precedenti modificano introduzioni e obiettivi dei nuovi capitoli. Le nuove scelte portano il totale a 24 decisioni principali e 72 alternative scritte.

I salvataggi che avevano già completato il capitolo XX sbloccano il nuovo capitolo XXI. La stima di durata della campagna è da ricalcolare con playtest: il nuovo obiettivo di circa 172 ore (obiettivo di progetto da verificare) non è una durata misurata e non va considerato una garanzia.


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
