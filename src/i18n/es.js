/* Knopenteller: alle teksten in het Spaans. Elke taal heeft een eigen bestand met dezelfde sleutels;
   latere Object.assign-regels vullen aan of overschrijven. De build controleert dat geen sleutel ontbreekt. */
var I18N = self.I18N || {};
I18N.es = {
  'brand.aria': 'Button Counter, ir al resumen', 'nav.aria': 'Páginas', 'lang.label': 'Idioma',
  'tab.overview': 'Resumen', 'tab.input': 'Rellenar', 'tab.insight': 'Análisis', 'tab.about': 'Acerca de',
  'alt.pouch': 'Una mano apila botones pastel junto a una bolsa de cuero abierta', 'alt.notebook': 'Un cuaderno abierto junto a botones colocados como un pequeño gráfico de barras',
  'alt.bowls': 'Botones ordenados por color en cuencos pequeños', 'alt.stacks': 'Botones en una balanza de latón, una decisión sopesada frente a otra', 'alt.path': 'Un camino sinuoso de botones hacia un horizonte soleado',
  'ov.h': '¿Cómo estás?', 'ov.h_2': '¿Cómo estáis?',
  'ov.subEmpty': 'Indica abajo, en Cálculo rápido, tu edad y cuánto quieres gastar al mes.', 'ov.subEmpty_2': 'Indicad abajo, en Cálculo rápido, vuestras edades y cuánto queréis gastar al mes.',
  'ov.subCap': 'Patrimonio {c},', 'ov.subNoCap': 'Aún no hay patrimonio: el resumen usa {c}, la cantidad que alcanza con un 90 % de probabilidad,',
  'ov.subRest': '{b} al mes para gastar, {r}. Todos los importes en dinero de hoy.',
  'q.eyebrow': 'Cálculo rápido', 'q.h': '¿Qué necesitas?', 'q.h_2': '¿Qué necesitáis?',
  'q.sub': 'Elige tu país, indica tu edad y cuánto quieres gastar al mes. Button Counter completa el resto: la edad de la pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.',
  'q.sub_2': 'Elegid vuestro país, indicad vuestras edades y cuánto queréis gastar al mes. Button Counter completa el resto: la edad de la pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.',
  'q.capital': 'Ahorros e inversiones que tienes ahora', 'q.capital_2': 'Ahorros e inversiones que tenéis ahora', 'q.optional': '(opcional)', 'q.budgetPh': 'por ejemplo 2500',
  'q.ageYou': 'Tu edad', 'q.ageOf': 'Edad de {n}', 'q.spYou': 'Tu {sp} esperada, al mes', 'q.spOf': '{sp} esperada de {n}, al mes',
  'q.spHint': '{InCountry} la {sp} depende de tu vida laboral. Indica lo que esperas (consulta {site}). Si lo dejas vacío, Button Counter calcula sin ella.',
  'f.country': 'País donde vives', 'f.persons': '¿Para cuántas personas?', 'p.one': '1 persona', 'p.two': '2 personas',
  'p.you': 'Tú', 'p.partner': 'Pareja', 'p.partnerAsk': 'tu pareja',
  'f.sex': 'Sexo', 'sex.m': 'Hombre', 'sex.f': 'Mujer', 'sex.man': 'un hombre', 'sex.woman': 'una mujer', 'sex.person': 'una persona',
  'f.name': 'Nombre', 'f.name1': 'Tu nombre', 'f.name2': 'Nombre de tu pareja', 'ctry.other': 'Otro país',
  'u.years': 'años', 'u.netMonth': '{cur} netos al mes', 'u.workMonth': '{cur} al mes hasta los 67', 'u.pctCap': '% del patrimonio', 'u.perPersonYear': '{cur} por persona y año',
  'ageYM': '{y} años y {m} meses',
  'spName': 'pensión pública', 'spName.NL': 'AOW (pensión pública)', 'spName.GB': 'State Pension', 'spName.US': 'Social Security',
  'tag.bron': 'fuente', 'tag.aanname': 'supuesto', 'tag.zelf': 'rellenar tú',
  'key.bron': 'fuente oficial en línea, comprobada al crear la app', 'key.aanname': 'valor por defecto, comprueba si te encaja', 'key.zelf': 'datos que conoces o tienes que buscar',
  'g.key': 'Marca 75 %: justo · marca 90 %: holgado', 'g.lbl': 'probabilidad de éxito',
  'g.empty': 'Cada botón representa un futuro posible. Al rellenar los datos verás cuántos salen bien.',
  'g.text': 'En {n} de los 20 botones el patrimonio alcanza {r}. Cada botón representa un futuro posible.',
  'w.success': 'Probabilidad de éxito', 'w.sp': 'Pensión pública', 'w.pension': 'Pensión privada', 'w.work': 'Ingresos extra', 'w.fromCap': 'Del patrimonio', 'w.spendLine': 'Presupuesto mensual',
  'w.and': ' y ', 'w.now': 'Hoy', 'w.picked': 'elegida', 'w.autoPicked': 'elegida automáticamente',
  'ref.one': 'hasta que tengas {a} años', 'ref.two': 'hasta que {n} tenga {a} años',
  'v.empty': 'Aún sin rellenar', 'v.emptyText': 'En cuanto indiques cuánto quieres gastar al mes, verás aquí la probabilidad de que tu patrimonio alcance.',
  'v.good': 'Holgado', 'v.warn': 'Justo', 'v.risky': 'Arriesgado', 'v.bad': 'No viable',
  'v.ok': 'Con {c} y {b} al mes para gastar, tu dinero alcanza {r}. Al final quedan {e}.', 'v.ok_2': 'Con {c} y {b} al mes para gastar, vuestro dinero alcanza {r}. Al final quedan {e}.',
  'v.shortOne': 'El patrimonio se agota hacia los {a} años. Te faltan {g} de capital inicial, o el presupuesto mensual debe bajar a {mb}.',
  'v.shortTwo': 'El patrimonio se agota cuando {n} cumpla unos {a} años. Os faltan {g} de capital inicial, o el presupuesto mensual debe bajar a {mb}.',
  'v.pf': 'Cartera {pf}', 'v.work': 'Ingresos extra {w} al mes hasta los 67', 'v.sim': 'Probabilidad de éxito con rentabilidades variables ({pf}): {p}.',
  'k.end': 'Patrimonio restante a la edad final', 'k.endS': 'con rentabilidad media, en dinero de hoy', 'k.need': 'Capital inicial necesario', 'k.needS': 'para {b} al mes',
  'k.bufOrShort': 'Margen o déficit', 'k.buffer': 'Margen', 'k.short': 'Déficit', 'k.bufS': '{p} por encima del mínimo', 'k.shortS': '{p} por debajo del mínimo',
  'k.max': 'Presupuesto mensual máximo', 'k.maxS': 'con {c} ({d} al mes respecto a ahora)', 'k.wr': 'Retirada al inicio (año 1)', 'k.wrS': 'del patrimonio al año, {m} al mes', 'k.tax': 'Impuestos en el año 1',
  'fan.h': 'Evolución de tu patrimonio', 'fan.h_2': 'Evolución de vuestro patrimonio', 'fan.view': 'Vista', 'fan.nominal': 'Nominal', 'fan.real': 'Real', 'fan.zoomIn': 'Acercar', 'fan.zoomOut': 'Alejar',
  'fan.lg.mid': 'Centro', 'fan.lg.likely': 'Probable (50 % central)', 'fan.lg.less': 'Menos probable (80 %)', 'fan.lg.rare': 'Raro (95 %)', 'fan.lg.spAge': 'Edad de jubilación',
  'fan.empty': 'En cuanto indiques cuánto quieres gastar al mes, verás aquí cómo puede evolucionar tu patrimonio en años buenos y malos.',
  'fan.subEmpty': 'Cómo puede evolucionar el patrimonio con rentabilidades variables.', 'fan.wr': 'Retirada al mes en el año 1', 'fan.wrS': 'Retirada al mes en el año 1 ({p} del patrimonio al año)',
  'fan.assump': 'Supuestos de la cartera', 'fan.assumpLater': 'aparecen al rellenar', 'fan.aria': 'Rango del patrimonio por edad',
  'fan.zero': 'Probabilidad de que se haya agotado', 'fan.mix': '{a} % acciones, {b} % bonos, {c} % ahorro', 'fan.costs': '{p} de costes al año',
  'fan.sub': 'Así puede evolucionar el patrimonio cuando la rentabilidad varía, con la cartera «{pf}», {n} simulaciones. Cada año sale primero la retirada y después los impuestos. Cuanto más oscura la banda, más probable. Toca o pasa el cursor por el gráfico para ver cifras.',
  'fan.noteNom': 'Nominal: importes tal como aparecerán en la cuenta en ese momento, con {p} de inflación anual.', 'fan.noteReal': 'Real: en dinero de hoy, para que los importes sigan siendo comparables con los años.',
  'fl.0': 'Muy bueno (1 de 40)', 'fl.1': 'Bueno (1 de 10)', 'fl.2': 'Por encima del centro (1 de 4)', 'fl.3': 'Centro', 'fl.4': 'Por debajo del centro (1 de 4)', 'fl.5': 'Malo (1 de 10)', 'fl.6': 'Muy malo (1 de 40)',
  'tbl.summary': 'Ver por año en una tabla', 'tbl.note': 'Edad de {who}. Patrimonio con rentabilidad media. Retirada al mes: lo que aún sale del patrimonio tras las pensiones; un signo menos significa que sobra dinero.',
  'tbl.age': 'Edad', 'tbl.cap': 'Patrimonio', 'tbl.min': 'Mínimo necesario', 'tbl.draw': 'Retirada/mes', 'tbl.tax': 'Impuestos/año',
  'flow.h': '¿Cuánto quieres gastar al mes y de dónde sale?', 'flow.h_2': '¿Cuánto queréis gastar al mes y de dónde sale?',
  'flow.sub': 'Por año, en dinero de hoy: la parte que viene de la pensión pública, la pensión privada y el trabajo y la parte que sale del patrimonio. Toca o pasa el cursor por una barra para ver cifras.',
  'flow.empty': 'En cuanto indiques cuánto quieres gastar al mes, verás aquí por año qué parte viene de pensiones y trabajo y qué parte del patrimonio.',
  'flow.aria': 'Presupuesto mensual por año, repartido entre pensión pública, pensión privada, ingresos extra y patrimonio', 'flow.over': 'Sobrante por encima del presupuesto',
  'next.h': 'Más análisis', 'next.pf': 'Comparar carteras', 'next.pfS': 'Ahorro, conservadora, equilibrada y agresiva lado a lado', 'next.ld': 'Otro presupuesto mensual', 'next.ldS': 'Lo que exige un poco más o menos al mes', 'next.kp': 'Poder adquisitivo por país', 'next.kpS': 'Lo que vale tu presupuesto en otros lugares',
  'in.h': 'Cinco botones pequeños', 'in.sub': 'Todo se recalcula al instante y se guarda solo en este navegador.', 'in.steps': 'Pasos', 'stepOf': 'Paso {n} de {m}',
  'st1.t': 'Quién', 'st1.h': '¿Quién eres?', 'st1.h_2': '¿Quiénes sois?', 'st1.s': 'Primero el país y el número de personas. Los nombres son opcionales: hacen más personales los gráficos y textos y se quedan en este navegador.',
  'h.country': 'Fija la moneda, las reglas de la pensión pública, los impuestos sobre inversiones y la esperanza de vida. Todo sigue siendo editable.',
  'h.persons': 'Con dos personas, Button Counter cuenta dos pensiones públicas y privadas y las exenciones para dos.',
  'h.sex': 'Para la esperanza de vida, que la app usa como edad final.',
  'st2.t': 'Patrimonio y presupuesto', 'st2.h': 'Patrimonio y presupuesto mensual', 'st2.s': 'Lo que hay ahora y lo que sale cada mes, en neto.',
  'st3.t': 'Pensiones', 'st3.h': 'Pensión pública y privada', 'st3.s': 'Ingresos que llegan más adelante. Desactiva lo que no corresponda.',
  'f.spOn': 'Tiene derecho a {sp}', 'f.penOn': 'Tiene un plan de pensiones de empresa o privado', 'b.spAuto': 'Volver a calcular automáticamente la edad y el importe de la pensión pública',
  'st4.t': 'Decisiones', 'st4.h': 'Decisiones', 'st4.s': 'Cómo está invertido el patrimonio, cómo tributa y hasta cuándo debe durar.',
  'f.portfolio': 'Cartera (mezcla de inversión)', 'pf.auto': 'Automática', 'pf.def': 'Conservadora', 'pf.mid': 'Equilibrada', 'pf.agg': 'Agresiva',
  'f.box3': 'Box 3 (impuesto neerlandés sobre el patrimonio)', 'b3.o1': 'Ponderado', 'b3.o2': 'Actual (2026)', 'b3.o3': 'Malo (2027)', 'b3.o0': 'Desactivado',
  'f.tax': 'Impuestos sobre la rentabilidad', 'b.taxReset': 'Volver al valor por defecto de {country}',
  'f.runUntil': 'Duración hasta la edad final de', 'h.runUntil': 'El escenario dura hasta que esa persona alcance la edad final indicada abajo.',
  'b.auto': 'Volver a calcular automáticamente la edad de jubilación y la edad final',
  'st5.t': 'Supuestos', 'st5.h': 'Otros supuestos', 'st5.s': 'Valores por defecto. Déjalos o cámbialos.',
  'f.cur': 'Moneda', 'h.cur': 'Solo cambia cómo se muestran los importes; no se convierte nada.', 'mk.summary': 'Supuestos de mercado y fuentes', 'b.resetAll': 'Restablecer todas las cifras a los valores iniciales',
  'f.startkapitaal': 'Capital inicial', 'h.startkapitaal': 'El patrimonio que hay ahora para vivir: ahorros e inversiones juntos.',
  'f.budget': '¿Cuánto quieres gastar al mes?', 'f.budget_2': '¿Cuánto queréis gastar al mes?', 'h.budget': 'El objetivo: neto al mes, todo incluido. Vivienda, compra, viajes y una reserva para imprevistos. Button Counter calcula si es viable y de dónde sale el dinero.',
  'f.werk': 'Ingresos extra netos al mes', 'h.werk': 'Opcional. Neto al mes hasta los 67 (con dos personas, mientras una tenga menos de 67).',
  'f.leeftijdPaul': 'Edad actual', 'h.leeftijdPaul': 'Tu edad hoy, en años cumplidos.', 'f.leeftijdDiana': 'Edad actual', 'h.leeftijdDiana': 'Edad hoy, en años cumplidos.',
  'f.spAge': 'Edad de la {sp}', 'h.spAge': 'Calculada a partir de tu edad y país. Cámbiala si conoces tu propia fecha.',
  'f.spAmt': '{Sp}, neta al mes', 'h.spAmt': 'Por persona. Se rellena sola donde el importe es fijo; si no, usa el importe de tu propio informe.',
  'f.penAmt': 'Pensión privada neta al mes', 'h.penAmt': 'Plan de empresa o privado, sin la pensión pública. Los importes del informe se tratan como dinero de hoy.',
  'f.penAge': 'La pensión privada empieza a los', 'h.penAge': 'Edad de inicio según tu informe.',
  'f.eindleeftijd': 'Edad en la que el patrimonio puede agotarse', 'h.eindleeftijd': 'Automáticamente la esperanza de vida media para tu edad y sexo. La mitad de la gente vive más: elige una edad mayor para tener más margen.',
  'f.restkapitaal': 'Capital que quieres conservar a esa edad', 'h.restkapitaal': 'Cero significa que el patrimonio puede agotarse.',
  'f.inflatie': 'Inflación anual', 'h.inflatie': 'Por defecto 2,4 %, según la media a largo plazo.',
  'f.kosten': 'Costes de inversión anuales', 'h.kosten': 'Costes de fondos y plataforma. Indica los costes de tus propias inversiones. Los impuestos no están incluidos aquí.',
  'f.taxRate': 'Tipo impositivo sobre la rentabilidad', 'h.taxRate': 'Se aplica cada año a la rentabilidad por encima de la exención. Las pérdidas no se compensan.',
  'f.taxAllow': 'Exención', 'h.taxAllow': 'Rentabilidad por persona y año que queda libre de impuestos.',
  'tax.none': 'sin impuestos sobre la rentabilidad', 'tax.label': '{r} % de impuestos sobre la rentabilidad',
  'b3.label.0': 'box 3 desactivado', 'b3.label.1': 'box 3 ponderado (75 % hacia el peor caso)', 'b3.label.2': 'box 3 a tanto alzado 2026', 'b3.label.3': 'box 3 a tanto alzado, propuesta 2027',
  'b3.both': 'para los dos', 'b3.you': 'para ti',
  'b3.h0': 'El box 3 no se tiene en cuenta.', 'b3.h2': 'El sistema actual: 36 % sobre una rentabilidad supuesta del 6,00 % en inversiones, {a} exentos {who}.',
  'b3.h3': 'Peor caso: la propuesta de 2027 sigue vigente. {b} exentos {who}, 36 % sobre una rentabilidad supuesta del 7,87 %.',
  'b3.h1': 'Una línea entre las tres propuestas, de favorable (impuesto sobre la ganancia al vender) pasando por el tanto alzado actual (2026) hasta malo (sigue la propuesta de 2027). Este escenario está al 75 % hacia el peor caso: {c} exentos {who} y 36 % sobre una rentabilidad supuesta del 7,31 %.',
  'pf.autoHint': 'Elegida: {pf} (probabilidad de éxito {p}). La opción automática elige la cartera con mayor probabilidad de éxito con los ajustes actuales; con menos de 1 punto de diferencia, gana la que deja más al final.',
  'pf.mixHint': '{a} % acciones, {b} % bonos, {c} % ahorro. Rentabilidad esperada {r} bruta al año, oscilación de unos {s} al año.',
  'le.src.NL': 'CBS 2024', 'le.src.eu': 'estimación basada en Eurostat 2023', 'le.src.gb': 'estimación basada en ONS 2021–23', 'le.src.us': 'estimación basada en CDC 2023', 'le.src.xx': 'datos neerlandeses, CBS 2024',
  'adv.eyebrow': 'Consejo', 'adv.h': 'Esto es lo que necesitas', 'adv.h_2': 'Esto es lo que necesitáis', 'adv.bigS': 'de patrimonio desde hoy, con un 90 % de probabilidad de que baste',
  'adv.p': 'Para gastar {b} al mes {r}. Con rentabilidad media el mínimo es {min}. La mejor mezcla de inversión para ello es {pf}.',
  'adv.spFrom': '{sp} desde los {a}, {amt} al mes', 'adv.noSp': 'Sin {sp}', 'adv.pen': '{amt} de pensión privada al mes', 'adv.noPen': 'sin pensión privada', 'adv.empty': 'El bote puede quedar vacío al final.',
  'adv.basisOne': 'La edad final de {a} años es la esperanza de vida media para {s} de {now} años ({src}).', 'adv.basisTwo': 'La edad final es la esperanza de vida media de quien de vosotros previsiblemente viva más ({src}).',
  'adv.basisOwn': 'La edad final de {a} años la has elegido tú.', 'adv.long': 'Si vives 5 años más, hasta los {a}, necesitas {c} para el mismo 90 %.', 'adv.long_2': 'Si dura 5 años más, hasta los {a}, necesitáis {c} para el mismo 90 %.',
  'adv.spMissing': 'Tu {sp} aún no se incluye: en este país depende de tu vida laboral. Indica arriba el importe que esperas (consulta {site}) para un resultado más preciso.', 'adv.yourStatement': 'tu informe de pensión',
  'adv.short': 'Tienes {h}: el {p} de lo necesario. Aún faltan {g}.', 'adv.short_2': 'Tenéis {h}: el {p} de lo necesario. Aún faltan {g}.',
  'adv.enough': 'Tienes {h}: suficiente, con {g} de margen.', 'adv.enough_2': 'Tenéis {h}: suficiente, con {g} de margen.',
  'adv.noCap': 'El resumen de abajo usa ahora {c}. Indica en «Ahorros e inversiones que tienes ahora» lo que ya tienes para ver cuánto falta.',
  'kp.h': 'Lo que vale tu presupuesto en cada país', 'kp.sub': '{InCountry} tu presupuesto es la referencia: 100 % de poder adquisitivo. Para cada país ves cuánto poder adquisitivo da allí la misma cantidad y cuánto cuesta el mismo estilo de vida.',
  'kp.std': 'tu referencia', 'kp.std_2': 'vuestra referencia', 'kp.stdDet': 'Aquí tu presupuesto vale el 100 % de poder adquisitivo.',
  'kp.need': 'Para el estilo de vida de {x} {inCountry} necesitas aquí {n} al mes, {d} {more}', 'kp.less': 'menos.', 'kp.more': 'más.',
  'kp.food': 'Comida', 'kp.out': 'Comer fuera', 'kp.energy': 'Energía', 'kp.power': 'poder adquisitivo', 'kp.all': 'Ver los {n} países',
  'kp.insight': 'Donde más rinde tu dinero: {top}. En el sur de Europa: {south}.', 'kp.insight_2': 'Donde más rinde vuestro dinero: {top}. En el sur de Europa: {south}.',
  'kp.note': 'Fuente: Eurostat, nivel de precios del consumo de los hogares 2025 (publicado en junio de 2026), UE = 100, {home} {v}. Medias nacionales: en la costa, en grandes ciudades y en los alquileres para recién llegados los precios suelen ser más altos. La sanidad no está incluida.',
  'kp.noData': 'Los niveles de precios de Eurostat cubren la UE y algunos vecinos, pero no tu país. Elige un país europeo para comparar el poder adquisitivo.',
  'kp.src': 'Fuente: Eurostat, niveles de precios 2025.',
  'iz.h': 'Qué significan otras decisiones', 'iz.sub': 'Profundiza en el resumen, ahora y a largo plazo.', 'iz.empty': 'Indica primero en <a href="#overview">Resumen</a> cuánto quieres gastar al mes. Después aparecerán aquí las comparaciones.',
  'pf.h': 'Cómo se comportan las carteras', 'pf.sub': 'Mismos ajustes; solo cambia la mezcla de inversión. La probabilidad de éxito sale de {n} simulaciones con rentabilidades variables. El escenario de arriba usa la rentabilidad esperada de la cartera elegida.',
  'pf.chance': 'probabilidad de que el patrimonio alcance {r}', 'chip.good': 'holgado', 'chip.warn': 'justo', 'chip.bad': 'arriesgado',
  'pf.mix': 'Mezcla acciones, bonos, ahorro', 'pf.ret': 'Rentabilidad esperada, bruta', 'pf.sd': 'Oscilación anual', 'pf.need': 'Capital necesario, trayectoria media', 'pf.endMid': 'Capital al final, centro', 'pf.endBad': 'Capital al final, 1 de 20 con mala suerte',
  'sh.2022': 'Crisis como 2022 en el año 1', 'sh.2008': 'Crisis como 2008 en el año 1', 'pf.emptyAt': 'se agota cuando {n} tiene {a}', 'pf.left': 'quedan {v}', 'pf.below': '{v}, por debajo del resto deseado',
  'pf.tblH': 'Patrimonio con la cartera elegida ({pf}), en dinero de hoy', 'pf.chanceCol': 'Probabilidad',
  'q.bad20': '1 de 20 con mala suerte', 'q.low': 'Flojo', 'q.mid': 'Centro', 'q.good': 'Bueno', 'q.good20': '1 de 20 con buena suerte',
  'pf.note': 'Rentabilidades con distribución normal e inflación fija del {i}. Las crisis reales son más duras que esa distribución, por eso se añaden dos años de crisis: un año como 2022 y otro como 2008, seguidos de la rentabilidad esperada. Después de costes y {tax}, sin ingresos extra salvo que los indiques.',
  'mk.type': 'Tipo', 'mk.ret': 'Rentabilidad bruta', 'mk.sd': 'Oscilación', 'mk.basis': 'En qué se basa', 'a.eq': 'Acciones mundiales', 'a.bond': 'Bonos', 'a.cash': 'Ahorro y monetario',
  'mk.b0': 'Invesco 6,0 % (dólar, 10 años). Consenso de 18 gestoras: EE. UU. 6,3 %, desarrollados sin EE. UU. 7,3 %. Vanguard: sin EE. UU. del 3,9 al 5,9 %, oscilación 18,9 %.',
  'mk.b1': 'Rentabilidad del bono alemán a 10 años 3,45 % el 6 de octubre de 2026, más una pequeña prima por bonos corporativos. Vanguard: oscilación del 5,0 al 6,2 %.',
  'mk.b2': 'Tipo de depósito del BCE 2,50 % (29 de octubre de 2026). Vanguard: oscilación del efectivo 1,1 %.',
  'mk.corr': 'Correlación', 'mk.corrT': 'Acciones y bonos se mueven en parte juntos (0,2); el ahorro va por libre. Supuesto propio.',
  'mk.cmp': 'Para comparar', 'mk.cmpT': 'Amundi espera para inversores en euros cerca del 4,5 % con un 6 % de oscilación y del 6,4 al 6,9 % con un 12 %. Las mezclas de aquí son algo más prudentes. Las cifras están en euros; en otras monedas son una aproximación.',
  'ld.h': 'Patrimonio necesario según el presupuesto mensual', 'ld.sub': 'Mismos supuestos; solo cambia el presupuesto mensual. La fila central es el importe actual.', 'ld.cap': 'Capital inicial', 'ld.ok': 'viable', 'ld.no': 'déficit',
  'mini.succ': 'probabilidad de éxito', 'mini.need': 'Necesario', 'mini.max': 'Máx. al mes',
  'pay.h': 'Es hora de hacer balance.<br><span>Es hora de avanzar.</span>', 'pay.steps': '<span>Sabe dónde estás.</span> <span>Descubre lo que puedes hacer.</span> <span>Decide adónde quieres ir.</span>',
  'intro.q': '¿Sabes realmente…', 'intro.more': 'Leer más',
  'intro.list': '<li>cómo estás económicamente?</li><li>cuánto margen tienes ahora y más adelante?</li><li>cómo puede evolucionar tu patrimonio en los próximos años?</li><li>qué decisiones económicas tienes a tu alcance?</li><li>qué se vuelve posible si decides de otra manera?</li>',
  'about.h': 'La idea detrás de Button Counter',
  'about.body': '<p>Button Counter es un panel financiero personal: ves lo que tienes, cuánto margen te da ahora y más adelante y cómo puede evolucionar tu patrimonio.</p><p>Exploras escenarios, pruebas decisiones y ves lo que significan para tu futuro. Todo en dinero de hoy y todo se queda en tu propio navegador.</p><p>No se trata solo de lo que has construido, sino sobre todo de lo que puedes lograr con ello.</p>',
  'about.intro': 'Ver de nuevo la introducción', 'about.tour': 'Iniciar la visita guiada', 'about.ctryH': 'Tu país en Button Counter',
  'about.disclaimer': 'Button Counter ofrece una visión, no asesoramiento fiscal ni de inversión. Las reglas de cada país están simplificadas; comprueba las fuentes oficiales.',
  'fact.intro': 'Lo que Button Counter supone {inCountry}. Puedes cambiar cada cifra en Rellenar.',
  'fact.cur': 'Moneda', 'fact.sp': 'Pensión pública', 'fact.spFlat': '{one} al mes para una persona sola, {two} por persona en pareja (neto, cuantía completa)', 'fact.spFlat1': '{one} al mes por persona (cuantía completa)',
  'fact.spVar': 'depende de tu vida laboral; indica tu propio importe', 'fact.spAge': 'Edad de jubilación', 'fact.tax': 'Impuestos sobre inversiones', 'fact.le': 'Esperanza de vida',
  'fact.pli': 'Nivel de precios', 'fact.pliV': '{v} (UE = 100, 2025)', 'fact.pliNone': 'no está en la comparación de Eurostat', 'fact.check': 'Comprueba tus propias cifras',
  'src.h': 'Fuentes:', 'src.pli': 'Eurostat, niveles de precios 2025', 'src.pli2': 'Niveles de precios de Eurostat por categoría', 'src.le': 'Esperanza de vida Eurostat 2023', 'src.cbs': 'Tabla de mortalidad CBS 2024 (lifetable.de)',
  'src.invesco': 'Invesco, supuestos de mercado 2026', 'src.vanguard': 'Vanguard, previsiones de mercado', 'src.amundi': 'Amundi, supuestos de mercado 2026', 'src.consensus': 'Consenso de 18 gestoras (Portfoliolab)',
  'src.box3': 'SRA, box 3 neerlandés 2026', 'src.ie': 'Irlanda, presupuesto 2027 protección social', 'src.fr': 'Francia, edad legal tras la suspensión', 'src.uk': 'GOV.UK, nueva State Pension',
  'sup.text': '¿Te resulta útil Button Counter?', 'sup.btn': 'Invítame a un café',
  'b.prev': 'Anterior', 'b.next': 'Siguiente', 'b.nextStep': 'Siguiente: {s}', 'b.toOverview': 'Ver el resumen', 'b.skip': 'Omitir', 'b.showHow': 'Muéstrame cómo funciona', 'b.close': 'Cerrar', 'b.start': 'Empezar',
  'tour.1.h': 'Cálculo rápido', 'tour.1.p': 'Indica tu país, tu edad y tu presupuesto mensual. La app completa el resto, como la pensión pública y la esperanza de vida y muestra al momento cuánto patrimonio necesitas.',
  'tour.2.h': 'De un vistazo', 'tour.2.p': 'La probabilidad de que tu patrimonio alcance hasta la edad que elijas. Cada botón representa un futuro posible. Mientras no rellenes nada, queda vacío.',
  'tour.3.h': 'Las cifras clave', 'tour.3.p': 'Lo que queda al final, el capital necesario, tu margen o déficit, el presupuesto mensual máximo y lo que retiras al principio.',
  'tour.4.h': 'Tu dinero en los próximos años', 'tour.4.p': 'Cómo puede evolucionar tu patrimonio en años buenos y malos. La línea central es la trayectoria más probable.',
  'tour.5.h': 'De dónde sale tu presupuesto mensual', 'tour.5.p': 'Por año, la parte de pensiones y trabajo y la parte que sale de tu patrimonio.',
  'tour.6.h': 'Profundizar', 'tour.6.p': 'En Análisis comparas carteras, ves lo que exige otro presupuesto mensual y lo que vale tu presupuesto en otros países.',
  'tour.7.h': 'Acerca de Button Counter', 'tour.7.p': 'La idea detrás de la app, las reglas de tu país y todas las fuentes. Allí también puedes reiniciar esta visita.',
  'tour.8.h': 'Afinar', 'tour.8.p': '¿Lo quieres más preciso? En cinco pasos cortos añades pensiones, ingresos extra y tus propias decisiones. Luego juega con los controles.',
  'taxNote.NL': 'Box 3: impuesto sobre una rentabilidad supuesta del patrimonio por encima de la exención. Elige un escenario en Decisiones.',
  'taxNote.BE': 'Desde 2026 Bélgica grava las plusvalías de activos financieros al 10 %, con unos 10.000 € exentos por persona y año. Dividendos e intereses tributan aparte; es una aproximación.',
  'taxNote.DE': 'Abgeltungsteuer del 25 % más recargo de solidaridad (26,375 %) sobre la rentabilidad por encima de la exención de 1.000 € por persona. No incluye el impuesto eclesiástico. En los fondos de renta variable, el 30 % del rendimiento está exento (Teilfreistellung); el tipo queda entonces en torno al 18,5 %.',
  'taxNote.FR': 'Tipo único (PFU) del 31,4 % sobre rendimientos y plusvalías desde 2026. Un PEA o un seguro de vida puede salir más barato tras el periodo de permanencia.',
  'taxNote.ES': 'Las rentas del ahorro tributan del 19 % al 30 % según el importe; se usa un 21 % como media.',
  'taxNote.IT': '26 % sobre rendimientos y plusvalías (12,5 % en deuda pública).',
  'taxNote.PT': '28 % sobre rendimientos de inversión y plusvalías.',
  'taxNote.IE': '33 % sobre plusvalías e intereses, con una exención anual de 1.270 € por persona para plusvalías. Los fondos y ETF suelen tener un exit tax aparte.',
  'taxNote.GB': 'Fijado en 0 %: la app supone que el patrimonio está en ISA y planes de pensiones. Fuera de ellos, dividendos y plusvalías por encima de las exenciones tributan.',
  'taxNote.US': '15 % como tipo orientativo para plusvalías a largo plazo y dividendos cualificados (0, 15 o 20 %). Las retiradas de un 401(k) o IRA tradicional tributan como renta.',
  'taxNote.XX': 'Sin valor por defecto. Indica el tipo sobre la rentabilidad que se aplica en tu caso.',
  'spAgeNote.NL': 'Edad del AOW según año de nacimiento: fijada hasta 2031, después vinculada a la esperanza de vida. Para ti: {a}.',
  'spAgeNote.BE': 'Edad legal de jubilación 66 desde 2025 y 67 desde 2030. Para ti: {a}.',
  'spAgeNote.DE': 'La edad ordinaria sube a 67 para los nacidos desde 1964. Para ti: {a}.',
  'spAgeNote.FR': 'Edad legal tras la suspensión de la reforma en 2026: de 62 años y 9 meses hasta 64 para los nacidos desde 1969. La pensión completa puede exigir más trimestres. Para ti: {a}.',
  'spAgeNote.ES': '67, o 65 con una carrera de cotización larga. Para ti: {a}.',
  'spAgeNote.IT': '67 para la pensión de vejez, vinculada a la esperanza de vida. Para ti: {a}.',
  'spAgeNote.PT': '66 años y 9 meses en 2026, vinculada a la esperanza de vida. Para ti: {a}.',
  'spAgeNote.IE': 'State Pension (Contributory) desde los 66. Para ti: {a}.',
  'spAgeNote.GB': '66, subiendo a 67 entre 2026 y 2028 y a 68 más adelante. Para ti: {a}.',
  'spAgeNote.US': 'Edad de jubilación completa 67 para los nacidos en 1960 o después; desde los 62 con reducción. Para ti: {a}.',
  'spAgeNote.XX': '67 por defecto. Indica la edad que se aplica en tu caso. Para ti: {a}.',
  'in.default': 'en {country}', 'in.NL': 'en los Países Bajos', 'in.XX': 'en tu país',
  'adv.spNoAmt': '{sp} desde los {a} (importe aún sin indicar)',
  'intro.where': '¿Dónde vives?', 'intro.whereSub': 'Button Counter ajusta entonces el idioma, la moneda, las reglas de pensión y los impuestos de tu país. Puedes cambiarlo cuando quieras.', 'b.continue': 'Continuar'
};

