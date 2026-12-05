# ECLISSI — Piano della campagna

## Stato corrente

La campagna contiene **32 capitoli**, **32 decisioni narrative** con tre alternative ciascuna, **32 dungeon**, **26 profili regionali procedurali** e **516 incarichi registrati**. Le stime di durata non sono state validate con playtest e non vengono presentate come ore effettive.

### Conteggio degli incarichi

| Categoria | Quantità |
|---|---:|
| Missioni principali | 32 |
| Missioni secondarie di base (6 per capitolo) | 192 |
| Commissioni rapide (5 per capitolo) | 160 |
| Missioni di percorso (1 per capitolo) | 32 |
| Incarichi facoltativi nei dungeon (3 per dungeon) | 96 |
| Missioni personali dei compagni | 4 |
| **Totale** | **516** |
| **Totale facoltativo** | **484** |

Il conteggio indica attività definite nei dati di gioco, non garantisce una durata minima. Molte missioni usano famiglie di obiettivi riutilizzate (raccolta, caccia, dialogo, esplorazione, tecnica e creazione) con descrizioni e conseguenze regionali.

## Elenco dei capitoli

1. **Il Marchio Risvegliato** — Villaggio di Lyth
2. **Il Sentiero delle Nebbie** — Bosco di Lyth
3. **Le Rovine di Aster** — Rovine di Aster
4. **Le Sette Campane** — Città di Auralis
5. **Il Patto delle Acque** — Canali di Nymira
6. **La Foresta che Ricorda** — Bosco di Sylvar
7. **Le Miniere del Tuono** — Bronzacava
8. **La Torre del Vento** — Altopiano di Aerth
9. **Il Deserto di Vetro** — Dune di Sahr
10. **La Biblioteca Sepolta** — Catacombe di Orthea
11. **La Luna Spezzata** — Valedorn
12. **Le Isole Erranti** — Arcipelago di Pelagia
13. **La Guerra dei Sigilli** — Confine dei Sette Regni
14. **Il Regno Senza Alba** — Noctis
15. **Il Drago delle Ceneri** — Vulcani di Ashkar
16. **La Prova dei Maestri** — Santuario di Eidon
17. **Il Nome del Primo** — Tempio di Asterion
18. **L'Eclissi Imminente** — Capitale di Eldoria
19. **La Lama e il Vuoto** — Soglia Astrale
20. **Rebirth of the Sword** — Trono delle Due Lune
21. **Le Cronache dei Compagni** — Cittadella del Patto
22. **Il Mare delle Promesse** — Santuario delle Maree
23. **Le Radici del Primo** — Giardino sotto Aster
24. **L'Alba dei Sette** — Piazza delle Due Lune
25. **La Città delle Maschere** — Veyra
26. **La Biblioteca delle Stelle** — Caelora
27. **Il Treno delle Terre Perdute** — Meridia
28. **Il Patto dei Nomi** — Piana delle Origini
29. **Il Faro delle Maree Inverse** — Thalassar
30. **La Cattedrale dei Sogni** — Vespera
31. **La Forgia delle Costellazioni** — Asterforge
32. **Il Cuore Oltre le Lune** — Oltre il Firmamento

## Espansione XXIX–XXXII

- **XXIX — Il Faro delle Maree Inverse:** Neris e Liora affrontano rotte che si capovolgono. La Regina delle Maree Inverse alterna colpi mirati e schemi ad anello.
- **XXX — La Cattedrale dei Sogni:** Sera e Mira distinguono i ricordi autentici dalle copie. La Direttrice del Coro Onirico usa echi e ventagli di proiettili.
- **XXXI — La Forgia delle Costellazioni:** Leon e Tarek forgiano una lega adattiva. Il Fabbro delle Stelle Cadute cambia corazza e ritmo.
- **XXXII — Il Cuore Oltre le Lune:** tutti i compagni partecipano alla prova conclusiva. Il Cuore Senza Confini combina più schemi e conduce alla scelta finale.

Ogni nuovo capitolo ha una missione principale, sei secondarie di base, cinque commissioni rapide, una missione di percorso, una decisione a tre alternative e un dungeon con tre prove e tre incarichi facoltativi. Sono inoltre state aggiunte quattro missioni personali condizionate dai legami.

## Boss e combattimento

Il sistema dispone di otto archetipi di attacco a distanza: mira singola, ventaglio, doppio colpo, anello radiale, schema a croce, raffica ampia, ventaglio rapido e spirale. Le silhouette pixel-art sono differenziate in otto famiglie visive. I boss entrano con una breve scena cinematica su canvas; sotto metà energia attivano una seconda fase, più rapida, con una transizione visiva.

Gli archetipi sono riutilizzati tra i boss, con variazioni di palette, statistiche, nome e introduzione. Non sono 32 sistemi di IA indipendenti né 32 animazioni disegnate frame per frame.

## Atlante e regioni

L'Atlante contiene 26 profili regionali, ciascuno con palette, città, villaggio, personaggio, creatura e destinazione segreta. Le aree vengono composte proceduralmente; non tutte le regioni hanno una mappa disegnata a mano. I quattro profili aggiunti con l'espansione finale sono Thalassar, Vespera, Asterforge e Oltre il Firmamento.

## Progressione e salvataggi

- Il completamento di un capitolo sblocca il successivo fino al XXXII.
- I salvataggi che avevano già completato il XXVIII sbloccano il XXIX.
- Le scelte narrative restano nel salvataggio tramite `storyChoices`, `storyTraits`, `relationships` e `storyFlags`.
- Il capitolo XXXII è il finale della campagna; il XXVIII è ora un capitolo di ricostruzione e non conclude più la storia.

## QA e limiti noti

I moduli JavaScript principali sono stati controllati per la sintassi e gli array di capitoli, decisioni e dungeon sono stati contati. Non è stato eseguito un playtest umano completo. Restano da verificare su browser desktop e mobile collisioni, bilanciamento, accessibilità, tutti i percorsi narrativi, salvataggi vecchi e nuovi e durata reale. Il deployment non è stato eseguito.
