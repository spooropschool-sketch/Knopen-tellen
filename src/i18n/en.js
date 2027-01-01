/* Knopenteller: alle teksten in het Engels. Elke taal heeft een eigen bestand met dezelfde sleutels;
   latere Object.assign-regels vullen aan of overschrijven. De build controleert dat geen sleutel ontbreekt. */
var I18N = self.I18N || {};
I18N.en = {
  'brand': 'Button Counter',
  'brand.aria': 'Button Counter, go to the overview', 'nav.aria': 'Pages', 'lang.label': 'Language',
  'tab.overview': 'Overview', 'tab.input': 'Fine-tune', 'tab.insight': 'Insights', 'tab.about': 'About',
  'alt.pouch': 'A hand stacking pastel buttons next to an open leather pouch', 'alt.notebook': 'An open notebook beside buttons laid out like a small bar chart',
  'alt.bowls': 'Buttons sorted by colour in small bowls', 'alt.stacks': 'Buttons in a brass balance scale, weighing one choice against another', 'alt.path': 'A winding path of buttons towards a sunny horizon',
  'ov.h': 'Where do you stand?',
  'ov.subEmpty': 'Enter your age and what you want to spend per month under Quick estimate below.',
  'ov.subCap': 'Savings {c},', 'ov.subNoCap': 'No savings entered yet: the overview uses {c}, the amount that works out with a 90% chance,',
  'ov.subRest': '{b} a month to spend, {r}. All amounts in today’s money.',
  'q.eyebrow': 'Quick estimate', 'q.h': 'What do you need?', 'q.h_2': 'What do you both need?',
  'q.sub': 'Pick your country, enter your age and what you want to spend per month. Button Counter fills in the rest: your state pension age, average life expectancy and a pot that may be empty at the end.',
  'q.capital': 'Savings and investments you have now', 'q.optional': '(optional)', 'q.budgetPh': 'for example 2500',
  'q.ageYou': 'Your age', 'q.ageOf': 'Age of {n}', 'q.spYou': 'Your expected {sp}, per month', 'q.spOf': 'Expected {sp} for {n}, per month',
  'q.spHint': '{InCountry} the {sp} depends on your work history. Enter what you expect (see {site}). Left empty, Button Counter counts without it.',
  'f.country': 'Country you live in', 'f.persons': 'For how many people?', 'p.one': '1 person', 'p.two': '2 people',
  'p.you': 'You', 'p.partner': 'Partner', 'p.partnerAsk': 'your partner', 'p.n1': '<span class="n1"></span>', 'p.n2': '<span class="n2"></span>',
  'f.sex': 'Sex', 'sex.m': 'Man', 'sex.f': 'Woman', 'sex.man': 'man', 'sex.woman': 'woman', 'sex.person': 'person',
  'f.name': 'Name', 'f.name1': 'Your name', 'f.name2': 'Partner’s name', 'ctry.other': 'Other country',
  'u.years': 'years', 'u.cur': '{cur}', 'u.netMonth': '{cur} net per month', 'u.workMonth': '{cur} per month until 67', 'u.pct': '%', 'u.pctCap': '% of savings', 'u.perPersonYear': '{cur} per person per year',
  'ageYM': '{y} yrs {m} mo',
  'spName': 'state pension', 'spName.NL': 'AOW (state pension)', 'spName.GB': 'State Pension', 'spName.US': 'Social Security',
  'tag.bron': 'source', 'tag.aanname': 'assumption', 'tag.zelf': 'fill in yourself',
  'key.bron': 'official source online, checked when this app was built', 'key.aanname': 'default value, check whether it suits you', 'key.zelf': 'details you know or need to look up',
  'g.key': 'Mark at 75%: tight · mark at 90%: comfortable', 'g.lbl': 'chance of success',
  'g.empty': 'Each button stands for one possible future. Once you fill things in, you’ll see how many turn out well.',
  'g.text': 'In {n} of the 20 buttons your money lasts {r}. Each button stands for one possible future.',
  'w.success': 'Chance of success', 'w.sp': 'State pension', 'w.pension': 'Pension', 'w.work': 'Side income', 'w.fromCap': 'From savings', 'w.spendLine': 'Monthly budget',
  'w.and': ' and ', 'w.now': 'Now', 'w.picked': 'chosen', 'w.autoPicked': 'picked automatically',
  'ref.one': 'until you are {a}', 'ref.two': 'until {n} is {a}',
  'v.empty': 'Not filled in yet', 'v.emptyText': 'Once you enter what you want to spend per month, you’ll see the chance that your savings last.',
  'v.good': 'Comfortable', 'v.warn': 'Tight', 'v.risky': 'Risky', 'v.bad': 'Not feasible',
  'v.ok': 'With {c} and {b} a month to spend, your money lasts {r}. At the end {e} is left.',
  'v.shortOne': 'Your savings run out around age {a}. You are {g} short in starting capital, or your monthly budget needs to come down to {mb}.',
  'v.shortTwo': 'Your savings run out around the time {n} turns {a}. You are {g} short in starting capital, or your monthly budget needs to come down to {mb}.',
  'v.pf': 'Portfolio: {pf}', 'v.work': 'Side income {w} a month until 67', 'v.sim': 'Chance of success with varying returns ({pf}): {p}.',
  'k.end': 'Savings left at the end age', 'k.endS': 'with average returns, in today’s money', 'k.need': 'Starting capital needed', 'k.needS': 'for {b} a month',
  'k.bufOrShort': 'Buffer or shortfall', 'k.buffer': 'Buffer', 'k.short': 'Shortfall', 'k.bufS': '{p} above the minimum', 'k.shortS': '{p} below the minimum',
  'k.max': 'Maximum monthly budget', 'k.maxS': 'with {c} ({d} a month vs. now)', 'k.wr': 'Withdrawal at the start (year 1)', 'k.wrS': 'of your savings per year, {m} a month', 'k.tax': 'Tax in year 1',
  'fan.h': 'How your savings develop', 'fan.view': 'View', 'fan.nominal': 'Nominal', 'fan.real': 'Real', 'fan.zoomIn': 'Zoom in', 'fan.zoomOut': 'Zoom out',
  'fan.lg.mid': 'Middle', 'fan.lg.likely': 'Likely (middle 50%)', 'fan.lg.less': 'Less likely (80%)', 'fan.lg.rare': 'Rare (95%)', 'fan.lg.spAge': 'State pension age',
  'fan.empty': 'Once you enter what you want to spend per month, you’ll see how your savings could develop in good and bad years.',
  'fan.subEmpty': 'How your savings could develop with varying returns.', 'fan.wr': 'Withdrawal per month in year 1', 'fan.wrS': 'Withdrawal per month in year 1 ({p} of savings per year)',
  'fan.assump': 'Portfolio assumptions', 'fan.assumpLater': 'shown once filled in', 'fan.aria': 'Range of your savings by age',
  'fan.zero': 'Chance it has run out', 'fan.mix': '{a}% equities, {b}% bonds, {c}% cash', 'fan.costs': '{p} costs per year',
  'fan.sub': 'How your savings could develop as returns vary, with the “{pf}” portfolio, {n} simulations. Each year the withdrawal comes out first, then tax. The darker the band, the more likely. Tap or hover over the chart for figures.',
  'fan.noteNom': 'Nominal: amounts as they will show on the account at that time, with {p} inflation per year.', 'fan.noteReal': 'Real: in today’s money, so amounts stay comparable over the years.',
  'fl.0': 'Very good (1 in 40)', 'fl.1': 'Good (1 in 10)', 'fl.2': 'Above middle (1 in 4)', 'fl.3': 'Middle', 'fl.4': 'Below middle (1 in 4)', 'fl.5': 'Bad (1 in 10)', 'fl.6': 'Very bad (1 in 40)',
  'tbl.summary': 'Show per year as a table', 'tbl.note': 'Age of {who}. Savings with average returns. Withdrawal per month: what still comes out of savings after state pension and pension; a minus means money is left over.',
  'tbl.age': 'Age', 'tbl.cap': 'Savings', 'tbl.min': 'Minimum needed', 'tbl.draw': 'Withdrawal / mo', 'tbl.tax': 'Tax / yr',
  'flow.h': 'What you want to spend per month and where it comes from',
  'flow.sub': 'Per year, in today’s money: the part from state pension, pension and work and the part that comes from savings. Tap or hover over a bar for figures.',
  'flow.empty': 'Once you enter what you want to spend per month, you’ll see per year which part comes from state pension, pension and work and which part from savings.',
  'flow.aria': 'Monthly budget per year, split into state pension, pension, side income and savings', 'flow.over': 'Left over above the budget',
  'next.h': 'More insight', 'next.pf': 'Compare portfolios', 'next.pfS': 'Savings, defensive, balanced and aggressive side by side', 'next.ld': 'A different monthly budget', 'next.ldS': 'What a bit more or less per month takes', 'next.kp': 'Purchasing power by country', 'next.kpS': 'What your budget is worth elsewhere',
  'in.h': 'Five small buttons', 'in.sub': 'Everything recalculates instantly and is stored only in this browser.', 'in.steps': 'Steps', 'stepOf': 'Step {n} of {m}',
  'st1.t': 'Who', 'st1.h': 'Who are you?', 'st1.h_2': 'Who are you both?', 'st1.s': 'Country and number of people first. Names are optional; they make charts and texts more personal and stay in this browser.',
  'h.country': 'Sets currency, state pension rules, tax on investments and life expectancy. You can still change everything yourself.',
  'h.persons': 'With two people, Button Counter counts two state pensions and pensions and the tax allowances for two.',
  'h.sex': 'For life expectancy, which the app uses as the end age.',
  'st2.t': 'Savings and budget', 'st2.h': 'Savings and monthly budget', 'st2.s': 'What there is now and what goes out per month, net.',
  'st3.t': 'Pensions', 'st3.h': 'State pension and pension', 'st3.s': 'Income that comes in later. Switch off what does not apply.',
  'f.spOn': 'Entitled to {sp}', 'f.penOn': 'Has built up a workplace or private pension', 'b.spAuto': 'Set state pension age and amount back to automatic',
  'st4.t': 'Choices', 'st4.h': 'Choices', 'st4.s': 'How your savings are invested, how they are taxed and how long they need to last.',
  'f.portfolio': 'Portfolio (investment mix)', 'pf.auto': 'Automatic', 'pf.def': 'Defensive', 'pf.mid': 'Balanced', 'pf.agg': 'Aggressive',
  'f.box3': 'Box 3 (Dutch tax on wealth)', 'b3.o1': 'Weighted', 'b3.o2': 'Now (2026)', 'b3.o3': 'Bad (2027)', 'b3.o0': 'Off',
  'f.tax': 'Tax on investment returns', 'b.taxReset': 'Back to the {country} default',
  'f.runUntil': 'Run until the end age of', 'h.runUntil': 'The scenario runs until that partner reaches the end age below.',
  'b.auto': 'Set state pension age and end age back to automatic',
  'st5.t': 'Assumptions', 'st5.h': 'Other assumptions', 'st5.s': 'Default values. Keep them or change them.',
  'f.cur': 'Currency', 'h.cur': 'Only changes how amounts are shown; nothing is converted.', 'mk.summary': 'Market assumptions and sources', 'b.resetAll': 'Reset all numbers to the start values',
  'f.startkapitaal': 'Starting capital', 'h.startkapitaal': 'Savings you have now to live on: savings accounts and investments together.',
  'f.budget': 'What do you want to spend per month?', 'h.budget': 'The goal: net per month, everything included. Housing, groceries, travel and a reserve for the unexpected. Button Counter works out whether that is feasible and where the money comes from.',
  'f.werk': 'Side income, net per month', 'h.werk': 'Optional. Net per month until 67 (with two people, as long as one of you is under 67).',
  'f.leeftijdPaul': 'Age now', 'h.leeftijdPaul': 'Your age today, in whole years.', 'f.leeftijdDiana': 'Age now', 'h.leeftijdDiana': 'Age today, in whole years.',
  'f.spAge': '{sp} age', 'h.spAge': 'Calculated from your age and country. Change it if you know your own date.',
  'f.spAmt': '{Sp}, net per month', 'h.spAmt': 'Per person. Filled in automatically where the amount is fixed; otherwise use your own statement.',
  'f.penAmt': 'Pension, net per month', 'h.penAmt': 'Workplace or private pension, without the state pension. Statement amounts are treated as today’s money.',
  'f.penAge': 'Pension starts at age', 'h.penAge': 'Start age according to your pension statement.',
  'f.eindleeftijd': 'Age at which savings may be used up', 'h.eindleeftijd': 'Automatically the average life expectancy for your age and sex. Half of people live longer: choose a higher age for more margin.',
  'f.restkapitaal': 'Capital you want left at that age', 'h.restkapitaal': 'Zero means the savings may be used up.',
  'f.inflatie': 'Inflation per year', 'h.inflatie': 'Default 2.4%, based on the long-term average.',
  'f.kosten': 'Investment costs per year', 'h.kosten': 'Fund and platform costs. Enter the costs of your own investments. Tax is not included here.',
  'f.taxRate': 'Tax rate on returns', 'h.taxRate': 'Applied each year to the return above the allowance. Losses are not offset.',
  'f.taxAllow': 'Tax-free allowance', 'h.taxAllow': 'Return per person per year that stays untaxed.',
  'tax.none': 'no tax on returns', 'tax.label': '{r}% tax on returns',
  'b3.label.0': 'box 3 off', 'b3.label.1': 'box 3 weighted (75% towards bad)', 'b3.label.2': 'box 3 flat-rate 2026', 'b3.label.3': 'box 3 flat-rate 2027 proposal',
  'b3.both': 'for the two of you', 'b3.you': 'for you',
  'b3.h0': 'Box 3 is not included.', 'b3.h2': 'The current system: 36% on an assumed return of 6.00% on investments, {a} tax-free {who}.',
  'b3.h3': 'Worst case: the 2027 proposal stays in place. {b} tax-free {who}, 36% on an assumed return of 7.87%.',
  'b3.h1': 'A line between the three proposals, from favourable (tax on gains when selling) via the current flat rate (2026) to bad (the 2027 proposal stays). This scenario sits 75% towards bad: {c} tax-free {who} and 36% on an assumed return of 7.31%.',
  'pf.autoHint': 'Chosen: {pf} (chance of success {p}). Automatic picks the portfolio with the highest chance of success for the current settings; within 1 percentage point, the one with the most left at the end wins.',
  'pf.mixHint': '{a}% equities, {b}% bonds, {c}% cash. Expected return {r} gross per year, swings of about {s} per year.',
  'le.src.NL': 'CBS 2024', 'le.src.eu': 'estimate based on Eurostat 2023', 'le.src.gb': 'estimate based on ONS 2021–23', 'le.src.us': 'estimate based on CDC 2023', 'le.src.xx': 'Dutch figures, CBS 2024',
  'adv.eyebrow': 'Advice', 'adv.h': 'This is what you need', 'adv.h_2': 'This is what you both need', 'adv.bigS': 'in savings from now, 90% chance it’s enough',
  'adv.p': 'To spend {b} a month {r}. With average returns the minimum is {min}. The best investment mix for this is {pf}.',
  'adv.spFrom': '{sp} from {a}, {amt} a month', 'adv.noSp': 'No {sp}', 'adv.pen': '{amt} pension a month', 'adv.noPen': 'no pension', 'adv.empty': 'The pot may be empty at the end.',
  'adv.basisOne': 'The end age {a} is the average life expectancy for a {s} aged {now} ({src}).', 'adv.basisTwo': 'The end age is the average life expectancy of whichever of you is expected to live longest ({src}).',
  'adv.basisOwn': 'You chose the end age of {a} yourself.', 'adv.long': 'If you live 5 years longer, to {a}, you need {c} for the same 90% chance.', 'adv.long_2': 'If it lasts 5 years longer, to {a}, you need {c} for the same 90% chance.',
  'adv.spMissing': 'Your {sp} is not included yet: in this country it depends on your work history. Enter the amount you expect above (see {site}) for a sharper answer.', 'adv.yourStatement': 'your pension statement',
  'adv.short': 'You have {h}: {p} of what you need. You still need {g}.', 'adv.enough': 'You have {h}: enough, with {g} to spare.',
  'adv.noCap': 'The overview below now uses {c}. Enter what you already have under “Savings and investments you have now” to see how much is still missing.',
  'kp.h': 'What your budget is worth by country', 'kp.sub': '{InCountry} your budget is the standard: 100% purchasing power. For each country you see how much purchasing power the same amount gives you there and what the same lifestyle costs.',
  'kp.std': 'your standard', 'kp.stdDet': 'Your budget is 100% purchasing power here.',
  'kp.need': 'For the lifestyle of {x} {inCountry} you need {n} a month here, {d} {more}', 'kp.less': 'less.', 'kp.more': 'more.',
  'kp.food': 'Food', 'kp.out': 'Eating out', 'kp.energy': 'Energy', 'kp.power': 'purchasing power', 'kp.all': 'Show all {n} countries',
  'kp.insight': 'Most for your money: {top}. In Southern Europe: {south}.',
  'kp.note': 'Source: Eurostat, price level of household consumption 2025 (published June 2026), EU = 100, {home} {v}. National averages: on the coast, in big cities and for rents of newcomers prices are often higher. Healthcare is not included.',
  'kp.noData': 'Eurostat price levels cover the EU and a few neighbours, but not your country. Choose a European country to compare purchasing power.',
  'kp.src': 'Source: Eurostat, price levels 2025.',
  'iz.h': 'What other choices mean', 'iz.sub': 'Background to the overview, now and in the longer run.', 'iz.empty': 'First enter what you want to spend per month under <a href="#overview">Overview</a>. The comparisons appear here after that.',
  'pf.h': 'How the portfolios behave', 'pf.sub': 'Same settings, only the investment mix differs. The chance of success comes from {n} simulations with varying returns. The scenario at the top uses the expected return of the chosen portfolio.',
  'pf.chance': 'chance your money lasts {r}', 'chip.good': 'comfortable', 'chip.warn': 'tight', 'chip.bad': 'risky',
  'pf.mix': 'Mix equities, bonds, cash', 'pf.ret': 'Expected return, gross', 'pf.sd': 'Swings per year', 'pf.need': 'Capital needed, average path', 'pf.endMid': 'Left at the end, middle', 'pf.endBad': 'Left at the end, 1 in 20 bad luck',
  'sh.2022': 'Crash like 2022 in year 1', 'sh.2008': 'Crash like 2008 in year 1', 'pf.emptyAt': 'runs out when {n} is {a}', 'pf.left': '{v} left', 'pf.below': '{v}, below the wanted remainder',
  'pf.tblH': 'Savings with the chosen portfolio ({pf}), in today’s money', 'pf.chanceCol': 'Chance',
  'q.bad20': '1 in 20 bad luck', 'q.low': 'Weak', 'q.mid': 'Middle', 'q.good': 'Good', 'q.good20': '1 in 20 good luck',
  'pf.note': 'Normally distributed returns and fixed inflation of {i}. Real crashes are more severe than such a distribution, so two crash years are added: a year like 2022 and like 2008, followed by the expected return. After costs and {tax}, without side income unless entered.',
  'mk.type': 'Type', 'mk.ret': 'Return, gross', 'mk.sd': 'Swings', 'mk.basis': 'Based on', 'a.eq': 'Global equities', 'a.bond': 'Bonds', 'a.cash': 'Cash and savings',
  'mk.b0': 'Invesco 6.0% (US dollar, 10 years). Consensus of 18 firms: US 6.3%, developed ex-US 7.3%. Vanguard: ex-US 3.9 to 5.9%, swings 18.9%.',
  'mk.b1': 'German 10-year yield 3.45% on 6 October 2026, plus a small premium for corporate bonds. Vanguard: swings 5.0 to 6.2%.',
  'mk.b2': 'ECB deposit rate 2.50% (29 October 2026). Vanguard: cash swings 1.1%.',
  'mk.corr': 'Correlation', 'mk.corrT': 'Equities and bonds move partly together (0.2); cash moves on its own. Own assumption.',
  'mk.cmp': 'For comparison', 'mk.cmpT': 'Amundi expects about 4.5% for euro investors at 6% swings and 6.4 to 6.9% at 12%. The mixes here are a little more cautious. The figures are euro-based; in other currencies treat them as an approximation.',
  'ld.h': 'Capital needed per monthly budget', 'ld.sub': 'Same assumptions, only the monthly budget differs. The middle row is the current amount.', 'ld.cap': 'Starting capital', 'ld.ok': 'feasible', 'ld.no': 'short',
  'mini.succ': 'chance of success', 'mini.need': 'Needed', 'mini.max': 'Max. per month',
  'pay.h': 'Time to take stock.<br><span>Time to move forward.</span>', 'pay.steps': '<span>Know where you stand.</span> <span>Discover what you can do.</span> <span>Decide where you want to go.</span>',
  'intro.q': 'Do you actually know…', 'intro.more': 'Read more',
  'intro.list': '<li>Where you stand financially?</li><li>How much room you have now and later?</li><li>How your savings could develop in the coming years?</li><li>Which financial choices are open to you?</li><li>What becomes possible if you choose differently?</li>',
  'about.h': 'The idea behind Button Counter',
  'about.body': '<p>Button Counter is a personal financial cockpit: it shows what you have, how much room that gives you now and later and how your savings could develop.</p><p>You explore scenarios, test choices and see what they mean for your future. Everything is in today’s money and stays in your own browser.</p><p>It is not only about what you have built up, but above all about what you can do with it.</p>',
  'about.intro': 'Show the introduction again', 'about.tour': 'Start the tour', 'about.ctryH': 'Your country in Button Counter',
  'about.disclaimer': 'Button Counter gives insight, not tax or investment advice. Country rules are simplified; check the official sources.',
  'fact.intro': 'What Button Counter assumes {inCountry}. You can change every number under Fine-tune.',
  'fact.cur': 'Currency', 'fact.sp': 'State pension', 'fact.spFlat': '{one} a month for a single person, {two} per person for a couple (net, full rate)', 'fact.spFlat1': '{one} a month per person (full rate)',
  'fact.spVar': 'depends on your work history; enter your own amount', 'fact.spAge': 'State pension age', 'fact.tax': 'Tax on investments', 'fact.le': 'Life expectancy',
  'fact.pli': 'Price level', 'fact.pliV': '{v} (EU = 100, 2025)', 'fact.pliNone': 'not in the Eurostat comparison', 'fact.check': 'Check your own figures',
  'src.h': 'Sources:', 'src.pli': 'Eurostat, price levels 2025', 'src.pli2': 'Eurostat price levels per category', 'src.le': 'Eurostat life expectancy 2023', 'src.cbs': 'CBS life table 2024 (lifetable.de)',
  'src.invesco': 'Invesco market assumptions 2026', 'src.vanguard': 'Vanguard market forecasts', 'src.amundi': 'Amundi market assumptions 2026', 'src.consensus': 'Consensus of 18 firms (Portfoliolab)',
  'src.box3': 'SRA, Dutch box 3 in 2026', 'src.ie': 'Ireland, Budget 2027 social protection', 'src.fr': 'France, retirement age after the suspension', 'src.uk': 'GOV.UK, new State Pension',
  'sup.text': 'Is Button Counter useful to you?', 'sup.btn': 'Buy me a coffee',
  'b.prev': 'Previous', 'b.next': 'Next', 'b.nextStep': 'Next: {s}', 'b.toOverview': 'See the overview', 'b.skip': 'Skip', 'b.showHow': 'Show me how it works', 'b.close': 'Close', 'b.start': 'Get started',
  'tour.1.h': 'Quick estimate', 'tour.1.p': 'Enter your country, age and what you want to spend per month. The app fills in the rest, such as your state pension and life expectancy and shows right away how much you need.',
  'tour.2.h': 'At a glance', 'tour.2.p': 'The chance your savings last until the age you choose. Each button stands for one possible future. It stays empty until you fill something in.',
  'tour.3.h': 'The key figures', 'tour.3.p': 'What is left at the end, the capital you need, your buffer or shortfall, the most you can spend per month and what you take out at the start.',
  'tour.4.h': 'Your money in the years ahead', 'tour.4.p': 'How your savings could develop in good and bad years. The middle line is the most likely path.',
  'tour.5.h': 'Where your monthly budget comes from', 'tour.5.p': 'Per year: the part from state pension, pension and work and the part that comes from your savings.',
  'tour.6.h': 'Go deeper', 'tour.6.p': 'Under Insights you compare portfolios, see what a different monthly budget takes and what your budget is worth in other countries.',
  'tour.7.h': 'About Button Counter', 'tour.7.p': 'The idea behind the app, the rules for your country and all sources. You can also restart this tour there.',
  'tour.8.h': 'Fine-tune', 'tour.8.p': 'Want it more precise? In five short steps you add pensions, side income and your own choices. Then play with the sliders.',
  'taxNote.NL': 'Box 3: tax on an assumed return on wealth above the tax-free allowance. Choose a scenario under Choices.',
  'taxNote.BE': 'From 2026 Belgium taxes capital gains on financial assets at 10%, with about €10,000 tax-free per person per year. Dividends and interest are taxed separately; this is an approximation.',
  'taxNote.DE': 'Abgeltungsteuer 25% plus solidarity surcharge (26.375%) on returns above the saver’s allowance of €1,000 per person. Church tax is not included. For equity funds 30% of the income is tax-free (Teilfreistellung), which brings the rate to about 18.5%.',
  'taxNote.FR': 'Flat tax (PFU) of 31.4% on investment income and gains from 2026. A PEA or assurance-vie can be cheaper after the holding period.',
  'taxNote.ES': 'Savings income is taxed at 19% to 30% depending on the amount; 21% is used as an average.',
  'taxNote.IT': '26% on investment income and gains (12.5% on government bonds).',
  'taxNote.PT': '28% on investment income and capital gains.',
  'taxNote.IE': '33% on gains and interest, with a €1,270 yearly exemption per person for gains. Funds and ETFs usually fall under a separate exit tax.',
  'taxNote.GB': 'Set to 0%: assumes your savings sit in ISAs and pensions. Outside those wrappers, dividends and gains above the allowances are taxed.',
  'taxNote.US': '15% as a rough rate for long-term gains and qualified dividends (0, 15 or 20%). Withdrawals from a 401(k) or traditional IRA are taxed as income instead.',
  'taxNote.XX': 'No tax preset. Enter the rate on investment returns that applies to you.',
  'spAgeNote.NL': 'AOW age by year of birth: fixed until 2031, after that linked to life expectancy. For you: {a}.',
  'spAgeNote.BE': 'Legal pension age 66 from 2025 and 67 from 2030. For you: {a}.',
  'spAgeNote.DE': 'Standard retirement age rising to 67 for those born from 1964. For you: {a}.',
  'spAgeNote.FR': 'Legal age after the 2026 suspension of the reform: from 62 years 9 months up to 64 for those born from 1969. A full pension may need more quarters. For you: {a}.',
  'spAgeNote.ES': '67, or 65 with a long contribution record. For you: {a}.',
  'spAgeNote.IT': '67 for the old-age pension, linked to life expectancy. For you: {a}.',
  'spAgeNote.PT': '66 years and 9 months in 2026, linked to life expectancy. For you: {a}.',
  'spAgeNote.IE': 'State Pension (Contributory) from 66. For you: {a}.',
  'spAgeNote.GB': '66, rising to 67 between 2026 and 2028 and to 68 later. For you: {a}.',
  'spAgeNote.US': 'Full retirement age 67 for those born in 1960 or later; claiming from 62 is possible with a reduction. For you: {a}.',
  'spAgeNote.XX': 'Set to 67 by default. Enter the age that applies to you. For you: {a}.',
  'in.default': 'in {country}', 'in.NL': 'in the Netherlands', 'in.GB': 'in the United Kingdom', 'in.US': 'in the United States', 'in.XX': 'in your country',
  'adv.spNoAmt': '{sp} from {a} (amount not entered yet)',
  'intro.welcome': 'Welcome · Welkom · Willkommen · Bienvenue · Bienvenido', 'intro.where': 'Where do you live?', 'intro.whereSub': 'Button Counter then sets the language, currency, pension rules and taxes for your country. You can change this at any time.', 'b.continue': 'Continue'
};

