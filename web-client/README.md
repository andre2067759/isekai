# ECLISSI — Rebirth of the Sword

RPG fantasy single-player in pixel art per browser desktop e smartphone. Il protagonista è Andrea, rinato nel Villaggio di Lyth con il Marchio del Primo Spadaccino.

## ECLISSI 1.0.1 · Correzione di avvio

La versione 1.0.1 risolve il problema che poteva lasciare visibile lo sfondo del titolo al posto del villaggio. Dopo aver scaricato il pacchetto aggiornato e riavviato il server locale, Andrea e i personaggi del villaggio vengono disegnati correttamente. La cache PWA è stata aggiornata.

## Campagna aggiornata

- **32 capitoli principali**, dal risveglio del Marchio fino al Cuore Senza Confini.
- **32 decisioni narrative**, tre alternative ciascuna: 96 opzioni scritte, con tratti, legami e flag persistenti.
- **32 dungeon** con PNG, tre prove, reliquie, incarichi facoltativi e boss.
- **192 missioni secondarie di base** (sei per capitolo), **160 commissioni rapide**, **32 missioni di percorso**, **96 incarichi nei dungeon** e **4 missioni personali dei compagni**: 516 incarichi registrati, di cui 484 facoltativi.
- **26 profili regionali** nell'Atlante; le destinazioni vengono generate proceduralmente. Non sono 32 mappe disegnate singolarmente.
- Le missioni personali di Neris, Sera, Leon/Tarek e del gruppo cambiano in base alla fiducia, ai flag e alle scelte precedenti.

## Nuovi capitoli XXIX–XXXII

| Capitolo | Regione | Personaggi centrali | Boss |
|---|---|---|---|
| XXIX — Il Faro delle Maree Inverse | Thalassar | Neris, Liora | Regina delle Maree Inverse |
| XXX — La Cattedrale dei Sogni | Vespera | Sera, Mira | Direttrice del Coro Onirico |
| XXXI — La Forgia delle Costellazioni | Asterforge | Leon, Tarek | Fabbro delle Stelle Cadute |
| XXXII — Il Cuore Oltre le Lune | Oltre il Firmamento | Asterion e tutti i compagni | Il Cuore Senza Confini |

Il capitolo XXXII contiene la decisione conclusiva. I salvataggi che avevano già completato il capitolo XXVIII sbloccano il XXIX.

## Boss e scene animate

- Otto archetipi di attacco a distanza: colpo mirato, ventaglio, doppio colpo, anello radiale, schema a croce, raffica ampia, ventaglio rapido e spirale.
- Silhouette e dettagli visivi differenti per otto famiglie di boss.
- Seconda fase sotto metà energia, con aumento di ritmo e una breve transizione animata.
- Entrate dei boss con overlay cinematico pixel-art, anelli luminosi, particelle e titolo del custode.
- Gli archetipi vengono riutilizzati tra i boss: non sono 32 intelligenze artificiali completamente indipendenti.

## Revisione visiva e audio

- Interfaccia ridisegnata con gerarchia più chiara, pannelli leggibili, contrasti migliori e pulsanti coerenti.
- Layout touch riorganizzato: D-pad più ampio, sei azioni in griglia a tre colonne, aree di pressione più grandi e feedback al tocco.
- Layout dedicato all'orientamento orizzontale su schermi piccoli.
- Nuova musica ambientale originale generata con Web Audio, con armonie differenti per villaggio e foresta; effetti sonori meno aggressivi.
- La musica parte dopo l'attivazione audio da parte del giocatore, in rispetto alle regole dei browser mobili.

## Sistemi presenti

- Esplorazione 2D pixel art con palette, landmark, props regionali, collisioni e minimappa.
- Combattimento in tempo reale con spada, magia, scatto e Fendente Invisibile.
- Mission board, commissioni, missioni di percorso, Diario delle Scelte, inventario, XP, abilità, compagni, atlante e pannello capitoli.
- Tratti narrativi, legami con i personaggi e flag persistenti.
- Raccolta di materiali, creazione di equipaggiamento, alchimia e pozioni utilizzabili anche in combattimento.
- Recupero dopo sconfitta con checkpoint, penalità lieve e riposo nei luoghi sicuri.
- Controlli touch e tastiera; impostazioni per difficoltà, volume, scala UI ed effetti.
- PWA installabile da browser desktop e Android, con icona dedicata, avvio standalone e cache offline dei file principali.

