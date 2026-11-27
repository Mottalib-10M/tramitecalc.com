import { dvCumple, P } from '../engine';
import { T, usd, aviso, leido, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Loterie DV : exigences personnelles du règlement (études ou expérience, passeport) et frais. */
export default (l: L): MiniSpec => ({
  title: T(l, '¿Cumple los requisitos de la lotería de visas?', 'Do you meet the visa lottery requirements?'),
  cta: T(l, 'Ver todos los trámites', 'See all filings'),
  ensuite: { texte: T(l, 'Inscríbase solo en el sitio oficial del Departamento de Estado, una sola vez.', 'Enter only on the official State Department website, only once.') },
  inputs: [
    { id: 'est', label: T(l, '¿Terminó la secundaria (12 años de estudios) o su equivalente?', 'Did you finish high school (12 years of schooling) or the equivalent?'), def: 0, choisir: T(l, 'Responda sobre sus estudios', 'Answer about your schooling'), options: siNo(l) },
    { id: 'exp', label: T(l, `¿Tiene ${P.dv.expAnios} años de experiencia, en los últimos ${P.dv.enAnios}, en un oficio que exige ${P.dv.expAnios} años de formación?`, `Do you have ${P.dv.expAnios} years of experience, within the last ${P.dv.enAnios}, in a job that needs ${P.dv.expAnios} years of training?`), def: 0, choisir: T(l, 'Responda sobre su experiencia', 'Answer about your experience'), options: siNo(l), showIf: (v) => v.est === 2 },
    { id: 'pas', label: T(l, '¿Tiene un pasaporte válido y sin vencer?', 'Do you hold a valid, unexpired passport?'), def: 0, choisir: T(l, 'Responda sobre su pasaporte', 'Answer about your passport'), options: siNo(l) },
  ],
  run: (v) => {
    const r = dvCumple(v.est === 1, v.exp === 1, v.pas === 1);
    return {
      reponse: r.cumple ? T(l, 'Sí, cumple los requisitos personales', 'Yes, you meet the personal requirements') : !r.formacion ? T(l, 'No: faltan los estudios o la experiencia', 'No: schooling or experience is missing') : T(l, 'No: falta el pasaporte válido', 'No: a valid passport is missing'),
      head: [T(l, 'Tarifa de inscripción', 'Registration fee'), usd(P.dv.registro, l)],
      alert: T(l, 'Falta comprobar su país de nacimiento: la lista de países admitidos cambia cada año y está en las instrucciones oficiales del Departamento de Estado.', 'Your country of birth still has to be checked: the list of eligible countries changes every year and is in the official State Department instructions.'),
      rows: [
        [T(l, 'Tarifa de la visa, solo si sale seleccionado', 'Visa fee, only if you are selected'), usd(P.dv.visa, l)],
        [T(l, 'Inscripciones por persona y por año', 'Entries per person per year'), T(l, 'Una sola', 'Only one')],
      ],
      ensuite: { texte: T(l, 'Inscríbase solo en el sitio oficial del Departamento de Estado, durante el periodo que anuncia cada año, y una sola vez.', 'Enter only on the official State Department website, during the period it announces each year, and only once.') },
      note: aviso(l),
      details: T(l, `La inscripción se hace solo en el sitio oficial del Departamento de Estado, durante un periodo de al menos ${P.dv.periodoMinDias} días que el Departamento anuncia cada año. Nadie puede aumentar sus posibilidades a cambio de dinero. Más de una inscripción las anula todas.`, `You register only on the official State Department website, during a period of at least ${P.dv.periodoMinDias} days that the Department announces each year. Nobody can raise your chances for money. More than one entry voids them all.`),
      sources: leido(l, T(l, 'Reglamentos 22 CFR 42.33 y 22 CFR 22.1 (punto 33); regla final 2026-04737 sobre el pasaporte', 'Regulations 22 CFR 42.33 and 22 CFR 22.1 (item 33); final rule 2026-04737 on the passport')),
    };
  },
});
