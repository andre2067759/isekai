# ECLISSI per Android

Questa app Android contiene direttamente i file di `web-client/`: il gioco è disponibile offline e non richiede GitHub Pages, un server o una connessione dopo l'installazione.

## Installazione

1. Apri la sezione **Releases** del repository GitHub.
2. Scarica `ECLISSI-Android.apk` sul telefono.
3. Apri il file scaricato e conferma l'installazione quando Android lo richiede.
4. Avvia **ECLISSI** dall'icona delle app.

Se Android chiede l'autorizzazione per installare un'app da quella sorgente, abilitala soltanto per il browser o il file manager da cui hai scaricato il pacchetto ufficiale GitHub.

## Build

La build viene eseguita da GitHub Actions con JDK 17 e Gradle 8.9. Il progetto usa Android WebView e include gli asset di `web-client/` senza dipendenze da servizi esterni.
