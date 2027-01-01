/* Knopenteller: alle teksten in het Nederlands. Elke taal heeft een eigen bestand met dezelfde sleutels;
   latere Object.assign-regels vullen aan of overschrijven. De build controleert dat geen sleutel ontbreekt. */
var I18N = self.I18N || {};
I18N.nl = {
  'brand.aria': 'Knopenteller, naar het overzicht', 'nav.aria': 'Pagina’s', 'lang.label': 'Taal',
  'tab.overview': 'Overzicht', 'tab.input': 'Invullen', 'tab.insight': 'Inzicht', 'tab.about': 'Over',
  'alt.pouch': 'Een hand stapelt pastelknopen naast een open leren buidel', 'alt.notebook': 'Een opengeslagen notitieboek naast knopen die als een staafdiagram liggen',
  'alt.bowls': 'Knopen gesorteerd op kleur in kleine schaaltjes', 'alt.stacks': 'Knopen in een messing weegschaal, een keuze afgewogen tegen een andere', 'alt.path': 'Een kronkelend pad van knopen naar een zonnige horizon',
  'ov.h': 'Zo sta je ervoor', 'ov.h_2': 'Zo staan jullie ervoor',
  'ov.subEmpty': 'Vul hieronder bij Snel rekenen je leeftijd in en wat je per maand wilt besteden.', 'ov.subEmpty_2': 'Vul hieronder bij Snel rekenen jullie leeftijden in en wat jullie per maand willen besteden.',
  'ov.subCap': 'Startkapitaal {c},', 'ov.subNoCap': 'Nog geen vermogen ingevuld: het overzicht rekent met {c}, het bedrag waarmee je met 90% kans uitkomt,', 'ov.subNoCap_2': 'Nog geen vermogen ingevuld: het overzicht rekent met {c}, het bedrag waarmee jullie met 90% kans uitkomen,',
  'ov.subRest': '{b} per maand te besteden, {r}. Alle bedragen in geld van vandaag.',
  'q.eyebrow': 'Snel rekenen', 'q.h': 'Wat heb je nodig?', 'q.h_2': 'Wat hebben jullie nodig?',
  'q.sub': 'Kies je land, vul je leeftijd in en wat je per maand wilt besteden. De rest vult Knopenteller zelf in: de leeftijd voor je staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.',
  'q.sub_2': 'Kies jullie land, vul jullie leeftijden in en wat jullie per maand willen besteden. De rest vult Knopenteller zelf in: de leeftijd voor het staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.',
  'q.capital': 'Vermogen dat je nu hebt', 'q.capital_2': 'Vermogen dat jullie nu hebben', 'q.optional': '(mag leeg)', 'q.budgetPh': 'bijvoorbeeld 2500',
  'q.ageYou': 'Je leeftijd', 'q.ageOf': 'Leeftijd {n}', 'q.spYou': 'Je verwachte {sp}, per maand', 'q.spOf': 'Verwachte {sp} {n}, per maand',
  'q.spHint': '{InCountry} hangt het {sp} af van je arbeidsverleden. Vul in wat je verwacht (zie {site}). Laat je het leeg, dan rekent Knopenteller zonder.',
  'f.country': 'Land waar je woont', 'f.persons': 'Voor hoeveel personen?', 'p.one': '1 persoon', 'p.two': '2 personen',
  'p.you': 'Jij', 'p.partner': 'Partner', 'p.partnerAsk': 'je partner',
  'f.sex': 'Geslacht', 'sex.m': 'Man', 'sex.f': 'Vrouw', 'sex.man': 'man', 'sex.woman': 'vrouw', 'sex.person': 'persoon',
  'f.name': 'Naam', 'f.name1': 'Jouw naam', 'f.name2': 'Naam partner', 'ctry.other': 'Ander land',
  'u.years': 'jaar', 'u.netMonth': '{cur} netto per maand', 'u.workMonth': '{cur} per maand tot 67', 'u.pctCap': '% van vermogen', 'u.perPersonYear': '{cur} per persoon per jaar',
  'ageYM': '{y} jaar en {m} mnd',
  'spName': 'staatspensioen', 'spName.NL': 'AOW', 'spName.GB': 'State Pension', 'spName.US': 'Social Security',
  'tag.bron': 'bron', 'tag.aanname': 'aanname', 'tag.zelf': 'zelf invullen',
  'key.bron': 'officiële bron online, gecontroleerd bij het maken van deze app', 'key.aanname': 'standaardwaarde, controleer of die bij je past', 'key.aanname_2': 'standaardwaarde, controleer of die bij jullie past', 'key.zelf': 'gegevens die je zelf weet of moet opzoeken',
  'g.key': 'Streepje 75%: krap haalbaar · streepje 90%: ruim haalbaar', 'g.lbl': 'kans op slagen',
  'g.empty': 'Elke knoop staat voor een mogelijke toekomst. Na het invullen zie je hoeveel er goed aflopen.',
  'g.text': 'In {n} van de 20 knopen reikt het vermogen {r}. Elke knoop staat voor een mogelijke toekomst.',
  'w.success': 'Kans op slagen', 'w.sp': 'Staatspensioen', 'w.pension': 'Pensioen', 'w.work': 'Bijverdienen', 'w.fromCap': 'Uit vermogen', 'w.spendLine': 'Te besteden per maand',
  'w.and': ' en ', 'w.now': 'Nu', 'w.picked': 'gekozen', 'w.autoPicked': 'automatisch gekozen',
  'ref.one': 'tot je {a} bent', 'ref.two': 'tot {n} {a} is',
  'v.empty': 'Nog niet ingevuld', 'v.emptyText': 'Zodra je hebt ingevuld wat je per maand wilt besteden, zie je hier de kans dat het vermogen het volhoudt.',
  'v.good': 'Ruim haalbaar', 'v.warn': 'Krap haalbaar', 'v.risky': 'Riskant', 'v.bad': 'Niet haalbaar',
  'v.ok': 'Met {c} en {b} per maand te besteden hou je het vol {r}. Aan het eind is er nog {e} over.',
  'v.ok_2': 'Met {c} en {b} per maand te besteden houden jullie het vol {r}. Aan het eind is er nog {e} over.',
  'v.shortOne': 'Het vermogen is op rond de tijd dat je {a} wordt. Je mist {g} aan startkapitaal, of het maandbudget moet omlaag naar {mb}.',
  'v.shortTwo': 'Het vermogen is op rond de tijd dat {n} {a} wordt. Jullie missen {g} aan startkapitaal, of het maandbudget moet omlaag naar {mb}.',
  'v.pf': 'Portefeuille {pf}', 'v.work': 'Bijverdienen {w} per maand tot 67', 'v.sim': 'Kans op slagen bij wisselende rendementen ({pf}): {p}.',
  'k.end': 'Resterend vermogen op de eindleeftijd', 'k.endS': 'bij gemiddeld rendement, in geld van vandaag', 'k.need': 'Benodigd startkapitaal', 'k.needS': 'bij {b} per maand',
  'k.bufOrShort': 'Buffer of tekort', 'k.buffer': 'Buffer', 'k.short': 'Tekort', 'k.bufS': '{p} boven het minimum', 'k.shortS': '{p} onder het minimum',
  'k.max': 'Maximaal te besteden maandbudget', 'k.maxS': 'bij {c} ({d} per maand t.o.v. nu)', 'k.wr': 'Opname vanaf de start (jaar 1)', 'k.wrS': 'van het vermogen per jaar, {m} per maand', 'k.tax': 'Belasting in jaar 1',
  'fan.h': 'Verloop van je vermogen', 'fan.h_2': 'Verloop van jullie vermogen', 'fan.view': 'Weergave', 'fan.nominal': 'Nominaal', 'fan.real': 'Reëel', 'fan.zoomIn': 'Inzoomen', 'fan.zoomOut': 'Uitzoomen',
  'fan.lg.mid': 'Midden', 'fan.lg.likely': 'Waarschijnlijk (middelste 50%)', 'fan.lg.less': 'Minder waarschijnlijk (80%)', 'fan.lg.rare': 'Zeldzaam (95%)', 'fan.lg.spAge': 'Staatspensioenleeftijd',
  'fan.empty': 'Zodra je hebt ingevuld wat je per maand wilt besteden, zie je hier hoe het vermogen zich kan ontwikkelen in goede en slechte jaren.',
  'fan.subEmpty': 'Hoe het vermogen kan verlopen bij wisselende rendementen.', 'fan.wr': 'Opname per maand in jaar 1', 'fan.wrS': 'Opname per maand in jaar 1 ({p} van het vermogen per jaar)',
  'fan.assump': 'Aannames portefeuille', 'fan.assumpLater': 'volgen na het invullen', 'fan.aria': 'Bandbreedte van het vermogen per leeftijd',
  'fan.zero': 'Kans dat het op is', 'fan.mix': '{a}% aandelen, {b}% obligaties, {c}% sparen', 'fan.costs': '{p} kosten per jaar',
  'fan.sub': 'Zo kan het vermogen verlopen als de rendementen wisselen, bij de portefeuille “{pf}”, {n} doorrekeningen. Elk jaar gaat eerst de opname eraf en daarna de belasting. Hoe donkerder de band, hoe waarschijnlijker. Tik of beweeg over de grafiek voor cijfers.',
  'fan.noteNom': 'Nominaal: bedragen zoals ze op dat moment op de rekening staan, bij {p} inflatie per jaar.', 'fan.noteReal': 'Reëel: in geld van vandaag, zodat bedragen over de jaren vergelijkbaar blijven.',
  'fl.0': 'Zeer goed (1 op 40)', 'fl.1': 'Goed (1 op 10)', 'fl.2': 'Boven midden (1 op 4)', 'fl.3': 'Midden', 'fl.4': 'Onder midden (1 op 4)', 'fl.5': 'Slecht (1 op 10)', 'fl.6': 'Zeer slecht (1 op 40)',
  'tbl.summary': 'Bekijk per jaar als tabel', 'tbl.note': 'Leeftijd van {who}. Vermogen bij gemiddeld rendement. Opname per maand: wat er na staatspensioen en pensioen nog uit het vermogen gaat; een min betekent dat er geld overblijft.',
  'tbl.age': 'Leeftijd', 'tbl.cap': 'Vermogen', 'tbl.min': 'Minimaal nodig', 'tbl.draw': 'Opname p/m', 'tbl.tax': 'Belasting p/j',
  'flow.h': 'Wat wil je per maand te besteden hebben en waar komt dat vandaan?', 'flow.h_2': 'Wat willen jullie per maand te besteden hebben en waar komt dat vandaan?',
  'flow.sub': 'Per jaar, in geld van vandaag: het deel uit staatspensioen, pensioen en werk en het deel dat uit het vermogen komt. Tik of beweeg over een staaf voor cijfers.',
  'flow.empty': 'Zodra je hebt ingevuld wat je per maand wilt besteden, zie je hier per jaar welk deel uit staatspensioen, pensioen en werk komt en welk deel uit het vermogen.',
  'flow.aria': 'Maandbudget per jaar, verdeeld over staatspensioen, pensioen, bijverdienen en vermogen', 'flow.over': 'Over boven het maandbudget',
  'next.h': 'Meer inzicht', 'next.pf': 'Portefeuilles vergelijken', 'next.pfS': 'Sparen, defensief, gemiddeld en agressief naast elkaar', 'next.ld': 'Ander maandbudget', 'next.ldS': 'Wat meer of minder per maand vraagt', 'next.kp': 'Koopkracht per land', 'next.kpS': 'Wat je budget elders waard is',
  'in.h': 'Vijf kleine knopen', 'in.sub': 'Alles rekent direct mee en blijft alleen in deze browser bewaard.', 'in.steps': 'Stappen', 'stepOf': 'Stap {n} van {m}',
  'st1.t': 'Wie', 'st1.h': 'Wie ben je?', 'st1.h_2': 'Wie zijn jullie?', 'st1.s': 'Eerst land en aantal personen. Namen zijn optioneel: ze maken grafieken en teksten persoonlijker en blijven in deze browser.',
  'h.country': 'Bepaalt valuta, regels voor het staatspensioen, belasting op beleggingen en levensverwachting. Alles blijft zelf aan te passen.',
  'h.persons': 'Bij twee personen telt Knopenteller twee keer staatspensioen en pensioen en de belastingvrijstellingen voor twee.',
  'h.sex': 'Voor de levensverwachting, die de app als eindleeftijd gebruikt.',
  'st2.t': 'Vermogen en budget', 'st2.h': 'Vermogen en maandbudget', 'st2.s': 'Wat er nu is en wat er per maand netto uitgaat.',
  'st3.t': 'Pensioen', 'st3.h': 'Staatspensioen en pensioen', 'st3.s': 'Inkomen dat later binnenkomt. Zet uit wat niet van toepassing is.',
  'f.spOn': 'Heeft recht op {sp}', 'f.penOn': 'Heeft pensioen opgebouwd', 'b.spAuto': 'Zet leeftijd en bedrag van het staatspensioen weer op automatisch',
  'st4.t': 'Keuzes', 'st4.h': 'Keuzes', 'st4.s': 'Hoe het vermogen belegd is, hoe het belast wordt en tot wanneer het moet reiken.',
  'f.portfolio': 'Portefeuille (beleggingsmix)', 'pf.auto': 'Automatisch', 'pf.def': 'Defensief', 'pf.mid': 'Gemiddeld', 'pf.agg': 'Agressief',
  'f.box3': 'Box 3 (belasting over vermogen)', 'b3.o1': 'Gewogen', 'b3.o2': 'Nu (2026)', 'b3.o3': 'Slecht (2027)', 'b3.o0': 'Uit',
  'f.tax': 'Belasting op beleggingsrendement', 'b.taxReset': 'Terug naar de standaard voor {country}',
  'f.runUntil': 'Looptijd tot de eindleeftijd van', 'h.runUntil': 'Het scenario loopt tot die partner de eindleeftijd hieronder bereikt.',
  'b.auto': 'Zet staatspensioenleeftijd en eindleeftijd weer op automatisch',
  'st5.t': 'Aannames', 'st5.h': 'Overige aannames', 'st5.s': 'Standaardwaarden. Laat ze staan of pas ze aan.',
  'f.cur': 'Valuta', 'h.cur': 'Verandert alleen hoe bedragen getoond worden; er wordt niets omgerekend.', 'mk.summary': 'Marktaannames en bronnen', 'b.resetAll': 'Zet alle getallen terug naar de startwaarden',
  'f.startkapitaal': 'Startkapitaal', 'h.startkapitaal': 'Vermogen dat er nu is om van te leven: spaargeld en beleggingen samen.',
  'f.budget': 'Wat wil je per maand te besteden hebben?', 'f.budget_2': 'Wat willen jullie per maand te besteden hebben?', 'h.budget': 'Het doel: netto per maand, alles inbegrepen. Wonen, boodschappen, reizen en een reservering voor onverwachte kosten. Knopenteller rekent uit of dat lukt en waar het geld vandaan komt.',
  'f.werk': 'Bijverdienen netto per maand', 'h.werk': 'Optioneel. Netto per maand tot 67 jaar (bij twee personen zolang een van beiden jonger is dan 67).',
  'f.leeftijdPaul': 'Leeftijd op dit moment', 'h.leeftijdPaul': 'Je leeftijd op dit moment, in hele jaren.', 'f.leeftijdDiana': 'Leeftijd op dit moment', 'h.leeftijdDiana': 'Leeftijd op dit moment, in hele jaren.',
  'f.spAge': 'Leeftijd {sp}', 'h.spAge': 'Rekent de app uit je leeftijd en land. Pas aan als je je eigen datum weet.',
  'f.spAmt': '{Sp} netto per maand', 'h.spAmt': 'Per persoon. Automatisch ingevuld waar het bedrag vastligt; anders het bedrag uit je eigen overzicht.',
  'f.penAmt': 'Pensioen netto per maand', 'h.penAmt': 'Pensioen via werk of zelf opgebouwd, zonder staatspensioen. Overzichtsbedragen worden als geld van vandaag behandeld.',
  'f.penAge': 'Pensioen gaat in op leeftijd', 'h.penAge': 'Ingangsleeftijd volgens het pensioenoverzicht.',
  'f.eindleeftijd': 'Leeftijd waarop het kapitaal mag zijn opgebruikt', 'h.eindleeftijd': 'Automatisch de gemiddelde levensverwachting bij je leeftijd en geslacht. De helft van de mensen leeft langer: kies een hogere leeftijd voor meer marge.',
  'f.restkapitaal': 'Gewenst restkapitaal op die leeftijd', 'h.restkapitaal': 'Nul betekent dat het kapitaal opgebruikt mag zijn.',
  'f.inflatie': 'Inflatie per jaar', 'h.inflatie': 'Standaard 2,4%, gebaseerd op het langjarig gemiddelde.',
  'f.kosten': 'Beleggingskosten per jaar', 'h.kosten': 'Fondskosten en platform. Vul de kosten van de eigen belegging in. Belasting zit hier niet in.',
  'f.taxRate': 'Belastingtarief op rendement', 'h.taxRate': 'Elk jaar over het rendement boven de vrijstelling. Verliezen worden niet verrekend.',
  'f.taxAllow': 'Belastingvrije voet', 'h.taxAllow': 'Rendement per persoon per jaar dat onbelast blijft.',
  'tax.none': 'geen belasting op rendement', 'tax.label': '{r}% belasting op rendement',
  'b3.label.0': 'box 3 uit', 'b3.label.1': 'box 3 gewogen (75% richting slecht)', 'b3.label.2': 'box 3 forfaitair 2026', 'b3.label.3': 'box 3 forfaitair 2027-voorstel',
  'b3.both': 'voor jullie samen', 'b3.you': 'voor jou',
  'b3.h0': 'Box 3 wordt niet meegerekend.', 'b3.h2': 'Het huidige stelsel: 36% over een forfaitair rendement van 6,00% op beleggingen, {a} heffingsvrij {who}.',
  'b3.h3': 'Slechtste geval: het 2027-voorstel blijft gelden. {b} heffingsvrij {who}, 36% over een forfaitair rendement van 7,87%.',
  'b3.h1': 'Lijn tussen de drie voorstellen, van gunstig (belasting op winst bij verkoop) via het huidige forfait (2026) naar slecht (2027-voorstel blijft gelden). Dit scenario zit op 75% richting slecht: {c} heffingsvrij {who} en 36% over een forfaitair rendement van 7,31%.',
  'pf.autoHint': 'Gekozen: {pf} (kans op slagen {p}). Automatisch kiest de portefeuille met de hoogste kans op slagen bij de huidige instellingen; bij minder dan 1 procentpunt verschil wint die met het meeste kapitaal aan het eind.',
  'pf.mixHint': '{a}% aandelen, {b}% obligaties, {c}% sparen. Verwacht rendement {r} bruto per jaar, schommeling ongeveer {s} per jaar.',
  'le.src.NL': 'CBS 2024', 'le.src.eu': 'schatting op basis van Eurostat 2023', 'le.src.gb': 'schatting op basis van ONS 2021–23', 'le.src.us': 'schatting op basis van CDC 2023', 'le.src.xx': 'Nederlandse cijfers, CBS 2024',
  'adv.eyebrow': 'Advies', 'adv.h': 'Dit heb je nodig', 'adv.h_2': 'Dit hebben jullie nodig', 'adv.bigS': 'vermogen vanaf nu, met 90% kans genoeg',
  'adv.p': 'Om {b} per maand te besteden {r}. Bij gemiddeld rendement is het minimaal {min}. De beste beleggingsmix hiervoor is {pf}.',
  'adv.spFrom': '{sp} vanaf {a}, {amt} per maand', 'adv.noSp': 'Geen {sp}', 'adv.pen': '{amt} pensioen per maand', 'adv.noPen': 'geen pensioen', 'adv.empty': 'Het vermogen mag op het eind op zijn.',
  'adv.basisOne': 'De eindleeftijd {a} is de gemiddelde levensverwachting voor een {s} van {now} ({src}).', 'adv.basisTwo': 'De eindleeftijd is de gemiddelde levensverwachting van wie van jullie naar verwachting het langst leeft ({src}).',
  'adv.basisOwn': 'De eindleeftijd {a} is zelf gekozen.', 'adv.long': 'Leef je 5 jaar langer, tot {a}, dan is met 90% kans {c} nodig.', 'adv.long_2': 'Duurt het 5 jaar langer, tot {a}, dan is met 90% kans {c} nodig.',
  'adv.spMissing': 'Je {sp} telt nog niet mee: in dit land hangt het af van je arbeidsverleden. Vul hierboven het bedrag in dat je verwacht (zie {site}) voor een scherper antwoord.', 'adv.yourStatement': 'je pensioenoverzicht',
  'adv.short': 'Je hebt {h}: {p} van wat nodig is. Er moet nog {g} bij.', 'adv.short_2': 'Jullie hebben {h}: {p} van wat nodig is. Er moet nog {g} bij.',
  'adv.enough': 'Je hebt {h}: genoeg, met {g} over.', 'adv.enough_2': 'Jullie hebben {h}: genoeg, met {g} over.',
  'adv.noCap': 'Het overzicht hieronder rekent nu met {c}. Vul bij “Vermogen dat je nu hebt” in wat er al is, dan zie je hoeveel er nog bij moet.', 'adv.noCap_2': 'Het overzicht hieronder rekent nu met {c}. Vul bij “Vermogen dat jullie nu hebben” in wat er al is, dan zie je hoeveel er nog bij moet.',
  'kp.h': 'Wat je budget waard is per land', 'kp.sub': '{InCountry} is je budget de standaard: 100% koopkracht. Per land zie je hoeveel koopkracht datzelfde bedrag daar oplevert en wat dezelfde levensstijl kost.',
  'kp.std': 'je standaard', 'kp.std_2': 'jullie standaard', 'kp.stdDet': 'Je budget is hier 100% koopkracht.', 'kp.stdDet_2': 'Jullie budget is hier 100% koopkracht.',
  'kp.need': 'Voor de levensstijl van {x} {inCountry} heb je hier {n} per maand nodig, {d} {more}', 'kp.less': 'minder.', 'kp.more': 'meer.',
  'kp.food': 'Eten', 'kp.out': 'Uit eten', 'kp.energy': 'Energie', 'kp.power': 'koopkracht', 'kp.all': 'Toon alle {n} landen',
  'kp.insight': 'Het meeste voor je geld: {top}. In Zuid-Europa: {south}.', 'kp.insight_2': 'Het meeste voor jullie geld: {top}. In Zuid-Europa: {south}.',
  'kp.note': 'Bron: Eurostat, prijsniveau van alles wat huishoudens kopen, 2025 (gepubliceerd juni 2026), EU = 100, {home} {v}. Landgemiddelden: aan de kust, in grote steden en voor huur van nieuwkomers liggen prijzen vaak hoger. Zorg is niet meegenomen.',
  'kp.noData': 'De prijsniveaus van Eurostat gaan over de EU en een paar buurlanden, niet over je eigen land. Kies een Europees land om koopkracht te vergelijken.',
  'kp.src': 'Bron: Eurostat, prijsniveaus 2025.',
  'iz.h': 'Wat andere keuzes betekenen', 'iz.sub': 'Verdieping bij het overzicht, nu en op langere termijn.', 'iz.empty': 'Vul eerst bij <a href="#overview">Overzicht</a> in wat je per maand wilt besteden. Daarna verschijnen hier de vergelijkingen.',
  'pf.h': 'Hoe de portefeuilles zich gedragen', 'pf.sub': 'Zelfde instellingen, alleen de beleggingsmix verschilt. De kans op slagen komt uit {n} doorrekeningen met wisselende rendementen. Het scenario bovenaan rekent met het verwacht rendement van de gekozen portefeuille.',
  'pf.chance': 'kans dat het vermogen reikt {r}', 'chip.good': 'ruim', 'chip.warn': 'krap', 'chip.bad': 'riskant',
  'pf.mix': 'Mix aandelen, obligaties, sparen', 'pf.ret': 'Verwacht rendement, bruto', 'pf.sd': 'Schommeling per jaar', 'pf.need': 'Startkapitaal nodig, gemiddeld verloop', 'pf.endMid': 'Kapitaal aan het eind, midden', 'pf.endBad': 'Kapitaal aan het eind, 1 op 20 pech',
  'sh.2022': 'Crash als 2022 in jaar 1', 'sh.2008': 'Crash als 2008 in jaar 1', 'pf.emptyAt': 'op bij {n} {a}', 'pf.left': '{v} over', 'pf.below': '{v}, onder gewenst rest',
  'pf.tblH': 'Vermogen van de gekozen portefeuille ({pf}), in geld van vandaag', 'pf.chanceCol': 'Kans',
  'q.bad20': '1 op 20 pech', 'q.low': 'Matig', 'q.mid': 'Midden', 'q.good': 'Goed', 'q.good20': '1 op 20 mazzel',
  'pf.note': 'Normaal verdeelde rendementen en een vaste inflatie van {i}. Echte crashes zijn heftiger dan zo’n verdeling, daarom staan er twee crashjaren bij: een jaar zoals 2022 en zoals 2008, met daarna het verwachte rendement. Na kosten en {tax}, zonder bijverdienen tenzij ingevuld.',
  'mk.type': 'Soort', 'mk.ret': 'Rendement bruto', 'mk.sd': 'Schommeling', 'mk.basis': 'Waarop gebaseerd', 'a.eq': 'Aandelen wereldwijd', 'a.bond': 'Obligaties', 'a.cash': 'Sparen en geldmarkt',
  'mk.b0': 'Invesco 6,0% (dollar, 10 jaar). Consensus van 18 bureaus: VS 6,3%, ontwikkeld buiten de VS 7,3%. Vanguard: buiten de VS 3,9 tot 5,9%, schommeling 18,9%.',
  'mk.b1': 'Duitse 10-jaarsrente 3,45% op 6 oktober 2026, plus een kleine opslag voor bedrijfsobligaties. Vanguard: schommeling 5,0 tot 6,2%.',
  'mk.b2': 'ECB-depositorente 2,50% (29 oktober 2026). Vanguard: schommeling cash 1,1%.',
  'mk.corr': 'Samenhang', 'mk.corrT': 'Aandelen en obligaties lopen gedeeltelijk gelijk op (0,2), sparen staat los. Eigen aanname.',
  'mk.cmp': 'Ter vergelijking', 'mk.cmpT': 'Amundi verwacht voor euro-beleggers ongeveer 4,5% bij 6% schommeling en 6,4 tot 6,9% bij 12%. De mixen hier zijn iets voorzichtiger. De cijfers gaan uit van de euro; in andere valuta zijn ze een benadering.',
  'ld.h': 'Benodigd vermogen per maandbudget', 'ld.sub': 'Zelfde aannames, alleen het maandbudget verschilt. De middelste rij is het huidige bedrag.', 'ld.cap': 'Startkapitaal', 'ld.ok': 'haalbaar', 'ld.no': 'tekort',
  'mini.succ': 'kans op slagen', 'mini.need': 'Nodig', 'mini.max': 'Max. per maand',
  'pay.h': 'Tijd om de knopen<br><span>te tellen.</span>', 'pay.steps': '<span>Weet waar je staat.</span> <span>Ontdek wat je kunt.</span> <span>Bepaal waar je naartoe wilt.</span>',
  'intro.q': 'Weet je eigenlijk wel…', 'intro.more': 'Lees meer',
  'intro.list': '<li>Hoe je er financieel voor staat?</li><li>Hoeveel financiële ruimte je nu hebt én later?</li><li>Hoe je vermogen zich de komende jaren kan ontwikkelen?</li><li>Welke keuzes je financieel kunt maken?</li><li>Wat er mogelijk wordt als je andere keuzes maakt?</li>',
  'about.h': 'De gedachte achter Knopenteller',
  'about.body': '<p>Knopenteller is een persoonlijke financiële cockpit: je ziet wat je hebt, hoeveel ruimte dat geeft nu en later en hoe je vermogen zich kan ontwikkelen.</p><p>Je verkent scenario’s, rekent keuzes door en ziet wat ze betekenen voor je toekomst. Alles in geld van vandaag en alles blijft in je eigen browser.</p><p>Het gaat niet alleen om wat je hebt opgebouwd, maar vooral om wat je daarmee kunt bereiken.</p>',
  'about.intro': 'Bekijk de introductie opnieuw', 'about.tour': 'Start de rondleiding', 'about.ctryH': 'Jouw land in Knopenteller',
  'about.disclaimer': 'Knopenteller geeft inzicht, geen belasting- of beleggingsadvies. Regels per land zijn vereenvoudigd; controleer de officiële bronnen.',
  'fact.intro': 'Wat Knopenteller aanneemt {inCountry}. Elk getal is aan te passen bij Invullen.',
  'fact.cur': 'Valuta', 'fact.sp': 'Staatspensioen', 'fact.spFlat': '{one} per maand voor een alleenstaande, {two} per persoon voor samenwonenden (netto, volledig)', 'fact.spFlat1': '{one} per maand per persoon (volledig)',
  'fact.spVar': 'hangt af van je arbeidsverleden; vul je eigen bedrag in', 'fact.spAge': 'Staatspensioenleeftijd', 'fact.tax': 'Belasting op beleggingen', 'fact.le': 'Levensverwachting',
  'fact.pli': 'Prijsniveau', 'fact.pliV': '{v} (EU = 100, 2025)', 'fact.pliNone': 'niet in de vergelijking van Eurostat', 'fact.check': 'Controleer je eigen cijfers',
  'src.h': 'Bronnen:', 'src.pli': 'Eurostat, prijsniveaus 2025', 'src.pli2': 'Eurostat-prijsniveaus per categorie', 'src.le': 'Eurostat-levensverwachting 2023', 'src.cbs': 'CBS-levenstafel 2024 (lifetable.de)',
  'src.invesco': 'Invesco, marktverwachtingen 2026', 'src.vanguard': 'Vanguard, marktverwachtingen', 'src.amundi': 'Amundi, marktverwachtingen 2026', 'src.consensus': 'Consensus van 18 bureaus (Portfoliolab)',
  'src.box3': 'SRA, box 3 in 2026', 'src.ie': 'Ierland, begroting 2027 sociale zekerheid', 'src.fr': 'Frankrijk, pensioenleeftijd na de opschorting', 'src.uk': 'GOV.UK, nieuw State Pension',
  'sup.text': 'Heb je iets aan Knopenteller?', 'sup.btn': 'Trakteer op een koffie',
  'b.prev': 'Vorige', 'b.next': 'Volgende', 'b.nextStep': 'Volgende: {s}', 'b.toOverview': 'Bekijk het overzicht', 'b.skip': 'Overslaan', 'b.showHow': 'Laat zien hoe het werkt', 'b.close': 'Sluiten', 'b.start': 'Aan de slag',
  'tour.1.h': 'Snel rekenen', 'tour.1.p': 'Vul je land, je leeftijd en je maandbudget in. De app vult de rest zelf in, zoals staatspensioen en levensverwachting en laat meteen zien hoeveel vermogen je nodig hebt.',
  'tour.2.h': 'In één oogopslag', 'tour.2.p': 'De kans dat je vermogen het volhoudt tot de leeftijd die je kiest. Elke knoop staat voor een mogelijke toekomst. Zolang er niets is ingevuld, blijft dit leeg.',
  'tour.3.h': 'De kerncijfers', 'tour.3.p': 'Wat er aan het eind over is, welk startkapitaal nodig is, je buffer of tekort, het maximale maandbudget en wat er vanaf de start uit je vermogen gaat.',
  'tour.4.h': 'Je vermogen in de komende jaren', 'tour.4.p': 'Hoe het vermogen zich kan ontwikkelen in goede en slechte jaren. De middenlijn is het meest waarschijnlijke verloop.',
  'tour.5.h': 'Waar je maandbudget vandaan komt', 'tour.5.p': 'Per jaar het deel uit staatspensioen, pensioen en werk en het deel dat uit je vermogen komt.',
  'tour.6.h': 'Verdieping', 'tour.6.p': 'Bij Inzicht vergelijk je portefeuilles, zie je wat een ander maandbudget vraagt en wat je budget waard is in andere landen.',
  'tour.7.h': 'Over Knopenteller', 'tour.7.p': 'De gedachte achter de app, de regels voor jouw land en alle bronnen. Daar start je deze rondleiding ook opnieuw.',
  'tour.8.h': 'Verfijnen', 'tour.8.p': 'Wil je het preciezer? In vijf korte stappen vul je ook pensioen, bijverdienen en je eigen keuzes in. Daarna kun je schuiven met de knoppen.',
  'taxNote.NL': 'Box 3: belasting over een verondersteld rendement op vermogen boven de heffingsvrije voet. Kies een scenario bij Keuzes.',
  'taxNote.BE': 'Vanaf 2026 belast België meerwaarden op financiële activa met 10%, met ongeveer €10.000 vrijgesteld per persoon per jaar. Dividenden en rente worden apart belast; dit is een benadering.',
  'taxNote.DE': 'Abgeltungsteuer 25% plus solidariteitstoeslag (26,375%) over rendement boven de spaarvrijstelling van €1.000 per persoon. Kerkbelasting niet meegenomen. Bij aandelenfondsen is 30% van de opbrengst vrijgesteld (Teilfreistellung); het tarief komt dan uit op ongeveer 18,5%.',
  'taxNote.FR': 'Vlaktaks (PFU) van 31,4% op beleggingsinkomen en winsten vanaf 2026. Een PEA of assurance-vie kan na de looptijd goedkoper zijn.',
  'taxNote.ES': 'Spaarinkomen wordt belast met 19% tot 30%, afhankelijk van het bedrag; 21% is het gemiddelde dat de app gebruikt.',
  'taxNote.IT': '26% op beleggingsinkomen en winsten (12,5% op staatsobligaties).',
  'taxNote.PT': '28% op beleggingsinkomen en vermogenswinst.',
  'taxNote.IE': '33% op winsten en rente, met een jaarlijkse vrijstelling van €1.270 per persoon voor winsten. Fondsen en ETF’s vallen meestal onder een aparte exit tax.',
  'taxNote.GB': 'Op 0% gezet: de app gaat ervan uit dat het vermogen in ISA’s en pensioenen zit. Daarbuiten worden dividend en winst boven de vrijstellingen belast.',
  'taxNote.US': '15% als ruw tarief voor lange-termijnwinst en gekwalificeerd dividend (0, 15 of 20%). Opnames uit een 401(k) of traditionele IRA worden als inkomen belast.',
  'taxNote.XX': 'Geen standaard. Vul het tarief op beleggingsrendement in dat voor jou geldt.',
  'spAgeNote.NL': 'AOW-leeftijd per geboortejaar: vastgesteld tot 2031, daarna gekoppeld aan de levensverwachting. Voor jou: {a}.',
  'spAgeNote.BE': 'Wettelijke pensioenleeftijd 66 vanaf 2025 en 67 vanaf 2030. Voor jou: {a}.',
  'spAgeNote.DE': 'Regelaltersgrenze loopt op naar 67 voor wie vanaf 1964 is geboren. Voor jou: {a}.',
  'spAgeNote.FR': 'Wettelijke leeftijd na de opschorting van de hervorming in 2026: van 62 jaar en 9 maanden tot 64 voor wie vanaf 1969 is geboren. Voor een volledig pensioen kunnen meer kwartalen nodig zijn. Voor jou: {a}.',
  'spAgeNote.ES': '67, of 65 bij een lange premieloopbaan. Voor jou: {a}.',
  'spAgeNote.IT': '67 voor het ouderdomspensioen, gekoppeld aan de levensverwachting. Voor jou: {a}.',
  'spAgeNote.PT': '66 jaar en 9 maanden in 2026, gekoppeld aan de levensverwachting. Voor jou: {a}.',
  'spAgeNote.IE': 'State Pension (Contributory) vanaf 66. Voor jou: {a}.',
  'spAgeNote.GB': '66, tussen 2026 en 2028 oplopend naar 67 en later naar 68. Voor jou: {a}.',
  'spAgeNote.US': 'Volledige pensioenleeftijd 67 voor wie in 1960 of later is geboren; vanaf 62 kan met een korting. Voor jou: {a}.',
  'spAgeNote.XX': 'Standaard op 67. Vul de leeftijd in die voor jou geldt. Voor jou: {a}.',
  'in.default': 'in {country}', 'in.GB': 'in het Verenigd Koninkrijk', 'in.US': 'in de Verenigde Staten', 'in.XX': 'in je eigen land',
  'adv.spNoAmt': '{sp} vanaf {a} (bedrag nog niet ingevuld)',
  'intro.where': 'Waar woon je?', 'intro.whereSub': 'Knopenteller stelt dan taal, valuta, pensioenregels en belastingen in voor jouw land. Je kunt dit altijd aanpassen.', 'b.continue': 'Verder'
};