/* Service tone: Button Counter speaks as "we", to "you". Short, helpful, almost a conversation. */
Object.assign(I18N.es, {
  'ov.subEmpty': 'Cuéntanos tu edad y cuánto te gustaría gastar al mes y te mostramos cómo estás.',
  'ov.subEmpty_2': 'Contadnos vuestras edades y cuánto os gustaría gastar al mes y os mostramos cómo estáis.',
  'ov.subCap': 'Tienes {c}.', 'ov.subCap_2': 'Tenéis {c}.',
  'ov.subNoCap': 'Aún no has indicado patrimonio, así que usamos {c}: la cantidad que alcanza con un 90 % de probabilidad.',
  'ov.subNoCap_2': 'Aún no habéis indicado patrimonio, así que usamos {c}: la cantidad que alcanza con un 90 % de probabilidad.',
  'ov.subRest': 'Te gustaría gastar {b} al mes, {r}. Todos los importes están en dinero de hoy.',
  'ov.subRest_2': 'Os gustaría gastar {b} al mes, {r}. Todos los importes están en dinero de hoy.',
  'q.sub': 'Solo dinos dónde vives, cuántos años tienes y cuánto te gustaría gastar al mes. Nosotros nos encargamos del resto: la edad de tu pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.',
  'q.sub_2': 'Solo decidnos dónde vivís, cuántos años tenéis y cuánto os gustaría gastar al mes. Nosotros nos encargamos del resto: la edad de la pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.',
  'q.capital': '¿Cuánto has ahorrado o invertido hasta ahora?', 'q.capital_2': '¿Cuánto habéis ahorrado o invertido hasta ahora?',
  'q.ageYou': '¿Cuántos años tienes?', 'q.ageOf': '¿Cuántos años tiene {n}?',
  'q.spYou': '¿Qué {sp} esperas al mes?', 'q.spOf': '¿Qué {sp} espera {n} al mes?',
  'q.spHint': '{InCountry} tu {sp} depende de tu vida laboral, así que no podemos rellenarla por ti. Encontrarás tu importe en {site}. Si lo dejas vacío, calculamos sin ella.',
  'f.country': '¿Dónde vives?', 'f.persons': '¿Haces el cálculo para una persona o para dos?',
  'f.budget': '¿Cuánto te gustaría gastar al mes?', 'f.budget_2': '¿Cuánto os gustaría gastar al mes?',
  'f.werk': '¿Tienes ingresos extra? Netos al mes', 'f.leeftijdPaul': '¿Cuántos años tienes?', 'f.leeftijdDiana': '¿Cuántos años tiene tu pareja?',
  'h.country': 'Con esto elegimos tu moneda, las reglas de la pensión pública, los impuestos sobre inversiones y la esperanza de vida. Luego puedes cambiar cada cifra tú mismo.',
  'h.persons': '¿Lo calculáis entre dos? Entonces contamos dos pensiones públicas, dos pensiones privadas y las exenciones de ambos.',
  'h.sex': 'Solo lo preguntamos para la esperanza de vida, que fija la edad final.',
  'st1.s': 'Empecemos por lo básico. Los nombres son opcionales: hacen los gráficos más tuyos y se quedan en este navegador.',
  'st2.s': '¿Qué tienes ahora y cuánto te gustaría gastar al mes, en neto?',
  'st3.s': 'Ingresos que llegan más adelante. Desactiva lo que no te corresponda.',
  'st4.s': 'Cómo está invertido tu dinero, cómo tributa y cuánto tiempo tiene que durar.',
  'st5.s': 'Hemos puesto valores por defecto sensatos. Déjalos, o ajústalos a tu situación.',
  'in.sub': 'Todo se recalcula mientras escribes y nada sale de este navegador.',
  'h.startkapitaal': 'Todo aquello de lo que puedes vivir: ahorros e inversiones juntos.',
  'h.budget': 'Piensa en neto al mes, todo incluido: vivienda, compra, viajes y algo para imprevistos. Nosotros calculamos si es viable y de dónde sale el dinero.',
  'h.werk': 'Opcional. Lo contamos hasta los 67 (con dos personas, mientras una de las dos tenga menos de 67).',
  'h.leeftijdPaul': 'Tu edad hoy, en años cumplidos.', 'h.leeftijdDiana': 'Su edad hoy, en años cumplidos.',
  'h.spAge': 'La hemos calculado a partir de tu edad y país. ¿Conoces tu fecha exacta? Cámbiala sin más.',
  'h.spAmt': 'Por persona. Donde el importe es fijo, lo rellenamos nosotros; si no, cógelo de tu propio informe de pensión.',
  'h.penAmt': 'Plan de empresa o privado, sin la pensión pública. Tratamos los importes del informe como dinero de hoy.',
  'h.penAge': 'La edad de inicio que figura en tu informe.',
  'h.eindleeftijd': 'Partimos de la esperanza de vida media para tu edad y sexo. La mitad de la gente vive más, así que elige una edad mayor si quieres más margen.',
  'h.restkapitaal': '¿Quieres que sobre algo? Indícalo aquí. Cero significa que el dinero puede acabarse justo entonces.',
  'h.inflatie': 'Suponemos un 2,4 %, la media a largo plazo. ¿Esperas otra cosa? Ajústala aquí.',
  'h.kosten': 'Costes de fondos y plataforma. Indica lo que cuestan tus propias inversiones; los impuestos los tratamos aparte.',
  'h.taxRate': 'Lo aplicamos cada año a la rentabilidad por encima de la exención. Las pérdidas no se compensan.',
  'h.taxAllow': 'La rentabilidad por persona y año que queda libre de impuestos.',
  'h.cur': 'Solo cambia cómo mostramos los importes; no convertimos nada.',
  'h.runUntil': 'Seguimos calculando hasta que esa persona alcance la edad final indicada abajo.',
  'key.bron': 'lo hemos comprobado con una fuente oficial en línea', 'key.aanname': 'un valor por defecto sensato; comprueba si te encaja', 'key.zelf': 'algo que solo tú sabes, o puedes buscar',
  'g.empty': 'Cada botón es un futuro posible. Rellena el cálculo rápido y te mostramos cuántos salen bien.',
  'g.text': 'En {n} de los 20 botones tu dinero alcanza {r}. Cada botón es un futuro posible.',
  'v.emptyText': 'En cuanto sepamos cuánto te gustaría gastar al mes, te mostramos la probabilidad de que tu dinero alcance.',
  'v.ok': 'Con {c} y {b} al mes para gastar, tu dinero alcanza {r}. Al final aún te quedarían {e}.',
  'v.ok_2': 'Con {c} y {b} al mes para gastar, vuestro dinero alcanza {r}. Al final aún os quedarían {e}.',
  'v.shortOne': 'Tu dinero se agota hacia los {a} años. Necesitarías {g} más para empezar, o un presupuesto mensual de {mb}.',
  'v.shortTwo': 'Vuestro dinero se agota cuando {n} cumpla unos {a} años. Necesitaríais {g} más para empezar, o un presupuesto mensual de {mb}.',
  'fan.empty': 'Dinos cuánto te gustaría gastar al mes y te mostramos cómo puede evolucionar tu patrimonio en años buenos y malos.',
  'fan.sub': 'Así puede evolucionar tu patrimonio cuando la rentabilidad sube y baja, con la cartera «{pf}» en {n} simulaciones. Cada año restamos primero tu retirada y después los impuestos. Cuanto más oscura la banda, más probable. Toca o pasa el cursor para ver las cifras.',
  'flow.sub': 'Por año, en dinero de hoy: lo que viene de la pensión pública, la pensión privada y el trabajo y lo que tomamos de tu patrimonio. Toca o pasa el cursor por una barra para ver las cifras.',
  'flow.empty': 'Dinos cuánto te gustaría gastar al mes y te mostramos, año a año, de dónde sale ese dinero.',
  'tbl.note': 'Edad de {who}. Patrimonio con rentabilidad media. La retirada al mes es lo que aún sale de tu patrimonio tras las pensiones; un signo menos significa que te sobra dinero.',
  'iz.sub': '¿Quieres mirar un poco más allá? Aquí ves lo que significarían otras decisiones.',
  'iz.empty': 'Dinos primero en <a href="#overview">Resumen</a> cuánto te gustaría gastar al mes; después te mostramos aquí las comparaciones.',
  'pf.sub': 'Mismos ajustes; solo cambia la mezcla de inversión. Hemos calculado la probabilidad de éxito con {n} simulaciones con rentabilidades variables. El resumen usa la rentabilidad esperada de la cartera elegida.',
  'pf.autoHint': 'Hemos elegido {pf} para ti (probabilidad de éxito {p}): la cartera con más opciones según tus ajustes actuales. Si dos están a menos de 1 punto, elegimos la que más te deja.',
  'pf.note': 'Suponemos rentabilidades con distribución normal e inflación fija del {i}. Las crisis reales golpean más fuerte, por eso calculamos también dos años de crisis: uno como 2022 y otro como 2008, seguidos de la rentabilidad esperada. Después de costes y {tax}, sin ingresos extra salvo que los hayas indicado.',
  'ld.sub': '¿Y si gastaras un poco más o menos? Mismos supuestos; solo cambia el presupuesto mensual. La fila central es lo que has indicado ahora.',
  'kp.sub': '{InCountry} tu presupuesto es la referencia: 100 % de poder adquisitivo. Para cada país te mostramos lo que da allí la misma cantidad y lo que costaría el mismo estilo de vida.',
  'kp.noData': 'Nuestros datos de precios cubren la UE y algunos vecinos, pero no tu país. Elige un país europeo para comparar el poder adquisitivo.',
  'adv.bigS': 'de patrimonio desde hoy, con un 90 % de probabilidad de que baste',
  'adv.p': 'Para gastar {b} al mes {r}, necesitas al menos {min} con rentabilidad media. La mezcla de inversión que mejor encaja es {pf}.',
  'adv.p_2': 'Para gastar {b} al mes {r}, necesitáis al menos {min} con rentabilidad media. La mezcla de inversión que mejor encaja es {pf}.',
  'adv.spMissing': 'Aún no hemos contado tu {sp}: {inCountry} depende de tu vida laboral. Indica arriba el importe que esperas (lo encontrarás en {site}) y afinaremos la respuesta.',
  'adv.short': 'Tienes {h}: el {p} de lo necesario. Te faltan {g}.', 'adv.short_2': 'Tenéis {h}: el {p} de lo necesario. Os faltan {g}.',
  'adv.enough': 'Tienes {h}: es suficiente, con {g} de margen.', 'adv.enough_2': 'Tenéis {h}: es suficiente, con {g} de margen.',
  'adv.noCap': 'De momento el resumen usa {c}. Indica en «¿Cuánto has ahorrado o invertido hasta ahora?» lo que ya tienes y te mostramos lo que aún falta.',
  'tour.1.p': 'Empieza aquí. Dinos tu país, tu edad y tu presupuesto mensual; nosotros completamos el resto, como la pensión pública y la esperanza de vida y te mostramos al momento lo que necesitas.',
  'tour.2.p': 'Esta es la probabilidad de que tu dinero alcance hasta la edad que elijas. Cada botón es un futuro posible. Mientras no rellenes nada, queda vacío.',
  'tour.3.p': 'Las cifras clave de un vistazo: lo que queda al final, lo que necesitas, tu margen o déficit, el presupuesto mensual máximo y lo que retiras al principio.',
  'tour.4.p': 'Cómo puede evolucionar tu patrimonio en años buenos y malos. La línea central es la trayectoria más probable.',
  'tour.5.p': 'Año a año: lo que viene de pensiones y trabajo y lo que sale de tu patrimonio.',
  'tour.6.p': '¿Quieres profundizar? En Análisis comparas carteras, pruebas otro presupuesto mensual y ves lo que vale tu dinero en el extranjero.',
  'tour.7.p': 'Aquí encontrarás la idea detrás de Button Counter, las reglas de tu país y todas nuestras fuentes. También puedes reiniciar esta visita desde aquí.',
  'tour.8.p': '¿Lo quieres más preciso? En cinco pasos cortos añades pensiones, ingresos extra y tus propias decisiones. Después, juega con los controles.',
  'about.lead': '<p>Button Counter es tu panel financiero personal. Te muestra lo que tienes, cuánto margen te da ahora y más adelante y cómo puede evolucionar tu patrimonio.</p>',
  'about.body': '<p class="ab-lead">Button Counter empezó como un proyecto personal. No solo quería saber dónde estaba, sino también qué podía hacer para llegar adonde quería.</p><p>Así que me puse a calcular. Puse mi propia situación en orden y cambié una sola cosa cada vez.</p><p class="ab-ifs"><span>¿Y si aporto más?</span><span>¿Y si sigo trabajando más tiempo?</span><span>¿Y si invierto de otra forma?</span></p><p>Tras cada cambio veía qué efecto tenía. Así descubrí qué estrategia me encaja mejor, no solo para decidir adónde quería llegar, sino también para llegar.</p><p class="ab-turn">Esa misma visión quiero dártela también a ti.</p><p>Por eso mis propios cálculos se convirtieron en una app para cualquiera que se haga la misma pregunta. Si estás empezando, en plena construcción o con la jubilación ya a la vista: introduces tu situación y pruebas qué marca la diferencia.</p><p>Y como se trata de tu dinero, todo se queda en tu propio navegador.</p><p class="ab-close">Porque no se trata solo de lo que construyes, sino sobre todo de lo que puedes hacer con ello.</p>',
  'fact.intro': 'Esto es lo que suponemos {inCountry}. Puedes cambiar cada cifra en Rellenar.',
  'about.disclaimer': 'Button Counter te da una visión, no asesoramiento fiscal ni de inversión. Hemos simplificado las reglas de cada país, así que consulta también las fuentes oficiales.',
  'sup.text': '¿Te ayuda Button Counter?',
  'sup.after': '¿Te ha servido? Un consejo o un café siempre es bienvenido.'
});
Object.assign(I18N.es, {
  "fb.send": "Enviar", "fb.sending": "Enviando…", "fb.sent": "¡Gracias! Tu consejo se ha enviado.", "fb.fail": "No se pudo enviar. Comprueba tu conexión e inténtalo de nuevo.", "fb.fallback": "¿No funciona? Abre tú mismo el formulario", "fb.mail": "Mejor por correo", "fb.sub": "Elige un tema y cuéntanos lo que has visto.", "fb.privacy": "No se envía nada hasta que pulses Enviar. Tu consejo nos llega directamente.",   'fb.ctry': 'País', 'fb.persons': 'Personas',
  "fb.line": "¿Tienes un consejo o una aportación? Nos encantará leerlo.", "fb.btn": "Enviar un consejo", "fb.aboutH": "Ayúdanos a mejorar Button Counter", "fb.aboutP": "¿Falta una regla de tu país, has visto un error o tienes una idea? Cuéntanoslo. Cada consejo nos ayuda a mantener Button Counter correcto para todos.", "fb.h": "¿Qué podemos mejorar?", "fb.topic": "¿De qué se trata?", "fb.cat": "Tema", "fb.section": "Sección", "fb.cat.data": "Una cifra o fuente no cuadra", "fb.cat.country": "Reglas de mi país", "fb.cat.text": "Texto o traducción", "fb.cat.idea": "Idea o aportación", "fb.cat.other": "Otra cosa", "fb.msg": "Tu consejo o aportación", "fb.ph.data": "¿Qué cifra y cuál debería ser? Un enlace a la fuente nos ayuda mucho.", "fb.ph.country": "¿Qué regla falta o es distinta donde vives?", "fb.ph.text": "¿Qué texto y cómo lo dirías tú?", "fb.ph.idea": "¿Qué haría Button Counter más útil para ti?", "fb.ph.other": "Cuéntanos lo que tienes en mente.", "fb.incl": "Añadir mis cifras (edades, presupuesto, patrimonio) para que veáis lo que yo veo", "fb.copy": "Copiar texto", "fb.after": "Tu correo debería abrirse ahora con el mensaje listo. ¿No ha pasado nada? Copia el texto y envíalo a {mail}.", "fb.copied": "Copiado. Pégalo en un correo a {mail}.", "fb.empty": "Escribe primero unas palabras y luego podrás enviar.", "fb.direct": "O escríbenos directamente:", "fb.spot": "¿Ves un error?",
  'src.sep': ': ', 'h.penAge': 'La edad de inicio que figura en tu informe. Suponemos que empieza a la vez que tu {sp}; cámbiala si en tu caso es distinto.', 'penName': 'plan de pensiones de empresa', 'w.sp': '{Sp}', 'w.pension': '{Pen}',
  'st3.h': '{Sp} y {pen}', 'f.penOn': 'Tiene un {pen}', 'f.penAmt': '{Pen}, neto al mes',
  'h.penAmt': 'Indícalo como importe neto al mes, sin la {sp}. ¿Tienes un fondo acumulado en lugar de un importe mensual? Súmalo a tu patrimonio.',
  'adv.pen': '{amt} de {pen} al mes', 'adv.noPen': 'sin {pen}',
  'srcT.le': 'Esperanza de vida', 'srcT.tax': 'Impuestos', 'srcT.mkt': 'Previsiones de mercado', 'srcT.pli': 'Niveles de precios', 'src.checked': 'comprobado {d}',
  'penNote.NL': 'La mayoría de los trabajadores acumula una pensión a través de su empresa o de un fondo sectorial. Encontrarás tu importe en mijnpensioenoverzicht.nl.',
  'penNote.BE': 'Muchos trabajadores acumulan una pensión complementaria a través de su empresa. En mypension.be ves tanto la pensión legal como la complementaria.',
  'penNote.DE': 'La pensión de empresa es habitual pero no obligatoria. Tu informe anual muestra la parte legal; tu empresa o tu proveedor conocen el resto.',
  'penNote.FR': 'Los asalariados del sector privado también cotizan a una pensión complementaria obligatoria (Agirc-Arrco). info-retraite.fr muestra ambas.',
  'penNote.ES': 'Los planes de pensiones de empleo son poco frecuentes; para la mayoría, la pensión pública es el ingreso principal. Así que lo más importante es indicar esa.',
  'penNote.IT': 'Los trabajadores pueden destinar su indemnización por fin de contrato (TFR) a un fondo de pensiones. Tu pensión pública aparece en inps.it.',
  'penNote.PT': 'Existen fondos de pensiones de empresa, pero no están muy extendidos; mucha gente ahorra en un plan de jubilación (PPR). Es un fondo acumulado: súmalo a tu patrimonio.',
  'penNote.IE': 'Muchos trabajadores tienen una pensión de empresa y desde 2026 existe la adhesión automática (My Future Fund). Un fondo acumulado va al patrimonio; un importe mensual fijo, aquí.',
  'penNote.GB': 'La mayoría de los trabajadores está inscrita automáticamente en una pensión de empresa. Suele ser un fondo acumulado: súmalo a tu patrimonio, salvo que vayas a cobrar un importe mensual fijo.',
  'penNote.US': 'Un 401(k) o una IRA es un fondo acumulado, no un importe mensual: súmalo a tu patrimonio. Indica aquí solo una pensión que vayas a cobrar como importe mensual fijo.',
  'penNote.XX': 'Indica una pensión como importe mensual fijo. Si es un fondo acumulado, súmalo a tu patrimonio.'
});
Object.assign(I18N.es, {
 "intro.about": "<p class='ia-lead'>Button Counter es tu panel financiero personal.</p><p class='ia-show'>Te muestra:</p><ul class='ia-list'><li>dónde estás hoy, incluso si estás empezando</li><li>cuánto margen te da eso ahora</li><li>cómo contribuyen tus ingresos al crecimiento de tu futuro financiero</li></ul><div class='ia-sum'><h3>Tu futuro financiero es una suma con dos lados</h3><div class='ia-sides'><div class='ia-side'><b>Lo que entra</b><span>¿Qué pasa si aumentas tus ingresos?</span><span>¿Si aportas o amortizas un poco más cada mes?</span><span>¿O si sigues trabajando más tiempo, o un poco menos?</span></div><div class='ia-side'><b>Lo que haces con ello</b><span>¿Qué pasa, por ejemplo, si inviertes de forma más agresiva?</span></div></div><p>Mueve los dos lados y obtendrás escenarios a tu medida. Así ves cómo influyen más adelante tu comportamiento y tu esfuerzo.</p></div><p>Exploras escenarios y pruebas decisiones, como empezar a ahorrar antes o dejar de trabajar antes. Ves lo que significan para tu futuro. <b>La inflación ya está descontada.</b> Así ves lo que podrás comprar de verdad más adelante.</p><p class='ia-why'>Hice Button Counter para mí. No solo quería saber dónde estaba, sino también qué podía hacer para llegar adonde quería. Esa misma visión quiero dártela también a ti.</p><p class='ia-close'>Porque no se trata solo de lo que construyes, sino sobre todo de lo que puedes hacer con ello.</p><p class='ia-priv'><svg viewBox='0 0 24 24' width='18' height='18' aria-hidden='true' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='5' y='11' width='14' height='9' rx='2'/><path d='M8 11V8a4 4 0 0 1 8 0v3'/></svg><span><b>Tus datos siguen siendo tuyos.</b> Se quedan en tu propio dispositivo, en tu propio navegador.</span></p>",
 "intro.ask": "¿Qué le gustaría saber?",
 "intro.promise": "Una respuesta honesta a una pregunta: ¿es suficiente? Sin discurso comercial y cada cifra lleva su fuente.",
 "goal.bar": "Su pregunta",
 "goal.sub": "Responda a las preguntas de abajo y su respuesta aparece enseguida.",
 "goal.go": "Ir a mi respuesta",
 "goal.change": "Hacer otra pregunta",
 "goal.1.t": "¿Sé realmente lo que tengo?",
 "goal.1.s": "Póngalo todo en un sitio y vea si será suficiente.",
 "goal.2.t": "¿Qué puedo gastar cada mes?",
 "goal.2.s": "Una cantidad con la que vivir sin preocupaciones.",
 "goal.3.t": "¿Cuánto cuesta dejarlo un año antes?",
 "goal.3.s": "O trabajar menos: pruébelo y vea qué cambia.",
 "goal.4.t": "¿Dónde rinde más mi dinero?",
 "goal.4.s": "Compare lo que da la misma cantidad en otros países.",
 "goal.5.t": "Todavía no lo sé",
 "goal.5.s": "Déjeme mirar con calma."
});
Object.assign(I18N.es, {
 "ov.subEmpty": "A partir de tu edad y de lo que te gustaría gastar al mes, te mostramos cómo estás.",
 "ov.subEmpty_2": "A partir de vuestras edades y de lo que os gustaría gastar al mes, os mostramos cómo estáis.",
 "q.sub": "Con tu edad y lo que te gustaría gastar al mes, calculamos el resto: la edad de tu pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.",
 "q.sub_2": "Con vuestras edades y lo que os gustaría gastar al mes, calculamos el resto: la edad de la pensión pública, la esperanza de vida media y un bote que puede quedar vacío al final.",
 "f.country": "¿Para qué país calculas?",
 "fan.empty": "En cuanto indiques una cantidad mensual, mostramos cómo puede evolucionar tu patrimonio en años buenos y malos.",
 "flow.empty": "Con una cantidad mensual, mostramos año a año de dónde sale ese dinero.",
 "iz.empty": "Indica primero en <a href=\"#overview\">Resumen</a> cuánto te gustaría gastar al mes; después aparecerán aquí las comparaciones.",
 "tour.1.p": "Empieza aquí. Con tu país, tu edad y tu presupuesto mensual completamos el resto, como la pensión pública y la esperanza de vida y te mostramos al momento lo que necesitas.",
 "intro.promise": "¿Es suficiente? Lo calculamos, sin discurso comercial y con la fuente de cada cifra."
});
Object.assign(I18N.es, {
 "inst.btn": "Instalar la app",
 "inst.h": "Pon Button Counter en tu móvil",
 "inst.sub": "La app se abre a pantalla completa, funciona sin internet y se queda en tu móvil.",
 "inst.ios": "<li>Toca el botón de compartir en Safari.</li><li>Elige <b>Añadir a pantalla de inicio</b>.</li><li>Toca <b>Añadir</b>. Listo.</li>",
 "inst.other": "Abre el menú del navegador y elige <b>Instalar app</b> o <b>Añadir a pantalla de inicio</b>. ¿Ves arriba una barra con una cruz? Toca primero los tres puntos, elige <b>Abrir en Chrome</b> e instala desde allí."
});
Object.assign(I18N.es, {
 "ov.start": "Empezar",
 "ov.subEmpty": "En cuanto indiques tu edad y tu presupuesto mensual, verás aquí cómo estás.",
 "ov.subEmpty_2": "En cuanto indiquéis vuestras edades y vuestro presupuesto mensual, veréis aquí cómo estáis.",
 "g.empty": "Cada botón es un futuro posible. Al rellenar lo básico verás cuántos salen bien.",
 "tour.1.h": "Cómo estás",
 "tour.1.p": "Aquí ves de un vistazo cómo estás. En cuanto rellenes algo, el consejo aparece también aquí.",
 "st1.t": "Lo básico",
 "st2.t": "Sobre ti",
 "st2.h": "Un poco más sobre ti",
 "st2.h_2": "Un poco más sobre vosotros",
 "st2.s": "Los nombres hacen más personales los gráficos y los textos. Los ingresos extra cuentan hasta los 67. Ambos son opcionales.",
 "goal.sub": "Rellena los pasos de abajo. Tu respuesta se actualiza al momento.",
 "ov.k.cap": "Patrimonio",
 "ov.k.capAuto": "No indicado, esta cantidad alcanza con un 90 % de probabilidad",
 "ov.k.bud": "Presupuesto al mes",
 "ov.k.end": "Edad final",
 "ov.k.endOf": "de {n}",
 "ov.k.today": "Todos los importes en dinero de hoy.",
 "mini.need90": "Necesario para 90 % de probabilidad",
 "v.lead": "La probabilidad de éxito es {l} ({p}).",
 "v.lvl.good": "alta",
 "v.lvl.warn": "aceptable",
 "v.lvl.risky": "baja",
 "v.lvl.bad": "muy baja",
 "v.risk": "Si la rentabilidad decepciona, el dinero se agota antes en {f} de cada 100 casos.",
 "v.ok": "Con una rentabilidad media, tu dinero alcanza {r}, con {c} y {b} al mes para gastar. Al final aún te quedarían {e}.",
 "v.ok_2": "Con una rentabilidad media, vuestro dinero alcanza {r}, con {c} y {b} al mes para gastar. Al final aún os quedarían {e}.",
 "fan.info": "Explicación de nominal y real",
 "fan.infoH": "¿Nominal o real?",
 "fan.infoNom": "Tiene en cuenta la inflación ({p} al año). Los importes son los que aparecerán entonces en la cuenta: crecen, pero compran menos.",
 "fan.infoReal": "Los precios se mantienen. Los importes están en dinero de hoy, así ves lo que puedes comprar con ellos y comparas bien los años.",
 "k.needOf": "de tus {t}, para {b} al mes",
 "k.needOf_2": "de vuestros {t}, para {b} al mes",
 "k.bufSum": "{t} menos {n} necesarios: {p} por encima del mínimo",
 "k.shortSum": "{t} menos {n} necesarios: {p} por debajo del mínimo",
 "mini.max90": "Máx. al mes para 90 % de probabilidad",
 "k.max90": "Presupuesto mensual máx. (90 % de prob.)",
 "pf.max": "Presupuesto mensual máx., trayectoria media",
 "v.shortOne": "Con rentabilidad media, tu dinero se agota hacia los {a} años. Para un 90 % de probabilidad necesitarías {g} más para empezar, o un presupuesto mensual de {mb} como máximo.",
 "v.shortTwo": "Con rentabilidad media, vuestro dinero se agota cuando {n} cumpla unos {a} años. Para un 90 % de probabilidad necesitaríais {g} más para empezar, o un presupuesto mensual de {mb} como máximo.",
 "mini.succWith": "de probabilidad de éxito con {c}",
 "adv.p": "Con {c} puedes gastar {b} al mes {r}. En 9 de cada 10 casos el dinero llega hasta entonces. La mezcla de inversión que mejor encaja es {pf}.",
 "adv.p_2": "Con {c} podéis gastar {b} al mes {r}. En 9 de cada 10 casos el dinero llega hasta entonces. La mezcla de inversión que mejor encaja es {pf}.",
 "priv.h": "Privacidad",
 "vis.n": "{n} usuarios",
 "priv.body": "<p><strong>Tus datos se quedan contigo.</strong> Lo que introduces (edades, importes, opciones) se guarda solo en tu propio navegador, en este dispositivo. No se envía a Button Counter y nadie más puede verlo. Si borras los datos del navegador, desaparecen.</p><p><strong>Sin seguimiento.</strong> No se usan cookies de publicidad y no se te sigue. Las visitas se cuentan de forma anónima (número de visitas, páginas y país, y con qué frecuencia se usan funciones como las notas o compartir, nunca lo que introduces) con GoatCounter, sin cookies y sin datos personales. El almacenamiento en tu navegador solo sirve para que el sitio funcione y recuerde lo que introduces.</p><p><strong>Lo que pasa por terceros.</strong> El sitio está alojado en GitHub Pages, así que GitHub ve datos técnicos como tu dirección IP al cargar la página. El formulario de «Enviar un consejo» es un Google Form: lo que escribes llega al autor y posiblemente a Google. No escribas nada que deba seguir siendo privado. Los enlaces a fuentes llevan a otros sitios con sus propias reglas.</p><p><strong>Contacto.</strong> Lo que envíes mediante «Enviar un consejo» solo se usa para mejorar el sitio y no se conserva más de lo necesario. ¿Quieres que se borre algo o tienes una pregunta sobre este texto? Envía un mensaje mediante «Enviar un consejo».</p>",
 "disc.h": "Aviso legal",
 "disc.body": "<p>Button Counter es una herramienta de cálculo general, solo con fines informativos. <strong>No</strong> es asesoramiento financiero, de inversión, fiscal, de pensiones ni jurídico, y no se ofrece asesoramiento sobre tu situación personal.</p><p>Los resultados son estimaciones basadas en reglas simplificadas y supuestos sobre rentabilidad, inflación y esperanza de vida. El futuro puede diferir y las reglas de cada país pueden estar incompletas o desactualizadas. De los resultados no se puede derivar ningún derecho.</p><p>El uso de este sitio es bajo tu propia responsabilidad. En la medida permitida por la ley, el autor no asume responsabilidad por decisiones tomadas ni daños sufridos a raíz de este sitio. Consulta las fuentes oficiales y a un asesor independiente y autorizado antes de tomar decisiones financieras importantes.</p>",
 "slot.spin": "Girar",
 "slot.ok": "Quiero una respuesta a esta pregunta",
 "slot.hint": "Gira la rueda con el dedo hasta que tu pregunta quede en el centro y confirma.",
 "slot.pick": "Elegir una pregunta",
 "seo.title": "¿Cuánto durarán tus ahorros? Mira tu futuro financiero | Button Counter",
 "seo.desc": "Calculadora para tu futuro financiero. Introduce tu edad, tus ahorros y tu presupuesto mensual y mira la probabilidad de que tu dinero alcance, con 4.000 simulaciones.",
 "faq.h": "Preguntas frecuentes",
 "faq.q1": "¿Qué es Button Counter?",
 "faq.a1": "<p>Button Counter te da una visión de tu futuro financiero: cuánto durarán tus ahorros y qué cambia cuando ajustas algo. Introduces tu edad, tus ahorros y lo que quieres gastar cada mes. Button Counter muestra entonces la probabilidad de que tu dinero alcance hasta tu edad final, a partir de 4.000 simulaciones de años buenos y malos en los mercados.</p>",
 "faq.q2": "¿Cuántos ahorros necesito para dejar de trabajar?",
 "faq.a2": "<p>Depende de tu presupuesto mensual, tu edad y la pensión que vayas a recibir. Button Counter calcula la cantidad que necesitas para tener un 90 % de probabilidad de que tu dinero alcance. Como regla general, suele hacer falta entre 25 y 30 veces el gasto anual que tus pensiones no cubren.</p>",
 "faq.q3": "¿Cómo se calcula la probabilidad de éxito?",
 "faq.a3": "<p>Button Counter ejecuta 4.000 simulaciones en las que la rentabilidad sube y baja cada año. Lo hace para cuatro mezclas (conservadora, equilibrada, agresiva y ahorro sin invertir), después de costes, impuestos e inflación, así que todas las cantidades están en dinero de hoy. La probabilidad de éxito es la parte de las simulaciones en las que tu dinero dura hasta tu edad final. Dos escenarios de crisis, uno como 2008 y otro como 2022, se muestran aparte.</p>",
 "faq.q4": "¿Para qué países funciona Button Counter?",
 "faq.a4": "<p>Button Counter tiene reglas propias para Países Bajos, Bélgica, Alemania, Francia, España, Italia, Portugal, Irlanda, Reino Unido y Estados Unidos, además de un ajuste general para otros países. Cada país tiene su propia pensión pública, edad de jubilación e impuesto sobre las inversiones. Button Counter también compara lo que vale tu presupuesto en 31 países europeos, según los niveles de precios de Eurostat.</p>",
 "faq.q5": "¿Button Counter es gratis y qué pasa con mis datos?",
 "faq.a5": "<p>Button Counter no tiene publicidad y no necesita cuenta. La mayor parte es gratis y seguirá siéndolo; unas pocas funciones ampliadas están cerradas a propósito como Pro. Lo que introduces se queda en tu propio navegador, en tu dispositivo, y no se envía a Button Counter. Las visitas y el uso de las funciones se cuentan de forma anónima, sin cookies.</p>",
 "faq.q6": "¿Es esto asesoramiento financiero?",
 "faq.a6": "<p>No. Button Counter es una herramienta de cálculo general que ofrece estimaciones basadas en reglas simplificadas y supuestos. No asesora sobre tu situación personal. Consulta las fuentes oficiales y a un asesor independiente y autorizado antes de tomar decisiones financieras importantes.</p>",
 "home.h1": "Tu futuro financiero, botón a botón.",
 "home.kick": "Perspectiva financiera",
 "home.quick": "Tus cifras",
 "home.more": "Afinar todo",
 "pl.h": "Compara dos planes",
 "pl.sub": "Guarda lo que has introducido como plan A o B, cambia algo y mira la diferencia lado a lado.",
 "pl.now": "Ahora",
 "pl.a": "Plan A",
 "pl.b": "Plan B",
 "pl.save": "Guardar como {n}",
 "pl.load": "Cargar",
 "pl.clear": "Borrar",
 "pl.empty": "Aún no guardado",
 "pl.saved": "Guardado como {n}",
 "pl.loaded": "{n} cargado",
 "pl.r.bud": "Presupuesto mensual",
 "pl.r.cap": "Ahorros",
 "pl.r.end": "Edad final",
 "pl.r.succ": "Probabilidad de éxito",
 "pl.r.c90": "Necesario para un 90 %",
 "pl.r.max": "Presupuesto máx. mensual (90 %)",
 "pl.r.ctry": "País",
 "sh.btn": "Exportar",
 "sh.h": "Comparte o guarda tu resultado",
 "sh.sub": "Para tu pareja, tu asesor o para más adelante.",
 "sh.link": "Copiar enlace",
 "sh.linkS": "El enlace contiene las cifras que has introducido. Cualquiera con el enlace puede verlas.",
 "sh.print": "Imprimir o guardar como PDF",
 "sh.printS": "Una página limpia con tu resultado y el gráfico.",
 "sh.copy": "Copiar resumen",
 "sh.copyS": "Un texto breve para un mensaje o correo.",
 "sh.done": "Copiado",
 "sh.fail": "No se pudo copiar. Selecciona el texto y cópialo tú.",
 "sh.empty": "Introduce primero tu presupuesto mensual; así habrá algo que compartir.",
 "sh.loaded": "Plan cargado desde el enlace.",
 "th.btn": "Tema", "th.auto": "Automático", "th.light": "Claro", "th.dark": "Oscuro",
 "calc": "Calculando…",
 "nav.plan": "Plan",
 "nav.compare": "Comparar"
});

