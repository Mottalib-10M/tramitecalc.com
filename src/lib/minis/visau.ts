import { visaU, P } from '../engine';
import { T, usd, num, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Visa U : durée maximale du statut et date des 3 ans de présence, frais. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Hasta cuándo dura su visa U', 'How long your U visa lasts'),
  cta: T(l, 'Ver el costo del permiso de trabajo', 'See the work permit fee'),
  ensuite: { texte: T(l, 'Tras los años de presencia continua con visa U, puede pedir la residencia (green card).', 'After the years of continuous presence in U status, you can apply for a green card.') },
  exemple: () => T(l, 'Ejemplo: visa U aprobada el 10 de marzo de 2026', 'Example: U visa approved on March 10, 2026'),
  inputs: fechaCampos(l, 'ap', T(l, 'de aprobación de la visa U', 'your U visa was approved'), EX.visaU, [2016, 2027]),
  run: (v) => {
    const ap = isoDe(v, 'ap'); if (!ap) return fechaMala(l);
    const r = visaU(ap), u = P.visaU;
    return {
      head: [T(l, 'Su estatus U dura, como máximo, hasta el', 'Your U status lasts, at most, until'), fecha(r.fin, l)],
      rows: [
        [T(l, `Cumple ${u.presenciaAnios} años de presencia continua el`, `You reach ${u.presenciaAnios} years of continuous presence on`), fecha(r.ajusteDesde, l)],
        [T(l, 'Formulario I-918 y suplementos', 'Form I-918 and supplements'), usd(u.i918, l)],
        [T(l, 'Permiso de trabajo con visa U', 'Work permit with a U visa'), usd(u.eadInicial, l)],
        [T(l, 'Visas U principales por año fiscal', 'Principal U visas per fiscal year'), num(u.tope, l)],
      ],
      ensuite: { texte: T(l, `Desde el ${fecha(r.ajusteDesde, l)} puede pedir la residencia (green card), si su presencia fue continua y cumple las demás condiciones.`, `From ${fecha(r.ajusteDesde, l)} you can apply for a green card, if your presence was continuous and you meet the other conditions.`) },
      note: aviso(l),
      details: T(l, `La presencia continua se rompe con una ausencia de más de ${u.ausenciaUnaDias} días seguidos o de más de ${u.ausenciaTotalDias} días en total, salvo certificación de la agencia que firmó su suplemento B. Cuando el tope anual se agota, las solicitudes aprobables pasan a una lista de espera por fecha de presentación.`, `Continuous presence is broken by a single absence of more than ${u.ausenciaUnaDias} days or absences totalling more than ${u.ausenciaTotalDias} days, unless the agency that signed your Supplement B certifies it. Once the yearly cap is used up, approvable petitions go on a waiting list by filing date.`),
      sources: leido(l, T(l, 'Reglamentos 8 CFR 214.14(d) y (g) y 8 CFR 245.24; formulario G-1055 de USCIS, edición 11/30/26, releída el 10 de diciembre de 2026', 'Regulations 8 CFR 214.14(d) and (g) and 8 CFR 245.24; USCIS Form G-1055, edition 11/30/26, re-read on December 10, 2026')),
    };
  },
});
