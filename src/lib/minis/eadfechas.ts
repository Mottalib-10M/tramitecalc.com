import { relojAsilo, prorrogaEad, P } from '../engine';
import { T, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, siNo, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** I-765 : horloge de l'asile (150 / 180 jours) ou renouvellement (fenêtre de dépôt, prolongation automatique). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Las fechas de su formulario I-765', 'The dates for your Form I-765'),
  cta: T(l, 'Calcular cuánto cuesta el permiso', 'Work out what the permit costs'),
  ensuite: { texte: T(l, 'Presente el formulario I-765 en la fecha que da el cálculo.', 'File Form I-765 on the date the calculation gives.'), lien: [T(l, 'Formulario I-765 en USCIS →', 'Form I-765 at USCIS →'), P.sources.i765.url] },
  inputs: [
    { id: 'caso', label: T(l, '¿Qué va a presentar?', 'What are you filing?'), def: 0, choisir: T(l, 'Elija su caso', 'Choose your case'), options: [{ value: '1', label: T(l, 'Primer permiso por asilo', 'First permit, asylum') }, { value: '2', label: T(l, 'Renovación', 'Renewal') }] },
    ...fechaCampos(l, 'as', T(l, 'en que USCIS recibió su asilo', 'USCIS received your asylum form'), EX.i589, [2016, 2027], { showIf: (v) => v.caso === 1 }),
    ...fechaCampos(l, 'fin', T(l, 'en que vence su permiso', 'your permit expires'), EX.eadFin, [2024, 2031], { showIf: (v) => v.caso === 2 }),
    { id: 'antes', label: T(l, `¿Presentó la renovación antes del ${fecha(P.ead.autoExtFin, l)}?`, `Did you file the renewal before ${fecha(P.ead.autoExtFin, l)}?`), def: 0, choisir: T(l, 'Responda sí o no', 'Answer yes or no'), options: siNo(l), showIf: (v) => v.caso === 2 },
  ],
  run: (v) => {
    if (v.caso === 1) {
      const as = isoDe(v, 'as'); if (!as) return fechaMala(l);
      const r = relojAsilo(as);
      return {
        head: [T(l, 'Puede presentar el I-765 desde el', 'You may file Form I-765 from'), fecha(r.presentar, l)],
        rows: [[T(l, 'USCIS no puede emitir el permiso antes del', 'USCIS cannot issue the permit before'), fecha(r.emitir, l)], [T(l, 'Plazo de USCIS para decidir', 'Time USCIS has to decide'), T(l, `${P.asilo.uscisDias} días`, `${P.asilo.uscisDias} days`)]],
        ensuite: { texte: T(l, `Presente el formulario I-765 desde el ${fecha(r.presentar, l)}, no antes.`, `File Form I-765 from ${fecha(r.presentar, l)}, not earlier.`), lien: [T(l, 'Formulario I-765 en USCIS →', 'Form I-765 at USCIS →'), P.sources.i765.url] },
        note: aviso(l),
        details: T(l, `Son ${P.asilo.eadDias} y ${P.asilo.eadMinDias} días desde que USCIS recibió un asilo completo. Los retrasos que usted pida o cause no cuentan.`, `That is ${P.asilo.eadDias} and ${P.asilo.eadMinDias} days from the day USCIS received a complete asylum application. Delays you request or cause do not count.`),
        sources: leido(l, T(l, 'Reglamento 8 CFR 208.7(a)(1) y (a)(2)', 'Regulation 8 CFR 208.7(a)(1) and (a)(2)')),
      };
    }
    const fin = isoDe(v, 'fin'); if (!fin) return fechaMala(l);
    const p = prorrogaEad(v.antes === 1 ? '2025-01-01' : P.ead.autoExtFin, fin);
    return {
      verdict: false,
      reponse: p.si ? T(l, `Sí, su permiso sigue valiendo hasta el ${fecha(p.hasta!, l)} como máximo`, `Yes, your permit stays valid until ${fecha(p.hasta!, l)} at most`) : T(l, 'No: su permiso vence en la fecha de la tarjeta', 'No: your permit ends on the card date'),
      head: [T(l, 'Vencimiento impreso en su tarjeta', 'Expiry printed on your card'), fecha(fin, l)],
      alert: p.si ? undefined : T(l, 'Sin prórroga automática, no puede trabajar entre el vencimiento y la nueva tarjeta.', 'With no automatic extension, you cannot work between the expiry and the new card.'),
      rows: [[T(l, 'USCIS acepta la renovación desde el', 'USCIS accepts the renewal from'), fecha(p.renovarDesde, l)], [T(l, 'USCIS recomienda presentarla antes del', 'USCIS recommends filing before'), fecha(p.renovarAntes, l)]],
      ensuite: { texte: T(l, `Presente la renovación desde el ${fecha(p.renovarDesde, l)}; USCIS recomienda hacerlo antes del ${fecha(p.renovarAntes, l)}.`, `File the renewal from ${fecha(p.renovarDesde, l)}; USCIS recommends doing so before ${fecha(p.renovarAntes, l)}.`), lien: [T(l, 'Formulario I-765 en USCIS →', 'Form I-765 at USCIS →'), P.sources.i765.url] },
      note: aviso(l),
      details: T(l, `La prórroga de hasta ${P.ead.autoExtDias} días solo existe para renovaciones presentadas antes del ${fecha(P.ead.autoExtFin, l)} y en las categorías que la tenían. Para el TPS, la prórroga depende del aviso del Federal Register de cada país.`, `The extension of up to ${P.ead.autoExtDias} days exists only for renewals filed before ${fecha(P.ead.autoExtFin, l)}, in the categories that had it. For TPS, any extension depends on each country's Federal Register notice.`),
      sources: leido(l, T(l, 'Reglamento 8 CFR 274a.13(d) y (e); regla final 2026-20955 del 14 de octubre de 2026; página del formulario I-765 de USCIS', 'Regulation 8 CFR 274a.13(d) and (e); final rule 2026-20955 of October 14, 2026; USCIS Form I-765 page')),
    };
  },
});