/* Service tone: Button Counter speaks as "we", to "you". Short, helpful, almost a conversation. */
Object.assign(I18N.nl, {
  'ov.subEmpty': 'Vertel ons je leeftijd en wat je per maand wilt besteden, dan laten we je zien waar je staat.',
  'ov.subEmpty_2': 'Vertel ons jullie leeftijden en wat jullie per maand willen besteden, dan laten we zien waar jullie staan.',
  'ov.subCap': 'Je hebt {c}.', 'ov.subCap_2': 'Jullie hebben {c}.',
  'ov.subNoCap': 'Je hebt nog geen vermogen ingevuld, dus we rekenen met {c}: het bedrag waarmee je met 90% kans uitkomt.',
  'ov.subNoCap_2': 'Jullie hebben nog geen vermogen ingevuld, dus we rekenen met {c}: het bedrag waarmee jullie met 90% kans uitkomen.',
  'ov.subRest': 'Je wilt {b} per maand te besteden hebben, {r}. Alle bedragen zijn in geld van vandaag.',
  'ov.subRest_2': 'Jullie willen {b} per maand te besteden hebben, {r}. Alle bedragen zijn in geld van vandaag.',
  'q.sub': 'Vertel ons waar je woont, hoe oud je bent en wat je per maand wilt besteden. De rest regelen wij: de leeftijd voor je staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.',
  'q.sub_2': 'Vertel ons waar jullie wonen, hoe oud jullie zijn en wat jullie per maand willen besteden. De rest regelen wij: de leeftijd voor het staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.',
  'q.capital': 'Hoeveel heb je al gespaard of belegd?', 'q.capital_2': 'Hoeveel hebben jullie al gespaard of belegd?',
  'q.ageYou': 'Hoe oud ben je?', 'q.ageOf': 'Hoe oud is {n}?',
  'q.spYou': 'Welk {sp} verwacht je per maand?', 'q.spOf': 'Welk {sp} verwacht {n} per maand?',
  'q.spHint': '{InCountry} hangt je {sp} af van je arbeidsverleden, dus dat kunnen wij niet voor je invullen. Je vindt je bedrag op {site}. Laat je het leeg, dan rekenen we zonder.',
  'f.country': 'Waar woon je?', 'f.persons': 'Reken je voor één of voor twee?',
  'f.budget': 'Wat wil je per maand te besteden hebben?', 'f.budget_2': 'Wat willen jullie per maand te besteden hebben?',
  'f.werk': 'Verdien je nog wat bij? Netto per maand', 'f.leeftijdPaul': 'Hoe oud ben je?', 'f.leeftijdDiana': 'Hoe oud is je partner?',
  'h.country': 'Hiermee kiezen we je valuta, de regels voor het staatspensioen, de belasting op beleggingen en de levensverwachting. Elk getal kun je daarna zelf nog aanpassen.',
  'h.persons': 'Reken je met z’n tweeën? Dan tellen we twee keer staatspensioen en pensioen en de belastingvrijstellingen voor jullie allebei.',
  'h.sex': 'We vragen dit alleen voor de levensverwachting, want die bepaalt de eindleeftijd.',
  'st1.s': 'We beginnen bij de basis. Namen zijn optioneel: ze maken de grafieken wat persoonlijker en blijven in deze browser.',
  'st2.s': 'Wat heb je nu en wat wil je per maand netto besteden?',
  'st3.s': 'Inkomen dat later binnenkomt. Zet uit wat niet voor je geldt.',
  'st4.s': 'Hoe je geld belegd is, hoe het belast wordt en hoe lang het mee moet gaan.',
  'st5.s': 'We hebben verstandige standaardwaarden ingevuld. Laat ze staan, of pas ze aan op je eigen situatie.',
  'in.sub': 'Alles rekent mee terwijl je typt en niets verlaat deze browser.',
  'h.startkapitaal': 'Alles waar je van kunt leven: spaargeld en beleggingen samen.',
  'h.budget': 'Denk netto per maand, alles inbegrepen: wonen, boodschappen, reizen en iets voor onverwachte kosten. Wij rekenen uit of het lukt en waar het geld vandaan komt.',
  'h.werk': 'Optioneel. We tellen het mee tot 67 (bij twee personen zolang een van jullie jonger is dan 67).',
  'h.leeftijdPaul': 'Je leeftijd vandaag, in hele jaren.', 'h.leeftijdDiana': 'Leeftijd vandaag, in hele jaren.',
  'h.spAge': 'Dit hebben we uitgerekend op basis van je leeftijd en land. Weet je je eigen datum? Pas het gerust aan.',
  'h.spAmt': 'Per persoon. Waar het bedrag vastligt, vullen wij het in; anders neem je het over uit je eigen pensioenoverzicht.',
  'h.penAmt': 'Pensioen via werk of zelf opgebouwd, zonder staatspensioen. Bedragen uit je overzicht behandelen we als geld van vandaag.',
  'h.penAge': 'De ingangsleeftijd op je pensioenoverzicht.',
  'h.eindleeftijd': 'We gaan uit van de gemiddelde levensverwachting bij je leeftijd en geslacht. De helft van de mensen leeft langer, dus kies een hogere leeftijd als je meer marge wilt.',
  'h.restkapitaal': 'Wil je dat er iets overblijft? Vul het hier in. Nul betekent dat het geld precies dan op mag zijn.',
  'h.inflatie': 'We gaan uit van 2,4%, het langjarig gemiddelde. Verwacht je iets anders? Pas het hier aan.',
  'h.kosten': 'Fonds- en platformkosten. Vul in wat je eigen beleggingen kosten; belasting rekenen we apart.',
  'h.taxRate': 'Dit passen we elk jaar toe op het rendement boven de vrijstelling. Verliezen verrekenen we niet.',
  'h.taxAllow': 'Het rendement per persoon per jaar dat onbelast blijft.',
  'h.cur': 'Dit verandert alleen hoe we bedragen tonen; we rekenen niets om.',
  'h.runUntil': 'We rekenen door tot deze persoon de eindleeftijd hieronder bereikt.',
  'key.bron': 'gecontroleerd bij een officiële bron online', 'key.aanname': 'een verstandige standaard; kijk even of die bij je past', 'key.aanname_2': 'een verstandige standaard; kijk even of die bij jullie past', 'key.zelf': 'iets wat alleen jij weet, of kunt opzoeken',
  'g.empty': 'Elke knoop is een mogelijke toekomst. Vul het snelle rekenen in, dan laten we zien hoeveel er goed aflopen.',
  'g.text': 'In {n} van de 20 knopen reikt het geld {r}. Elke knoop is een mogelijke toekomst.',
  'v.emptyText': 'Zodra we weten wat je per maand wilt besteden, laten we je de kans zien dat het geld het volhoudt.',
  'v.ok': 'Met {c} en {b} per maand te besteden hou je het vol {r}. Aan het eind heb je dan nog {e} over.',
  'v.ok_2': 'Met {c} en {b} per maand te besteden houden jullie het vol {r}. Aan het eind hebben jullie dan nog {e} over.',
  'v.shortOne': 'Je geld is op rond je {a}e. Je hebt {g} meer nodig om mee te beginnen, of een maandbudget van {mb}.',
  'v.shortTwo': 'Het geld is op rond de tijd dat {n} {a} wordt. Jullie hebben {g} meer nodig om mee te beginnen, of een maandbudget van {mb}.',
  'fan.empty': 'Vertel ons wat je per maand wilt besteden, dan laten we zien hoe je vermogen zich kan ontwikkelen in goede en slechte jaren.',
  'fan.sub': 'Zo kan je vermogen verlopen als de rendementen op en neer gaan, bij de portefeuille “{pf}” en {n} doorrekeningen. Elk jaar halen we eerst je opname eraf en daarna de belasting. Hoe donkerder de band, hoe waarschijnlijker. Tik of beweeg voor de cijfers.',
  'flow.sub': 'Per jaar, in geld van vandaag: wat er uit staatspensioen, pensioen en werk komt en wat we uit je vermogen halen. Tik of beweeg over een staaf voor de cijfers.',
  'flow.empty': 'Vertel ons wat je per maand wilt besteden, dan laten we per jaar zien waar dat geld vandaan komt.',
  'tbl.note': 'Leeftijd van {who}. Vermogen bij gemiddeld rendement. Opname per maand is wat er na de pensioenen nog uit je vermogen gaat; een min betekent dat je geld overhoudt.',
  'iz.sub': 'Wil je iets verder kijken? Hier zie je wat andere keuzes betekenen.',
  'iz.empty': 'Vertel ons eerst bij <a href="#overview">Overzicht</a> wat je per maand wilt besteden; daarna laten we hier de vergelijkingen zien.',
  'pf.sub': 'Zelfde instellingen, alleen de beleggingsmix verschilt. De kans op slagen hebben we berekend met {n} doorrekeningen met wisselende rendementen. Het overzicht rekent met het verwachte rendement van je gekozen portefeuille.',
  'pf.autoHint': 'We hebben {pf} voor je gekozen (kans op slagen {p}): de portefeuille met de beste kans bij je huidige instellingen. Liggen er twee binnen 1 procentpunt, dan kiezen we die waarmee je het meeste overhoudt.',
  'pf.note': 'We gaan uit van normaal verdeelde rendementen en een vaste inflatie van {i}. Echte crashes zijn heftiger, daarom rekenen we ook twee crashjaren door: een jaar zoals 2022 en zoals 2008, met daarna het verwachte rendement. Na kosten en {tax}, zonder bijverdienen tenzij je dat hebt ingevuld.',
  'ld.sub': 'Wat als je wat meer of minder uitgeeft? Zelfde aannames, alleen het maandbudget verschilt. De middelste rij is wat je nu hebt ingevuld.',
  'kp.sub': '{InCountry} is je budget de maatstaf: 100% koopkracht. Per land laten we zien wat hetzelfde bedrag daar oplevert en wat dezelfde levensstijl kost.',
  'kp.noData': 'Onze prijsgegevens gaan over de EU en een paar buurlanden, maar niet over je eigen land. Kies een Europees land om koopkracht te vergelijken.',
  'adv.bigS': 'vermogen vanaf nu, met 90% kans genoeg',
  'adv.p': 'Om {b} per maand te besteden {r}, heb je bij gemiddeld rendement minstens {min} nodig. De beleggingsmix die hier het best bij past is {pf}.',
  'adv.p_2': 'Om {b} per maand te besteden {r}, hebben jullie bij gemiddeld rendement minstens {min} nodig. De beleggingsmix die hier het best bij past is {pf}.',
  'adv.spMissing': 'Je {sp} hebben we nog niet meegeteld: {inCountry} hangt het af van je arbeidsverleden. Vul hierboven het bedrag in dat je verwacht (je vindt het op {site}), dan maken we het antwoord scherper.',
  'adv.short': 'Je hebt {h}: {p} van wat nodig is. Je komt {g} tekort.', 'adv.short_2': 'Jullie hebben {h}: {p} van wat nodig is. Jullie komen {g} tekort.',
  'adv.enough': 'Je hebt {h}: dat is genoeg, met {g} over.', 'adv.enough_2': 'Jullie hebben {h}: dat is genoeg, met {g} over.',
  'adv.noCap': 'Het overzicht rekent nu met {c}. Vul bij “Hoeveel heb je al gespaard of belegd?” in wat er al is, dan laten we zien wat er nog ontbreekt.',
  'adv.noCap_2': 'Het overzicht rekent nu met {c}. Vul bij “Hoeveel hebben jullie al gespaard of belegd?” in wat er al is, dan laten we zien wat er nog ontbreekt.',
  'tour.1.p': 'Begin hier. Vertel ons je land, je leeftijd en je maandbudget; wij vullen de rest in, zoals staatspensioen en levensverwachting en laten meteen zien wat je nodig hebt.',
  'tour.2.p': 'Dit is de kans dat je geld het volhoudt tot de leeftijd die je kiest. Elke knoop is een mogelijke toekomst. Zolang je niets hebt ingevuld, blijft dit leeg.',
  'tour.3.p': 'De kerncijfers op een rij: wat er aan het eind over is, wat je nodig hebt, je buffer of tekort, het maximale maandbudget en wat je aan het begin opneemt.',
  'tour.4.p': 'Hoe je vermogen zich kan ontwikkelen in goede en slechte jaren. De middenlijn is het meest waarschijnlijke verloop.',
  'tour.5.p': 'Jaar voor jaar: wat er uit pensioen en werk komt en wat er uit je vermogen komt.',
  'tour.6.p': 'Wil je verder kijken? Bij Inzicht vergelijk je portefeuilles, probeer je een ander maandbudget en zie je wat je geld in het buitenland waard is.',
  'tour.7.p': 'Hier vind je de gedachte achter Knopenteller, de regels voor jouw land en al onze bronnen. Je kunt deze rondleiding hier ook opnieuw starten.',
  'tour.8.p': 'Wil je het preciezer? In vijf korte stappen voeg je pensioen, bijverdienen en je eigen keuzes toe. Daarna kun je lekker schuiven met de knoppen.',
  'about.lead': '<p>Knopenteller is je persoonlijke financiële cockpit. Het laat je zien wat je hebt, hoeveel ruimte dat geeft nu en later en hoe je vermogen zich kan ontwikkelen.</p>',
  'about.body': '<p class="ab-lead">Knopenteller begon als een persoonlijk project. Ik wilde niet alleen weten waar ik stond, maar ook wat ik kon doen om te komen waar ik wilde zijn.</p><p>Dus ging ik rekenen. Ik zette mijn eigen situatie op een rij en veranderde steeds één ding.</p><p class="ab-ifs"><span>Wat als ik meer inleg?</span><span>Wat als ik langer blijf werken?</span><span>Wat als ik anders ga beleggen?</span></p><p>Na elke aanpassing zag ik wat het deed. Zo kreeg ik inzicht in welke strategie het beste bij mij past, niet alleen om te bepalen waar ik naartoe wilde, maar ook om er te komen.</p><p class="ab-turn">Datzelfde inzicht wil ik jou ook geven.</p><p>Daarom werd mijn eigen rekenwerk een app voor iedereen met dezelfde vraag. Of je nu net begint, midden in je opbouw zit of je pensioen al in zicht hebt: je vult je eigen situatie in en probeert zelf uit wat het verschil maakt.</p><p>En omdat het om jouw geld gaat, blijft alles in je eigen browser.</p><p class="ab-close">Want het gaat niet alleen om wat je opbouwt, maar vooral om wat je daarmee kunt.</p>',
  'fact.intro': 'Dit nemen we aan {inCountry}. Elk getal kun je aanpassen bij Invullen.',
  'about.disclaimer': 'Knopenteller geeft je inzicht, geen belasting- of beleggingsadvies. De regels per land hebben we vereenvoudigd, dus kijk ook even bij de officiële bronnen.',
  'sup.text': 'Heb je iets aan Knopenteller?',
  'sup.after': 'Hielp dit je verder? Een tip of een koffie is altijd welkom.'
});
Object.assign(I18N.nl, {
  'brand': 'Knopenteller',
  "fb.send": "Verstuur", "fb.sending": "Bezig met versturen…", "fb.sent": "Bedankt! Je tip is verstuurd.", "fb.fail": "Versturen lukte niet. Controleer je verbinding en probeer het opnieuw.", "fb.fallback": "Lukt het niet? Open het formulier zelf", "fb.mail": "Liever per mail", "fb.sub": "Kies een onderwerp en vertel ons wat je opviel.", "fb.privacy": "Er wordt pas iets verstuurd als je op Verstuur drukt. Je tip komt direct bij ons binnen.",   'fb.ctry': 'Land', 'fb.persons': 'Personen',
  "fb.line": "Heb je een tip of aanvulling? We horen het graag.", "fb.btn": "Geef een tip", "fb.aboutH": "Help Knopenteller beter maken", "fb.aboutP": "Mis je een regel voor je land, zie je een fout of heb je een idee? Laat het ons weten. Elke tip helpt om Knopenteller voor iedereen kloppend te houden.", "fb.h": "Wat kunnen we beter doen?", "fb.topic": "Waar gaat het over?", "fb.cat": "Onderwerp", "fb.section": "Onderdeel", "fb.cat.data": "Een cijfer of bron klopt niet", "fb.cat.country": "Regels voor mijn land", "fb.cat.text": "Tekst of vertaling", "fb.cat.idea": "Idee of aanvulling", "fb.cat.other": "Iets anders", "fb.msg": "Je tip of aanvulling", "fb.ph.data": "Welk cijfer en wat zou het moeten zijn? Een link naar de bron helpt ons enorm.", "fb.ph.country": "Welke regel mist er, of is anders waar jij woont?", "fb.ph.text": "Welke tekst en hoe zou jij het zeggen?", "fb.ph.idea": "Wat zou Knopenteller nuttiger voor je maken?", "fb.ph.other": "Vertel ons wat je bezighoudt.", "fb.incl": "Voeg mijn getallen toe (leeftijden, budget, vermogen), zodat jullie zien wat ik zie", "fb.copy": "Kopieer tekst", "fb.after": "Je mailprogramma opent nu met je bericht klaar. Gebeurde er niets? Kopieer de tekst en stuur hem naar {mail}.", "fb.copied": "Gekopieerd. Plak het in een mail aan {mail}.", "fb.empty": "Schrijf eerst een paar woorden, dan kun je versturen.", "fb.direct": "Of mail ons direct:", "fb.spot": "Fout gezien?",
  'src.sep': ': ', 'h.penAge': 'De ingangsleeftijd op je pensioenoverzicht. We gaan ervan uit dat het tegelijk met je {sp} ingaat; pas het aan als dat bij jou anders is.', 'penName': 'pensioen via werk', 'w.sp': '{Sp}', 'w.pension': '{Pen}',
  'st3.h': '{Sp} en {pen}', 'f.penOn': 'Bouwt {pen} op', 'f.penAmt': '{Pen}, netto per maand',
  'h.penAmt': 'Vul het in als netto bedrag per maand, zonder {sp}. Heb je een pot in plaats van een maandbedrag? Tel die dan op bij je vermogen.',
  'adv.pen': '{amt} {pen} per maand', 'adv.noPen': 'geen {pen}',
  'srcT.le': 'Levensverwachting', 'srcT.tax': 'Belasting', 'srcT.mkt': 'Marktverwachting', 'srcT.pli': 'Prijsniveaus', 'src.checked': 'gecontroleerd {d}',
  'penNote.NL': 'De meeste werknemers bouwen pensioen op via hun werkgever of bedrijfstakpensioenfonds. Je bedrag vind je op mijnpensioenoverzicht.nl.',
  'penNote.BE': 'Veel werknemers bouwen via hun werkgever een aanvullend pensioen op. Op mypension.be zie je zowel je wettelijk als je aanvullend pensioen.',
  'penNote.DE': 'Een Betriebsrente is gebruikelijk maar niet verplicht. Je jaarlijkse Renteninformation toont het wettelijke deel; je werkgever of aanbieder weet de rest.',
  'penNote.FR': 'Werknemers in de private sector bouwen ook verplicht een aanvullend pensioen op (Agirc-Arrco). Op info-retraite.fr zie je beide.',
  'penNote.ES': 'Pensioenregelingen via werk zijn er weinig; voor de meeste mensen is het staatspensioen het belangrijkste inkomen. Vul dat dus vooral in.',
  'penNote.IT': 'Werknemers kunnen hun ontslagvergoeding (TFR) in een pensioenfonds stoppen. Je staatspensioen staat op inps.it.',
  'penNote.PT': 'Pensioenfondsen via werk bestaan, maar zijn niet wijdverbreid; veel mensen sparen in een pensioenplan (PPR). Dat is een pot: tel die op bij je vermogen.',
  'penNote.IE': 'Veel werknemers hebben een pensioen via werk en sinds 2026 bestaat automatische deelname (My Future Fund). Een pot hoort bij je vermogen; een vast maandbedrag vul je hier in.',
  'penNote.GB': 'De meeste werknemers doen automatisch mee aan een pensioen via werk. Dat is meestal een pot: tel die op bij je vermogen, tenzij je een vast maandbedrag krijgt.',
  'penNote.US': 'Een 401(k) of IRA is een pot, geen maandbedrag: tel die op bij je vermogen. Vul hier alleen een pensioen in als je een vast bedrag per maand krijgt.',
  'penNote.XX': 'Vul een pensioen in als vast bedrag per maand. Heb je een pot, tel die dan op bij je vermogen.'
});
Object.assign(I18N.nl, {
 "intro.about": "<p class='ia-lead'>Knopenteller is je persoonlijke financiële cockpit.</p><p class='ia-show'>Het laat je zien:</p><ul class='ia-list'><li>waar je nu staat, ook als je nog aan het begin staat</li><li>hoeveel ruimte je daarmee nu hebt</li><li>hoe je inkomsten bijdragen aan de groei van je financiële toekomst</li></ul><div class='ia-sum'><h3>Je financiële toekomst is een som met twee kanten</h3><div class='ia-sides'><div class='ia-side'><b>Wat erin gaat</b><span>Wat gebeurt er als je je inkomen verhoogt?</span><span>Als je elke maand iets meer inlegt of aflost?</span><span>Of als je langer blijft werken, of juist iets minder?</span></div><div class='ia-side'><b>Wat je ermee doet</b><span>Wat gebeurt er bijvoorbeeld als je agressief belegt?</span></div></div><p>Schuif aan beide kanten en je krijgt scenario’s op maat. Zo zie je hoe jouw gedrag en inzet doorwerken in later.</p></div><p>Je verkent scenario’s en rekent keuzes door, zoals eerder beginnen met sparen of eerder stoppen met werken. Zo zie je wat ze betekenen voor je toekomst. <b>Inflatie is al verrekend.</b> Zo zie je wat je later echt kunt kopen.</p><p class='ia-why'>Ik maakte Knopenteller voor mezelf. Ik wilde niet alleen weten waar ik stond, maar ook wat ik kon doen om te komen waar ik wilde zijn. Dat inzicht wil ik ook jou geven.</p><p class='ia-close'>Want het gaat niet alleen om wat je opbouwt, maar vooral om wat je daarmee kunt.</p><p class='ia-priv'><svg viewBox='0 0 24 24' width='18' height='18' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='5' y='11' width='14' height='9' rx='2'/><path d='M8 11V8a4 4 0 0 1 8 0v3'/></svg><span><b>Jouw gegevens blijven van jou.</b> Ze blijven op je eigen device, in je eigen browser.</span></p>",
 "intro.ask": "Waar ben je benieuwd naar?",
 "intro.promise": "Eén eerlijk antwoord op één vraag: is het genoeg? Geen verkooppraatje en bij elk getal staat de bron.",
 "goal.bar": "Jouw vraag",
 "goal.sub": "Beantwoord hieronder de vragen over jezelf en je antwoord verschijnt meteen.",
 "goal.go": "Naar mijn antwoord",
 "goal.change": "Andere vraag kiezen",
 "goal.1.t": "Weet ik eigenlijk wat ik heb?",
 "goal.1.s": "Zet alles op één rij en zie of het straks genoeg is.",
 "goal.2.t": "Wat mag ik elke maand uitgeven?",
 "goal.2.s": "Een bedrag waar je zonder zorgen van kunt leven.",
 "goal.3.t": "Wat kost één jaar eerder stoppen?",
 "goal.3.s": "Of minder werken: probeer het uit en zie wat het scheelt.",
 "goal.4.t": "Waar kom ik het verst met mijn geld?",
 "goal.4.s": "Vergelijk wat hetzelfde bedrag in andere landen oplevert.",
 "goal.5.t": "Ik weet het nog niet",
 "goal.5.s": "Laat me maar even rondkijken."
});
Object.assign(I18N.nl, {
 "ov.subEmpty": "Op basis van je leeftijd en wat je per maand wilt besteden laten we zien waar je staat.",
 "ov.subEmpty_2": "Op basis van jullie leeftijden en wat jullie per maand willen besteden laten we zien waar jullie staan.",
 "q.sub": "Met je leeftijd en wat je per maand wilt besteden rekenen we de rest voor je uit: de leeftijd voor je staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.",
 "q.sub_2": "Met jullie leeftijden en wat jullie per maand willen besteden rekenen we de rest voor jullie uit: de leeftijd voor het staatspensioen, de gemiddelde levensverwachting en een pot die op het eind leeg mag zijn.",
 "f.country": "Voor welk land reken je?",
 "fan.empty": "Zodra je een maandbedrag invult, laten we zien hoe je vermogen zich kan ontwikkelen in goede en slechte jaren.",
 "flow.empty": "Met een maandbedrag laten we per jaar zien waar dat geld vandaan komt.",
 "iz.empty": "Vul eerst bij <a href=\"#overview\">Overzicht</a> in wat je per maand wilt besteden; daarna staan hier de vergelijkingen.",
 "tour.1.p": "Begin hier. Met je land, leeftijd en maandbudget vullen wij de rest in, zoals staatspensioen en levensverwachting en zie je meteen wat je nodig hebt.",
 "intro.promise": "Is het genoeg? Daar rekenen we aan, zonder verkooppraatje en met de bron bij elk getal."
});
Object.assign(I18N.nl, {
 "inst.btn": "App installeren",
 "inst.h": "Zet Knopenteller op je telefoon",
 "inst.sub": "De app opent schermvullend, werkt zonder internet en blijft op je telefoon.",
 "inst.ios": "<li>Tik in Safari op de deelknop.</li><li>Kies <b>Zet op beginscherm</b>.</li><li>Tik op <b>Voeg toe</b>. Klaar.</li>",
 "inst.other": "Open het menu van je browser en kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>. Zie je bovenin een balk met een kruisje? Tik dan eerst op de drie puntjes daar en kies <b>Openen in Chrome</b>, en installeer vanaf daar."
});
Object.assign(I18N.nl, {
 "ov.start": "Begin met invullen",
 "ov.subEmpty": "Zodra je je leeftijd en maandbudget hebt ingevuld, zie je hier hoe je ervoor staat.",
 "ov.subEmpty_2": "Zodra jullie leeftijden en maandbudget zijn ingevuld, zien jullie hier hoe jullie ervoor staan.",
 "g.empty": "Elke knoop is een mogelijke toekomst. Na het invullen zie je hoeveel er goed aflopen.",
 "tour.1.h": "Hoe je ervoor staat",
 "tour.1.p": "Hier zie je in één oogopslag hoe je ervoor staat. Zodra je iets hebt ingevuld komt hier ook het advies.",
 "st1.t": "Basis",
 "st2.t": "Over jou",
 "st2.h": "Nog wat meer over jou",
 "st2.h_2": "Nog wat meer over jullie",
 "st2.s": "Namen maken grafieken en teksten persoonlijker. Bijverdiensten tellen mee tot 67. Beide zijn optioneel.",
 "goal.sub": "Vul de stappen hieronder in. Je antwoord rekent meteen mee.",
 "ov.k.cap": "Startkapitaal",
 "ov.k.capAuto": "Nog niet ingevuld, dit bedrag geeft 90% kans",
 "ov.k.bud": "Budget per maand",
 "ov.k.end": "Eindleeftijd",
 "ov.k.endOf": "van {n}",
 "ov.k.today": "Alle bedragen in geld van vandaag.",
 "mini.need90": "Nodig voor 90% kans",
 "v.lead": "De kans op slagen is {l} ({p}).",
 "v.lvl.good": "hoog",
 "v.lvl.warn": "redelijk",
 "v.lvl.risky": "laag",
 "v.lvl.bad": "erg laag",
 "v.risk": "Valt het rendement tegen, dan is het geld in {f} van de 100 gevallen eerder op.",
 "v.ok": "Bij gemiddeld rendement hou je het vol {r}, met {c} en {b} per maand te besteden. Aan het eind is er dan nog {e} over.",
 "v.ok_2": "Bij gemiddeld rendement houden jullie het vol {r}, met {c} en {b} per maand te besteden. Aan het eind hebben jullie dan nog {e} over.",
 "fan.info": "Uitleg nominaal en reëel",
 "fan.infoH": "Nominaal of reëel?",
 "fan.infoNom": "Rekent mee met inflatie ({p} per jaar). De bedragen zijn zoals ze dan op de rekening staan: ze worden hoger, maar je kunt er minder voor kopen.",
 "fan.infoReal": "De prijzen blijven gelijk. De bedragen zijn in geld van vandaag, zodat je ziet wat je ervoor kunt kopen en de jaren goed kunt vergelijken.",
 "k.needOf": "van je {t}, bij {b} per maand",
 "k.needOf_2": "van jullie {t}, bij {b} per maand",
 "k.bufSum": "{t} min {n} benodigd: {p} boven het minimum",
 "k.shortSum": "{t} min {n} benodigd: {p} onder het minimum",
 "mini.max90": "Max. per maand voor 90% kans",
 "k.max90": "Maximaal maandbudget (90% kans)",
 "pf.max": "Maximaal maandbudget, gemiddeld verloop",
 "v.shortOne": "Bij gemiddeld rendement is je geld op rond je {a}e. Voor 90% kans heb je {g} meer nodig om mee te beginnen, of een maandbudget van maximaal {mb}.",
 "v.shortTwo": "Bij gemiddeld rendement is het geld op rond de tijd dat {n} {a} wordt. Voor 90% kans hebben jullie {g} meer nodig om mee te beginnen, of een maandbudget van maximaal {mb}.",
 "mini.succWith": "kans op slagen met {c}",
 "adv.p": "Met {c} kun je {b} per maand besteden {r}. In 9 van de 10 gevallen houdt het geld het zo lang vol. De beleggingsmix die hier het best bij past is {pf}.",
 "adv.p_2": "Met {c} kunnen jullie {b} per maand besteden {r}. In 9 van de 10 gevallen houdt het geld het zo lang vol. De beleggingsmix die hier het best bij past is {pf}.",
 "priv.h": "Privacy",
 "vis.n": "{n} gebruikers",
 "priv.body": "<p><strong>Je gegevens blijven bij jou.</strong> Wat je invult (leeftijden, bedragen, keuzes) wordt alleen in je eigen browser op dit apparaat bewaard. Het wordt niet naar Knopenteller gestuurd en niemand anders kan het inzien. Wis je de gegevens van je browser, dan zijn ze weg.</p><p><strong>Geen tracking.</strong> Er worden geen reclamecookies gebruikt en je wordt niet gevolgd. Bezoeken worden anoniem geteld (aantal bezoeken, pagina’s en land, en hoe vaak functies zoals het kladblok of delen worden gebruikt, nooit wat je invult) met GoatCounter, zonder cookies en zonder persoonsgegevens. De opslag in je browser is er alleen om de site te laten werken en je invoer te onthouden.</p><p><strong>Wat wel via anderen loopt.</strong> De site staat op GitHub Pages, dus GitHub ziet technische gegevens zoals je IP-adres als de pagina laadt. Het formulier achter “Geef een tip” is een Google Formulier: wat je daar schrijft komt bij de maker en mogelijk bij Google terecht. Vul daar niets in wat privé moet blijven. Links naar bronnen leiden naar andere websites met eigen regels.</p><p><strong>Contact.</strong> Wat je via “Geef een tip” instuurt, gebruiken we alleen om de site te verbeteren en bewaren we niet langer dan nodig. Wil je iets laten verwijderen, of heb je een vraag over deze tekst? Stuur een bericht via “Geef een tip”.</p>",
 "disc.h": "Disclaimer",
 "disc.body": "<p>Knopenteller is een algemeen rekenhulpmiddel, alleen bedoeld als informatie. Het is <strong>geen</strong> financieel, beleggings-, belasting-, pensioen- of juridisch advies, en er wordt geen advies gegeven over jouw persoonlijke situatie.</p><p>De uitkomsten zijn schattingen op basis van vereenvoudigde regels en aannames over rendement, inflatie en levensduur. De toekomst kan afwijken van wat er staat, en de regels per land kunnen onvolledig of verouderd zijn. Aan de uitkomsten kunnen geen rechten worden ontleend.</p><p>Gebruik van deze site is voor eigen risico. Voor zover de wet dat toestaat, aanvaardt de maker geen aansprakelijkheid voor beslissingen of schade die voortvloeien uit het gebruik van deze site. Controleer officiële bronnen en raadpleeg een onafhankelijke, erkende adviseur voordat je belangrijke financiële beslissingen neemt.</p>",
 "slot.spin": "Draai",
 "slot.ok": "Ik wil graag antwoord op deze vraag",
 "slot.hint": "Draai het wiel met je vinger tot je vraag in het midden staat en bevestig dan.",
 "slot.pick": "Kies een vraag",
 "seo.title": "Hoe lang gaat je spaargeld mee? Zie je financiële toekomst | Knopenteller",
 "seo.desc": "Rekentool voor je financiële toekomst en eerder stoppen met werken. Vul je leeftijd, spaargeld en maandbudget in en zie de kans dat je geld genoeg is, op basis van 4.000 simulaties.",
 "faq.h": "Veelgestelde vragen",
 "faq.q1": "Wat is Knopenteller?",
 "faq.a1": "<p>Knopenteller geeft je inzicht in je financiële toekomst: hoe lang je spaargeld meegaat en wat er verandert als je iets aanpast. Je vult je leeftijd, je spaargeld en je gewenste maandbudget in. Knopenteller toont dan de kans dat je geld genoeg is tot je eindleeftijd, op basis van 4.000 simulaties van goede en slechte beursjaren.</p>",
 "faq.q2": "Hoeveel spaargeld heb ik nodig om te stoppen met werken?",
 "faq.a2": "<p>Dat hangt af van je maandbudget, je leeftijd en het pensioen dat je krijgt. Knopenteller rekent het bedrag uit waarmee je 90% kans hebt dat je geld genoeg is. Als grove vuistregel heb je vaak 25 tot 30 keer de jaaruitgaven nodig die je AOW en pensioen niet dekken.</p>",
 "faq.q3": "Hoe wordt de kans op slagen berekend?",
 "faq.a3": "<p>Knopenteller draait 4.000 simulaties waarin het rendement elk jaar meevalt of tegenvalt. Dat gebeurt voor vier mixen (defensief, neutraal, agressief en sparen zonder beleggen), na kosten, belasting en inflatie, dus alle bedragen zijn in geld van nu. De kans op slagen is het deel van de simulaties waarin je geld meegaat tot je eindleeftijd. Twee crashscenario’s, een zoals 2008 en een zoals 2022, zie je apart.</p>",
 "faq.q4": "Voor welke landen werkt Knopenteller?",
 "faq.a4": "<p>Knopenteller heeft eigen regels voor Nederland, België, Duitsland, Frankrijk, Spanje, Italië, Portugal, Ierland, het Verenigd Koninkrijk en de Verenigde Staten, plus een algemene instelling voor andere landen. Elk land heeft zijn eigen staatspensioen, pensioenleeftijd en belasting op vermogen, zoals AOW en box 3 in Nederland. Daarnaast vergelijkt Knopenteller wat je budget waard is in 31 Europese landen, op basis van prijsniveaus van Eurostat.</p>",
 "faq.q5": "Is Knopenteller gratis, en wat gebeurt er met mijn gegevens?",
 "faq.a5": "<p>Knopenteller heeft geen reclame en je hebt geen account nodig. Het grootste deel is gratis en blijft gratis; een paar uitgebreide onderdelen zijn bewust afgesloten als Pro. Wat je invult blijft in je eigen browser op je eigen apparaat en wordt niet naar Knopenteller gestuurd. Bezoeken en het gebruik van functies worden anoniem geteld, zonder cookies.</p>",
 "faq.q6": "Is dit financieel advies?",
 "faq.a6": "<p>Nee. Knopenteller is een algemeen rekenhulpmiddel dat schattingen geeft op basis van vereenvoudigde regels en aannames. Het geeft geen advies over jouw persoonlijke situatie. Controleer officiële bronnen en raadpleeg een onafhankelijke, erkende adviseur voordat je belangrijke financiële beslissingen neemt.</p>",
 "home.h1": "Je financiële toekomst, knoop voor knoop.",
 "home.kick": "Financieel perspectief",
 "home.quick": "Jouw cijfers",
 "home.more": "Alles verfijnen",
 "pl.h": "Vergelijk twee plannen",
 "pl.sub": "Bewaar wat je hebt ingevuld als plan A of B, verander iets en zie het verschil naast elkaar.",
 "pl.now": "Nu",
 "pl.a": "Plan A",
 "pl.b": "Plan B",
 "pl.save": "Bewaar als {n}",
 "pl.load": "Laad",
 "pl.clear": "Wis",
 "pl.empty": "Nog niet bewaard",
 "pl.saved": "Bewaard als {n}",
 "pl.loaded": "{n} geladen",
 "pl.r.bud": "Maandbudget",
 "pl.r.cap": "Vermogen",
 "pl.r.end": "Eindleeftijd",
 "pl.r.succ": "Kans op slagen",
 "pl.r.c90": "Nodig voor 90% kans",
 "pl.r.max": "Max. maandbudget (90%)",
 "pl.r.ctry": "Land",
 "sh.btn": "Exporteer",
 "sh.h": "Deel of bewaar je uitkomst",
 "sh.sub": "Voor je partner, je adviseur of jezelf later.",
 "sh.link": "Kopieer link",
 "sh.linkS": "De link bevat je ingevulde cijfers. Iedereen met de link kan ze zien.",
 "sh.print": "Print of bewaar als pdf",
 "sh.printS": "Een nette pagina met je uitkomst en de grafiek.",
 "sh.copy": "Kopieer samenvatting",
 "sh.copyS": "Een korte tekst voor een bericht of e-mail.",
 "sh.done": "Gekopieerd",
 "sh.fail": "Kopiëren lukte niet. Selecteer de tekst en kopieer hem zelf.",
 "sh.empty": "Vul eerst je maandbudget in; dan valt er iets te delen.",
 "sh.loaded": "Plan geladen uit de link.",
 "th.btn": "Thema", "th.auto": "Automatisch", "th.light": "Licht", "th.dark": "Donker",
 "calc": "Bezig met rekenen…",
 "nav.plan": "Plan",
 "nav.compare": "Vergelijk"
});

