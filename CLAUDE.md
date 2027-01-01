# Countingbuttons testversie 35

Deze tak (`testversie-35`) is voor kleine verbeteringen aan de online app countingbuttons.com. De tak zelf komt niet online. De volgende testversie heet 36, altijd hele nummers.

**Verander nooit iets in `main`: dat staat meteen online.** Alleen na uitdrukkelijke ok van de eigenaar.

## Begin van elke chat, zonder dat erom gevraagd wordt
1. Haal de nieuwste `main` en `testversie-35` op. Werk in `testversie-35` en neem daar eerst de wijzigingen uit `main` in over.
2. Vertel in hooguit drie regels waar we staan. Ga daarna meteen door met de vraag.

## Werkwijze
- Pas `src/` aan, draai `python3 tools/build.py` en daarna de tests. Zie `README.md`.
- Laat het resultaat zien in een eigen voorbeeldapp in Claude, niet in die van Mint. Zet de link hieronder zodra die er is.
- Zet elke afgeronde stap meteen op `testversie-35` in GitHub, met een duidelijke Nederlandse omschrijving.
- Reparaties krijgen geen nummer en komen niet in "Wat is er nieuw".
- Een grote verandering hoort niet hier maar in Mint, de nieuwe app in aanbouw (nu testversie 2).
- Antwoord kort, in het Nederlands, zonder vaktaal. Nooit een komma voor "en". Meld eerlijk wat niet getest is of niet lukte.
- Bij "afronden" of "we stoppen": volg `.claude/skills/afronden/SKILL.md`.
- Deze repository is openbaar. Zet er geen persoonlijke gegevens in.

## Voorbeeldapp
https://claude.ai/artifact/TV1F4smM4i6DTRK3DbKsWU (besloten). De bestanden zijn die uit `src/`, met `fonts/`, `img/` en de icoontjes erbij. Alleen de paginatitel is anders en de bezoekteller zit er niet in.

## Online gezet op 31 december 2026, met ok van de eigenaar
Reparaties, dus geen nieuw nummer. Ze staan ook in Mint.
- AOW vanaf 1 januari 2027: 1613 alleen en 1105 samen, per persoon (was 1582 en 1084).
- Staatspensioen Ierland vanaf 1 januari 2027: 1340 per maand (was 1297).
- Het geboortejaar schuift elk jaar mee (`bornIn()`); eerst stond er een vast 2026. Test: `node tests/geboortejaar_test.js`.

## Online gezet op 1 januari 2027, met ok van de eigenaar
Reparaties, dus geen nieuw nummer en niets in "Wat is er nieuw". Ze zitten ook in Mint. Terug naar de versie van daarvoor: `84d3d1a` op `main`.
- Je uitkomst verandert niet meer als je alleen je doel verandert: bij sparen kiest de app altijd de mix met het hoogste vaste bedrag. Geeft een andere mix meer kans op je doel, dan staan beide kansen er, bijvoorbeeld 46–61% (`kansTxt()`).
- "Ander maandbudget" rekent nu even streng als het overzicht (`renderLadder()`, `X.lad` in `model.js`).
- De vuistregel van 25 keer je jaaruitgaven ("1,2 miljoen") is weg: die telt AOW en pensioen niet mee en sprak de uitkomst tegen.
- "Hoe komt dit bedrag tot stand?" blijft staan als de uitkomst € 0 is en laat ook de hypotheek, leningen en grote uitgaven zien (`spLast()`).
- De AOW-leeftijd staat er op de maand nauwkeurig en klopt met de tabel van de SVB, ook voor wie in 1967 of tussen 1970 en 1994 is geboren (`AOWP`).
- `model.js` en `tests/model_snapshot.json` zijn gelijk aan die van Mint. De standen `doelRows` en `nodig` daarin gebruikt deze versie niet.

Getest: de 105 rekentests, het geboortejaar en 16 plannen op het scherm in vijf talen en vijf landen. Bij elke nieuwe versie online gaat `V` in `sw.js` één omhoog, anders blijft de oude versie bij sommige mensen hangen.

Bekend bij `tests/app_test.py`: "je vraag: staat als kop van de cockpit" gaat fout en de test stopt daarna bij de welkomst. Dat is in `main` precies zo: de test past niet meer bij de app.

## Online gezet op 1 januari 2027, tweede ronde, met ok van de eigenaar
Een reparatie, dus geen nieuw nummer en niets in "Wat is er nieuw". Zit ook in Mint. Terug naar de versie van daarvoor: `f414be8` op `main`.
- Wordt je leeftijd hoger dan je stopleeftijd, dan schuift de app het stoppen door. De kans op je doel rekent nu mee (`stopSync()`). Eerst stond er "je doel is gehaald" met "kans <1%".

## Online gezet op 1 januari 2027, derde ronde, met ok van de eigenaar
Een reparatie, dus geen nieuw nummer en niets in "Wat is er nieuw". Zit ook in Mint. Terug naar de versie van daarvoor: `faf7314` op `main`.
- Bij de vormen van beleggen stond "rekenkeuze: hoogste kans" bij de mix waar de app mee rekent. Sinds de vaste uitkomst is dat de mix met het hoogste vaste bedrag, dus stond er bij een andere mix soms een hogere kans. Nu staat er "hier rekent de app mee" en legt het i'tje uit waarom (`pf.autoOp`). Alleen tekst, geen bedrag veranderde. `V` in `sw.js` is nu `buttons-v48`.

## Nog over te nemen in Mint
Niets.