/* ===== v7: werk per partner, extra potten, overzicht en gesplitste knop ===== */
Object.assign(I18N.es, {
 'adv.pZero': 'No necesitas ahorros para gastar {b} al mes {r}: tus ingresos lo cubren en 9 de cada 10 casos. Si inviertes dinero, la mezcla {pf} es la que mejor encaja.',
 'adv.pZero_2': 'No necesitáis ahorros para gastar {b} al mes {r}: vuestros ingresos lo cubren en 9 de cada 10 casos. Si invertís dinero, la mezcla {pf} es la que mejor encaja.',
 'adv.p': 'Con {c} puedes gastar {b} al mes {r}. En 9 de cada 10 casos el dinero llega hasta entonces. Con ese importe, la mezcla {pf} es la que mejor encaja.',
 'adv.p_2': 'Con {c} podéis gastar {b} al mes {r}. En 9 de cada 10 casos el dinero llega hasta entonces. Con ese importe, la mezcla {pf} es la que mejor encaja.',
 'pot.sumOff': 'No cuenta: este fondo es de tu pareja y ahora calculas para una persona.',
 'wk.warnRev': 'Periodo {n}: «hasta» no es posterior a «desde», así que no cuenta.', 'wk.warnOver': 'Atención: los periodos {i} y {j} se solapan de {a} a {b}; en esos años los importes se suman.',
 'w.over': 'más de {v}',
 'k.bufNone': 'Para este presupuesto no hace falta capital inicial.', 'k.wrSave': 'Sin retirada: sobran {m} al mes que se suman a tu patrimonio.', 'fan.wrSave': 'Sobra al mes el año 1, se suma al patrimonio',
 'f.wkAmt': 'Ingresos del trabajo, netos al mes', 'h.wkAmt': 'Sueldo o beneficio después de impuestos. Déjalo vacío si ya no trabajas.',
 'f.wkEnd': 'Trabaja hasta la edad de', 'h.wkEnd': 'Por defecto, la edad en que empieza tu {sp}. ¿Paras antes o después? Cámbialo aquí.',
 'wk.h': 'Trabajo', 'wk.per': 'Afinar por periodos', 'wk.one': 'Volver a un solo importe', 'wk.from': 'Desde la edad', 'wk.to': 'Hasta la edad', 'wk.amt': '{cur} netos al mes',
 'wk.del': 'Quitar periodo', 'wk.add': '+ Añadir periodo', 'wk.perHint': 'Por ejemplo, menos horas desde los 60. De 55 a 60 abarca los años en que tienes de 55 a 59 inclusive.',
 'st2.s': 'Los nombres hacen más personales los gráficos y los textos. Los ingresos del trabajo cuentan hasta la edad que elijas. Todo es opcional.',
 'tour.8.p': '¿Lo quieres más preciso? Añade pensiones, ingresos del trabajo, fondos extra y tus propias decisiones. La primera vez en cinco pasos cortos, después todo en una página.',
 'w.work': 'Ingresos del trabajo', 'w.pots': 'Fondos extra', 'w.lump': 'Pago único al patrimonio', 'v.wk': 'Con ingresos del trabajo', 'v.pots': 'Fondos extra: {n}',
 'pot.h': 'Pensión o fondo extra', 'pot.s': 'Por ejemplo de otro país o una inversión aparte. Solo si te afecta.',
 'pot.intro': 'Añade un fondo para dinero que estará disponible más adelante: de una vez o como pago mensual. No lo cuentes también en tus ahorros de arriba.',
 'pot.add': '+ Añadir fondo', 'pot.name': 'Nombre del fondo', 'pot.namePh': 'Por ejemplo fondo EE. UU.', 'pot.nameN': 'Fondo {n}', 'pot.del': 'Quitar fondo',
 'pot.kind': 'Tipo de pago', 'pot.whose': 'De quién', 'pot.monthly': 'Al mes', 'pot.lump': 'De una vez',
 'pot.amtL': 'Importe antes de impuestos', 'pot.amtM': 'Al mes antes de impuestos', 'pot.when': 'Disponible a la edad de', 'pot.from': 'Desde la edad', 'pot.until': 'Hasta la edad', 'pot.life': 'de por vida',
 'pot.tax': 'Impuesto que pagas', 'pot.taxHint': 'Depende de dónde vives y de dónde se formó el fondo. Compruébalo tú, por ejemplo con Hacienda o con un asesor. Calculamos con el porcentaje que indiques. Importes en dinero de hoy.',
 'pot.sumEmpty': 'Indica un importe para incluir este fondo.', 'pot.sumL': '{v} netos de una vez a los {a}. Pasa a tu patrimonio.', 'pot.sumM': '{v} netos al mes desde los {a}, {u}.', 'pot.sumU': 'hasta los {u}', 'pot.sumLife': 'de por vida',
 'u.grossMonth': '{cur} brutos al mes',
 'in.modeAria': '¿Cómo quieres rellenarlo?', 'in.all': 'Todo en una página', 'in.stepsMode': 'Paso a paso',
 'in.allH': 'Todos tus datos en una página. Toca una línea para ir directamente.', 'in.stepsH': 'Cinco pasos cortos. Útil la primera vez.',
 'ins.h': 'Lo que has rellenado', 'ins.sub': 'Toca una línea para cambiarla.', 'ins.ctry': 'País', 'ins.age': 'Edad', 'ins.bud': 'Presupuesto mensual', 'ins.cap': 'Ahorros',
 'ins.wk': 'Ingresos del trabajo', 'ins.pots': 'Fondos extra', 'ins.pf': 'Mezcla de inversión', 'ins.tax': 'Impuestos', 'ins.end': 'Calcular hasta', 'ins.rest': 'Capital restante', 'ins.infl': 'Inflación y costes',
 'ins.periods': 'por periodos ({n})', 'ins.until': 'hasta {a}', 'ins.from': 'desde {a}',
 'duo.aria': 'Opinión o agradecimiento', 'duo.tip': 'Da un consejo', 'duo.tipS': 'Idea, error o pregunta', 'duo.cof': 'Invita a un café', 'duo.cofS': 'Como agradecimiento',
 'sup.after': '¿Te ha servido? Un consejo o un café siempre es bienvenido.'
});