/* ===== v7: werk per partner, extra potten, overzicht en gesplitste knop ===== */
Object.assign(I18N.nl, {
 'adv.pZero': 'Je hebt geen vermogen nodig om {b} per maand te besteden {r}: je inkomen dekt het in 9 van de 10 gevallen. Leg je wel geld opzij, dan past de beleggingsmix {pf} het best.',
 'adv.pZero_2': 'Jullie hebben geen vermogen nodig om {b} per maand te besteden {r}: jullie inkomen dekt het in 9 van de 10 gevallen. Leggen jullie wel geld opzij, dan past de beleggingsmix {pf} het best.',
 'adv.p': 'Met {c} kun je {b} per maand besteden {r}. In 9 van de 10 gevallen houdt het geld het zo lang vol. Bij dat bedrag past de beleggingsmix {pf} het best.',
 'adv.p_2': 'Met {c} kunnen jullie {b} per maand besteden {r}. In 9 van de 10 gevallen houdt het geld het zo lang vol. Bij dat bedrag past de beleggingsmix {pf} het best.',
 'pot.sumOff': 'Telt niet mee: deze pot is van je partner en je rekent nu voor één persoon.',
 'wk.warnRev': 'Periode {n}: “tot” ligt niet na “van”, dus deze telt niet mee.', 'wk.warnOver': 'Let op: perioden {i} en {j} overlappen van {a} tot {b}; in die jaren tellen de bedragen bij elkaar op.',
 'w.over': 'meer dan {v}',
 'k.bufNone': 'Voor dit budget is geen startkapitaal nodig.', 'k.wrSave': 'Geen opname: er blijft {m} per maand over voor je vermogen.', 'fan.wrSave': 'Per maand over in jaar 1, gaat naar je vermogen',
 'f.wkAmt': 'Inkomen uit werk, netto per maand', 'h.wkAmt': 'Salaris of winst na belasting. Laat leeg als je niet meer werkt.',
 'f.wkEnd': 'Werkt tot leeftijd', 'h.wkEnd': 'Standaard de leeftijd waarop je {sp} ingaat. Stop je eerder of later? Pas het dan hier aan.',
 'wk.h': 'Werk', 'wk.per': 'Per periode verfijnen', 'wk.one': 'Terug naar één bedrag', 'wk.from': 'Van leeftijd', 'wk.to': 'Tot leeftijd', 'wk.amt': '{cur} netto per maand',
 'wk.del': 'Periode verwijderen', 'wk.add': '+ Periode toevoegen', 'wk.perHint': 'Bijvoorbeeld minder uren vanaf 60. Van 55 tot 60 telt de jaren waarin je 55 tot en met 59 bent.',
 'st2.s': 'Namen maken grafieken en teksten persoonlijker. Inkomen uit werk telt mee tot de leeftijd die je kiest. Alles is optioneel.',
 'tour.8.p': 'Wil je het preciezer? Vul pensioen, inkomen uit werk, extra potten en je eigen keuzes in. De eerste keer in vijf korte stappen, daarna alles op één pagina.',
 'w.work': 'Inkomen uit werk', 'w.pots': 'Extra potten', 'w.lump': 'Eenmalig naar vermogen', 'v.wk': 'Met inkomen uit werk', 'v.pots': 'Extra potten: {n}',
 'pot.h': 'Extra pensioen of pot', 'pot.s': 'Bijvoorbeeld uit een ander land of een aparte beleggingspot. Alleen als het voor je geldt.',
 'pot.intro': 'Voeg een pot toe voor geld dat later vrijkomt: in één keer of als maandelijkse uitkering. Tel het niet ook mee bij je vermogen hierboven.',
 'pot.add': '+ Pot toevoegen', 'pot.name': 'Naam van de pot', 'pot.namePh': 'Bijvoorbeeld Pot Amerika', 'pot.nameN': 'Pot {n}', 'pot.del': 'Pot verwijderen',
 'pot.kind': 'Soort uitkering', 'pot.whose': 'Van wie', 'pot.monthly': 'Per maand', 'pot.lump': 'In één keer',
 'pot.amtL': 'Bedrag vóór belasting', 'pot.amtM': 'Per maand vóór belasting', 'pot.when': 'Komt vrij op leeftijd', 'pot.from': 'Vanaf leeftijd', 'pot.until': 'Tot leeftijd', 'pot.life': 'levenslang',
 'pot.tax': 'Belasting die je erover betaalt', 'pot.taxHint': 'Dit hangt af van waar je woont en waar de pot is opgebouwd. Zoek het zelf uit, bijvoorbeeld bij de belastingdienst of een adviseur. Wij rekenen met het percentage dat je invult. Bedragen in geld van vandaag.',
 'pot.sumEmpty': 'Vul een bedrag in om deze pot mee te tellen.', 'pot.sumL': 'Netto {v} in één keer op {a} jaar. Dat gaat naar je vermogen.', 'pot.sumM': 'Netto {v} per maand vanaf {a} jaar, {u}.', 'pot.sumU': 'tot {u} jaar', 'pot.sumLife': 'levenslang',
 'u.grossMonth': '{cur} bruto per maand',
 'in.modeAria': 'Hoe wil je invullen?', 'in.all': 'Alles in één overzicht', 'in.stepsMode': 'Stap voor stap',
 'in.allH': 'Al je invoer op één pagina. Tik op een regel om er direct heen te gaan.', 'in.stepsH': 'Vijf korte stappen. Handig de eerste keer.',
 'ins.h': 'Wat je hebt ingevuld', 'ins.sub': 'Tik op een regel om het aan te passen.', 'ins.ctry': 'Land', 'ins.age': 'Leeftijd', 'ins.bud': 'Te besteden per maand', 'ins.cap': 'Vermogen',
 'ins.wk': 'Inkomen uit werk', 'ins.pots': 'Extra potten', 'ins.pf': 'Beleggingsmix', 'ins.tax': 'Belasting', 'ins.end': 'Rekenen tot', 'ins.rest': 'Restkapitaal', 'ins.infl': 'Inflatie en kosten',
 'ins.periods': 'per periode ({n})', 'ins.until': 'tot {a}', 'ins.from': 'vanaf {a}',
 'duo.aria': 'Feedback of waardering', 'duo.tip': 'Geef een tip', 'duo.tipS': 'Idee, fout of vraag', 'duo.cof': 'Trakteer op koffie', 'duo.cofS': 'Als waardering',
 'sup.after': 'Hielp dit je verder? Een tip of een koffie is altijd welkom.'
});

