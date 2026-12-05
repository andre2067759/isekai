# ECLISSI — Rebirth of the Sword

RPG fantasy single-player in pixel art, progettato per browser desktop e smartphone.

## Campagna

- 28 capitoli, dal prologo di Andrea a Lyth fino al Patto dei Nomi a Orun.
- 28 missioni principali con guide, personaggi, minacce, custodi, introduzioni e conclusioni.
- 28 decisioni narrative permanenti con tre alternative ciascuna: 84 alternative scritte e conseguenze su tratti, legami, dialoghi e missioni successive.
- 168 missioni secondarie di base, 140 commissioni rapide, 28 missioni di percorso e 84 incarichi nei dungeon: 448 incarichi registrati, di cui 420 facoltativi.
- 28 dungeon narrativi con PNG, creature regionali, boss nominativi, tre prove e tre incarichi facoltativi.
- Atlante esplorabile con 22 profili regionali e cinque destinazioni procedurali per regione: città, villaggio, primo livello, livello profondo e area segreta (110 destinazioni generate).
- Le scelte dei capitoli precedenti modificano scene, dialoghi, obiettivi e alcuni esiti successivi.

L'obiettivo di durata è da ricalcolare dopo l'espansione. Qualsiasi stima in ore è progettuale, non misurata: servono playtest completi per verificare durata, bilanciamento e rigiocabilità. I layout e le destinazioni dell'Atlante sono generati da profili procedurali, non sono tutti disegnati singolarmente.

## Capitoli XXV–XXVIII

| Capitolo | Regione | Personaggi centrali | Boss |
|---|---|---|---|
| XXV — La Città delle Maschere | Veyra | Mira, Samir | Maestra delle Maschere |
| XXVI — La Biblioteca delle Stelle | Caelora | Ayla, Eris | Cartografo del Firmamento |
| XXVII — Il Treno delle Terre Perdute | Meridia | Tarek, Neris | Locomotiva del Vuoto |
| XXVIII — Il Patto dei Nomi | Orun | Leon, Elena | Notaio Eterno |

Il capitolo XXVIII contiene la decisione conclusiva. I salvataggi che avevano già completato il capitolo XXIV sbloccano il capitolo XXV.

## Sistemi presenti

- Esplorazione 2D pixel art con palette, landmark, props regionali, collisioni e minimappa.
- Combattimento in tempo reale con spada, magia, scatto, custodi a due fasi e attacchi a distanza.
- Mission board, commissioni rapide, missioni di percorso, Diario delle Scelte, inventario, abilità, compagni, atlante e pannello capitoli.
- Tratti narrativi, legami con i personaggi e flag persistenti.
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

- [Piano dei 28 capitoli e missioni](../docs/CAMPAIGN_DESIGN.md)
- [Sistema di storia ramificata e decisioni](../docs/STORY_BRANCHING.md)
- [Guida del Capitolo I](../docs/CHAPTER_I_GUIDE.md)

## Stato di sviluppo

Questa è una build di sviluppo estesa, non una release completa. I file JavaScript sono sottoposti a controlli di sintassi, ma restano necessari playtest reali su desktop e mobile, verifica di ogni percorso narrativo, collisioni, bilanciamento, accessibilità e durata. Non è stato eseguito alcun deployment.
