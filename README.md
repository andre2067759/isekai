# ECLISSI — Rebirth of the Sword

**ECLISSI** è un RPG fantasy single-player in 2D pixel art, giocabile nel browser su PC e dispositivi mobili. Segui Andrea nel mondo di Eldoria, sviluppa il Marchio del Primo Spadaccino e affronta una campagna narrativa con scelte persistenti.

## Avvia il gioco

Apri la cartella [web-client](web-client/) e segui le istruzioni nel suo [README](web-client/README.md).

- Per una prova locale: servi la cartella `web-client` con un server statico locale e apri la pagina nel browser.
- Per l'installazione come app: pubblica prima il sito tramite GitHub Pages (workflow manuale) e apri l'indirizzo HTTPS.
- Su PC sono supportati i browser moderni; su Android è consigliato Chrome.

## Contenuti attuali

- **32 capitoli** principali e **32 decisioni narrative**, con tre alternative ciascuna.
- **32 dungeon**, **26 profili regionali** e boss con archetipi e seconda fase.
- Missioni principali, secondarie, commissioni, missioni di percorso e missioni personali dei compagni.
- Esplorazione in tempo reale, combattimento con spada, magia, scatto e Fendente Invisibile.
- Diario delle scelte, legami, inventario, abilità, equipaggiamento, atlante e salvataggi locali.
- PWA installabile, con cache offline dei file principali dopo il primo caricamento online.

I conteggi descrivono i contenuti registrati nei dati di gioco. La durata, il bilanciamento e tutti i percorsi narrativi richiedono ancora playtest completi.

## Struttura del repository

- `web-client/` — gioco, interfaccia, sistemi, PWA e guida all'avvio.
- `docs/` — design della campagna, guida al capitolo iniziale, combattimento, progressione e storia ramificata.
- `.github/workflows/eclissi-pages.yml` — pubblicazione manuale su GitHub Pages.

## Pubblicazione

Il workflow **Deploy ECLISSI web demo** è manuale e pubblica soltanto `web-client/`. Non parte automaticamente a ogni commit. Per usarlo, abilita GitHub Pages nelle impostazioni del repository con sorgente **GitHub Actions**, poi avvia il workflow dalla scheda Actions.

## Stato

Progetto in sviluppo. I controlli statici e la compilazione degli script non sostituiscono il collaudo nel browser su dispositivi reali. Non è ancora una release definitiva.
