import { plazoAsilo, costoAsilo, P } from '../engine';
import { T, usd, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Asile : dernier jour du délai d'un an et coût selon les années d'attente. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Su último día para pedir asilo y lo que cuesta', 'Your last day to file for asylum and what it costs'),
  cta: T(l, 'Ver cuándo puede pedir el permiso de trabajo', 'See when you can file for a work permit'),
  exemple: () => T(l, 'Ejemplo: María llegó el 12 de enero de 2026', 'Example: María arrived on January 12, 2026'),
  inputs: [...fechaCampos(l, 'll', T(l, 'de su última llegada', 'of your last arrival'), EX.llegada, [2016, 2027]),
    { id: 'anios', label: T(l, 'Años completos que su asilo lleva pendiente', 'Full years your asylum case has been pending'), def: 0, max: 15, help: T(l, 'Si aún no lo presenta, deje 0.', 'If you have not filed yet, leave 0.') }],
  run: (v) => {
    const ll = isoDe(v, 'll'); if (!ll) return fechaMala(l);
    const p = plazoAsilo(ll), c = costoAsilo(v.anios);
    return {
      head: [T(l, 'Último día para presentar el asilo', 'Last day to file for asylum'), fecha(p.limite, l)],
      alert: p.trasladado ? T(l, `El aniversario (${fecha(p.aniversario, l)}) no es día hábil: el plazo pasa al siguiente día hábil.`, `The anniversary (${fecha(p.aniversario, l)}) is not a business day: the deadline moves to the next business day.`) : undefined,
      rows: [
        [T(l, 'Tarifa al presentar el formulario I-589', 'Fee when you file Form I-589'), usd(c.inicial, l)],
        [T(l, `Tarifa anual de asilo (${usd(c.anual, l)} por año pendiente)`, `Annual asylum fee (${usd(c.anual, l)} per pending year)`), usd(c.anuales, l)],
        [T(l, 'Total pagado hasta hoy', 'Total paid so far'), usd(c.total, l)],
      ],
      note: aviso(l),
      details: T(l, `El plazo se cuenta desde su última llegada. La tarifa anual la pide USCIS por aviso y se paga en línea en ${P.asilo.aafPagoDias} días. Ninguna de las dos tarifas admite exención. Los miembros de la clase Ms. L. no las pagan desde el ${fecha(P.msL, l)}.`, `The year runs from your last arrival. USCIS bills the annual fee by notice, payable online within ${P.asilo.aafPagoDias} days. Neither fee can be waived. Ms. L. class members have not owed them since ${fecha(P.msL, l)}.`),
      sources: leido(l, T(l, 'Reglamento 8 CFR 208.4(a)(2); formulario G-1055 de USCIS (edición 11/19/26); aviso 91 FR 62540', 'Regulation 8 CFR 208.4(a)(2); USCIS Form G-1055 (edition 11/19/26); notice 91 FR 62540')),
    };
  },
});
