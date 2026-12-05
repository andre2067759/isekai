# ECLISSI — Progressione e salvataggi

## Stato del personaggio

La build browser utilizza un sistema di progressione RPG persistente. I dati principali includono:

- livello ed esperienza;
- salute (HP) e mana (MP), con i rispettivi massimi;
- abilità apprese, equipaggiamento e statistiche dell'equipaggiamento;
- inventario, monete e materiali;
- missioni, capitolo sbloccato e capitoli completati;
- decisioni narrative, tratti, legami con i compagni e flag della storia;
- impostazioni di difficoltà, volume, effetti, scala dell'interfaccia e autosalvataggio.

## Esperienza e crescita

L'esperienza viene assegnata dalle attività e dagli eventi di gioco. Al raggiungimento della soglia prevista, Andrea sale di livello: aumentano i valori massimi di HP e MP e le risorse vengono ripristinate. Le ricompense e la progressione effettiva dipendono dai sistemi di missione e combattimento attivi.

Non è attualmente dichiarato un limite massimo di livello certificato né un bilanciamento definitivo: questi aspetti richiedono prove di gioco.

## Campagna e decisioni

La campagna contiene 32 capitoli. Il completamento e lo sblocco dei capitoli sono registrati nel salvataggio. Le decisioni narrative conservano:

- la scelta effettuata in ciascun capitolo;
- tratti come verità, misericordia, unità e risolutezza;
- valori di relazione con i compagni;
- flag che possono modificare dialoghi, missioni, prove ed esiti.

Le tre alternative di una decisione non rappresentano sempre tre campagne completamente separate: diverse conseguenze sono realizzate con dialoghi, varianti, obiettivi e scene condizionali.

## Salvataggi locali

Il salvataggio è memorizzato nel local storage del browser con la chiave `eclissi-pixel-save-v1`. Il gioco offre esportazione e importazione di un file JSON dal pannello Impostazioni.

- I dati restano sul dispositivo e nel profilo browser usato per giocare.
- Per trasferire una partita, esporta il file dal dispositivo di origine e importalo su quello di destinazione.
- La sincronizzazione cloud automatica non è implementata.
- Cancellare i dati del sito nel browser può eliminare il salvataggio locale: conserva una copia esportata.

## Impostazioni

Il pannello Impostazioni permette di regolare difficoltà, volume, scala dell'interfaccia, effetti ambientali, scosse dello schermo e salvataggio automatico.

Questa documentazione descrive il gioco browser ECLISSI; i numeri e i sistemi possono cambiare mentre il progetto viene sviluppato e bilanciato.
