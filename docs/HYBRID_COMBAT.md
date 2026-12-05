# ECLISSI — Combattimento in tempo reale

## Sistema attuale

Il client usa Canvas 2D per l'esplorazione e il combattimento in tempo reale. Andrea può combinare attacchi ravvicinati, magia, schivate e tecniche speciali.

| Azione | Tastiera | Touch |
|---|---|---|
| Muovi | WASD / frecce | D-pad |
| Interagisci | E | PARLA |
| Spada | Spazio / J | SPADA |
| Magia | Q / K | MAGIA |
| Scatto | Shift / L | SCATTO |
| Fendente Invisibile | X, dopo lo sblocco | FENDENTE |

## Nemici e boss

- I nemici e i boss usano proiettili, attacchi e tempi di recupero.
- I boss sono organizzati in archetipi di comportamento riutilizzati, con silhouette e palette differenti.
- Sotto metà salute il boss può passare a una seconda fase, con ritmo e pressione maggiori.
- Le entrate dei boss e alcune transizioni narrative usano brevi scene cinematiche.

Gli archetipi non corrispondono a 32 intelligenze artificiali indipendenti. Il comportamento, i danni e la difficoltà richiedono un passaggio di bilanciamento e playtest.

## Limiti da completare

Sono ancora da collaudare in modo esteso: collisioni in tutte le aree, telemetria di danno e invulnerabilità, difficoltà dei boss, leggibilità dei segnali d'attacco, controlli touch su schermi diversi e accessibilità.
