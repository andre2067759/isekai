# ECLISSI — Storia ramificata e missioni dei compagni

## Struttura delle decisioni

La campagna contiene **32 decisioni permanenti**, una per capitolo, ciascuna con tre alternative: **96 alternative scritte**. Le decisioni aggiornano:

- `storyChoices`: scelta selezionata per capitolo;
- `storyTraits`: tendenze come verità, misericordia, unità, libertà, risolutezza e segretezza;
- `relationships`: valore di fiducia o tensione con i compagni;
- `storyFlags`: eventi specifici che possono cambiare missioni, dialoghi e prove.

Le decisioni non producono tutte un ramo narrativo completamente separato. Alcune conseguenze sono espresse tramite intro alternative, dialoghi, obiettivi, incarichi personali e variazioni degli esiti.

## Nuove decisioni XXIX–XXXII

| Capitolo | Dilemma | Alternative |
|---|---|---|
| XXIX — Il Faro delle Maree Inverse | Come gestire le rotte capovolte? | Aprire ogni rotta, proteggere le sorgenti, creare un sistema condiviso |
| XXX — La Cattedrale dei Sogni | Come proteggere i sogni? | Restituirli ai singoli, archiviarli con regole, creare un coro volontario |
| XXXI — La Forgia delle Costellazioni | Chi decide la forma della nuova lama? | Lama adattiva, lama stabile, forgiatura condivisa |
| XXXII — Il Cuore Oltre le Lune | Quale futuro lasciare a Eldoria? | Condividere il potere, custodire il Cuore, liberare le possibilità |

Il finale viene determinato dalla decisione del capitolo XXXII. Il capitolo XXVIII è stato trasformato in una scelta sul consiglio dei nomi e sulla ricostruzione.

## Missioni personali condizionate dalla fiducia

Quattro missioni personali vengono aggiunte alle missioni del capitolo corrispondente. Non sono semplici dialoghi: hanno ID persistenti, descrizione, obiettivo, ricompensa e condizione di sblocco basata su relazioni e flag.

### XXIX — Neris: La rotta che ti affida

- **Fiducia alta** (o soccorso dell'equipaggio a Pelagia): Neris consegna il diario di bordo; l'obiettivo è esplorare tre boe e segnare rotte sicure.
- **Fiducia bassa** (o scelta di inseguire la bussola): Neris chiede un confronto prima di affidare la mappa.
- **Fiducia neutra:** Andrea deve ascoltare Neris e Liora prima di tracciare una rotta.

### XXX — Sera: Una canzone da ricostruire

- **Fiducia alta** (o cristallo della nebbia purificato): Sera condivide la melodia originale; l'obiettivo è trovare tre campane.
- **Fiducia bassa** (o cristallo spezzato): Sera non affida subito il ricordo; l'obiettivo è recuperare due frammenti senza interpretarli.
- **Fiducia neutra:** Andrea ascolta Sera e Mira per ricostruire il motivo iniziale.

### XXXI — Leon e Tarek: La lama dei due maestri

- **Fiducia alta** (o conduttore di Bronzacava riparato): Leon affida la lega adattiva; l'obiettivo è creare una guardia equilibrata.
- **Fiducia bassa** (o nucleo reclamato): i due maestri chiedono ad Andrea di ascoltare entrambe le posizioni prima di toccare la forgia.
- **Fiducia neutra:** la prova richiede di confrontare le indicazioni dei due maestri.

### XXXII — Tutti gli alleati: L'ultima riunione

- **Molti legami positivi** o alto tratto unità: i compagni si presentano pronti a dividersi i ruoli.
- **Più legami in tensione:** Andrea deve ascoltare le preoccupazioni degli alleati prima della prova.
- **Situazione intermedia:** viene convocata una riunione per raccogliere le condizioni di tutti.

Le missioni personali vengono generate in `extraQuests` e si integrano con il sistema di progressione delle missioni. I valori di fiducia sono quelli accumulati dalle scelte precedenti; le soglie sono verificabili nel codice.

## Scene animate dei boss

Le entrate dei boss usano una breve animazione canvas con anelli, particelle, titolo e palette associata all'archetipo. La transizione alla seconda fase viene attivata al 50% dell'energia e aumenta velocità e frequenza degli attacchi. Otto pattern di proiettili e otto famiglie di silhouette rendono gli scontri più distinguibili, pur riutilizzando gli archetipi tra diversi capitoli.

## Verifica e limiti

I controlli eseguiti includono sintassi dei moduli, numero di decisioni e presenza delle quattro missioni personali. Non è ancora stato eseguito un playtest completo per provare tutte le combinazioni di fiducia e flag. Le missioni usano le tipologie di obiettivo già supportate dal gioco; le scene e le condizioni sono personalizzate, ma non ogni ramo dispone di una mappa o di una meccanica esclusiva.
