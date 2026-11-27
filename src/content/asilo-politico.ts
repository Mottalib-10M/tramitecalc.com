import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const d = (H: Helpers) => {
  const ex = H.P.exemple.valeurs, p = H.M.plazoAsilo(ex.llegada), f = H.P.fy['2027'].hr1, f6 = H.P.fy['2026'].hr1, a = H.P.asilo;
  return { ex, p, f, f6, a, c3: H.M.costoAsilo(3), msL: H.date(H.P.msL) };
};
export default defineGuide({
  id: 'asilo-politico', order: 30, mini: 'asilo',
  related: ['formulario-i-765', 'permiso-de-trabajo', 'visa-u', 'parole-humanitario'],
  sources: ['cfr2084', 'i589', 'g1055', 'fr2027'],
  es: {
    slug: 'asilo-politico', nav: 'Asilo: plazo y costo', card: 'Su último día para pedir asilo y lo que se paga al presentar y cada año.',
    title: 'Asilo político en EE. UU.: plazo de un año y costo (2026)',
    description: 'Asilo político en Estados Unidos: calcule su último día para presentar el formulario I-589 (plazo de un año) y cuánto cuesta al presentar y por cada año.',
    h1: 'Asilo político: hasta cuándo puede pedirlo y cuánto cuesta',
    intro: 'El asilo tiene un plazo de un año desde su última llegada y, desde 2025, dos tarifas. Escriba su fecha de llegada y vea su último día.',
    resume: (H) => { const { ex, p, f, a } = d(H); return `<p>El asilo político, que mucha gente llama también asilo humanitario, se pide con el formulario I-589. La ley da un año desde la última llegada a Estados Unidos, y el plazo se cuenta desde esa fecha. Si ese día cae en sábado, domingo o feriado, el plazo pasa al siguiente día hábil. Cuenta la fecha en que USCIS recibe la solicitud, salvo que usted pruebe con documentos claros que la envió por correo dentro del año. Pedir asilo dejó de ser gratis: el solicitante principal paga ${H.usd(f.i589)} al presentar y ${H.usd(f.asiloAnual)} por cada año que el caso siga pendiente. USCIS avisa de la tarifa anual y da ${a.aafPagoDias} días para pagarla en línea. Ninguna de las dos admite exención de pago. Pasado el año, solo cambios de circunstancias o circunstancias extraordinarias permiten presentar tarde, y eso lo decide el oficial o el juez.</p>`; },
    exemple: (H) => { const { ex, p, f } = d(H); return [`María llegó el ${H.date(ex.llegada)}`, `<p>Su último día para presentar el asilo es el ${H.date(p.limite)}. Al presentar paga ${H.usd(f.i589)}; si su caso sigue pendiente, ${H.usd(f.asiloAnual)} más por cada año.</p>`]; },
    body: (H) => { const { f, f6, a, c3, msL } = d(H); return `<h2>Cómo se cuenta el año</h2>
<p>El ${H.src('cfr2084', 'reglamento 8 CFR 208.4')} cuenta el año desde la fecha de su última llegada. Una salida y un regreso posteriores cambian esa fecha, pero un viaje también puede dañar su caso por otros motivos: no viaje sin consultar. Si su solicitud se presenta ante un juez de inmigración, vale la fecha en que el tribunal la recibe.</p>
<p>La calculadora da el último día según el reglamento. No lo use como meta: una solicitud devuelta por incompleta no detiene el plazo, y corregirla toma días.</p>
<h2>Las dos tarifas del asilo</h2>
${H.table(['Tarifa', 'Hasta el 15 de octubre de 2026', 'Desde el 16 de octubre de 2026'], [['Al presentar el formulario I-589', H.usd(f6.i589), H.usd(f.i589)], ['Por cada año pendiente', H.usd(f6.asiloAnual), H.usd(f.asiloAnual)]], 'Tarifas de asilo de la ley H.R. 1, solicitante principal', ['l', 'r', 'r'])}
<p>La tarifa anual solo la debe el solicitante principal, no el cónyuge ni los hijos incluidos. Según la ${H.src('i589', 'página del formulario I-589')}, USCIS envía un aviso a quien debe pagarla y, mientras siga sin pagar, no puede aprobar el asilo. Un caso que lleva tres años pendiente habrá costado ${H.usd(c3.total)} con las tarifas de hoy.</p>
<h2>La excepción Ms. L.</h2>
<p>Desde el ${msL}, USCIS no cobra estas tarifas a los miembros de la clase del acuerdo Ms. L. ni a sus familiares calificados. Deben presentar en papel y escribir su condición en la primera página. El gobierno ha dicho que no está de acuerdo con esa decisión y que estudia sus opciones.</p>
<h2>Si ya pasó el año</h2>
<p>El reglamento admite una solicitud tardía por cambios que afectan su derecho al asilo o por circunstancias extraordinarias ligadas al retraso, como una enfermedad grave, siempre que presente en un tiempo razonable. Es un juicio caso por caso: hable con un abogado o un representante acreditado antes de presentar. Después de presentar, vea ${H.a('formulario-i-765', 'cuándo puede pedir el permiso de trabajo')}.</p>`; },
    faqs: (H) => { const { f, a } = d(H); return [
      { q: '¿El plazo de un año para el asilo cuenta desde mi primera entrada o desde la última?', a: 'Desde la última llegada a Estados Unidos. El reglamento dice que el año se calcula a partir de esa fecha. Si usted entró, salió y volvió a entrar, cuenta el último ingreso. Aun así, salir del país mientras prepara un asilo puede perjudicar gravemente su caso, de modo que la regla no debe leerse como una forma de ganar tiempo.' },
      { q: '¿Qué pasa si mi último día para pedir asilo cae en domingo?', a: 'El plazo se extiende hasta el final del siguiente día que no sea sábado, domingo ni feriado legal. La calculadora aplica esa regla con los feriados federales. Recuerde que lo que cuenta es la recepción por USCIS, no el envío; solo una prueba documental clara del envío por correo dentro del año permite usar la fecha del correo.' },
      { q: `¿Tengo que pagar los ${H.usd(f.asiloAnual)} del asilo cada año aunque USCIS no me haya escrito?`, a: `La tarifa anual se paga cuando USCIS le envía el aviso. Desde ese aviso tiene ${a.aafPagoDias} días para pagar en línea con su número A y el número de recibo del aviso. Mientras la tarifa esté pendiente de pago, USCIS no puede aprobar su asilo. No se paga por correo y no se puede pedir exención.` },
      { q: '¿Mis hijos pagan también la tarifa de asilo?', a: `No por separado. La tarifa de ${H.usd(f.i589)} al presentar y la tarifa anual corresponden al solicitante principal del formulario I-589. El cónyuge y los hijos incluidos en esa misma solicitud no pagan una tarifa propia. Si un familiar presenta su propio formulario como solicitante principal, entonces sí paga las suyas.` },
    ]; },
  },
  en: {
    slug: 'asylum-deadline-cost', nav: 'Asylum: deadline and cost', card: 'Your last day to file for asylum and what is paid at filing and each year.',
    title: 'Asylum in the US: one-year deadline and cost in 2026',
    description: 'Asylum in the United States: work out your last day to file Form I-589 under the one-year deadline, and what it costs at filing and for each year pending.',
    h1: 'Asylum: how long you have to file and what it costs',
    intro: 'Asylum has a one-year deadline from your last arrival and, since 2025, two fees. Enter your arrival date and see your last day.',
    resume: (H) => { const { ex, p, f, a } = d(H); return `<p>You apply for asylum on Form I-589. The law gives one year from your last arrival in the United States, and the deadline runs from that date. If that day falls on a Saturday, Sunday or holiday, the deadline moves to the next business day. What counts is the date USCIS receives the application, unless you show clear documentary proof that you mailed it within the year. Asylum is no longer free to file: the principal applicant pays ${H.usd(f.i589)} at filing and ${H.usd(f.asiloAnual)} for each year the case stays pending. USCIS sends a notice for the annual fee and gives ${a.aafPagoDias} days to pay it online. Neither fee can be waived. After the year has passed, only changed circumstances or extraordinary circumstances allow a late filing, and the officer or judge decides that.</p>`; },
    exemple: (H) => { const { ex, p, f } = d(H); return [`María arrived on ${H.date(ex.llegada)}`, `<p>Her last day to file for asylum is ${H.date(p.limite)}. She pays ${H.usd(f.i589)} at filing and, if her case stays pending, ${H.usd(f.asiloAnual)} more for each year.</p>`]; },
    body: (H) => { const { f, f6, a, c3, msL } = d(H); return `<h2>How the year is counted</h2>
<p>${H.src('cfr2084', 'Regulation 8 CFR 208.4')} counts the year from the date of your last arrival. Leaving and returning later changes that date, but a trip can also harm your case for other reasons: do not travel without advice. If your application is filed with an immigration judge, the date the court receives it is the one that counts.</p>
<p>The calculator gives the last day under the regulation. Do not treat it as a target: an application returned as incomplete does not stop the clock, and fixing it takes days.</p>
<h2>The two asylum fees</h2>
${H.table(['Fee', 'Through October 15, 2026', 'Since October 16, 2026'], [['When filing Form I-589', H.usd(f6.i589), H.usd(f.i589)], ['For each year pending', H.usd(f6.asiloAnual), H.usd(f.asiloAnual)]], 'H.R. 1 asylum fees, principal applicant', ['l', 'r', 'r'])}
<p>Only the principal applicant owes the annual fee, not the spouse or children included. According to the ${H.src('i589', 'Form I-589 page')}, USCIS sends a notice to whoever must pay it and, while it stays unpaid, cannot approve the asylum application. A case pending for three years will have cost ${H.usd(c3.total)} at today's fees.</p>
<h2>The Ms. L. exception</h2>
<p>Since ${msL}, USCIS has not collected these fees from members of the Ms. L. settlement class or their qualifying family members. They must file on paper and write their status on the first page. The government has said it does not agree with that decision and is weighing its options.</p>
<h2>If the year has already passed</h2>
<p>The regulation allows a late application for changes that affect your eligibility for asylum, or for extraordinary circumstances tied to the delay, such as serious illness, provided you file within a reasonable time. It is a case-by-case judgment: speak to an attorney or accredited representative before filing. After you file, see ${H.a('formulario-i-765', 'when you can apply for a work permit')}.</p>`; },
    faqs: (H) => { const { f, a } = d(H); return [
      { q: 'Does the one-year asylum deadline run from my first entry or my last?', a: 'From your last arrival in the United States. The regulation says the year is calculated from that date. If you entered, left and came back, the last entry counts. Even so, leaving the country while preparing an asylum claim can seriously damage your case, so the rule should not be read as a way to buy time.' },
      { q: 'What if my last day to file for asylum falls on a Sunday?', a: 'The period runs until the end of the next day that is not a Saturday, Sunday or legal holiday. The calculator applies that rule with the federal holidays. Remember that receipt by USCIS is what counts, not mailing; only clear documentary proof of mailing within the year lets you rely on the mailing date.' },
      { q: `Must I pay the ${H.usd(f.asiloAnual)} asylum fee every year even if USCIS has not written to me?`, a: `The annual fee is paid when USCIS sends you the notice. From that notice you have ${a.aafPagoDias} days to pay online, using your A-number and the receipt number on the notice. While the fee remains payable, USCIS cannot approve your asylum application. It cannot be paid by mail and no waiver can be requested.` },
      { q: 'Do my children pay the asylum fee too?', a: `Not separately. The ${H.usd(f.i589)} filing fee and the annual fee fall on the principal applicant on Form I-589. A spouse and children included in that same application pay no fee of their own. If a relative files their own form as a principal applicant, they then pay their own fees.` },
    ]; },
  },
});