/* wat is er nieuw (per versie; nieuwste bovenaan) */
Object.assign(I18N.nl, {
 'nt.open': 'Open je kladblok', 'nt.h': 'Kladblok', 'nt.sub': 'Vragen voor jezelf, gedachten en dingen om uit te zoeken. Handig naast je plan.', 'nt.ph': 'Bijvoorbeeld: vragen voor je pensioenadviseur, dingen om na te kijken, wat je opvalt aan de uitkomst…', 'nt.q': '+ Vraag', 'nt.t': '+ Gedachte', 'nt.d': '+ Te doen', 'nt.date': '+ Datum', 'nt.qP': 'Vraag: ', 'nt.tP': 'Gedachte: ', 'nt.dP': 'Te doen: ',
 'nt.saved': 'Bewaard in deze browser', 'nt.typing': 'Bewaren…', 'nt.noSave': 'Bewaren lukt niet: je browser blokkeert opslag', 'nt.clear': 'Kladblok leegmaken', 'nt.sure': 'Alle notities wissen? Dit kun je niet ongedaan maken.', 'nt.yes': 'Ja, leegmaken', 'nt.no': 'Annuleren', 'nt.priv': 'Je notities blijven in deze browser op dit apparaat. Ze worden niet gedeeld en nergens heen gestuurd.', 'nt.add': 'Toevoegen',
 'pro.tag': 'Pro', 'pro.tip': 'Pro-functie, tijdelijk beschikbaar', 'pro.toast': 'Dit wordt later een Pro-functie. Nu kun je hem nog gewoon gebruiken.', 'rel.9.v': 'Versie 9 · november 2026', 'rel.9.n1': 'Kladblok rechtsonder: noteer vragen, gedachten en dingen om uit te zoeken, op elk scherm', 'rel.9.n2': 'Functies met een klokje worden later Pro. Nu kun je ze nog gewoon gebruiken.',
 'rel.8.v': 'Versie 8 · november 2026', 'rel.8.n1': 'Nieuwe kop: je financiële toekomst, knoop voor knoop', 'rel.8.n2': 'Updates die je gemist hebt zie je voortaan één keer, bij elkaar', 'rel.since': 'Je hebt {n} updates gemist.',
 'rel.7.v': 'Versie 7 · november 2026', 'rel.h': 'Wat is er nieuw?', 'rel.newH': 'Nieuw', 'rel.fixH': 'Opgelost', 'rel.ok': 'Top, verder',
 'rel.7.n1': 'Inkomen per persoon, per periode', 'rel.7.n2': 'Extra potten: bedrag ineens of per maand, met eigen belasting', 'rel.7.n3': 'Fine-tunen op één overzichtspagina',
 'rel.7.n4': 'Eén knop voor een tip of een koffie', 'rel.7.n5': 'Scenario’s tonen altijd een actuele uitkomst', 'rel.7.n6': 'Feedback met een volledig rapport van je invoer',
 'rel.7.f1': 'Decimale komma werkt (2,5 blijft 2,5)', 'rel.7.f2': 'Advies klopt nu ook als je geen kapitaal nodig hebt', 'rel.7.f3': 'Taal blijft staan als je een land kiest',
 'rel.7.f4': 'Waarschuwing bij overlappende periodes; geen ∞ meer bij extreme bedragen', 'rel.7.f5': 'Past op kleine telefoonschermen'
});

/* landingspagina per doel, vertrouwensregel, FAQ 7 */
Object.assign(I18N.nl, {
"faq.q7": "Waarom Knopenteller en niet een losse rekentool?",
"faq.a7": "<p>Een losse rekentool beantwoordt één som, zoals hoe lang een bedrag meegaat of hoeveel belasting je over je spaargeld betaalt. Knopenteller zet alles in één plan: je spaargeld, je pensioen en AOW, werk per periode, één of twee personen en de regels van je land. In plaats van één getal zie je de kans dat je geld genoeg is, op basis van 4.000 simulaties. Bij elk getal staat of het uit een bron komt, een aanname is of door jou is ingevuld.</p>",
"trust.upd": "Bijgewerkt {date}",
"trust.src": "{n} bronnen",
"lp.enough.h1": "Is mijn geld genoeg als ik stop met werken?",
"lp.enough.intro": "Vul je leeftijd, je spaargeld en je maandbudget in. Je ziet meteen hoe groot de kans is dat je geld genoeg is tot je eindleeftijd, met je pensioen en AOW erbij.",
"lp.enough.title": "Is mijn geld genoeg als ik stop met werken? | Knopenteller",
"lp.enough.desc": "Bereken de kans dat je spaargeld genoeg is tot je eindleeftijd, met AOW, pensioen, box 3 en inflatie. Zonder account, je gegevens blijven op je eigen apparaat.",
"lp.spend.h1": "Hoeveel kan ik per maand uitgeven als ik stop met werken?",
"lp.spend.intro": "Vul je spaargeld en je pensioen in. Knopenteller laat zien welk maandbedrag je kunt uitgeven zodat je geld met grote kans genoeg is tot je eindleeftijd.",
"lp.spend.title": "Hoeveel kan ik per maand uitgeven na mijn pensioen? | Knopenteller",
"lp.spend.desc": "Zie welk maandbudget je kunt aanhouden met je spaargeld, AOW en pensioen, en hoe groot de kans is dat het genoeg is. Zonder account.",
"lp.earlier.h1": "Kan ik eerder stoppen met werken?",
"lp.earlier.intro": "Probeer een andere stopleeftijd of minder werken en zie direct wat het doet met de kans dat je geld genoeg is. Je kunt ook twee plannen naast elkaar zetten.",
"lp.earlier.title": "Kan ik eerder stoppen met werken? Reken het uit | Knopenteller",
"lp.earlier.desc": "Reken uit wat eerder stoppen of minder werken doet met je spaargeld en pensioen. Met AOW, pensioen en box 3, zonder account.",
"lp.abroad.h1": "Wat is mijn geld waard in een ander land?",
"lp.abroad.intro": "Vergelijk wat je maandbudget oplevert in 31 Europese landen, op basis van prijsniveaus van Eurostat. Knopenteller kent ook de pensioen- en belastingregels van tien landen.",
"lp.abroad.title": "Met pensioen naar het buitenland: wat is je geld daar waard? | Knopenteller",
"lp.abroad.desc": "Vergelijk de koopkracht van je maandbudget in 31 Europese landen en reken je plan door met de regels van tien landen. Zonder account."
});
Object.assign(I18N.nl, {
 "age.q": "Hoe oud ben je ongeveer?",
 "age.aria": "Je leeftijd",
 "age.note": "Een leeftijdsgroep is genoeg. Je precieze leeftijd kun je later invullen, als je wilt.",
 "goalY.2.t": "Haal ik mijn pensioen zo?",
 "goalY.2.s": "Zet je inleg naast je pensioen en zie of het genoeg wordt.",
 "goalY.3.t": "Wat scheelt een beetje meer sparen?",
 "goalY.3.s": "Pas aan hoeveel je opzij legt en zie meteen wat het scheelt.",
 "goalY.4.t": "Sparen of beleggen: wat scheelt het?",
 "goalY.4.s": "Vergelijk drie manieren van beleggen over een lange tijd.",
 "q.inleg": "Wat leg je per maand opzij?",
 "f.budgetOpb": "Wat wil je later per maand te besteden hebben?",
 "opb.k": "Rond je pensioen, op {a}",
 "opb.empty": "Vul in wat je per maand opzij legt, dan zie je wat het wordt.",
 "opb.fill": "Bedrag invullen",
 "opb.late": "Je pensioenleeftijd is al bereikt of vlakbij. Kijk in de rest van het overzicht of je vermogen genoeg is.",
 "opb.range": "In 8 van de 10 gevallen tussen {lo} en {hi}.",
 "opb.split": "Daarvan komt {put} uit je eigen zak: {inl} per maand, {y} jaar lang, plus wat je nu al hebt. De rest is rendement.",
 "opb.note": "Het midden van {n} rekenvoorbeelden, in geld van vandaag, na kosten en belasting. Een rekenvoorbeeld, geen belofte.",
 "opb.edit": "Bedrag aanpassen",
 "goalY.5.t": "Hoe rijk word ik van sparen en beleggen?",
 "goalY.5.s": "Zonder hype: wat elke maand inleggen echt oplevert, ook als het tegenzit.",
 "goalY.6.t": "Wanneer ben ik financieel vrij (FIRE)?",
 "goalY.6.s": "Zie vanaf welke leeftijd je vermogen genoeg is om van te leven.",
 "opb.mixh": "Hetzelfde bedrag, drie manieren van beleggen",
 "opb.mixrow": "{n}: {mid} (tussen {lo} en {hi})",
 "opb.fireH": "Financieel vrij (FIRE)",
 "opb.fire": "Met {b} per maand heb je ongeveer {t} nodig (25 keer je jaarbudget, een vuistregel). Je haalt dat:",
 "opb.fireNo": "Met {b} per maand heb je ongeveer {t} nodig (25 keer je jaarbudget, een vuistregel). Dat haal je met dit bedrag niet voor je pensioen, ook niet als het meezit. Meer sparen of een lager budget helpt.",
 "opb.fireAsk": "Vul in wat je later per maand wilt uitgeven, dan zie je wanneer je financieel vrij kunt zijn.",
 "opb.at": "op {n} jaar",
 "opb.never": "niet voor je pensioen",
 "opb.fireL": "Als het meezit",
 "opb.fireM": "In het midden",
 "opb.fireB": "Als het tegenzit",
 "lvl.q": "Hoe wil je later leven?",
 "lvl.pm": "{a} per maand",
 "lvl.1.n": "Sober",
 "lvl.2.n": "Gemiddeld",
 "lvl.3.n": "Ruim",
 "lvl.1.e": "Kleine huurwoning, zelf koken, fiets en ov, af en toe uit.",
 "lvl.2.e": "Gewone woning, regelmatig uit eten, een auto of goed ov, een vakantie per jaar.",
 "lvl.3.e": "Ruime woning, vaak uit, auto, meerdere reizen per jaar.",
 "lvl.hint": "Richtbedragen in geld van vandaag, gebaseerd op het Nibud-minimum (2025) en CBS-uitgaven naar inkomen, omgerekend naar 2025. Voor twee personen rekenen we 1,4 keer, omdat je woonkosten deelt. Voor andere eurolanden schalen we met prijsniveaus. Gemiddelden, geen advies. Je kunt het bedrag hieronder aanpassen.",
 "src.nibudmin": "Nibud, minimumvoorbeeldbegrotingen juli 2025",
 "src.cbsb": "CBS, bestedingen huishoudens",
 "lvl.hintX": "Buiten Nederland is dit een indicatie: de bedragen zijn Nederlands en omgerekend met prijsniveaus, niet gebaseerd op de uitgavenpatronen van jouw land."
});

/* uitgavenverloop (versie 11) */
Object.assign(I18N.nl, {
 'f.curve': 'Hoe verlopen de uitgaven later?',
 'curve.lbl': 'Uitgavenverloop',
 'curve.o0': 'Vlak',
 'curve.o1': 'Typisch',
 'curve.o2': 'Sterk dalend',
 'curve.h0': 'Vlak: de uitgaven blijven elk jaar gelijk, in geld van vandaag. Dit is de voorzichtigste keuze.',
 'curve.h1': 'Typisch: vanaf je {a}e geef je elk jaar ongeveer 1% minder uit. Rond je {b}e is dat ongeveer {x} minder dan op je {a}e.',
 'curve.h2': 'Sterk dalend: vanaf je {a}e geef je elk jaar ongeveer 2% minder uit. Rond je {b}e is dat ongeveer {x} minder dan op je {a}e.',
 'curve.two': 'Bij twee personen telt de leeftijd van de oudste.',
 'curve.note': 'Het gaat om geld van vandaag: de bedragen stijgen dus nog wel mee met de inflatie. Dit zijn gemiddelden uit onderzoek in onder meer Nederland, het Verenigd Koninkrijk en de Verenigde Staten. Het is geen voorspelling voor jouw huishouden en geen advies. Vlak blijft de voorzichtigste keuze. Bronnen: <a href="https://www.pwc.nl/nl/assets/documents/bestedingen-van-ouderen-nibud-pwc.pdf" target="_blank" rel="noopener">Nibud/PwC</a>, <a href="https://www.financialplanningassociation.org/journal/Pages/MAY14-Exploring-the-Retirement-Consumption-Puzzle-.aspx" target="_blank" rel="noopener">Blanchett</a>, <a href="https://ifs.org.uk/sites/default/files/2022-09/IFS-Report-R209-How-does-spending-change-through-retirement.pdf" target="_blank" rel="noopener">IFS</a>.',
 'src.nibud': 'Nibud/PwC, bestedingen van ouderen',
 'src.blanchett': 'Blanchett, uitgaven in pensioen',
 'src.ifs': 'IFS, uitgaven tijdens pensioen',
 'rel.11.v': 'Versie 11 · november 2026',
 'rel.11.n1': 'Uitgavenverloop: kies of je uitgaven na je 65e gelijk blijven of dalen'
});

/* uitgavenverloop met prijskaartje (versie 12) */
Object.assign(I18N.nl, {
 'zk.cap': 'Onder elke keuze: het vermogen dat je nodig hebt, met 90% kans genoeg.',
 'zk.dChosen': '{o} scheelt {d} aan benodigd vermogen ten opzichte van {f}.',
 'zk.dAlt': 'Kies je “{o}”, dan heb je {d} minder nodig.',
 'zk.same': 'Bij deze cijfers maakt het uitgavenverloop vrijwel niets uit.',
 'rel.12.v': 'Versie 12 · november 2026',
 'rel.12.n1': 'Uitgavenverloop met prijskaartje: zie onder elke keuze hoeveel vermogen je nodig hebt'
});
Object.assign(I18N.nl, {
 'tip.btn': "Deel",
 'tip.msg': "Hé! Ik vond deze handige app: Knopenteller. In een paar minuten krijg je inzicht in je financiële toekomst: hoeveel je nodig hebt en wat je er zelf aan kunt doen. Gratis, zonder account, en je cijfers blijven op je eigen telefoon. Misschien heb je er ook wat aan:",
 'tip.copied': "Bericht met link gekopieerd. Plak het in WhatsApp of een e-mail.",
 'tip.url': "https://countingbuttons.com/",
 'rel.14.n2': "Deelknop bovenaan: tip de app aan iemand, met een kort bericht erbij",
 'curve.intro': "Onderzoek laat zien dat mensen in verschillende fasen van hun leven anders uitgeven. Daarom kies je hier hoe je uitgaven later verlopen.",
 'wk.perTip': 'Verdien je niet tot het einde hetzelfde? Geef per leeftijd een ander bedrag op, bijvoorbeeld minder uren vanaf 60.',
 'pro.tip': 'Pro-functie, komt eraan',
 'rel.14.v': 'Versie 14 · november 2026',
 'rel.14.n1': 'Pro-functies hebben nu een slotje. De basis blijft gratis. Tik op een slotje en bepaal mee wat er in Pro komt.'
});

