import { plazoAsilo, relojAsilo, costoAsilo, P } from '../engine';
import { T, usd, fecha, fechaCampos, isoDe, fechaMala, aviso, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Accueil : les trois dates qui courent pour un demandeur d'asile (délai d'un an, 150 jours, 180 jours). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Sus fechas clave si pide asilo', 'Your key dates if you apply for asylum'),
  cta: '',
  ensuite: { texte: T(l, 'Presente el formulario I-589 dentro del año que sigue a su última llegada.', 'File Form I-589 within one year of your last arrival.'), lien: [T(l, 'Formulario I-589 en USCIS →', 'Form I-589 at USCIS →'), P.sources.i589.url] },
  exemple: () => T(l, 'Ejemplo: María llegó el 12 de enero de 2026 y USCIS recibió su asilo el 2 de marzo de 2026', 'Example: María arrived on January 12, 2026 and USCIS received her asylum application on March 2, 2026'),
  inputs: [...fechaCampos(l, 'll', T(l, 'de su última llegada', 'of your last arrival'), EX.llegada, [2016, 2027]), ...fechaCampos(l, 'as', T(l, 'en que USCIS recibió su asilo', 'USCIS received your asylum form'), EX.i589, [2016, 2027], { avance: true })],
  run: (v) => {
    const ll = isoDe(v, 'll'), as = isoDe(v, 'as');
    if (!ll || !as) return fechaMala(l);
    const p = plazoAsilo(ll), r = relojAsilo(as), c = costoAsilo(0);
    return {
      head: [T(l, 'Último día para presentar el asilo', 'Last day to file for asylum'), fecha(p.limite, l)],
      rows: [
        [T(l, 'Puede pedir el permiso de trabajo desde el', 'You may file for the work permit from'), fecha(r.presentar, l)],
        [T(l, 'USCIS no puede emitirlo antes del', 'USCIS cannot issue it before'), fecha(r.emitir, l)],
        [T(l, 'Tarifa al presentar el asilo', 'Fee when you file for asylum'), usd(c.inicial, l)],
        [T(l, 'Tarifa por cada año que siga pendiente', 'Fee for each year it stays pending'), usd(c.anual, l)],
      ],
      ensuite: { texte: T(l, `Presente el formulario I-589 a más tardar el ${fecha(p.limite, l)}; el permiso de trabajo se pide después, con el formulario I-765.`, `File Form I-589 no later than ${fecha(p.limite, l)}; the work permit comes after, on Form I-765.`), lien: [T(l, 'Formulario I-589 en USCIS →', 'Form I-589 at USCIS →'), P.sources.i589.url] },
      note: aviso(l),
      sources: leido(l, T(l, 'Reglamento federal 8 CFR 208.4 y 208.7; tarifas del formulario G-1055 de USCIS, edición 11/30/26, releída el 10 de diciembre de 2026', 'Federal regulations 8 CFR 208.4 and 208.7; fees from USCIS Form G-1055, edition 11/30/26, re-read on December 10, 2026')),
    };
  },
});