## Avvio e installazione come app

Per una prova locale su Windows, fai doppio clic su `Avvia-ECLISSI.bat`: avvia un piccolo server locale e apre il gioco in Chrome/Edge. Per fermarlo, usa `Chiudi-ECLISSI.bat`. Il server locale usa `localhost`, considerato contesto sicuro dai browser moderni, quindi consente di installare la PWA anche senza pubblicare il sito. Mantieni attivo il server mentre usi l'app locale. Per Android e per condividere l'app tramite Internet, pubblica il sito su GitHub Pages: la PWA pubblica richiede HTTPS.

### Installazione su PC Windows

**Metodo locale, senza pubblicare il gioco**
1. Scarica il repository come ZIP da GitHub ed estrailo.
2. Apri la cartella `web-client`.
3. Fai doppio clic su `Avvia-ECLISSI.bat`. Se Windows chiede conferma per PowerShell, autorizza l'avvio dello script incluso nel pacchetto.
4. In Chrome o Edge premi **INSTALLA APP** nel gioco, oppure apri il menu del browser e scegli **Installa ECLISSI**.
5. L'icona installata apre `http://localhost:8765`: il server locale deve essere attivo. Per avviarlo nuovamente usa `Avvia-ECLISSI.bat`; per fermarlo usa `Chiudi-ECLISSI.bat`.

**Metodo online, tramite GitHub Pages**
1. Pubblica il sito con il workflow manuale `Deploy ECLISSI web demo` nelle Actions del repository.
2. Apri l'indirizzo HTTPS pubblicato con Chrome o Edge.
3. Premi **INSTALLA APP** nel gioco o scegli **Installa ECLISSI** dal browser.
4. Avvia ECLISSI dal menu Start o dall'elenco delle app.

### Installazione Android come app nativa (consigliata)

1. Apri [Build ECLISSI Android nelle Actions](https://github.com/andre2067759/isekai/actions/workflows/android-apk.yml).
2. Apri l'ultima esecuzione completata con esito positivo e scarica lo ZIP `ECLISSI-Android` dalla sezione **Artifacts**.
3. Estrai lo ZIP, copia `ECLISSI-Android.apk` sul telefono e aprilo.
4. Conferma l'installazione richiesta da Android e avvia ECLISSI dall'icona delle app.

Questa versione contiene il gioco completo nell'APK: non richiede GitHub Pages, server o Internet per giocare. La build viene preparata da GitHub Actions.

### Installazione Android come PWA

1. Pubblica il sito su GitHub Pages e apri il suo indirizzo HTTPS con Chrome.
2. Tocca **INSTALLA APP** nel gioco. Se Chrome non mostra ancora il comando automatico, apri il menu ⋮ e scegli **Installa app** oppure **Aggiungi a schermata Home**.
3. Conferma: comparirà l'icona ECLISSI tra le app o nella schermata Home.

La prima apertura della versione online richiede Internet; dopo la cache iniziale, i file principali funzionano offline. La versione Windows locale non necessita di Internet ma richiede che il server locale resti attivo. I salvataggi restano nel browser di quel dispositivo: usa **Esporta salvataggio** nelle Impostazioni per conservarne una copia JSON o trasferirla manualmente; la sincronizzazione cloud non è attualmente implementata. La PWA non è un APK e non viene installata dal file `index.html` aperto direttamente.

Per GitHub Pages occorre abilitare Pages nelle impostazioni del repository con sorgente GitHub Actions. Il workflow resta manuale: il deployment non è stato eseguito.

## Comandi

| Azione | Tastiera | Touch |
|---|---|---|
| Muovi | WASD / frecce | D-pad |
| Interagisci | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |
| Fendente Invisibile | X | FENDENTE |
| Oggetto rapido | R | OGGETTO |

## Documentazione

- [Piano dei 32 capitoli e missioni](../docs/CAMPAIGN_DESIGN.md)
- [Storia ramificata e missioni dei compagni](../docs/STORY_BRANCHING.md)
- [Guida del Capitolo I](../docs/CHAPTER_I_GUIDE.md)

## Stato di sviluppo

Questa è una build di sviluppo estesa, non una release completa. I controlli di sintassi JavaScript non sostituiscono il playtest reale. Restano da verificare ogni percorso narrativo, bilanciamento, collisioni, accessibilità, salvataggi e durata su desktop e mobile. La durata effettiva non è ancora stata misurata. Non è stato eseguito alcun deployment.