/* Service tone: Button Counter speaks as "we", to "you". Short, helpful, almost a conversation. */
Object.assign(I18N.en, {
  'intro.where': 'So, where do you live?', 'intro.country': 'Country', 'intro.lang': 'What language do you prefer?',
  'ov.subEmpty': 'Tell us your age and what you’d like to spend each month and we’ll show you where you stand.',
  'ov.subCap': 'You have {c}.', 'ov.subNoCap': 'You haven’t entered any savings yet, so we’re using {c}: the amount that works out with a 90% chance.',
  'ov.subRest': 'You’d like {b} a month to spend, {r}. All amounts are in today’s money.',
  'q.sub': 'Just tell us where you live, how old you are and what you’d like to spend each month. We’ll take care of the rest: your state pension age, average life expectancy and a pot that may be empty at the end.',
  'q.capital': 'How much have you saved or invested so far?',
  'q.ageYou': 'How old are you?', 'q.ageOf': 'How old is {n}?',
  'q.spYou': 'What {sp} do you expect each month?', 'q.spOf': 'What {sp} does {n} expect each month?',
  'q.spHint': '{InCountry} your {sp} depends on your working life, so we can’t fill it in for you. You’ll find your amount at {site}. Leave it empty and we’ll calculate without it.',
  'f.country': 'Where do you live?', 'f.persons': 'Are you planning for one or for two?', 'f.budget': 'What would you like to spend each month?',
  'f.werk': 'Any side income? Net per month', 'f.leeftijdPaul': 'How old are you?', 'f.leeftijdDiana': 'How old is your partner?',
  'h.country': 'We use this for your currency, state pension rules, tax on investments and life expectancy. You can still change every number yourself.',
  'h.persons': 'Planning for two? Then we count two state pensions, two pensions and the tax allowances for both of you.',
  'h.sex': 'We only ask so we can estimate life expectancy, which sets the end age.',
  'st1.s': 'Let’s start with the basics. Names are optional: they just make the charts feel more like yours and they stay in this browser.',
  'st2.s': 'What do you have now and what would you like to spend each month, net?',
  'st3.s': 'Income that starts later on. Switch off anything that doesn’t apply to you.',
  'st4.s': 'How your money is invested, how it’s taxed and how long it needs to last.',
  'st5.s': 'We’ve filled in sensible defaults. Keep them, or adjust them to your situation.',
  'in.sub': 'Everything updates as you type and nothing leaves this browser.',
  'h.startkapitaal': 'Everything you can live on: savings accounts and investments together.',
  'h.budget': 'Think net per month, everything included: housing, groceries, travel and something for the unexpected. We’ll work out whether it’s feasible and where the money comes from.',
  'h.werk': 'Optional. We count it until 67 (for two people, as long as one of you is under 67).',
  'h.leeftijdPaul': 'Your age today, in whole years.', 'h.leeftijdDiana': 'Their age today, in whole years.',
  'h.spAge': 'We’ve worked this out from your age and country. Know your exact date? Just change it.',
  'h.spAmt': 'Per person. Where the amount is fixed, we fill it in for you; otherwise take it from your own pension statement.',
  'h.penAmt': 'Workplace or private pension, without the state pension. We treat statement amounts as today’s money.',
  'h.penAge': 'The start age on your pension statement.',
  'h.eindleeftijd': 'We start from average life expectancy for your age and sex. Half of people live longer, so pick a higher age if you’d like more margin.',
  'h.restkapitaal': 'Would you like something left over? Enter it here. Zero means the money may run out exactly then.',
  'h.inflatie': 'We assume 2.4%, the long-term average. Expect something different? Adjust it here.',
  'h.kosten': 'Fund and platform costs. Enter what your own investments cost; we handle tax separately.',
  'h.taxRate': 'We apply this each year to returns above the allowance. Losses aren’t offset.',
  'h.taxAllow': 'The return per person per year that stays tax-free.',
  'h.cur': 'This only changes how amounts are shown; we don’t convert anything.',
  'h.runUntil': 'We keep calculating until this person reaches the end age below.',
  'key.bron': 'we checked this against an official online source', 'key.aanname': 'a sensible default; check whether it suits you', 'key.zelf': 'something only you know, or can look up',
  'g.empty': 'Each button is one possible future. Fill in the quick estimate and we’ll show you how many turn out well.',
  'g.text': 'In {n} of the 20 buttons your money lasts {r}. Each button is one possible future.',
  'v.emptyText': 'As soon as we know what you’d like to spend each month, we’ll show you the chance your money lasts.',
  'v.ok': 'With {c} and {b} a month to spend, your money lasts {r}. You’d still have {e} left at the end.',
  'v.shortOne': 'Your money runs out around age {a}. You’d need {g} more to start with, or a monthly budget of {mb}.',
  'v.shortTwo': 'Your money runs out around the time {n} turns {a}. You’d need {g} more to start with, or a monthly budget of {mb}.',
  'fan.empty': 'Tell us what you’d like to spend each month and we’ll show you how your savings could develop in good and bad years.',
  'fan.sub': 'This is how your savings could develop as returns go up and down, with the “{pf}” portfolio across {n} simulations. Each year we take out your withdrawal first, then tax. The darker the band, the more likely. Tap or hover for the figures.',
  'flow.sub': 'Per year, in today’s money: what comes from state pension, pension and work and what we take from your savings. Tap or hover over a bar for the figures.',
  'flow.empty': 'Tell us what you’d like to spend each month and we’ll show you, year by year, where that money comes from.',
  'tbl.note': 'Ages of {who}. Savings with average returns. Withdrawal per month is what still comes out of your savings after pensions; a minus means you have money to spare.',
  'iz.sub': 'Want to look a little further? Here you can see what other choices would mean.',
  'iz.empty': 'First tell us what you’d like to spend each month under <a href="#overview">Overview</a>; then we’ll show the comparisons here.',
  'pf.sub': 'Same settings, only the investment mix changes. We calculated the chance of success from {n} simulations with varying returns. The overview uses the expected return of your chosen portfolio.',
  'pf.autoHint': 'We picked {pf} for you (chance of success {p}): the portfolio with the best chance at your current settings. If two are within 1 point, we choose the one that leaves you the most.',
  'pf.note': 'We assume normally distributed returns and fixed inflation of {i}. Real crashes hit harder than that, so we’ve added two crash years: one like 2022 and one like 2008, followed by the expected return. After costs and {tax}, without side income unless you entered it.',
  'ld.sub': 'What if you spent a little more or less? Same assumptions, only the monthly budget changes. The middle row is what you’ve entered now.',
  'kp.sub': '{InCountry} your budget is the yardstick: 100% purchasing power. For each country, we show what the same amount buys there and what the same lifestyle would cost.',
  'kp.noData': 'Our price data covers the EU and a few neighbours, but not your country. Pick a European country to compare purchasing power.',
  'adv.bigS': 'in savings from now, with a 90% chance it’s enough',
  'adv.p': 'To spend {b} a month {r}, you need at least {min} with average returns. The investment mix that suits this best is {pf}.',
  'adv.spMissing': 'We haven’t counted your {sp} yet: {inCountry} it depends on your working life. Enter the amount you expect above (you’ll find it at {site}) and we’ll sharpen the answer.',
  'adv.short': 'You have {h}: {p} of what you need. You’re {g} short.', 'adv.enough': 'You have {h}: that’s enough, with {g} to spare.',
  'adv.noCap': 'For now the overview uses {c}. Enter what you already have under “How much have you saved or invested so far?” and we’ll show you what’s still missing.',
  'tour.1.p': 'Start here. Tell us your country, age and monthly budget; we’ll fill in the rest, like your state pension and life expectancy and show right away what you need.',
  'tour.2.p': 'This is the chance your money lasts until the age you’ve chosen. Each button is one possible future. It stays empty until you fill something in.',
  'tour.3.p': 'The key figures at a glance: what’s left at the end, what you need, your buffer or shortfall, the most you can spend each month and what you take out at the start.',
  'tour.4.p': 'How your savings could develop in good and bad years. The middle line is the most likely path.',
  'tour.5.p': 'Year by year: what comes from pensions and work and what comes from your savings.',
  'tour.6.p': 'Want to dig deeper? Under Insights you can compare portfolios, try a different monthly budget and see what your money is worth abroad.',
  'tour.7.p': 'Here you’ll find the idea behind Button Counter, the rules for your country and all our sources. You can restart this tour from here too.',
  'tour.8.p': 'Want it more precise? In five short steps you can add pensions, side income and your own choices. Then just play with the sliders.',
  'about.lead': '<p>Button Counter is your personal financial cockpit. It shows you what you have, how much room that gives you now and later and how your savings could develop.</p>',
  'about.body': '<p class="ab-lead">Button Counter began as a personal project. I didn’t only want to know where I stood, but also what I could do to get where I wanted to be.</p><p>So I started calculating. I laid out my own situation and changed one thing at a time.</p><p class="ab-ifs"><span>What if I put in more?</span><span>What if I keep working for longer?</span><span>What if I invest differently?</span></p><p>After every change, I saw what it did. That showed me which strategy suits me best, not only to work out where I wanted to end up, but also to get there.</p><p class="ab-turn">I want to give you that same insight.</p><p>So my own calculations became an app for anyone with the same question. Whether you’re just starting out, in the middle of building up, or retirement is already in sight: you enter your own situation and try out what makes the difference.</p><p>And because it’s your money, everything stays in your own browser.</p><p class="ab-close">Because it isn’t only about what you build up, but above all about what you can do with it.</p>',
  'fact.intro': 'This is what we assume {inCountry}. You can change every number under Fine-tune.',
  'about.disclaimer': 'Button Counter gives you insight, not tax or investment advice. We’ve simplified the rules per country, so do check the official sources.',
  'sup.text': 'Does Button Counter help you?',
  'sup.after': 'Did this help? A tip or a coffee is always welcome.'
});
Object.assign(I18N.en, {
  "fb.send": "Send", "fb.sending": "Sending…", "fb.sent": "Thank you! Your tip has been sent.", "fb.fail": "Sending failed. Check your connection and try again.", "fb.fallback": "Still not working? Open the form yourself", "fb.mail": "Email instead", "fb.sub": "Pick a topic and tell us what you noticed.", "fb.privacy": "Nothing is sent until you press Send. Your tip reaches us directly.",   'fb.ctry': 'Country', 'fb.persons': 'People',
  "fb.line": "Got a tip or an addition? We’d love to hear it.", "fb.btn": "Share a tip", "fb.aboutH": "Help make Button Counter better", "fb.aboutP": "Missing a rule for your country, spotted an error, or have an idea? Tell us. Every tip helps us keep Button Counter right for everyone.", "fb.h": "What can we do better?", "fb.topic": "What is it about?", "fb.cat": "Topic", "fb.section": "Section", "fb.cat.data": "A figure or source is off", "fb.cat.country": "Rules for my country", "fb.cat.text": "Text or translation", "fb.cat.idea": "Idea or addition", "fb.cat.other": "Something else", "fb.msg": "Your tip or addition", "fb.ph.data": "Which figure and what should it be? A link to the source helps us a lot.", "fb.ph.country": "Which rule is missing or different where you live?", "fb.ph.text": "Which text and how would you put it?", "fb.ph.idea": "What would make Button Counter more useful for you?", "fb.ph.other": "Tell us what’s on your mind.", "fb.incl": "Add my numbers (ages, budget, savings) so you can see what I see", "fb.copy": "Copy text", "fb.after": "Your email app should open now with your message ready. Didn’t it? Copy the text and send it to {mail}.", "fb.copied": "Copied. Paste it into an email to {mail}.", "fb.empty": "Write a few words first, then you can send it.", "fb.direct": "Or email us directly:", "fb.spot": "Spot an error?",
  'src.sep': ': ', 'h.penAge': 'The start age on your pension statement. We assume it starts with your {sp}; change it if yours differs.', 'penName': 'workplace pension', 'w.sp': '{Sp}', 'w.pension': '{Pen}',
  'st3.h': '{Sp} and {pen}', 'f.penOn': 'Has a {pen}', 'f.penAmt': '{Pen}, net per month',
  'h.penAmt': 'Enter it as a net monthly amount, without the {sp}. If yours is a pot rather than a monthly amount, add it to your savings instead.',
  'adv.pen': '{amt} {pen} a month', 'adv.noPen': 'no {pen}',
  'srcT.le': 'Life expectancy', 'srcT.tax': 'Tax', 'srcT.mkt': 'Market outlook', 'srcT.pli': 'Price levels', 'src.checked': 'checked {d}',
  'penNote.NL': 'Most employees build up a pension through their employer or sector fund. You’ll find your amount at mijnpensioenoverzicht.nl.',
  'penNote.BE': 'Many employees build up a supplementary pension through their employer. mypension.be shows both your legal and your supplementary pension.',
  'penNote.DE': 'A company pension is common but not compulsory. Your yearly pension letter shows the statutory part; your employer or provider can tell you the rest.',
  'penNote.FR': 'Private-sector employees also build up a compulsory supplementary pension (Agirc-Arrco). info-retraite.fr shows both.',
  'penNote.ES': 'Workplace pension plans are uncommon; for most people the public pension is the main income, so it matters most to fill that in.',
  'penNote.IT': 'Employees can put their severance pay (TFR) into a pension fund. Your public pension estimate is on inps.it.',
  'penNote.PT': 'Workplace pension funds exist but aren’t widespread; many people save in a retirement plan (PPR). That is a pot: add it to your savings.',
  'penNote.IE': 'Many employees have an occupational pension and automatic enrolment (My Future Fund) started in 2026. Pots go under savings; fixed monthly amounts go here.',
  'penNote.GB': 'Most employees are automatically enrolled in a workplace pension. That is usually a pot: add it to your savings, unless you’ll receive a fixed monthly amount.',
  'penNote.US': 'A 401(k) or IRA is a pot, not a monthly amount: add it to your savings. Only enter a pension here if you’ll receive a fixed monthly amount.',
  'penNote.XX': 'Enter any pension you’ll receive as a fixed monthly amount. If it’s a pot, add it to your savings.'
});
Object.assign(I18N.en, {
 "intro.about": "<p class='ia-lead'>Button Counter is your personal financial cockpit.</p><p class='ia-show'>It shows you:</p><ul class='ia-list'><li>where you stand today, even if you’re just starting out</li><li>how much room that gives you now</li><li>how your income adds to the growth of your financial future</li></ul><div class='ia-sum'><h3>Your financial future is a sum with two sides</h3><div class='ia-sides'><div class='ia-side'><b>What goes in</b><span>What happens if you raise your income?</span><span>If you put in or pay off a bit more each month?</span><span>Or if you keep working longer, or a bit less?</span></div><div class='ia-side'><b>What you do with it</b><span>What happens if, for example, you invest more aggressively?</span></div></div><p>Adjust both sides and you get scenarios made for you. You see how your behaviour and effort play out later on.</p></div><p>You explore scenarios and work through choices, such as starting to save earlier or stopping work earlier. You see what they mean for your future. <b>Inflation is already taken into account.</b> So you see what you can really buy later on.</p><p class='ia-why'>I made Button Counter for myself. I didn’t only want to know where I stood, but also what I could do to get where I wanted to be. I want to give you that insight too.</p><p class='ia-close'>Because it isn’t only about what you build up, but above all about what you can do with it.</p><p class='ia-priv'><svg viewBox='0 0 24 24' width='18' height='18' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='5' y='11' width='14' height='9' rx='2'/><path d='M8 11V8a4 4 0 0 1 8 0v3'/></svg><span><b>Your data stays yours.</b> It stays on your own device, in your own browser.</span></p>",
 "intro.ask": "What are you curious about?",
 "intro.promise": "One honest answer to one question: is it enough? No sales pitch and every figure comes with its source.",
 "goal.bar": "Your question",
 "goal.sub": "Answer the questions below and your answer appears right away.",
 "goal.go": "Take me to my answer",
 "goal.change": "Ask something else",
 "goal.1.t": "Do I actually know what I have?",
 "goal.1.s": "Put it all in one place and see if it will be enough.",
 "goal.2.t": "What can I spend each month?",
 "goal.2.s": "An amount you can live on without worrying.",
 "goal.3.t": "What does one year earlier cost me?",
 "goal.3.s": "Or working less: try it and see what it changes.",
 "goal.4.t": "Where does my money go furthest?",
 "goal.4.s": "Compare what the same amount buys in other countries.",
 "goal.5.t": "I don’t know yet",
 "goal.5.s": "Just let me look around."
});
Object.assign(I18N.en, {
 "ov.subEmpty": "Based on your age and what you’d like to spend each month, we’ll show you where you stand.",
 "q.sub": "With your age and what you’d like to spend each month, we work out the rest: your state pension age, average life expectancy and a pot that may be empty at the end.",
 "f.country": "Which country are we calculating for?",
 "fan.empty": "Once you enter a monthly amount, we’ll show how your savings could develop in good and bad years.",
 "flow.empty": "With a monthly amount, we’ll show year by year where that money comes from.",
 "iz.empty": "First enter what you’d like to spend each month under <a href=\"#overview\">Overview</a>; the comparisons then appear here.",
 "tour.1.p": "Start here. With your country, age and monthly budget we fill in the rest, like your state pension and life expectancy and show right away what you need.",
 "intro.promise": "Is it enough? That’s what we work out, with no sales pitch and a source for every figure."
});
Object.assign(I18N.en, {
 "inst.btn": "Install app",
 "inst.h": "Put Button Counter on your phone",
 "inst.sub": "It opens full screen, works without internet and stays on your phone.",
 "inst.ios": "<li>Tap the share button in Safari.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>. Done.</li>",
 "inst.other": "Open your browser menu and choose <b>Install app</b> or <b>Add to home screen</b>. Do you see a bar with a cross at the top? Then first tap the three dots there and choose <b>Open in Chrome</b>, and install from there."
});
Object.assign(I18N.en, {
 "ov.start": "Start filling in",
 "ov.subEmpty": "Once you have entered your age and monthly budget, you will see here where you stand.",
 "g.empty": "Each button is a possible future. Once you have filled in the basics, you will see how many turn out well.",
 "tour.1.h": "Where you stand",
 "tour.1.p": "This shows at a glance where you stand. Once you have filled something in, the advice appears here too.",
 "st1.t": "Basics",
 "st2.t": "About you",
 "st2.h": "A little more about you",
 "st2.s": "Names make the charts and texts more personal. Side income counts until 67. Both are optional.",
 "goal.sub": "Fill in the steps below. Your answer updates as you go.",
 "ov.k.cap": "Savings",
 "ov.k.capAuto": "Not entered, this amount gives a 90% chance",
 "ov.k.bud": "Budget per month",
 "ov.k.end": "End age",
 "ov.k.endOf": "of {n}",
 "ov.k.today": "All amounts in today’s money.",
 "mini.need90": "Needed for 90% chance",
 "v.lead": "The chance of success is {l} ({p}).",
 "v.lvl.good": "high",
 "v.lvl.warn": "fair",
 "v.lvl.risky": "low",
 "v.lvl.bad": "very low",
 "v.risk": "If returns disappoint, the money runs out early in {f} of 100 cases.",
 "v.ok": "With average returns your money lasts {r}, with {c} and {b} a month to spend. You’d then still have {e} left at the end.",
 "fan.info": "Explain nominal and real",
 "fan.infoH": "Nominal or real?",
 "fan.infoNom": "Includes inflation ({p} a year). Amounts are what will show on the account at the time: they grow, but buy less.",
 "fan.infoReal": "Prices stay the same. Amounts are in today’s money, so you see what they can buy and can compare the years fairly.",
 "k.needOf": "of your {t}, at {b} a month",
 "k.bufSum": "{t} minus {n} needed: {p} above the minimum",
 "k.shortSum": "{t} minus {n} needed: {p} below the minimum",
 "mini.max90": "Max. per month for 90% chance",
 "k.max90": "Max. monthly budget (90% chance)",
 "pf.max": "Max. monthly budget, average path",
 "v.shortOne": "With average returns your money runs out around age {a}. For a 90% chance you’d need {g} more to start with, or a monthly budget of {mb} at most.",
 "v.shortTwo": "With average returns your money runs out around the time {n} turns {a}. For a 90% chance you’d need {g} more to start with, or a monthly budget of {mb} at most.",
 "mini.succWith": "chance of success with {c}",
 "adv.p": "With {c} you can spend {b} a month {r}. In 9 out of 10 cases the money lasts that long. The investment mix that suits this best is {pf}.",
 "priv.h": "Privacy",
 "vis.n": "{n} users",
 "priv.body": "<p><strong>Your data stays with you.</strong> What you enter (ages, amounts, choices) is stored only in your own browser on this device. It is not sent to Button Counter and nobody else can see it. If you clear your browser data, it is gone.</p><p><strong>No tracking.</strong> No advertising cookies are used and you are not followed. Visits are counted anonymously (the number of visits, pages and country, and how often features such as the notepad or sharing are used, never what you enter) with GoatCounter, without cookies and without personal data. The storage in your browser only makes the site work and remembers your input.</p><p><strong>What does run through others.</strong> The site is hosted on GitHub Pages, so GitHub sees technical data such as your IP address when the page loads. The form behind “Share a tip” is a Google Form: what you write there reaches the maker and possibly Google. Don’t enter anything there that you want to keep private. Links to sources lead to other websites with their own rules.</p><p><strong>Contact.</strong> What you send through “Share a tip” is used only to improve the site and is not kept longer than needed. Want something deleted, or have a question about this text? Send a message through “Share a tip”.</p>",
 "disc.h": "Disclaimer",
 "disc.body": "<p>Button Counter is a general calculation tool for information only. It is <strong>not</strong> financial, investment, tax, pension or legal advice, and no advice is given about your personal situation.</p><p>Results are estimates based on simplified rules and assumptions about returns, inflation and life expectancy. The future can differ from what is shown, and the rules per country may be incomplete or out of date. No rights can be derived from the results.</p><p>Use of this site is at your own risk. To the extent permitted by law, the maker accepts no liability for decisions made or damage suffered based on this site. Check official sources and consult an independent, licensed adviser before making important financial decisions.</p>",
 "slot.spin": "Spin",
 "slot.ok": "I’d like an answer to this question",
 "slot.hint": "Turn the wheel with your finger until your question is in the middle, then confirm.",
 "slot.pick": "Choose a question",
 "seo.title": "How long will your savings last? See your financial future | Button Counter",
 "seo.desc": "A tool for your financial future. Enter your age, savings and monthly budget and see the chance your money lasts, based on 4,000 simulations. For 11 countries, no account.",
 "faq.h": "Frequently asked questions",
 "faq.q1": "What is Button Counter?",
 "faq.a1": "<p>Button Counter gives you a view of your financial future: how long your savings will last and what changes when you adjust something. You enter your age, your savings and what you want to spend each month. Button Counter then shows the chance that your money lasts until your end age, based on 4,000 simulations of good and bad market years.</p>",
 "faq.q2": "How much savings do I need to stop working?",
 "faq.a2": "<p>That depends on your monthly budget, your age and the pension you will receive. Button Counter calculates the amount you need for a 90% chance that your money is enough. As a rough rule of thumb, people often need 25 to 30 times the yearly spending that their pensions do not cover.</p>",
 "faq.q3": "How is the chance of success calculated?",
 "faq.a3": "<p>Button Counter runs 4,000 simulations in which returns go up and down each year. It does this for four mixes (defensive, balanced, aggressive, and savings without investing), after costs, tax and inflation, so every amount is in today’s money. The chance of success is the share of simulations in which your money lasts until your end age. Two crash scenarios, one like 2008 and one like 2022, are shown separately.</p>",
 "faq.q4": "Which countries does Button Counter support?",
 "faq.a4": "<p>Button Counter has its own rules for the Netherlands, Belgium, Germany, France, Spain, Italy, Portugal, Ireland, the United Kingdom and the United States, plus a general setting for other countries. Each country has its own state pension, pension age and tax on investments. Button Counter also compares what your budget is worth in 31 European countries, based on Eurostat price levels.</p>",
 "faq.q5": "Is Button Counter free, and what happens to my data?",
 "faq.a5": "<p>Button Counter has no advertising and needs no account. Most of it is free and stays free; a few extended features are closed off on purpose as Pro. What you enter stays in your own browser on your own device and is not sent to Button Counter. Visits and the use of features are counted anonymously, without cookies.</p>",
 "faq.q6": "Is this financial advice?",
 "faq.a6": "<p>No. Button Counter is a general calculation tool that gives estimates based on simplified rules and assumptions. It does not give advice about your personal situation. Check official sources and consult an independent, licensed adviser before you make important financial decisions.</p>",
 "home.h1": "Your financial future, one button at a time.",
 "home.kick": "Financial perspective",
 "home.quick": "Your figures",
 "home.more": "Fine-tune everything",
 "pl.h": "Compare two plans",
 "pl.sub": "Save what you have filled in as plan A or B, change something and see the difference side by side.",
 "pl.now": "Now",
 "pl.a": "Plan A",
 "pl.b": "Plan B",
 "pl.save": "Save as {n}",
 "pl.load": "Load",
 "pl.clear": "Clear",
 "pl.empty": "Not saved yet",
 "pl.saved": "Saved as {n}",
 "pl.loaded": "{n} loaded",
 "pl.r.bud": "Monthly budget",
 "pl.r.cap": "Savings",
 "pl.r.end": "End age",
 "pl.r.succ": "Chance of success",
 "pl.r.c90": "Needed for 90% chance",
 "pl.r.max": "Max. monthly budget (90%)",
 "pl.r.ctry": "Country",
 "sh.btn": "Export",
 "sh.h": "Share or save your result",
 "sh.sub": "For your partner, your adviser or yourself later.",
 "sh.link": "Copy link",
 "sh.linkS": "The link contains the figures you entered. Anyone with the link can see them.",
 "sh.print": "Print or save as PDF",
 "sh.printS": "A tidy page with your result and the chart.",
 "sh.copy": "Copy summary",
 "sh.copyS": "A short text for a message or e-mail.",
 "sh.done": "Copied",
 "sh.fail": "Copying didn’t work. Select the text and copy it yourself.",
 "sh.empty": "Fill in your monthly budget first; then there is something to share.",
 "sh.loaded": "Plan loaded from the link.",
 "th.btn": "Theme", "th.auto": "Automatic", "th.light": "Light", "th.dark": "Dark",
 "calc": "Calculating…",
 "nav.plan": "Plan",
 "nav.compare": "Compare"
});

