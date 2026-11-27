import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const d = (H: Helpers) => {
  const ex = H.P.exemple.valeurs, r = H.M.relojAsilo(ex.i589), p = H.M.prorrogaEad(ex.presenta, ex.eadFin), a = H.P.asilo, e = H.P.ead;
  return { ex, r, p, a, e, corte: H.date(e.autoExtFin) };
};
export default defineGuide({
  id: 'formulario-i-765', order: 20, mini: 'eadfechas',
  related: ['permiso-de-trabajo', 'asilo-politico', 'tps'],
  sources: ['cfr2087', 'cfr274a13', 'frEad', 'i765'],
  es: {
    slug: 'formulario-i-765', nav: 'Fechas del formulario I-765', card: 'Desde qué día puede pedir el permiso y si sigue valiendo mientras lo renueva.',
    title: 'Formulario I-765 de USCIS: desde cuándo pedirlo y renovar',
    description: 'Formulario I-765 de USCIS: calcule el día en que puede pedir el permiso de trabajo por asilo (150 días) y si su permiso sigue valiendo mientras lo renueva.',
    h1: 'Formulario I-765: sus fechas para pedir y renovar el permiso',
    intro: 'Dos fechas deciden su formulario I-765: el primer día en que USCIS lo acepta y el día en que su permiso actual deja de valer. Calcule las dos.',
    resume: (H) => { const { ex, r, p, a, e, corte } = d(H); return `<p>El formulario I-765 es la solicitud de autorización de empleo de USCIS. Quien pidió asilo no puede presentarlo de inmediato: el reglamento exige esperar ${a.eadDias} días desde que USCIS recibió una solicitud de asilo completa, y prohíbe emitir el permiso antes de ${a.eadMinDias} días. En las renovaciones, la regla cambió: las presentadas desde el ${corte} ya no prorrogan el permiso de forma automática, de modo que el permiso termina en la fecha impresa en la tarjeta. Los retrasos que usted pida o cause no cuentan en esos plazos. USCIS acepta la renovación hasta ${e.renovarDesdeDias} días antes del vencimiento impreso en la tarjeta y recomienda presentarla al menos ${e.renovarMinDias} días antes. Presentar tarde puede dejarle semanas o meses sin poder trabajar legalmente.</p>`; },
    exemple: (H) => { const { ex, r, p } = d(H); return [`Asilo recibido el ${H.date(ex.i589)}; tarjeta que vence el ${H.date(ex.eadFin)}`, `<p>Primer permiso: puede presentar el I-765 desde el ${H.date(r.presentar)}, y USCIS no puede emitirlo antes del ${H.date(r.emitir)}. Renovación de una tarjeta que vence el ${H.date(ex.eadFin)}: USCIS la acepta desde el ${H.date(p.renovarDesde)}.</p>`]; },
    body: (H) => { const { a, e, corte } = d(H); return `<h2>El reloj de ${a.eadDias} días del asilo</h2>
<p>El ${H.src('cfr2087', 'reglamento 8 CFR 208.7')} cuenta desde el día en que USCIS recibe un formulario I-589 completo. Si la solicitud se devuelve por incompleta, el reloj no empieza. Los retrasos que usted pide o causa, como faltar a la cita de huellas sin motivo, no se cuentan. Una vez presentado el I-765, USCIS tiene ${a.uscisDias} días para decidir, pero no puede emitir la tarjeta antes del día ${a.eadMinDias}. Si el asilo se niega antes, el permiso se niega también.</p>
<p>La calculadora aplica el reglamento en vigor. Si una propuesta de cambio se convierte en regla final, la fecha de esta página cambiará ese mismo día.</p>
<h2>Renovar: ya no hay prórroga automática</h2>
<p>Hasta el ${corte}, quien presentaba la renovación a tiempo conservaba el derecho a trabajar hasta ${e.autoExtDias} días más con la tarjeta vencida y el recibo. Una regla provisional eliminó esa prórroga para las renovaciones presentadas desde ese día, y la ${H.src('frEad', 'regla final del 14 de octubre de 2026')} la confirmó. Las renovaciones presentadas antes conservan su prórroga.</p>
${H.table(['Renovación presentada', 'Prórroga automática'], [[`Antes del ${corte}`, `Hasta ${e.autoExtDias} días`], [`Desde el ${corte}`, 'Ninguna']], 'Regla del 8 CFR 274a.13', ['l', 'l'])}
<h2>Formulario I-765 de USCIS: cuándo enviar la renovación</h2>
<p>La ${H.src('i765', 'página del formulario I-765')} dice que USCIS acepta la renovación hasta ${e.renovarDesdeDias} días antes del vencimiento y recomienda, en general, presentarla al menos ${e.renovarMinDias} días antes. Sin prórroga, cada día de retraso de USCIS después del vencimiento es un día sin trabajar: lo prudente es presentar al abrirse la ventana.</p>
<h2>El caso del TPS</h2>
<p>Los permisos por TPS siguen otra lógica: cuando el gobierno prorroga la designación de un país, el aviso del Federal Register puede prorrogar también las tarjetas. Vea el estado de su país en ${H.a('tps', 'la página del TPS')} y el costo en ${H.a('permiso-de-trabajo', 'la calculadora de tarifas')}.</p>`; },
    faqs: (H) => { const { a, e, corte } = d(H); return [
      { q: `¿Puedo presentar el formulario I-765 antes de los ${a.eadDias} días de mi asilo?`, a: `No. USCIS rechaza el formulario si llega antes de que pasen ${a.eadDias} días desde la recepción de un asilo completo, y usted pierde tiempo. La única excepción del reglamento es el asilo recomendado para aprobación: en ese caso puede pedir el permiso al recibir el aviso. El reloj corre desde la recepción de una solicitud completa, no desde su llegada al país.` },
      { q: '¿Qué pasa si mi permiso de trabajo vence y la renovación sigue pendiente?', a: `Si presentó la renovación desde el ${corte}, su autorización termina el día que vence la tarjeta y no puede trabajar hasta recibir la nueva. Si la presentó antes de esa fecha y su categoría tenía prórroga, conserva hasta ${e.autoExtDias} días adicionales contados desde el día siguiente al vencimiento impreso.` },
      { q: '¿Con cuánta anticipación conviene renovar el permiso de trabajo?', a: `USCIS recibe la renovación hasta ${e.renovarDesdeDias} días antes del vencimiento, y su página recomienda presentarla como mínimo ${e.renovarMinDias} días antes. Desde que desapareció la prórroga automática, esperar no tiene ninguna ventaja: si USCIS decide después del vencimiento, usted queda sin autorización durante ese intervalo. Anote la fecha de apertura de su ventana y prepare antes los documentos.` },
      { q: '¿El reloj del asilo se detiene si USCIS me pide más pruebas?', a: 'Sí, en parte. El reglamento alarga los plazos por el tiempo que pasa entre la solicitud de pruebas de USCIS y la llegada de su respuesta. También descuenta cualquier retraso pedido o causado por el solicitante, por ejemplo reprogramar una entrevista. Por eso la fecha de la calculadora es la más temprana posible, no una fecha garantizada.' },
    ]; },
  },
  en: {
    slug: 'form-i-765-dates', nav: 'Form I-765 dates', card: 'The first day you can file for a permit, and whether it stays valid while you renew.',
    title: 'Form I-765 dates: when to file and renew your work permit',
    description: 'USCIS Form I-765: work out the first day you can file for an asylum-based work permit (150 days) and whether your current permit stays valid during renewal.',
    h1: 'Form I-765: your dates to file and renew the permit',
    intro: 'Two dates decide your Form I-765: the first day USCIS will accept it and the day your current permit stops being valid. Work out both.',
    resume: (H) => { const { ex, r, p, a, e, corte } = d(H); return `<p>Form I-765 is the USCIS application for employment authorization. Someone who applied for asylum cannot file it right away: the regulation requires a wait of ${a.eadDias} days from the day USCIS received a complete asylum application, and bars issuing the permit before ${a.eadMinDias} days. For renewals the rule has changed: those filed on or after ${corte} no longer extend the permit automatically, so the permit ends on the date printed on the card. Delays you request or cause do not count toward those periods. USCIS accepts a renewal up to ${e.renovarDesdeDias} days before the expiry printed on the card and recommends filing at least ${e.renovarMinDias} days before. Filing late can leave you weeks or months unable to work lawfully.</p>`; },
    exemple: (H) => { const { ex, r, p } = d(H); return [`Asylum received on ${H.date(ex.i589)}; card expiring on ${H.date(ex.eadFin)}`, `<p>First permit: Form I-765 can be filed from ${H.date(r.presentar)}, and USCIS cannot issue it before ${H.date(r.emitir)}. Renewal of a card expiring on ${H.date(ex.eadFin)}: USCIS accepts it from ${H.date(p.renovarDesde)}.</p>`]; },
    body: (H) => { const { a, e, corte } = d(H); return `<h2>The ${a.eadDias}-day asylum clock</h2>
<p>${H.src('cfr2087', 'Regulation 8 CFR 208.7')} counts from the day USCIS receives a complete Form I-589. If the application is returned as incomplete, the clock does not start. Delays you request or cause, such as missing a fingerprint appointment without good cause, are not counted. Once the I-765 is filed, USCIS has ${a.uscisDias} days to decide, but cannot issue the card before day ${a.eadMinDias}. If asylum is denied first, the permit is denied too.</p>
<p>The calculator applies the regulation in force. If a proposed change becomes a final rule, the date on this page will change that same day.</p>
<h2>Renewing: no more automatic extension</h2>
<p>Until ${corte}, anyone who filed a timely renewal kept the right to work for up to ${e.autoExtDias} more days with the expired card and the receipt. An interim rule removed that extension for renewals filed from that day on, and the ${H.src('frEad', 'final rule of October 14, 2026')} confirmed it. Renewals filed earlier keep their extension.</p>
${H.table(['Renewal filed', 'Automatic extension'], [[`Before ${corte}`, `Up to ${e.autoExtDias} days`], [`On or after ${corte}`, 'None']], 'Rule in 8 CFR 274a.13', ['l', 'l'])}
<h2>Form I-765 dates for a renewal</h2>
<p>The ${H.src('i765', 'Form I-765 page')} says USCIS accepts a renewal up to ${e.renovarDesdeDias} days before expiry and generally recommends filing at least ${e.renovarMinDias} days ahead. With no extension, every day USCIS takes past the expiry date is a day without work: the careful choice is to file when the window opens.</p>
<h2>The TPS case</h2>
<p>TPS permits follow a different logic: when the government extends a country's designation, the Federal Register notice may extend the cards as well. See your country's status on ${H.a('tps', 'the TPS page')} and the cost in ${H.a('permiso-de-trabajo', 'the fee calculator')}.</p>`; },
    faqs: (H) => { const { a, e, corte } = d(H); return [
      { q: `Can I file Form I-765 before my asylum case reaches ${a.eadDias} days?`, a: `No. USCIS rejects the form if it arrives before ${a.eadDias} days have passed since it received a complete asylum application, and you lose time. The one exception in the regulation is an asylum case recommended for approval: you may then apply once you get that notice. The clock runs from receipt of a complete application, not from your arrival in the country.` },
      { q: 'What happens if my work permit expires while the renewal is pending?', a: `If you filed the renewal on or after ${corte}, your authorization ends the day the card expires and you cannot work until the new one arrives. If you filed before that date and your category had the extension, you keep up to ${e.autoExtDias} extra days, counted from the day after the printed expiry.` },
      { q: 'How far ahead should I renew a work permit?', a: `USCIS takes a renewal up to ${e.renovarDesdeDias} days before expiry, and its page recommends filing at least ${e.renovarMinDias} days ahead. Since the automatic extension ended, waiting brings no benefit: if USCIS decides after the expiry date, you have no authorization in between. Note the day your window opens and get the documents ready before it.` },
      { q: 'Does the asylum clock stop if USCIS asks me for more evidence?', a: 'Yes, in part. The regulation extends the time periods by the time between a USCIS request for evidence and the arrival of your reply. It also leaves out any delay the applicant asked for or caused, such as rescheduling an interview. That is why the calculator date is the earliest possible one, not a guaranteed date.' },
    ]; },
  },
});
