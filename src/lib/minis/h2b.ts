import { h2Estancia, P } from '../engine';
import { T, num, fecha, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** H-2B : mois restants avant le maximum de 3 ans, et 60 jours hors des États-Unis. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Cuánto tiempo le queda con visa H-2B', 'How much time you have left on an H-2B visa'),
  cta: T(l, 'Ver lo que debe pagar el patrón con H-2A', 'See what an H-2A employer owes'),
  ensuite: { texte: T(l, 'Antes de aceptar una oferta H-2B, compare su duración con los meses que le quedan.', 'Before you accept an H-2B offer, compare its length with the months you have left.') },
  exemple: (v) => T(l, `Ejemplo: ${v.meses} meses ya pasados en Estados Unidos con visas H-2`, `Example: ${v.meses} months already spent in the United States on H-2 visas`),
  inputs: [{ id: 'meses', label: T(l, 'Meses seguidos que lleva con visas H-2A o H-2B', 'Months in a row you have held H-2A or H-2B status'), def: EX.mesesH2, max: 60, help: T(l, `Si estuvo fuera ${P.h2.fueraDias} días seguidos o más, empiece la cuenta después.`, `If you were out for ${P.h2.fueraDias} days in a row or more, start counting after that.`) }],
  run: (v) => {
    const r = h2Estancia(v.meses), h = P.h2;
    return {
      head: [T(l, 'Meses que le quedan antes del máximo', 'Months left before the maximum'), num(r.quedan, l)],
      alert: r.agotado ? T(l, `Llegó al máximo: necesita ${r.fueraDias} días seguidos fuera de Estados Unidos antes de una nueva visa H-2.`, `You have reached the maximum: you need ${r.fueraDias} days in a row outside the United States before a new H-2 visa.`) : undefined,
      rows: [
        [T(l, 'Máximo de estancia con visas H-2', 'Maximum stay on H-2 visas'), T(l, `${r.max} meses`, `${r.max} months`)],
        [T(l, 'Días seguidos fuera para reiniciar la cuenta', 'Days in a row abroad to reset the count'), num(r.fueraDias, l)],
        [T(l, 'Visas H-2B por año fiscal', 'H-2B visas per fiscal year'), num(h.h2bTope, l)],
        [T(l, 'Cupo de octubre a marzo de 2027: agotado el', 'October to March 2027 cap: reached on'), fecha(h.h2bAlcanzado, l)],
      ],
      ensuite: { texte: r.agotado ? T(l, `Antes de una nueva visa H-2, pase ${r.fueraDias} días seguidos fuera de Estados Unidos.`, `Before a new H-2 visa, spend ${r.fueraDias} days in a row outside the United States.`) : T(l, `Antes de aceptar una oferta H-2B, compare su duración con los ${num(r.quedan, l)} meses que le quedan.`, `Before you accept an H-2B offer, compare its length with the ${num(r.quedan, l)} months you have left.`) },
      note: aviso(l),
      details: T(l, `El cupo anual se reparte en dos mitades de ${num(h.h2bMitad, l)}: trabajos que empiezan del 1 de octubre al 31 de marzo y del 1 de abril al 30 de septiembre. El patrón reembolsa el viaje de ida al completar el ${h.transporte * 100} % del periodo y garantiza tres cuartas partes de las horas por periodos de ${h.h2bPeriodoSemanas} semanas.`, `The yearly cap is split into two halves of ${num(h.h2bMitad, l)}: jobs starting October 1 to March 31 and April 1 to September 30. The employer reimburses the trip there once you complete ${h.transporte * 100}% of the period and guarantees three-fourths of the hours over ${h.h2bPeriodoSemanas}-week periods.`),
      sources: leido(l, T(l, `Reglamentos 8 CFR 214.2(h)(6)(vii) y 20 CFR 655.20(f) y (j); página de USCIS sobre el cupo H-2B, revisada el ${fecha(h.h2bPagina, l)}`, `Regulations 8 CFR 214.2(h)(6)(vii) and 20 CFR 655.20(f) and (j); USCIS H-2B cap page, reviewed on ${fecha(h.h2bPagina, l)}`)),
    };
  },
});
