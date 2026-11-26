import { costoEad, P, type CatEad } from '../engine';
import { T, usd, fecha, aviso, leido, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
const CATS: CatEad[] = ['asilo', 'tps', 'parole', 'daca', 'visaU', 'general'];
/** Permis de travail : frais USCIS + frais H.R. 1 selon la catégorie (G-1055, Annexe C). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Cuánto paga por su permiso de trabajo', 'What you pay for your work permit'),
  cta: T(l, 'Ver desde cuándo puede pedirlo', 'See when you can file'),
  inputs: [
    { id: 'cat', label: T(l, 'Su categoría', 'Your category'), def: 0, help: T(l, 'El código aparece en su tarjeta de permiso o en el recibo de USCIS, por ejemplo C08.', 'The code is printed on your work permit card or USCIS receipt, for example C08.'), choisir: T(l, 'Elija su categoría', 'Choose your category'), rapides: ['1', '2', '3'], remember: 'tramitecalc-cat', options: [
      T(l, 'Asilo pendiente, código (c)(8)', 'Pending asylum, code (c)(8)'), T(l, 'TPS, códigos (a)(12) o (c)(19)', 'TPS, codes (a)(12) or (c)(19)'), T(l, 'Parole, código (c)(11)', 'Parole, code (c)(11)'),
      T(l, 'DACA, código (c)(33)', 'DACA, code (c)(33)'), T(l, 'Visa U, códigos (a)(19) o (a)(20)', 'U visa, codes (a)(19) or (a)(20)'), T(l, 'Otra categoría con tarifa general', 'Another category at the general fee')].map((x, i) => ({ value: String(i + 1), label: x })) },
    { id: 'tipo', label: T(l, '¿Primer permiso o renovación?', 'First permit or renewal?'), def: 0, choisir: T(l, 'Elija primer permiso o renovación', 'Choose first permit or renewal'), options: [{ value: '1', label: T(l, 'Primer permiso', 'First permit') }, { value: '2', label: T(l, 'Renovación', 'Renewal') }] },
    { id: 'via', label: T(l, '¿Cómo lo presenta?', 'How do you file?'), def: 0, choisir: T(l, 'Elija en papel o en línea', 'Choose paper or online'), options: [{ value: '1', label: T(l, 'En papel', 'On paper') }, { value: '2', label: T(l, 'En línea', 'Online') }] },
  ],
  run: (v) => {
    const cat = CATS[v.cat - 1] ?? 'general', ren = v.tipo === 2, lin = v.via === 2;
    const c = costoEad(cat, ren, lin), antes = costoEad(cat, ren, lin, '2026');
    return {
      head: [T(l, 'Total a pagar con el formulario I-765', 'Total to pay with Form I-765'), usd(c.total, l)],
      alert: cat === 'asilo' || cat === 'tps' || cat === 'parole' ? T(l, 'La tarifa de la ley H.R. 1 no admite exención de pago.', 'The H.R. 1 fee cannot be waived.') : undefined,
      rows: [
        [T(l, 'Tarifa de USCIS', 'USCIS fee'), usd(c.uscis, l)],
        [T(l, 'Tarifa adicional de la ley H.R. 1', 'Additional H.R. 1 fee'), usd(c.hr1, l)],
        [T(l, `Hasta el ${fecha(P.fy['2026'].hasta, l)} era`, `Through ${fecha(P.fy['2026'].hasta, l)} it was`), usd(antes.total, l)],
      ],
      note: aviso(l),
      details: T(l, `Tarifas vigentes desde el ${fecha(P.fy['2027'].desde, l)} (año fiscal 2027). Si su permiso se basa en una solicitud de residencia (I-485) pendiente, la tarifa es otra y esta calculadora no la cubre. Los miembros de la clase Ms. L. no pagan la tarifa H.R. 1 del permiso por parole desde el ${fecha(P.msL, l)}.`, `Fees in force since ${fecha(P.fy['2027'].desde, l)} (fiscal year 2027). If your permit is based on a pending green card application (I-485), a different fee applies and this calculator does not cover it. Ms. L. class members have not owed the H.R. 1 fee on a parole-based permit since ${fecha(P.msL, l)}.`),
      sources: leido(l, T(l, 'Formulario G-1055 de USCIS, edición 11/19/26, anexo C; aviso 91 FR 62540 del 1 de octubre de 2026', 'USCIS Form G-1055, edition 11/19/26, Appendix C; notice 91 FR 62540 of October 1, 2026')),
    };
  },
});