/* wat is er nieuw (per versie; nieuwste bovenaan) */
Object.assign(I18N.es, {
 'nt.open': 'Abrir tus notas', 'nt.h': 'Notas', 'nt.sub': 'Preguntas para ti, ideas y cosas que revisar. Útil junto a tu plan.', 'nt.ph': 'Por ejemplo: preguntas para tu asesor de pensiones, cosas que comprobar, lo que te llama la atención del resultado…', 'nt.q': '+ Pregunta', 'nt.t': '+ Idea', 'nt.d': '+ Pendiente', 'nt.date': '+ Fecha', 'nt.qP': 'Pregunta: ', 'nt.tP': 'Idea: ', 'nt.dP': 'Pendiente: ',
 'nt.saved': 'Guardado en este navegador', 'nt.typing': 'Guardando…', 'nt.noSave': 'No se puede guardar: tu navegador bloquea el almacenamiento', 'nt.clear': 'Vaciar notas', 'nt.sure': '¿Borrar todas las notas? No se puede deshacer.', 'nt.yes': 'Sí, vaciar', 'nt.no': 'Cancelar', 'nt.priv': 'Tus notas se quedan en este navegador, en este dispositivo. No se comparten ni se envían a ningún sitio.', 'nt.add': 'Añadir',
 'pro.tag': 'Pro', 'pro.tip': 'Función Pro, disponible temporalmente', 'pro.toast': 'Más adelante será una función Pro. De momento puedes usarla sin más.', 'rel.9.v': 'Versión 9 · noviembre de 2026', 'rel.9.n1': 'Notas abajo a la derecha: apunta preguntas, ideas y cosas que revisar, en cada pantalla', 'rel.9.n2': 'Las funciones con un reloj serán Pro más adelante. De momento puedes seguir usándolas.',
 'rel.8.v': 'Versión 8 · noviembre de 2026', 'rel.8.n1': 'Nuevo título: tu futuro financiero, botón a botón', 'rel.8.n2': 'Las novedades que te perdiste aparecen ahora una sola vez, todas juntas', 'rel.since': 'Te has perdido {n} actualizaciones.',
 'rel.7.v': 'Versión 7 · noviembre de 2026', 'rel.h': '¿Qué hay de nuevo?', 'rel.newH': 'Novedades', 'rel.fixH': 'Corregido', 'rel.ok': 'Entendido',
 'rel.7.n1': 'Ingresos por persona, periodo a periodo', 'rel.7.n2': 'Fondos extra: de una vez o al mes, con tu propio tipo de impuesto', 'rel.7.n3': 'Ajustes finos en una sola página',
 'rel.7.n4': 'Un solo botón para un consejo o un café', 'rel.7.n5': 'Los escenarios guardados siempre muestran resultados actualizados', 'rel.7.n6': 'La opinión incluye un informe completo de tus datos',
 'rel.7.f1': 'La coma decimal funciona (2,5 sigue siendo 2,5)', 'rel.7.f2': 'El consejo es correcto también si no necesitas capital', 'rel.7.f3': 'El idioma no cambia al elegir un país',
 'rel.7.f4': 'Aviso si los periodos se solapan; ya no aparece ∞ con importes extremos', 'rel.7.f5': 'Se adapta a pantallas de móvil pequeñas'
});

/* landingspagina per doel, vertrouwensregel, FAQ 7 */
Object.assign(I18N.es, {
"faq.q7": "¿Por qué Button Counter y no una calculadora sencilla?",
"faq.a7": "<p>Una calculadora sencilla responde a una sola cuenta, como cuánto dura una cantidad o cuántos impuestos pagas por tus ahorros. Button Counter lo reúne todo en un solo plan: tus ahorros, tu pensión privada y la pública, el trabajo por periodos, una o dos personas y las normas de tu país. En lugar de una sola cifra ves la probabilidad de que tu dinero sea suficiente, basada en 4.000 simulaciones. Cada cifra indica si procede de una fuente, si es una suposición o si la has introducido tú.</p>",
"trust.upd": "Actualizado {date}",
"trust.src": "{n} fuentes"
});
Object.assign(I18N.es, {
"lp.enough.h1": "¿Me llegará el dinero cuando deje de trabajar?",
"lp.enough.intro": "Introduce tu edad, tus ahorros y tu presupuesto mensual. Verás al instante la probabilidad de que tu dinero dure hasta la edad que elijas, con tus pensiones incluidas.",
"lp.enough.title": "¿Me llegará el dinero cuando deje de trabajar? | Button Counter",
"lp.enough.desc": "Calcula la probabilidad de que tus ahorros duren hasta la edad que elijas, con pensión pública, pensión privada, impuestos e inflación. Sin cuenta, tus datos se quedan en tu dispositivo.",
"lp.spend.h1": "¿Cuánto puedo gastar al mes cuando deje de trabajar?",
"lp.spend.intro": "Introduce tus ahorros y tus pensiones. Button Counter muestra la cantidad mensual que puedes gastar con buenas probabilidades de que tu dinero dure hasta la edad que elijas.",
"lp.spend.title": "¿Cuánto puedo gastar al mes al jubilarme? | Button Counter",
"lp.spend.desc": "Mira qué presupuesto mensual pueden sostener tus ahorros y pensiones, y la probabilidad de que sea suficiente. Sin cuenta.",
"lp.earlier.h1": "¿Puedo dejar de trabajar antes?",
"lp.earlier.intro": "Prueba otra edad de retiro o trabajar menos y mira al instante qué cambia en la probabilidad de que tu dinero sea suficiente. También puedes comparar dos planes lado a lado.",
"lp.earlier.title": "¿Jubilarme antes? Haz el cálculo | Button Counter",
"lp.earlier.desc": "Calcula qué supone dejar de trabajar antes o trabajar menos para tus ahorros y pensiones, con las normas de tu país. Sin cuenta.",
"lp.abroad.h1": "¿Cuánto vale mi dinero en otro país?",
"lp.abroad.intro": "Compara lo que rinde tu presupuesto mensual en 31 países europeos, según los niveles de precios de Eurostat. Button Counter también conoce las normas de pensiones e impuestos de diez países.",
"lp.abroad.title": "Jubilarse en el extranjero: ¿cuánto vale allí tu dinero? | Button Counter",
"lp.abroad.desc": "Compara el poder adquisitivo de tu presupuesto mensual en 31 países europeos y prueba tu plan con las normas de diez países. Sin cuenta."
});
Object.assign(I18N.es, {
 "age.q": "¿Qué edad tienes, más o menos?",
 "age.aria": "Tu edad",
 "age.note": "Basta con un grupo de edad. Si quieres, puedes indicar tu edad exacta más adelante.",
 "goalY.2.t": "¿Me alcanzará para la jubilación?",
 "goalY.2.s": "Pon tu ahorro junto a tu jubilación y mira si será suficiente.",
 "goalY.3.t": "¿Qué cambia ahorrar un poco más?",
 "goalY.3.s": "Ajusta cuánto apartas y mira la diferencia al instante.",
 "goalY.4.t": "¿Ahorrar o invertir: qué diferencia hay?",
 "goalY.4.s": "Compara tres formas de invertir a largo plazo.",
 "q.inleg": "¿Cuánto apartas cada mes?",
 "f.budgetOpb": "¿Cuánto quieres gastar al mes más adelante?",
 "opb.k": "Hacia la jubilación, a los {a}",
 "opb.empty": "Indica cuánto apartas cada mes y verás en qué se convierte.",
 "opb.fill": "Indicar importe",
 "opb.late": "Tu edad de jubilación ya ha llegado o está cerca. Mira en el resto del resumen si tu patrimonio basta.",
 "opb.range": "En 8 de cada 10 casos, entre {lo} y {hi}.",
 "opb.split": "De eso, {put} salen de tu bolsillo: {inl} al mes durante {y} años, más lo que ya tienes. El resto es rentabilidad.",
 "opb.note": "El punto medio de {n} simulaciones, en dinero de hoy, después de costes e impuestos. Una ilustración, no una promesa.",
 "opb.edit": "Ajustar importe",
 "goalY.5.t": "¿Ahorrar e invertir me hará rico de verdad?",
 "goalY.5.s": "Sin humo: lo que un importe fijo al mes da de verdad, incluso si sale mal.",
 "goalY.6.t": "¿Cuándo seré financieramente libre (FIRE)?",
 "goalY.6.s": "Mira desde qué edad tu patrimonio basta para vivir.",
 "opb.mixh": "El mismo importe, tres formas de invertir",
 "opb.mixrow": "{n}: {mid} (entre {lo} y {hi})",
 "opb.fireH": "Financieramente libre (FIRE)",
 "opb.fire": "Con {b} al mes necesitas unos {t} (25 veces tu gasto anual, una regla práctica). Lo alcanzas:",
 "opb.fireNo": "Con {b} al mes necesitas unos {t} (25 veces tu gasto anual, una regla práctica). Con este importe no llegas antes de la jubilación, ni siquiera si va bien. Ahorrar más o un presupuesto menor ayuda.",
 "opb.fireAsk": "Indica cuánto quieres gastar al mes más adelante y verás cuándo podrías ser financieramente libre.",
 "opb.at": "a los {n}",
 "opb.never": "no antes de tu jubilación",
 "opb.fireL": "Si va bien",
 "opb.fireM": "En el caso medio",
 "opb.fireB": "Si va mal",
 "lvl.q": "¿Cómo quieres vivir más adelante?",
 "lvl.pm": "{a} al mes",
 "lvl.1.n": "Austero",
 "lvl.2.n": "Medio",
 "lvl.3.n": "Cómodo",
 "lvl.1.e": "Piso pequeño de alquiler, cocinar en casa, bici y transporte público, alguna salida.",
 "lvl.2.e": "Vivienda normal, comer fuera con regularidad, coche o buen transporte público, unas vacaciones al año.",
 "lvl.3.e": "Vivienda amplia, salir a menudo, coche, varios viajes al año.",
 "lvl.hint": "Importes orientativos en dinero de hoy, basados en el mínimo neerlandés del Nibud (2025) y el gasto del CBS por ingresos, convertidos a 2025. Para dos personas usamos 1,4 veces, porque compartís los gastos de vivienda. Para otros países del euro escalamos con los niveles de precios. Medias, no un consejo. Puedes cambiar el importe abajo.",
 "src.nibudmin": "Nibud, presupuestos mínimos julio 2025",
 "src.cbsb": "CBS, gasto de los hogares",
 "lvl.hintX": "Fuera de los Países Bajos es una indicación: los importes son neerlandeses y se convierten con los niveles de precios, no se basan en los patrones de gasto de tu país."
});

/* uitgavenverloop (versie 11) */
Object.assign(I18N.es, {
 'f.curve': '¿Cómo evolucionan los gastos más adelante?',
 'curve.lbl': 'Evolución del gasto',
 'curve.o0': 'Constante',
 'curve.o1': 'Típico',
 'curve.o2': 'Bajando más',
 'curve.h0': 'Constante: los gastos se mantienen igual cada año, en dinero de hoy. Es la opción más prudente.',
 'curve.h1': 'Típico: desde los {a} años gastas cada año un 1 % menos. A los {b} años gastas aproximadamente {x} menos que a los {a}.',
 'curve.h2': 'Bajando más: desde los {a} años gastas cada año un 2 % menos. A los {b} años gastas aproximadamente {x} menos que a los {a}.',
 'curve.two': 'Con dos personas cuenta la edad de la mayor.',
 'curve.note': 'Se trata de dinero de hoy: los importes siguen subiendo con la inflación. Son promedios de estudios realizados, entre otros, en los Países Bajos, el Reino Unido y Estados Unidos. No es una previsión para tu hogar ni un consejo. Mantener los gastos constantes sigue siendo la opción más prudente. Fuentes: <a href="https://www.pwc.nl/nl/assets/documents/bestedingen-van-ouderen-nibud-pwc.pdf" target="_blank" rel="noopener">Nibud/PwC</a>, <a href="https://www.financialplanningassociation.org/journal/Pages/MAY14-Exploring-the-Retirement-Consumption-Puzzle-.aspx" target="_blank" rel="noopener">Blanchett</a>, <a href="https://ifs.org.uk/sites/default/files/2022-09/IFS-Report-R209-How-does-spending-change-through-retirement.pdf" target="_blank" rel="noopener">IFS</a>.',
 'src.nibud': 'Nibud/PwC, gastos de las personas mayores',
 'src.blanchett': 'Blanchett, gasto en la jubilación',
 'src.ifs': 'IFS, gasto durante la jubilación',
 'rel.11.v': 'Versión 11 · noviembre de 2026',
 'rel.11.n1': 'Evolución del gasto: elige si tu gasto se mantiene o baja a partir de los 65 años'
});

/* uitgavenverloop met prijskaartje (versie 12) */
Object.assign(I18N.es, {
 'zk.cap': 'Bajo cada opción: el patrimonio necesario, con un 90 % de probabilidad de que baste.',
 'zk.dChosen': '{o} reduce en {d} el patrimonio necesario frente a «{f}».',
 'zk.dAlt': 'Si eliges «{o}», necesitas {d} menos.',
 'zk.same': 'Con estas cifras, la evolución del gasto casi no cambia nada.',
 'rel.12.v': 'Versión 12 · noviembre de 2026',
 'rel.12.n1': 'Evolución del gasto con su precio: mira bajo cada opción cuánto patrimonio necesitas'
});
Object.assign(I18N.es, {
 'tip.btn': "Compartir",
 'tip.msg': "¡Hola! He encontrado esta app muy útil: Button Counter. En unos minutos te da una idea clara de tu futuro financiero: cuánto necesitas y qué puedes hacer tú. Gratis, sin cuenta, y tus cifras se quedan en tu propio móvil. Quizá a ti también te sirva:",
 'tip.copied': "Mensaje con enlace copiado. Pégalo en WhatsApp o en un correo.",
 'tip.url': "https://countingbuttons.com/",
 'rel.14.n2': "Botón Compartir arriba: recomienda la app con un mensaje corto",
 'curve.intro': "Los estudios muestran que la gente gasta de forma distinta en cada etapa de la vida. Por eso eliges aquí cómo evolucionan tus gastos más adelante.",
 'wk.perTip': '¿No ganarás lo mismo hasta el final? Indica un importe distinto según la edad, por ejemplo menos horas a partir de los 60.',
 'pro.tip': 'Función Pro, llega pronto',
 'rel.14.v': 'Versión 14 · noviembre de 2026',
 'rel.14.n1': 'Las funciones Pro ahora tienen un candado. La versión básica sigue siendo gratis. Toca un candado y ayuda a decidir qué incluirá Pro.'
});

/* schuld: hypotheek of lening met maandlast en aflooptijd (versie 15) */
Object.assign(I18N.es, {
 'debt.h': 'Deuda',
 'debt.s': 'Hipoteca o préstamo: cuota, plazo y parte sin amortizar',
 'debt.intro': '¿Todavía pagas una hipoteca o un préstamo? Indica lo que pagas al mes, cuánto tiempo falta y si una parte no se amortiza durante el plazo. No hace falta el interés: ya está en tu cuota. La cuota se mantiene igual en euros, así que en dinero de hoy pesa un poco menos cada año.',
 'debt.opb': 'Mientras ahorras, la pagas con tus ingresos. El cálculo la cuenta a partir de la edad de jubilación.',
 'debt.add': 'Añadir una deuda', 'debt.del': 'Quitar esta deuda', 'debt.name': 'Nombre de la deuda', 'debt.namePh': 'Nombre, por ejemplo Hipoteca', 'debt.nameN': 'Deuda {n}',
 'debt.pm': 'Cuota mensual', 'debt.yrs': 'Plazo restante', 'debt.bal': 'Importe sin amortizar (opcional)', 'debt.unitM': '{cur} al mes',
 'debt.balHint': 'Sin amortizar significa que esta parte no se devuelve durante el plazo, así que la deuda sigue ahí al final. El cálculo cuenta ese importe como un único pago de tu patrimonio. ¿Lo pagarás con la venta de tu vivienda? Entonces déjalo vacío.',
 'debt.in': '¿Esta cuota ya está en tu presupuesto mensual?', 'debt.inY': 'Sí', 'debt.inN': 'No, se suma',
 'debt.inHint': 'Si es que sí, tu presupuesto baja en esta cuota cuando la deuda esté pagada. Si no, la cuota se suma a tu presupuesto hasta entonces.',
 'debt.sumEmpty': 'Indica la cuota y el plazo restante para ver el resultado.',
 'debt.sum': 'Pagas {m} al mes, {t} más (hasta {yr}).',
 'debt.sumBal': 'Al final pagas además {v} de una vez.',
 'debt.sumOnlyBal': 'Dentro de {t} (en {yr}) pagas {v} de una vez.',
 'debt.sumAge': 'Tendrás entonces {a} años.', 'debt.sumFree': 'Después necesitas {m} menos al mes.',
 'debt.m': '{m} meses', 'debt.shareLine': '{n}: {m} al mes, {t} más', 'debt.shareBal': ', más {v} de una vez al final', 'debt.shareOnly': '{n}: {v} de una vez dentro de {t}',
 'ins.debt': 'Deudas',
 'rel.15.v': 'Versión 15 · noviembre de 2026',
 'rel.15.n1': 'Deuda: cuenta tu hipoteca o préstamo, con cuota, plazo y una posible parte sin amortizar. Una función Pro: toca el candado y di si la quieres.',
 'rel.16.v': 'Versión 16 · noviembre de 2026',
 'rel.16.n1': 'Fotos nuevas en toda la app: arriba en cada pestaña, junto a tu resultado y en los pasos.',
 'rel.16.n2': 'Al empezar eliges un grupo de edad en lugar de tu edad exacta.',
 'rel.16.n3': 'El bloc de notas ahora tiene su propia imagen.',
 'rel.17.v': 'Versión 17 · noviembre de 2026',
 'rel.17.n1': 'La introducción es más clara: dividida en partes bien diferenciadas y con un texto nuevo que explica mejor qué hace Button Counter.',
 'rel.17.n2': 'En la introducción ahora siempre eliges una pregunta. Ya no se puede omitir.',
 'rel.18.v': 'Versión 18 · noviembre de 2026',
 'rel.18.n1': 'Enviar un consejo ahora es un solo paso: pulsas Enviar y listo, sin pantalla adicional.',
 'rel.18.n2': 'Si eliges «Todavía no lo sé», el botón ahora dice lo que sigue: un breve recorrido.',
 'rel.19.v': 'Versión 19 · noviembre de 2026',
 'rel.19.n1': 'La página «Acerca de» cuenta ahora cómo nació Button Counter, con un diseño más aireado y tranquilo.'
});