/* schuld: hypotheek of lening met maandlast en aflooptijd (versie 15) */
Object.assign(I18N.nl, {
 'debt.h': 'Schuld',
 'debt.s': 'Hypotheek of lening: maandlast, looptijd en aflossingsvrij deel',
 'debt.intro': 'Betaal je nog een hypotheek of lening af? Vul in wat je per maand kwijt bent, hoe lang dat nog duurt en of er een aflossingsvrij deel in zit. Rente hoef je niet in te vullen: die zit al in je maandlast. De maandlast blijft in euro’s gelijk, dus in geld van vandaag wordt hij elk jaar iets lichter.',
 'debt.opb': 'Zolang je spaart, betaal je dit uit je inkomen. De berekening telt het mee vanaf je pensioenleeftijd.',
 'debt.add': 'Schuld toevoegen', 'debt.del': 'Deze schuld verwijderen', 'debt.name': 'Naam van de schuld', 'debt.namePh': 'Naam, bijvoorbeeld Hypotheek', 'debt.nameN': 'Schuld {n}',
 'debt.pm': 'Maandlast', 'debt.yrs': 'Resterende looptijd', 'debt.bal': 'Aflossingsvrij bedrag (optioneel)', 'debt.unitM': '{cur} per maand',
 'debt.balHint': 'Aflossingsvrij betekent dat dit deel tijdens de looptijd niet wordt afgelost: de schuld blijft aan het einde van de looptijd staan. De berekening telt dit bedrag dan als één betaling uit je vermogen. Betaal je het straks uit de verkoop van je huis? Laat het dan leeg.',
 'debt.in': 'Zit deze maandlast al in je maandbudget?', 'debt.inY': 'Ja', 'debt.inN': 'Nee, komt erbij',
 'debt.inHint': 'Bij ja daalt je budget met deze maandlast zodra de schuld is afbetaald. Bij nee komt de maandlast tot dan bovenop je budget.',
 'debt.sumEmpty': 'Vul de maandlast en de resterende looptijd in, dan zie je de uitkomst.',
 'debt.sum': 'Je betaalt {m} per maand, nog {t} (tot {yr}).',
 'debt.sumBal': 'Aan het einde betaal je daarnaast {v} in één keer.',
 'debt.sumOnlyBal': 'Over {t} (in {yr}) betaal je {v} in één keer.',
 'debt.sumAge': 'Je bent dan {a} jaar.', 'debt.sumFree': 'Daarna heb je {m} per maand minder nodig.',
 'debt.m': '{m} maanden', 'debt.shareLine': '{n}: {m} per maand, nog {t}', 'debt.shareBal': ', plus {v} in één keer aan het einde', 'debt.shareOnly': '{n}: {v} in één keer over {t}',
 'ins.debt': 'Schuld',
 'rel.15.v': 'Versie 15 · november 2026',
 'rel.15.n1': 'Schuld: tel je hypotheek of lening mee, met maandlast, looptijd en een eventueel aflossingsvrij deel. Een Pro-functie: tik op het slotje en laat weten of je dit wilt.',
 'rel.16.v': 'Versie 16 · november 2026',
 'rel.16.n1': 'Nieuwe foto’s door de hele app: bovenaan elk tabblad, bij je uitkomst en bij de stappen.',
 'rel.16.n2': 'Aan het begin kies je een leeftijdsgroep in plaats van je exacte leeftijd.',
 'rel.16.n3': 'Het kladblok heeft nu een eigen plaatje.',
 'rel.17.v': 'Versie 17 · november 2026',
 'rel.17.n1': 'De introductie is overzichtelijker: in duidelijke delen en met nieuwe tekst die beter uitlegt wat Knopenteller doet.',
 'rel.17.n2': 'In de introductie kies je nu altijd een vraag. Overslaan kan niet meer.',
 'rel.18.v': 'Versie 18 · november 2026',
 'rel.18.n1': 'Een tip geven gaat nu in één keer: je drukt op Verstuur en klaar, zonder extra scherm.',
 'rel.18.n2': 'Kies je “Ik weet het nog niet”, dan zegt de knop nu wat er volgt: een korte rondleiding.',
 'rel.19.v': 'Versie 19 · november 2026',
 'rel.19.n1': 'De Over-pagina vertelt nu hoe Knopenteller is ontstaan, in een ruimere en rustigere opzet.'
});

/* veelgestelde vraag uitgavenverloop en tip bij de naamvelden (versie 13) */
Object.assign(I18N.nl, {
 'faq.q8': 'Blijven mijn uitgaven in de berekening gelijk, of dalen ze?',
 'faq.a8': "<p>Dat kies je zelf bij “Hoe verlopen de uitgaven later?”. Bij Vlak blijven je uitgaven elk jaar gelijk, in geld van vandaag. Dat is de voorzichtigste keuze, en die is gratis. Onderzoek in verschillende landen laat zien dat mensen in verschillende fasen van hun leven anders uitgeven. Met Pro kun je met zo’n verloop rekenen. Onder elke keuze zie je hoeveel vermogen je nodig hebt, zodat je ziet wat de keuze scheelt. Het blijven gemiddelden: jouw eigen uitgaven kunnen anders verlopen.</p>",
 'h.names1': 'Een verzonnen naam mag ook, bijvoorbeeld “Jan Modaal”. Namen blijven op dit apparaat: ze worden niet verstuurd, niet gemeten en komen niet in een gedeelde link.',
 'h.names2': 'Ook hier mag een verzonnen naam, bijvoorbeeld “Anna Modaal”.'
});

/* studieschuld, leeftijdsgroepen en nieuwe wielvragen (versie 20) */
Object.assign(I18N.nl, {
 "sl.h": "Studieschuld",
 "sl.s": "Restschuld, maandbedrag en einde aflosfase",
 "sl.intro": "Heb je een studieschuld of studielening? Vul in hoeveel er nog openstaat, wat je per maand terugbetaalt en tot wanneer je aflost. Dan zie je wanneer je schuldenvrij bent. Dit vak telt niet mee in je uitkomst.",
 "sl.r": "Restschuld",
 "sl.m": "Per maand terug",
 "sl.e": "Einde aflosfase (jaar)",
 "sl.ePh": "leeg = tot afgelost",
 "sl.i": "Rente per jaar",
 "sl.iHint": "{InCountry} vullen we {p} in. Klopt dat niet voor jouw lening? Pas het aan; je rente staat bij {src}.",
 "sl.iHintEst": "{InCountry} is {p} een schatting. Pas het aan naar de rente van jouw lening.",
 "sl.iReset": "Terug naar {p}",
 "sl.empty": "Vul je restschuld en maandbedrag in, dan zie je wanneer je schuldenvrij bent.",
 "sl.notYet": "Je lost nog niet af. Vul het maandbedrag in zodra je aflosfase begint.",
 "sl.free": "Schuldenvrij in {yr}, over ongeveer {n} jaar. Daarna komt {m} per maand vrij.",
 "sl.free1": "Schuldenvrij binnen een jaar ({yr}). Daarna komt {m} per maand vrij.",
 "sl.open": "Aan het einde van je aflosfase ({yr}) staat nog {v} open.",
 "sl.never": "Met dit maandbedrag los je niet af: de rente is hoger dan wat je terugbetaalt.",
 "sl.slow": "Met dit maandbedrag duurt aflossen langer dan 60 jaar.",
 "sl.fg.NL": "Wat dan nog openstaat, scheldt DUO automatisch kwijt, behalve achterstallige maandbedragen.",
 "sl.fg.GB": "In het Verenigd Koninkrijk wordt wat dan nog openstaat kwijtgescholden.",
 "sl.fg.DE": "Bij BAföG betaal je nooit meer dan € 10.010 terug.",
 "sl.big": "Dit is hoger dan een studieschuld meestal is. Klopt het bedrag?",
 "sl.bigPro": "Gaat het om een hypotheek of andere lening? Daarvoor is de kaart {debt} (Pro).",
 "sl.past": "Kies een jaar na dit jaar.",
 "sl.long": "Een aflosfase duurt zelden langer dan 45 jaar. Klopt het jaartal?",
 "sl.proQ": "Aflossen of beleggen?",
 "sl.proS": "Vergelijk twee plannen",
 "tz.plans.0": "Aflossen of beleggen?",
 "tz.plans.1": "Nu meer sparen of later?",
 "tz.plans.2": "Eerder stoppen of doorwerken?",
 "tz.pp.0": "Studeren, werken of wonen in het buitenland?",
 "tz.pp.1": "Verhuizen met je gezin?",
 "tz.pp.2": "Waar kom je het langst mee uit?",
 "goalY.7.t": "Wanneer ben ik schuldenvrij?",
 "goalY.7.s": "Zie wanneer je studieschuld weg is en wat er daarna per maand vrijkomt.",
 "goalY.8.t": "Studeren, werken of wonen in het buitenland?",
 "goalY.8.s": "Vergelijk wat hetzelfde bedrag in andere landen waard is.",
 "goalY.9.t": "Verhuizen met je gezin?",
 "goalY.9.s": "Vergelijk wat hetzelfde bedrag in andere landen waard is.",
 "rel.20.v": "Versie 20 · november 2026",
 "rel.20.n1": "Nieuw: het vak Studieschuld. Vul je restschuld, maandbedrag en einde aflosfase in en zie wanneer je schuldenvrij bent. Het werkt in elk land, met een rente die je zelf kunt aanpassen.",
 "rel.20.n2": "Onder de 35 is de app eenvoudiger: hypotheek, extra pot en uitgavenverloop staan er niet in. Word je ouder, dan komen ze erbij en blijft wat je hebt ingevuld staan.",
 "rel.20.n3": "Nieuwe vragen in het startwiel, zoals “Wanneer ben ik schuldenvrij?” en “Verhuizen met je gezin?”.",
  "rel.20.n4": "De introductie gaat nu over je financiële toekomst, met meer voorbeelden, zoals iets meer aflossen of juist iets minder werken."
});

/* pensioen als uitklapvak (versie 20) */
Object.assign(I18N.nl, {"f.penOn": "Ik bouw {pen} op en weet hoeveel het is", "f.penOn_2": "Bouwt {pen} op en weet hoeveel het is", "f.penHint": "Weet je het nog niet? Laat het vinkje dan uit en vul het later aan.", "f.penPh": "netto per maand", "rel.20.n5": "Staatspensioen en pensioen klap je nu open. Onder de 35 staat het pensioen standaard uit, tot je weet hoeveel het wordt."});

/* woorden voor alle leeftijden, belasting dichtgeklapt, oproep bij de uitkomst (versie 20) */
Object.assign(I18N.nl, {"f.eindleeftijd": "Leeftijd waarop je geld op mag zijn", "f.restkapitaal": "Wat er dan nog over moet zijn", "ins.rest": "Wat er over moet zijn", "opb.cta": "Dit wil ik veranderen", "rel.20.n6": "Belasting over vermogen is nu standaard dichtgeklapt, en bij de uitkomst staat een duidelijke knop om die te veranderen."});

/* overige schulden (versie 20) */
Object.assign(I18N.nl, {"oth.h": "Overige schulden", "oth.s": "Lening, afbetaling of achteraf betalen, tot 50.000", "oth.intro": "Los je een andere lening af, zoals een persoonlijke lening, een auto, een afbetaling of achteraf betalen? Vul in wat er nog openstaat, wat je per maand terugbetaalt en tot wanneer. Tot 50.000. Dit vak telt niet mee in je uitkomst.", "oth.r": "Openstaande schuld", "oth.e": "Laatste aflosjaar", "oth.iHint": "We rekenen zonder rente, tenzij je die hier invult. De rente staat in je leningsovereenkomst.", "oth.cap": "Dit vak gaat tot {max}. Voor een grotere lening of hypotheek is de kaart {debt} (Pro).", "oth.cap0": "Dit vak gaat tot {max}.", "rel.20.n7": "Nieuw vak Overige schulden, voor leningen en afbetalingen tot 50.000."});

/* uitkomstblok opbouw: wat als (na versie 20) */
Object.assign(I18N.nl, {"opb.k2": "Als je {a} bent, heb je naar verwachting", "opb.own": "Eigen inleg", "opb.ret": "Rendement", "opb.split2": "{put} uit je eigen zak, de rest is rendement.", "opb.more": "Hoe zeker is dit?", "opb.mixh2": "Hoe beleg je?", "opb.fireYes": "<b>Financieel vrij op je {n}e.</b> Dan heb je {t}: genoeg om van {b} per maand te leven zonder te werken.", "opb.fireNot": "<b>Financieel vrij zit er nu nog niet in.</b> Daarvoor heb je {t} nodig. Maar jij hebt {y} jaar tijd, en juist nu telt elke kleine stap het zwaarst. Probeer hieronder wat er kan.", "opb.wiH": "Wat als…", "opb.wiSave": "+ {v} per maand opzij", "opb.wiEarn": "Ik verdien {v} meer (helft opzij)", "opb.wiDebt": "Studieschuld is af", "opb.wiDebts": "Mijn schulden zijn af", "opb.wiTwo": "Met z'n tweeën", "opb.wiDelta": "+ {v} extra door jouw keuzes. Je invoer blijft gewoon staan.", "opb.moreBtn": "Meer opties"});

/* haalbaar maandbudget voorop (na versie 20) */
Object.assign(I18N.nl, {"opb.budK": "Vanaf {a} kun je per maand besteden, tot je {e} bent", "opb.pm": "per maand", "opb.wantOk": "Daarmee haal je de {w} per maand die je wilt.", "opb.wantShort": "Je wilt {w}. Je komt nog {d} per maand tekort.", "opb.endLine": "Als je {a} bent, heb je naar verwachting {v}, waarvan {put} uit je eigen zak.", "opb.budWhy": "Dit maandbudget gaat in 9 van de 10 gevallen mee tot je {e} bent, samen met je staatspensioen en pensioen.", "opb.wiDeltaB": "+ {v} per maand door jouw keuzes. Je invoer blijft gewoon staan.", "ov.k.ok": "Nu haalbaar: {v}"});

/* speel met je cijfers en balk op Invullen (na versie 20) */
Object.assign(I18N.nl, {"opb.stH": "Speel met je cijfers", "opb.stSave": "Per maand opzij", "opb.stBud": "Je wilt besteden", "opb.stStop": "Stoppen met werken op", "opb.less": "Minder", "opb.moreS": "Meer", "opb.wantShort2": "Met z'n tweeën heb je ongeveer {w} per maand nodig. Je komt nog {d} per maand tekort.", "opb.wiDeltaM": "− {v} per maand door jouw keuzes. Je invoer blijft gewoon staan.", "mini.bud": "Haalbaar:", "mini.want": "je wilt {w}", "mini.chance": "kans"});

/* knop zonder schuld */
Object.assign(I18N.nl, {"opb.wiNoDebt": "Zonder schuld"});

/* sparen per periode (na versie 20) */
Object.assign(I18N.nl, {"inl.h": "Later meer (of minder) opzij zetten?", "inl.from": "Vanaf", "inl.add": "+ Stap toevoegen", "inl.del": "Stap verwijderen", "inl.hint": "Ga je meer verdienen? Zet dan vanaf die leeftijd meer opzij. Tot de eerste stap geldt het bedrag hierboven."});

/* pro-tekst sparen per periode */
Object.assign(I18N.nl, {"inl.proWhy": "Zet vanaf een bepaalde leeftijd meer of minder opzij, bijvoorbeeld als je meer gaat verdienen."});

/* leeftijdsgrens per groep (na versie 20) */
Object.assign(I18N.nl, {"age.cap": "Je koos de groep {g}, dus je kunt hooguit {m} invullen.", "age.capGo": "Ouder? Kies een andere leeftijdsgroep"});

/* versie 21 */
Object.assign(I18N.nl, {"rel.21.v": "Versie 21 · november 2026", "rel.21.n1": "De uitkomst begint nu met wat je per maand kunt besteden, naast het bedrag dat je wilt en de niveaus Sober, Gemiddeld en Ruim.", "rel.21.n2": "Speel met je cijfers op het overzicht: plus- en minknoppen, en “Wat als…”-knoppen zoals “Zonder schuld” en “Met z’n tweeën”.", "rel.21.n3": "Onder de 35 kun je vanaf een gekozen leeftijd meer (of minder) opzij zetten, bijvoorbeeld als je meer gaat verdienen.", "rel.21.n4": "Tijdens het invullen laat een balk bovenaan zien wat er op dat moment haalbaar is.", "rel.21.n5": "De invulpagina is rustiger op grote schermen, en de leeftijd die je invult past nu bij de leeftijdsgroep die je koos."});
Object.assign(I18N.nl, {"pf.sav": "Sparen", "opb.endLineLow": "Als je {a} bent, heb je naar verwachting {v}. Dat is minder dan de {put} uit je eigen zak: belasting en inflatie drukken bij deze mix zwaarder dan het rendement oplevert. Alles is in geld van nu.", "opb.inc": "Telt ook mee vanaf je stopleeftijd: {list}.", "opb.incSp": "staatspensioen {v} per maand", "opb.incPen": "pensioen {v} per maand", "opb.incWk": "bijverdienen", "opb.life": "{en} is je gemiddelde levensverwachting. De helft van de mensen leeft langer; je kunt de eindleeftijd bij Invullen hoger zetten.", "opb.mixWhy": "Voorzichtig kan hier meer opleveren dan agressief: het budget moet in 9 van de 10 gevallen goed gaan, en grote koersschommelingen vergroten juist de kans op een slecht geval.", "opb.mixWhyB3": "Box 3 drukt bovendien zwaarder op beleggen dan op sparen.", "rel.22.v": "Versie 22 · november 2026", "rel.22.n1": "Een vierde tegel naast de beleggingsmixen: sparen zonder te beleggen, zodat je zelf het verschil ziet.", "rel.22.n2": "De uitkomst vertelt nu wat er meetelt, zoals je staatspensioen en pensioen, en legt uit wanneer een voorzichtige mix hoger uitkomt dan een agressieve.", "rel.22.n3": "Duidelijkere tekst als het verwachte bedrag lager is dan je eigen inleg, en een toelichting dat de eindleeftijd je gemiddelde levensverwachting is."});
Object.assign(I18N.nl, {"opb.lbl": "Haalbaar maandbudget", "opb.span": "Zoveel kun je elke maand besteden vanaf {a} tot je {e} bent, in geld van nu."});
Object.assign(I18N.nl, {"opb.fireInfo": "Je wens is hier haalbaar. Financieel vrij is een strengere lat: alleen leven van je eigen vermogen, zonder staatspensioen of pensioen, zonder het op te maken. Daar is zo’n {t} voor nodig."});

/* samen opzij leggen en bijverdienen (versie 21) */
Object.assign(I18N.nl, {"q.inleg_2": "Wat leggen jullie samen per maand opzij?", "f.inlegP": "Legt per maand opzij", "h.inlegSplit": "Samen is dit het bedrag van stap 1. Hoe je het verdeelt, verandert de uitkomst niet.", "wk.hBij": "Bijverdienen na je stopleeftijd", "f.bijAmt": "Bijverdienste, netto per maand", "h.bijAmt": "Telt mee vanaf je stopleeftijd. De app vraagt nooit je huidige salaris: wat je opzij legt telt.", "f.bijEnd": "Bijverdienen tot leeftijd", "h.bijEnd": "Vanaf je stopleeftijd ({a}) tot deze leeftijd. Gelijk aan je stopleeftijd betekent geen bijverdienste.", "rel.21.n6": "Opzij leggen heet nu overal hetzelfde: het totaal op stap 1, per persoon te verdelen op stap 2. In de opbouw heet “Werk” nu eerlijk “Bijverdienen na je stopleeftijd”."});

/* ladder: koprij en voluit geschreven bedragen (versie 21) */
Object.assign(I18N.nl, {"ld.colBud": "Budget per maand", "ld.colNeed": "Vermogen dat je ervoor nodig hebt", "ld.none": "niets nodig"});

/* poppetjes op je gewenste budget */
Object.assign(I18N.nl, {"opb.wantMark": "Dit ben jij: het budget dat je wilt"});

