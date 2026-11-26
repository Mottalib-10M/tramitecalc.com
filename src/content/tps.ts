import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';
const d = (H: Helpers) => {
  const t = H.P.tps, ini = H.M.costoTps(true), re = H.M.costoTps(false), ead = H.M.costoEad('tps', false, true), eadR = H.M.costoEad('tps', true, true);
  const by = (id: string) => H.M.tpsDe(id)!;
  return { t, ini, re, ead, eadR, by, pag: H.date(t.paginaFecha) };
};
const filas = (H: Helpers, es: boolean) => H.P.tps.paises.filter((p) => p.estado !== 'anterior').map((p) => [p[H.lang], p.estado === 'vigente' ? (es ? 'Vigente' : 'In effect') : (es ? 'Terminado' : 'Terminated'), p.fecha ? H.date(p.fecha) : (es ? 'Sin fecha publicada' : 'No date published')]);
export default defineGuide({
  id: 'tps', order: 40, mini: 'tps',
  related: ['permiso-de-trabajo', 'formulario-i-765', 'asilo-politico', 'parole-humanitario'],
  sources: ['tps', 'i821', 'g1055', 'fr2027'],
  es: {
    slug: 'tps', nav: 'TPS por país', card: 'Si el TPS de su país sigue vigente, desde cuándo terminó y cuánto cuesta inscribirse.',
    title: 'TPS hoy: estado por país, fechas de USCIS y tarifas 2026',
    description: 'TPS (Estatus de Protección Temporal): vea si el TPS de su país sigue vigente o terminó, la fecha que publica USCIS, y cuánto cuesta inscribirse o reinscribirse.',
    h1: 'TPS: ¿sigue vigente el de su país y hasta cuándo?',
    intro: 'El estatus TPS cambió para casi todos los países en 2025 y 2026. Elija su país y lea lo que USCIS publica hoy, con su fecha.',
    resume: (H) => { const { t, ini, re, by, pag } = d(H); const v = t.paises.filter((p) => p.estado === 'vigente').map((p) => p.es); return `<p>El TPS, o Estatus de Protección Temporal, protege de la deportación y permite trabajar a personas de países que el gobierno designa por guerra o desastre. Según la página de USCIS revisada el ${pag}, solo quedan cuatro países con designación vigente: ${v.join(', ')}. El TPS de Venezuela terminó: la designación de 2023 el ${H.date(t.venezuela2023)} y la de 2021 el ${H.date(by('ve').fecha!)}. El de Honduras y el de Nicaragua terminaron el ${H.date(by('hn').fecha!)}, y el de Haití el ${H.date(by('ht').fecha!)}. Para El Salvador, USCIS no publica una fecha: dice que anunciará su decisión más adelante y que, mientras tanto, quienes tienen TPS lo conservan. Inscribirse por primera vez cuesta ${H.usd(ini.total)} con los datos biométricos, y reinscribirse ${H.usd(re.total)}; el permiso de trabajo se paga aparte. Las fechas cambian con cada aviso oficial, de modo que conviene releer la fuente antes de actuar.</p>`; },
    body: (H) => { const { t, ini, re, ead, eadR, by } = d(H); return `<h2>Estado del TPS por país</h2>
${H.table(['País', 'Estado según USCIS', 'Fecha'], filas(H, true), `Página de USCIS revisada el ${H.date(t.paginaFecha)}`, ['l', 'l', 'l'])}
<p>La fecha de un país vigente es el fin de la designación publicada; la de un país terminado, el día en que la terminación surtió efecto. La designación del Líbano se prorrogó de forma automática hasta el ${H.date(by('lb').fecha!)}: pasada esa fecha, lo que vale es el nuevo aviso de USCIS. Afganistán, Camerún, Guinea, Liberia y Sierra Leona figuran como designaciones anteriores.</p>
<h2>TPS para venezolanos, hondureños y nicaragüenses</h2>
<p>Para Venezuela, la ${H.src('tps', 'página de USCIS')} indica que la Corte Suprema permitió el ${H.date(t.venezuela2023)} que la terminación de la designación de 2023 surtiera efecto de inmediato. Para Honduras, Nicaragua y Nepal, un juez federal de California anuló las terminaciones el ${H.date(t.litigioVacatur)}, pero la corte de apelaciones del noveno circuito suspendió esa orden el ${H.date(t.litigioStay)}. Resultado práctico hoy: las terminaciones siguen en efecto. Un litigio puede cambiar otra vez; no damos su desenlace por hecho.</p>
<h2>Cuánto cuesta el TPS</h2>
${H.table(['Trámite', 'Costo'], [['Primera inscripción, formulario I-821', H.usd(ini.form)], ['Reinscripción, formulario I-821', H.usd(re.form)], ['Datos biométricos', H.usd(ini.biometria)], ['Primer permiso de trabajo, en línea', H.usd(ead.total)], ['Renovación del permiso, en línea', H.usd(eadR.total)]], 'Tarifas vigentes desde el 16 de octubre de 2026', ['l', 'r'])}
<p>La tarifa de la primera inscripción viene de la ley H.R. 1 y no admite exención. El permiso de trabajo es opcional y se pide con el formulario I-765, junto con el I-821 o después.</p>
<h2>Si su TPS terminó</h2>
<p>Al terminar el TPS, terminan la protección y el permiso de trabajo ligados a él. Una solicitud de asilo pendiente, una visa U o una petición familiar siguen su propio camino. Es el momento de consultar a un abogado o a un representante acreditado: vea también ${H.a('asilo-politico', 'el plazo del asilo')} y ${H.a('formulario-i-765', 'las fechas del permiso de trabajo')}.</p>`; },
    faqs: (H) => { const { t, ini, by } = d(H); return [
      { q: '¿El TPS de Venezuela sigue vigente?', a: `No, según USCIS. La designación de 2023 terminó cuando la Corte Suprema permitió el ${H.date(t.venezuela2023)} que la terminación surtiera efecto de inmediato, y la designación de 2021 terminó el ${H.date(by('ve').fecha!)}. Esa protección ya no está vigente. Quien tenía TPS venezolano debe revisar con un abogado qué otro estatus o solicitud pendiente tiene.` },
      { q: '¿Hasta cuándo dura el TPS de El Salvador?', a: `USCIS no publica hoy una fecha. Su página, revisada el ${H.date(t.paginaFecha)}, dice que se hará un anuncio sobre el TPS de El Salvador en el momento oportuno y que, hasta entonces, los salvadoreños presentes en el país con TPS conservan la protección. No escriba una fecha que la agencia no ha dado: relea la página antes de cualquier decisión.` },
      { q: '¿Cuánto cuesta reinscribirse al TPS?', a: `La reinscripción con el formulario I-821 no tiene tarifa de formulario, pero se pagan ${H.usd(ini.biometria)} por los datos biométricos. Si además renueva el permiso de trabajo, se suma el costo del formulario I-765 de su categoría. La primera inscripción sí lleva la tarifa de la ley H.R. 1. Solo se puede pedir exención de la tarifa biométrica.` },
      { q: '¿Qué significa que un juez anuló la terminación del TPS de Honduras?', a: `Un juez federal del distrito norte de California dictó el ${H.date(t.litigioVacatur)} una orden que dejaba sin efecto las terminaciones de Honduras, Nicaragua y Nepal. La corte de apelaciones suspendió esa orden el ${H.date(t.litigioStay)}, de modo que las terminaciones siguen aplicándose mientras continúa la apelación. El caso no ha terminado.` },
    ]; },
  },
  en: {
    slug: 'tps-status-by-country', nav: 'TPS by country', card: 'Whether TPS for your country is still in effect, when it ended and what registering costs.',
    title: 'TPS status by country today: USCIS dates and 2026 fees',
    description: 'Temporary Protected Status (TPS): see whether TPS for your country is still in effect or terminated, the date USCIS publishes, and what registering costs now.',
    h1: 'TPS: is it still in effect for your country, and until when?',
    intro: 'TPS changed for almost every country in 2025 and 2026. Choose your country and read what USCIS publishes today, with its date.',
    resume: (H) => { const { t, ini, re, by, pag } = d(H); const v = t.paises.filter((p) => p.estado === 'vigente').map((p) => p.en); return `<p>TPS, or Temporary Protected Status, shields people from deportation and lets them work when the government designates their country because of war or disaster. According to the USCIS page reviewed on ${pag}, only four countries still have a designation in effect: ${v.join(', ')}. TPS for Venezuela has ended: the 2023 designation on ${H.date(t.venezuela2023)} and the 2021 designation on ${H.date(by('ve').fecha!)}. TPS for Honduras and for Nicaragua ended on ${H.date(by('hn').fecha!)}, and for Haiti on ${H.date(by('ht').fecha!)}. For El Salvador, USCIS publishes no date: it says it will announce its decision later and that, until then, TPS holders keep their protection. Registering for the first time costs ${H.usd(ini.total)} with biometrics, and re-registering ${H.usd(re.total)}; the work permit is paid separately. Dates change with each official notice, so re-read the source before you act.</p>`; },
    body: (H) => { const { t, ini, re, ead, eadR, by } = d(H); return `<h2>TPS status by country</h2>
${H.table(['Country', 'Status per USCIS', 'Date'], filas(H, false), `USCIS page reviewed on ${H.date(t.paginaFecha)}`, ['l', 'l', 'l'])}
<p>For a country in effect, the date is the end of the published designation; for a terminated country, the day the termination took effect. Lebanon's designation was automatically extended through ${H.date(by('lb').fecha!)}: after that date, what counts is the new USCIS notice. Afghanistan, Cameroon, Guinea, Liberia and Sierra Leone are listed as earlier designations.</p>
<h2>TPS for Venezuelans, Hondurans and Nicaraguans</h2>
<p>For Venezuela, the ${H.src('tps', 'USCIS page')} states that on ${H.date(t.venezuela2023)} the Supreme Court allowed the termination of the 2023 designation to take immediate effect. For Honduras, Nicaragua and Nepal, a federal judge in California vacated the terminations on ${H.date(t.litigioVacatur)}, but the Ninth Circuit Court of Appeals stayed that order on ${H.date(t.litigioStay)}. The practical result today: the terminations remain in effect. Litigation can shift again; we do not take its outcome for granted.</p>
<h2>What TPS costs</h2>
${H.table(['Filing', 'Cost'], [['First registration, Form I-821', H.usd(ini.form)], ['Re-registration, Form I-821', H.usd(re.form)], ['Biometrics', H.usd(ini.biometria)], ['First work permit, online', H.usd(ead.total)], ['Permit renewal, online', H.usd(eadR.total)]], 'Fees in force since October 16, 2026', ['l', 'r'])}
<p>The first-registration fee comes from H.R. 1 and cannot be waived. The work permit is optional and is requested on Form I-765, with the I-821 or later.</p>
<h2>If your TPS has ended</h2>
<p>When TPS ends, the protection and the work permit tied to it end too. A pending asylum application, a U visa or a family petition each follow their own path. This is the time to consult an attorney or accredited representative: see also ${H.a('asilo-politico', 'the asylum deadline')} and ${H.a('formulario-i-765', 'the work permit dates')}.</p>`; },
    faqs: (H) => { const { t, ini, by } = d(H); return [
      { q: 'Is TPS for Venezuela still in effect?', a: `No, according to USCIS. The 2023 designation ended when the Supreme Court allowed, on ${H.date(t.venezuela2023)}, the termination to take immediate effect, and the 2021 designation ended on ${H.date(by('ve').fecha!)}. That protection is no longer in effect. Anyone who held Venezuelan TPS should review with an attorney what other status or pending application they have.` },
      { q: 'How long does TPS for El Salvador last?', a: `USCIS publishes no date today. Its page, reviewed on ${H.date(t.paginaFecha)}, says an announcement on El Salvador's TPS will be made at the appropriate time and that, until then, Salvadorans present in the country under TPS retain protection. Do not write down a date the agency has not given: re-read the page before any decision.` },
      { q: 'How much does it cost to re-register for TPS?', a: `Re-registering on Form I-821 carries no form fee, but you pay ${H.usd(ini.biometria)} for biometrics. If you also renew the work permit, add the Form I-765 cost for your category. First registration does carry the H.R. 1 fee. A waiver can be requested for the biometrics fee only.` },
      { q: 'What does it mean that a judge vacated the end of TPS for Honduras?', a: `A federal judge in the Northern District of California issued an order on ${H.date(t.litigioVacatur)} setting aside the terminations for Honduras, Nicaragua and Nepal. The court of appeals stayed that order on ${H.date(t.litigioStay)}, so the terminations keep applying while the appeal continues. The case is not over.` },
    ]; },
  },
});
