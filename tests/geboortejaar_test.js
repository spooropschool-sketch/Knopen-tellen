/* De AOW-leeftijd hangt af van je geboortejaar. Dat moet elk jaar vanzelf meeschuiven. Draaien: node tests/geboortejaar_test.js */
const fs = require('fs'), path = require('path');
const kan = ['../src/index.html', '../voorbeeld/bovenkant/index.html'].map(f => path.join(__dirname, f)).filter(f => fs.existsSync(f))[0];
const s = fs.readFileSync(kan, 'utf8'), a = s.indexOf('  var AOWP = '), b = s.indexOf('  /* prijsniveaus 2025', a);
function op(datum, land, leeftijd) {
  const Nep = class extends Date { constructor() { super(datum); } };
  return new Function('Date', 'prefs', s.slice(a, b) + '\nreturn [bornIn(' + leeftijd + '), spAgeFor(' + leeftijd + ')];')(Nep, { country: land });
}
let fout = 0;
function chk(naam, is, moet) { const ok = JSON.stringify(is) === JSON.stringify(moet); if (!ok) fout++; console.log((ok ? 'ok    ' : 'FOUT  ') + naam + (ok ? '' : ': ' + JSON.stringify(is) + ' in plaats van ' + JSON.stringify(moet))); }
chk('31 december 2026, 42 jaar: geboren in 1984', op('2026-12-31T12:00', 'NL', 42), [1984, 68.75]);
chk('1 januari 2027: nog steeds 1984', op('2027-01-01T12:00', 'NL', 42), [1984, 68.75]);
chk('1 juli 2027: 1985', op('2027-07-01T12:00', 'NL', 42)[0], 1985);
chk('1 januari 2030: 1987', op('2030-01-01T12:00', 'NL', 42)[0], 1987);
chk('wie even oud is, krijgt later een hogere AOW-leeftijd', op('2040-08-01T12:00', 'NL', 42)[1] > op('2026-12-31T12:00', 'NL', 42)[1], true);
chk('Frankrijk 1965: 63 jaar', op('2027-02-01T12:00', 'FR', 61), [1965, 63]);
chk('Verenigd Koninkrijk 1977: 67,5 jaar', op('2027-02-01T12:00', 'GB', 49), [1977, 67.5]);
console.log(fout ? '\n' + fout + ' fout' : '\nAlles goed'); process.exit(fout ? 1 : 0);