/* v23-i18n */
Object.assign(I18N.nl, {"opb.incSp": "{n} {v} per maand", "wk1.hint": "Laat leeg als je al gestopt bent. Zo rekenen we niet alsof je vandaag stopt met werken.", "k.bufNone": "Voor dit budget hoef je niets te hebben om mee te beginnen.", "k.need": "Nodig om mee te beginnen", "opb.tWish": "kans op je wens: {p}", "pf.need": "Nodig om mee te beginnen, gemiddeld verloop", "flow.sal": "Je inkomen uit werk (tot je stopt)", "opb.tLegend": "Het bedrag lukt in 9 van de 10 gevallen. De kans laat zien hoe vaak je het bedrag haalt dat je wilt.", "wk1.q": "Werk je nog? Wat verdien je netto per maand?", "wk1.till": "Tot welke leeftijd werk je?", "ld.cap": "Wat je nu hebt", "opb.tLegend0": "Het bedrag lukt in 9 van de 10 gevallen.", "f.startkapitaal": "Wat je nu hebt", "k.need90": "Nodig om mee te beginnen (90% kans)", "opb.tSure": "per maand, 9 op de 10 keer"});
Object.assign(I18N.nl, {"pf.endMid": "Over aan het eind, midden", "pf.endBad": "Over aan het eind, 1 op 20 pech", "ov.k.cap": "Je hebt nu", "pf.mid": "Neutraal", "next.pfS": "Sparen, defensief, neutraal en agressief naast elkaar"});
Object.assign(I18N.nl, {"k.wrLater": "van het vermogen per jaar, {m} per maand. Dit daalt zodra je pensioen ingaat.", "k.taxCaut": "voorzichtige aanname", "intro.country": "Land", "intro.lang": "Welke taal wil je?"});
Object.assign(I18N.nl, {"age.need": "Kies eerst je leeftijdsgroep.", "home.quickTog": "Aanpassen", "home.quickHide": "Inklappen", "opb.debtFree": "Je schuld is afgelost in <b>{y}</b>.", "opb.debtAsk": "Vul bij je schuld in wat je per maand aflost, dan zie je hier wanneer je schuldenvrij bent.", "opb.debtSlow": "Met dit maandbedrag wordt je schuld niet kleiner. Probeer een hoger bedrag bij Invullen.", "opb.to90": "Word je {n}? Dan is {v} per maand haalbaar."});
Object.assign(I18N.nl, {"wi.penLow": "Pensioen 20% lager", "wi.crash": "Beurs zakt 30%", "wi.gift": "Eenmalig {v} erbij", "wi.budLess": "{v} minder per maand", "wi.work1": "1 jaar langer werken", "wi.res": "Dan wordt de kans {p} (nu {q}). Je invoer blijft gewoon staan."});
Object.assign(I18N.nl, {"rel.23.v": "Versie 23 · november 2026", "rel.23.n1": "Elke beleggingstegel toont nu twee dingen: het bedrag dat 9 op de 10 keer lukt, en de kans dat je het bedrag haalt dat je wilt.", "rel.23.n2": "Eén getal per begrip: de kerncijfers passen nu bij de uitkomstkaart en het advies, en de inkomensgrafiek klopt voor wie nog spaart.", "rel.23.n3": "Een kortere welkomst: eerst je leeftijdsgroep en je vraag, en het eerste scherm in je eigen taal.", "rel.23.n4": "Nieuw bij de uitkomst: het jaar waarin je schuld is afgelost, wat haalbaar is als je 90 wordt, en “Wat als…”-knoppen vanaf 35 jaar en voor 50-plus. Stap 1 vraagt nu of je nog werkt.", "rel.23.n5": "Een korter overzicht, grotere tikvlakken, het kladblok in de tabbalk op je telefoon, een complete en meer besloten deel-link, en sneller op tragere telefoons."});
Object.assign(I18N.nl, {"tc.h": "Ken je iemand die dit ook wil weten?", "tc.s": "Stuur alleen de app door. Jouw cijfers gaan niet mee.", "tc.btn": "Stuur de app door", "tc.x": "Niet meer tonen", "rel.23.n6": "Ken je iemand die dit ook wil weten? Onder je uitkomst stuur je nu met één tik de app door. Je cijfers gaan niet mee."});
Object.assign(I18N.nl, {"flow.sal": "Werkjaren: je leeft van je loon", "flow.salNote": "Grijs: tot je {a} gaan we ervan uit dat je werkt en van je loon leeft. Dat loon hoef je niet in te vullen; je vermogen blijft dan staan en groeit door. Wil je eerder van je vermogen leven? Zet “{l}” op de uitkomstkaart lager."});
/* uitleg achter een ⓘ en derde keuze bij man/vrouw (versie 23) */
Object.assign(I18N.nl, {"rel.23.n7": "Uitleg achter een ⓘ: de achtergrond bij een vraag lees je als je wilt, zodat Invullen rustiger is. Naast man of vrouw kun je nu ook “Anders” kiezen; dan rekenen we met de gemiddelde levensverwachting.", "ib.more": "Meer uitleg", "sex.none": "Anders", "h.penShort": "Netto per maand, zonder {sp}.", "sex.info": "Je keuze bepaalt alleen met welke levensverwachting we rekenen. Vrouwen leven gemiddeld een paar jaar langer dan mannen, en hoe langer je leeft, hoe langer je geld mee moet. Kies wat bij je past. Bij “Anders” rekenen we met het gemiddelde van beide. De eindleeftijd kun je verderop ook zelf kiezen."});
/* overzicht in vijf delen en je vraag aan het eind van Invullen (versie 24) */ Object.assign(I18N.nl, {"ch.2": "Wat kun je doen", "ch.3": "Hoe verloopt het", "ch.4": "Alle cijfers", "ch.5": "Meer", "ch.s2": "Knoppen om aan te draaien", "ch.s3": "Je vermogen en inkomen per jaar", "ch.s4": "De getallen op een rij", "ch.s5": "Verder kijken en delen", "sum.two": "{a} en {b} jaar", "sum.one": "{a} jaar", "sum.cap": "{c} vermogen", "sum.bud": "{b} per maand", "goal.subEnd": "Je antwoord rekent mee met alles wat je hierboven invulde.", "rel.24.v": "Versie 24 · november 2026", "rel.24.n1": "Een rustiger overzicht in vijf delen: Uitkomst, Wat kun je doen, Hoe verloopt het, Alle cijfers en Meer. Elk deel heeft een eigen knoop en kleur, en getallen staan niet meer dubbel.", "rel.24.n2": "Bij Invullen staat je vraag met de knop naar je antwoord nu aan het eind, na stap 5, in plaats van boven elke stap."});
/* feedback Fleur: stopleeftijd vooraan, verwachting per mix, kans nooit 100%, ander inkomen, disclaimer-regel (versie 25) */ Object.assign(I18N.nl, {"q.stop": "Op welke leeftijd wil je stoppen met werken?", "q.stopHint": "Laat leeg en we rekenen dat je doorwerkt tot je {sp} ingaat ({a}). Wil je eerder stoppen? Vul dan hier je leeftijd in.", "q.stopHintSet": "Je {sp} gaat pas in op {a}. Tot die tijd leef je van je eigen vermogen.", "q.stopTwo": "Bij twee personen gaat het om de leeftijd van de eerste persoon.", "lvl.own": "Leef je van minder, of van meer? Vul hieronder je eigen bedrag in.", "disc.line": "Dit is een rekenvoorbeeld op basis van aannames, geen persoonlijk advies.", "disc.lineA": "Lees de disclaimer", "opb.tMed": "5 op de 10 keer: {v}", "opb.tLegendMed": "De regel “5 op de 10 keer” is het bedrag dat je in de helft van de gevallen haalt: de gewone verwachting.", "opb.savWhy": "Sparen staat hier bovenaan omdat het grote bedrag naar het slechte geval kijkt (9 op de 10 keer). Sparen schommelt niet, beleggen wel. Wat beleggen gewoonlijk oplevert, zie je in de regel “5 op de 10 keer”.", "opb.inc2": "Telt ook mee: {list}.", "opb.incSp2": "{n} {v} per maand vanaf {a}", "opb.incPen2": "pensioen {v} per maand vanaf {a}", "w.autoPicked": "rekenkeuze: hoogste kans", "pf.autoHint": "De app rekent nu met {pf} (kans op slagen {p}): bij jouw invoer geeft die mix de hoogste kans. Liggen er twee binnen 1 procentpunt, dan rekenen we met de mix waarbij het meeste overblijft. Dit is een rekenkeuze en geen beleggingsadvies; je kunt zelf een andere mix kiezen.", "f.wkAmt": "Inkomen uit werk of bezit, netto per maand", "h.wkAmt": "Salaris of winst na belasting. Ook huur, inkomen uit een bedrijf of royalty’s kun je hier invullen. Loopt het levenslang door? Zet “tot leeftijd” dan op 100. Laat leeg als je geen inkomen hebt.", "wk.h": "Werk en ander inkomen", "wk.hBij": "Inkomen na je stopleeftijd", "f.bijAmt": "Bijverdienste of ander inkomen, netto per maand", "h.bijAmt": "Bijvoorbeeld bijverdienen, huur, een bedrijf of royalty’s. Telt mee vanaf je stopleeftijd; loopt het levenslang door, zet de leeftijd hieronder dan op 100. De app vraagt nooit je huidige salaris: wat je opzij legt telt.", "rel.25.v": "Versie 25 · november 2026 · met dank aan Fleur", "rel.25.n1": "Eerder stoppen met werken? Bij stap 1 vul je nu zelf je stopleeftijd in. Je staatspensioen en pensioen gaan gewoon later in.", "rel.25.n2": "Bij de beleggingsmixen zie je nu ook wat je in de helft van de gevallen haalt, naast het voorzichtige bedrag van 9 op de 10 keer.", "rel.25.n3": "Een kans heet nooit meer 100%: je ziet nu “>99%”. Zekerheid bestaat niet.", "rel.25.n4": "Beleggingskosten tellen alleen nog over het belegde deel, niet over spaargeld. De uitkomsten zijn daardoor een fractie hoger.", "rel.25.n5": "Huur, inkomen uit een bedrijf of royalty’s vul je in bij “Werk en ander inkomen”.", "rel.25.n6": "Onder de uitkomst staat dat het een rekenvoorbeeld is en geen advies, en de knoppen bij “Speel met je cijfers” passen nu ook op een tablet.", "big.h": "Grote uitgave later", "big.s": "Tweede woning, boot, verbouwing", "big.intro": "Wil je ooit een groot bedrag in één keer uitgeven? Vul het bedrag in, in geld van nu, en de leeftijd waarop. Het gaat dat jaar van je vermogen af.", "big.amt": "Bedrag", "big.at": "op leeftijd", "big.add": "+ Uitgave toevoegen", "big.del": "Uitgave verwijderen", "big.line": "Meegerekend als grote uitgave: {list}.", "big.item": "{v} op je {a}e", "rel.25.n7": "Nieuw bij Invullen: een grote uitgave later, zoals een tweede woning of een boot. Je ziet meteen wat dat met je uitkomst doet."});
/* voorbeeldplan (versie 25) */ Object.assign(I18N.nl, {"rel.25.n8": "Weet je niet waar je moet beginnen? Tik op “Probeer eerst een voorbeeld” en je ziet meteen een uitkomst. Daarna vul je je eigen cijfers in.", "ex.try": "Probeer eerst een voorbeeld", "ex.tag": "Voorbeeld.", "ex.bar": "Deze bedragen zijn niet van jou: {c}.", "ex.own": "Vul mijn eigen cijfers in", "ex.capL": "spaargeld {v}", "ex.inlL": "inleg {v} per maand", "ex.ageL": "{v} jaar", "ex.budL": "wens {v} per maand"});
/* testversie 3 */ Object.assign(I18N.nl, {"tv.tag": "Testversie 6", "tv.note": "Een proef met een cockpit als overzicht. Staat los van de gewone versies.", "tv.close": "Sluit de route", "tv.n": "Vraag {i} van {m}", "tv.next": "Volgende", "tv.prev": "Terug", "tv.ready": "Klaar", "tv.goal1": "We tellen het knoop voor knoop uit.", "tv.hello": "Welkom terug. Je was bij vraag {i} van {m}.", "tv.pic.opb": "Later per maand, vanaf {a}", "tv.pic.now": "Per maand, vanaf nu", "tv.pic.pm": "per maand", "tv.pic.base": "{x} telt al mee. De rest tel je er zelf bij.", "tv.pic.zero": "Nog niets geteld. Elk antwoord telt erbij.", "tv.pic.togo": "Nog {d} te gaan tot je doel van {w}.", "tv.pic.ok": "Je doel van {w} is gehaald. {d} over.", "tv.q.pers": "Reken je voor jezelf, of samen met een partner?", "tv.h.pers": "Je kunt dit later nog wisselen.", "tv.v.one": "Voor mezelf", "tv.v.two": "Samen", "tv.q.bud": "Wat wil je later per maand te besteden hebben?", "tv.q.bud_2": "Wat willen jullie later samen per maand te besteden hebben?", "tv.q.budNow": "Wat wil je per maand te besteden hebben?", "tv.q.budNow_2": "Wat willen jullie samen per maand te besteden hebben?", "tv.h.bud": "Dit wordt je doel: wat je per maand uitgeeft, in geld van nu.", "tv.own": "Of je eigen bedrag", "tv.q.cap": "Hoeveel spaargeld en beleggingen heb je nu?", "tv.q.cap_2": "Hoeveel spaargeld en beleggingen hebben jullie nu samen?", "tv.h.cap": "Ongeveer is goed.", "tv.q.inl": "Hoeveel leg je per maand opzij?", "tv.q.inl_2": "Hoeveel leggen jullie samen per maand opzij?", "tv.h.inl": "Sparen en beleggen bij elkaar. Ongeveer is goed.", "tv.q.stop": "Op welke leeftijd wil je stoppen met werken?", "tv.h.stop": "Hij staat nu rond je pensioenleeftijd. Tik op plus of min en zie wat een jaar eerder of later doet.", "tv.q.work": "Heb je nog inkomen uit werk?", "tv.q.work_2": "Hebben jullie nog inkomen uit werk?", "tv.h.work": "Per maand op je rekening. Het telt mee tot je pensioenleeftijd.", "tv.v.no": "Nee", "tv.v.yes": "Ja", "tv.q.age": "Hoe oud ben je precies?", "tv.q.age_2": "Hoe oud zijn jullie precies?", "tv.h.age": "Met je leeftijd rekent het scherper dan met je leeftijdsgroep.", "tv.q.job": "{x}: weet je hoeveel je per maand krijgt?", "tv.h.job": "De meeste mensen weten dit niet uit hun hoofd. Opzoeken kost ongeveer 5 minuten.", "tv.job.now": "Ja, ik vul het in", "tv.job.later": "Ik zoek het later op", "tv.job.none": "Ik heb geen {pen}", "tv.job.where": "Hier vind je het", "tv.job.s1": "Ga naar {site}.", "tv.job.s1x": "Pak het laatste overzicht van je pensioenfonds, werkgever of verzekeraar.", "tv.job.s1i": "Meer uitleg voor jouw land: {site}.", "tv.job.s1sp": "Pak de laatste brief of het laatste overzicht van de instantie die je staatspensioen regelt.", "tv.job.s2": "Log in met {login}.", "tv.job.s3pen": "Zoek het bedrag dat je per maand krijgt vanaf je pensioenleeftijd, zonder {sp}.", "tv.job.s3sp": "Zoek het bedrag dat je per maand kunt verwachten.", "tv.job.f": "Per maand op je rekening", "tv.job.need": "Vul een bedrag in, of ga terug en kies later.", "tv.job.filled": "Ingevuld: {v}", "tv.change": "Wijzig", "tv.when.h": "Wanneer zoek je het op?", "tv.when.hh": "Je krijgt een afspraak voor je agenda, met een link terug naar deze vraag.", "tv.when.tonight": "Vanavond", "tv.when.tomorrow": "Morgenavond", "tv.when.own": "Zelf kiezen", "tv.when.set": "Zet in mijn agenda", "tv.when.parked": "Staat klaar voor {d}.", "tv.when.g": "Google Agenda", "tv.when.file": "Agendabestand", "tv.when.self": "Stuur mezelf de link", "tv.when.copied": "Link gekopieerd", "tv.ics.t": "{brand}: {x} opzoeken (5 minuten)", "tv.ics.d": "Open de link en vul één bedrag in. Je andere antwoorden staan nog op dit toestel.", "tv.ics.w": "Waar je het vindt: {site}", "tv.self.msg": "{brand}: hier ga je verder met je klus.", "tv.fin.base": "{x}, telt al mee", "tv.fin.had": "Wat er al stond", "tv.fin.oth": "Andere aanpassingen", "tv.fin.goal": "doel", "tv.fin.open": "nog opzoeken", "tv.fin.job": "Staat klaar voor {d}: {x} opzoeken. Ongeveer 5 minuten.", "tv.k.pers": "Alleen of samen", "tv.k.bud": "Je doel", "tv.k.cap": "Spaargeld en beleggingen", "tv.k.inl": "Per maand opzij", "tv.k.stop": "Stoppen met werken", "tv.k.work": "Inkomen uit werk", "tv.k.age": "Je leeftijd", "tv.v.pm": "{v} per maand", "tv.v.age": "{v} jaar", "tv.v.at": "op {a}", "tv.v.none": "geen", "tv.v.parked": "staat klaar voor {d}", "tv.back.h": "Welkom terug", "tv.back.job1": "Er ligt één klus klaar: {x} opzoeken. Ongeveer 5 minuten.", "tv.back.go": "Nu doen", "tv.home.k": "Je telling", "tv.home.go": "Ga verder met je vragen", "tv.home.goS": "Je bent bij vraag {i} van {m}.", "tv.home.start": "Beantwoord de {m} vragen", "tv.home.startS": "Bij elk antwoord zie je wat het met je bedrag doet.", "tv.home.hint": "Tik op een vak om het groot te zien. Je antwoorden pas je aan onder {t}.", "tv.g.knopen": "Je knopen", "tv.g.count": "{n} van {m}", "tv.g.meer": "Meer meetellen", "tv.g.zien": "Wat betekent het", "tv.g.over": "Over en hulp", "tv.c.basis": "Geslacht, uitgavenverloop en sparen per periode", "tv.cs.basis": "Met geslacht, uitgavenverloop en sparen per periode", "tv.c.pp": "Bijverdienen na je stoppen", "tv.cs.pp": "Inkomen naast je pensioen, en tot welke leeftijd", "tv.cs.sp2": "Vanaf welke leeftijd, en aan of uit", "tv.cs.pot": "Uit een ander land, of een aparte pot", "tv.c.debt": "Schulden", "tv.cs.debt": "Studieschuld, kleine schulden en grote schulden", "tv.c.bel": "Beleggen, belasting en looptijd", "tv.cs.aan": "Inflatie {i} · kosten {k}", "tv.c.uit": "Je uitkomst", "tv.cs.uit": "Haal je je doel, en hoe zeker is dat", "tv.cs.plan": "Zet twee keuzes naast elkaar", "tv.c.mix": "Je portefeuille", "tv.c.tax": "Belasting op vermogen", "tv.c.run": "Looptijd", "tv.cs.run": "Tot je {a} bent", "tv.c.pp50": "Werken: tot welke leeftijd", "tv.cs.pp50": "Tot wanneer je inkomen uit werk doorloopt, of verfijn het per periode", "tv.c.nm": "Naam en geslacht", "tv.cs.nm": "Hoe je in de app heet; je geslacht bepaalt de levensverwachting", "h.inlegSplit": "Samen is dit het bedrag bij “Per maand opzij”. Hoe je het verdeelt, verandert de uitkomst niet.", "tv.c.pp2": "Inleg en bijverdienen per persoon", "tv.cs.pp2": "Inkomen na je stopleeftijd, en de verdeling van de inleg", "oth.h": "Kleine schulden", "debt.h": "Grote schulden", "tv.cs.over": "De gedachte en je land", "tv.a.lang": "Land", "tv.ch.back": "Je telling", "tv.ch.empty": "Hier valt nog niets te laten zien. Beantwoord eerst je vragen: je doel en je spaargeld.", "tv.n.gap": "Onder je doel", "tv.n.room": "Boven je doel", "tv.n.cap": "Vermogen als je stopt", "tv.ck.fanS": "Tik om te vergroten", "tv.ck.empty": "Kies eerst je doel. Dan zie je hier het verloop van je vermogen.", "tv.ck.num": "Je cijfers", "tv.ck.more": "Verder kijken", "tv.in.s": "Tik op een knoop om dat antwoord aan te passen. Daaronder: wat er nog meer kan meetellen.", "tv.more": "Meer uitleg", "tv.less": "Minder uitleg", "tv.c.pot": "Extra pensioen of pot, met eigen ingangsleeftijd", "tv.pen.age": "Andere ingangsleeftijd instellen", "tv.pen.more": "Nog een pensioen toevoegen", "tv.g.q": "Staat er alleen een bedrag vóór belasting?", "tv.g.a": "Bedrag vóór belasting, per maand", "tv.g.p": "Wat gaat eraf aan belasting en premies", "tv.g.o": "Op je rekening: {v} per maand. Dat is hierboven ingevuld.", "pot.amtM": "Per maand op je rekening", "pot.amtL": "Bedrag op je rekening", "u.grossMonth": "{cur} per maand", "pot.tax": "Alleen als je een bedrag vóór belasting invult: wat gaat eraf", "pot.sumM": "Op je rekening: {v} per maand vanaf {a} jaar, {u}.", "pot.sumL": "Op je rekening: {v} in één keer op {a} jaar. Dat gaat naar je vermogen.", "tv.in.h": "Reken uit wat je later per maand te besteden hebt.", "tv.in.p": "Knopenteller telt het met je op: {sp}, {pen}, spaargeld en wat je opzij legt.", "tv.in.1": "Een paar korte vragen, zonder account", "tv.in.2": "Bij elk antwoord zie je wat het oplevert", "tv.in.3": "Je cijfers blijven op je eigen toestel", "intro.ask": "Met welke vraag wil je beginnen?", "goalY.2.t": "Is mijn pensioen straks genoeg?", "tv.g.again": "Opnieuw instellen", "tv.g.share": "Delen", "tv.a.intro": "Introductie opnieuw doen", "tv.a.introS": "Kies opnieuw je leeftijdsgroep en je vraag", "tv.a.langS": "Wissel van het land waarvoor je rekent", "tv.st.ok": "Telt mee", "tv.st.todo": "Nog invullen", "tv.st.wait": "Staat klaar", "tv.row.auto": "automatisch", "tv.row.up": "goed voor {v} per maand", "tv.row.down": "kost {v} per maand", "tv.c.per": "Sparen per periode", "tv.pen.early": "Gaat in vóór je stopt met werken. Tot dan telt het niet mee in het bedrag voor later.", "u.netMonth": "{cur} per maand op je rekening", "f.werk": "Verdien je nog wat bij? Per maand op je rekening", "f.spAmt": "{Sp} per maand op je rekening", "f.penAmt": "{Pen}, per maand op je rekening", "h.penAmt": "Vul het in als het bedrag dat per maand op je rekening komt, zonder {sp}. Heb je een pot in plaats van een maandbedrag? Tel die dan op bij je vermogen.", "fact.spFlat": "{one} per maand voor een alleenstaande, {two} per persoon voor samenwonenden (op je rekening, volledig)", "f.wkAmt": "Inkomen uit werk of bezit, per maand op je rekening", "wk.amt": "{cur} per maand op je rekening", "f.penPh": "per maand op je rekening", "f.bijAmt": "Bijverdienste of ander inkomen, per maand op je rekening", "wk1.q": "Werk je nog? Wat verdien je per maand op je rekening?", "h.penShort": "Per maand op je rekening, zonder {sp}.", "h.budget": "Denk per maand, alles inbegrepen: wonen, boodschappen, reizen en iets voor onverwachte kosten. Wij rekenen uit of het lukt en waar het geld vandaan komt.", "opb.fireNot": "<b>Financieel vrij zit er nu nog niet in.</b> Daarvoor heb je {t} nodig. Maar jij hebt {y} jaar tijd, en juist nu telt elke kleine stap het zwaarst."});
/* versie 26: Wat is er nieuw en het dankwoord bij de intro */ Object.assign(I18N.nl, {"rel.26.v": "Versie 26 · november 2026 · met dank aan iedereen die meedacht", "rel.26.n1": "Je begint bij je eigen vraag. Per scherm krijg je één korte vraag, en bij elk antwoord zie je wat het oplevert.", "rel.26.n2": "Het Overzicht laat in één oogopslag zien wat je per maand te besteden hebt, met een kleine grafiek en je antwoorden erbij.", "rel.26.n3": "Bij Invullen heeft elk onderwerp een eigen knop met een status: Telt mee, Nog invullen of Staat klaar.", "rel.26.n4": "Uitleg staat achter het ⓘ, zodat de schermen rustig blijven.", "rel.26.n5": "Weet je een bedrag niet uit je hoofd, zoals je pensioen? Kies “Ik zoek het later op”. Je krijgt een afspraak voor je agenda met een link terug naar je vraag.", "rel.26.n6": "Schulden zijn gesplitst in kleine en grote schulden. Wat bij Pro hoort, herken je aan een slotje.", "rel.26.n7": "De berekening zelf is niet veranderd.", "tv.tag": "", "tv.note": "", "intro.thanks": "Dank aan iedereen die heeft meegedacht: elke reactie maakt deze app beter."});
/* opnieuw beginnen */ Object.assign(I18N.nl, {"tv.g.wipe": "Opnieuw beginnen", "wipe.row": "Alles wissen en opnieuw beginnen", "wipe.rowS": "Haalt alles van dit toestel weg. Handig voor een demo.", "wipe.h": "Alles wissen?", "wipe.p1": "Dit haalt van dit toestel weg: je telling, je plan en tweede plan, namen, je kladblok en je instellingen. Daarna begin je weer bij het welkomstscherm.", "wipe.p2": "Dat kan niet ongedaan worden gemaakt. Wil je je uitkomst bewaren? Doe dat dan eerst.", "wipe.save": "Eerst bewaren", "wipe.no": "Annuleren", "wipe.yes": "Ja, alles wissen"});
/* versie 26.1: bovenste knoop */ Object.assign(I18N.nl, {"tv.row.had": "samen met wat je al had ingevuld", "tv.fin.had": "Al ingevuld voor je begon"});
/* testversie 7: Invullen in drie lagen */ Object.assign(I18N.nl, {"tv.g.basis": "Je basis", "tv.g.ref": "Verfijn je uitkomst", "tv.g.refS": "Niet nodig voor je uitkomst. Wel voor een scherpere.", "tv.g.asm": "Zo rekenen we", "tv.st.opt": "Optioneel", "tv.ref.next": "Volgende: {x}", "tv.ref.offerH": "Je eerste uitkomst staat er", "tv.ref.offerP": "Wil je hem scherper? Loop dan nog deze knopen door. Voor je uitkomst is het niet nodig.", "tv.ref.go": "Ja, verfijnen", "tv.ref.skip": "Nu niet, toon mijn uitkomst", "tv.ref.tipP": "Volgende stap voor een scherpere uitkomst"});
/* versie 27: Wat is er nieuw */ Object.assign(I18N.nl, {"rel.27.v": "Versie 27 · november 2026 · opnieuw met dank aan iedereen die meedacht", "rel.27.n1": "Invullen heeft drie lagen: Je basis, Verfijn je uitkomst en Zo rekenen we.", "rel.27.n2": "Verfijnen doe je met dezelfde knopen als je basis. Ze zijn niet nodig voor je uitkomst, maar maken hem scherper. Elke leeftijdsgroep krijgt een eigen volgorde.", "rel.27.n3": "Heb je je eerste uitkomst, dan kun je meteen een paar knopen verfijnen. Onder elk scherm staan Klaar en Volgende.", "rel.27.n4": "De terugknop van je telefoon sluit nu een vraag, een venster of het kladblok, net als het kruisje. De app blijft open.", "rel.27.f1": "Het kruisje staat overal rechtsboven.", "rel.27.f2": "De bovenste knoop heet in elke leeftijdsgroep naar je staatspensioen, zoals AOW.", "rel.27.f3": "Uitgavenverloop en sparen per periode hebben een slotje, omdat ze bij Pro horen.", "rel.27.f4": "Bij 50-plus staat er geen studieschuld meer onder Schulden, tenzij je er al een had ingevuld.", "rel.27.f5": "Op een smal scherm schuiven lange woorden de pagina niet meer opzij."});
/* versie 28: inschatting per land bij belasting, hints bij het staatspensioen (Spanje, VS), Wat is er nieuw */ Object.assign(I18N.nl, {"tax.est": "Dit is onze inschatting {forCountry}. Is het voor jou anders, pas het dan aan.", "spTip.ES": "In Spanje krijg je het pensioen in 14 betalingen per jaar. Vul daarom het maandbedrag keer 14 gedeeld door 12 in.", "spTip.US": "Vul het bedrag in voor de leeftijd waarop je aanvraagt. Je Social Security Statement noemt het voor negen leeftijden, van 62 tot en met 70.", "rel.28.v": "Versie 28 · november 2026", "rel.28.n1": "Bij belasting staat nu dat het onze inschatting voor jouw land is. Duitsland, Spanje en de Verenigde Staten kregen extra uitleg bij belasting en staatspensioen."});
/* vraagpagina's in deze taal (qp.<naam>.*). Elke pagina bestaat alleen in deze taal: de andere talen hebben eigen vragen, geen vertalingen.
   slug = webadres, goal = wielvraag, country = land waarin de pagina opent (alleen bij een pagina over één land),
   h1 = de vraag, a = het korte antwoord, btn = de knop, fq en fa = de veelgestelde vraag en het antwoord (ook in de FAQ van de app).
   Een naam tussen accolades is een getal dat veroudert: zie QPN en CTRY in src/index.html. Bron van de teksten: het document
   "Knopenteller — zeven nieuwe vraagpagina's" van 25 november 2026. */
