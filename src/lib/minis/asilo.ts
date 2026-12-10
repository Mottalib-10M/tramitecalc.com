import { plazoAsilo, costoAsilo, P } from '../engine';
import { T, usd, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Asile : dernier jour du délai d'un an et coût selon les années d'attente. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Su último día para pedir asilo y lo que cuesta', 'Your last day to file for asylum and what it costs'),
  cta: T(l, 'Ver cuándo puede pedir el permiso de trabajo', 'See when you can file for a work permit'),
  ensuite: { texte: T(l, 'Presente el formulario I-589 dentro del año que sigue a su última llegada.', 'File Form I-589 within one year of your last arrival.'), lien: [T(l, 'Formulario I-589 en USCIS →', 'Form I-589 at USCIS →'), P.sources.i589.url] },
  exemple: () => T(l, 'Ejemplo: María llegó el 12 de enero de 2026', 'Example: María arrived on January 12, 2026'),
  inputs: [...fechaCampos(l, 'll', T(l, 'de su última llegada', 'of your last arrival'), EX.llegada, [2016, 2027]),
    { id: 'anios', label: T(l, '¿Cuántos años completos lleva su asilo esperando respuesta?', 'How many full years has your asylum case been waiting for a decision?'), def: 0, max: 15, help: T(l, 'Si aún no lo presenta, deje 0.', 'If you have not filed yet, leave 0.') }],
  run: (v) => {
    const ll = isoDe(v, 'll'); if (!ll) return fechaMala(l);
    const p = plazoAsilo(ll), c = costoAsilo(v.anios);
    return {
      head: [T(l, 'Último día para presentar el asilo', 'Last day to file for asylum'), fecha(p.limite, l)],
      alert: p.trasladado ? T(l, `Un año después de su llegada cae el ${fecha(p.aniversario, l)}, que es fin de semana o feriado federal: su plazo pasa al ${fecha(p.limite, l)}.`, `One year after your arrival is ${fecha(p.aniversario, l)}, a weekend day or federal holiday: your deadline moves to ${fecha(p.limite, l)}.`) : undefined,
      rows: [
        [T(l, 'Tarifa al pedir asilo (formulario I-589)', 'Fee when you apply for asylum (Form I-589)'), usd(c.inicial, l)],
        [T(l, `Tarifa anual de asilo (${usd(c.anual, l)} por año pendiente)`, `Annual asylum fee (${usd(c.anual, l)} per pending year)`), usd(c.anuales, l)],
        // Testeurs du 26/11 : « Total pagado hasta hoy » lu comme une somme déjà payée quand rien ne l'est encore.
        c.anuales === 0 ? [T(l, 'Lo que paga al presentar el asilo', 'What you pay when you file'), usd(c.total, l)] : [T(l, 'Total de tarifas de asilo hasta hoy', 'Total asylum fees so far'), usd(c.total, l)],
      ],
      ensuite: { texte: T(l, `Presente el formulario I-589 a más tardar el ${fecha(p.limite, l)}. Cuenta el día en que USCIS lo recibe, salvo que usted pruebe con documentos que lo envió por correo dentro del año.`, `File Form I-589 no later than ${fecha(p.limite, l)}. What counts is the day USCIS receives it, unless you show documentary proof that you mailed it within the year.`), lien: [T(l, 'Formulario I-589 en USCIS →', 'Form I-589 at USCIS →'), P.sources.i589.url] },
      note: aviso(l),
      details: T(l, `El plazo se cuenta desde su última llegada. La tarifa anual la pide USCIS por aviso y se paga en línea en ${P.asilo.aafPagoDias} días. Ninguna de las dos tarifas admite exención. Los miembros de la clase Ms. L. no las pagan desde el ${fecha(P.msL, l)}.`, `The year runs from your last arrival. USCIS bills the annual fee by notice, payable online within ${P.asilo.aafPagoDias} days. Neither fee can be waived. Ms. L. class members have not owed them since ${fecha(P.msL, l)}.`),
      sources: leido(l, T(l, 'Reglamento 8 CFR 208.4(a)(2); formulario G-1055 de USCIS (edición 11/30/26, releída el 10 de diciembre de 2026); aviso 91 FR 62540', 'Regulation 8 CFR 208.4(a)(2); USCIS Form G-1055 (edition 11/30/26, re-read on December 10, 2026); notice 91 FR 62540')),
    };
  },
});
