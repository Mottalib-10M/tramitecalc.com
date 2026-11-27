import { h2a, P } from '../engine';
import { T, num, usd, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** H-2A : garantie des trois quarts et remboursement du voyage à mi-contrat. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Lo que el patrón le debe con visa H-2A', 'What the employer owes you on an H-2A visa'),
  cta: T(l, 'Ver cuánto tiempo puede quedarse con H-2', 'See how long you can stay on H-2'),
  ensuite: { texte: T(l, 'A la mitad del contrato, pida al patrón el reembolso de su viaje de ida.', 'At the contract halfway point, ask the employer to reimburse your trip there.') },
  exemple: (v) => T(l, `Ejemplo: contrato de ${v.sem} semanas, ${v.dias} días por semana, ${v.horas} horas por día`, `Example: a ${v.sem}-week contract, ${v.dias} days a week, ${v.horas} hours a day`),
  inputs: [
    { id: 'sem', label: T(l, 'Semanas del contrato', 'Weeks in the contract'), def: EX.semanasContrato, max: 52 },
    { id: 'dias', label: T(l, 'Días de trabajo por semana', 'Workdays per week'), def: EX.diasSemana, max: 7 },
    { id: 'horas', label: T(l, 'Horas por día en la oferta', 'Hours per day in the job order'), def: EX.horasDia, max: 16 },
    { id: 'viaje', label: T(l, 'Lo que gastó en el viaje de ida', 'What you spent on the trip there'), def: EX.viaje, unit: '$', max: 20000 },
    ...fechaCampos(l, 'in', T(l, 'en que empieza el trabajo', 'work starts'), EX.h2aInicio, [2024, 2029], { avance: true }),
  ],
  run: (v) => {
    const ini = isoDe(v, 'in'); if (!ini) return fechaMala(l);
    const r = h2a(ini, v.sem, v.dias, v.horas);
    return {
      head: [T(l, 'Horas que el patrón debe ofrecerle, como mínimo', 'Hours the employer must offer you, at least'), num(r.horasGarantizadas, l)],
      rows: [
        [T(l, 'Horas del contrato completo', 'Hours in the full contract'), num(r.horasOfrecidas, l)],
        [T(l, 'Mitad del contrato: le deben el viaje de ida desde el', 'Halfway point: the trip there is owed from'), fecha(r.mitad, l)],
        [T(l, 'Viaje de ida a reembolsar', 'Trip there to be reimbursed'), usd(v.viaje, l)],
        [T(l, 'Fin del contrato', 'End of the contract'), fecha(r.fin, l)],
      ],
      ensuite: { texte: T(l, `Desde el ${fecha(r.mitad, l)}, pida al patrón el reembolso de su viaje de ida.`, `From ${fecha(r.mitad, l)}, ask the employer to reimburse your trip there.`) },
      note: aviso(l),
      details: T(l, `La garantía es de tres cuartas partes de los días de trabajo del contrato, sin contar su día de descanso semanal ni los feriados federales: aquí se cuentan los días por semana que usted indica. Si le ofrecen menos horas, el patrón paga la diferencia. No se cuentan las horas que usted rechazó. El costo razonable del viaje y la comida de camino se reembolsa al completar el ${P.h2.transporte * 100} % del contrato.`, `The guarantee is three-fourths of the contract's workdays, not counting your weekly day of rest or federal holidays: here we count the days per week you enter. If fewer hours are offered, the employer pays the difference. Hours you turned down do not count. The reasonable cost of the trip and meals on the way is reimbursed once you complete ${P.h2.transporte * 100}% of the contract.`),
      sources: leido(l, T(l, 'Reglamento 20 CFR 655.122(h) e (i)', 'Regulation 20 CFR 655.122(h) and (i)')),
    };
  },
});