Object.assign(I18N.nl, {
  "site.qs": "Meer vragen",

  "qp.nl-nodig.slug": "hoeveel-geld-nodig-om-te-stoppen-met-werken",
  "qp.nl-nodig.goal": "earlier",
  "qp.nl-nodig.h1": "Hoeveel geld heb ik nodig om te stoppen met werken?",
  "qp.nl-nodig.a": "Dat hangt af van drie dingen: wat je per maand wilt uitgeven, hoe lang je geld mee moet gaan en wat er later nog binnenkomt. De meeste rekenregels kijken alleen naar het eerste. Ze vergeten dat je AOW en pensioen later een groot deel overnemen. Daardoor schatten ze het bedrag vaak te hoog of te laag in. Knopenteller rekent alle drie mee, ook de belasting over je spaargeld en de inflatie.",
  "qp.nl-nodig.btn": "Reken uit wat jij nodig hebt",
  "qp.nl-nodig.fq": "Hoeveel geld heb ik nodig om te stoppen met werken?",
  "qp.nl-nodig.fa": "Dat verschilt per persoon. Het hangt af van je maandbudget, je leeftijd bij het stoppen, je AOW en pensioen en de belasting over je vermogen. Knopenteller zet die vier bij elkaar en laat zien welk bedrag je nodig hebt om het in 9 van de 10 gevallen te halen.",

  "qp.nl-gat-aow.slug": "gat-tot-de-aow-overbruggen",
  "qp.nl-gat-aow.goal": "earlier",
  "qp.nl-gat-aow.h1": "Hoe groot is mijn gat tot de AOW als ik eerder stop?",
  "qp.nl-gat-aow.a": "Stop je bijvoorbeeld op je 48e, dan leef je bijna twintig jaar van je eigen geld voordat je AOW begint. Je pensioen start vaak ook pas op je AOW-leeftijd. Dat zijn de duurste jaren van je plan: er komt niets bij en je spaargeld moet alles dragen. Daarna wordt het rustiger, omdat AOW en pensioen een deel overnemen. Knopenteller laat per jaar zien wat er binnenkomt en wat er uit je spaargeld moet komen.",
  "qp.nl-gat-aow.btn": "Bekijk jouw gat tot de AOW",
  "qp.nl-gat-aow.fq": "Hoe overbrug ik de jaren tot mijn AOW?",
  "qp.nl-gat-aow.fa": "In die jaren betaal je alles uit eigen geld. Hoe groot dat gat is, hangt af van je stopleeftijd, je AOW-leeftijd en je maandbudget. Knopenteller rekent het per jaar uit en laat zien of je spaargeld het tot de AOW volhoudt.",

  "qp.nl-fire-pensioen.slug": "pensioen-meetellen-in-fire",
  "qp.nl-fire-pensioen.goal": "free",
  "qp.nl-fire-pensioen.h1": "Hoe tel ik mijn pensioen mee in mijn FIRE-doel?",
  "qp.nl-fire-pensioen.a": "Op forums zie je er allerlei manieren voor, van een vast bedrag eraf halen tot het pensioen helemaal negeren. Het probleem is dat je pensioen pas later begint. Tot die tijd heb je een groter vermogen nodig, daarna een kleiner. Eén getal als doel klopt dus nooit helemaal. Knopenteller rekent per jaar met wat je pensioen en AOW opleveren, zodat je doel past bij jouw situatie.",
  "qp.nl-fire-pensioen.btn": "Tel je pensioen mee",
  "qp.nl-fire-pensioen.fq": "Hoe neem ik mijn pensioen mee in een FIRE-berekening?",
  "qp.nl-fire-pensioen.fa": "Vul in wat je pensioen per maand oplevert en vanaf welke leeftijd. Knopenteller telt het vanaf dat moment mee en laat zien hoeveel vermogen je daarvoor en daarna nodig hebt. Je bedrag vind je op mijnpensioenoverzicht.nl.",

  "qp.nl-sparen-beleggen.slug": "sparen-of-beleggen-per-maand",
  "qp.nl-sparen-beleggen.goal": "invest",
  "qp.nl-sparen-beleggen.h1": "Hoeveel moet ik per maand sparen en hoeveel beleggen?",
  "qp.nl-sparen-beleggen.a": "Een vaste verdeling bestaat niet. Sparen is zeker, maar groeit nauwelijks harder dan de inflatie. Beleggen groeit gemiddeld meer, maar schommelt. Hoe langer je de tijd hebt, hoe minder die schommelingen uitmaken. Knopenteller laat voor vier mixen naast elkaar zien wat je later per maand kunt uitgeven, van alleen sparen tot vooral beleggen.",
  "qp.nl-sparen-beleggen.btn": "Vergelijk sparen en beleggen",
  "qp.nl-sparen-beleggen.fq": "Moet ik sparen of beleggen?",
  "qp.nl-sparen-beleggen.fa": "Dat hangt af van hoe lang je het geld niet nodig hebt en hoeveel schommeling je aankunt. Knopenteller rekent vier mixen voor je door en laat per mix zien hoeveel je later te besteden hebt en hoe groot de kans is dat je je doel haalt. Het is geen advies; het laat het verschil zien.",

  "qp.nl-4-procent.slug": "4-procent-regel-nederland",
  "qp.nl-4-procent.goal": "spend",
  "qp.nl-4-procent.h1": "Klopt de 4%-regel ook in Nederland?",
  "qp.nl-4-procent.a": "De 4%-regel komt uit Amerikaans onderzoek. Hij zegt dat je elk jaar ongeveer 4% van je vermogen kunt opnemen. In Nederland mist hij twee dingen. Hij houdt geen rekening met je AOW en pensioen, die later een deel van je uitgaven betalen. En hij vergeet de belasting over je vermogen in box 3, die elk jaar van je rendement af gaat. Knopenteller rekent beide mee.",
  "qp.nl-4-procent.btn": "Reken het voor jezelf uit",
  "qp.nl-4-procent.fq": "Kan ik de 4%-regel gebruiken in Nederland?",
  "qp.nl-4-procent.fa": "Als ruwe vuistregel wel, maar hij mist je AOW, je pensioen en de belasting in box 3. Knopenteller rekent die mee en laat zien hoeveel je per maand kunt uitgeven, met de kans dat je geld het volhoudt.",

  "qp.nl-jaar-eerder.slug": "een-jaar-eerder-stoppen",
  "qp.nl-jaar-eerder.goal": "earlier",
  "qp.nl-jaar-eerder.h1": "Vervroegd pensioen: wat kost één jaar eerder stoppen?",
  "qp.nl-jaar-eerder.a": "Eén jaar eerder stoppen kost meer dan één jaar uitgaven. Je legt een jaar minder in, je geld heeft een jaar minder om te groeien en het moet een jaar langer meegaan. Die drie tellen bij elkaar op. Knopenteller laat het verschil direct zien: tik op min bij je stopleeftijd en kijk wat er met je maandbudget gebeurt.",
  "qp.nl-jaar-eerder.btn": "Probeer een jaar eerder",
  "qp.nl-jaar-eerder.fq": "Hoeveel kost het om een jaar eerder te stoppen met werken?",
  "qp.nl-jaar-eerder.fa": "Meer dan één jaar aan uitgaven, omdat je ook een jaar minder inlegt en je geld een jaar langer mee moet. In Knopenteller verschuif je je stopleeftijd met plus en min en zie je meteen wat het met je maandbudget doet.",

  "qp.nl-laat-beginnen.slug": "laat-beginnen-met-sparen",
  "qp.nl-laat-beginnen.goal": "retire",
  "qp.nl-laat-beginnen.h1": "Laat begonnen met pensioen opbouwen: heeft het nog zin?",
  "qp.nl-laat-beginnen.a": "Ja. Wie op zijn 45e begint, heeft vaak nog twintig jaar of meer tot zijn pensioen. Dat is genoeg tijd om verschil te maken. Bovendien betalen AOW en pensioen later een flink deel van je uitgaven, dus je spaargeld hoeft niet alles te dragen. De vraag is niet of het zin heeft, maar hoeveel het oplevert. Knopenteller laat zien wat elke euro per maand extra later betekent.",
  "qp.nl-laat-beginnen.btn": "Kijk wat het nog oplevert",
  "qp.nl-laat-beginnen.fq": "Heeft sparen voor later nog zin als ik pas laat begin?",
  "qp.nl-laat-beginnen.fa": "Ja. Ook met tien of twintig jaar te gaan maakt een vast bedrag per maand verschil, zeker naast je AOW en pensioen. In Knopenteller tik je op plus bij wat je opzij legt en zie je meteen wat het later per maand oplevert."
});

/* testversie 8: snelle start */
Object.assign(I18N.nl, {"iq.h": "Hoeveel kun jij later per maand uitgeven?", "iq.tap": "Tik op je leeftijd en reken het uit in twee minuten. Je precieze leeftijd vul je later in.", "iq.other": "Liever met een andere vraag beginnen?"});

Object.assign(I18N.nl, {"iq.p": "Tik op je leeftijd om te beginnen. Een paar korte vragen, geen account."});

/* testversie 8, ronde 3 */
Object.assign(I18N.nl, {"iq.p": "Kies je vraag. Een paar korte vragen, geen account.", "iq.q0": "Wat levert sparen me op?", "iq.a0": "18–34 jaar", "iq.q1": "Ben ik op schema?", "iq.a1": "35–49 jaar", "iq.q2": "Is mijn geld genoeg?", "iq.a2": "50 jaar en ouder"});

/* testversie 8, ronde 4 */
Object.assign(I18N.nl, {"tv.pic.quiet": "{x} telt al mee: {v} per maand. Elk antwoord telt erbij.", "tv.q.pers": "Ben je alleen, of heb je een partner?", "tv.v.one": "Alleen", "tv.v.two": "Met partner"});
Object.assign(I18N.nl, {"tv.q.bud_2": "Wat willen jullie later per maand te besteden hebben?", "tv.q.budNow_2": "Wat willen jullie per maand te besteden hebben?"});
Object.assign(I18N.nl, {"tv.q.cap_2": "Hoeveel spaargeld en beleggingen hebben jullie nu?", "tv.q.inl_2": "Hoeveel leggen jullie per maand opzij?", "tv.q.stop_2": "Op welke leeftijd wil jij stoppen met werken?", "tv.q.age": "Hoe oud ben je?", "tv.q.age_2": "Hoe oud zijn jullie?"});
Object.assign(I18N.nl, {"tv.pic.sofar": "Met je antwoorden tot nu toe."});
Object.assign(I18N.nl, {"tv.h.bud": "Dit wordt je doel: wat je per maand uitgeeft."});
Object.assign(I18N.nl, {"tv.i.bud": "Vul in wat je nu per maand uitgeeft, in bedragen van vandaag. Prijsstijgingen tot later rekenen we zelf mee."});
Object.assign(I18N.nl, {"tv.ref.go": "Uitkomst verfijnen", "q.stopTwo": "Dit gaat over jou. Voor je partner telt de eigen pensioenleeftijd."});
Object.assign(I18N.nl, {"tv.c.nm": "Geslacht", "tv.cs.nm": "Je geslacht bepaalt met welke levensverwachting we rekenen"});
Object.assign(I18N.nl, {"tv.ref.sketch": "Dit is nog een schets. Hoe meer je invult, hoe scherper je uitkomst."});
Object.assign(I18N.nl, {"tv.pic.of": "van {w}", "tv.pic.togo": "Nog {d} te gaan.", "tv.pic.ok": "Je doel is gehaald: {d} over.", "tv.ref.sketch": "Hoe meer je invult, hoe scherper je uitkomst."});
Object.assign(I18N.nl, {"tv.ref.sharp": "Maak je uitkomst scherper", "tv.g.basis2": "Je basis", "tv.g.basisDone": "Alle {n} vragen beantwoord"});
Object.assign(I18N.nl, {"iq.ctry": "Je rekent voor {c} · wijzig"});
Object.assign(I18N.nl, {"iq.ctry": "Land: {c} · wijzig"});

/* testversie 8: telling na alleen of met partner */ Object.assign(I18N.nl, {"tv.pic.base2": "{x} voor jullie twee telt al mee. De rest tel je er zelf bij."});
/* testversie 8: klein vak met alleen het staatspensioen */ Object.assign(I18N.nl, {"tv.pic.spK": "{x}, later per maand", "tv.pic.spK2": "{x} voor jullie samen, later per maand"});
/* testversie 8: inleg en bijverdienen per persoon stap voor stap */ Object.assign(I18N.nl, {"tv.pp.q": "Nog inkomen na het stoppen?", "tv.pp.save": "{v} per maand opzij", "tv.pp.work": "bijverdienen {v} tot {a}", "tv.pp.nowork": "geen inkomen na het stoppen"});
Object.assign(I18N.nl, {"big.who": "De leeftijd is die van jou."});
Object.assign(I18N.nl, {"tv.pro.go": "Bekijk Pro"});
Object.assign(I18N.nl, {"tv.pro.curveS": "Onderzoek in Nederland, het Verenigd Koninkrijk en de Verenigde Staten laat zien: hoe ouder mensen worden, hoe minder ze gemiddeld uitgeven. Pro rekent met dat verloop. Vaak heb je dan flink minder nodig."});
Object.assign(I18N.nl, {"pl.pMore": "Meer dan € 29"});
/* testversie 8: Pro-kaart ontwerp C */ Object.assign(I18N.nl, {"tv.pro.h": "Nog één stap naar het hele beeld", "tv.pro.cta": "Maak je plan compleet · {p}", "tv.pro.once": "Eenmalig, geen abonnement."});
/* testversie 8: Pro-venster als echte aankoop, eerlijk na de tik */ Object.assign(I18N.nl, {"pl.inPro": "In Pro zit:", "pl.fakeH": "Pro is nog in de maak", "pl.fake": "Er is niets afgerekend. Dank je: met je tik help je bepalen wat er als eerste in komt. De basis blijft altijd gratis."});
Object.assign(I18N.nl, {"tv.curve.ex": "Onderzoek in Nederland, het Verenigd Koninkrijk en de Verenigde Staten laat zien: hoe ouder mensen worden, hoe minder ze gemiddeld uitgeven. Vlak rekent zonder die daling. Typisch en Sterk dalend rekenen ermee, en dan heb je vaak flink minder nodig."});
Object.assign(I18N.nl, {"tv.pp.intro": "Verdien je na het stoppen nog iets bij, bijvoorbeeld een paar dagen per week? Vul het hier in. Het telt mee in je telling tot de leeftijd die je kiest.", "tv.pp.intro2": "Verdient een van jullie na het stoppen nog iets bij, bijvoorbeeld een paar dagen per week? Vul het per persoon in. Het telt mee in jullie telling tot de leeftijd die je kiest."});
/* testversie 8: werken bij 50-plus */ Object.assign(I18N.nl, {"tv.pp.nowork50": "geen inkomen uit werk", "tv.pp.work50": "inkomen {v} tot {a}", "tv.pp.intro50": "Werk je nog, of heb je ander inkomen? Vul in hoeveel je per maand krijgt en tot welke leeftijd. Het telt mee in je telling.", "tv.pp.intro502": "Werkt een van jullie nog, of is er ander inkomen? Vul het per persoon in, met de leeftijd tot wanneer. Het telt mee in jullie telling."});
/* testversie 8: Pro doet alsof het er al is */ Object.assign(I18N.nl, {"pro.tip": "Pro-functie"});
/* versie 29: testversie 8 live (snelle start, telling bij elke vraag, Overzicht als ring, verfijnen met Terug, één Pro-patroon) */ Object.assign(I18N.nl, {"rel.29.v": "Versie 29 · november 2026", "rel.29.n1": "Op het startscherm kies je één van drie vragen en begin je meteen. Je land staat eronder; dat kun je wijzigen.", "rel.29.n2": "Bij elke vraag staat je telling bovenaan, steeds even groot. De vraag zelf staat in een eigen kaart.", "rel.29.n3": "Het Overzicht toont je telling als een ring: hoe verder je bent, hoe voller de ring. Met knopen in kleur.", "rel.29.n4": "Bij Maak je uitkomst scherper komt eerst alles wat gratis is. Onderin staan Terug en Volgende; het kruisje sluit.", "rel.29.n5": "Bijverdienen of werken vul je per persoon in, eerst met Ja of Nee. De verdeling van de inleg is weg, want die veranderde je uitkomst niet. Er is ook geen naamveld meer.", "rel.29.n6": "Tik je op een slotje, dan zie je wat Pro toevoegt.", "rel.29.f1": "Bij Ander maandbudget stond soms “€ 1.000 nodig” waar niets nodig was.", "rel.29.f2": "Bij het vermogen in de grafiek staat nu ook de leeftijd."});

/* kinderen: tel ze niet mee in je maandbedrag voor later, wel bij een grote uitgave of wat je wilt nalaten (Paul, 29 nov 2026) */ Object.assign(I18N.nl, {"tv.i.bud": "Vul in wat je nu per maand uitgeeft, in bedragen van vandaag. Prijsstijgingen tot later rekenen we zelf mee. Wonen er nu kinderen thuis? Reken dan zonder hun kosten: als je stopt, zijn ze meestal de deur uit.", "h.budget": "Denk per maand, alles inbegrepen: wonen, boodschappen, reizen en iets voor onverwachte kosten. Wij rekenen uit of het lukt en waar het geld vandaan komt. Wonen er nu kinderen thuis? Reken dan zonder hun kosten: als je stopt, zijn ze meestal de deur uit.", "lvl.hint": "Richtbedragen in geld van vandaag, gebaseerd op het Nibud-minimum (2025) en CBS-uitgaven naar inkomen, omgerekend naar 2025. De bedragen gaan uit van een huishouden zonder thuiswonende kinderen. Voor twee personen rekenen we 1,4 keer, omdat je woonkosten deelt. Voor andere eurolanden schalen we met prijsniveaus. Gemiddelden, geen advies. Je kunt het bedrag hieronder aanpassen.", "big.s": "Tweede woning, verbouwing, studie of huis van je kind", "h.restkapitaal": "Bijvoorbeeld om iets na te laten aan je kinderen of een goed doel. Laat 0 staan als alles op mag.", "big.intro": "Wil je ooit een groot bedrag in één keer uitgeven? Vul het bedrag in, in geld van nu, en de leeftijd waarop. Het gaat dat jaar van je vermogen af. Bijvoorbeeld een tweede woning, een verbouwing, of de studie of het huis van je kind."});

/* staatspensioen voor twee in Je basis (3 dec 2026) */ Object.assign(I18N.nl, {"tv.v.pm2": "{v} per maand samen"});
/* review Engels (8 dec 2026): vuistregel 25–30 met voorbeeld, kans op slagen per mix, uitleg bij opzij zetten */ Object.assign(I18N.nl, {"faq.a2": "<p>Dat hangt af van je maandbudget, je leeftijd en het pensioen dat je krijgt. Knopenteller rekent het bedrag uit waarmee je 90% kans hebt dat je geld genoeg is. Als grove vuistregel: neem het deel van je jaaruitgaven dat je AOW en pensioen niet betalen, en vermenigvuldig dat met 25 tot 30. Geef je 30.000 per jaar uit en krijg je 18.000 aan AOW en pensioen? Dan is 12.000 per jaar niet gedekt en heb je ongeveer 300.000 tot 360.000 aan spaargeld nodig.</p>", "faq.a3": "<p>Knopenteller draait 4.000 simulaties waarin het rendement elk jaar meevalt of tegenvalt. Dat gebeurt voor vier mixen (defensief, neutraal, agressief en sparen zonder beleggen), na kosten, belasting en inflatie, dus alle bedragen zijn in geld van nu. De kans op slagen geldt voor de mix die je gebruikt: het deel van die 4.000 gesimuleerde toekomsten waarin je geld meegaat tot je eindleeftijd. 90% betekent: in 9 van de 10 gaat het goed. Het is geen gemiddelde van de vier mixen. Twee crashscenario’s, een zoals 2008 en een zoals 2022, zie je apart.</p>", "tv.h.inl": "Het deel van je inkomen dat je per maand spaart of belegt, na je vaste uitgaven. Ongeveer is goed."});
Object.assign(I18N.nl, {"tt.m.rich": "Wat levert sparen me op? Ik tel mijn knopen met Knopenteller. Tel jij ook?", "tt.m.retire": "Ben ik op schema voor later? Ik tel mijn knopen met Knopenteller. Tel jij ook?", "tt.m.enough": "Is mijn geld genoeg? Ik tel mijn knopen met Knopenteller. Tel jij ook?", "tt.m.two": "Houdt ons geld het samen vol? Wij tellen onze knopen met Knopenteller. Tel je mee?", "tt.m.other": "Hoe ziet mijn financiële toekomst eruit? Ik tel mijn knopen met Knopenteller. Tel jij ook?"});

/* testversie 9, rondgang 18-jarige (Paul, 7 dec 2026): leeftijd eerst, toekomstvorm voor 18–34, pensioen als ja/nee/weet ik niet, knopen terug */ Object.assign(I18N.nl, {"iq.p": "Kies je leeftijd. Een paar korte vragen, geen account.", "tv.q.persY": "Reken je straks voor jezelf, of samen met iemand?", "tv.v.oneY": "Alleen ik", "tv.v.twoY": "Samen, bijvoorbeeld als we gaan samenwonen", "tv.v.twoS": "Samen", "tv.h.budY": "Dit wordt je doel: wat je later per maand wilt uitgeven.", "tv.i.budY": "Kies wat je later per maand wilt uitgeven, in bedragen van vandaag. Prijsstijgingen tot dan rekenen we zelf mee. Weet je het nog niet? Kies de middelste; je kunt het altijd aanpassen. Krijg je later kinderen? Tel hun kosten niet mee: als je stopt, zijn ze meestal de deur uit.", "tv.q.penY": "Bouw je via je werk pensioen op?", "tv.q.penY_2": "Bouwen jullie via jullie werk pensioen op?", "tv.h.penY": "Het bedrag hoef je nu niet te weten. Opzoeken kan later; tot dan rekent je uitkomst zonder.", "tv.v.unk": "Weet ik niet", "tv.v.penLater": "Ja · bedrag later", "tv.penY.now": "Bedrag nu invullen", "tv.penY.edit": "Bedrag wijzigen", "tv.dot.go": "Terug naar: {x}"});

/* Over-pagina: onderwijszin, vertrouwenszin, naam en foto (besluit Paul, 8 dec 2026; overdracht A) */ Object.assign(I18N.nl, {"about.body": "<p class=\"ab-lead\">Knopenteller begon als een persoonlijk project. Ik wilde niet alleen weten waar ik stond, maar ook wat ik kon doen om te komen waar ik wilde zijn.</p><p>Dus ging ik rekenen. Ik zette mijn eigen situatie op een rij en veranderde steeds één ding.</p><p class=\"ab-ifs\"><span>Wat als ik meer inleg?</span><span>Wat als ik langer blijf werken?</span><span>Wat als ik anders ga beleggen?</span></p><p>Na elke aanpassing zag ik wat het deed. Zo kreeg ik inzicht in welke strategie het beste bij mij past, niet alleen om te bepalen waar ik naartoe wilde, maar ook om er te komen.</p><p>Dat idee kende ik uit het onderwijs: als docent bouwde ik een rekenmodule waarmee leerlingen zagen wat hun leergedrag betekende voor hun overgang en slagen.</p><p class=\"ab-turn\">Datzelfde inzicht wil ik jou ook geven.</p><p>Daarom werd mijn eigen rekenwerk een app voor iedereen met dezelfde vraag. Of je nu net begint, midden in je opbouw zit of je pensioen al in zicht hebt: je vult je eigen situatie in en probeert zelf uit wat het verschil maakt.</p><p>En omdat het om jouw geld gaat, blijft alles in je eigen browser.</p><p class=\"ab-close\">Want het gaat niet alleen om wat je opbouwt, maar vooral om wat je daarmee kunt.</p>", "about.makerLine": "Maakte Knopenteller. Eerst docent, nu onderwijsadviseur.", "about.photoAlt": "Portret van Paul Spoor, maker van Knopenteller"});

/* versie 30 (Paul, 8 dec): alleen leeftijd op de startknoppen, dus de link noemt geen vraag meer */ Object.assign(I18N.nl, {"iq.other": "Liever op een andere manier beginnen?"});

/* versie 30, B (Paul, 8 dec): Pro zachter, één kopje voor de Pro-onderdelen en een regel met wat nog niet meetelt */ Object.assign(I18N.nl, {"tv.g.pro": "Voor wie het nauwkeuriger wil", "tv.nog": "Telt nog niet mee:", "tv.nog.and": "en", "tv.nog.debt": "schulden", "tv.nog.pot": "extra pensioen of pot"});

