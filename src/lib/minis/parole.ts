import { costoParole, P } from '../engine';
import { T, usd, fecha, aviso, leido, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Parole humanitaire : I-131 + frais de parole H.R. 1 + permis de travail. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Costo total de un parole humanitario', 'Total cost of humanitarian parole'),
  cta: T(l, 'Ver el costo del permiso de trabajo por categoría', 'See the work permit fee by category'),
  ensuite: { texte: T(l, 'Presente el formulario I-131 con su tarifa; la tarifa de parole se paga al entrar, si el parole se concede.', 'File Form I-131 with its fee; the parole fee is paid on entry, if parole is granted.') },
  inputs: [
    { id: 'via', label: T(l, '¿Cómo presenta el formulario I-131?', 'How do you file Form I-131?'), def: 0, choisir: T(l, 'Elija en papel o en línea', 'Choose paper or online'), options: [{ value: '1', label: T(l, 'En papel', 'On paper') }, { value: '2', label: T(l, 'En línea', 'Online') }] },
    { id: 'ead', label: T(l, '¿Pedirá también el permiso de trabajo?', 'Will you also apply for a work permit?'), def: 0, choisir: T(l, 'Responda sí o no', 'Answer yes or no'), options: siNo(l) },
  ],
  run: (v) => {
    const c = costoParole(v.via === 2, v.ead === 1);
    return {
      head: [T(l, 'Total para una persona', 'Total for one person'), usd(c.total, l)],
      alert: T(l, 'La tarifa de parole se paga solo si el parole se concede, al entrar; no admite exención.', 'The parole fee is paid only if parole is granted, on entry; it cannot be waived.'),
      rows: [
        [T(l, 'Formulario I-131 (USCIS)', 'Form I-131 (USCIS)'), usd(c.i131, l)],
        [T(l, 'Tarifa de parole de la ley H.R. 1', 'H.R. 1 parole fee'), usd(c.parole, l)],
        [T(l, 'Primer permiso de trabajo, código (c)(11)', 'First work permit, code (c)(11)'), usd(c.ead, l)],
      ],
      ensuite: { texte: T(l, 'Presente el formulario I-131 con su tarifa; la tarifa de parole no se paga ahora, sino al entrar, si el parole se concede.', 'File Form I-131 with its fee; the parole fee is not paid now but on entry, if parole is granted.') },
      note: aviso(l),
      details: T(l, `Tarifas vigentes desde el ${fecha(P.fy['2027'].desde, l)}. El permiso de trabajo se pide aparte, con el formulario I-765, después de la aprobación. La tarifa de parole se cobra en cada entrada, salvo que el oficial de CBP determine que usted califica para una excepción.`, `Fees in force since ${fecha(P.fy['2027'].desde, l)}. The work permit is requested separately, on Form I-765, after approval. The parole fee is charged on each entry, unless the CBP officer determines that you qualify for an exception.`),
      sources: leido(l, T(l, 'Formulario G-1055 de USCIS, edición 11/30/26 (páginas 42 a 45 y anexo C), releída el 10 de diciembre de 2026; avisos 2026-20185 y 2026-20187 del Federal Register', 'USCIS Form G-1055, edition 11/30/26 (pages 42 to 45 and Appendix C), re-read on December 10, 2026; Federal Register notices 2026-20185 and 2026-20187')),
    };
  },
});
