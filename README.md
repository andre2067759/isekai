# ECLISSI — Rebirth of the Sword

**ECLISSI** è un RPG fantasy single-player in 2D pixel art, giocabile nel browser su PC e dispositivi mobili. Segui Andrea nel mondo di Eldoria, sviluppa il Marchio del Primo Spadaccino e affronta una campagna narrativa con scelte persistenti.

## Avvia il gioco

Apri [web-client](web-client/) per la versione browser e consulta il suo [README](web-client/README.md).

- **Windows:** avvia `web-client/Avvia-ECLISSI.bat`, poi installa l'app da Chrome o Edge.
- **Android:** scarica l'APK dall'ultimo workflow riuscito [Build ECLISSI Android](https://github.com/andre2067759/isekai/actions/workflows/android-apk.yml), nella sezione **Artifacts**. Estrai lo ZIP e installa `ECLISSI-Android.apk`. La build include il gioco e funziona offline.
- **Browser/PWA:** GitHub Pages resta un'alternativa web facoltativa; non è necessaria per l'APK Android.

## Contenuti attuali

- **32 capitoli** principali e **32 decisioni narrative**, con tre alternative ciascuna.
- **32 dungeon**, **26 profili regionali** e boss con archetipi e seconda fase.
- Missioni principali, secondarie, commissioni, missioni di percorso e missioni personali dei compagni.
- Esplorazione in tempo reale, combattimento con spada, magia, scatto e Fendente Invisibile.
- Diario delle scelte, legami, inventario, abilità, equipaggiamento, atlante, pausa e salvataggi locali con copia di sicurezza.
- PWA installabile, con cache offline dei file principali dopo il primo caricamento online.

I conteggi descrivono i contenuti registrati nei dati di gioco. La durata, il bilanciamento e tutti i percorsi narrativi richiedono ancora playtest completi.

## Struttura del repository

- `web-client/` — gioco, interfaccia, sistemi, PWA e guida all'avvio.
- `docs/` — design della campagna, guida al capitolo iniziale, combattimento, progressione e storia ramificata.
- `android-app/` — app Android offline basata su WebView.
- `.github/workflows/android-apk.yml` — build APK e pubblicazione nelle Releases quando viene creato un tag `v*`.
- `.github/workflows/eclissi-pages.yml` — pubblicazione web facoltativa su GitHub Pages.

## Pubblicazione

L'APK Android viene costruito automaticamente da GitHub Actions a ogni aggiornamento di `main`; una release scaricabile viene pubblicata quando viene creato un tag di versione. La versione Windows locale non dipende da GitHub Pages. La pubblicazione PWA online è facoltativa e richiede che GitHub Pages sia abilitato.

## Stato

**ECLISSI 1.0.1 — edizione completa con correzione di avvio.** La release consolida la campagna, il combattimento, la progressione, l'interfaccia touch, la pausa, i salvataggi con copia di sicurezza e il pacchetto Android offline. I controlli automatici e la compilazione Android verificano il progetto, ma non sostituiscono il collaudo manuale su browser e dispositivi reali.
