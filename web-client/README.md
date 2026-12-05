# ECLISSI — Rebirth of the Sword

RPG fantasy single-player in pixel art, pensato per browser desktop e smartphone.

## Campagna

- 20 capitoli attraverso i sette regni di Eldoria.
- 20 missioni principali con guide, minacce, custodi, introduzioni e conclusioni.
- 120 incarichi secondari, sei per capitolo; quelli di Lyth si sbloccano dopo aver completato il Capitolo I e si affrontano tornando a Lyth dal registro dei capitoli.
- Obiettivo di durata di progetto: circa 108 ore (48 ore di trama principale + 60 ore di missioni secondarie).
- Questa durata è una stima, non un risultato validato da 100 ore di playtest. Mappe uniche, quest narrative approfondite, bilanciamento e playtest restano necessari.

## Sistemi presenti

- Esplorazione 2D pixel art con palette, landmark, props regionali con collisioni e minimappa.
- Combattimento in tempo reale con spada, magia, scatto, custodi a due fasi e attacchi a distanza.
- Mission board, diario, inventario, abilità, compagni, atlante dei sette regni e pannello capitoli.
- Incarichi secondari con progressione, XP e ricompense.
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

- [Piano dei 20 capitoli e missioni](../docs/CAMPAIGN_DESIGN.md)
- [Guida del Capitolo I](../docs/CHAPTER_I_GUIDE.md)

## Nota di sviluppo

Questa è una build di sviluppo estesa. La scaletta dei 20 capitoli è presente nel codice, ma non equivale ancora a 100 ore di gioco validate. Prima di dichiararla release completa occorrono contenuti regionali davvero distinti, dialoghi/quest approfonditi, test di giocabilità e bilanciamento.
