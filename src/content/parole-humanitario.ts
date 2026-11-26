import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const d = (H: Helpers) => ({ p: H.M.costoParole(false, false), l: H.M.costoParole(true, false), le: H.M.costoParole(true, true), pe: H.M.costoParole(false, true), f: H.P.fy['2027'].hr1, f6: H.P.fy['2026'].hr1, ren: H.M.costoEad('parole', true, true), msL: H.date(H.P.msL) });
export default defineGuide({
  id: 'parole-humanitario', order: 50, mini: 'parole',
  related: ['permiso-de-trabajo', 'asilo-politico', 'tps', 'visa-u'],
  sources: ['g1055', 'frParole', 'fr2027', 'i134a'],
  es: {
    slug: 'parole-humanitario', nav: 'Costo del parole humanitario', card: 'El total de un parole: formulario I-131, tarifa de parole y permiso de trabajo.',
    title: 'Parole humanitario: costo total con USCIS y CBP en 2026',
    description: 'Parole humanitario en Estados Unidos: calcule el costo total con el formulario I-131, la tarifa de parole de la ley H.R. 1 y el permiso de trabajo, hoy.',
    h1: 'Parole humanitario: cuánto cuesta en total',
    intro: 'Un parole humanitario suma hoy tres pagos distintos, a dos agencias y en dos momentos. Responda dos preguntas y vea el total por persona.',
    resume: (H) => { const { p, l, le, f } = d(H); return `<p>El parole humanitario es un permiso temporal para entrar o permanecer en Estados Unidos por una urgencia humanitaria o un beneficio público importante; no es una visa ni da residencia. Se pide con el formulario I-131, que cuesta ${H.usd(p.i131)} en papel y ${H.usd(l.i131)} en línea. Desde 2025 la ley H.R. 1 añade una tarifa de parole de ${H.usd(f.parole)} por persona, que la agencia de aduanas y fronteras, CBP, cobra en el puerto de entrada cada vez que alguien entra bajo parole, salvo que determine que califica para una excepción. Quien quiera trabajar pide después el permiso con el formulario I-765, código (c)(11), por ${H.usd(le.ead)} en línea. El total por persona va de ${H.usd(l.total)} sin permiso de trabajo a ${H.usd(le.total)} con permiso, todo en línea. Pagar el formulario no garantiza nada: el parole es una decisión discrecional, caso por caso.</p>`; },
    body: (H) => { const { p, l, le, pe, f, f6, ren, msL } = d(H); return `<h2>Los tres pagos del parole</h2>
${H.table(['Pago', 'A quién', 'En papel', 'En línea'], [['Formulario I-131', 'USCIS, al presentar', H.usd(p.i131), H.usd(l.i131)], ['Tarifa de parole', 'CBP, al entrar', H.usd(f.parole), H.usd(f.parole)], ['Primer permiso de trabajo', 'USCIS, después de la aprobación', H.usd(pe.ead), H.usd(le.ead)], ['Total con permiso de trabajo', '', H.usd(pe.total), H.usd(le.total)]], `Costo por persona desde el ${H.date(H.P.fy['2027'].desde)}`, ['l', 'l', 'r', 'r'])}
<p>La tarifa de parole subió de ${H.usd(f6.parole)} a ${H.usd(f.parole)} con el ajuste del año fiscal 2027, publicado en el ${H.src('frParole', 'aviso de CBP')}. Solo se paga si el parole se concede y la persona se presenta en el puerto de entrada. Una familia de cuatro paga cuatro veces cada línea.</p>
<h2>Permiso de trabajo con parole</h2>
<p>El permiso de trabajo no viene con el parole: se pide con un formulario I-765 aparte, en la categoría (c)(11) de la ${H.src('g1055', 'tabla G-1055')}. Renovar ese permiso cuesta ${H.usd(ren.total)} en línea. Vea el detalle en ${H.a('permiso-de-trabajo', 'la calculadora del permiso de trabajo')}.</p>
<h2>Los programas por nacionalidad están en pausa</h2>
<p>USCIS dejó de aceptar el formulario I-134A, con el que un patrocinador iniciaba los procesos de parole por nacionalidad; su ${H.src('i134a', 'página')} mantiene ese aviso de pausa desde enero de 2025, sin fecha de fin. Hoy el camino que describe esta página es el parole individual con el formulario I-131.</p>
<h2>Quién no paga</h2>
<p>Los miembros de la clase Ms. L. y sus familiares calificados no pagan la tarifa de parole ni la tarifa H.R. 1 de su permiso desde el ${msL}. Los militares y veteranos que piden parole por la iniciativa para miembros y veteranos de las fuerzas armadas tampoco pagan el formulario I-131. Para los demás, la tarifa de parole no admite exención.</p>
<h2>Lo que el parole no es</h2>
<p>El parole es temporal y no da por sí mismo un estatus permanente. Quien teme volver a su país debe mirar además ${H.a('asilo-politico', 'el plazo para pedir asilo')}, que se cuenta desde la última llegada.</p>`; },
    faqs: (H) => { const { f, l } = d(H); return [
      { q: '¿Cuándo se paga la tarifa de parole?', a: `No se paga al presentar el formulario. La tabla de tarifas de USCIS explica que, cada vez que una persona busca entrar bajo parole por un puerto de entrada, CBP le exige la tarifa adicional allí mismo, salvo que determine que califica para una excepción. Con las cifras actuales son ${H.usd(f.parole)} por persona y por entrada.` },
      { q: '¿El parole humanitario incluye permiso de trabajo?', a: 'No automáticamente. El parole autoriza a estar en el país durante un tiempo; para trabajar hace falta pedir la autorización de empleo con el formulario I-765 en la categoría de parole y recibir la tarjeta. Ese formulario lleva la tarifa de USCIS y la tarifa adicional de la ley H.R. 1, que no admite exención.' },
      { q: '¿Cuánto paga una familia de cuatro por un parole humanitario?', a: `Cada persona necesita su propio formulario I-131 y paga su propia tarifa de parole al entrar. Con todo presentado en línea y sin permisos de trabajo, cuatro personas pagan ${H.usd(4 * l.total)}: ${H.usd(4 * l.i131)} a USCIS al presentar y ${H.usd(4 * f.parole)} a CBP en el puerto de entrada. Cada permiso de trabajo que se pida después se suma aparte.` },
      { q: '¿Puedo patrocinar a un familiar con el formulario I-134A?', a: 'Hoy no. USCIS anunció una pausa en la aceptación del formulario I-134A mientras revisa los procesos de parole por categorías, y su página conserva ese aviso sin fecha de reapertura. Desconfíe de quien le cobre por presentar ese formulario. El parole individual con el formulario I-131 sigue existiendo, con criterios estrictos.' },
    ]; },
  },
  en: {
    slug: 'humanitarian-parole-cost', nav: 'Humanitarian parole cost', card: 'The total for parole: Form I-131, the parole fee and the work permit.',
    title: 'Humanitarian parole cost: USCIS and CBP totals in 2026',
    description: 'Humanitarian parole in the United States: work out the total cost with Form I-131, the H.R. 1 parole fee paid at entry and the work permit, at today’s fees.',
    h1: 'Humanitarian parole: what it costs in total',
    intro: 'Humanitarian parole now adds up three separate payments, to two agencies at two moments. Answer two questions and see the total per person.',
    resume: (H) => { const { p, l, le, f } = d(H); return `<p>Humanitarian parole is temporary permission to enter or stay in the United States for an urgent humanitarian reason or significant public benefit; it is not a visa and gives no green card. You request it on Form I-131, which costs ${H.usd(p.i131)} on paper and ${H.usd(l.i131)} online. Since 2025, H.R. 1 adds a parole fee of ${H.usd(f.parole)} per person, which Customs and Border Protection (CBP) collects at the port of entry each time someone enters on parole, unless it determines that the person qualifies for an exception. Anyone who wants to work then applies for a permit on Form I-765, code (c)(11), for ${H.usd(le.ead)} online. The total per person runs from ${H.usd(l.total)} without a work permit to ${H.usd(le.total)} with one, all online. Paying for the form guarantees nothing: parole is a discretionary, case-by-case decision.</p>`; },
    body: (H) => { const { p, l, le, pe, f, f6, ren, msL } = d(H); return `<h2>Humanitarian parole cost: the three payments</h2>
${H.table(['Payment', 'To whom', 'On paper', 'Online'], [['Form I-131', 'USCIS, at filing', H.usd(p.i131), H.usd(l.i131)], ['Parole fee', 'CBP, at entry', H.usd(f.parole), H.usd(f.parole)], ['First work permit', 'USCIS, after approval', H.usd(pe.ead), H.usd(le.ead)], ['Total with work permit', '', H.usd(pe.total), H.usd(le.total)]], `Cost per person since ${H.date(H.P.fy['2027'].desde)}`, ['l', 'l', 'r', 'r'])}
<p>The parole fee rose from ${H.usd(f6.parole)} to ${H.usd(f.parole)} with the fiscal year 2027 adjustment, published in the ${H.src('frParole', 'CBP notice')}. It is paid only if parole is granted and the person arrives at the port of entry. A family of four pays each line four times.</p>
<h2>Work permit with parole</h2>
<p>The work permit does not come with parole: you request it on a separate Form I-765, in category (c)(11) of the ${H.src('g1055', 'G-1055 fee schedule')}. Renewing that permit costs ${H.usd(ren.total)} online. See the detail in ${H.a('permiso-de-trabajo', 'the work permit calculator')}.</p>
<h2>Nationality-based programs are paused</h2>
<p>USCIS stopped accepting Form I-134A, which a supporter used to start the nationality-based parole processes; its ${H.src('i134a', 'page')} has carried that pause notice since January 2025, with no end date. Today the route this page describes is individual parole on Form I-131.</p>
<h2>Who does not pay</h2>
<p>Ms. L. class members and their qualifying family members have not owed the parole fee or the H.R. 1 fee on their permit since ${msL}. Current and former service members applying under the Immigrant Military Members and Veterans Initiative do not pay for Form I-131 either. For everyone else, the parole fee cannot be waived.</p>
<h2>What parole is not</h2>
<p>Parole is temporary and gives no permanent status by itself. Anyone who fears returning home should also look at ${H.a('asilo-politico', 'the deadline to file for asylum')}, which is counted from the last arrival.</p>`; },
    faqs: (H) => { const { f, l } = d(H); return [
      { q: 'When is the parole fee paid?', a: `Not when you file the form. The USCIS fee schedule explains that each time a person seeks parole at a port of entry, CBP requires the additional fee there, unless it determines that the person qualifies for an exception. At current amounts that is ${H.usd(f.parole)} per person per entry.` },
      { q: 'Does humanitarian parole come with a work permit?', a: 'Not automatically. Parole authorizes you to be in the country for a period; to work you must request employment authorization on Form I-765 in the parole category and receive the card. That form carries the USCIS fee and the additional H.R. 1 fee, which cannot be waived.' },
      { q: 'How much does a family of four pay for humanitarian parole?', a: `Each person needs their own Form I-131 and pays their own parole fee on entry. With everything filed online and no work permits, four people pay ${H.usd(4 * l.total)}: ${H.usd(4 * l.i131)} to USCIS at filing and ${H.usd(4 * f.parole)} to CBP at the port of entry. Each work permit requested afterwards is added separately.` },
      { q: 'Can I sponsor a relative with Form I-134A?', a: 'Not today. USCIS announced a pause in accepting Form I-134A while it reviews the categorical parole processes, and its page still carries that notice with no reopening date. Be wary of anyone charging you to file that form. Individual parole on Form I-131 still exists, under strict criteria.' },
    ]; },
  },
});
