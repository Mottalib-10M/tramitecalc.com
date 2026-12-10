import { costoEad, P, type CatEad } from '../engine';
import { T, usd, fecha, aviso, leido, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const CATS: CatEad[] = ['asilo', 'tps', 'parole', 'daca', 'visaU', 'general'];
/** Permis de travail : frais USCIS + frais H.R. 1 selon la catégorie (G-1055, Annexe C). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Cuánto paga por su permiso de trabajo', 'What you pay for your work permit'),
  cta: T(l, 'Ver desde cuándo puede pedirlo', 'See when you can file'),
  ensuite: { texte: T(l, 'Presente el formulario I-765 con la tarifa de su categoría; la página del formulario en USCIS explica cómo.', 'File Form I-765 with the fee for your category; the form page at USCIS explains how.'), lien: [T(l, 'Formulario I-765 en USCIS →', 'Form I-765 at USCIS →'), P.sources.i765.url] },
  inputs: [
    { id: 'cat', label: T(l, 'Su categoría', 'Your category'), def: 0, help: T(l, 'El código aparece en su tarjeta de permiso o en el recibo de USCIS: por ejemplo C08 (asilo) o C33 (DACA).', 'The code is printed on your work permit card or USCIS receipt: for example C08 (asylum) or C33 (DACA).'), choisir: T(l, 'Elija su categoría', 'Choose your category'), rapides: ['1', '2', '3', '4'], remember: 'tramitecalc-cat', options: [
      T(l, 'Asilo pendiente, código (c)(8)', 'Pending asylum, code (c)(8)'), T(l, 'TPS, códigos (a)(12) o (c)(19)', 'TPS, codes (a)(12) or (c)(19)'), T(l, 'Parole, código (c)(11)', 'Parole, code (c)(11)'),
      T(l, 'DACA, código (c)(33)', 'DACA, code (c)(33)'), T(l, 'Visa U, códigos (a)(19) o (a)(20)', 'U visa, codes (a)(19) or (a)(20)'), T(l, 'Otra categoría con tarifa general', 'Another category at the general fee')].map((x, i) => ({ value: String(i + 1), label: x })) },
    { id: 'tipo', label: T(l, '¿Primer permiso o renovación?', 'First permit or renewal?'), def: 0, choisir: T(l, 'Elija primer permiso o renovación', 'Choose first permit or renewal'), options: [{ value: '1', label: T(l, 'Primer permiso', 'First permit') }, { value: '2', label: T(l, 'Renovación', 'Renewal') }] },
    { id: 'via', label: T(l, '¿Cómo lo presenta?', 'How do you file?'), def: 0, choisir: T(l, 'Elija en papel o en línea', 'Choose paper or online'), options: [{ value: '1', label: T(l, 'En papel', 'On paper') }, { value: '2', label: T(l, 'En línea', 'Online') }] },
  ],
  run: (v) => {
    const cat = CATS[v.cat - 1] ?? 'general', ren = v.tipo === 2, lin = v.via === 2;
    const c = costoEad(cat, ren, lin), antes = costoEad(cat, ren, lin, '2026');
    const antesFila: [string, string] = [T(l, `Antes del ${fecha(P.fy['2027'].desde, l)} era`, `Before ${fecha(P.fy['2027'].desde, l)} it was`), usd(antes.total, l) + (antes.total === c.total ? T(l, ' (no cambió)', ' (unchanged)') : '')];
    // Testeurs du 26/11 : « Total… I-765 » lu comme le prix complet de DACA ; le formulaire I-821D a sa propre tarifa (G-1055).
    if (cat === 'daca') return {
      head: [T(l, ren ? 'Total para renovar DACA (formularios I-765 e I-821D)' : 'Total con los formularios I-765 e I-821D de DACA', ren ? 'Total to renew DACA (Forms I-765 and I-821D)' : 'Total with DACA Forms I-765 and I-821D'), usd(c.total + P.i821d, l)],
      rows: [
        [T(l, 'Permiso de trabajo (formulario I-765)', 'Work permit (Form I-765)'), usd(c.total, l)],
        [T(l, 'Solicitud de DACA (formulario I-821D), tarifa propia', 'DACA request (Form I-821D), its own fee'), usd(P.i821d, l)],
        antesFila,
      ],
      go: [T(l, 'Ver la página de USCIS sobre DACA', 'See the USCIS DACA page'), P.sources.daca.url],
      ensuite: { texte: T(l, `Pague las dos tarifas, la del I-765 y la del I-821D.${ren ? ` USCIS recomienda presentar la renovación entre ${P.daca.renovarDesdeDias} y ${P.daca.renovarHastaDias} días antes de que venza su DACA.` : ''}`, `Pay both fees, for Form I-765 and Form I-821D.${ren ? ` USCIS recommends filing the renewal ${P.daca.renovarDesdeDias} to ${P.daca.renovarHastaDias} days before your DACA expires.` : ''}`), lien: [T(l, 'DACA en USCIS →', 'DACA at USCIS →'), P.sources.daca.url] },
      note: aviso(l),
      sources: leido(l, T(l, 'Formulario G-1055 de USCIS, edición 11/30/26 (I-765 código (c)(33) e I-821D), releída el 10 de diciembre de 2026; página de DACA de USCIS', 'USCIS Form G-1055, edition 11/30/26 (I-765 code (c)(33) and I-821D), re-read on December 10, 2026; USCIS DACA page')),
    };
    return {
      head: [T(l, 'Total a pagar con el formulario I-765', 'Total to pay with Form I-765'), usd(c.total, l)],
      alert: cat === 'asilo' || cat === 'tps' || cat === 'parole' ? T(l, 'La tarifa de la ley H.R. 1 no admite exención de pago.', 'The H.R. 1 fee cannot be waived.') : undefined,
      rows: [
        [T(l, 'Tarifa de USCIS', 'USCIS fee'), usd(c.uscis, l)],
        [T(l, 'Tarifa adicional de la ley H.R. 1', 'Additional H.R. 1 fee'), usd(c.hr1, l)],
        antesFila,
      ],
      ensuite: { texte: T(l, 'Presente el formulario I-765 con esta tarifa, en línea o en papel; la página del formulario en USCIS explica cómo.', 'File Form I-765 with this fee, online or on paper; the form page at USCIS explains how.'), lien: [T(l, 'Formulario I-765 en USCIS →', 'Form I-765 at USCIS →'), P.sources.i765.url] },
      note: aviso(l),
      details: T(l, `Tarifas vigentes desde el ${fecha(P.fy['2027'].desde, l)} (año fiscal 2027). Si su permiso se basa en una solicitud de residencia (I-485) pendiente, la tarifa es otra y esta calculadora no la cubre. Los miembros de la clase Ms. L. no pagan la tarifa H.R. 1 del permiso por parole desde el ${fecha(P.msL, l)}.`, `Fees in force since ${fecha(P.fy['2027'].desde, l)} (fiscal year 2027). If your permit is based on a pending green card application (I-485), a different fee applies and this calculator does not cover it. Ms. L. class members have not owed the H.R. 1 fee on a parole-based permit since ${fecha(P.msL, l)}.`),
      sources: leido(l, T(l, 'Formulario G-1055 de USCIS, edición 11/30/26 (anexo C), releída el 10 de diciembre de 2026; aviso 91 FR 62540 del 1 de octubre de 2026', 'USCIS Form G-1055, edition 11/30/26 (Appendix C), re-read on December 10, 2026; notice 91 FR 62540 of October 1, 2026')),
    };
  },
});
