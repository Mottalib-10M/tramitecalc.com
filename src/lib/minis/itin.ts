import { itin, P } from '../engine';
import { T, fecha, fechaCampos, isoDe, fechaMala, leido, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** ITIN : fenêtre de réponse de l'IRS après l'envoi du formulaire W-7. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Cuándo le responde el IRS sobre su ITIN', 'When the IRS answers on your ITIN'),
  cta: T(l, 'Ver todos los trámites', 'See all filings'),
  ensuite: { texte: T(l, 'Envíe el formulario W-7 con su declaración de impuestos y los documentos de identidad.', 'Send Form W-7 with your tax return and identity documents.'), lien: [T(l, 'Cómo solicitar el ITIN (IRS) →', 'How to apply for an ITIN (IRS) →'), P.sources.itinApply.url] },
  exemple: () => T(l, 'Ejemplo: formulario W-7 enviado el 26 de noviembre de 2026 desde Estados Unidos', 'Example: Form W-7 sent on November 26, 2026 from the United States'),
  inputs: [...fechaCampos(l, 'en', T(l, 'en que envía el formulario W-7', 'you send Form W-7'), EX.w7, [2024, 2029]),
    { id: 'ext', label: T(l, '¿Desde dónde lo envía?', 'Where do you send it from?'), def: 0, choisir: T(l, 'Elija desde dónde lo envía', 'Choose where you send it from'), options: [{ value: '1', label: T(l, 'Desde Estados Unidos', 'From the United States') }, { value: '2', label: T(l, 'Desde otro país', 'From another country') }] }],
  run: (v) => {
    const en = isoDe(v, 'en'); if (!en) return fechaMala(l);
    const r = itin(en, v.ext === 2), i = P.itin;
    const sem = r.semanasMin === r.semanasMax ? T(l, `${r.semanasMin} semanas`, `${r.semanasMin} weeks`) : T(l, `${r.semanasMin} a ${r.semanasMax} semanas`, `${r.semanasMin} to ${r.semanasMax} weeks`);
    return {
      head: [T(l, 'El IRS le responde hacia el', 'The IRS answers around'), r.desde === r.hasta ? fecha(r.desde, l) : T(l, `${fecha(r.desde, l)} al ${fecha(r.hasta, l)}`, `${fecha(r.desde, l)} to ${fecha(r.hasta, l)}`)],
      rows: [
        [T(l, 'Plazo que publica el IRS', 'Time frame published by the IRS'), sem],
        [T(l, 'Motivo', 'Reason'), r.largo ? (v.ext === 2 ? T(l, 'Envío desde otro país', 'Sent from another country') : T(l, 'Temporada de impuestos (15 de enero a 30 de abril)', 'Tax season (January 15 to April 30)')) : T(l, 'Fuera de la temporada de impuestos', 'Outside tax season')],
        [T(l, 'Costo ante el IRS', 'Cost at the IRS'), T(l, 'Gratis en un centro del IRS', 'Free at an IRS center')],
      ],
      ensuite: { texte: T(l, 'Envíe el formulario W-7 con su declaración de impuestos y los documentos de identidad, o llévelos gratis a un centro del IRS con servicio de ITIN.', 'Send Form W-7 with your tax return and identity documents, or take them for free to an IRS center that offers ITIN service.'), lien: [T(l, 'Cómo solicitar el ITIN (IRS) →', 'How to apply for an ITIN (IRS) →'), P.sources.itinApply.url] },
      note: T(l, 'Es el plazo que anuncia el IRS, no una garantía. Los agentes autorizados (CAA) pueden cobrar.', 'This is the time frame the IRS announces, not a guarantee. Acceptance agents (CAAs) may charge.'),
      details: T(l, `Un ITIN que no aparece en una declaración federal durante ${i.noUsoAnios} años fiscales seguidos vence el 31 de diciembre que sigue al tercer año fiscal sin uso. Se renueva con el mismo formulario W-7.`, `An ITIN not used on a federal return for ${i.noUsoAnios} tax years in a row expires on December 31 after the third tax year of non-use. You renew it with the same Form W-7.`),
      sources: leido(l, T(l, 'Páginas del IRS sobre el ITIN, cómo solicitarlo y cómo renovarlo', 'IRS pages on the ITIN, how to apply and how to renew')),
    };
  },
});