/* ===== v7: werk per partner, extra potten, overzicht en gesplitste knop ===== */
Object.assign(I18N.en, {
 'adv.pZero': 'You need no savings to spend {b} a month {r}: your income covers it in 9 out of 10 cases. With savings, the {pf} mix suits best.',
 'adv.pZero_2': 'You need no savings to spend {b} a month {r}: your income covers it in 9 out of 10 cases. With savings, the {pf} mix suits best.',
 'adv.p': 'With {c} you can spend {b} a month {r}. In 9 out of 10 cases the money lasts that long. With that amount, the {pf} mix suits best.',
 'pot.sumOff': 'Doesn’t count: this pot belongs to your partner and you are now planning for one person.',
 'wk.warnRev': 'Period {n}: “to” is not after “from”, so it doesn’t count.', 'wk.warnOver': 'Note: periods {i} and {j} overlap from {a} to {b}; the amounts add up in those years.',
 'w.over': 'more than {v}',
 'k.bufNone': 'No starting capital is needed for this budget.', 'k.wrSave': 'No withdrawal: {m} a month is left over and added to your savings.', 'fan.wrSave': 'Left over per month in year 1, added to savings',
 'f.wkAmt': 'Income from work, net per month', 'h.wkAmt': 'Salary or profit after tax. Leave empty if you no longer work.',
 'f.wkEnd': 'Works until age', 'h.wkEnd': 'By default the age your {sp} starts. Stopping earlier or later? Change it here.',
 'wk.h': 'Work', 'wk.per': 'Fine-tune by period', 'wk.one': 'Back to one amount', 'wk.from': 'From age', 'wk.to': 'To age', 'wk.amt': '{cur} net per month',
 'wk.del': 'Remove period', 'wk.add': '+ Add period', 'wk.perHint': 'For example fewer hours from 60. From 55 to 60 covers the years you are 55 up to and including 59.',
 'st2.s': 'Names make the charts and texts more personal. Income from work counts until the age you choose. Everything is optional.',
 'tour.8.p': 'Want it more precise? Add pensions, income from work, extra pots and your own choices. The first time in five short steps, after that all on one page.',
 'w.work': 'Income from work', 'w.pots': 'Extra pots', 'w.lump': 'One-off to savings', 'v.wk': 'Including income from work', 'v.pots': 'Extra pots: {n}',
 'pot.h': 'Extra pension or pot', 'pot.s': 'For example from another country or a separate investment pot. Only if it applies to you.',
 'pot.intro': 'Add a pot for money that becomes available later: all at once or as a monthly payment. Don’t also count it in your savings above.',
 'pot.add': '+ Add a pot', 'pot.name': 'Name of the pot', 'pot.namePh': 'For example US pot', 'pot.nameN': 'Pot {n}', 'pot.del': 'Remove pot',
 'pot.kind': 'Type of payment', 'pot.whose': 'Whose', 'pot.monthly': 'Monthly', 'pot.lump': 'All at once',
 'pot.amtL': 'Amount before tax', 'pot.amtM': 'Per month before tax', 'pot.when': 'Paid out at age', 'pot.from': 'From age', 'pot.until': 'Until age', 'pot.life': 'for life',
 'pot.tax': 'Tax you pay on it', 'pot.taxHint': 'This depends on where you live and where the pot was built up. Please check it yourself, for example with the tax office or an adviser. We use the percentage you enter. Amounts in today’s money.',
 'pot.sumEmpty': 'Enter an amount to include this pot.', 'pot.sumL': '{v} net all at once at {a}. It goes to your savings.', 'pot.sumM': '{v} net per month from {a}, {u}.', 'pot.sumU': 'until {u}', 'pot.sumLife': 'for life',
 'u.grossMonth': '{cur} gross per month',
 'in.modeAria': 'How do you want to fill it in?', 'in.all': 'Everything on one page', 'in.stepsMode': 'Step by step',
 'in.allH': 'All your input on one page. Tap a line to go straight to it.', 'in.stepsH': 'Five short steps. Handy the first time.',
 'ins.h': 'What you have filled in', 'ins.sub': 'Tap a line to change it.', 'ins.ctry': 'Country', 'ins.age': 'Age', 'ins.bud': 'To spend per month', 'ins.cap': 'Savings',
 'ins.wk': 'Income from work', 'ins.pots': 'Extra pots', 'ins.pf': 'Investment mix', 'ins.tax': 'Tax', 'ins.end': 'Plan until', 'ins.rest': 'Capital left', 'ins.infl': 'Inflation and costs',
 'ins.periods': 'by period ({n})', 'ins.until': 'until {a}', 'ins.from': 'from {a}',
 'duo.aria': 'Feedback or thanks', 'duo.tip': 'Leave a tip', 'duo.tipS': 'Idea, mistake or question', 'duo.cof': 'Buy a coffee', 'duo.cofS': 'As a thank you',
 'sup.after': 'Did this help? A tip or a coffee is always welcome.'
});

/* wat is er nieuw (per versie; nieuwste bovenaan) */
Object.assign(I18N.en, {
 'nt.open': 'Open your notes', 'nt.h': 'Notes', 'nt.sub': 'Questions for yourself, thoughts and things to look into. Handy next to your plan.', 'nt.ph': 'For example: questions for your pension adviser, things to check, what strikes you about the outcome…', 'nt.q': '+ Question', 'nt.t': '+ Thought', 'nt.d': '+ To do', 'nt.date': '+ Date', 'nt.qP': 'Question: ', 'nt.tP': 'Thought: ', 'nt.dP': 'To do: ',
 'nt.saved': 'Saved in this browser', 'nt.typing': 'Saving…', 'nt.noSave': 'Could not save: your browser blocks storage', 'nt.clear': 'Clear notes', 'nt.sure': 'Clear all notes? This cannot be undone.', 'nt.yes': 'Yes, clear', 'nt.no': 'Cancel', 'nt.priv': 'Your notes stay in this browser on this device. They are not shared and not sent anywhere.', 'nt.add': 'Add',
 'pro.tag': 'Pro', 'pro.tip': 'Pro feature, temporarily available', 'pro.toast': 'This will become a Pro feature later. For now you can simply use it.', 'rel.9.v': 'Version 9 · November 2026', 'rel.9.n1': 'Notes in the bottom right corner: jot down questions, thoughts and things to look into, on every screen', 'rel.9.n2': 'Features with a clock will become Pro later. For now you can still use them.',
 'rel.8.v': 'Version 8 · November 2026', 'rel.8.n1': 'New headline: your financial future, one button at a time', 'rel.8.n2': 'Updates you missed now appear once, all together', 'rel.since': 'You missed {n} updates.',
 'rel.7.v': 'Version 7 · November 2026', 'rel.h': 'What’s new', 'rel.newH': 'New', 'rel.fixH': 'Fixed', 'rel.ok': 'Got it',
 'rel.7.n1': 'Income per person, for each period of your life', 'rel.7.n2': 'Extra pots: a lump sum or monthly payment, with your own tax rate', 'rel.7.n3': 'Fine-tune everything on one page',
 'rel.7.n4': 'One button for a tip or a coffee', 'rel.7.n5': 'Saved scenarios always show up-to-date results', 'rel.7.n6': 'Feedback now comes with a full report of your input',
 'rel.7.f1': 'Decimal comma and point both work', 'rel.7.f2': 'The advice is right even when you need no capital', 'rel.7.f3': 'Your language stays put when you pick a country',
 'rel.7.f4': 'Warning for overlapping periods; no more ∞ for extreme amounts', 'rel.7.f5': 'Fits small phone screens'
});

