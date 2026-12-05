# ECLISSI — Progressione, statistiche e salvataggi

## Livello, esperienza, HP e MP

Andrea parte da **livello 1**, con **100 HP** e **60 MP**.

- Livello massimo: **100**.
- Esperienza necessaria per il livello successivo: `100 + 15 × (livello attuale − 1)`.
- Ogni livello guadagnato aumenta i massimi di **8 HP** e **5 MP** e ripristina le due risorse.
- Ogni capitolo principale completato aggiunge **8 HP massimi** e **5 MP massimi**.
- La scelta di condividere una reliquia in un dungeon aggiunge **5 HP massimi**.
- La creazione dell'equipaggiamento da spedizione aggiunge **8 HP massimi**, una sola volta per capitolo.
- Il mana si rigenera a **4 MP al secondo** durante il gioco, anche nelle aree senza nemici.
- Gli HP non hanno ancora una rigenerazione passiva né un sistema completo di pozioni curative. Alla sconfitta Andrea viene riportato a HP massimi e riprende la partita dall'area di gioco.

Il salvataggio normalizza i dati caricati e limita il livello al massimo previsto. I salvataggi precedenti restano leggibili; i massimi HP/MP già ottenuti non vengono abbassati durante la migrazione.

## Danni di Andrea

I numeri seguenti sono il danno base stimato per un singolo colpo, prima di eventuali effetti esterni. Le statistiche usate dal calcolo sono consultabili nel pannello **Inventario → Statistiche di combattimento**.

| Attacco | Formula |
|---|---|
| Spada | arrotonda `18 + 0,8 × min(livello, 50) + 0,75 × min(abilità uniche, 24) + 0,4 × bonus attacco` |
| Magia | arrotonda `28 + 0,65 × min(livello, 50) + 0,6 × min(abilità uniche, 24) + 0,4 × bonus magia` |
| Fendente Invisibile | arrotonda `100 + 2 × min(livello, 60) + bonus attacco` |

I bonus attacco e magia sono limitati a **68** nel calcolo; il conteggio delle abilità usa al massimo **24 abilità uniche**, per evitare che imparare molte tecniche renda i danni illimitati. Il Fendente Invisibile richiede **40 MP** e ha **9 secondi** di ricarica. Se non ci sono bersagli nel raggio, non consuma mana né ricarica.

Esempi indicativi:
- Inizio avventura, livello 1, una sola abilità e nessun equipaggiamento: circa **20 danni con la spada** e **29 con la magia**.
- Esempio intermedio, livello 25, 18 abilità uniche e bonus attacco/magia 36: circa **66 danni con la spada**, **69 con la magia** e **186 con il Fendente**.
- Esempio avanzato, livello 45, 24 abilità uniche e bonus attacco/magia 68: circa **99 danni con la spada**, **99 con la magia** e **258 con il Fendente**.

Sono esempi calcolati dalle formule, non statistiche di un salvataggio reale.

## Equipaggiamento e difesa

- Le armi aumentano il bonus attacco e i talismani il bonus magia.
- La progressione dell'equipaggiamento usa 32 gradi; il bonus massimo di attacco o magia è **68**.
- L'armatura può fornire fino al **35%** di riduzione tramite il suo bonus.
- Le scelte di sigillo dei dungeon possono portare la riduzione totale fino al **50%**.
- La riduzione effettiva è limitata tra **0% e 50%** per evitare valori importati o corrotti.

Il danno ricevuto è calcolato come:

`danno finale = danno base nemico × moltiplicatore difficoltà × (1 − riduzione difesa)`

Moltiplicatori difficoltà:
- **Storia:** 0,55
- **Normale:** 1,00
- **Difficile:** 1,45

Gli HP visualizzati possono cambiare anche di decimi quando il danno base contiene valori frazionari; i valori sul display vengono arrotondati per leggibilità.

## Nemici e boss — formule attuali

Le formule dipendono dal capitolo attivo (c).

| Tipo | HP | Danno da contatto |
|---|---:|---:|
| Nemico campagna (cap. 2–32) | `60 + 5c` | `6 + floor(c / 4)` |
| Boss campagna | `220 + 22c` | `10 + floor(c / 3)` |
| Mostro dungeon | `60 + 6c` | `7 + floor(c / 4)` |
| Elite dungeon | HP mostro dungeon + 24 | come mostro dungeon |
| Boss dungeon | `320 + 32c` | `12 + floor(c / 3)` |
| Mostro regionale | `60 + 4c` | `6 + 0,35c` |

Nel dungeon, il ramo **Risoluzione** aggiunge 70 HP al boss; **Misericordia** ne sottrae 45. La seconda fase dei boss aggiunge **4** al danno da contatto, aumenta la velocità e riduce l'intervallo degli attacchi. I proiettili infliggono il 58% del danno da contatto del boss (48% negli schemi radiali).

Il primo Bosco di Lyth è un tutorial separato: i suoi nemici iniziali hanno **42 HP**; il manichino di Leon ha **70 HP** e riceve **25 danni** per colpo di spada.

Esempi dei valori al capitolo XXXII:
- Nemico campagna: **220 HP**, **14 danni** da contatto.
- Boss campagna: **924 HP**, **20 danni** da contatto nella prima fase e **24** nella seconda.
- Mostro dungeon: **252 HP**; elite: **276 HP**; boss dungeon: **1.344 HP** prima delle modifiche del ramo.
- Mostro regionale: **188 HP**, **17,2 danni** da contatto.

I valori descrivono i dati attualmente codificati. La difficoltà percepita e la durata degli scontri devono ancora essere verificate con playtest su tutta la campagna.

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
- La PWA prova a salvare anche quando viene sospesa o chiusa.
- Per trasferire una partita, esporta il file dal dispositivo di origine e importalo su quello di destinazione.
- La sincronizzazione cloud automatica non è implementata.
- Cancellare i dati del sito nel browser può eliminare il salvataggio locale: conserva una copia esportata.