/* versie 30 (Paul, 8 dec): vertrouwenszin weg, regel bij de foto algemener, Over begint met het verhaal; Pro zachter zonder slotjes */ Object.assign(I18N.nl, {"about.more": "Lees verder", "tv.soft.h": "Dit zit in Pro.", "tv.soft.cta": "Bekijk Pro · {p} eenmalig", "about.makerLine": "Maakte Knopenteller. Onderwijzer in hart en nieren."});

/* versie 30 (8 dec): grote schuld gratis (B5), speelknoppen (C2) */ Object.assign(I18N.nl, {"debt.proMore": "Deze tweede lening telt mee met Pro.", "tv.try": "Probeer:", "tv.try.stop": "Een jaar later stoppen", "tv.try.back": "Je telling is meteen bijgewerkt. Tik nog eens om het terug te zetten.", "sl.bigPro": "Gaat het om een hypotheek of andere lening? Daarvoor is de kaart {debt}.", "oth.cap": "Dit vak gaat tot {max}. Voor een grotere lening of hypotheek is de kaart {debt}."});

/* versie 30, C4 (overdracht): bij de vraag naar spaargeld een korte geruststelling */ Object.assign(I18N.nl, {"tv.h.cap": "Ongeveer is goed. Wat je invult, blijft op je eigen toestel."});

/* versie 30: Wat is er nieuw */ Object.assign(I18N.nl, {"rel.30.v": "Versie 30 · december 2026", "rel.30.n1": "Op het startscherm kies je je leeftijd. Voor 18 tot 34 jaar gaan de vragen over later, met bedragen die bij je passen.", "rel.30.n2": "Bovenin tik je op een knoop om terug te gaan naar een vraag die je al beantwoordde.", "rel.30.n3": "Onder je uitkomst probeer je meteen wat 100 per maand extra opzij, of een jaar later stoppen, doet. Nog een tik zet het terug.", "rel.30.n4": "Een hypotheek of lening reken je nu mee bij Grote schulden.", "rel.30.n5": "Geen slotjes meer. Wat bij Pro hoort, zie je pas als je erop tikt.", "rel.30.n6": "Bij Over lees je het verhaal achter Knopenteller, met de maker erbij.", "rel.30.f1": "Samen met een partner telde de AOW in de eerste telling soms dubbel.", "rel.30.f2": "De uitleg van Bijverdienen bleef soms staan op het scherm Geslacht.", "rel.30.f3": "De Engelse teksten zijn verbeterd na een review door een moedertaalspreker."});

/* versie 30: dankwoord in Wat is er nieuw (Paul, 8 dec) */ Object.assign(I18N.nl, {"rel.30.t": "Dank aan iedereen die heeft geholpen de app beter te maken, en in het bijzonder aan Charlotte van <a href=\"https://orkneyoverlanders.com/\" target=\"_blank\" rel=\"noopener\">Orkney Overlanders</a>."});

/* versie 30.1 (Paul, 8 dec): speelknoppen weg, dus ook uit Wat is er nieuw */ Object.assign(I18N.nl, {"rel.30.n3": "Een hypotheek of lening reken je nu mee bij Grote schulden.", "rel.30.n4": "Geen slotjes meer. Wat bij Pro hoort, zie je pas als je erop tikt.", "rel.30.n5": "Bij Over lees je het verhaal achter Knopenteller, met de maker erbij."});

/* testversie 11 (Paul, 15 dec): twee doelgroepen (18–34 en 35+), rekenspoor, abonnement */ Object.assign(I18N.nl, {"iq.a35": "35 jaar en ouder", "iq.w.q": "Werk je nog?", "iq.w1": "Ja, ik werk nog", "iq.w2": "Ik ben (bijna) gestopt", "sp.go": "Hoe komt dit bedrag tot stand?", "sp.k": "Rekenspoor", "sp.h": "Zo komt je bedrag tot stand", "sp.lead": "Elk getal hieronder komt uit wat je invulde en uit een paar vaste aannames. Met Wijzig pas je het meteen aan.", "sp.s1": "Wat je invulde", "sp.s2": "Wat er later binnenkomt", "sp.s3": "Hoe je geld groeit", "sp.s4": "Jaar voor jaar", "sp.s5": "Waarom {v} en niet meer", "sp.r.pers": "Je rekent voor", "sp.v.one": "jezelf", "sp.v.two": "jullie samen", "sp.r.age": "Leeftijd", "sp.r.want": "Je doel", "sp.r.cap": "Spaargeld en beleggingen nu", "sp.r.inl": "Per maand opzij", "sp.r.stop": "Stoppen met werken", "sp.r.end": "Rekenen tot", "sp.r.rest": "Over aan het eind", "sp.from": "{v} vanaf {a} jaar", "sp.until": "{v} tot {a} jaar", "sp.r.wk": "Werk", "sp.r.pot": "Extra pensioenen of potten", "sp.none": "Nog niets. Vul je pensioen of ander inkomen in, dan telt het hier mee.", "sp.r.mix": "Beleggingsmix", "sp.r.ret": "Verwacht rendement per jaar", "sp.r.cost": "Kosten per jaar", "sp.r.inf": "Inflatie per jaar", "sp.r.tax": "Belasting", "sp.tax.none": "Niet meegerekend", "sp.tax.nl": "Box 3 over je vermogen", "sp.tax.pct": "{p} over rendement boven {a}", "sp.r.real": "Groei per jaar na kosten en inflatie", "sp.t4": "Met het gemiddelde rendement van hierboven, in geld van nu.", "sp.ex": "Het eerste jaar uitgeschreven, vanaf {a} jaar:", "sp.e.start": "Spaargeld en beleggingen aan het begin", "sp.e.in": "Erbij: wat je opzij legt", "sp.e.out": "Eraf: je uitgaven min je inkomen", "sp.e.grow": "Groei, {g}", "sp.e.tax": "Belasting", "sp.e.end": "Aan het eind, op {a} jaar", "sp.c.age": "Leeftijd", "sp.c.flow": "Per maand erbij of eraf", "sp.c.tax": "Belasting per jaar", "sp.c.cap": "Vermogen aan het eind", "sp.c.stop": "stop", "sp.why": "We rekenen {n} mogelijke verlopen van de beurs door, elk met andere goede en slechte jaren. {v} is het hoogste bedrag per maand waarbij je geld in 9 van de 10 verlopen genoeg is tot je {e} bent.", "sp.whyO": "We rekenen {n} mogelijke verlopen van de beurs door, elk met andere goede en slechte jaren. {v} is het hoogste bedrag dat je vanaf je {s}e per maand kunt uitgeven, terwijl je geld in 9 van de 10 verlopen genoeg is tot je {e} bent.", "sp.why2": "Met alleen het gemiddelde rendement uit de tabel kwam het hoger uit: {v} per maand. Het verschil is je buffer voor slechte jaren.", "sp.src": "Vaste aannames per jaar: aandelen gemiddeld {eq} (schommeling {eqs}), obligaties {bo} ({bos}), spaargeld {ca}. Alles in geld van nu.", "sp.err": "Het rekenspoor kon nu niet worden getoond. Probeer het zo nog eens.", "pro.pm": "{p} per maand", "tv.pro.once": "Maandelijks opzegbaar.", "tv.soft.cta": "Bekijk Pro · {p}"});

/* testversie 12 (Paul, 25 dec): voorproef bij elke keuze en het financieel eindrapport (Pro) */ Object.assign(I18N.nl, {"tv12.hint": "Onder elk bedrag staat wat het je later per maand oplevert.", "rp.brand": "Knopenteller", "rp.kick": "Geen advies, wel inzicht", "rp.title": "Financieel eindrapport", "rp.bar": "Voorbeeldrapport", "rp.wm": "Voorbeeld", "rp.card": "Alles doorgerekend in één overzicht, om te bewaren of af te drukken", "rp.sample": "Dit is een voorbeeld met verzonnen cijfers: Sam, 38 jaar. Met Pro staat hier jouw eigen plan.", "rp.m.for": "Voor", "rp.m.date": "Datum", "rp.m.ctry": "Land", "rp.h1": "Samenvatting", "rp.pm9": "per maand, in geld van nu. Lukt in 9 van de 10 beursverlopen.", "rp.over": "Boven je doel", "rp.short": "Onder je doel", "rp.succ": "Kans dat je doel lukt", "rp.capStop": "Vermogen op {a} jaar (middelste uitkomst)", "rp.v.ok": "Met dit plan kun je {t} per maand besteden. Dat is {d} meer dan je doel van {w}.", "rp.v.gap": "Met dit plan kun je {t} per maand besteden. Dat is {d} minder dan je doel van {w}. Bij Wat als zie je wat het verschil kleiner maakt.", "rp.v.none": "Met dit plan kun je {t} per maand besteden.", "rp.h2": "Uitgangspunten", "rp.l2": "Dit heb je ingevuld. Alle bedragen staan in geld van nu.", "rp.h3": "Zo is je maandbedrag opgebouwd", "rp.l3": "Wat elk onderdeel bijdraagt. De regels tellen op tot je maandbedrag.", "rp.tot": "Samen", "rp.h4": "Aannames", "rp.l4": "Hiermee is gerekend. Je kunt ze in de app aanpassen.", "rp.h5": "Bandbreedte van je vermogen", "rp.l5": "Uit {n} mogelijke beursverlopen: een slecht, een middelste en een goed verloop. In geld van nu.", "rp.q10": "Slecht (1 op 10)", "rp.q50": "Middelste", "rp.q90": "Goed (1 op 10)", "rp.half": "In de helft van de beursverlopen kan het maandbedrag {v} zijn. Dit rapport rekent voorzichtiger, met {t}.", "rp.h6": "Wat als", "rp.l6": "Eén ding anders, de rest gelijk. Zo zie je welke knop het meeste doet.", "rp.c.what": "Verandering", "rp.c.new": "Nieuw maandbedrag", "rp.c.diff": "Verschil", "rp.s.inl": "{v} per maand meer opzij", "rp.s.later": "Een jaar later stoppen", "rp.s.early": "Een jaar eerder stoppen", "rp.s.cap": "{v} meer spaargeld", "rp.s.capless": "{v} minder spaargeld", "rp.s.long": "{n} jaar langer rekenen", "rp.h7": "Verloop jaar voor jaar", "rp.h8": "Verantwoording", "rp.disc": "Dit rapport is geen financieel advies. Het is een berekening op basis van wat je zelf hebt ingevuld en van aannames over rendement, inflatie en belasting. De werkelijkheid loopt anders. Bespreek belangrijke keuzes met een adviseur.", "rp.print": "Druk af of bewaar als pdf", "rp.want": "Mijn eigen rapport", "rp.cta.h": "Jouw plan in dit rapport", "rp.cta.p": "Met Pro staat hier wat jij hebt ingevuld: elk bedrag doorgerekend, klaar om te bewaren, af te drukken of mee te nemen naar je adviseur."});

/* testversie 12: jaartabel uit het rekenspoor, verwijzing naar het eindrapport */ Object.assign(I18N.nl, {"sp.rap.h": "Het hele verloop, jaar voor jaar", "sp.rap.s": "In het Financieel eindrapport"});

/* testversie 12: het effect van een antwoord in woorden */ Object.assign(I18N.nl, {"tv12.hint": "Onder elk bedrag: wat dat antwoord je later per maand oplevert. Je keuze telt meteen mee in het bedrag bovenaan.", "tv12.inUp": "waarvan {v} door dit antwoord", "tv12.inDown": "dit antwoord kost {v}", "tv12.inZero": "dit antwoord verandert je bedrag niet", "tv12.more": "{v} meer per maand", "tv12.less": "{v} minder per maand", "tv12.same": "geen verschil"});

/* testversie 12, ronde 4: uitklapveld 'Wat doet dit antwoord?' */ Object.assign(I18N.nl, {"xp.sum": "Wat doet dit antwoord?", "xp.lg.w": "Werken en sparen", "xp.lg.g": "Alleen uit je pot", "xp.lg.a": "{sp} en je pot", "xp.stop.why": "Hoe eerder je stopt, hoe korter je spaart en hoe langer je geld mee moet.", "xp.stop.sum": "Je spaart nog {w} jaar. Daarna moet je geld {r} jaar mee.", "xp.stop.gap": "De eerste {g} jaar daarvan krijg je nog geen {sp}. Die jaren betaal je helemaal uit je pot. Dat drukt je maandbedrag het meest.", "xp.stop.nogap": "Je {sp} gaat in zodra je stopt. Je pot vult alleen aan.", "xp.stop.up": "Ten opzichte van stoppen op {a} jaar levert dit {v} per maand op.", "xp.stop.down": "Ten opzichte van stoppen op {a} jaar kost dit {v} per maand.", "xp.pers.why": "Samen krijg je twee keer {sp}. Per persoon is dat minder dan wanneer je alleen bent.", "xp.pers.sum": "Alleen: {one} per maand. Samen: 2 × {two} = {tot} per maand.", "xp.pers.share": "Je doel, je spaargeld en wat je opzij legt gelden bij samen voor jullie tweeën.", "xp.sex.why": "Vrouwen worden gemiddeld ouder dan mannen. Daarom rekent de app met een andere eindleeftijd: je geld moet korter of langer mee. Met inkomen heeft het niets te maken.", "xp.sex.sum": "Nu rekent de app tot {e} jaar. Vanaf het moment dat je stopt moet je geld {r} jaar mee.", "xp.sex.own": "Je hebt zelf een eindleeftijd gekozen: {e} jaar. Dit antwoord verandert die niet."});

/* testversie 12, ronde 4b: uitklapveld korter */ Object.assign(I18N.nl, {"xp.sex.why": "Vrouwen worden gemiddeld ouder dan mannen. Je geld moet dan langer mee. Met inkomen heeft het niets te maken.", "xp.sex.sum": "De app rekent nu tot {e} jaar.", "xp.stop.nogap": "Je {sp} gaat in zodra je stopt.", "xp.stop.gap": "De eerste {g} jaar krijg je nog geen {sp}. Die betaal je helemaal uit je pot. Dat drukt je maandbedrag het meest.", "xp.pers.why": "Samen krijg je twee keer {sp}. Per persoon is dat minder dan alleen."});

/* testversie 12: schuld die klaar is voor je stopt */ Object.assign(I18N.nl, {"debt.done": "Deze schuld is afbetaald voordat je op {a} jaar stopt met werken. De maandlast betaal je tot dan uit je inkomen en raakt je bedrag voor later niet."});

/* testversie 12, ronde 5: rapport als document */ Object.assign(I18N.nl, {"rp.pg": "Pagina {n} van {m}", "rp.you": "Jouw bedrag", "rp.life.h": "Je levenslijn", "rp.life.l": "Zo is je leven in dit plan verdeeld.", "rp.fan.l": "De lijn is de middelste uitkomst. De lichte band laat zien hoe het kan lopen in slechte en in goede beursjaren.", "rp.neg": "Een regel met een min verlaagt je maandbedrag, bijvoorbeeld eerder stoppen of een schuld.", "rp.read": "Alle bedragen zijn per maand en in geld van nu, tenzij er iets anders bij staat."});

/* testversie 12 (Paul, 26 dec): Pro-prijs terug naar live (14,99 eenmalig) */ Object.assign(I18N.nl, {"tv.pro.once":"Eenmalig, geen abonnement.","tv.soft.cta":"Bekijk Pro · {p} eenmalig"});
/* testversie 12 (Paul, 26 dec): Pro-knop in het voorbeeldrapport zonder prijs op de knop */ Object.assign(I18N.nl, {"rp.cta.h": "Dit rapport, met jouw cijfers", "rp.cta.p": "Wat je hebt ingevuld, doorgerekend tot één document. Om te bewaren, af te drukken of mee te nemen naar je adviseur.", "rp.cta.btn": "Bekijk wat er in Pro zit", "rp.cta.price": "{p} eenmalig, geen abonnement."});
/* versie 31 (26 dec): schuld klaar voor je stopt; Wat is er nieuw */ Object.assign(I18N.nl, {"debt.done": "Deze schuld is afbetaald voordat je op {a} jaar stopt met werken. De maandlast betaal je tot dan uit je inkomen en raakt je bedrag voor later niet.", "rel.31.v": "Versie 31 · december 2026", "rel.31.f1": "Een schuld die is afbetaald voordat je stopt met werken, maakte je bedrag voor later te hoog. Dat is hersteld; je uitkomst kan daardoor lager zijn.", "rel.31.f2": "Het woord 'bron' bij een getal opent nu de bron."});
/* versie 32 (26 dec): testversie 12 live; Wat is er nieuw */ Object.assign(I18N.nl, {"sp.why2": "Met alleen het gemiddelde rendement kwam het hoger uit: {v} per maand. Het verschil is je buffer voor slechte jaren.", "rel.32.v": "Versie 32 · december 2026", "rel.32.n1": "Onder je bedrag staat nu “Hoe komt dit bedrag tot stand?”. Je ziet stap voor stap wat AOW, pensioen, spaargeld en belasting doen.", "rel.32.n2": "Verander je een antwoord, dan zie je het verschil even achter je bedrag staan voordat het erbij optelt.", "rel.32.n3": "Bij stopleeftijd, alleen of samen en geslacht klap je “Wat doet dit antwoord?” uit, met een levenslijn.", "rel.32.n4": "Het startscherm heeft twee groepen: 18 tot 34 jaar en 35 jaar en ouder.", "rel.32.n5": "Nieuw: het Financieel eindrapport. Je bekijkt een voorbeeld; je eigen rapport hoort bij Pro.", "rel.32.n6": "Het Overzicht is rustiger en de knop om de app te installeren valt beter op."});
/* versie 33 (26 dec): seizoenstint */ Object.assign(I18N.nl, {"rel.33.v": "Versie 33 · december 2026", "rel.33.n1": "Rond de feestdagen krijgt de app een kersttint, en op 31 december een oud-en-nieuwtint. Vanaf 1 januari ziet alles er weer gewoon uit."});
/* versie 34 (26 dec): dankwoord bovenaan in Wat is er nieuw */ Object.assign(I18N.nl, {"rel.34.v": "Versie 34 · december 2026", "rel.34.sk": "Met grote dank aan", "rel.34.sn": "Richard, Lars en Jasper", "rel.34.st": "Voor het delen van hun feedback. Daarmee hebben ze bijgedragen aan financieel inzicht voor alle gebruikers.", "rel.34.h": "Wat nu beter is", "rel.34.n1": "Onder je bedrag staat nu “Hoe komt dit bedrag tot stand?”. Je ziet stap voor stap wat AOW, pensioen, spaargeld en belasting doen.", "rel.34.n2": "Verander je een antwoord, dan zie je het verschil even achter je bedrag staan voordat het erbij optelt.", "rel.34.n3": "Bij stopleeftijd, alleen of samen en geslacht klap je “Wat doet dit antwoord?” uit, met een levenslijn.", "rel.34.n4": "Het startscherm heeft twee groepen: 18 tot 34 jaar en 35 jaar en ouder.", "rel.34.n5": "Nieuw: het Financieel eindrapport. Je bekijkt een voorbeeld; je eigen rapport hoort bij Pro.", "rel.34.n6": "Het Overzicht is rustiger en de knop om de app te installeren valt beter op.", "rel.34.n7": "Rond de feestdagen krijgt de app een kersttint, en op 31 december een oud-en-nieuwtint. Vanaf 1 januari ziet alles er weer gewoon uit."});
Object.assign(I18N.nl, {"rel.34.st": "Voor hun bijdrage aan nóg beter financieel inzicht voor alle gebruikers."});
/* versie 34: lijst herschreven vanuit het nut voor de gebruiker; feestdagen eruit (Paul, 26 dec) */ Object.assign(I18N.nl, {"rel.34.n1": "Zie hoe je bedrag is opgebouwd. Tik onder je bedrag op “Hoe komt dit bedrag tot stand?”.", "rel.34.n2": "Zie meteen wat een antwoord doet: het verschil telt zichtbaar op bij je bedrag.", "rel.34.n3": "Begrijp waarom een antwoord uitmaakt. Klap “Wat doet dit antwoord?” uit bij stopleeftijd, alleen of samen en geslacht.", "rel.34.n4": "Begin sneller: kies 18–34 jaar of 35 jaar en ouder en je krijgt de vragen die bij je passen.", "rel.34.n5": "Tik op een grafiek op het Overzicht en je ziet wat erachter zit.", "rel.34.n6": "Controleer de cijfers zelf: tik bij een stap op “bron” en je komt bij de bron uit.", "rel.34.n7": "Bekijk je plan als één document. Het Financieel eindrapport kun je bewaren, afdrukken of meenemen naar je adviseur.", "rel.34.n8": "Vind sneller wat ertoe doet op een rustiger Overzicht, en zet de app met de knop rechtsboven op je telefoon."});
Object.assign(I18N.nl, {"rel.34.n7": "Nieuw: het Financieel eindrapport. Je plan als één document, om te bewaren, af te drukken of mee te nemen naar je adviseur. Bekijk het voorbeeld."});
Object.assign(I18N.nl, {"rel.34.n7": "Nieuw: het Financieel eindrapport. Je plan als één document, om te bewaren, af te drukken of mee te nemen naar je adviseur."});
/* versie 35 (26 dec): plan delen met je partner naast het Financieel eindrapport; flits verholpen */ Object.assign(I18N.nl, {"sh.h": "Deel of bewaar je plan", "sh.sub": "Samen verder rekenen, of je plan als document.", "sh.plan": "Deel je plan met je partner", "sh.link": "Deel je plan met je partner", "sh.linkS": "Kopieer een link. Je partner opent de app met jouw cijfers erin en kan zelf verder rekenen. De link bevat je cijfers.", "sh.print": "Financieel eindrapport", "sh.printS": "Je plan als document, om af te drukken, als pdf te bewaren of te delen.", "rel.35.v": "Versie 35 · december 2026", "rel.35.n1": "Reken samen verder: deel je plan met je partner via een link. Je partner opent de app met jouw cijfers erin en kan er zelf mee verder.", "rel.35.n2": "Wil je iets om af te drukken, als pdf te bewaren of door te sturen? Daarvoor is het Financieel eindrapport: je plan als document.", "rel.35.f1": "Na de basisvragen flitste het Overzicht kort in beeld als je je uitkomst scherper ging maken. Dat is verholpen."});
/* versie 34, samengevoegd (Paul, 26 dec): kort en vanuit het voordeel voor de gebruiker */ Object.assign(I18N.nl, {"rel.34.n1": "Zie stap voor stap hoe je bedrag is opgebouwd.", "rel.34.n2": "Zie meteen wat elk antwoord met je bedrag doet.", "rel.34.n3": "Begrijp waarom een antwoord uitmaakt, met uitleg bij de vraag.", "rel.34.n4": "Begin sneller, met vragen die bij je leeftijd passen.", "rel.34.n5": "Tik op een grafiek en zie wat erachter zit.", "rel.34.n6": "Controleer de cijfers zelf: tik op “bron”.", "rel.34.n7": "Reken samen verder: deel je plan met je partner via een link.", "rel.34.n8": "Neem je plan mee als Financieel eindrapport: afdrukken, bewaren als pdf of delen.", "rel.34.n9": "Vind sneller wat ertoe doet op een rustiger Overzicht.", "rel.34.f1": "Je bedrag is hetzelfde na herladen en bij je partner via de link.", "rel.34.f2": "Na de basisvragen ga je zonder haperen door naar je scherpere uitkomst."});
/* Paul, 26 dec: herstelde fouten heten in Wat is er nieuw alleen bugfixes */ Object.assign(I18N.nl, {"rel.bug": "En verder: bugfixes."});
/* 1 januari 2027: wat er nog af gaat, in Hoe komt dit bedrag tot stand */ Object.assign(I18N.nl, {"le.vanaf": "{v} vanaf {a}", "le.tot": "{v} tot {a}", "le.klaar": "{v}, klaar op {a}", "le.opje": "{v} op je {a}e", "le.inbud": "{v} tot {a}, zit in je maandbudget", "le.huis": "Hypotheek", "le.lening": "Lening", "le.eraf": "Wat er nog af gaat"});
/* 1 januari 2027: de uitleg bij de rekenkeuze klopt weer met de vaste uitkomst */ Object.assign(I18N.nl, {"w.autoPicked": "hier rekent de app mee", "pf.autoOp": "De app rekent nu met {pf}: bij jouw invoer geeft die mix het hoogste bedrag dat in 9 van de 10 gevallen lukt. De kans op je doel is dan {p}. Een andere mix kan meer kans geven op een hoog doel, met grotere schommelingen. Dit is een rekenkeuze en geen beleggingsadvies. Je kunt zelf een andere mix kiezen."});