/* landingspagina per doel, vertrouwensregel, FAQ 7 */
Object.assign(I18N.en, {
"faq.q7": "Why Button Counter instead of a simple calculator?",
"faq.a7": "<p>A simple calculator answers one sum, such as how long an amount lasts or how much tax you pay on savings. Button Counter puts everything in one plan: your savings, your pension and state pension, work per period, one or two people and the rules of your country. Instead of one number you see the chance that your money is enough, based on 4,000 simulations. Every number shows whether it comes from a source, is an assumption or was entered by you.</p>",
"trust.upd": "Updated {date}",
"trust.src": "{n} sources",
"lp.enough.h1": "Will my money last in retirement?",
"lp.enough.intro": "Enter your age, your savings and your monthly budget. You see straight away the chance that your money lasts to the age you choose, with your pensions included.",
"lp.enough.title": "Will my money last in retirement? | Button Counter",
"lp.enough.desc": "Calculate the chance that your savings last to the age you choose, with Social Security or State Pension, workplace pension, tax and inflation. No account; your data stays on your own device.",
"lp.spend.h1": "How much can I spend each month when I stop working?",
"lp.spend.intro": "Enter your savings and your pensions. Button Counter shows the monthly amount you can spend with a good chance that your money lasts to the age you choose.",
"lp.spend.title": "How much can I spend each month in retirement? | Button Counter",
"lp.spend.desc": "See which monthly budget your savings and pensions can support, and the chance that it is enough. No account needed.",
"lp.earlier.h1": "Can I stop working earlier?",
"lp.earlier.intro": "Try a different stopping age or working less and see right away what it does to the chance that your money is enough. You can also put two plans side by side.",
"lp.earlier.title": "Can I retire early? Work it out | Button Counter",
"lp.earlier.desc": "Calculate what stopping earlier or working less does to your savings and pensions, with the rules of your country. No account needed.",
"lp.abroad.h1": "What is my money worth in another country?",
"lp.abroad.intro": "Compare what your monthly budget buys in 31 European countries, based on Eurostat price levels. Button Counter also knows the pension and tax rules of ten countries.",
"lp.abroad.title": "Retiring abroad: what is your money worth there? | Button Counter",
"lp.abroad.desc": "Compare the purchasing power of your monthly budget in 31 European countries and test your plan with the rules of ten countries. No account needed."
});
Object.assign(I18N.en, {
 "age.q": "Roughly how old are you?",
 "age.aria": "Your age",
 "age.note": "An age group is enough. You can enter your exact age later, if you like.",
 "goalY.2.t": "Will this get me to my pension?",
 "goalY.2.s": "Put your saving next to your retirement and see if it will be enough.",
 "goalY.3.t": "What does saving a bit more change?",
 "goalY.3.s": "Adjust how much you put aside and see the difference straight away.",
 "goalY.4.t": "Saving or investing: what’s the difference?",
 "goalY.4.s": "Compare three ways of investing over a long time.",
 "q.inleg": "What do you put aside each month?",
 "f.budgetOpb": "What do you want to spend per month later?",
 "opb.k": "Around retirement, at {a}",
 "opb.empty": "Enter what you put aside each month and see what it becomes.",
 "opb.fill": "Enter amount",
 "opb.late": "Your pension age is here or close. See the rest of the overview for whether your capital is enough.",
 "opb.range": "In 8 out of 10 cases between {lo} and {hi}.",
 "opb.split": "Of that, {put} is your own money: {inl} a month for {y} years, plus what you start with. The rest is return.",
 "opb.note": "The middle of {n} simulated paths, in today’s money, after costs and tax. An illustration, not a promise.",
 "opb.edit": "Adjust amount",
 "goalY.5.t": "Will saving and investing actually make me rich?",
 "goalY.5.s": "No hype: what a fixed monthly amount really builds, even in bad years.",
 "goalY.6.t": "When can I be financially free (FIRE)?",
 "goalY.6.s": "See from which age your wealth is enough to live on.",
 "opb.mixh": "The same amount, three ways of investing",
 "opb.mixrow": "{n}: {mid} (between {lo} and {hi})",
 "opb.fireH": "Financially free (FIRE)",
 "opb.fire": "With {b} a month you need about {t} (25 times your yearly spending, a rule of thumb). You get there:",
 "opb.fireNo": "With {b} a month you need about {t} (25 times your yearly spending, a rule of thumb). You don’t get there before your pension at this amount, even if things go well. Saving more or a lower budget helps.",
 "opb.fireAsk": "Enter what you want to spend per month later and you’ll see when you could be financially free.",
 "opb.at": "at {n}",
 "opb.never": "not before your pension",
 "opb.fireL": "If things go well",
 "opb.fireM": "In the middle case",
 "opb.fireB": "If things go badly",
 "lvl.q": "How do you want to live later?",
 "lvl.pm": "{a} a month",
 "lvl.1.n": "Frugal",
 "lvl.2.n": "Average",
 "lvl.3.n": "Comfortable",
 "lvl.1.e": "Small rented flat, cooking at home, bike and public transport, the occasional night out.",
 "lvl.2.e": "An ordinary home, eating out regularly, a car or good public transport, one holiday a year.",
 "lvl.3.e": "A spacious home, going out often, a car, several trips a year.",
 "lvl.hint": "Guide amounts in today’s money, based on the Dutch Nibud minimum (2025) and CBS spending by income, converted to 2025. For two people we use 1.4 times, because you share housing costs. For other euro countries we scale by price levels. Averages, not advice. You can change the amount below.",
 "src.nibudmin": "Nibud, minimum budgets July 2025",
 "src.cbsb": "CBS, household spending",
 "lvl.hintX": "Outside the Netherlands this is an indication: the amounts are Dutch and converted with price levels, not based on spending patterns in your own country."
});

/* uitgavenverloop (versie 11) */
Object.assign(I18N.en, {
 'f.curve': 'How does your spending change later?',
 'curve.lbl': 'Spending path',
 'curve.o0': 'Flat',
 'curve.o1': 'Typical',
 'curve.o2': 'Falling faster',
 'curve.h0': 'Flat: spending stays the same every year, in today’s money. This is the most cautious choice.',
 'curve.h1': 'Typical: from age {a} you spend about 1% less each year. By {b} that is about {x} less than at {a}.',
 'curve.h2': 'Falling faster: from age {a} you spend about 2% less each year. By {b} that is about {x} less than at {a}.',
 'curve.two': 'With two people, the age of the oldest counts.',
 'curve.note': 'This is in today’s money, so amounts still rise with inflation. These are averages from research in the Netherlands, the UK and the US among others. It is not a forecast for your household and not advice. Flat stays the most cautious choice. Sources: <a href="https://www.pwc.nl/nl/assets/documents/bestedingen-van-ouderen-nibud-pwc.pdf" target="_blank" rel="noopener">Nibud/PwC</a>, <a href="https://www.financialplanningassociation.org/journal/Pages/MAY14-Exploring-the-Retirement-Consumption-Puzzle-.aspx" target="_blank" rel="noopener">Blanchett</a>, <a href="https://ifs.org.uk/sites/default/files/2022-09/IFS-Report-R209-How-does-spending-change-through-retirement.pdf" target="_blank" rel="noopener">IFS</a>.',
 'src.nibud': 'Nibud/PwC, spending of older people',
 'src.blanchett': 'Blanchett, spending in retirement',
 'src.ifs': 'IFS, spending through retirement',
 'rel.11.v': 'Version 11 · November 2026',
 'rel.11.n1': 'Spending path: choose whether your spending stays flat or falls after age 65'
});

/* uitgavenverloop met prijskaartje (versie 12) */
Object.assign(I18N.en, {
 'zk.cap': 'Under each option: the savings you need, with a 90% chance it’s enough.',
 'zk.dChosen': '{o} lowers the savings you need by {d} compared with {f}.',
 'zk.dAlt': 'Choose “{o}” and you need {d} less.',
 'zk.same': 'With these numbers the spending path makes almost no difference.',
 'rel.12.v': 'Version 12 · November 2026',
 'rel.12.n1': 'Spending path with a price tag: see under each option how much you need'
});
Object.assign(I18N.en, {
 'tip.btn': "Share",
 'tip.msg': "Hi! I found this handy app: Button Counter. In a few minutes it gives you insight into your financial future: how much you need and what you can do about it yourself. Free, no account, and your figures stay on your own phone. Maybe it’s useful for you too:",
 'tip.copied': "Message with link copied. Paste it into WhatsApp or an e-mail.",
 'tip.url': "https://countingbuttons.com/",
 'rel.14.n2': "Share button at the top: recommend the app to someone with a short message",
 'curve.intro': "Research shows that people spend differently in different stages of life. That is why you choose here how your spending develops later.",
 'wk.perTip': 'Won’t you earn the same right up to the end? Enter a different amount per age, for example fewer hours from 60.',
 'pro.tip': 'Pro feature, coming soon',
 'rel.14.v': 'Version 14 · November 2026',
 'rel.14.n1': 'Pro features now have a lock. The basics stay free. Tap a lock to help decide what goes into Pro.'
});

/* schuld: hypotheek of lening met maandlast en aflooptijd (versie 15) */
Object.assign(I18N.en, {
 'debt.h': 'Debt',
 'debt.s': 'Mortgage or loan: monthly cost, term and any interest-only part',
 'debt.intro': 'Still paying off a mortgage or a loan? Enter what you pay each month, how long it still runs and whether part of it is interest-only. You do not need the interest rate: it is already in your monthly payment. The payment stays the same in euros, so in today’s money it gets a little lighter every year.',
 'debt.opb': 'While you are saving, you pay this from your income. The calculation counts it from your retirement age.',
 'debt.add': 'Add a debt', 'debt.del': 'Remove this debt', 'debt.name': 'Name of the debt', 'debt.namePh': 'Name, for example Mortgage', 'debt.nameN': 'Debt {n}',
 'debt.pm': 'Monthly payment', 'debt.yrs': 'Remaining term', 'debt.bal': 'Interest-only amount (optional)', 'debt.unitM': '{cur} per month',
 'debt.balHint': 'Interest-only means this part is not repaid during the term, so the debt is still there at the end. The calculation counts this amount at the end of the term as one payment from your capital. Will you pay it from selling your home? Then leave it empty.',
 'debt.in': 'Is this payment already in your monthly budget?', 'debt.inY': 'Yes', 'debt.inN': 'No, on top',
 'debt.inHint': 'If yes, your budget drops by this payment once the debt is paid off. If no, the payment is added to your budget until then.',
 'debt.sumEmpty': 'Fill in the monthly payment and the remaining term to see the result.',
 'debt.sum': 'You pay {m} a month for another {t} (until {yr}).',
 'debt.sumBal': 'At the end you also pay {v} in one go.',
 'debt.sumOnlyBal': 'In {t} (in {yr}) you pay {v} in one go.',
 'debt.sumAge': 'You will be {a} then.', 'debt.sumFree': 'After that you need {m} a month less.',
 'debt.m': '{m} months', 'debt.shareLine': '{n}: {m} a month, {t} to go', 'debt.shareBal': ', plus {v} in one go at the end', 'debt.shareOnly': '{n}: {v} in one go in {t}',
 'ins.debt': 'Debt',
 'rel.15.v': 'Version 15 · November 2026',
 'rel.15.n1': 'Debt: count your mortgage or loan, with monthly payment, term and any interest-only part. A Pro feature: tap the lock and say whether you want it.',
 'rel.16.v': 'Version 16 · November 2026',
 'rel.16.n1': 'New photos throughout the app: at the top of each tab, with your result and in the steps.',
 'rel.16.n2': 'At the start you pick an age group instead of your exact age.',
 'rel.16.n3': 'The notepad now has a little picture of its own.',
 'rel.17.v': 'Version 17 · November 2026',
 'rel.17.n1': 'The introduction is easier to follow: split into clear parts, with new text that explains better what Button Counter does.',
 'rel.17.n2': 'In the introduction you now always pick a question. Skipping is no longer possible.',
 'rel.18.v': 'Version 18 · November 2026',
 'rel.18.n1': 'Sending a tip is now one step: press Send and you’re done, with no extra screen.',
 'rel.18.n2': 'If you choose “I don’t know yet”, the button now says what comes next: a short tour.',
 'rel.19.v': 'Version 19 · November 2026',
 'rel.19.n1': 'The About page now tells how Button Counter came about, in a roomier, calmer layout.'
});

/* veelgestelde vraag uitgavenverloop en tip bij de naamvelden (versie 13) */
Object.assign(I18N.en, {
 'faq.q8': 'Does my spending stay the same in the calculation, or does it fall?',
 'faq.a8': "<p>You choose this under “How does your spending develop later?”. With Flat, your spending stays the same every year, in today’s money. That is the most cautious choice, and it is free. Research in several countries shows that people spend differently in different stages of life. With Pro you can plan with such a pattern. Under each option you see how much you need, so you can see what the choice makes of a difference. These are averages: your own spending may develop differently.</p>",
 'h.names1': 'A made-up name is fine too, for example “John Doe”. Names stay on this device: they are not sent anywhere, not measured and not included in a shared link.',
 'h.names2': 'A made-up name works here too, for example “Jane Doe”.'
});

/* studieschuld, leeftijdsgroepen en nieuwe wielvragen (versie 20) */
Object.assign(I18N.en, {
 "sl.h": "Student loan",
 "sl.s": "Balance, monthly payment and end of repayment",
 "sl.intro": "Do you have a student loan? Enter what is still outstanding, what you repay each month and until when you repay. Then you see when you are debt-free. This card does not count in your result.",
 "sl.r": "Outstanding balance",
 "sl.m": "Repayment per month",
 "sl.e": "End of repayment (year)",
 "sl.ePh": "empty = until paid off",
 "sl.i": "Interest per year",
 "sl.iHint": "{InCountry} we fill in {p}. Not right for your loan? Change it; you can find your rate at {src}.",
 "sl.iHintEst": "{InCountry}, {p} is an estimate. Change it to the rate of your own loan.",
 "sl.iReset": "Back to {p}",
 "sl.empty": "Enter your balance and monthly payment to see when you are debt-free.",
 "sl.notYet": "You are not repaying yet. Fill in the monthly payment once repayment starts.",
 "sl.free": "Debt-free in {yr}, in about {n} years. After that, {m} a month is freed up.",
 "sl.free1": "Debt-free within a year ({yr}). After that, {m} a month is freed up.",
 "sl.open": "At the end of your repayment period ({yr}), {v} is still outstanding.",
 "sl.never": "This payment does not pay the loan off: the interest is higher than what you repay.",
 "sl.slow": "At this payment, repaying takes more than 60 years.",
 "sl.fg.NL": "DUO then automatically cancels whatever is left, except any missed payments.",
 "sl.fg.GB": "In the UK, whatever is left is then written off.",
 "sl.fg.DE": "With BAföG you never repay more than €10,010.",
 "sl.big": "This is higher than a student loan usually is. Is the amount right?",
 "sl.bigPro": "Is it a mortgage or another loan? Use the {debt} card (Pro) for that.",
 "sl.past": "Choose a year after this one.",
 "sl.long": "Repayment rarely lasts more than 45 years. Is the year right?",
 "sl.proQ": "Pay off or invest?",
 "sl.proS": "Compare two plans",
 "tz.plans.0": "Pay off or invest?",
 "tz.plans.1": "Save more now or later?",
 "tz.plans.2": "Stop earlier or keep working?",
 "tz.pp.0": "Study, work or live abroad?",
 "tz.pp.1": "Moving abroad with your family?",
 "tz.pp.2": "Where does your money last longest?",
 "goalY.7.t": "When will I be debt-free?",
 "goalY.7.s": "See when your student loan is gone and what you free up each month after that.",
 "goalY.8.t": "Study, work or live abroad?",
 "goalY.8.s": "Compare what the same amount is worth in other countries.",
 "goalY.9.t": "Moving abroad with your family?",
 "goalY.9.s": "Compare what the same amount is worth in other countries.",
 "rel.20.v": "Version 20 · November 2026",
 "rel.20.n1": "New: the Student loan card. Enter your balance, monthly payment and end of repayment and see when you are debt-free. It works in every country, with an interest rate you can change yourself.",
 "rel.20.n2": "Under 35 the app is simpler: mortgage, extra pot and spending pattern are left out. As you get older they appear, and what you entered stays.",
 "rel.20.n3": "New questions on the start wheel, such as “When will I be debt-free?” and “Moving abroad with your family?”.",
  "rel.20.n4": "The introduction now talks about your financial future, with more examples such as paying off a bit more or working a bit less."
});

/* pensioen als uitklapvak (versie 20) */
Object.assign(I18N.en, {"f.penOn": "I know how much my {pen} will be", "f.penOn_2": "Knows how much their {pen} will be", "f.penHint": "Don't know yet? Leave it unticked and fill it in later.", "f.penPh": "net per month", "rel.20.n5": "State pension and pension now fold open. Under 35 the pension is off by default until you know how much it will be."});

/* woorden voor alle leeftijden, belasting dichtgeklapt, oproep bij de uitkomst (versie 20) */
Object.assign(I18N.en, {"f.eindleeftijd": "Age at which your money may run out", "f.restkapitaal": "What should be left at that age", "ins.rest": "Left at the end", "opb.cta": "I want to change this", "rel.20.n6": "Tax on savings now folds away, and the result has a clear button to change it."});

/* overige schulden (versie 20) */
Object.assign(I18N.en, {"oth.h": "Other debts", "oth.s": "Loan, instalments or buy now pay later, up to 50,000", "oth.intro": "Paying off another loan, such as a personal loan, a car, instalments or buy now pay later? Enter what is still outstanding, what you repay each month and until when. Up to 50,000. This card does not count in your result.", "oth.r": "Outstanding debt", "oth.e": "Last repayment year", "oth.iHint": "We calculate without interest unless you enter it here. The rate is in your loan agreement.", "oth.cap": "This card goes up to {max}. For a larger loan or a mortgage, use the {debt} card (Pro).", "oth.cap0": "This card goes up to {max}.", "rel.20.n7": "New card Other debts, for loans and instalments up to 50,000."});

/* uitkomstblok opbouw: wat als (na versie 20) */
Object.assign(I18N.en, {"opb.k2": "When you are {a}, you can expect to have", "opb.own": "Your own savings", "opb.ret": "Returns", "opb.split2": "{put} from your own pocket, the rest is returns.", "opb.more": "How certain is this?", "opb.mixh2": "How do you invest?", "opb.fireYes": "<b>Financially free at {n}.</b> By then you have {t}: enough to live on {b} a month without working.", "opb.fireNot": "<b>Financial freedom isn't within reach yet.</b> For that you need {t}. But you have {y} years, and right now every small step counts the most. Try what's possible below.", "opb.wiH": "What if…", "opb.wiSave": "+ {v} a month saved", "opb.wiEarn": "I earn {v} more (half saved)", "opb.wiDebt": "Student loan paid off", "opb.wiDebts": "My debts are paid off", "opb.wiTwo": "As a couple", "opb.wiDelta": "+ {v} extra from your choices. What you entered stays as it is.", "opb.moreBtn": "More options"});

/* haalbaar maandbudget voorop (na versie 20) */
Object.assign(I18N.en, {"opb.budK": "What you can spend each month from age {an} to {en}", "opb.pm": "per month", "opb.wantOk": "That covers the {w} a month you want.", "opb.wantShort": "You want {w}. You are still {d} a month short.", "opb.endLine": "At age {an} you can expect to have {v}, of which {put} from your own pocket.", "opb.budWhy": "This monthly budget lasts until age {en} in 9 out of 10 outcomes, together with your state pension and pension.", "opb.wiDeltaB": "+ {v} a month from your choices. What you entered stays as it is.", "ov.k.ok": "Achievable now: {v}"});