/* veelgestelde vraag uitgavenverloop en tip bij de naamvelden (versie 13) */
Object.assign(I18N.es, {
 'faq.q8': '¿Se mantiene mi gasto igual en el cálculo o baja?',
 'faq.a8': "<p>Lo eliges en «¿Cómo evolucionan los gastos más adelante?». Con «Constante», tus gastos siguen iguales cada año, en dinero de hoy. Es la opción más prudente, y es gratis. Estudios en varios países muestran que la gente gasta de forma distinta en cada etapa de la vida. Con Pro puedes calcular con esa evolución. Bajo cada opción ves cuánto patrimonio necesitas, y así lo que cambia la elección. Son promedios: tus propios gastos pueden evolucionar de otra manera.</p>",
 'h.names1': 'También vale un nombre inventado, por ejemplo «Juan Pérez». Los nombres se quedan en este dispositivo: no se envían, no se miden y no van en un enlace compartido.',
 'h.names2': 'Aquí también vale un nombre inventado, por ejemplo «María Pérez».'
});

/* studieschuld, leeftijdsgroepen en nieuwe wielvragen (versie 20) */
Object.assign(I18N.es, {
 "sl.h": "Préstamo de estudios",
 "sl.s": "Saldo, cuota mensual y fin de la devolución",
 "sl.intro": "¿Tienes un préstamo de estudios? Indica lo que queda por pagar, lo que devuelves al mes y hasta cuándo. Así ves cuándo quedarás libre de deudas. Esta tarjeta no cuenta en tu resultado.",
 "sl.r": "Saldo pendiente",
 "sl.m": "Cuota mensual",
 "sl.e": "Fin de la devolución (año)",
 "sl.ePh": "vacío = hasta saldarlo",
 "sl.i": "Interés anual",
 "sl.iHint": "{InCountry} ponemos un {p}. ¿No es el de tu préstamo? Cámbialo; tu interés aparece en {src}.",
 "sl.iHintEst": "{InCountry}, el {p} es una estimación. Cámbialo por el interés de tu préstamo.",
 "sl.iReset": "Volver al {p}",
 "sl.empty": "Indica el saldo y la cuota mensual para ver cuándo quedarás libre de deudas.",
 "sl.notYet": "Aún no devuelves nada. Indica la cuota cuando empiece la devolución.",
 "sl.free": "Libre de deudas en {yr}, dentro de unos {n} años. Después quedan libres {m} al mes.",
 "sl.free1": "Libre de deudas en menos de un año ({yr}). Después quedan libres {m} al mes.",
 "sl.open": "Al final de la devolución ({yr}) quedan {v} pendientes.",
 "sl.never": "Con esta cuota no se salda: el interés es mayor que lo que devuelves.",
 "sl.slow": "Con esta cuota, devolverlo lleva más de 60 años.",
 "sl.fg.NL": "Lo que quede lo condona DUO automáticamente, salvo las cuotas atrasadas.",
 "sl.fg.GB": "En el Reino Unido, lo que quede se cancela.",
 "sl.fg.DE": "Con el BAföG nunca devuelves más de 10.010 €.",
 "sl.big": "Es más de lo habitual en un préstamo de estudios. ¿Es correcto el importe?",
 "sl.bigPro": "¿Es una hipoteca u otro préstamo? Para eso está la tarjeta {debt} (Pro).",
 "sl.past": "Elige un año posterior a este.",
 "sl.long": "La devolución rara vez dura más de 45 años. ¿Es correcto el año?",
 "sl.proQ": "¿Amortizar o invertir?",
 "sl.proS": "Compara dos planes",
 "tz.plans.0": "¿Amortizar o invertir?",
 "tz.plans.1": "¿Ahorrar más ahora o después?",
 "tz.plans.2": "¿Parar antes o seguir trabajando?",
 "tz.pp.0": "¿Estudiar, trabajar o vivir en el extranjero?",
 "tz.pp.1": "¿Mudarte al extranjero con tu familia?",
 "tz.pp.2": "¿Dónde te dura más el dinero?",
 "goalY.7.t": "¿Cuándo estaré libre de deudas?",
 "goalY.7.s": "Mira cuándo terminas de pagar tu préstamo de estudios y cuánto te queda libre al mes después.",
 "goalY.8.t": "¿Estudiar, trabajar o vivir en el extranjero?",
 "goalY.8.s": "Compara lo que vale la misma cantidad en otros países.",
 "goalY.9.t": "¿Mudarte al extranjero con tu familia?",
 "goalY.9.s": "Compara lo que vale la misma cantidad en otros países.",
 "rel.20.v": "Versión 20 · noviembre de 2026",
 "rel.20.n1": "Nuevo: la tarjeta Préstamo de estudios. Indica el saldo, la cuota mensual y el fin de la devolución y mira cuándo quedarás libre de deudas. Funciona en todos los países, con un interés que puedes cambiar tú.",
 "rel.20.n2": "Por debajo de 35 años la app es más sencilla: sin hipoteca, fondo extra ni evolución del gasto. Al cumplir más años aparecen, y lo que has rellenado se mantiene.",
 "rel.20.n3": "Nuevas preguntas en la rueda de inicio, como «¿Cuándo estaré libre de deudas?» y «¿Mudarte al extranjero con tu familia?».",
  "rel.20.n4": "La introducción habla ahora de tu futuro financiero, con más ejemplos, como amortizar un poco más o trabajar un poco menos."
});

/* pensioen als uitklapvak (versie 20) */
Object.assign(I18N.es, {"f.penOn": "Estoy acumulando un {pen} y sé cuánto será", "f.penOn_2": "Acumula un {pen} y sabe cuánto será", "f.penHint": "¿Aún no lo sabes? Deja la casilla sin marcar y complétalo más tarde.", "f.penPh": "neto al mes", "rel.20.n5": "La pensión pública y la pensión ahora se despliegan. Por debajo de 35 años, la pensión está desactivada por defecto hasta que sepas cuánto será."});

/* woorden voor alle leeftijden, belasting dichtgeklapt, oproep bij de uitkomst (versie 20) */
Object.assign(I18N.es, {"f.eindleeftijd": "Edad a la que tu dinero puede acabarse", "f.restkapitaal": "Lo que debe quedar a esa edad", "ins.rest": "Lo que queda al final", "opb.cta": "Quiero cambiar esto", "rel.20.n6": "El impuesto sobre el patrimonio ahora está plegado, y el resultado tiene un botón claro para cambiarlo."});

/* overige schulden (versie 20) */
Object.assign(I18N.es, {"oth.h": "Otras deudas", "oth.s": "Préstamo, pago a plazos o pago aplazado, hasta 50.000", "oth.intro": "¿Estás pagando otro préstamo, como un préstamo personal, un coche, un pago a plazos o un «compra ahora, paga después»? Indica lo que queda, lo que devuelves al mes y hasta cuándo. Hasta 50.000. Esta tarjeta no cuenta en tu resultado.", "oth.r": "Deuda pendiente", "oth.e": "Último año de pago", "oth.iHint": "Calculamos sin intereses, salvo que los indiques aquí. El interés figura en tu contrato de préstamo.", "oth.cap": "Esta tarjeta llega hasta {max}. Para un préstamo mayor o una hipoteca, usa la tarjeta {debt} (Pro).", "oth.cap0": "Esta tarjeta llega hasta {max}.", "rel.20.n7": "Nueva tarjeta Otras deudas, para préstamos y pagos a plazos de hasta 50.000."});

/* uitkomstblok opbouw: wat als (na versie 20) */
Object.assign(I18N.es, {"opb.k2": "Cuando tengas {a}, tendrás probablemente", "opb.own": "Tu aportación", "opb.ret": "Rentabilidad", "opb.split2": "{put} de tu bolsillo, el resto es rentabilidad.", "opb.more": "¿Qué seguridad hay?", "opb.mixh2": "¿Cómo inviertes?", "opb.fireYes": "<b>Libre financieramente a los {n}.</b> Entonces tendrás {t}: suficiente para vivir con {b} al mes sin trabajar.", "opb.fireNot": "<b>La libertad financiera aún no está a tu alcance.</b> Para eso necesitas {t}. Pero tienes {y} años por delante, y ahora cada pequeño paso cuenta más. Prueba abajo lo que es posible.", "opb.wiH": "¿Y si…?", "opb.wiSave": "+ {v} al mes ahorrados", "opb.wiEarn": "Gano {v} más (la mitad ahorrada)", "opb.wiDebt": "Préstamo de estudios pagado", "opb.wiDebts": "Mis deudas están pagadas", "opb.wiTwo": "En pareja", "opb.wiDelta": "+ {v} más gracias a tus decisiones. Lo que has rellenado no cambia.", "opb.moreBtn": "Más opciones"});

/* haalbaar maandbudget voorop (na versie 20) */
Object.assign(I18N.es, {"opb.budK": "Desde los {a} puedes gastar al mes, hasta los {e}", "opb.pm": "al mes", "opb.wantOk": "Así alcanzas los {w} al mes que quieres.", "opb.wantShort": "Quieres {w}. Te faltan {d} al mes.", "opb.endLine": "Con {a} tendrás probablemente {v}, de los que {put} salen de tu bolsillo.", "opb.budWhy": "Este presupuesto mensual dura en 9 de cada 10 casos hasta los {e}, junto con tu pensión pública y tu pensión.", "opb.wiDeltaB": "+ {v} al mes gracias a tus decisiones. Lo que has rellenado no cambia.", "ov.k.ok": "Alcanzable ahora: {v}"});

/* speel met je cijfers en balk op Invullen (na versie 20) */
Object.assign(I18N.es, {"opb.stH": "Juega con tus cifras", "opb.stSave": "Ahorrado al mes", "opb.stBud": "Quieres gastar", "opb.stStop": "Dejar de trabajar a los", "opb.less": "Menos", "opb.moreS": "Más", "opb.wantShort2": "En pareja necesitáis unos {w} al mes. Faltan aún {d} al mes.", "opb.wiDeltaM": "− {v} al mes por tus decisiones. Lo que has rellenado no cambia.", "mini.bud": "Alcanzable:", "mini.want": "quieres {w}", "mini.chance": "de probabilidad"});

/* knop zonder schuld */
Object.assign(I18N.es, {"opb.wiNoDebt": "Sin deudas"});

/* sparen per periode (na versie 20) */
Object.assign(I18N.es, {"inl.h": "¿Ahorrar más (o menos) más adelante?", "inl.from": "Desde los", "inl.add": "+ Añadir un paso", "inl.del": "Quitar paso", "inl.hint": "¿Vas a ganar más? Ahorra más a partir de esa edad. Hasta el primer paso vale el importe de arriba."});

/* pro-tekst sparen per periode */
Object.assign(I18N.es, {"inl.proWhy": "Ahorra más o menos a partir de cierta edad, por ejemplo cuando empieces a ganar más."});

/* leeftijdsgrens per groep (na versie 20) */
Object.assign(I18N.es, {"age.cap": "Elegiste el grupo {g}, así que puedes indicar como máximo {m}.", "age.capGo": "¿Mayor? Elige otro grupo de edad"});

/* versie 21 */
Object.assign(I18N.es, {"rel.21.v": "Versión 21 · noviembre de 2026", "rel.21.n1": "El resultado empieza ahora con lo que puedes gastar al mes, junto al importe que quieres y los niveles Austero, Medio y Cómodo.", "rel.21.n2": "Juega con tus cifras en el resumen: botones de más y menos, y botones «¿Y si…?» como «Sin deudas» y «En pareja».", "rel.21.n3": "Por debajo de 35 años puedes ahorrar más (o menos) desde una edad elegida, por ejemplo cuando empieces a ganar más.", "rel.21.n4": "Mientras rellenas, una barra arriba muestra lo que es alcanzable en ese momento.", "rel.21.n5": "La página de rellenar está más ordenada en pantallas grandes, y la edad que indicas ahora encaja con el grupo de edad elegido."});
Object.assign(I18N.es, {"pf.sav": "Ahorro", "opb.endLineLow": "Con {a} tendrás probablemente {v}. Es menos que los {put} de tu propio bolsillo: impuestos e inflación pesan más de lo que rinde esta mezcla. Todo en dinero de hoy.", "opb.inc": "También cuenta desde tu edad de parar: {list}.", "opb.incSp": "pensión pública {v} al mes", "opb.incPen": "pensión {v} al mes", "opb.incWk": "ingresos extra", "opb.life": "{en} es tu esperanza de vida media. La mitad de la gente vive más; puedes subir la edad final en «Rellenar».", "opb.mixWhy": "Aquí lo prudente puede dar más que lo agresivo: el presupuesto debe aguantar en 9 de cada 10 casos, y los vaivenes grandes aumentan justo la probabilidad de un mal caso.", "opb.mixWhyB3": "El box 3 además pesa más sobre invertir que sobre ahorrar.", "rel.22.v": "Versión 22 · noviembre de 2026", "rel.22.n1": "Una cuarta tesela junto a las mezclas de inversión: ahorrar sin invertir, para que veas tú mismo la diferencia.", "rel.22.n2": "El resultado dice ahora qué cuenta, como tu pensión pública y tu pensión, y explica cuándo una mezcla prudente sale más alta que una agresiva.", "rel.22.n3": "Texto más claro cuando el importe esperado es menor que tu propia aportación, y una nota de que la edad final es tu esperanza de vida media."});
Object.assign(I18N.es, {"opb.lbl": "Presupuesto mensual alcanzable", "opb.span": "Lo que puedes gastar al mes desde los {an} hasta los {en}, en dinero de hoy."});
Object.assign(I18N.es, {"opb.fireInfo": "Tu deseo es alcanzable aquí. Ser financieramente libre es más exigente: vivir solo de tu propio dinero, sin pensiones, sin agotarlo. Para eso hacen falta unos {t}."});

/* samen opzij leggen en bijverdienen (versie 21) */
Object.assign(I18N.es, {"q.inleg_2": "¿Cuánto apartáis juntos al mes?", "f.inlegP": "Aparta al mes", "h.inlegSplit": "Juntos es el importe del paso 1. Cómo lo repartáis no cambia el resultado.", "wk.hBij": "Ingresos extra tras parar", "f.bijAmt": "Ingreso extra, neto al mes", "h.bijAmt": "Cuenta desde tu edad de parar. La app nunca pide tu sueldo actual: lo que cuenta es lo que apartas.", "f.bijEnd": "Ingreso extra hasta la edad de", "h.bijEnd": "Desde tu edad de parar ({a}) hasta esta edad. Igual a tu edad de parar significa sin ingreso extra.", "rel.21.n6": "Apartar dinero tiene ahora el mismo nombre en todas partes: el total en el paso 1, repartible por persona en el paso 2. En la fase de ahorro, «Trabajo» se llama ahora honestamente «Ingresos extra tras parar»."});

/* ladder: koprij en voluit geschreven bedragen (versie 21) */
Object.assign(I18N.es, {"ld.colBud": "Presupuesto al mes", "ld.colNeed": "Patrimonio que necesitas para ello", "ld.none": "nada necesario"});

/* poppetjes op je gewenste budget */
Object.assign(I18N.es, {"opb.wantMark": "Este eres tú: el presupuesto que quieres"});

