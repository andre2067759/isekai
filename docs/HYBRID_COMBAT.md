# ECLISSI — Combattimento in tempo reale

## Comandi

| Azione | Tastiera | Touch |
|---|---|---|
| Muovi | WASD / frecce | D-pad |
| Interagisci | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |
| Fendente Invisibile | X, dopo lo sblocco | FENDENTE |

## Statistiche di Andrea

I danni effettivi vengono calcolati in `game.js` tramite una funzione comune, usata dagli attacchi della spada, dalla magia e dal Fendente. I valori sono visibili in Inventario → Statistiche di combattimento.

| Parametro | Valore |
|---|---:|
| HP iniziali | 100 |
| MP iniziali | 60 |
| HP / MP per livello | +8 / +5 |
| HP / MP per capitolo principale | +8 / +5 |
| Rigenerazione MP | 4 al secondo |
| Riduzione massima danni | 50% |
| Costo magia | 18 MP |
| Costo Fendente | 40 MP |
| Ricarica Fendente | 9 secondi |

La progressione si ferma al livello 100. I bonus di attacco, magia e abilità uniche hanno limiti interni, così il danno non cresce senza controllo.

## Nemici, proiettili e boss

- I mostri ordinari inseguono Andrea e infliggono danni quando raggiungono il raggio di contatto.
- I boss usano otto archetipi di proiettili: colpo mirato, ventaglio, doppio colpo, anello radiale, schema a croce, raffica ampia, ventaglio rapido e spirale.
- A metà HP un boss entra in seconda fase: aumenta la velocità, infligge più danno da contatto e attacca più spesso.
- La barra e i numeri HP dei nemici e dei boss sono mostrati durante lo scontro.
- Nelle mappe regionali i mostri e i proiettili vengono disegnati insieme al livello; la spada può colpire anche i nemici regionali.
- Se il Fendente non trova bersagli, non consuma MP né avvia la ricarica.

Gli archetipi vengono riutilizzati tra i boss: non sono 32 intelligenze artificiali completamente indipendenti.

## Difficoltà e danni ricevuti

Il danno finale dipende dalla difficoltà e dalla difesa:

`danno ricevuto = danno base × difficoltà × (1 − difesa)`

| Difficoltà | Moltiplicatore |
|---|---:|
| Storia | 0,55 |
| Normale | 1,00 |
| Difficile | 1,45 |

La difesa totale è limitata al 50%. I boss hanno valori HP e danno che crescono con il capitolo; le formule complete sono documentate in `PROGRESSION_RPG.md`.

## Limiti da completare

Non ho ancora eseguito un playtest umano completo. Restano da verificare su browser e dispositivi reali: collisioni in tutte le aree, tempi di schivata, frequenza dei colpi, accessibilità, durata degli scontri, bilanciamento delle 32 tappe e comportamento durante sospensione/ripresa della PWA. Gli HP non hanno ancora una rigenerazione passiva o un catalogo completo di pozioni; il mana invece si rigenera in tutte le aree.
