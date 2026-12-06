# ECLISSI 1.0.0 — criteri della release

## Incluso

- Campagna narrativa completa nei dati di gioco: 32 capitoli, decisioni ramificate, dungeon e profili regionali.
- Combattimento, progressione, equipaggiamento, alchimia, missioni, compagni e recupero.
- Interfaccia responsive, controlli touch, audio procedurale, pausa e impostazioni.
- Salvataggio locale con normalizzazione, copia di sicurezza, recupero e import/export validato.
- PWA offline e app Android che incorpora gli asset del gioco.

## Verifiche automatiche

Il workflow di verifica controlla la sintassi JavaScript, l'unicità degli ID HTML, l'ordine degli script, gli asset PWA, i conteggi della campagna, i collegamenti tra sistemi, le dimensioni dei controlli touch, la schermata di pausa e la logica di copia/ripristino dei salvataggi. Il workflow Android compila l'APK.

## Limiti dichiarati

- I test automatici non simulano una partita completa dall'inizio alla conclusione.
- La grafica è realizzata con Canvas e disegno procedurale in pixel art; non è una produzione di sprite frame-by-frame disegnati da un team artistico.
- La musica è generata proceduralmente con Web Audio.
- Prima della distribuzione pubblica è raccomandato un playtest manuale su Chrome/Edge desktop, Android in orientamento verticale e orizzontale, e un browser mobile alternativo.
- L'APK automatizzato è una build debug; per la pubblicazione su store serve una firma release custodita in modo sicuro.

La dicitura "edizione completa" indica il consolidamento dei contenuti e delle funzioni previste per questa release, non una garanzia assoluta di assenza di difetti.
