import { bancarrota, ESTADOS, P } from '../engine';
import { T, usd, fecha, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const NOMBRES: Record<string, string> = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', PR: 'Puerto Rico' };
const n = (e: string) => String(ESTADOS.indexOf(e as (typeof ESTADOS)[number]) + 1);
/** Faillite : 1re étape du means test (revenu contre la médiane de l'État) et frais de dépôt. */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Capítulo 7 o capítulo 13? El primer filtro y la tarifa', 'Chapter 7 or chapter 13? The first filter and the fee'),
  cta: T(l, 'Ver todos los trámites', 'See all filings'),
  ensuite: { texte: T(l, 'Antes de presentar, confirme la mediana de su estado en la tabla oficial.', 'Before filing, confirm your state’s median in the official table.'), lien: [T(l, 'Tabla oficial del U.S. Trustee →', 'Official U.S. Trustee table →'), P.sources.ustTabla.url] },
  exemple: (v) => T(l, `Ejemplo: hogar de ${v.hogar} personas con ${usd(v.ing, l)} de ingreso al mes`, `Example: a household of ${v.hogar} with ${usd(v.ing, l)} of income a month`),
  inputs: [
    { id: 'st', label: T(l, 'Estado donde vive', 'State where you live'), def: 0, choisir: T(l, 'Elija su estado', 'Choose your state'), rapides: [n(EX.estado), n('CA'), n('FL'), n('NY')], remember: 'tramitecalc-estado', options: ESTADOS.map((e, i) => ({ value: String(i + 1), label: NOMBRES[e] })) },
    { id: 'hogar', label: T(l, 'Personas en su hogar', 'People in your household'), def: EX.hogar, max: 15 },
    { id: 'ing', label: T(l, `Ingreso mensual promedio, de todas las fuentes, en los últimos ${P.bancarrota.mesesIngreso} meses`, `Average monthly income, from all sources, over the last ${P.bancarrota.mesesIngreso} months`), def: EX.ingresoMes, unit: '$', max: 100000, help: T(l, 'Sume el ingreso de su cónyuge si viven juntos. No cuente los beneficios del Seguro Social.', 'Add your spouse’s income if you live together. Leave out Social Security benefits.') },
  ],
  run: (v) => {
    const e = ESTADOS[v.st - 1]; const r = bancarrota(e, v.hogar, v.ing), b = P.bancarrota;
    return {
      verdict: true,
      // Testeurs du 26/11 : « pasa el primer filtro » ne répondait pas à « ¿puedo? ». 707(b)(7) : sous la médiane, pas de présomption d'abus.
      reponse: r.bajo ? T(l, 'Sí: por su ingreso puede pedir el capítulo 7', 'Yes: your income allows you to file chapter 7') : T(l, 'Por su ingreso, el capítulo 7 no es seguro: falta la segunda parte de la prueba', 'Your income does not settle chapter 7: the second part of the test applies'),
      head: [T(l, 'Su ingreso frente a la mediana de su estado', 'Your income against your state median'), r.bajo ? T(l, 'por debajo', 'below') : T(l, 'por encima', 'above')],
      alert: T(l, 'Las tarifas de abajo son solo las del tribunal: no incluyen la asesoría de crédito obligatoria antes de presentar, el curso de finanzas personales después (capítulo 7), ni el abogado si lo contrata.', 'The fees below are only the court’s: they do not include the required credit counseling before filing, the personal finance course afterwards (chapter 7), or an attorney if you hire one.'),
      rows: [
        [T(l, 'Su ingreso anualizado', 'Your annualized income'), usd(r.anual, l)],
        [T(l, `Mediana de ${NOMBRES[e]} para su hogar`, `${NOMBRES[e]} median for your household`), usd(r.mediana, l)],
        [T(l, 'Tarifa del tribunal, capítulo 7 (puede pagarse a plazos)', 'Court fee, chapter 7 (can be paid in installments)'), usd(r.cap7, l)],
        [T(l, 'Tarifa del tribunal, capítulo 13 (plan de pagos)', 'Court fee, chapter 13 (repayment plan)'), usd(r.cap13, l)],
      ],
      ensuite: { texte: T(l, `Antes de presentar, confirme la mediana de su estado en la tabla oficial y reciba la asesoría de crédito de una agencia aprobada, en los ${b.consejeriaDias} días anteriores.`, `Before filing, confirm your state’s median in the official table and get credit counseling from an approved agency within the ${b.consejeriaDias} days before.`), lien: [T(l, 'Tabla oficial del U.S. Trustee →', 'Official U.S. Trustee table →'), P.sources.ustTabla.url] },
      note: T(l, 'Cálculo con las tablas publicadas, no asesoría legal. Otras condiciones de la ley también cuentan: para su caso, un abogado de bancarrota o una oficina de ayuda legal.', 'A calculation from the published tables, not legal advice. Other conditions in the law also count: for your case, a bankruptcy attorney or a legal aid office.'),
      details: T(l, `Mediana aplicable a los casos presentados desde el ${fecha(b.medianaDesde, l)}; confirme la cifra de su estado en la tabla oficial antes de presentar. Por encima de la mediana, el formulario oficial resta gastos permitidos antes de decidir; un resultado alto orienta hacia el capítulo 13. La tarifa del capítulo 7 puede pagarse a plazos o quedar exenta si su ingreso es menor al ${b.exencionPobreza * 100} % de la línea federal de pobreza.`, `Median applying to cases filed on or after ${fecha(b.medianaDesde, l)}; confirm your state’s figure in the official table before filing. Above the median, the official form deducts allowed expenses before deciding; a high result points to chapter 13. The chapter 7 fee can be paid in installments, or waived if your income is below ${b.exencionPobreza * 100}% of the federal poverty line.`),
      sources: leido(l, T(l, 'Tabla de ingreso mediano del U.S. Trustee Program; tabla de tarifas de los tribunales de bancarrota, vigente desde el 1 de diciembre de 2023; 11 U.S.C. 109(h) y 727(a)(11)', 'U.S. Trustee Program median income table; Bankruptcy Court Miscellaneous Fee Schedule, effective December 1, 2023; 11 U.S.C. 109(h) and 727(a)(11)')),
    };
  },
});