/* v23-i18n */
Object.assign(I18N.es, {"opb.incSp": "{n} {v} al mes", "wk1.hint": "Déjalo vacío si ya has parado. Así no calculamos como si dejaras de trabajar hoy.", "k.bufNone": "Para este presupuesto no hace falta ahorro inicial.", "k.need": "Ahorro necesario al empezar", "opb.tWish": "probabilidad de tu deseo: {p}", "pf.need": "Ahorro necesario, trayectoria media", "flow.sal": "Tus ingresos del trabajo (hasta que pares)", "opb.tLegend": "El importe sale bien en 9 de cada 10 casos. La probabilidad muestra cuántas veces alcanzas el importe que quieres.", "wk1.q": "¿Sigues trabajando? ¿Cuánto ganas neto al mes?", "wk1.till": "¿Hasta qué edad trabajarás?", "ld.cap": "Lo que tienes", "opb.tLegend0": "El importe sale bien en 9 de cada 10 casos.", "f.startkapitaal": "Lo que tienes ahora", "k.need90": "Ahorro necesario al empezar (90 % de prob.)", "opb.tSure": "al mes, 9 de cada 10 veces"});
Object.assign(I18N.es, {"pf.endMid": "Queda al final, centro", "pf.endBad": "Queda al final, 1 de 20 con mala suerte"});
Object.assign(I18N.es, {"k.wrLater": "de tu patrimonio al año, {m} al mes. Baja en cuanto empiece tu pensión.", "k.taxCaut": "supuesto prudente", "intro.country": "País", "intro.lang": "¿Qué idioma prefieres?"});
Object.assign(I18N.es, {"intro.ask": "¿Qué te gustaría saber?"});
Object.assign(I18N.es, {"age.need": "Elige primero tu grupo de edad.", "home.quickTog": "Cambiar", "home.quickHide": "Ocultar", "opb.debtFree": "Tu deuda estará pagada en <b>{y}</b>.", "opb.debtAsk": "Indica cuánto pagas al mes de tu deuda y verás aquí cuándo quedarás sin deudas.", "opb.debtSlow": "Con este importe mensual tu deuda no baja. Prueba un importe mayor en «Rellenar».", "opb.to90": "Si llegas a los {n}: {v} al mes es alcanzable."});
Object.assign(I18N.es, {"wi.penLow": "Pensión un 20 % menor", "wi.crash": "La bolsa cae un 30 %", "wi.gift": "{v} extra una sola vez", "wi.budLess": "{v} menos al mes", "wi.work1": "Trabajar 1 año más", "wi.res": "Entonces la probabilidad pasa a {p} (ahora {q}). Lo que has rellenado no cambia."});
Object.assign(I18N.es, {"rel.23.v": "Versión 23 · noviembre de 2026", "rel.23.n1": "Cada tesela de inversión muestra ahora dos cosas: el importe que sale bien 9 de cada 10 veces y la probabilidad de alcanzar el importe que quieres.", "rel.23.n2": "Una cifra por concepto: las cifras clave coinciden ahora con la tarjeta de resultado y el consejo, y el gráfico de ingresos es correcto para quien aún ahorra.", "rel.23.n3": "Una bienvenida más corta: primero tu grupo de edad y tu pregunta, y la primera pantalla en tu idioma.", "rel.23.n4": "Nuevo en el resultado: el año en que tu deuda queda pagada, lo que es alcanzable si llegas a los 90, y botones «¿Y si…?» desde los 35 y para mayores de 50. El paso 1 pregunta ahora si sigues trabajando.", "rel.23.n5": "Un resumen más corto, zonas táctiles más grandes, las notas en la barra de pestañas en el móvil, un enlace para compartir completo y más privado, y más rápido en móviles lentos."});
Object.assign(I18N.es, {"tc.h": "¿Conoces a alguien a quien también le interese?", "tc.s": "Solo compartes la app. Tus cifras se quedan contigo.", "tc.btn": "Compartir la app", "tc.x": "No volver a mostrar", "rel.23.n6": "¿Conoces a alguien a quien también le interese? Debajo de tu resultado ya puedes compartir la app con un toque. Tus cifras se quedan contigo."});
Object.assign(I18N.es, {"flow.sal": "Años de trabajo: vives de tu sueldo", "flow.salNote": "En gris: hasta los {a} suponemos que trabajas y vives de tu sueldo. No hace falta indicar ese sueldo; tu patrimonio queda intacto y sigue creciendo. ¿Quieres vivir antes de tu patrimonio? Baja «{l}» en la tarjeta de resultado."});
/* uitleg achter een ⓘ en derde keuze bij man/vrouw (versie 23) */
Object.assign(I18N.es, {"rel.23.n7": "Explicaciones detrás de una ⓘ: lees el contexto de una pregunta cuando quieras, y rellenar los datos es más sencillo. Además de hombre o mujer, ahora puedes elegir «Otro»; entonces usamos la esperanza de vida media.", "ib.more": "Más información", "sex.none": "Otro", "h.penShort": "Neto al mes, sin la {sp}.", "sex.info": "Tu elección solo determina con qué esperanza de vida calculamos. De media, las mujeres viven unos años más que los hombres, y cuanto más vives, más tiempo tiene que durar tu dinero. Elige lo que encaje contigo. Con «Otro» usamos la media de ambos. Más adelante también puedes elegir tú la edad final."});
/* overzicht in vijf delen en je vraag aan het eind van Invullen (versie 24) */ Object.assign(I18N.es, {"ch.2": "Qué puedes hacer", "ch.3": "Cómo evoluciona", "ch.4": "Todas las cifras", "ch.5": "Más", "ch.s2": "Ajustes para probar", "ch.s3": "Tu patrimonio e ingresos año a año", "ch.s4": "Las cifras de un vistazo", "ch.s5": "Explorar más y compartir", "sum.two": "{a} y {b} años", "sum.one": "{a} años", "sum.cap": "{c} de patrimonio", "sum.bud": "{b} al mes", "goal.subEnd": "Tu respuesta tiene en cuenta todo lo que has introducido arriba.", "rel.24.v": "Versión 24 · noviembre de 2026", "rel.24.n1": "Un resumen más tranquilo en cinco partes: Resultado, Qué puedes hacer, Cómo evoluciona, Todas las cifras y Más. Cada parte tiene su propio botón y color, y las cifras ya no se repiten.", "rel.24.n2": "Al rellenar, tu pregunta y el botón hacia tu respuesta aparecen ahora al final, tras el paso 5, en lugar de encima de cada paso."});
/* feedback Fleur: stopleeftijd vooraan, verwachting per mix, kans nooit 100%, ander inkomen, disclaimer-regel (versie 25) */ Object.assign(I18N.es, {"q.stop": "¿A qué edad quieres dejar de trabajar?", "q.stopHint": "Déjalo vacío y calculamos que trabajas hasta que empiece tu {sp} ({a}). ¿Quieres parar antes? Escribe aquí tu edad.", "q.stopHintSet": "Tu {sp} no empieza hasta {a}. Hasta entonces vives de tu propio patrimonio.", "q.stopTwo": "Con dos personas, cuenta la edad de la primera persona.", "lvl.own": "¿Vives con menos, o con más? Escribe tu propio importe abajo.", "disc.line": "Esto es un ejemplo de cálculo basado en supuestos, no un consejo personal.", "disc.lineA": "Leer el aviso legal", "opb.tMed": "5 de cada 10 veces: {v}", "opb.tLegendMed": "La línea «5 de cada 10 veces» es el importe que alcanzas en la mitad de los casos: la expectativa normal.", "opb.savWhy": "Ahorrar sale aquí en cabeza porque el importe grande mira al caso malo (9 de cada 10 veces). El ahorro no oscila, la inversión sí. Lo que invertir suele dar está en la línea «5 de cada 10 veces».", "opb.inc2": "También cuenta: {list}.", "opb.incSp2": "{n} {v} al mes desde {a}", "opb.incPen2": "pensión {v} al mes desde {a}", "w.autoPicked": "opción de cálculo: mayor probabilidad", "pf.autoHint": "La app calcula ahora con {pf} (probabilidad de éxito {p}): con tus datos, esa cartera da la mayor probabilidad. Si dos están a menos de 1 punto, calculamos con la que más deja. Es una opción de cálculo y no un consejo de inversión; puedes elegir tú otra cartera.", "f.wkAmt": "Ingresos del trabajo o de bienes, netos al mes", "h.wkAmt": "Sueldo o beneficio después de impuestos. Aquí también puedes poner alquileres, ingresos de un negocio o derechos de autor. ¿Dura toda la vida? Pon «hasta la edad» en 100. Déjalo vacío si no tienes ingresos.", "wk.h": "Trabajo y otros ingresos", "wk.hBij": "Ingresos tras parar", "f.bijAmt": "Ingreso extra u otro ingreso, neto al mes", "h.bijAmt": "Por ejemplo un ingreso extra, alquileres, un negocio o derechos de autor. Cuenta desde tu edad de parar; si dura toda la vida, pon la edad de abajo en 100. La app nunca pide tu sueldo actual: lo que cuenta es lo que apartas.", "rel.25.v": "Versión 25 · noviembre de 2026 · gracias a Fleur", "rel.25.n1": "¿Dejar de trabajar antes? En el paso 1 ahora indicas tú la edad a la que paras. Tu pensión pública y tu pensión simplemente empiezan más tarde.", "rel.25.n2": "Las carteras muestran ahora también lo que alcanzas en la mitad de los casos, junto al importe prudente de 9 de cada 10 veces.", "rel.25.n3": "Una probabilidad ya nunca se llama 100 %: ahora ves «>99 %». La certeza no existe.", "rel.25.n4": "Los costes de inversión solo se aplican ya a la parte invertida, no al ahorro. Por eso los resultados son una pizca más altos.", "rel.25.n5": "Alquileres, ingresos de un negocio o derechos de autor se rellenan en «Trabajo y otros ingresos».", "rel.25.n6": "Bajo el resultado se indica ahora que es un ejemplo de cálculo y no un consejo, y los botones de «Juega con tus cifras» caben ahora también en una tableta.", "big.h": "Gasto grande más adelante", "big.s": "Segunda vivienda, barco, reforma", "big.intro": "¿Quieres gastar algún día una cantidad grande de una vez? Escribe el importe, en dinero de hoy, y la edad. Sale de tu patrimonio ese año.", "big.amt": "Importe", "big.at": "a la edad de", "big.add": "+ Añadir gasto", "big.del": "Quitar gasto", "big.line": "Incluido como gasto grande: {list}.", "big.item": "{v} a los {a}", "rel.25.n7": "Nuevo al rellenar: un gasto grande más adelante, como una segunda vivienda o un barco. Ves al momento qué hace con tu resultado."});
/* voorbeeldplan (versie 25) */ Object.assign(I18N.es, {"rel.25.n8": "¿No sabes por dónde empezar? Toca «Prueba primero un ejemplo» y verás un resultado al instante. Después introduce tus propias cifras.", "ex.try": "Prueba primero un ejemplo", "ex.tag": "Ejemplo.", "ex.bar": "Estos importes no son tuyos: {c}.", "ex.own": "Introducir mis propias cifras", "ex.capL": "ahorros {v}", "ex.inlL": "ahorro {v} al mes", "ex.ageL": "{v} años", "ex.budL": "deseo {v} al mes"});
/* testversie 3 */ Object.assign(I18N.es, {"tv.tag": "Versión de prueba 6", "tv.note": "Una prueba con una cabina de mando como resumen. Va aparte de las versiones normales.", "tv.close": "Cerrar la ruta", "tv.n": "Pregunta {i} de {m}", "tv.next": "Siguiente", "tv.prev": "Atrás", "tv.ready": "Listo", "tv.goal1": "Lo contamos botón a botón.", "tv.hello": "Hola de nuevo. Ibas por la pregunta {i} de {m}.", "tv.pic.opb": "Al mes más adelante, desde los {a}", "tv.pic.now": "Al mes, desde ahora", "tv.pic.pm": "al mes", "tv.pic.base": "{x} ya cuenta. El resto lo sumas tú.", "tv.pic.zero": "Aún no hay nada contado. Cada respuesta suma.", "tv.pic.togo": "Faltan {d} para tu objetivo de {w}.", "tv.pic.ok": "Tu objetivo de {w} está alcanzado. Sobran {d}.", "tv.q.pers": "¿Calculas para ti o junto con tu pareja?", "tv.h.pers": "Puedes cambiarlo más adelante.", "tv.v.one": "Para mí", "tv.v.two": "En pareja", "tv.q.bud": "¿Cuánto quieres poder gastar al mes más adelante?", "tv.q.bud_2": "¿Cuánto queréis poder gastar juntos al mes más adelante?", "tv.q.budNow": "¿Cuánto quieres poder gastar al mes?", "tv.q.budNow_2": "¿Cuánto queréis poder gastar juntos al mes?", "tv.h.bud": "Este será tu objetivo: lo que gastas al mes, en dinero de hoy.", "tv.own": "O tu propio importe", "tv.q.cap": "¿Cuánto tienes ahora en ahorros e inversiones?", "tv.q.cap_2": "¿Cuánto tenéis ahora juntos en ahorros e inversiones?", "tv.h.cap": "Más o menos basta.", "tv.q.inl": "¿Cuánto apartas cada mes?", "tv.q.inl_2": "¿Cuánto apartáis juntos cada mes?", "tv.h.inl": "Ahorro e inversión juntos. Más o menos basta.", "tv.q.stop": "¿A qué edad quieres dejar de trabajar?", "tv.h.stop": "Ahora está en torno a tu edad de jubilación. Toca más o menos y mira qué cambia un año antes o después.", "tv.q.work": "¿Sigues teniendo ingresos del trabajo?", "tv.q.work_2": "¿Seguís teniendo ingresos del trabajo?", "tv.h.work": "Al mes en tu cuenta. Cuenta hasta tu edad de jubilación.", "tv.v.no": "No", "tv.v.yes": "Sí", "tv.q.age": "¿Cuántos años tienes exactamente?", "tv.q.age_2": "¿Cuántos años tenéis exactamente?", "tv.h.age": "Con tu edad el cálculo es más preciso que con tu grupo de edad.", "tv.q.job": "{x}: ¿sabes cuánto recibirás al mes?", "tv.h.job": "La mayoría no lo sabe de memoria. Buscarlo lleva unos 5 minutos.", "tv.job.now": "Sí, lo relleno", "tv.job.later": "Lo buscaré más tarde", "tv.job.none": "No tengo {pen}", "tv.job.where": "Dónde encontrarlo", "tv.job.s1": "Ve a {site}.", "tv.job.s1x": "Coge el último extracto de tu fondo de pensiones, tu empresa o tu aseguradora.", "tv.job.s1i": "Más información para tu país: {site}.", "tv.job.s1sp": "Coge la última carta o extracto del organismo de tu pensión pública.", "tv.job.s2": "Entra con {login}.", "tv.job.s3pen": "Busca el importe que recibirás al mes desde tu edad de jubilación, sin {sp}.", "tv.job.s3sp": "Busca el importe que puedes esperar al mes.", "tv.job.f": "Al mes en tu cuenta", "tv.job.need": "Pon un importe, o vuelve atrás y elige más tarde.", "tv.job.filled": "Rellenado: {v}", "tv.change": "Cambiar", "tv.when.h": "¿Cuándo lo buscarás?", "tv.when.hh": "Recibes una cita para tu calendario, con un enlace de vuelta a esta pregunta.", "tv.when.tonight": "Esta noche", "tv.when.tomorrow": "Mañana por la noche", "tv.when.own": "Elegir yo", "tv.when.set": "Poner en mi calendario", "tv.when.parked": "Planificado para {d}.", "tv.when.g": "Google Calendar", "tv.when.file": "Archivo de calendario", "tv.when.self": "Enviarme el enlace", "tv.when.copied": "Enlace copiado", "tv.ics.t": "{brand}: buscar {x} (5 minutos)", "tv.ics.d": "Abre el enlace y pon un solo importe. Tus otras respuestas siguen en este dispositivo.", "tv.ics.w": "Dónde encontrarlo: {site}", "tv.self.msg": "{brand}: sigue aquí con lo que te queda por buscar.", "tv.fin.base": "{x}, ya cuenta", "tv.fin.had": "Lo que ya había", "tv.fin.oth": "Otros cambios", "tv.fin.goal": "objetivo", "tv.fin.open": "por buscar", "tv.fin.job": "Planificado para {d}: buscar {x}. Unos 5 minutos.", "tv.k.pers": "Solo o en pareja", "tv.k.bud": "Tu objetivo", "tv.k.cap": "Ahorros e inversiones", "tv.k.inl": "Apartado al mes", "tv.k.stop": "Dejar de trabajar", "tv.k.work": "Ingresos del trabajo", "tv.k.age": "Tu edad", "tv.v.pm": "{v} al mes", "tv.v.age": "{v} años", "tv.v.at": "a los {a}", "tv.v.none": "ninguno", "tv.v.parked": "planificado para {d}", "tv.back.h": "Hola de nuevo", "tv.back.job1": "Te espera una cosa: buscar {x}. Unos 5 minutos.", "tv.back.go": "Hacerlo ahora", "tv.home.k": "Tu cuenta", "tv.home.go": "Seguir con tus preguntas", "tv.home.goS": "Vas por la pregunta {i} de {m}.", "tv.home.start": "Responder las {m} preguntas", "tv.home.startS": "Con cada respuesta ves qué hace con tu importe.", "tv.home.hint": "Toca una casilla para verla en grande. Tus respuestas las cambias en {t}.", "tv.g.knopen": "Tus botones", "tv.g.count": "{n} de {m}", "tv.g.meer": "Contar más", "tv.g.zien": "Qué significa", "tv.g.over": "Acerca de y ayuda", "tv.c.basis": "Sexo, evolución del gasto y ahorro por periodo", "tv.cs.basis": "Con sexo, evolución del gasto y ahorro por periodo", "tv.c.pp": "Ingresos extra tras dejar de trabajar", "tv.cs.pp": "Ingresos además de la pensión y hasta qué edad", "tv.cs.sp2": "Desde qué edad, y activada o no", "tv.cs.pot": "De otro país, o un fondo aparte", "tv.c.debt": "Deudas", "tv.cs.debt": "Préstamo de estudios, deudas pequeñas y grandes", "tv.c.bel": "Inversión, impuestos y duración", "tv.cs.aan": "Inflación {i} · costes {k}", "tv.c.uit": "Tu resultado", "tv.cs.uit": "Si alcanzas tu objetivo, y con qué certeza", "tv.cs.plan": "Dos opciones lado a lado", "tv.c.mix": "Tu cartera", "tv.c.tax": "Impuestos sobre las inversiones", "tv.c.run": "Hasta cuándo debe durar", "tv.cs.run": "Hasta que tengas {a} años", "tv.c.pp50": "Trabajo: hasta qué edad", "tv.cs.pp50": "Hasta cuándo siguen tus ingresos del trabajo, o afínalo por periodo", "tv.c.nm": "Nombre y sexo", "tv.cs.nm": "Cómo te llama la app; el sexo fija la esperanza de vida", "h.inlegSplit": "Juntos es el importe de «Apartado al mes». Cómo lo repartáis no cambia el resultado.", "tv.c.pp2": "Ahorro e ingresos extra por persona", "tv.cs.pp2": "Ingresos tras dejar de trabajar y el reparto del ahorro", "oth.h": "Deudas pequeñas", "debt.h": "Deudas grandes", "tv.cs.over": "La idea y tu país", "tv.a.lang": "País", "tv.ch.back": "Tu cuenta", "tv.ch.empty": "Aquí aún no hay nada que mostrar. Responde primero tus preguntas: tu objetivo y tus ahorros.", "tv.n.gap": "Por debajo del objetivo", "tv.n.room": "Por encima del objetivo", "tv.n.cap": "Patrimonio al dejar de trabajar", "tv.ck.fanS": "Toca para ampliar", "tv.ck.empty": "Elige primero tu objetivo. Después verás aquí la evolución de tu patrimonio.", "tv.ck.num": "Tus cifras", "tv.ck.more": "Ver más", "tv.in.s": "Toca un botón para cambiar esa respuesta. Debajo: qué más puede contar.", "tv.more": "Más explicación", "tv.less": "Menos explicación", "tv.c.pot": "Otra pensión o fondo, con su propia edad de inicio", "tv.pen.age": "Fijar otra edad de inicio", "tv.pen.more": "Añadir otra pensión", "tv.g.q": "¿Solo aparece un importe antes de impuestos?", "tv.g.a": "Importe antes de impuestos, al mes", "tv.g.p": "Lo que se descuenta en impuestos y cotizaciones", "tv.g.o": "En tu cuenta: {v} al mes. Ya está puesto arriba.", "pot.amtM": "Al mes en tu cuenta", "pot.amtL": "Importe en tu cuenta", "u.grossMonth": "{cur} al mes", "pot.tax": "Solo si pones un importe antes de impuestos: lo que se descuenta", "pot.sumM": "En tu cuenta: {v} al mes desde los {a} años, {u}.", "pot.sumL": "En tu cuenta: {v} de una vez a los {a} años. Va a tu patrimonio.", "tv.in.h": "Calcula cuánto podrás gastar al mes más adelante.", "tv.in.p": "Button Counter hace la cuenta contigo: {sp}, {pen}, ahorros y lo que apartas.", "tv.in.1": "Unas pocas preguntas cortas, sin cuenta", "tv.in.2": "Con cada respuesta ves lo que aporta", "tv.in.3": "Tus cifras se quedan en tu dispositivo", "intro.ask": "¿Con qué pregunta quieres empezar?", "goalY.2.t": "¿Me alcanzará para la jubilación?", "tv.g.again": "Volver a configurar", "tv.g.share": "Compartir", "tv.a.intro": "Repetir la introducción", "tv.a.introS": "Elige de nuevo tu grupo de edad y tu pregunta", "tv.a.langS": "Cambia el país para el que calculas", "tv.st.ok": "Cuenta", "tv.st.todo": "Pendiente", "tv.st.wait": "Programado", "tv.row.auto": "automático", "tv.row.up": "suma {v} al mes", "tv.row.down": "resta {v} al mes", "tv.c.per": "Ahorro por periodo", "tv.pen.early": "Empieza antes de que dejes de trabajar. Hasta entonces no cuenta en el importe para más adelante.", "u.netMonth": "{cur} al mes en tu cuenta", "f.werk": "¿Tienes ingresos extra? Al mes en tu cuenta", "f.spAmt": "{Sp}, al mes en tu cuenta", "f.penAmt": "{Pen}, al mes en tu cuenta", "h.penAmt": "Indícalo como el importe que llega al mes a tu cuenta, sin la {sp}. ¿Tienes un fondo acumulado en lugar de un importe mensual? Súmalo a tu patrimonio.", "fact.spFlat": "{one} al mes para una persona sola, {two} por persona en pareja (en tu cuenta, cuantía completa)", "f.wkAmt": "Ingresos del trabajo o de bienes, al mes en tu cuenta", "wk.amt": "{cur} al mes en tu cuenta", "f.penPh": "al mes en tu cuenta", "f.bijAmt": "Ingreso extra u otro ingreso, al mes en tu cuenta", "wk1.q": "¿Sigues trabajando? ¿Cuánto ganas al mes en tu cuenta?", "h.penShort": "Al mes en tu cuenta, sin la {sp}.", "h.budget": "Piensa en lo que gastas al mes, todo incluido: vivienda, compra, viajes y algo para imprevistos. Nosotros calculamos si es viable y de dónde sale el dinero.", "opb.fireNot": "<b>La libertad financiera aún no está a tu alcance.</b> Para eso necesitas {t}. Pero tienes {y} años por delante, y ahora cada pequeño paso cuenta más."});
/* versie 26: Wat is er nieuw en het dankwoord bij de intro */ Object.assign(I18N.es, {"rel.26.v": "Versión 26 · noviembre de 2026 · gracias a todas las personas que han ayudado a pensar", "rel.26.n1": "Empiezas por tu propia pregunta. Cada pantalla hace una pregunta corta, y cada respuesta muestra lo que aporta.", "rel.26.n2": "El resumen muestra de un vistazo lo que puedes gastar al mes, con un pequeño gráfico y tus respuestas.", "rel.26.n3": "En Rellenar, cada tema tiene su propio botón con un estado: Cuenta, Pendiente o Programado.", "rel.26.n4": "Las explicaciones están detrás del ⓘ, para que las pantallas queden tranquilas.", "rel.26.n5": "¿No sabes una cantidad de memoria, como tu pensión? Elige «Lo buscaré más tarde». Recibes una cita para tu agenda con un enlace de vuelta a tu pregunta.", "rel.26.n6": "Las deudas se dividen en pequeñas y grandes. Lo que pertenece a Pro lleva un candado.", "rel.26.n7": "El cálculo en sí no ha cambiado.", "tv.tag": "", "tv.note": "", "intro.thanks": "Gracias a todas las personas que han ayudado a pensar: cada comentario mejora esta app."});
/* opnieuw beginnen */ Object.assign(I18N.es, {"tv.g.wipe": "Empezar de nuevo", "wipe.row": "Borrar todo y empezar de nuevo", "wipe.rowS": "Elimina todo de este dispositivo. Útil para una demo.", "wipe.h": "¿Borrar todo?", "wipe.p1": "Esto elimina de este dispositivo: tu recuento, tu plan y tu segundo plan, los nombres, tu bloc de notas y tus ajustes. Después vuelves a empezar en la pantalla de bienvenida.", "wipe.p2": "No se puede deshacer. ¿Quieres conservar tu resultado? Hazlo primero.", "wipe.save": "Primero guardar", "wipe.no": "Cancelar", "wipe.yes": "Sí, borrar todo"});
/* versie 26.1: bovenste knoop */ Object.assign(I18N.es, {"tv.row.had": "con lo que ya habías rellenado", "tv.fin.had": "Ya rellenado antes de empezar"});
/* testversie 7: Invullen in drie lagen */ Object.assign(I18N.es, {"tv.g.basis": "Tu base", "tv.g.ref": "Afina tu resultado", "tv.g.refS": "No hace falta para tener un resultado, pero será más preciso.", "tv.g.asm": "Así calculamos", "tv.st.opt": "Opcional", "tv.ref.next": "Siguiente: {x}", "tv.ref.offerH": "Ya tienes tu primer resultado", "tv.ref.offerP": "¿Lo quieres más preciso? Repasa también estos botones. No hacen falta para tu resultado.", "tv.ref.go": "Sí, afinar", "tv.ref.skip": "Ahora no, ver mi resultado", "tv.ref.tipP": "Siguiente paso para un resultado más preciso"});
/* versie 27: Wat is er nieuw */ Object.assign(I18N.es, {"rel.27.v": "Versión 27 · noviembre de 2026 · de nuevo, gracias a todas las personas que han ayudado a pensar", "rel.27.n1": "Rellenar tiene tres niveles: Tu base, Afina tu resultado y Así calculamos.", "rel.27.n2": "Afinas con los mismos botones que tu base. No hacen falta para tener un resultado, pero lo hacen más preciso. Cada grupo de edad tiene su propio orden.", "rel.27.n3": "En cuanto tengas tu primer resultado, puedes afinar enseguida unos cuantos botones. Debajo de cada pantalla están Listo y Siguiente.", "rel.27.n4": "El botón de volver de tu móvil ahora cierra una pregunta, una ventana o tus notas, igual que la cruz. La app sigue abierta.", "rel.27.f1": "La cruz está siempre arriba a la derecha.", "rel.27.f2": "En cada grupo de edad, el primer botón lleva el nombre de tu pensión pública.", "rel.27.f3": "Evolución del gasto y ahorro por periodo tienen un candado, porque forman parte de Pro.", "rel.27.f4": "A partir de 50 años, Deudas ya no muestra el préstamo de estudios, salvo que ya hubieras introducido uno.", "rel.27.f5": "En una pantalla estrecha, las palabras largas ya no desplazan la página."});
/* versie 28: inschatting per land bij belasting, hints bij het staatspensioen (Spanje, VS), Wat is er nieuw */ Object.assign(I18N.es, {"tax.est": "Es nuestra estimación {forCountry}. Si en tu caso es distinto, cámbiala.", "spTip.ES": "La pensión se cobra en 14 pagas al año. Por eso, introduce el importe mensual multiplicado por 14 y dividido entre 12.", "spTip.US": "Introduce el importe para la edad a la que pienses solicitarla. Tu Social Security Statement lo indica para nueve edades, de 62 a 70.", "rel.28.v": "Versión 28 · noviembre de 2026", "rel.28.n1": "En los impuestos ahora se indica que es nuestra estimación para tu país. Alemania, España y Estados Unidos tienen explicaciones adicionales sobre impuestos y pensión pública."});
/* vraagpagina's in deze taal (qp.<naam>.*). Elke pagina bestaat alleen in deze taal: de andere talen hebben eigen vragen, geen vertalingen.
   slug = webadres, goal = wielvraag, country = land waarin de pagina opent (alleen bij een pagina over één land),
   h1 = de vraag, a = het korte antwoord, btn = de knop, fq en fa = de veelgestelde vraag en het antwoord (ook in de FAQ van de app).
   Een naam tussen accolades is een getal dat veroudert: zie QPN en CTRY in src/index.html. Bron van de teksten: het document
   "Knopenteller — zeven nieuwe vraagpagina's" van 25 november 2026. */