/* speel met je cijfers en balk op Invullen (na versie 20) */
Object.assign(I18N.en, {"opb.stH": "Play with your numbers", "opb.stSave": "Saved per month", "opb.stBud": "You want to spend", "opb.stStop": "Stop working at", "opb.less": "Less", "opb.moreS": "More", "opb.wantShort2": "As a couple you need about {w} a month. You are still {d} a month short.", "opb.wiDeltaM": "− {v} a month from your choices. What you entered stays as it is.", "mini.bud": "Achievable:", "mini.want": "you want {w}", "mini.chance": "chance"});

/* knop zonder schuld */
Object.assign(I18N.en, {"opb.wiNoDebt": "Without debt"});

/* sparen per periode (na versie 20) */
Object.assign(I18N.en, {"inl.h": "Saving more (or less) later?", "inl.from": "From age", "inl.add": "+ Add a step", "inl.del": "Remove step", "inl.hint": "Will you earn more? Then save more from that age. Until the first step, the amount above applies."});

/* pro-tekst sparen per periode */
Object.assign(I18N.en, {"inl.proWhy": "Save more or less from a certain age, for example when you start earning more."});

/* leeftijdsgrens per groep (na versie 20) */
Object.assign(I18N.en, {"age.cap": "You chose the {g} group, so you can enter up to {m}.", "age.capGo": "Older? Choose another age group"});

/* versie 21 */
Object.assign(I18N.en, {"rel.21.v": "Version 21 · November 2026", "rel.21.n1": "The result now leads with what you can spend each month, next to the amount you want and the Frugal, Average and Comfortable levels.", "rel.21.n2": "Play with your numbers right on the overview: plus and minus buttons, and “What if…” buttons such as “Without debt” and “As a couple”.", "rel.21.n3": "Under 35 you can save more (or less) from a chosen age, for example when you start earning more.", "rel.21.n4": "While filling in, a bar at the top shows what is achievable at that moment.", "rel.21.n5": "The fill-in page is tidier on large screens, and the age you enter now matches the age group you chose."});
Object.assign(I18N.en, {"pf.sav": "Savings", "opb.endLineLow": "At age {an} you can expect to have {v}. That is less than the {put} from your own pocket: tax and inflation weigh more heavily than this mix earns. Everything is in today’s money.", "opb.inc": "Also counted from your stopping age: {list}.", "opb.incSp": "state pension {v} a month", "opb.incPen": "pension {v} a month", "opb.incWk": "side income", "opb.life": "{en} is your average life expectancy. Half of all people live longer; you can raise the end age under Fine-tune.", "opb.mixWhy": "Cautious can beat aggressive here: the budget has to hold up in 9 out of 10 cases, and big swings raise the odds of a bad one.", "opb.mixWhyB3": "Box 3 tax also weighs more on investing than on saving.", "rel.22.v": "Version 22 · November 2026", "rel.22.n1": "A fourth tile next to the investment mixes: savings without investing, so you can see the difference for yourself.", "rel.22.n2": "The result now says what counts towards it, such as your state pension and pension, and explains when a cautious mix comes out higher than an aggressive one.", "rel.22.n3": "Clearer wording when the expected amount is lower than what you put in yourself, and a note that the end age is your average life expectancy."});
Object.assign(I18N.en, {"opb.lbl": "Achievable monthly budget", "opb.span": "What you can spend each month from age {an} until you are {en}, in today’s money."});
Object.assign(I18N.en, {"opb.fireInfo": "Your wish is achievable here. Financially free is a stricter bar: living on your own money alone, without state pension or pension, without using it up. That takes about {t}."});

/* samen opzij leggen en bijverdienen (versie 21) */
Object.assign(I18N.en, {"q.inleg_2": "How much do you put aside together each month?", "f.inlegP": "Puts aside per month", "h.inlegSplit": "Together this is the amount from step 1. How you split it does not change the result.", "wk.hBij": "Earning extra after you stop", "f.bijAmt": "Extra income, net per month", "h.bijAmt": "Counts from your stop age. The app never asks for your current salary: what you put aside is what counts.", "f.bijEnd": "Earn extra until age", "h.bijEnd": "From your stop age ({a}) up to this age. Equal to your stop age means no extra income.", "rel.21.n6": "Putting money aside now has one name everywhere: the total in step 1, split per person in step 2. In the saving phase, “Work” is now honestly called “Earning extra after you stop”."});

/* ladder: koprij en voluit geschreven bedragen (versie 21) */
Object.assign(I18N.en, {"ld.colBud": "Budget per month", "ld.colNeed": "Capital you need for it", "ld.none": "nothing needed"});

/* poppetjes op je gewenste budget */
Object.assign(I18N.en, {"opb.wantMark": "This is you: the budget you want"});

/* v23-i18n */
Object.assign(I18N.en, {"opb.incSp": "{n} {v} a month", "wk1.hint": "Leave empty if you have already stopped. This way the result does not assume you stop working today.", "k.bufNone": "You need no savings to start for this budget.", "k.need": "Savings needed to start", "opb.tWish": "chance of your wish: {p}", "pf.need": "Savings needed, average path", "flow.sal": "Your income from work (until you stop)", "opb.tLegend": "The amount works out in 9 out of 10 cases. The chance shows how often you reach the amount you want.", "wk1.q": "Still working? What do you earn net per month?", "wk1.till": "Until what age will you work?", "ld.cap": "What you have now", "opb.tLegend0": "The amount works out in 9 out of 10 cases.", "f.startkapitaal": "What you have now", "k.need90": "Savings needed to start (90% chance)", "opb.tSure": "a month, 9 times out of 10"});
Object.assign(I18N.en, {"k.wrLater": "of your savings per year, {m} a month. This drops once your pension starts.", "k.taxCaut": "cautious assumption", "intro.country": "Country", "intro.lang": "What language do you prefer?"});
Object.assign(I18N.en, {"age.need": "First choose your age group.", "home.quickTog": "Change", "home.quickHide": "Hide", "opb.debtFree": "Your debt is paid off in <b>{y}</b>.", "opb.debtAsk": "Enter what you repay each month on your debt and you will see here when you are debt-free.", "opb.debtSlow": "At this monthly amount your debt does not shrink. Try a higher amount under Fine-tune.", "opb.to90": "If you live to {n}: {v} a month is achievable."});
Object.assign(I18N.en, {"wi.penLow": "Pension 20% lower", "wi.crash": "Markets drop 30%", "wi.gift": "A one-off {v} extra", "wi.budLess": "{v} less a month", "wi.work1": "Work 1 year longer", "wi.res": "Then the chance becomes {p} (now {q}). What you entered stays as it is."});
Object.assign(I18N.en, {"rel.23.v": "Version 23 · November 2026", "rel.23.n1": "Each investment tile now shows two things: the amount that works out 9 times out of 10, and the chance of reaching the amount you want.", "rel.23.n2": "One number per idea: the key figures now match the result card and the advice, and the income chart is right for people who are still saving.", "rel.23.n3": "A shorter welcome: your age group and question come first, and the first screen is in your own language.", "rel.23.n4": "New on the result: the year your debt is paid off, what is achievable if you live to 90, and “What if…” buttons from age 35 and for 50-plus. Step 1 now asks whether you still work.", "rel.23.n5": "A shorter overview, larger tap areas, notes in the tab bar on phones, a complete and more private share link, and faster on slower phones."});
Object.assign(I18N.en, {"tc.h": "Know someone who would want to know this too?", "tc.s": "Only the app is shared. Your figures stay with you.", "tc.btn": "Share the app", "tc.x": "Don’t show again", "rel.23.n6": "Know someone who would want to know this too? Below your result you can now share the app in one tap. Your figures stay with you."});
Object.assign(I18N.en, {"flow.sal": "Working years: you live on your pay", "flow.salNote": "Grey: until {a} we assume you work and live on your pay. You do not need to enter that pay; your savings stay untouched and keep growing. Want to live on your savings sooner? Lower “{l}” on the result card."});
/* uitleg achter een ⓘ en derde keuze bij man/vrouw (versie 23) */
Object.assign(I18N.en, {"rel.23.n7": "Explanations behind an ⓘ: read the background to a question when you want to, so the input screen is calmer. Besides man or woman you can now choose “Other”; we then use the average life expectancy.", "ib.more": "More info", "sex.none": "Other", "h.penShort": "Net per month, without the {sp}.", "sex.info": "Your choice only sets which life expectancy we use. On average, women live a few years longer than men, and the longer you live, the longer your money has to last. Choose what fits you. With “Other” we use the average of both. Further on you can also set the end age yourself."});
/* overzicht in vijf delen en je vraag aan het eind van Invullen (versie 24) */ Object.assign(I18N.en, {"ch.2": "What you can do", "ch.3": "How it unfolds", "ch.4": "All figures", "ch.5": "More", "ch.s2": "Settings to try out", "ch.s3": "Your savings and income year by year", "ch.s4": "The numbers at a glance", "ch.s5": "Explore further and share", "sum.two": "Ages {a} and {b}", "sum.one": "Age {a}", "sum.cap": "{c} saved", "sum.bud": "{b} a month", "goal.subEnd": "Your answer takes everything you entered above into account.", "rel.24.v": "Version 24 · November 2026", "rel.24.n1": "A calmer overview in five parts: Outcome, What you can do, How it unfolds, All figures and More. Each part has its own button and colour, and numbers are no longer repeated.", "rel.24.n2": "In Fine-tune, your question and the button to your answer now sit at the end, after step 5, instead of above every step."});
/* feedback Fleur: stopleeftijd vooraan, verwachting per mix, kans nooit 100%, ander inkomen, disclaimer-regel (versie 25) */ Object.assign(I18N.en, {"q.stop": "At what age do you want to stop working?", "q.stopHint": "Leave empty and we assume you work until your {sp} starts ({a}). Want to stop earlier? Enter your age here.", "q.stopHintSet": "Your {sp} only starts at {a}. Until then you live off your own savings.", "q.stopTwo": "For two people, this is the age of the first person.", "lvl.own": "Living on less, or on more? Enter your own amount below.", "disc.line": "This is a worked example based on assumptions, not personal advice.", "disc.lineA": "Read the disclaimer", "opb.tMed": "5 times out of 10: {v}", "opb.tLegendMed": "The line “5 times out of 10” is the amount you reach in half of the cases: the ordinary expectation.", "opb.savWhy": "Saving comes out on top here because the large amount looks at the bad case (9 times out of 10). Savings do not swing, investments do. What investing usually yields is on the line “5 times out of 10”.", "opb.inc2": "Also counted: {list}.", "opb.incSp2": "{n} {v} a month from {a}", "opb.incPen2": "pension {v} a month from {a}", "w.autoPicked": "calculation default: best chance", "pf.autoHint": "The app now calculates with {pf} (chance of success {p}): with your input that mix gives the best chance. If two are within 1 point, we use the one that leaves the most. This is a calculation default, not investment advice; you can choose another mix yourself.", "f.wkAmt": "Income from work or assets, net per month", "h.wkAmt": "Salary or profit after tax. Rent, income from a business or royalties can go here too. Does it continue for life? Set “until age” to 100. Leave empty if you have no income.", "wk.h": "Work and other income", "wk.hBij": "Income after you stop", "f.bijAmt": "Extra or other income, net per month", "h.bijAmt": "For example side earnings, rent, a business or royalties. Counts from your stop age; if it continues for life, set the age below to 100. The app never asks for your current salary: what you put aside is what counts.", "rel.25.v": "Version 25 · November 2026 · thanks to Fleur", "rel.25.n1": "Stopping work early? In step 1 you can now enter your own stop age. Your state pension and pension simply start later.", "rel.25.n2": "The investment mixes now also show what you reach in half of the cases, next to the cautious 9-out-of-10 amount.", "rel.25.n3": "A chance is never called 100% any more: you now see “>99%”. Certainty does not exist.", "rel.25.n4": "Investment costs now apply only to the invested part, not to savings. Results are a fraction higher as a result.", "rel.25.n5": "Rent, business income or royalties go under “Work and other income”.", "rel.25.n6": "Below the result it now says this is a worked example and not advice, and the buttons under “Play with your numbers” now fit on a tablet.", "big.h": "Large expense later", "big.s": "Second home, boat, renovation", "big.intro": "Planning to spend a large amount in one go some day? Enter the amount, in today’s money, and the age. It comes out of your savings that year.", "big.amt": "Amount", "big.at": "at age", "big.add": "+ Add expense", "big.del": "Remove expense", "big.line": "Included as a large expense: {list}.", "big.item": "{v} at age {a}", "rel.25.n7": "New in Fine-tune: a large expense later, such as a second home or a boat. You see right away what it does to your result."});
/* voorbeeldplan (versie 25) */ Object.assign(I18N.en, {"rel.25.n8": "Not sure where to start? Tap “Try an example first” and you see a result right away. Then enter your own numbers.", "ex.try": "Try an example first", "ex.tag": "Example.", "ex.bar": "These amounts are not yours: {c}.", "ex.own": "Enter my own numbers", "ex.capL": "savings {v}", "ex.inlL": "saving {v} a month", "ex.ageL": "age {v}", "ex.budL": "wish {v} a month"});
/* testversie 3 */ Object.assign(I18N.en, {"tv.tag": "Test version 6", "tv.note": "A trial with a cockpit as the overview. It stands apart from the regular versions.", "tv.close": "Close the route", "tv.n": "Question {i} of {m}", "tv.next": "Next", "tv.prev": "Back", "tv.ready": "Done", "tv.goal1": "We count it out one button at a time.", "tv.hello": "Welcome back. You were at question {i} of {m}.", "tv.pic.opb": "Per month later, from age {y}", "tv.pic.now": "Per month, from now", "tv.pic.pm": "per month", "tv.pic.base": "{x} already counts. You add the rest yourself.", "tv.pic.zero": "Nothing counted yet. Every answer adds to it.", "tv.pic.togo": "{d} to go to your goal of {w}.", "tv.pic.ok": "Your goal of {w} is reached. {d} to spare.", "tv.q.pers": "Are you counting for yourself, or together with a partner?", "tv.h.pers": "You can switch this later.", "tv.v.one": "For myself", "tv.v.two": "Together", "tv.q.bud": "How much do you want to spend per month later on?", "tv.q.bud_2": "How much do you want to spend together per month later on?", "tv.q.budNow": "How much do you want to spend per month?", "tv.q.budNow_2": "How much do you want to spend together per month?", "tv.h.bud": "This becomes your goal: what you spend per month, in today’s money.", "tv.own": "Or your own amount", "tv.q.cap": "How much do you have in savings and investments right now?", "tv.q.cap_2": "How much do you have together in savings and investments right now?", "tv.h.cap": "Roughly is fine.", "tv.q.inl": "How much do you set aside each month?", "tv.q.inl_2": "How much do you set aside together each month?", "tv.h.inl": "Saving and investing together. Roughly is fine.", "tv.q.stop": "At what age do you want to stop working?", "tv.h.stop": "It is now set around your pension age. Tap plus or minus and see what a year earlier or later does.", "tv.q.work": "Do you still have income from work?", "tv.q.work_2": "Do you still have income from work, together?", "tv.h.work": "Per month, in your account. It counts until your pension age.", "tv.v.no": "No", "tv.v.yes": "Yes", "tv.q.age": "How old are you exactly?", "tv.q.age_2": "How old are you both exactly?", "tv.h.age": "With your age the sum is sharper than with your age group.", "tv.q.job": "{x}: do you know how much you get per month?", "tv.h.job": "Most people do not know this by heart. Looking it up takes about 5 minutes.", "tv.job.now": "Yes, I’ll fill it in", "tv.job.later": "I’ll look it up later", "tv.job.none": "I have no {pen}", "tv.job.where": "Where to find it", "tv.job.s1": "Go to {site}.", "tv.job.s1x": "Take the latest statement from your pension fund, employer or insurer.", "tv.job.s1i": "More about this in your country: {site}.", "tv.job.s1sp": "Take the latest letter or statement from your state pension office.", "tv.job.s2": "Log in with {login}.", "tv.job.s3pen": "Find the amount you get per month from your pension age, without {sp}.", "tv.job.s3sp": "Find the amount you can expect per month.", "tv.job.f": "Per month, in your account", "tv.job.need": "Fill in an amount, or go back and choose later.", "tv.job.filled": "Filled in: {v}", "tv.change": "Change", "tv.when.h": "When will you look it up?", "tv.when.hh": "You get an appointment for your calendar, with a link back to this question.", "tv.when.tonight": "Tonight", "tv.when.tomorrow": "Tomorrow evening", "tv.when.own": "Pick a time", "tv.when.set": "Put it in my calendar", "tv.when.parked": "Planned for {d}.", "tv.when.g": "Google Calendar", "tv.when.file": "Calendar file", "tv.when.self": "Send the link to myself", "tv.when.copied": "Link copied", "tv.ics.t": "{brand}: look up {x} (5 minutes)", "tv.ics.d": "Open the link and fill in one amount. Your other answers are still on this device.", "tv.ics.w": "Where to look: {site}", "tv.self.msg": "{brand}: continue here with what is still to look up.", "tv.fin.base": "{x}, already counted", "tv.fin.had": "What was already there", "tv.fin.oth": "Other changes", "tv.fin.goal": "goal", "tv.fin.open": "still to look up", "tv.fin.job": "Planned for {d}: look up {x}. About 5 minutes.", "tv.k.pers": "Alone or together", "tv.k.bud": "Your goal", "tv.k.cap": "Savings and investments", "tv.k.inl": "Set aside per month", "tv.k.stop": "Stop working", "tv.k.work": "Income from work", "tv.k.age": "Your age", "tv.v.pm": "{v} per month", "tv.v.age": "{v} years", "tv.v.at": "at {a}", "tv.v.none": "none", "tv.v.parked": "planned for {d}", "tv.back.h": "Welcome back", "tv.back.job1": "One thing is waiting: look up {x}. About 5 minutes.", "tv.back.go": "Do it now", "tv.home.k": "Your count", "tv.home.go": "Continue with your questions", "tv.home.goS": "You are at question {i} of {m}.", "tv.home.start": "Answer the {m} questions", "tv.home.startS": "With each answer you see what it does to your amount.", "tv.home.hint": "Tap a tile to see it large. You change your answers under {t}.", "tv.g.knopen": "Your buttons", "tv.g.count": "{n} of {m}", "tv.g.meer": "Count in more", "tv.g.zien": "What it means", "tv.g.over": "About and help", "tv.c.basis": "Sex, spending path and saving per period", "tv.cs.basis": "With sex, how spending changes and saving per period", "tv.c.pp": "Extra income after you stop", "tv.cs.pp": "Income alongside your pension, and until what age", "tv.cs.sp2": "From what age, and on or off", "tv.cs.pot": "From another country, or a separate pot", "tv.c.debt": "Debts", "tv.cs.debt": "Student debt, small debts and large debts", "tv.c.bel": "Investing, tax and how long it must last", "tv.cs.aan": "Inflation {i} · costs {k}", "tv.c.uit": "Your outcome", "tv.cs.uit": "Do you reach your goal, and how sure is that", "tv.cs.plan": "Put two choices side by side", "tv.c.mix": "Your portfolio", "tv.c.tax": "Tax on investments", "tv.c.run": "How long your money must last", "tv.cs.run": "Until you are {a}", "tv.c.pp50": "Work: until what age", "tv.cs.pp50": "Until when your income from work continues, or refine it per period", "tv.c.nm": "Name and sex", "tv.cs.nm": "What the app calls you; your sex sets the life expectancy", "h.inlegSplit": "Together this is the amount under “Set aside per month”. How you split it does not change the result.", "tv.c.pp2": "Saving and extra income per person", "tv.cs.pp2": "Extra income after you stop, and how you split the saving", "oth.h": "Small debts", "debt.h": "Large debts", "tv.cs.over": "The idea and your country", "tv.a.lang": "Country", "tv.ch.back": "Your count", "tv.ch.empty": "Nothing to show here yet. First answer your questions: your goal and your savings.", "tv.n.gap": "Short of your goal", "tv.n.room": "Above your goal", "tv.n.cap": "Savings when you stop", "tv.ck.fanS": "Tap to enlarge", "tv.ck.empty": "First choose your goal. Then the course of your savings appears here.", "tv.ck.num": "Your figures", "tv.ck.more": "Look further", "tv.in.s": "Tap a button to change that answer. Below: what else can count.", "tv.more": "More explanation", "tv.less": "Less explanation", "tv.c.pot": "Extra pension or pot, with its own start age", "tv.pen.age": "Set a different start age", "tv.pen.more": "Add another pension", "tv.g.q": "Does it only show an amount before tax?", "tv.g.a": "Amount before tax, per month", "tv.g.p": "What comes off in tax and contributions", "tv.g.o": "In your account: {v} per month. Filled in above.", "pot.amtM": "Per month, in your account", "pot.amtL": "Amount, in your account", "u.grossMonth": "{cur} per month", "pot.tax": "Only if you enter an amount before tax: what comes off", "pot.sumM": "In your account: {v} per month from age {a}, {u}.", "pot.sumL": "In your account: {v} in one go at age {a}. It goes to your savings.", "tv.in.h": "Work out what you can spend each month later.", "tv.in.p": "Button Counter adds it up with you: {sp}, {pen}, savings and what you set aside.", "tv.in.1": "A few short questions, no account", "tv.in.2": "With every answer you see what it adds", "tv.in.3": "Your figures stay on your own device", "intro.ask": "Which question do you want to start with?", "goalY.2.t": "Will my pension be enough?", "tv.g.again": "Start again", "tv.g.share": "Share", "tv.a.intro": "Do the introduction again", "tv.a.introS": "Choose your age group and your question again", "tv.a.langS": "Change the country you calculate for", "tv.st.ok": "Counted", "tv.st.todo": "To do", "tv.st.wait": "Planned", "tv.row.auto": "automatic", "tv.row.up": "adds {v} a month", "tv.row.down": "costs {v} a month", "tv.c.per": "Saving per period", "tv.pen.early": "Starts before you stop working. Until then it does not count towards the amount for later.", "u.netMonth": "{cur} per month, in your account", "f.werk": "Any side income? Per month, in your account", "f.spAmt": "{Sp}, per month, in your account", "f.penAmt": "{Pen}, per month, in your account", "h.penAmt": "Enter it as the monthly amount that reaches your account, without the {sp}. If yours is a pot rather than a monthly amount, add it to your savings instead.", "fact.spFlat": "{one} a month for a single person, {two} per person for a couple (in your account, full rate)", "f.wkAmt": "Income from work or assets, per month, in your account", "wk.amt": "{cur} per month, in your account", "f.penPh": "per month, in your account", "f.bijAmt": "Extra or other income, per month, in your account", "wk1.q": "Still working? What do you earn per month, in your account?", "h.penShort": "Per month, in your account, without the {sp}.", "h.budget": "Think per month, everything included: housing, groceries, travel and something for the unexpected. We’ll work out whether it’s feasible and where the money comes from.", "opb.fireNot": "<b>Financial freedom isn't within reach yet.</b> For that you need {t}. But you have {y} years, and right now every small step counts the most."});
/* versie 26: Wat is er nieuw en het dankwoord bij de intro */ Object.assign(I18N.en, {"rel.26.v": "Version 26 · November 2026 · thanks to everyone who thought along", "rel.26.n1": "You start with your own question. Each screen asks one short question, and every answer shows what it adds.", "rel.26.n2": "The Overview shows at a glance what you can spend per month, with a small chart and your answers.", "rel.26.n3": "In Fine-tune, every topic has its own button with a status: Counted, To do or Planned.", "rel.26.n4": "Explanations sit behind the ⓘ, so the screens stay calm.", "rel.26.n5": "Don’t know an amount offhand, like your pension? Choose “I’ll look it up later”. You get a calendar reminder with a link back to your question.", "rel.26.n6": "Debts are split into small and large debts. Whatever belongs to Pro has a lock icon.", "rel.26.n7": "The calculation itself has not changed.", "tv.tag": "", "tv.note": "", "intro.thanks": "Thank you to everyone who thought along: every response makes this app better."});
/* opnieuw beginnen */ Object.assign(I18N.en, {"tv.g.wipe": "Start over", "wipe.row": "Erase everything and start over", "wipe.rowS": "Removes everything from this device. Handy for a demo.", "wipe.h": "Erase everything?", "wipe.p1": "This removes from this device: your count, your plan and second plan, names, your notepad and your settings. Then you start again at the welcome screen.", "wipe.p2": "This cannot be undone. Want to keep your result? Do that first.", "wipe.save": "Save first", "wipe.no": "Cancel", "wipe.yes": "Yes, erase everything"});
/* versie 26.1: bovenste knoop */ Object.assign(I18N.en, {"tv.row.had": "including what you had already filled in", "tv.fin.had": "Filled in before you started"});
/* testversie 7: Invullen in drie lagen */ Object.assign(I18N.en, {"tv.g.basis": "Your basics", "tv.g.ref": "Sharpen your result", "tv.g.refS": "Not needed for a result. It does make it sharper.", "tv.g.asm": "How we calculate", "tv.st.opt": "Optional", "tv.ref.next": "Next: {x}", "tv.ref.offerH": "Your first result is ready", "tv.ref.offerP": "Want it sharper? Then go through these buttons too. You don't need them for your result.", "tv.ref.go": "Yes, sharpen it", "tv.ref.skip": "Not now, show my result", "tv.ref.tipP": "Next step for a sharper result"});
/* versie 27: Wat is er nieuw */ Object.assign(I18N.en, {"rel.27.v": "Version 27 · November 2026 · once again, thanks to everyone who thought along", "rel.27.n1": "Fine-tune now has three layers: Your basics, Sharpen your result and How we calculate.", "rel.27.n2": "You sharpen your result with the same buttons as your basics. You don't need them for a result, but they make it sharper. Each age group gets its own order.", "rel.27.n3": "Once you have your first result, you can sharpen it straight away with a few buttons. Each screen has Done and Next at the bottom.", "rel.27.n4": "Your phone's back button now closes a question, a window or your notes, just like the cross. The app stays open.", "rel.27.f1": "The cross is always at the top right.", "rel.27.f2": "In every age group, the top button is named after your state pension.", "rel.27.f3": "Spending path and saving per period show a lock, because they are part of Pro.", "rel.27.f4": "For 50 and over, Debts no longer shows a student loan, unless you had already entered one.", "rel.27.f5": "On a narrow screen, long words no longer push the page sideways."});
/* versie 28: inschatting per land bij belasting, hints bij het staatspensioen (Spanje, VS), Wat is er nieuw */ Object.assign(I18N.en, {"tax.est": "This is our estimate {forCountry}. If it is different for you, change it.", "spTip.ES": "In Spain the pension is paid in 14 instalments a year. So enter the monthly amount times 14, divided by 12.", "spTip.US": "Enter the amount for the age you plan to claim. Your Social Security Statement shows it for nine ages, from 62 to 70.", "rel.28.v": "Version 28 · November 2026", "rel.28.n1": "The tax setting now says that it is our estimate for your country. Germany, Spain and the United States have extra notes on tax and state pension."});
/* vraagpagina's in deze taal (qp.<naam>.*). Elke pagina bestaat alleen in deze taal: de andere talen hebben eigen vragen, geen vertalingen.
   slug = webadres, goal = wielvraag, country = land waarin de pagina opent (alleen bij een pagina over één land),
   h1 = de vraag, a = het korte antwoord, btn = de knop, fq en fa = de veelgestelde vraag en het antwoord (ook in de FAQ van de app).
   Een naam tussen accolades is een getal dat veroudert: zie QPN en CTRY in src/index.html. Bron van de teksten: het document
   "Knopenteller — zeven nieuwe vraagpagina's" van 25 november 2026. */
