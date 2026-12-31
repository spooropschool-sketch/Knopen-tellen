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
- Een grote verandering hoort niet hier maar in Mint testversie 1, de nieuwe app in aanbouw.
- Antwoord kort, in het Nederlands, zonder vaktaal. Nooit een komma voor "en". Meld eerlijk wat niet getest is of niet lukte.
- Bij "afronden" of "we stoppen": volg `.claude/skills/afronden/SKILL.md`.
- Deze repository is openbaar. Zet er geen persoonlijke gegevens in.

## Voorbeeldapp
Nog niet gemaakt.

## Klaar in deze tak, nog niet online
Reparaties van 31 december 2026. Ze staan ook al in Mint. Online zetten mag pas na uitdrukkelijke ok van de eigenaar.
- AOW vanaf 1 januari 2027: 1613 alleen en 1105 samen, per persoon (was 1582 en 1084).
- Staatspensioen Ierland vanaf 1 januari 2027: 1340 per maand (was 1297).
- Het geboortejaar schuift elk jaar mee (`bornIn()`); eerst stond er een vast 2026. Test: `node tests/geboortejaar_test.js`.

Bekend bij `tests/app_test.py`: "je vraag: staat als kop van de cockpit" gaat fout en de test stopt daarna bij de welkomst. Dat is in `main` precies zo: de test past niet meer bij de app.

## Nog over te nemen in Mint
Niets.