Object.assign(I18N.es, {
  "site.qs": "Más preguntas",

  "qp.es-cuanto.slug": "cuanto-dinero-necesito-para-jubilarme",
  "qp.es-cuanto.goal": "enough",
  "qp.es-cuanto.h1": "¿Cuánto dinero necesito para jubilarme?",
  "qp.es-cuanto.a": "No hay una cifra única. Depende de tres cosas: lo que quieres gastar al mes, cuánto tiempo tiene que durar el dinero y lo que seguirá entrando, sobre todo tu pensión pública. Las reglas rápidas solo miran lo primero. Button Counter junta las tres, con impuestos e inflación, y muestra el ahorro que basta en 9 de cada 10 casos.",
  "qp.es-cuanto.btn": "Calcular mi cifra",
  "qp.es-cuanto.fq": "¿Cuánto hay que tener ahorrado para jubilarse?",
  "qp.es-cuanto.fa": "Depende de tu presupuesto mensual, de la edad a la que dejes de trabajar, de tu pensión pública y de los impuestos sobre tus ahorros. Button Counter lo reúne y muestra el ahorro necesario para que tu dinero aguante en 9 de cada 10 casos.",

  "qp.es-durara.slug": "cuanto-me-durara-el-dinero",
  "qp.es-durara.goal": "enough",
  "qp.es-durara.h1": "¿Cuánto me durará el dinero en la jubilación?",
  "qp.es-durara.a": "Depende de lo que saques cada mes, de cómo tengas invertido el dinero y de la pensión que se sume. Un cálculo sencillo supone una rentabilidad fija. En la realidad, la rentabilidad varía y los precios suben. Por eso Button Counter calcula muchos escenarios y muestra la probabilidad de que tu dinero llegue hasta la edad que elijas.",
  "qp.es-durara.btn": "Ver cómo evoluciona mi dinero",
  "qp.es-durara.fq": "¿Cuánto tiempo me durarán los ahorros al jubilarme?",
  "qp.es-durara.fa": "Depende de lo que retires al mes, de tu pensión, de tus inversiones y de la inflación. Button Counter muestra año a año cómo evoluciona tu patrimonio y la probabilidad de que sea suficiente.",

  "qp.es-antes-67.slug": "jubilarme-antes-de-los-67",
  "qp.es-antes-67.goal": "earlier",
  "qp.es-antes-67.h1": "Jubilación anticipada: ¿puedo jubilarme antes de los 67?",
  "qp.es-antes-67.a": "Desde {esFrom} la edad ordinaria de jubilación es de {esAge} años, o de {esAgeAlt} si has cotizado {esYears} o más. La jubilación anticipada voluntaria permite adelantarla hasta dos años, con una reducción permanente de la pensión. Dejar de trabajar aún antes es posible si tus ahorros cubren los años sin pensión. Introduce en Button Counter el importe que te dé el simulador de la Seguridad Social para esa edad y mueve tu edad de retiro.",
  "qp.es-antes-67.btn": "Probar una edad anterior",
  "qp.es-antes-67.fq": "¿Puedo dejar de trabajar antes de la edad de jubilación?",
  "qp.es-antes-67.fa": "Sí, si tus ahorros cubren los años hasta que empiece tu pensión. Button Counter muestra año a año lo que entra y lo que tiene que salir de tus ahorros, y la probabilidad de que el dinero aguante.",

  "qp.es-4-por-ciento.slug": "regla-del-4-por-ciento-espana",
  "qp.es-4-por-ciento.goal": "spend",
  "qp.es-4-por-ciento.h1": "¿Funciona la regla del 4\u00a0% en España?",
  "qp.es-4-por-ciento.a": "La regla del 4\u00a0% viene de estudios de Estados Unidos. Dice que el primer año retiras el 4\u00a0% de tu patrimonio y después ajustas esa cantidad a la inflación. En España le faltan dos cosas. No cuenta tu pensión pública, que más adelante pagará buena parte de tus gastos. Y no descuenta los impuestos sobre las ganancias, que tributan entre el {esTaxLo} y el {esTaxHi}. Button Counter tiene en cuenta las dos.",
  "qp.es-4-por-ciento.btn": "Hacer mi cálculo",
  "qp.es-4-por-ciento.fq": "¿Sirve la regla del 4\u00a0% en España?",
  "qp.es-4-por-ciento.fa": "Como orientación, sí. Pero no incluye tu pensión pública, los impuestos sobre tus ganancias ni lo que dure tu propia jubilación. Button Counter los incluye y muestra lo que puedes gastar al mes.",

  "qp.es-ahorrar.slug": "cuanto-ahorrar-al-mes-para-la-jubilacion",
  "qp.es-ahorrar.goal": "retire",
  "qp.es-ahorrar.h1": "¿Cuánto debo ahorrar al mes para la jubilación?",
  "qp.es-ahorrar.a": "No hay un porcentaje mágico. La cantidad depende de tu edad, de lo que ya tienes ahorrado, del presupuesto que quieres y de tu futura pensión. Cuanto antes empieces, menor será el esfuerzo mensual. Button Counter parte de tu objetivo y muestra lo que cambia cada euro más al mes.",
  "qp.es-ahorrar.btn": "Ver qué aporta mi ahorro",
  "qp.es-ahorrar.fq": "¿Cuánto hay que ahorrar cada mes para jubilarse?",
  "qp.es-ahorrar.fa": "Depende de tu edad, tus ahorros actuales, tu objetivo y tu pensión. En Button Counter cambias tu ahorro mensual y ves al instante lo que supone más adelante.",

  "qp.es-rentas.slug": "vivir-de-las-rentas",
  "qp.es-rentas.goal": "free",
  "qp.es-rentas.h1": "Vivir de rentas: ¿cuánto dinero hace falta?",
  "qp.es-rentas.a": "Se suele decir: 25 veces tus gastos anuales. Esa cifra sale de la regla del 4\u00a0%. Olvida que tu pensión pública empezará algún día y cubrirá parte de tus gastos. Antes de esa fecha necesitas más patrimonio; después, menos. Por eso una sola cifra nunca encaja del todo. Button Counter calcula año a año, con tu pensión, los impuestos y la inflación.",
  "qp.es-rentas.btn": "Calcular mi patrimonio",
  "qp.es-rentas.fq": "¿Qué patrimonio necesito para vivir de las rentas?",
  "qp.es-rentas.fa": "Depende de tus gastos, de tu edad y de la pensión que cobrarás más adelante. Button Counter muestra si tu patrimonio alcanza, antes y después de que empiece tu pensión.",

  "qp.es-tarde.slug": "empezar-a-ahorrar-tarde",
  "qp.es-tarde.goal": "retire",
  "qp.es-tarde.h1": "Empezar a ahorrar a los 40 o 50: ¿llego a tiempo?",
  "qp.es-tarde.a": "Sí. A los 45 o 50 años sueles tener quince años o más antes de jubilarte. Es tiempo suficiente para que un ahorro constante se note. Además, tu pensión pública pagará buena parte de tus gastos; tus ahorros no tienen que cubrirlo todo. La pregunta no es si merece la pena, sino cuánto aporta. Button Counter muestra lo que supone cada euro más al mes.",
  "qp.es-tarde.btn": "Ver qué aporta todavía",
  "qp.es-tarde.fq": "¿Es tarde para empezar a ahorrar para la jubilación a los 50?",
  "qp.es-tarde.fa": "No. Incluso con quince años por delante, una cantidad fija al mes se nota, además de tu pensión pública. En Button Counter subes tu ahorro mensual y ves al instante lo que añade más adelante."
});

/* testversie 8: snelle start */
Object.assign(I18N.es, {"iq.h": "¿Cuánto podrás gastar al mes más adelante?", "iq.tap": "Toca tu edad y calcúlalo en dos minutos. Tu edad exacta la indicas después.", "iq.other": "¿Prefieres empezar con otra pregunta?"});

Object.assign(I18N.es, {"iq.p": "Toca tu edad para empezar. Unas preguntas cortas, sin cuenta."});

/* testversie 8, ronde 3 */
Object.assign(I18N.es, {"iq.p": "Elige tu pregunta. Unas preguntas cortas, sin cuenta.", "iq.q0": "¿Qué me aporta ahorrar?", "iq.a0": "18–34 años", "iq.q1": "¿Voy por buen camino?", "iq.a1": "35–49 años", "iq.q2": "¿Me llegará el dinero?", "iq.a2": "50 años o más"});

/* testversie 8, ronde 4 */
Object.assign(I18N.es, {"tv.pic.quiet": "{x} ya cuenta: {v} al mes. Cada respuesta se suma.", "tv.q.pers": "¿Estás solo, o tienes pareja?", "tv.v.one": "Solo", "tv.v.two": "Con pareja"});
Object.assign(I18N.es, {"tv.q.bud_2": "¿Cuánto queréis poder gastar al mes más adelante?", "tv.q.budNow_2": "¿Cuánto queréis poder gastar al mes?"});
Object.assign(I18N.es, {"tv.q.cap_2": "¿Cuánto tenéis ahora en ahorros e inversiones?", "tv.q.inl_2": "¿Cuánto apartáis cada mes?", "tv.q.stop_2": "¿A qué edad quieres dejar de trabajar tú?", "tv.q.age": "¿Cuántos años tienes?", "tv.q.age_2": "¿Cuántos años tenéis?"});
Object.assign(I18N.es, {"tv.pic.sofar": "Con tus respuestas hasta ahora."});
Object.assign(I18N.es, {"tv.h.bud": "Este será tu objetivo: lo que gastas al mes."});
Object.assign(I18N.es, {"tv.i.bud": "Indica lo que gastas ahora al mes, en importes de hoy. Nosotros tenemos en cuenta la subida de precios hasta entonces."});
Object.assign(I18N.es, {"tv.ref.go": "Afinar mi resultado", "q.stopTwo": "Esto es sobre ti. Para tu pareja cuenta su propia edad de jubilación."});
Object.assign(I18N.es, {"tv.c.nm": "Sexo", "tv.cs.nm": "Tu sexo fija la esperanza de vida con la que calculamos"});
Object.assign(I18N.es, {"tv.ref.sketch": "Esto todavía es un boceto. Cuanto más rellenes, más preciso será tu resultado."});
Object.assign(I18N.es, {"tv.pic.of": "de {w}", "tv.pic.togo": "Faltan {d}.", "tv.pic.ok": "Objetivo alcanzado: sobran {d}.", "tv.ref.sketch": "Cuanto más rellenes, más preciso será tu resultado."});
Object.assign(I18N.es, {"tv.ref.sharp": "Afina tu resultado", "tv.g.basis2": "Tu base", "tv.g.basisDone": "Las {n} preguntas respondidas"});
Object.assign(I18N.es, {"iq.ctry": "Calculas para {c} · cambiar"});
Object.assign(I18N.es, {"iq.ctry": "País: {c} · cambiar"});

/* testversie 8: telling na alleen of met partner */ Object.assign(I18N.es, {"tv.pic.base2": "{x} de los dos ya cuenta. El resto lo sumas tú."});
/* testversie 8: klein vak met alleen het staatspensioen */ Object.assign(I18N.es, {"tv.pic.spK": "{x}, al mes más adelante", "tv.pic.spK2": "{x} de los dos, al mes más adelante"});
/* testversie 8: inleg en bijverdienen per persoon stap voor stap */ Object.assign(I18N.es, {"tv.pp.q": "¿Algún ingreso después de dejar de trabajar?", "tv.pp.save": "{v} ahorrados al mes", "tv.pp.work": "ingresos {v} hasta los {a}", "tv.pp.nowork": "sin ingresos después de dejar de trabajar"});
Object.assign(I18N.es, {"big.who": "La edad es la tuya."});
Object.assign(I18N.es, {"tv.pro.go": "Ver Pro"});
Object.assign(I18N.es, {"tv.pro.curveS": "Estudios en los Países Bajos, el Reino Unido y Estados Unidos muestran que, cuanto mayores somos, menos gastamos de media. Pro calcula con esa evolución. A menudo necesitas bastante menos."});
Object.assign(I18N.es, {"pl.pMore": "Más de 29 €"});
/* testversie 8: Pro-kaart ontwerp C */ Object.assign(I18N.es, {"tv.pro.h": "Un paso más para ver el cuadro completo", "tv.pro.cta": "Completa tu plan · {p}", "tv.pro.once": "Pago único, sin suscripción."});
/* testversie 8: Pro-venster als echte aankoop, eerlijk na de tik */ Object.assign(I18N.es, {"pl.inPro": "Pro incluye:", "pl.fakeH": "Pro aún está en preparación", "pl.fake": "No se ha cobrado nada. Gracias: tu toque ayuda a decidir qué llega primero. Lo básico sigue siendo gratis."});
Object.assign(I18N.es, {"tv.curve.ex": "Estudios en los Países Bajos, el Reino Unido y Estados Unidos muestran que, cuanto mayores somos, menos gastamos de media. Plano no tiene en cuenta esa bajada. Típico y Fuerte bajada sí, y entonces a menudo necesitas bastante menos."});
Object.assign(I18N.es, {"tv.pp.intro": "¿Seguirás ganando algo después de dejar de trabajar, por ejemplo unos días a la semana? Indícalo aquí. Cuenta hasta la edad que elijas.", "tv.pp.intro2": "¿Alguno de los dos seguirá ganando algo después de dejar de trabajar, por ejemplo unos días a la semana? Indícalo por persona. Cuenta hasta la edad que elijas."});
/* testversie 8: werken bij 50-plus */ Object.assign(I18N.es, {"tv.pp.nowork50": "sin ingresos del trabajo", "tv.pp.work50": "ingresos {v} hasta los {a}", "tv.pp.intro50": "¿Sigues trabajando o tienes otros ingresos? Indica cuánto recibes al mes y hasta qué edad. Cuenta en tu total.", "tv.pp.intro502": "¿Alguno de los dos sigue trabajando o hay otros ingresos? Indícalo por persona, con la edad hasta cuándo. Cuenta en vuestro total."});
/* testversie 8: Pro doet alsof het er al is */ Object.assign(I18N.es, {"pro.tip": "Función Pro"});
/* versie 29: testversie 8 live (snelle start, telling bij elke vraag, Overzicht als ring, verfijnen met Terug, één Pro-patroon) */ Object.assign(I18N.es, {"rel.29.v": "Versión 29 · noviembre de 2026", "rel.29.n1": "En la pantalla de inicio eliges una de tres preguntas y empiezas enseguida. Tu país aparece debajo; puedes cambiarlo.", "rel.29.n2": "En cada pregunta tu total está arriba, siempre del mismo tamaño. La pregunta tiene su propia tarjeta.", "rel.29.n3": "El Resumen muestra tu total como un anillo: cuanto más avanzas, más lleno está. Con botones de colores.", "rel.29.n4": "En Afina tu resultado aparece primero todo lo gratuito. Abajo están Atrás y Siguiente; la cruz cierra.", "rel.29.n5": "Los ingresos extra o el trabajo se indican por persona, primero con Sí o No. Ya no se reparte el ahorro mensual entre los dos, porque no cambiaba tu resultado. Tampoco hay campo de nombre.", "rel.29.n6": "Toca un candado para ver qué añade Pro.", "rel.29.f1": "En Otro presupuesto mensual a veces aparecía «1.000 € necesarios» cuando no hacía falta nada.", "rel.29.f2": "El patrimonio en el gráfico ahora indica también la edad."});

/* kinderen: tel ze niet mee in je maandbedrag voor later, wel bij een grote uitgave of wat je wilt nalaten (Paul, 29 nov 2026) */ Object.assign(I18N.es, {"tv.i.bud": "Indica lo que gastas ahora al mes, en importes de hoy. Nosotros tenemos en cuenta la subida de precios hasta entonces. ¿Viven hijos en casa? No cuentes sus gastos: cuando dejes de trabajar, normalmente ya se habrán ido.", "h.budget": "Piensa en lo que gastas al mes, todo incluido: vivienda, compra, viajes y algo para imprevistos. Nosotros calculamos si es viable y de dónde sale el dinero. ¿Viven hijos en casa? No cuentes sus gastos: cuando dejes de trabajar, normalmente ya se habrán ido.", "lvl.hint": "Importes orientativos en dinero de hoy, basados en el mínimo neerlandés del Nibud (2025) y el gasto del CBS por ingresos, convertidos a 2025. Los importes suponen un hogar sin hijos en casa. Para dos personas usamos 1,4 veces, porque compartís los gastos de vivienda. Para otros países del euro escalamos con los niveles de precios. Medias, no un consejo. Puedes cambiar el importe abajo.", "big.s": "Segunda vivienda, reforma, estudios o vivienda de tu hijo", "h.restkapitaal": "Por ejemplo, para dejar algo a tus hijos o a una causa solidaria. Deja 0 si todo se puede gastar.", "big.intro": "¿Quieres gastar algún día una cantidad grande de una vez? Escribe el importe, en dinero de hoy, y la edad. Sale de tu patrimonio ese año. Por ejemplo una segunda vivienda, una reforma, o los estudios o la vivienda de tu hijo."});

/* staatspensioen voor twee in Je basis (3 dec 2026) */ Object.assign(I18N.es, {"tv.v.pm2": "{v} al mes entre los dos"});
/* review Engels (8 dec 2026): vuistregel 25–30 met voorbeeld, kans op slagen per mix, uitleg bij opzij zetten */ Object.assign(I18N.es, {"faq.a2": "<p>Depende de tu presupuesto mensual, tu edad y la pensión que vayas a recibir. Button Counter calcula la cantidad que necesitas para tener un 90 % de probabilidad de que tu dinero alcance. Como regla general: toma la parte de tu gasto anual que tus pensiones no pagan y multiplícala por entre 25 y 30. ¿Gastas 30.000 al año y recibes 18.000 de pensiones? Entonces 12.000 al año quedan sin cubrir, y necesitas unos 300.000 a 360.000 de ahorros.</p>", "faq.a3": "<p>Button Counter ejecuta 4.000 simulaciones en las que la rentabilidad sube y baja cada año. Lo hace para cuatro mezclas (conservadora, equilibrada, agresiva y ahorro sin invertir), después de costes, impuestos e inflación, así que todas las cantidades están en dinero de hoy. La probabilidad de éxito se refiere a la mezcla que usas: es la parte de esos 4.000 futuros simulados en los que tu dinero dura hasta tu edad final. Un 90 % significa que alcanza en 9 de cada 10. No es una media de las cuatro mezclas. Dos escenarios de crisis, uno como 2008 y otro como 2022, se muestran aparte.</p>", "tv.h.inl": "La parte de tus ingresos que ahorras o inviertes cada mes, después de tus gastos fijos. Más o menos basta."});
Object.assign(I18N.es, {"tt.m.rich": "¿Qué me aporta ahorrar? Estoy contando mis botones con Button Counter. ¿Cuentas los tuyos?", "tt.m.retire": "¿Voy bien para más adelante? Estoy contando mis botones con Button Counter. ¿Cuentas los tuyos?", "tt.m.enough": "¿Me llegará el dinero? Estoy contando mis botones con Button Counter. ¿Cuentas los tuyos?", "tt.m.two": "¿Nos llegará el dinero a los dos? Estamos contando nuestros botones con Button Counter. ¿Te unes?", "tt.m.other": "¿Cómo se ve mi futuro financiero? Estoy contando mis botones con Button Counter. ¿Cuentas los tuyos?"});

/* testversie 9, rondgang 18-jarige (Paul, 7 dec 2026): leeftijd eerst, toekomstvorm voor 18–34, pensioen als ja/nee/weet ik niet, knopen terug */ Object.assign(I18N.es, {"iq.p": "Elige tu edad. Unas preguntas cortas, sin cuenta.", "tv.q.persY": "¿Harás las cuentas solo o con alguien?", "tv.v.oneY": "Solo yo", "tv.v.twoY": "Con alguien, por ejemplo cuando vayamos a vivir juntos", "tv.v.twoS": "Juntos", "tv.h.budY": "Este será tu objetivo: lo que quieres gastar al mes más adelante.", "tv.i.budY": "Elige lo que quieres gastar al mes más adelante, en importes de hoy. Nosotros tenemos en cuenta la subida de precios hasta entonces. ¿Aún no lo sabes? Elige el del medio; siempre puedes cambiarlo. ¿Hijos más adelante? No cuentes sus gastos: cuando dejes de trabajar, normalmente ya se habrán ido.", "tv.q.penY": "¿Ahorras para la jubilación a través de tu trabajo?", "tv.q.penY_2": "¿Ahorráis para la jubilación a través de vuestro trabajo?", "tv.h.penY": "No hace falta saber el importe ahora. Puedes buscarlo después; mientras tanto, tu resultado calcula sin él.", "tv.v.unk": "No lo sé", "tv.v.penLater": "Sí · importe después", "tv.penY.now": "Introducir el importe ahora", "tv.penY.edit": "Cambiar el importe", "tv.dot.go": "Volver a: {x}"});

/* Over-pagina: onderwijszin, vertrouwenszin, naam en foto (besluit Paul, 8 dec 2026; overdracht A) */ Object.assign(I18N.es, {"about.body": "<p class=\"ab-lead\">Button Counter empezó como un proyecto personal. No solo quería saber dónde estaba, sino también qué podía hacer para llegar adonde quería.</p><p>Así que me puse a calcular. Puse mi propia situación en orden y cambié una sola cosa cada vez.</p><p class=\"ab-ifs\"><span>¿Y si aporto más?</span><span>¿Y si sigo trabajando más tiempo?</span><span>¿Y si invierto de otra forma?</span></p><p>Tras cada cambio veía qué efecto tenía. Así descubrí qué estrategia me encaja mejor, no solo para decidir adónde quería llegar, sino también para llegar.</p><p>Esa idea ya la conocía de la enseñanza: como docente, construí un módulo de cálculo que mostraba a los alumnos qué significaba su forma de estudiar para pasar de curso y aprobar.</p><p class=\"ab-turn\">Esa misma visión quiero dártela también a ti.</p><p>Por eso mis propios cálculos se convirtieron en una app para cualquiera que se haga la misma pregunta. Si estás empezando, en plena construcción o con la jubilación ya a la vista: introduces tu situación y pruebas qué marca la diferencia.</p><p>Y como se trata de tu dinero, todo se queda en tu propio navegador.</p><p class=\"ab-close\">Porque no se trata solo de lo que construyes, sino sobre todo de lo que puedes hacer con ello.</p>", "about.makerLine": "Creó Button Counter. Primero docente, ahora asesor en educación.", "about.photoAlt": "Retrato de Paul Spoor, creador de Button Counter"});

/* versie 30 (Paul, 8 dec): alleen leeftijd op de startknoppen, dus de link noemt geen vraag meer */ Object.assign(I18N.es, {"iq.other": "¿Prefieres empezar de otra manera?"});

/* versie 30, B (Paul, 8 dec): Pro zachter, één kopje voor de Pro-onderdelen en een regel met wat nog niet meetelt */ Object.assign(I18N.es, {"tv.g.pro": "Para quien quiere más precisión", "tv.nog": "Aún no se tiene en cuenta:", "tv.nog.and": "y", "tv.nog.debt": "deudas", "tv.nog.pot": "otra pensión o fondo"});

/* versie 30 (Paul, 8 dec): vertrouwenszin weg, regel bij de foto algemener, Over begint met het verhaal; Pro zachter zonder slotjes */ Object.assign(I18N.es, {"about.more": "Seguir leyendo", "tv.soft.h": "Esto forma parte de Pro.", "tv.soft.cta": "Ver Pro · {p}, pago único", "about.makerLine": "Creó Button Counter. Docente de corazón."});

/* versie 30 (8 dec): grote schuld gratis (B5), speelknoppen (C2) */ Object.assign(I18N.es, {"debt.proMore": "Este segundo préstamo cuenta con Pro.", "tv.try": "Prueba:", "tv.try.stop": "Jubilarse un año más tarde", "tv.try.back": "Tu total se ha actualizado al momento. Toca otra vez para deshacerlo.", "sl.bigPro": "¿Es una hipoteca u otro préstamo? Para eso está la tarjeta {debt}.", "oth.cap": "Esta tarjeta llega hasta {max}. Para un préstamo mayor o una hipoteca, usa la tarjeta {debt}."});