Object.assign(I18N.en, {
  "site.qs": "More questions",

  "qp.en-need.slug": "how-much-do-i-need-to-retire",
  "qp.en-need.goal": "enough",
  "qp.en-need.h1": "How much do I need to retire?",
  "qp.en-need.a": "There is no single number. It depends on what you spend each month, how long the money has to last and what still comes in later: Social Security or a State Pension and any workplace pension. Rules such as “25 times your spending” only look at the first part. Button Counter puts all three together, with tax and inflation, and shows the savings that get you there in 9 out of 10 scenarios.",
  "qp.en-need.btn": "Work out my number",
  "qp.en-need.fq": "How much money do I need to retire?",
  "qp.en-need.fa": "It differs per person. It depends on your monthly budget, the age you stop working, your Social Security or State Pension and the tax on your investments. Button Counter combines them and shows the savings you need for your money to last in 9 out of 10 scenarios.",

  "qp.en-how-long.slug": "how-long-will-my-money-last",
  "qp.en-how-long.goal": "enough",
  "qp.en-how-long.h1": "How long will my money last?",
  "qp.en-how-long.a": "That depends on how much you take out each month, how your money is invested and what your pensions add. A simple calculator assumes a fixed return. In real life returns move up and down and prices rise. Button Counter runs many possible paths and shows the chance that your money lasts to the age you choose.",
  "qp.en-how-long.btn": "See how my money holds up",
  "qp.en-how-long.fq": "How long will my savings last in retirement?",
  "qp.en-how-long.fa": "It depends on your monthly withdrawals, your pensions, your investments and inflation. Button Counter shows year by year how your savings develop and the chance that they last.",

  "qp.en-retire-62.slug": "can-i-retire-at-62",
  "qp.en-retire-62.goal": "earlier",
  "qp.en-retire-62.h1": "Can I retire at 62?",
  "qp.en-retire-62.a": "You can claim Social Security from 62, but the monthly amount is permanently lower: about {ssCut} less than at 67 if you were born in 1960 or later. Stopping at 62 also means five more years of living on your savings, and health insurance to pay for until Medicare starts at 65. Whether that works depends on your savings and your budget. In Button Counter you enter the benefit for the age you plan to claim (your Social Security statement lists it) and move your stopping age to see the difference.",
  "qp.en-retire-62.btn": "Try stopping at 62",
  "qp.en-retire-62.fq": "Can I afford to retire at 62?",
  "qp.en-retire-62.fa": "It depends on your savings, your monthly budget and the lower Social Security benefit you get at 62. Enter the benefit your statement shows for that age and set your stopping age to 62. Button Counter shows the chance that your money lasts.",

  "qp.en-4-percent.slug": "is-the-4-percent-rule-safe",
  "qp.en-4-percent.goal": "spend",
  "qp.en-4-percent.h1": "Is the 4% rule still safe?",
  "qp.en-4-percent.a": "The 4% rule says you can take 4% of your savings in the first year of retirement and raise that amount with inflation each year. It comes from US market history and a 30-year retirement. Morningstar’s research for {swrYear} puts the safe starting rate at {swr}. The rule leaves out two things that matter for you: income that starts later, such as Social Security or a State Pension, and the tax you pay on returns. Button Counter includes both.",
  "qp.en-4-percent.btn": "See what I can spend",
  "qp.en-4-percent.fq": "Does the 4% rule still work?",
  "qp.en-4-percent.fa": "As a rough guide, yes. It ignores Social Security or a State Pension, tax on your returns and how long your own retirement lasts. Button Counter adds those and shows a monthly amount with the chance that your money lasts.",

  "qp.en-80-percent.slug": "80-percent-rule-retirement",
  "qp.en-80-percent.goal": "spend",
  "qp.en-80-percent.h1": "Does the 80% rule work?",
  "qp.en-80-percent.a": "The 80% rule says you need about 80% of your pre-retirement income once you stop working. It is a starting point, not a plan. Some people spend far less, because the mortgage is paid off and they no longer save for retirement. Others spend more, on travel or health care. Your own budget tells you more than a percentage of your salary. Enter it in Button Counter and see whether your savings and pensions can carry it.",
  "qp.en-80-percent.btn": "Test my own budget",
  "qp.en-80-percent.fq": "How much of my income will I need in retirement?",
  "qp.en-80-percent.fa": "A common guide is about 80% of what you earned before. Your real number depends on your housing costs, health care and plans. In Button Counter you enter the monthly budget you want and see whether it holds.",

  "qp.en-1000-month.slug": "1000-a-month-rule",
  "qp.en-1000-month.goal": "spend",
  "qp.en-1000-month.h1": "How much do I need for $1,000 a month in retirement?",
  "qp.en-1000-month.a": "A popular rule says $240,000 in savings for every $1,000 a month. That assumes you take out 5% a year. With the more cautious 4% it becomes $300,000. Both numbers ignore tax, inflation over a long retirement and Social Security, which may already cover part of what you need. Button Counter starts from the monthly amount you want and shows the savings needed to reach it in 9 out of 10 scenarios.",
  "qp.en-1000-month.btn": "Start from my monthly amount",
  "qp.en-1000-month.fq": "How much savings do I need for $1,000 a month?",
  "qp.en-1000-month.fa": "About $240,000 if you withdraw 5% a year, or $300,000 at 4%. What you really need depends on your other income, tax and how long the money has to last. Button Counter works it out for your situation.",

  "qp.en-late.slug": "started-saving-late",
  "qp.en-late.goal": "retire",
  "qp.en-late.h1": "I started saving late. Can I still catch up?",
  "qp.en-late.a": "Yes. At 45 or 50 you often still have fifteen to twenty years before you stop working. That is enough time for regular saving to make a real difference. Social Security or a State Pension will also cover part of your spending later, so your savings do not have to do all the work. The useful question is how much each extra amount per month adds. Button Counter shows that as you change it.",
  "qp.en-late.btn": "See what extra saving adds",
  "qp.en-late.fq": "Is it too late to start saving for retirement at 50?",
  "qp.en-late.fa": "No. Even with fifteen years to go, a fixed monthly amount adds up, next to Social Security or a State Pension. In Button Counter you tap plus on what you set aside and see what it adds to your monthly income later.",

  "qp.en-state-pension.slug": "is-the-state-pension-enough",
  "qp.en-state-pension.goal": "enough",
  "qp.en-state-pension.country": "GB",
  "qp.en-state-pension.h1": "Is the State Pension enough to live on?",
  "qp.en-state-pension.a": "The full new State Pension is {gbWk} a week in {gbTaxYr}, about {gbYr} a year. The Retirement Living Standards put a minimum lifestyle for one person at {rlsMin} a year and a moderate one at {rlsMod}. On its own the State Pension falls just short of the minimum and well short of moderate. The gap has to come from a workplace pension or savings. Button Counter fills in the State Pension for you and shows what your own pots need to add.",
  "qp.en-state-pension.btn": "See my gap",
  "qp.en-state-pension.fq": "Can you live on the State Pension alone?",
  "qp.en-state-pension.fa": "The full new State Pension is about {gbYr} a year in {gbTaxYr}. That is just under what the Retirement Living Standards call a minimum lifestyle for one person ({rlsMin}). Button Counter shows how much your workplace pension and savings need to add for the budget you want.",

  "qp.en-social-security.slug": "can-i-live-on-social-security-alone",
  "qp.en-social-security.goal": "enough",
  "qp.en-social-security.country": "US",
  "qp.en-social-security.h1": "Can I live on Social Security alone?",
  "qp.en-social-security.a": "The average retired worker gets about {ssAvg} a month from Social Security in {ssYear}. Your own benefit depends on your earnings record and the age you claim: at 62 it is about {ssCut} lower than at 67. Whether that is enough depends on your budget and on what your savings can add. Enter your own benefit from your Social Security statement in Button Counter and see the gap.",
  "qp.en-social-security.btn": "Check my numbers",
  "qp.en-social-security.fq": "Is Social Security enough to retire on?",
  "qp.en-social-security.fa": "The average retirement benefit is about {ssAvg} a month in {ssYear}. Compare your own benefit with the monthly budget you want. Button Counter shows how much your savings need to add and the chance that they last."
});

/* vraagpagina's voor 35 tot 49 (Instagram), 28 nov 2026 */
Object.assign(I18N.en, {
 "qp.en-on-track.slug": "am-i-on-track-for-retirement",
 "qp.en-on-track.goal": "retire",
 "qp.en-on-track.band": "1",
 "qp.en-on-track.h1": "Am I on track for retirement in my 40s?",
 "qp.en-on-track.a": "Rules of thumb say you should have a set multiple of your salary saved by 40 or 45. They skip what really decides it: what you want to spend later, when you want to stop working, and what Social Security, a State Pension or a workplace pension will pay. Button Counter puts those together. In a few short questions you see what you can spend each month later on, and what changes it.",
 "qp.en-on-track.btn": "Check if I am on track",
 "qp.en-on-track.fq": "How do I know if I am on track for retirement?",
 "qp.en-on-track.fa": "Compare what you will be able to spend each month later with what you want to spend. Button Counter works that out from your savings, what you set aside each month and your expected pension, and shows what an extra amount or a different stopping age changes.",
 "qp.en-save-monthly.slug": "how-much-should-i-save-for-retirement",
 "qp.en-save-monthly.goal": "retire",
 "qp.en-save-monthly.band": "1",
 "qp.en-save-monthly.h1": "How much should I save each month for retirement?",
 "qp.en-save-monthly.a": "No single percentage fits everyone. The right amount depends on what you want to spend later, when you want to stop working, and how much your pension and Social Security or State Pension will cover. Button Counter starts from those answers. Tap plus or minus on what you set aside each month and you see straight away what it adds to your monthly income later.",
 "qp.en-save-monthly.btn": "See what my monthly saving adds",
 "qp.en-save-monthly.fq": "How much should I save per month for retirement?",
 "qp.en-save-monthly.fa": "It depends on your goal and your timeline, not on one rule. In Button Counter you set what you put aside each month and see what it adds to what you can spend later, next to your pension and Social Security or State Pension.",
 "qp.en-save-or-invest.slug": "save-or-invest-for-retirement",
 "qp.en-save-or-invest.goal": "invest",
 "qp.en-save-or-invest.band": "1",
 "qp.en-save-or-invest.h1": "Should I save or invest for retirement?",
 "qp.en-save-or-invest.a": "Over ten or twenty years, money in a savings account and money that is invested can end up far apart, especially once inflation is counted. Investing also brings ups and downs along the way. Button Counter does not tell you what to do. It shows side by side what a cautious, a balanced and a more growth-focused mix could mean for what you can spend later.",
 "qp.en-save-or-invest.btn": "Compare saving and investing",
 "qp.en-save-or-invest.fq": "Is it better to save or invest for retirement?",
 "qp.en-save-or-invest.fa": "Over long periods, investments have usually grown more than savings accounts, with ups and downs along the way. Button Counter shows what different mixes could mean for your monthly income later, so you can see the difference for yourself. It is not financial advice."
});

Object.assign(I18N.en, {"iq.p": "Tap your age to start. A few short questions, no account.", "iq.h": "How much can you spend each month later on?", "iq.tap": "Tap your age and work it out in two minutes. You can add your exact age later.", "iq.other": "Rather start with a different question?"});

/* testversie 8, ronde 3 */
Object.assign(I18N.en, {"iq.p": "Pick your question. A few short questions, no account.", "iq.q0": "What will my saving add up to?", "iq.a0": "Age 18–34", "iq.q1": "Am I on track?", "iq.a1": "Age 35–49", "iq.q2": "Will my money be enough?", "iq.a2": "Age 50 and over"});

/* testversie 8, ronde 4 */
Object.assign(I18N.en, {"tv.pic.quiet": "{x} already counts: {v} a month. Every answer adds to it.", "tv.q.pers": "Are you on your own, or do you have a partner?", "tv.v.one": "On my own", "tv.v.two": "With a partner"});
Object.assign(I18N.en, {"tv.q.stop_2": "At what age do you personally want to stop working?", "tv.q.age": "How old are you?", "tv.q.age_2": "How old are you both?"});
Object.assign(I18N.en, {"tv.pic.sofar": "With your answers so far."});
Object.assign(I18N.en, {"tv.h.bud": "This becomes your goal: what you spend per month."});
Object.assign(I18N.en, {"tv.i.bud": "Enter what you spend per month now, in today’s amounts. We take price rises until later into account ourselves."});
Object.assign(I18N.en, {"tv.ref.go": "Refine my result", "q.stopTwo": "This is about you. For your partner, their own pension age applies."});
Object.assign(I18N.en, {"tv.c.nm": "Sex", "tv.cs.nm": "Your sex sets the life expectancy we use"});
Object.assign(I18N.en, {"tv.ref.sketch": "This is still a sketch. The more you fill in, the sharper your result."});
Object.assign(I18N.en, {"tv.pic.of": "of {w}", "tv.pic.togo": "{d} to go.", "tv.pic.ok": "Goal reached: {d} to spare.", "tv.ref.sketch": "The more you fill in, the sharper your result."});
Object.assign(I18N.en, {"tv.ref.sharp": "Sharpen your result", "tv.g.basis2": "Your basics", "tv.g.basisDone": "All {n} questions answered"});
Object.assign(I18N.en, {"iq.ctry": "Calculating for {c} · change"});
Object.assign(I18N.en, {"iq.ctry": "Country: {c} · change"});

