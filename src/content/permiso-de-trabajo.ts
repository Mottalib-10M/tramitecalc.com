import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const d = (H: Helpers) => {
  const c = (cat: Parameters<typeof H.M.costoEad>[0], ren: boolean, lin: boolean) => H.usd(H.M.costoEad(cat, ren, lin).total);
  const f7 = H.P.fy['2027'], f6 = H.P.fy['2026'];
  return { c, f7, f6, papel: H.usd(H.P.i765.papel), linea: H.usd(H.P.i765.linea), desde: H.date(f7.desde), msL: H.date(H.P.msL) };
};
const tabla = (H: Helpers, t: string[][]) => {
  const { c } = d(H);
  const cats = ['asilo', 'tps', 'parole', 'daca', 'visaU', 'general'] as const;
  return H.table(t[0], cats.map((k, i) => [t[1][i], c(k, false, false), c(k, false, true), c(k, true, false), c(k, true, true)]), t[2][0], ['l', 'r', 'r', 'r', 'r']);
};
export default defineGuide({
  id: 'permiso-de-trabajo', order: 10, mini: 'eadcosto',
  related: ['formulario-i-765', 'asilo-politico', 'tps', 'parole-humanitario'],
  sources: ['g1055', 'fr2027', 'i765'],
  es: {
    slug: 'permiso-de-trabajo', nav: 'Costo del permiso de trabajo', card: 'Cuánto paga por el permiso según su categoría: asilo, TPS, parole, DACA o visa U.',
    title: 'Permiso de trabajo: costo por categoría en USCIS (2026)',
    description: 'Permiso de trabajo en Estados Unidos: calcule cuánto paga a USCIS según su categoría (asilo, TPS, parole, DACA, visa U), primer permiso o renovación, hoy.',
    h1: 'Permiso de trabajo: cuánto paga según su categoría',
    intro: 'El permiso de trabajo ya no cuesta lo mismo para todos: a la tarifa de USCIS, el servicio de inmigración, se suma en varias categorías una tarifa adicional creada por una ley de 2025, la H.R. 1. Elija su categoría y vea el total.',
    resume: (H) => { const { c, desde, f7 } = d(H); return `<p>El permiso de trabajo se pide con el formulario I-765 y su costo depende de tres cosas: la categoría que le da derecho a pedirlo, si es el primer permiso o una renovación, y si presenta en papel o en línea. Desde el ${desde}, un solicitante de asilo paga ${c('asilo', false, true)} por su primer permiso y ${c('asilo', true, true)} por renovarlo en línea. Con TPS o parole, el primer permiso cuesta ${c('tps', false, true)} en línea y ${c('tps', false, false)} en papel, y la renovación ${c('tps', true, true)} o ${c('tps', true, false)}. Con DACA, el permiso paga solo la tarifa general, y la solicitud de DACA (formulario I-821D) tiene además su propia tarifa de ${H.usd(H.P.i821d)}. Con visa U el permiso es gratis. La parte que viene de la ley H.R. 1 (${H.usd(f7.hr1.eadInicial)} en un primer permiso) no admite exención de pago, aunque usted califique para no pagar la tarifa de USCIS. Estas cifras cambian cada octubre con el nuevo año fiscal federal.</p>`; },
    body: (H) => { const { papel, linea, f7, f6, desde, msL } = d(H); return `<h2>Las dos tarifas del permiso de trabajo</h2>
<p>La primera es la tarifa de USCIS por tramitar el formulario I-765: ${papel} en papel y ${linea} en línea en la tarifa general. Algunas categorías no la pagan en el primer permiso, como el asilo pendiente y la visa U. La segunda es la tarifa que creó la ley H.R. 1 para el asilo, el parole y el TPS: ${H.usd(f7.hr1.eadInicial)} en el primer permiso, ${H.usd(f7.hr1.eadRenov)} en la renovación por parole o TPS y ${H.usd(f7.hr1.eadRenovAsilo)} en la renovación por asilo. Las dos se pagan juntas al presentar.</p>
${tabla(H, [['Categoría', 'Primer permiso, papel', 'Primer permiso, en línea', 'Renovación, papel', 'Renovación, en línea'], ['Asilo pendiente, (c)(8)', 'TPS, (a)(12) o (c)(19)', 'Parole, (c)(11)', 'DACA, (c)(33)', 'Visa U, (a)(19) o (a)(20)', 'Tarifa general'], [`Total del formulario I-765 desde el ${desde}`]])}
<h2>Lo que cambió en octubre de 2026</h2>
<p>Cada año fiscal, el gobierno ajusta por inflación las tarifas de la ley H.R. 1 y las publica en el ${H.src('fr2027', 'Federal Register')}. La del primer permiso pasó de ${H.usd(f6.hr1.eadInicial)} a ${H.usd(f7.hr1.eadInicial)}. Las de renovación no cambiaron. USCIS rechaza toda solicitud enviada desde el ${desde} con el monto anterior, así que desconfíe de las cifras de artículos viejos.</p>
<h2>Quién no paga la tarifa adicional</h2>
<p>Los miembros de la clase del caso Ms. L. y sus familiares calificados no pagan las tarifas H.R. 1 de asilo, de parole ni del permiso por parole desde el ${msL}, según la ${H.src('g1055', 'tabla de tarifas G-1055')}. Para todos los demás, la exención de pago (formulario I-912) solo puede cubrir la tarifa de USCIS.</p>
<h2>Lo que esta página no cubre</h2>
<p>Si su permiso se basa en una solicitud de residencia pendiente, la tarifa es distinta y no la calculamos aquí. Tampoco decimos cuánto tarda USCIS. Para saber desde qué día puede presentar, vea ${H.a('formulario-i-765', 'las fechas del formulario I-765')}.</p>`; },
    faqs: (H) => { const { c, f7 } = d(H); return [
      { q: '¿Cuánto cuesta el permiso de trabajo por asilo la primera vez?', a: `USCIS no cobra su tarifa propia en el primer permiso de un solicitante de asilo, pero la ley H.R. 1 añade ${H.usd(f7.hr1.eadInicial)}. El total es ${c('asilo', false, true)}, igual en papel que en línea. Esa tarifa no admite exención de pago, ni siquiera para quien califica para no pagar otras tarifas de USCIS. La pausa de cobro a los miembros de la clase Ms. L. que figura en la tabla de USCIS se refiere al permiso por parole y a las tarifas de asilo, no a este permiso.` },
      { q: '¿Es más barato presentar el formulario I-765 en línea?', a: `Sí, cuando su categoría paga la tarifa de USCIS: la diferencia entre papel y línea es de ${H.usd(H.P.i765.papel - H.P.i765.linea)}. La tarifa adicional de la ley H.R. 1 es la misma en los dos casos. No todas las categorías pueden presentar en línea; la página del formulario en USCIS indica cuáles. Si su primer permiso es gratis en la tarifa de USCIS, la vía no cambia el total.` },
      { q: '¿Puedo pedir que me perdonen el pago del permiso de trabajo?', a: 'Solo en parte. El formulario I-912 permite pedir la exención de la tarifa de USCIS en las categorías que la admiten. La tarifa adicional de la ley H.R. 1, en cambio, no se puede perdonar: la tabla de tarifas de USCIS lo dice expresamente. Si le aprueban la exención, usted paga igualmente la parte H.R. 1 de su categoría.' },
      { q: '¿Por qué veo otros precios del permiso de trabajo en internet?', a: 'Porque las tarifas de la ley H.R. 1 cambian cada octubre y muchas páginas siguen mostrando las del año fiscal anterior o las de antes de 2025. Algunas tampoco separan el primer permiso de la renovación, que no cuestan lo mismo. Aquí cada cifra viene de la edición vigente de la tabla G-1055 y del aviso del Federal Register, con la fecha en que los leímos.' },
    ]; },
  },
  en: {
    slug: 'work-permit-cost', nav: 'Work permit cost', card: 'What you pay for a work permit by category: asylum, TPS, parole, DACA or U visa.',
    title: 'Work permit cost by category at USCIS: 2026 fee totals',
    description: 'US work permit (Form I-765): work out what you pay USCIS by category (asylum, TPS, parole, DACA, U visa), first permit or renewal, paper or online, today.',
    h1: 'Work permit: what you pay by category',
    intro: 'A work permit no longer costs the same for everyone: in several categories an extra fee created by a 2025 law, H.R. 1, is added to the fee of USCIS, the immigration service. Pick your category and see the total.',
    resume: (H) => { const { c, desde, f7 } = d(H); return `<p>You apply for a work permit on Form I-765, and the cost depends on three things: the category that lets you apply, whether it is a first permit or a renewal, and whether you file on paper or online. Since ${desde}, an asylum applicant pays ${c('asilo', false, true)} for a first permit and ${c('asilo', true, true)} to renew online. With TPS or parole, a first permit costs ${c('tps', false, true)} online and ${c('tps', false, false)} on paper, and a renewal ${c('tps', true, true)} or ${c('tps', true, false)}. With DACA, the permit carries only the general fee, and the DACA request itself (Form I-821D) has its own fee of ${H.usd(H.P.i821d)}. With a U visa the permit is free. The part that comes from H.R. 1 (${H.usd(f7.hr1.eadInicial)} on a first permit) cannot be waived, even if you qualify for a waiver of the USCIS fee. These amounts change every October with the new federal fiscal year.</p>`; },
    body: (H) => { const { papel, linea, f7, f6, desde, msL } = d(H); return `<h2>Work permit cost by category at USCIS: the two fees</h2>
<p>The first is the USCIS fee for processing Form I-765: ${papel} on paper and ${linea} online at the general fee. Some categories do not pay it on a first permit, such as pending asylum and the U visa. The second is the fee H.R. 1 created for asylum, parole and TPS: ${H.usd(f7.hr1.eadInicial)} on a first permit, ${H.usd(f7.hr1.eadRenov)} on a parole or TPS renewal and ${H.usd(f7.hr1.eadRenovAsilo)} on an asylum renewal. Both are paid together when you file.</p>
${tabla(H, [['Category', 'First permit, paper', 'First permit, online', 'Renewal, paper', 'Renewal, online'], ['Pending asylum, (c)(8)', 'TPS, (a)(12) or (c)(19)', 'Parole, (c)(11)', 'DACA, (c)(33)', 'U visa, (a)(19) or (a)(20)', 'General fee'], [`Form I-765 total since ${desde}`]])}
<h2>What changed in October 2026</h2>
<p>Each fiscal year the government adjusts the H.R. 1 fees for inflation and publishes them in the ${H.src('fr2027', 'Federal Register')}. The first-permit fee went from ${H.usd(f6.hr1.eadInicial)} to ${H.usd(f7.hr1.eadInicial)}. Renewal fees did not move. USCIS rejects any request mailed on or after ${desde} with the old amount, so be wary of figures in older articles.</p>
<h2>Who does not pay the additional fee</h2>
<p>Members of the Ms. L. settlement class and their qualifying family members have not owed the H.R. 1 fees for asylum, parole or the parole work permit since ${msL}, per the ${H.src('g1055', 'G-1055 fee schedule')}. For everyone else, a fee waiver (Form I-912) can only cover the USCIS fee.</p>
<h2>What this page does not cover</h2>
<p>If your permit is based on a pending green card application, a different fee applies and we do not calculate it here. Nor do we say how long USCIS takes. To see from which day you can file, go to ${H.a('formulario-i-765', 'the Form I-765 dates')}.</p>`; },
    faqs: (H) => { const { c, f7 } = d(H); return [
      { q: 'How much is a first work permit based on asylum?', a: `USCIS charges no fee of its own on an asylum applicant's first permit, but H.R. 1 adds ${H.usd(f7.hr1.eadInicial)}. The total is ${c('asilo', false, true)}, the same on paper and online. That fee cannot be waived, even for someone who qualifies for a waiver of other USCIS fees. The pause in collection for Ms. L. class members shown in the USCIS schedule concerns the parole-based permit and the asylum fees, not this permit.` },
      { q: 'Is it cheaper to file Form I-765 online?', a: `Yes, when your category pays the USCIS fee: the gap between paper and online is ${H.usd(H.P.i765.papel - H.P.i765.linea)}. The additional H.R. 1 fee is the same either way. Not every category can file online; the form page on the USCIS site lists which can. If your first permit carries no USCIS fee, the filing route does not change the total.` },
      { q: 'Can I ask for the work permit fee to be waived?', a: 'Only partly. Form I-912 lets you request a waiver of the USCIS fee in the categories that allow one. The additional H.R. 1 fee, however, cannot be waived: the USCIS fee schedule says so in terms. If your waiver is approved, you still pay the H.R. 1 part for your category.' },
      { q: 'Why do I see other work permit prices online?', a: 'Because the H.R. 1 fees change every October and many pages still show last fiscal year’s amounts, or the ones from before 2025. Some also fail to separate a first permit from a renewal, which do not cost the same. Here every figure comes from the current edition of Form G-1055 and the Federal Register notice, with the date we read them.' },
    ]; },
  },
});