/* versie 30, C4 (overdracht): bij de vraag naar spaargeld een korte geruststelling */ Object.assign(I18N.es, {"tv.h.cap": "Más o menos basta. Lo que introduces se queda en tu propio dispositivo."});

/* versie 30: Wat is er nieuw */ Object.assign(I18N.es, {"rel.30.v": "Versión 30 · diciembre de 2026", "rel.30.n1": "En la pantalla de inicio eliges tu edad. De 18 a 34 años, las preguntas miran al futuro, con importes que encajan contigo.", "rel.30.n2": "Toca un botón arriba para volver a una pregunta que ya respondiste.", "rel.30.n3": "Bajo tu resultado puedes probar enseguida qué cambia si ahorras 100 más al mes o te jubilas un año más tarde. Toca otra vez para deshacerlo.", "rel.30.n4": "Ahora puedes contar una hipoteca o un préstamo en Deudas grandes.", "rel.30.n5": "Ya no hay candados. Lo que es de Pro solo aparece cuando lo tocas.", "rel.30.n6": "En Acerca de lees la historia detrás de Button Counter, con su creador.", "rel.30.f1": "En pareja, la pensión pública a veces se contaba dos veces en el primer total.", "rel.30.f2": "La explicación de los ingresos extra a veces seguía en la pantalla Sexo.", "rel.30.f3": "Los textos en inglés se han mejorado tras la revisión de un hablante nativo."});

/* versie 30: dankwoord in Wat is er nieuw (Paul, 8 dec) */ Object.assign(I18N.es, {"rel.30.t": "Gracias a todas las personas que han ayudado a mejorar la app, y en especial a Charlotte, de <a href=\"https://orkneyoverlanders.com/\" target=\"_blank\" rel=\"noopener\">Orkney Overlanders</a>."});

/* versie 30.1 (Paul, 8 dec): speelknoppen weg, dus ook uit Wat is er nieuw */ Object.assign(I18N.es, {"rel.30.n3": "Ahora puedes contar una hipoteca o un préstamo en Deudas grandes.", "rel.30.n4": "Ya no hay candados. Lo que es de Pro solo aparece cuando lo tocas.", "rel.30.n5": "En Acerca de lees la historia detrás de Button Counter, con su creador."});

/* testversie 11 (Paul, 15 dec): twee doelgroepen (18–34 en 35+), rekenspoor, abonnement */ Object.assign(I18N.es, {"iq.a35": "35 años o más", "iq.w.q": "¿Sigues trabajando?", "iq.w1": "Sí, sigo trabajando", "iq.w2": "Ya he parado, o casi", "sp.go": "¿Cómo se calcula esta cantidad?", "sp.k": "El cálculo paso a paso", "sp.h": "Así se calcula tu cantidad", "sp.lead": "Cada cifra de abajo sale de lo que indicaste y de unas pocas hipótesis fijas. Con Cambiar lo ajustas al momento.", "sp.s1": "Lo que indicaste", "sp.s2": "Lo que entra más adelante", "sp.s3": "Cómo crece tu dinero", "sp.s4": "Año a año", "sp.s5": "Por qué {v} y no más", "sp.r.pers": "Calculas para", "sp.v.one": "ti", "sp.v.two": "los dos", "sp.r.age": "Edad", "sp.r.want": "Tu objetivo", "sp.r.cap": "Ahorros e inversiones ahora", "sp.r.inl": "Apartas al mes", "sp.r.stop": "Dejar de trabajar a los", "sp.r.end": "Calcular hasta", "sp.r.rest": "Lo que queda al final", "sp.from": "{v} desde los {a} años", "sp.until": "{v} hasta los {a} años", "sp.r.wk": "Trabajo", "sp.r.pot": "Pensiones o fondos extra", "sp.none": "Todavía nada. Añade tu pensión u otros ingresos y contarán aquí.", "sp.r.mix": "Combinación de inversión", "sp.r.ret": "Rentabilidad esperada al año", "sp.r.cost": "Costes al año", "sp.r.inf": "Inflación al año", "sp.r.tax": "Impuestos", "sp.tax.none": "No incluidos", "sp.tax.nl": "Box 3 sobre tu patrimonio", "sp.tax.pct": "{p} sobre la rentabilidad por encima de {a}", "sp.r.real": "Crecimiento al año tras costes e inflación", "sp.t4": "Con la rentabilidad media de arriba, en dinero de hoy.", "sp.ex": "El primer año, paso a paso, desde los {a} años:", "sp.e.start": "Ahorros e inversiones al principio", "sp.e.in": "Se suma: lo que apartas", "sp.e.out": "Se resta: tus gastos menos tus ingresos", "sp.e.grow": "Crecimiento, {g}", "sp.e.tax": "Impuestos", "sp.e.end": "Al final, a los {a} años", "sp.c.age": "Edad", "sp.c.flow": "Al mes, entra o sale", "sp.c.tax": "Impuestos al año", "sp.c.cap": "Patrimonio a final de año", "sp.c.stop": "parada", "sp.why": "Calculamos {n} posibles evoluciones de la bolsa, cada una con años buenos y malos distintos. {v} es la cantidad mensual más alta con la que tu dinero llega hasta los {e} años en 9 de cada 10 casos.", "sp.whyO": "Calculamos {n} posibles evoluciones de la bolsa, cada una con años buenos y malos distintos. {v} es la cantidad más alta que puedes gastar al mes desde los {s} años, con un dinero que llega hasta los {e} años en 9 de cada 10 casos.", "sp.why2": "Solo con la rentabilidad media de la tabla saldría más: {v} al mes. La diferencia es tu colchón para los años malos.", "sp.src": "Hipótesis fijas al año: acciones {eq} de media (oscilación de {eqs}), bonos {bo} ({bos}), ahorro {ca}. Todo en dinero de hoy.", "sp.err": "El cálculo paso a paso no se ha podido mostrar ahora. Inténtalo de nuevo en un momento.", "pro.pm": "{p} al mes", "tv.pro.once": "Cancela cuando quieras, mes a mes.", "tv.soft.cta": "Ver Pro · {p}"});

/* testversie 12 (Paul, 25 dec): voorproef bij elke keuze en het financieel eindrapport (Pro) */ Object.assign(I18N.es, {"tv12.hint": "Debajo de cada importe ves lo que te aporta al mes más adelante.", "rp.brand": "Button Counter", "rp.kick": "No es asesoramiento, es claridad", "rp.title": "Informe financiero", "rp.bar": "Informe de ejemplo", "rp.wm": "Ejemplo", "rp.card": "Todo calculado en un solo resumen, para guardar o imprimir", "rp.sample": "Esto es un ejemplo con cifras inventadas: Sam, 38 años. Con Pro, aquí aparece tu propio plan.", "rp.m.for": "Para", "rp.m.date": "Fecha", "rp.m.ctry": "País", "rp.h1": "Resumen", "rp.pm9": "al mes, en dinero de hoy. Sale bien en 9 de cada 10 evoluciones del mercado.", "rp.over": "Por encima de tu objetivo", "rp.short": "Por debajo de tu objetivo", "rp.succ": "Probabilidad de alcanzar tu objetivo", "rp.capStop": "Patrimonio a los {a} años (resultado medio)", "rp.v.ok": "Con este plan puedes gastar {t} al mes. Son {d} más que tu objetivo de {w}.", "rp.v.gap": "Con este plan puedes gastar {t} al mes. Son {d} menos que tu objetivo de {w}. En Y si ves qué reduce la diferencia.", "rp.v.none": "Con este plan puedes gastar {t} al mes.", "rp.h2": "Puntos de partida", "rp.l2": "Esto es lo que has introducido. Todos los importes están en dinero de hoy.", "rp.h3": "Cómo se forma tu importe mensual", "rp.l3": "Lo que aporta cada parte. Las líneas suman tu importe mensual.", "rp.tot": "Total", "rp.h4": "Supuestos", "rp.l4": "Con esto se ha calculado. Puedes cambiarlos en la app.", "rp.h5": "Rango de tu patrimonio", "rp.l5": "De {n} evoluciones posibles del mercado: una mala, una media y una buena. En dinero de hoy.", "rp.q10": "Mala (1 de 10)", "rp.q50": "Media", "rp.q90": "Buena (1 de 10)", "rp.half": "En la mitad de las evoluciones del mercado el importe mensual puede ser {v}. Este informe es más prudente y usa {t}.", "rp.h6": "Y si", "rp.l6": "Cambia una cosa y el resto sigue igual. Así ves qué decisión pesa más.", "rp.c.what": "Cambio", "rp.c.new": "Nuevo importe mensual", "rp.c.diff": "Diferencia", "rp.s.inl": "Apartar {v} más al mes", "rp.s.later": "Dejar de trabajar un año más tarde", "rp.s.early": "Dejar de trabajar un año antes", "rp.s.cap": "{v} más de ahorros", "rp.s.capless": "{v} menos de ahorros", "rp.s.long": "Calcular {n} años más", "rp.h7": "Evolución año a año", "rp.h8": "Cómo se ha calculado", "rp.disc": "Este informe no es asesoramiento financiero. Es un cálculo basado en lo que has introducido y en supuestos sobre rentabilidad, inflación e impuestos. La realidad será distinta. Comenta las decisiones importantes con un asesor.", "rp.print": "Imprimir o guardar como PDF", "rp.want": "Mi propio informe", "rp.cta.h": "Tu plan en este informe", "rp.cta.p": "Con Pro aquí aparece lo que has introducido: cada importe calculado, listo para guardar, imprimir o llevar a tu asesor."});

/* testversie 12: jaartabel uit het rekenspoor, verwijzing naar het eindrapport */ Object.assign(I18N.es, {"sp.rap.h": "Toda la evolución, año a año", "sp.rap.s": "En el Informe financiero"});

/* testversie 12: het effect van een antwoord in woorden */ Object.assign(I18N.es, {"tv12.hint": "Debajo de cada importe: lo que esa respuesta te aporta al mes más adelante. Tu elección cuenta enseguida en el importe de arriba.", "tv12.inUp": "de los cuales {v} por esta respuesta", "tv12.inDown": "esta respuesta cuesta {v}", "tv12.inZero": "esta respuesta no cambia tu importe", "tv12.more": "{v} más al mes", "tv12.less": "{v} menos al mes", "tv12.same": "sin diferencia"});

/* testversie 12, ronde 4: uitklapveld 'Wat doet dit antwoord?' */ Object.assign(I18N.es, {"xp.sum": "¿Qué hace esta respuesta?", "xp.lg.w": "Trabajar y ahorrar", "xp.lg.g": "Solo de tus ahorros", "xp.lg.a": "{sp} y tus ahorros", "xp.stop.why": "Cuanto antes dejes de trabajar, menos tiempo ahorras y más tiempo tiene que durar tu dinero.", "xp.stop.sum": "Ahorras {w} años más. Después tu dinero tiene que durar {r} años.", "xp.stop.gap": "Durante los primeros {g} años todavía no cobras tu {sp}. Esos años salen por completo de tus ahorros. Eso es lo que más baja tu importe mensual.", "xp.stop.nogap": "Tu {sp} empieza en cuanto dejas de trabajar. Tus ahorros solo la completan.", "xp.stop.up": "Frente a dejar de trabajar a los {a} años, esto suma {v} al mes.", "xp.stop.down": "Frente a dejar de trabajar a los {a} años, esto cuesta {v} al mes.", "xp.pers.why": "En pareja cobráis dos veces la {sp}. Por persona puede ser menos que estando solo.", "xp.pers.sum": "Solo: {one} al mes. En pareja: 2 × {two} = {tot} al mes.", "xp.pers.share": "En pareja, tu objetivo, tus ahorros y lo que apartas cuentan para los dos.", "xp.sex.why": "De media, las mujeres viven más que los hombres. Por eso la app usa otra edad final: tu dinero tiene que durar menos o más. No tiene nada que ver con los ingresos.", "xp.sex.sum": "La app calcula ahora hasta los {e} años. Desde que dejas de trabajar, tu dinero tiene que durar {r} años.", "xp.sex.own": "Has elegido tú una edad final: {e} años. Esta respuesta no la cambia."});

/* testversie 12, ronde 4b: uitklapveld korter */ Object.assign(I18N.es, {"xp.sex.why": "De media, las mujeres viven más que los hombres. Tu dinero tiene que durar más. No tiene nada que ver con los ingresos.", "xp.sex.sum": "La app calcula ahora hasta los {e} años.", "xp.stop.nogap": "Tu {sp} empieza en cuanto dejas de trabajar.", "xp.stop.gap": "Durante los primeros {g} años todavía no cobras tu {sp}. Salen por completo de tus ahorros. Eso es lo que más baja tu importe mensual.", "xp.pers.why": "En pareja cobráis dos veces la {sp}. Por persona puede ser menos que estando solo."});

/* testversie 12: schuld die klaar is voor je stopt */ Object.assign(I18N.es, {"debt.done": "Esta deuda queda pagada antes de que dejes de trabajar a los {a} años. Hasta entonces pagas la cuota con tus ingresos y no afecta a tu importe para más adelante."});

/* testversie 12, ronde 5: rapport als document */ Object.assign(I18N.es, {"rp.pg": "Página {n} de {m}", "rp.you": "Tu importe", "rp.life.h": "Tu línea de vida", "rp.life.l": "Así se reparte tu vida en este plan.", "rp.fan.l": "La línea es el resultado medio. La banda clara muestra cómo puede ir en años malos y buenos del mercado.", "rp.neg": "Una línea con signo menos reduce tu importe mensual, por ejemplo dejar de trabajar antes o una deuda.", "rp.read": "Todos los importes son al mes y en dinero de hoy, salvo que se indique otra cosa."});

/* testversie 12 (Paul, 26 dec): Pro-prijs terug naar live (14,99 eenmalig) */ Object.assign(I18N.es, {"tv.pro.once":"Pago único, sin suscripción.","tv.soft.cta":"Ver Pro · {p}, pago único"});
/* testversie 12 (Paul, 26 dec): Pro-knop in het voorbeeldrapport zonder prijs op de knop */ Object.assign(I18N.es, {"rp.cta.h": "Este informe, con tus cifras", "rp.cta.p": "Lo que has introducido, calculado en un solo documento. Para guardar, imprimir o llevar a tu asesor.", "rp.cta.btn": "Ver qué incluye Pro", "rp.cta.price": "{p} en un pago único, sin suscripción."});
/* versie 31 (26 dec): schuld klaar voor je stopt; Wat is er nieuw */ Object.assign(I18N.es, {"debt.done": "Esta deuda queda pagada antes de que dejes de trabajar a los {a} años. Hasta entonces pagas la cuota con tus ingresos y no afecta a tu importe para más adelante.", "rel.31.v": "Versión 31 · diciembre de 2026", "rel.31.f1": "Una deuda pagada antes de dejar de trabajar hacía que tu importe para más adelante saliera demasiado alto. Está corregido; tu resultado puede ser más bajo.", "rel.31.f2": "La palabra «fuente» junto a una cifra ahora abre la fuente."});
/* versie 32 (26 dec): testversie 12 live; Wat is er nieuw */ Object.assign(I18N.es, {"sp.why2": "Solo con la rentabilidad media saldría más: {v} al mes. La diferencia es tu colchón para los años malos.", "rel.32.v": "Versión 32 · diciembre de 2026", "rel.32.n1": "Debajo de tu cantidad ahora aparece «¿Cómo se calcula esta cantidad?». Ves paso a paso qué hacen la pensión pública, la pensión de empresa, los ahorros y los impuestos.", "rel.32.n2": "Cuando cambias una respuesta, la diferencia aparece un momento junto a tu cantidad antes de sumarse.", "rel.32.n3": "En edad de dejar de trabajar, solo o en pareja y sexo puedes abrir «¿Qué hace esta respuesta?», con una línea de vida.", "rel.32.n4": "La pantalla de inicio tiene dos grupos: de 18 a 34 años, y 35 años o más.", "rel.32.n5": "Nuevo: el Informe financiero. Ves un ejemplo; tu propio informe forma parte de Pro.", "rel.32.n6": "El Resumen es más tranquilo y el botón para instalar la app se ve mejor."});
/* versie 33 (26 dec): seizoenstint */ Object.assign(I18N.es, {"rel.33.v": "Versión 33 · diciembre de 2026", "rel.33.n1": "Durante las fiestas la app adopta un tono navideño, y el 31 de diciembre un tono de Nochevieja. Desde el 1 de enero todo vuelve a la normalidad."});
/* versie 34 (26 dec): dankwoord bovenaan in Wat is er nieuw */ Object.assign(I18N.es, {"rel.34.v": "Versión 34 · diciembre de 2026", "rel.34.sk": "Muchas gracias a", "rel.34.sn": "Richard, Lars y Jasper", "rel.34.st": "Por compartir sus comentarios. Con ello han contribuido a que todos los usuarios vean más claras sus finanzas.", "rel.34.h": "Lo que ahora es mejor", "rel.34.n1": "Debajo de tu cantidad ahora aparece «¿Cómo se calcula esta cantidad?». Ves paso a paso qué hacen la pensión pública, la pensión de empresa, los ahorros y los impuestos.", "rel.34.n2": "Cuando cambias una respuesta, la diferencia aparece un momento junto a tu cantidad antes de sumarse.", "rel.34.n3": "En edad de dejar de trabajar, solo o en pareja y sexo puedes abrir «¿Qué hace esta respuesta?», con una línea de vida.", "rel.34.n4": "La pantalla de inicio tiene dos grupos: de 18 a 34 años, y 35 años o más.", "rel.34.n5": "Nuevo: el Informe financiero. Ves un ejemplo; tu propio informe forma parte de Pro.", "rel.34.n6": "El Resumen es más tranquilo y el botón para instalar la app se ve mejor.", "rel.34.n7": "Durante las fiestas la app adopta un tono navideño, y el 31 de diciembre un tono de Nochevieja. Desde el 1 de enero todo vuelve a la normalidad."});
Object.assign(I18N.es, {"rel.34.st": "Por su contribución a que todos los usuarios vean aún más claras sus finanzas."});
/* versie 34: lijst herschreven vanuit het nut voor de gebruiker; feestdagen eruit (Paul, 26 dec) */ Object.assign(I18N.es, {"rel.34.n1": "Mira cómo se compone tu cantidad. Toca «¿Cómo se calcula esta cantidad?» debajo de tu cantidad.", "rel.34.n2": "Ve al instante qué hace una respuesta: la diferencia se suma a la vista a tu cantidad.", "rel.34.n3": "Entiende por qué importa una respuesta. Abre «¿Qué hace esta respuesta?» en edad de dejar de trabajar, solo o en pareja y sexo.", "rel.34.n4": "Empieza más rápido: elige 18–34 años o 35 años o más y recibes las preguntas que encajan contigo.", "rel.34.n5": "Toca un gráfico en el Resumen para ver qué hay detrás.", "rel.34.n6": "Comprueba las cifras tú mismo: toca «fuente» en un paso y llegas a la fuente.", "rel.34.n7": "Mira tu plan en un solo documento. El Informe financiero puedes guardarlo, imprimirlo o llevarlo a tu asesor.", "rel.34.n8": "Encuentra antes lo que importa en un Resumen más tranquilo, y pon la app en tu teléfono con el botón de arriba a la derecha."});
Object.assign(I18N.es, {"rel.34.n7": "Nuevo: el Informe financiero. Tu plan en un solo documento, para guardar, imprimir o llevar a tu asesor. Mira el ejemplo."});
Object.assign(I18N.es, {"rel.34.n7": "Nuevo: el Informe financiero. Tu plan en un solo documento, para guardar, imprimir o llevar a tu asesor."});
/* versie 35 (26 dec): plan delen met je partner naast het Financieel eindrapport; flits verholpen */ Object.assign(I18N.es, {"sh.h": "Comparte o guarda tu plan", "sh.sub": "Seguid calculando juntos, o ten tu plan como documento.", "sh.plan": "Comparte tu plan con tu pareja", "sh.link": "Comparte tu plan con tu pareja", "sh.linkS": "Copia un enlace. Tu pareja abre la app con tus cifras y puede seguir calculando. El enlace contiene tus cifras.", "sh.print": "Informe financiero", "sh.printS": "Tu plan como documento, para imprimir, guardar en PDF o compartir.", "rel.35.v": "Versión 35 · diciembre de 2026", "rel.35.n1": "Seguid calculando juntos: comparte tu plan con tu pareja mediante un enlace. Tu pareja abre la app con tus cifras y puede continuar por su cuenta.", "rel.35.n2": "¿Quieres algo para imprimir, guardar en PDF o reenviar? Para eso está el Informe financiero: tu plan como documento.", "rel.35.f1": "Tras las preguntas básicas, el Resumen aparecía un instante al pasar a afinar tu resultado. Ya está corregido."});
/* versie 34, samengevoegd (Paul, 26 dec): kort en vanuit het voordeel voor de gebruiker */ Object.assign(I18N.es, {"rel.34.n1": "Mira paso a paso cómo se compone tu cantidad.", "rel.34.n2": "Ve al instante qué hace cada respuesta con tu cantidad.", "rel.34.n3": "Entiende por qué importa una respuesta, con una explicación en la pregunta.", "rel.34.n4": "Empieza más rápido, con preguntas que encajan con tu edad.", "rel.34.n5": "Toca un gráfico para ver qué hay detrás.", "rel.34.n6": "Comprueba las cifras tú mismo: toca «fuente».", "rel.34.n7": "Seguid calculando juntos: comparte tu plan con tu pareja mediante un enlace.", "rel.34.n8": "Llévate tu plan como Informe financiero: imprímelo, guárdalo en PDF o compártelo.", "rel.34.n9": "Encuentra antes lo que importa en un Resumen más tranquilo.", "rel.34.f1": "Tu cantidad es la misma al recargar y para tu pareja mediante el enlace.", "rel.34.f2": "Tras las preguntas básicas pasas sin saltos a afinar tu resultado."});
/* Paul, 26 dec: herstelde fouten heten in Wat is er nieuw alleen bugfixes */ Object.assign(I18N.es, {"rel.bug": "Además: corrección de errores."});
/* 1 januari 2027: wat er nog af gaat, in Hoe komt dit bedrag tot stand */ Object.assign(I18N.es, {"le.vanaf": "{v} desde los {a}", "le.tot": "{v} hasta los {a}", "le.klaar": "{v}, terminado a los {a}", "le.opje": "{v} a los {a}", "le.inbud": "{v} hasta los {a}, dentro de tu presupuesto mensual", "le.huis": "Hipoteca", "le.lening": "Préstamo", "le.eraf": "Lo que aún sale"});
/* 1 januari 2027: de uitleg bij de rekenkeuze klopt weer met de vaste uitkomst */ Object.assign(I18N.es, {"w.autoPicked": "la que usa la app", "pf.autoOp": "La app calcula ahora con {pf}: con tus datos, esa cartera da el importe más alto que funciona en 9 de cada 10 casos. La probabilidad de alcanzar tu objetivo es entonces {p}. Otra cartera puede dar más probabilidad para un objetivo alto, con más altibajos. Es una opción de cálculo y no un consejo de inversión. Puedes elegir tú otra cartera."});