/* testversie 8: telling na alleen of met partner */ Object.assign(I18N.en, {"tv.pic.base2": "{x} for the two of you already counts. You add the rest yourself."});
/* testversie 8: klein vak met alleen het staatspensioen */ Object.assign(I18N.en, {"tv.pic.spK": "{x}, later per month", "tv.pic.spK2": "{x} for the two of you, later per month"});
/* testversie 8: inleg en bijverdienen per persoon stap voor stap */ Object.assign(I18N.en, {"tv.pp.q": "Any income after you stop?", "tv.pp.save": "{v} a month set aside", "tv.pp.work": "earning {v} until {a}", "tv.pp.nowork": "no income after stopping"});
Object.assign(I18N.en, {"big.who": "The age is yours."});
Object.assign(I18N.en, {"tv.pro.go": "See Pro"});
Object.assign(I18N.en, {"tv.pro.curveS": "Research in the Netherlands, the UK and the US shows that the older people get, the less they spend on average. Pro calculates with that pattern. You often need quite a bit less."});
Object.assign(I18N.en, {"pl.pMore": "More than €29"});
/* testversie 8: Pro-kaart ontwerp C */ Object.assign(I18N.en, {"tv.pro.h": "One step to the full picture", "tv.pro.cta": "Complete your plan · {p}", "tv.pro.once": "One-time, no subscription."});
/* testversie 8: Pro-venster als echte aankoop, eerlijk na de tik */ Object.assign(I18N.en, {"pl.inPro": "Pro includes:", "pl.fakeH": "Pro is still being built", "pl.fake": "Nothing has been charged. Thank you: your tap helps decide what goes in first. The basics stay free."});
Object.assign(I18N.en, {"tv.curve.ex": "Research in the Netherlands, the UK and the US shows that the older people get, the less they spend on average. Flat ignores that decline. Typical and Strong decline include it, and you then often need quite a bit less."});
Object.assign(I18N.en, {"tv.pp.intro": "Will you still earn something after you stop, say a few days a week? Enter it here. It counts in your total until the age you choose.", "tv.pp.intro2": "Will either of you still earn something after stopping, say a few days a week? Enter it per person. It counts in your total until the age you choose."});
/* testversie 8: werken bij 50-plus */ Object.assign(I18N.en, {"tv.pp.nowork50": "no income from work", "tv.pp.work50": "income {v} until {a}", "tv.pp.intro50": "Still working, or other income? Enter how much you get per month and until what age. It counts in your total.", "tv.pp.intro502": "Is either of you still working, or is there other income? Enter it per person, with the age until when. It counts in your total."});
/* testversie 8: Pro doet alsof het er al is */ Object.assign(I18N.en, {"pro.tip": "Pro feature"});
/* versie 29: testversie 8 live (snelle start, telling bij elke vraag, Overzicht als ring, verfijnen met Terug, één Pro-patroon) */ Object.assign(I18N.en, {"rel.29.v": "Version 29 · November 2026", "rel.29.n1": "On the start screen you pick one of three questions and start right away. Your country is shown below it; you can change it.", "rel.29.n2": "Your running total sits at the top of every question, always the same size. The question itself has its own card.", "rel.29.n3": "The Overview shows your total as a ring: the further along you are, the fuller the ring. With buttons in colour.", "rel.29.n4": "Under Sharpen your result, everything that is free comes first. Back and Next are at the bottom; the cross closes.", "rel.29.n5": "Extra income or work is entered per person, starting with Yes or No. Splitting your monthly savings per person is gone, because it did not change your result. There is no name field any more.", "rel.29.n6": "Tap a padlock to see what Pro adds.", "rel.29.f1": "A different monthly budget sometimes showed “1,000 needed” where nothing was needed.", "rel.29.f2": "The wealth figure in the chart now shows the age as well."});

/* kinderen: tel ze niet mee in je maandbedrag voor later, wel bij een grote uitgave of wat je wilt nalaten (Paul, 29 nov 2026) */ Object.assign(I18N.en, {"tv.i.bud": "Enter what you spend per month now, in today’s amounts. We take price rises until later into account ourselves. Children living at home? Leave their costs out: by the time you stop, they have usually left home.", "h.budget": "Think per month, everything included: housing, groceries, travel and something for the unexpected. We’ll work out whether it’s feasible and where the money comes from. Children living at home? Leave their costs out: by the time you stop, they have usually left home.", "lvl.hint": "Guide amounts in today’s money, based on the Dutch Nibud minimum (2025) and CBS spending by income, converted to 2025. The amounts assume a household without children living at home. For two people we use 1.4 times, because you share housing costs. For other euro countries we scale by price levels. Averages, not advice. You can change the amount below.", "big.s": "Second home, renovation, your child’s studies or home", "h.restkapitaal": "For example, to leave something to your children or a charity. Leave 0 if everything may be spent.", "big.intro": "Planning to spend a large amount in one go some day? Enter the amount, in today’s money, and the age. It comes out of your savings that year. For example a second home, a renovation, or your child’s studies or home."});

/* staatspensioen voor twee in Je basis (3 dec 2026) */ Object.assign(I18N.en, {"tv.v.pm2": "{v} a month together"});
/* review Engels (8 dec 2026): Engelse woorden: retire/retirement i.p.v. stop/later, natuurlijker zinnen; vuistregel 25–30 met voorbeeld, kans op slagen per mix, uitleg bij opzij zetten */ Object.assign(I18N.en, {"tv.pic.spK": "{x} per month in retirement", "tv.pic.spK2": "{x} for you both, per month in retirement", "tv.q.bud": "How much do you expect to spend each month in retirement?", "tv.q.bud_2": "How much do you expect to spend together each month in retirement?", "tv.h.age": "Using your exact age will give you a more accurate result.", "tv.h.age_2": "Using your exact ages will give you a more accurate result.", "tv.ref.offerP": "Want to refine your result? Then go through these buttons too. You don’t need them to get a result.", "sl.empty": "Enter your balance and monthly payment to see when you will be debt-free.", "opb.debtAsk": "Enter what you repay each month on your debt and you will see here when you will be debt-free.", "sl.intro": "Do you have a student loan? Enter what is still outstanding, what you repay each month and until when you repay. Then you see when you will be debt-free. This card does not count in your result.", "big.h": "Large future expenses", "tv.c.pp": "Extra income after retirement", "tv.cs.pp2": "Extra income after retirement, and how you split the saving", "tv.pp.intro": "Will you continue earning money after retiring, for example by working a few days a week? Enter it here. It counts in your total until the age you choose.", "tv.pp.intro2": "Will either of you continue earning money after retiring, for example by working a few days a week? Enter it per person. It counts in your total until the age you choose.", "tv.pp.q": "Any income after retirement?", "tv.pp.nowork": "no income after retirement", "wk.hBij": "Income after retirement", "tv.pic.opb": "Monthly budget after retirement, from age {y}", "tv.g.ref": "Refine your result", "tv.ref.sharp": "Refine your result", "tv.g.refS": "This step isn’t required to get a result, but it will improve its accuracy.", "tv.q.inl": "How much do you set aside to save each month?", "tv.q.inl_2": "How much do you set aside together to save each month?", "tv.h.inl": "The part of your income you save or invest each month, after your regular expenses. Roughly is fine.", "faq.a1": "<p>Button Counter gives you a view of your financial future: how long your savings will last and what changes when you adjust something. You enter your age, your savings and what you want to spend each month. Button Counter then shows the likelihood that your money will last until your chosen ‘end age’, based on 4,000 simulations of good and bad market years.</p>", "faq.q7": "Why use Button Counter instead of a simple calculator?", "faq.a7": "<p>A simple calculator answers one sum, such as how long an amount lasts or how much tax you pay on savings. Button Counter puts everything in one plan: your savings, your workplace pension and state pension, work per period, one or two people and the rules of your country. Instead of seeing just one figure, you see the likelihood that your funds will be sufficient, based on 4,000 simulations. Every number shows whether it comes from a source, is an assumption or was entered by you.</p>", "faq.q2": "How much do I need in savings to retire?", "faq.a2": "<p>That depends on your monthly budget, your age and the pension you will receive. Button Counter calculates the amount you need for a 90% chance that your money is enough. As a rough rule of thumb: take the part of your yearly spending that your pensions do not pay for, and multiply it by 25 to 30. Spend 30,000 a year and receive 18,000 from pensions? Then 12,000 a year is not covered, and you need roughly 300,000 to 360,000 in savings.</p>", "faq.a3": "<p>Button Counter runs 4,000 simulations in which returns go up and down each year. It does this for four mixes (defensive, balanced, aggressive, and savings without investing), after costs, tax and inflation, so every amount is in today’s money. The chance of success applies to the mix you use: it is the share of those 4,000 simulated futures in which your money lasts until your end age. 90% means it lasts in 9 out of 10. It is not an average of the four mixes. Two crash scenarios, one like 2008 and one like 2022, are shown separately.</p>", "qp.en-need.fa": "It differs per person. It depends on your monthly budget, the age you stop working, your Social Security or State Pension and the tax on your investments. Button Counter combines these and shows the savings you need for your money to last in 9 out of 10 scenarios.", "qp.en-1000-month.fa": "About $240,000 if you withdraw 5% a year, or $300,000 at 4%. What you really need depends on any other income you receive, tax and how long the money has to last. Button Counter works it out for your situation.", "qp.en-late.fa": "No. Even with fifteen years to go, a fixed monthly amount adds up, next to Social Security or a State Pension. In Button Counter you tap plus on what you set aside and see what it adds to your monthly income after retirement.", "qp.en-on-track.fa": "Compare what you will have available to spend each month in retirement with what you want to spend. Button Counter works that out from your savings, what you set aside each month and your expected pension, and shows what an extra amount or a different retirement age changes.", "qp.en-save-monthly.fa": "It depends on your goal and your timeline, not on one rule. In Button Counter you set how much you save each month and see how it increases your available budget in retirement, next to your pension and Social Security or State Pension.", "qp.en-save-monthly.a": "No single percentage fits everyone. The right amount depends on what you want to spend in retirement, when you want to retire, and how much your pension and Social Security or State Pension will cover. Button Counter starts from those answers. Tap plus or minus on what you set aside each month and you see straight away what it adds to your monthly income later.", "qp.en-save-or-invest.fa": "Over long periods, investments have usually grown more than savings accounts, with ups and downs along the way. Button Counter shows what different mixes could mean for your monthly income in retirement, so you can see the difference for yourself. It is not financial advice.", "about.body": "<p class=\"ab-lead\">Button Counter began as a personal project. I didn’t only want to know where I stood, but also what I could do to get where I wanted to be.</p><p>So I started calculating. I laid out my own situation and changed one thing at a time.</p><p class=\"ab-ifs\"><span>What if I put in more?</span><span>What if I keep working for longer?</span><span>What if I invest differently?</span></p><p>After every change, I saw what it did. That showed me which strategy suits me best, not only to work out where I wanted to end up, but also how to get there.</p><p class=\"ab-turn\">I want to give you that same insight.</p><p>So my own calculations became an app for anyone with the same question. Whether you’re just starting out, in the middle of building up, or retirement is already in sight: you enter your own situation and try out what makes the difference.</p><p>And because it’s your money, everything stays in your own browser.</p><p class=\"ab-close\">Because it isn’t only about what you build up, but above all about what you can do with it.</p>", "intro.thanks": "Thank you to everyone who has tested this app and shared their feedback. Every response helps make it better.", "tv.i.bud": "Enter what you spend per month now, in today’s amounts. We take price rises until retirement into account ourselves. Children living at home? Leave their costs out: by the time you retire, they have usually left home.", "h.budget": "Think per month, everything included: housing, groceries, travel and something for the unexpected. We’ll work out whether it’s feasible and where the money comes from. Children living at home? Leave their costs out: by the time you retire, they have usually left home.", "iq.h": "How much can you spend each month in retirement?", "f.budgetOpb": "What do you want to spend each month in retirement?", "opb.fireAsk": "Enter what you want to spend each month in retirement and you’ll see when you could be financially free.", "lvl.q": "How do you want to live in retirement?", "f.curve": "How does your spending change in retirement?", "curve.intro": "Research shows that people spend differently in different stages of life. That is why you choose here how your spending develops in retirement.", "faq.a8": "<p>You choose this under “How does your spending change in retirement?”. With Flat, your spending stays the same every year, in today’s money. That is the most cautious choice, and it is free. Research in several countries shows that people spend differently in different stages of life. With Pro you can plan with such a pattern. Under each option you see how much you need, so you can see what the choice makes of a difference. These are averages: your own spending may develop differently.</p>", "st3.s": "Income that starts in retirement. Switch off anything that doesn’t apply to you.", "intro.list": "<li>Where you stand financially?</li><li>How much room you have now and in retirement?</li><li>How your savings could develop in the coming years?</li><li>Which financial choices are open to you?</li><li>What becomes possible if you choose differently?</li>", "about.lead": "<p>Button Counter is your personal financial cockpit. It shows you what you have, how much room that gives you now and in retirement and how your savings could develop.</p>", "h.wkEnd": "By default the age your {sp} starts. Retiring earlier or later? Change it here.", "tz.plans.2": "Retire earlier or keep working?", "opb.inc": "Also counted from your retirement age: {list}.", "h.bijAmt": "For example side earnings, rent, a business or royalties. Counts from your retirement age; if it continues for life, set the age below to 100. The app never asks for your current salary: what you put aside is what counts.", "h.bijEnd": "From your retirement age ({a}) up to this age. Equal to your retirement age means no extra income.", "wk1.hint": "Leave empty if you have already stopped working. This way the result does not assume you stop working today.", "tv.n.cap": "Savings when you retire", "tv.in.h": "Work out what you can spend each month in retirement.", "tv.pen.early": "Starts before you stop working. Until then it does not count towards your retirement budget."});

/* review Engels (8 dec 2026): ook op de vraagpagina's retire/retirement */ Object.assign(I18N.en, {"qp.en-retire-62.a": "You can claim Social Security from 62, but the monthly amount is permanently lower: about {ssCut} less than at 67 if you were born in 1960 or later. Retiring at 62 also means five more years of living on your savings, and health insurance to pay for until Medicare starts at 65. Whether that works depends on your savings and your budget. In Button Counter you enter the benefit for the age you plan to claim (your Social Security statement lists it) and move your retirement age to see the difference.", "qp.en-retire-62.fa": "It depends on your savings, your monthly budget and the lower Social Security benefit you get at 62. Enter the benefit your statement shows for that age and set your retirement age to 62. Button Counter shows the chance that your money lasts.", "qp.en-retire-62.btn": "Try retiring at 62", "lp.earlier.intro": "Try a different retirement age or working less and see right away what it does to the chance that your money is enough. You can also put two plans side by side.", "lp.earlier.desc": "Calculate what retiring earlier or working less does to your savings and pensions, with the rules of your country. No account needed."});

/* review Engels (8 dec 2026) */ Object.assign(I18N.en, {"tv.h.bud": "This becomes your goal: what you expect to spend each month in retirement."});
Object.assign(I18N.en, {"tt.m.rich": "What does saving earn me? I'm counting my buttons with Button Counter. Want to count yours?", "tt.m.retire": "Am I on track for later? I'm counting my buttons with Button Counter. Want to count yours?", "tt.m.enough": "Is my money enough? I'm counting my buttons with Button Counter. Want to count yours?", "tt.m.two": "Will our money last together? We're counting our buttons with Button Counter. Want to join us?", "tt.m.other": "What does my financial future look like? I'm counting my buttons with Button Counter. Want to count yours?"});

/* testversie 9, rondgang 18-jarige (Paul, 7 dec 2026): leeftijd eerst, toekomstvorm voor 18–34, pensioen als ja/nee/weet ik niet, knopen terug */ Object.assign(I18N.en, {"iq.p": "Pick your age. A few short questions, no account.", "tv.q.persY": "Will you plan for yourself, or together with someone?", "tv.v.oneY": "Just me", "tv.v.twoY": "Together, for example once we move in together", "tv.v.twoS": "Together", "tv.h.budY": "This becomes your goal: what you want to spend per month later on.", "tv.i.budY": "Choose what you want to spend per month later on, in today’s amounts. We take price rises until then into account ourselves. Not sure yet? Pick the middle one; you can always change it. Children later on? Leave their costs out: by the time you stop, they have usually left home.", "tv.q.penY": "Are you building up a pension through your job?", "tv.q.penY_2": "Are you building up pensions through your jobs?", "tv.h.penY": "You don’t need to know the amount now. You can look it up later; until then your result leaves it out.", "tv.v.unk": "Don’t know", "tv.v.penLater": "Yes · amount later", "tv.penY.now": "Fill in the amount now", "tv.penY.edit": "Change the amount", "tv.dot.go": "Back to: {x}"});

/* review Engels ook voor de teksten van 18–34 (8 dec 2026) */ Object.assign(I18N.en, {"tv.h.budY": "This becomes your goal: what you want to spend each month in retirement.", "tv.i.budY": "Choose what you want to spend each month in retirement, in today’s amounts. We take price rises until then into account ourselves. Not sure yet? Pick the middle one; you can always change it. Planning to have children? Leave their costs out: by the time you retire, they have usually left home."});

/* Over-pagina: onderwijszin, vertrouwenszin, naam en foto (besluit Paul, 8 dec 2026; overdracht A) */ Object.assign(I18N.en, {"about.body": "<p class=\"ab-lead\">Button Counter began as a personal project. I didn’t only want to know where I stood, but also what I could do to get where I wanted to be.</p><p>So I started calculating. I laid out my own situation and changed one thing at a time.</p><p class=\"ab-ifs\"><span>What if I put in more?</span><span>What if I keep working for longer?</span><span>What if I invest differently?</span></p><p>After every change, I saw what it did. That showed me which strategy suits me best, not only to work out where I wanted to end up, but also how to get there.</p><p>I knew that idea from teaching: as a teacher, I built a calculation module that showed students what their study habits meant for moving up a year and passing.</p><p class=\"ab-turn\">I want to give you that same insight.</p><p>So my own calculations became an app for anyone with the same question. Whether you’re just starting out, in the middle of building up, or retirement is already in sight: you enter your own situation and try out what makes the difference.</p><p>And because it’s your money, everything stays in your own browser.</p><p class=\"ab-close\">Because it isn’t only about what you build up, but above all about what you can do with it.</p>", "about.makerLine": "Made Button Counter. First a teacher, now an education adviser.", "about.photoAlt": "Portrait of Paul Spoor, creator of Button Counter"});

/* versie 30 (Paul, 8 dec): alleen leeftijd op de startknoppen, dus de link noemt geen vraag meer */ Object.assign(I18N.en, {"iq.other": "Rather start another way?"});

/* versie 30, B (Paul, 8 dec): Pro zachter, één kopje voor de Pro-onderdelen en een regel met wat nog niet meetelt */ Object.assign(I18N.en, {"tv.g.pro": "For a more precise picture", "tv.nog": "Not counted yet:", "tv.nog.and": "and", "tv.nog.debt": "debts", "tv.nog.pot": "extra pension or pot"});

/* versie 30 (Paul, 8 dec): vertrouwenszin weg, regel bij de foto algemener, Over begint met het verhaal; Pro zachter zonder slotjes */ Object.assign(I18N.en, {"about.more": "Read more", "tv.soft.h": "This is part of Pro.", "tv.soft.cta": "See Pro · {p} one-off", "about.makerLine": "Made Button Counter. A teacher at heart."});

