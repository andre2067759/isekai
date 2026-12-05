# ECLISSI — Rebirth of the Sword

RPG fantasy single-player in pixel art per browser desktop e smartphone. Il protagonista è Andrea, rinato nel Villaggio di Lyth con il Marchio del Primo Spadaccino.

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

## Sistemi presenti

- Esplorazione 2D pixel art con palette, landmark, props regionali, collisioni e minimappa.
- Combattimento in tempo reale con spada, magia, scatto e Fendente Invisibile.
- Mission board, commissioni, missioni di percorso, Diario delle Scelte, inventario, XP, abilità, compagni, atlante e pannello capitoli.
- Tratti narrativi, legami con i personaggi e flag persistenti.
- Raccolta di materiali, creazione di equipaggiamento e salvataggi locali.
- Controlli touch e tastiera; impostazioni per difficoltà, volume, scala UI ed effetti.

## Avvio

Apri `web-client/index.html` in un browser moderno. Non è richiesta una connessione a servizi esterni per il gameplay. Per pubblicare GitHub Pages occorre abilitare Pages nelle impostazioni del repository con sorgente GitHub Actions; il deployment resta manuale e non è stato eseguito.

## Comandi

| Azione | Tastiera | Touch |
|---|---|---|
| Muovi | WASD / frecce | D-pad |
| Interagisci | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |
| Fendente Invisibile | X | FENDENTE |

## Documentazione

- [Piano dei 32 capitoli e missioni](../docs/CAMPAIGN_DESIGN.md)
- [Storia ramificata e missioni dei compagni](../docs/STORY_BRANCHING.md)
- [Guida del Capitolo I](../docs/CHAPTER_I_GUIDE.md)

## Stato di sviluppo

Questa è una build di sviluppo estesa, non una release completa. I controlli di sintassi JavaScript non sostituiscono il playtest reale. Restano da verificare ogni percorso narrativo, bilanciamento, collisioni, accessibilità, salvataggi e durata su desktop e mobile. La durata effettiva non è ancora stata misurata. Non è stato eseguito alcun deployment.