/* versie 30 (8 dec): grote schuld gratis (B5), speelknoppen (C2), Engelse review: overgebleven later/stop */ Object.assign(I18N.en, {"debt.proMore": "This second loan counts with Pro.", "tv.try": "Try:", "tv.try.stop": "Retire a year later", "tv.try.back": "Your total has been updated. Tap again to undo.", "sl.bigPro": "Is it a mortgage or another loan? Use the {debt} card for that.", "oth.cap": "This card goes up to {max}. For a larger loan or a mortgage, use the {debt} card.", "qp.en-late.a": "Yes. At 45 or 50 you often still have fifteen to twenty years before you retire. That is enough time for regular saving to make a real difference. Social Security or a State Pension will also cover part of your spending in retirement, so your savings do not have to do all the work. The useful question is how much each extra amount per month adds. Button Counter shows that as you change it.", "qp.en-on-track.a": "Rules of thumb say you should have a set multiple of your salary saved by 40 or 45. They skip what really decides it: what you want to spend in retirement, when you want to retire, and what Social Security, a State Pension or a workplace pension will pay. Button Counter puts those together. In a few short questions you see what you will have available to spend each month in retirement, and what changes it.", "qp.en-save-monthly.a": "No single percentage fits everyone. The right amount depends on what you want to spend in retirement, when you want to retire, and how much your pension and Social Security or State Pension will cover. Button Counter starts from those answers. Tap plus or minus on what you set aside each month and you see straight away how it increases your available budget in retirement.", "qp.en-save-or-invest.a": "Over ten or twenty years, money in a savings account and money that is invested can end up far apart, especially once inflation is counted. Investing also brings ups and downs along the way. Button Counter does not tell you what to do. It shows side by side what a cautious, a balanced and a more growth-focused mix could mean for what you can spend in retirement.", "qp.en-80-percent.a": "The 80% rule says you need about 80% of your pre-retirement income once you retire. It is a starting point, not a plan. Some people spend far less, because the mortgage is paid off and they no longer save for retirement. Others spend more, on travel or health care. Your own budget tells you more than a percentage of your salary. Enter it in Button Counter and see whether your savings and pensions can carry it.", "qp.en-need.fa": "It differs per person. It depends on your monthly budget, the age you retire, your Social Security or State Pension and the tax on your investments. Button Counter combines these and shows the savings you need for your money to last in 9 out of 10 scenarios.", "tt.m.retire": "Am I on track for retirement? I'm counting my buttons with Button Counter. Want to count yours?", "lp.spend.h1": "How much can I spend each month in retirement?", "lp.earlier.h1": "Can I retire early?", "tv.q.stop": "At what age do you want to retire?", "q.stop": "At what age do you want to retire?", "tv.q.stop_2": "At what age do you personally want to retire?", "tv.k.stop": "Retirement age", "opb.stStop": "Retire at", "tv.pen.early": "Starts before you retire. Until then it does not count towards your retirement budget.", "q.stopHint": "Leave empty and we assume you work until your {sp} starts ({a}). Want to retire earlier? Enter your age here."});

/* versie 30, C4 (overdracht): bij de vraag naar spaargeld een korte geruststelling */ Object.assign(I18N.en, {"tv.h.cap": "Roughly is fine. What you enter stays on your own device."});

/* versie 30: Wat is er nieuw */ Object.assign(I18N.en, {"rel.30.v": "Version 30 · December 2026", "rel.30.n1": "On the start screen you pick your age. For ages 18 to 34 the questions look ahead, with amounts that suit you.", "rel.30.n2": "Tap a button at the top to go back to a question you have already answered.", "rel.30.n3": "Below your result you can try what setting aside 100 more a month, or retiring a year later, does. Tap again to undo.", "rel.30.n4": "You can now count a mortgage or loan under Large debts.", "rel.30.n5": "No more padlocks. You only see what belongs to Pro when you tap it.", "rel.30.n6": "Under About you can read the story behind Button Counter, and meet its maker.", "rel.30.f1": "With a partner, the state pension was sometimes counted twice in the first total.", "rel.30.f2": "The explanation for extra income sometimes stayed on the Sex screen.", "rel.30.f3": "The English wording has been improved after a review by a native speaker."});

/* versie 30: dankwoord in Wat is er nieuw (Paul, 8 dec) */ Object.assign(I18N.en, {"rel.30.t": "Thank you to everyone who helped make the app better, and especially to Charlotte from <a href=\"https://orkneyoverlanders.com/\" target=\"_blank\" rel=\"noopener\">Orkney Overlanders</a>."});

/* versie 30.1 (Paul, 8 dec): speelknoppen weg, dus ook uit Wat is er nieuw */ Object.assign(I18N.en, {"rel.30.n3": "You can now count a mortgage or loan under Large debts.", "rel.30.n4": "No more padlocks. You only see what belongs to Pro when you tap it.", "rel.30.n5": "Under About you can read the story behind Button Counter, and meet its maker."});

/* testversie 11 (Paul, 15 dec): twee doelgroepen (18–34 en 35+), rekenspoor, abonnement */ Object.assign(I18N.en, {"iq.a35": "Age 35 and over", "iq.w.q": "Are you still working?", "iq.w1": "Yes, I’m still working", "iq.w2": "I’ve stopped, or nearly", "sp.go": "How is this amount worked out?", "sp.k": "Calculation trail", "sp.h": "How your amount is worked out", "sp.lead": "Every number below comes from what you entered and a few fixed assumptions. Tap Change to adjust it straight away.", "sp.s1": "What you entered", "sp.s2": "What comes in later", "sp.s3": "How your money grows", "sp.s4": "Year by year", "sp.s5": "Why {v} and not more", "sp.r.pers": "You’re planning for", "sp.v.one": "yourself", "sp.v.two": "the two of you", "sp.r.age": "Age", "sp.r.want": "Your goal", "sp.r.cap": "Savings and investments now", "sp.r.inl": "Set aside each month", "sp.r.stop": "Stop working at", "sp.r.end": "Planning until", "sp.r.rest": "Left at the end", "sp.from": "{v} from age {a}", "sp.until": "{v} until age {a}", "sp.r.wk": "Work", "sp.r.pot": "Extra pensions or pots", "sp.none": "Nothing yet. Add your pension or other income and it counts here.", "sp.r.mix": "Investment mix", "sp.r.ret": "Expected return per year", "sp.r.cost": "Costs per year", "sp.r.inf": "Inflation per year", "sp.r.tax": "Tax", "sp.tax.none": "Not included", "sp.tax.nl": "Box 3 on your wealth", "sp.tax.pct": "{p} on returns above {a}", "sp.r.real": "Growth per year after costs and inflation", "sp.t4": "With the average return from above, in today’s money.", "sp.ex": "The first year written out, from age {a}:", "sp.e.start": "Savings and investments at the start", "sp.e.in": "Added: what you set aside", "sp.e.out": "Taken out: your spending minus your income", "sp.e.grow": "Growth, {g}", "sp.e.tax": "Tax", "sp.e.end": "At the end, at age {a}", "sp.c.age": "Age", "sp.c.flow": "Per month in or out", "sp.c.tax": "Tax per year", "sp.c.cap": "Wealth at year end", "sp.c.stop": "stop", "sp.why": "We run {n} possible paths for the markets, each with different good and bad years. {v} is the highest monthly amount at which your money lasts until age {e} in 9 out of 10 paths.", "sp.whyO": "We run {n} possible paths for the markets, each with different good and bad years. {v} is the highest amount you can spend each month from age {s}, with your money lasting until age {e} in 9 out of 10 paths.", "sp.why2": "With only the average return from the table, it would be higher: {v} a month. The difference is your buffer for bad years.", "sp.src": "Fixed assumptions per year: shares {eq} on average (swings of {eqs}), bonds {bo} ({bos}), savings {ca}. Everything in today’s money.", "sp.err": "The calculation trail couldn’t be shown right now. Please try again in a moment.", "pro.pm": "{p} a month", "tv.pro.once": "Cancel any month.", "tv.soft.cta": "See Pro · {p}"});

/* testversie 12 (Paul, 25 dec): voorproef bij elke keuze en het financieel eindrapport (Pro) */ Object.assign(I18N.en, {"tv12.hint": "Under each amount you see what it adds per month later on.", "rp.brand": "Button Counter", "rp.kick": "Not advice, but insight", "rp.title": "Financial report", "rp.bar": "Sample report", "rp.wm": "Sample", "rp.card": "Everything worked out in one overview, to keep or print", "rp.sample": "This is a sample with made-up figures: Sam, aged 38. With Pro, your own plan appears here.", "rp.m.for": "For", "rp.m.date": "Date", "rp.m.ctry": "Country", "rp.h1": "Summary", "rp.pm9": "per month, in today's money. Works in 9 out of 10 market paths.", "rp.over": "Above your goal", "rp.short": "Below your goal", "rp.succ": "Chance of reaching your goal", "rp.capStop": "Savings at age {a} (middle outcome)", "rp.v.ok": "With this plan you can spend {t} a month. That is {d} more than your goal of {w}.", "rp.v.gap": "With this plan you can spend {t} a month. That is {d} less than your goal of {w}. Under What if you can see what narrows the gap.", "rp.v.none": "With this plan you can spend {t} a month.", "rp.h2": "Starting points", "rp.l2": "This is what you entered. All amounts are in today's money.", "rp.h3": "How your monthly amount is built up", "rp.l3": "What each part contributes. The lines add up to your monthly amount.", "rp.tot": "Total", "rp.h4": "Assumptions", "rp.l4": "The figures used in the calculation. You can change them in the app.", "rp.h5": "Range of your savings", "rp.l5": "From {n} possible market paths: a poor, a middle and a good one. In today's money.", "rp.q10": "Poor (1 in 10)", "rp.q50": "Middle", "rp.q90": "Good (1 in 10)", "rp.half": "In half of the market paths the monthly amount could be {v}. This report is more cautious and uses {t}.", "rp.h6": "What if", "rp.l6": "One thing changes, the rest stays the same. This shows which choice matters most.", "rp.c.what": "Change", "rp.c.new": "New monthly amount", "rp.c.diff": "Difference", "rp.s.inl": "Saving {v} more a month", "rp.s.later": "Stopping work a year later", "rp.s.early": "Stopping work a year earlier", "rp.s.cap": "{v} more in savings", "rp.s.capless": "{v} less in savings", "rp.s.long": "Planning {n} years longer", "rp.h7": "Year by year", "rp.h8": "How this was calculated", "rp.disc": "This report is not financial advice. It is a calculation based on what you entered and on assumptions about returns, inflation and tax. Reality will turn out differently. Discuss important decisions with an adviser.", "rp.print": "Print or save as PDF", "rp.want": "My own report", "rp.cta.h": "Your plan in this report", "rp.cta.p": "With Pro this shows what you entered: every amount worked out, ready to keep, print or take to your adviser."});

/* testversie 12: jaartabel uit het rekenspoor, verwijzing naar het eindrapport */ Object.assign(I18N.en, {"sp.rap.h": "The full picture, year by year", "sp.rap.s": "In the Financial report"});

/* testversie 12: het effect van een antwoord in woorden */ Object.assign(I18N.en, {"tv12.hint": "Under each amount: what that answer adds per month later on. Your choice counts straight away in the amount at the top.", "tv12.inUp": "of which {v} from this answer", "tv12.inDown": "this answer costs {v}", "tv12.inZero": "this answer does not change your amount", "tv12.more": "{v} more a month", "tv12.less": "{v} less a month", "tv12.same": "no difference"});

/* testversie 12, ronde 4: uitklapveld 'Wat doet dit antwoord?' */ Object.assign(I18N.en, {"xp.sum": "What does this answer do?", "xp.lg.w": "Working and saving", "xp.lg.g": "From your savings only", "xp.lg.a": "{sp} and your savings", "xp.stop.why": "The earlier you stop, the shorter you save and the longer your money has to last.", "xp.stop.sum": "You save for another {w} years. After that your money has to last {r} years.", "xp.stop.gap": "For the first {g} of those years you do not get your {sp} yet. Those years come entirely out of your savings. That lowers your monthly amount the most.", "xp.stop.nogap": "Your {sp} starts as soon as you stop. Your savings only top it up.", "xp.stop.up": "Compared with stopping at {a}, this adds {v} a month.", "xp.stop.down": "Compared with stopping at {a}, this costs {v} a month.", "xp.pers.why": "Together you get the {sp} twice. Per person that can be less than when you are on your own.", "xp.pers.sum": "Alone: {one} a month. Together: 2 × {two} = {tot} a month.", "xp.pers.share": "With a partner, your goal, your savings and what you set aside count for the two of you.", "xp.sex.why": "On average, women live longer than men. So the app uses a different end age: your money has to last shorter or longer. It has nothing to do with income.", "xp.sex.sum": "The app now plans to age {e}. From the moment you stop, your money has to last {r} years.", "xp.sex.own": "You chose an end age yourself: {e}. This answer does not change it."});

/* testversie 12, ronde 4b: uitklapveld korter */ Object.assign(I18N.en, {"xp.sex.why": "On average, women live longer than men. Your money then has to last longer. It has nothing to do with income.", "xp.sex.sum": "The app now plans to age {e}.", "xp.stop.nogap": "Your {sp} starts as soon as you stop.", "xp.stop.gap": "For the first {g} years you do not get your {sp} yet. Those come entirely out of your savings. That lowers your monthly amount the most.", "xp.pers.why": "Together you get the {sp} twice. Per person that can be less than on your own."});

/* testversie 12: schuld die klaar is voor je stopt */ Object.assign(I18N.en, {"debt.done": "This debt is paid off before you stop work at {a}. Until then you pay it from your income, so it does not affect your amount for later."});

/* testversie 12, ronde 5: rapport als document */ Object.assign(I18N.en, {"rp.pg": "Page {n} of {m}", "rp.you": "Your amount", "rp.life.h": "Your lifeline", "rp.life.l": "How your life is divided up in this plan.", "rp.fan.l": "The line is the middle outcome. The light band shows how things could go in poor and in good market years.", "rp.neg": "A line with a minus lowers your monthly amount, for example stopping earlier or a debt.", "rp.read": "All amounts are per month and in today's money, unless stated otherwise."});

/* testversie 12 (Paul, 26 dec): Pro-prijs terug naar live (14,99 eenmalig) */ Object.assign(I18N.en, {"tv.pro.once":"One-time, no subscription.","tv.soft.cta":"See Pro · {p} one-off"});
/* testversie 12 (Paul, 26 dec): Pro-knop in het voorbeeldrapport zonder prijs op de knop */ Object.assign(I18N.en, {"rp.cta.h": "This report, with your numbers", "rp.cta.p": "What you entered, worked out into one document. To keep, print or take to your adviser.", "rp.cta.btn": "See what's in Pro", "rp.cta.price": "{p} one-off, no subscription."});
/* versie 31 (26 dec): schuld klaar voor je stopt; Wat is er nieuw */ Object.assign(I18N.en, {"debt.done": "This debt is paid off before you stop work at {a}. Until then you pay it from your income, so it does not affect your amount for later.", "rel.31.v": "Version 31 · December 2026", "rel.31.f1": "A debt that is paid off before you stop work made your amount for later too high. This is fixed; your result may be lower as a result.", "rel.31.f2": "The word 'source' next to a figure now opens the source."});
/* versie 32 (26 dec): testversie 12 live; Wat is er nieuw */ Object.assign(I18N.en, {"sp.why2": "With only the average return, it would be higher: {v} a month. The difference is your buffer for bad years.", "rel.32.v": "Version 32 · December 2026", "rel.32.n1": "Below your amount you now find “How is this amount worked out?”. It shows step by step what state pension, pension, savings and tax do.", "rel.32.n2": "When you change an answer, the difference shows briefly next to your amount before it is added in.", "rel.32.n3": "At stopping age, alone or together, and sex, you can open “What does this answer do?”, with a lifeline.", "rel.32.n4": "The start screen has two groups: ages 18 to 34, and 35 and over.", "rel.32.n5": "New: the Financial report. You can view a sample; your own report is part of Pro.", "rel.32.n6": "The Overview is calmer, and the button to install the app stands out more."});
/* versie 33 (26 dec): seizoenstint */ Object.assign(I18N.en, {"rel.33.v": "Version 33 · December 2026", "rel.33.n1": "Around the holidays the app gets a Christmas tint, and on 31 December a New Year's Eve tint. From 1 January everything looks normal again."});
/* versie 34 (26 dec): dankwoord bovenaan in Wat is er nieuw */ Object.assign(I18N.en, {"rel.34.v": "Version 34 · December 2026", "rel.34.sk": "With many thanks to", "rel.34.sn": "Richard, Lars and Jasper", "rel.34.st": "For sharing their feedback. With it they have contributed to financial insight for all users.", "rel.34.h": "What is better now", "rel.34.n1": "Below your amount you now find “How is this amount worked out?”. It shows step by step what state pension, pension, savings and tax do.", "rel.34.n2": "When you change an answer, the difference shows briefly next to your amount before it is added in.", "rel.34.n3": "At stopping age, alone or together, and sex, you can open “What does this answer do?”, with a lifeline.", "rel.34.n4": "The start screen has two groups: ages 18 to 34, and 35 and over.", "rel.34.n5": "New: the Financial report. You can view a sample; your own report is part of Pro.", "rel.34.n6": "The Overview is calmer, and the button to install the app stands out more.", "rel.34.n7": "Around the holidays the app gets a Christmas tint, and on 31 December a New Year's Eve tint. From 1 January everything looks normal again."});
Object.assign(I18N.en, {"rel.34.st": "For their contribution to even better financial insight for all users."});
/* versie 34: lijst herschreven vanuit het nut voor de gebruiker; feestdagen eruit (Paul, 26 dec) */ Object.assign(I18N.en, {"rel.34.n1": "See how your amount is built up. Tap “How is this amount worked out?” below your amount.", "rel.34.n2": "See straight away what an answer does: the difference visibly adds to your amount.", "rel.34.n3": "Understand why an answer matters. Open “What does this answer do?” at stopping age, alone or together, and sex.", "rel.34.n4": "Start faster: choose age 18–34 or 35 and over and you get the questions that fit you.", "rel.34.n5": "Tap a chart on the Overview to see what is behind it.", "rel.34.n6": "Check the figures yourself: tap “source” at a step and it takes you to the source.", "rel.34.n7": "View your plan as one document. You can keep the Financial report, print it or take it to your adviser.", "rel.34.n8": "Find what matters faster on a calmer Overview, and put the app on your phone with the button at the top right."});
Object.assign(I18N.en, {"rel.34.n7": "New: the Financial report. Your plan as one document, to keep, print or take to your adviser. Have a look at the sample."});
Object.assign(I18N.en, {"rel.34.n7": "New: the Financial report. Your plan as one document, to keep, print or take to your adviser."});
/* versie 35 (26 dec): plan delen met je partner naast het Financieel eindrapport; flits verholpen */ Object.assign(I18N.en, {"sh.h": "Share or keep your plan", "sh.sub": "Work on it together, or get your plan as a document.", "sh.plan": "Share your plan with your partner", "sh.link": "Share your plan with your partner", "sh.linkS": "Copy a link. Your partner opens the app with your numbers in it and can carry on from there. The link contains your numbers.", "sh.print": "Financial report", "sh.printS": "Your plan as a document, to print, save as a PDF or share.", "rel.35.v": "Version 35 · December 2026", "rel.35.n1": "Work on it together: share your plan with your partner through a link. Your partner opens the app with your numbers in it and can carry on from there.", "rel.35.n2": "Want something to print, save as a PDF or send on? That is what the Financial report is for: your plan as a document.", "rel.35.f1": "After the basic questions, the Overview flashed briefly when you went on to sharpen your result. That is fixed."});
/* versie 34, samengevoegd (Paul, 26 dec): kort en vanuit het voordeel voor de gebruiker */ Object.assign(I18N.en, {"rel.34.n1": "See step by step how your amount is built up.", "rel.34.n2": "See straight away what each answer does to your amount.", "rel.34.n3": "Understand why an answer matters, with an explanation at the question.", "rel.34.n4": "Start faster, with questions that fit your age.", "rel.34.n5": "Tap a chart to see what is behind it.", "rel.34.n6": "Check the figures yourself: tap “source”.", "rel.34.n7": "Work on it together: share your plan with your partner through a link.", "rel.34.n8": "Take your plan with you as a Financial report: print it, save it as a PDF or share it.", "rel.34.n9": "Find what matters faster on a calmer Overview.", "rel.34.f1": "Your amount is the same after a reload and for your partner through the link.", "rel.34.f2": "After the basic questions you move on smoothly to sharpening your result."});
/* Paul, 26 dec: herstelde fouten heten in Wat is er nieuw alleen bugfixes */ Object.assign(I18N.en, {"rel.bug": "Plus: bug fixes."});
/* 1 januari 2027: wat er nog af gaat, in Hoe komt dit bedrag tot stand */ Object.assign(I18N.en, {"le.vanaf": "{v} from {a}", "le.tot": "{v} until {a}", "le.klaar": "{v}, done at {a}", "le.opje": "{v} at age {a}", "le.inbud": "{v} until {a}, part of your monthly budget", "le.huis": "Mortgage", "le.lening": "Loan", "le.eraf": "What still goes out"});
/* 1 januari 2027: de uitleg bij de rekenkeuze klopt weer met de vaste uitkomst */ Object.assign(I18N.en, {"w.autoPicked": "used by the app", "pf.autoOp": "The app now uses {pf}: with your figures, that mix gives the highest amount that works in 9 out of 10 cases. The chance of reaching your goal is then {p}. Another mix can give a better chance of a high goal, with bigger swings. This is a calculation default and not investment advice. You can choose another mix yourself."});
