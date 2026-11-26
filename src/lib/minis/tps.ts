import { tpsDe, costoTps, costoEad, P } from '../engine';
import { T, usd, fecha, aviso, leido, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** TPS : statut du pays tel que USCIS le publie, date, et frais d'inscription. */
export default (l: L): MiniSpec => ({
  title: T(l, 'El TPS de su país, hoy', 'TPS for your country, today'),
  cta: T(l, 'Calcular el permiso de trabajo por TPS', 'Work out the TPS work permit fee'),
  inputs: [{ id: 'pais', label: T(l, 'País', 'Country'), def: 0, choisir: T(l, 'Elija su país', 'Choose your country'), rapides: ['5', '6', '1', '9'], options: P.tps.paises.map((p, i) => ({ value: String(i + 1), label: p[l] })) }],
  run: (v) => {
    const p = tpsDe(P.tps.paises[v.pais - 1]?.id ?? '')!; const t = P.tps;
    const ini = costoTps(true), re = costoTps(false), ead = costoEad('tps', false, true);
    const nota: Record<string, string> = {
      sinFecha: T(l, 'USCIS anunciará su decisión «en el momento oportuno»; mientras tanto, quienes ya tienen TPS conservan la protección.', 'USCIS will announce its decision “at the appropriate time”; until then, people who already hold TPS keep their protection.'),
      prorroga: T(l, `Designación prorrogada automáticamente hasta el ${fecha(p.fecha ?? '', l)}. Después de esa fecha, relea la página de USCIS.`, `Designation automatically extended through ${fecha(p.fecha ?? '', l)}. After that date, check the USCIS page again.`),
      litigio: T(l, `Un juez federal anuló la terminación el ${fecha(t.litigioVacatur, l)}, pero la corte de apelaciones suspendió esa orden el ${fecha(t.litigioStay, l)}: la terminación sigue en efecto.`, `A federal judge vacated the termination on ${fecha(t.litigioVacatur, l)}, but the appeals court stayed that order on ${fecha(t.litigioStay, l)}: the termination remains in effect.`),
      scotus: T(l, `USCIS cita la decisión de la Corte Suprema del ${fecha(t.scotus, l)} sobre las terminaciones de TPS.`, `USCIS cites the Supreme Court decision of ${fecha(t.scotus, l)} on TPS terminations.`),
      venezuela: T(l, `La designación de 2023 terminó el ${fecha(t.venezuela2023, l)}; la de 2021, el ${fecha(p.fecha ?? '', l)}.`, `The 2023 designation ended on ${fecha(t.venezuela2023, l)}; the 2021 designation on ${fecha(p.fecha ?? '', l)}.`),
    };
    const vigente = p.estado === 'vigente';
    const estado = vigente ? T(l, 'Vigente', 'In effect') : p.estado === 'terminado' ? T(l, `Terminado el ${fecha(p.fecha ?? '', l)}`, `Terminated on ${fecha(p.fecha ?? '', l)}`) : T(l, 'Designación anterior, ya terminada', 'Earlier designation, now ended');
    return {
      head: [T(l, `TPS de ${p.es}, según USCIS`, `TPS for ${p.en}, per USCIS`), estado],
      alert: p.nota ? nota[p.nota] : undefined,
      rows: vigente ? [
        [T(l, 'Primera inscripción (I-821 y datos biométricos)', 'First registration (I-821 and biometrics)'), usd(ini.total, l)],
        [T(l, 'Reinscripción (I-821 y datos biométricos)', 'Re-registration (I-821 and biometrics)'), usd(re.total, l)],
        [T(l, 'Primer permiso de trabajo, en línea (opcional)', 'First work permit, online (optional)'), usd(ead.total, l)],
      ] : [[T(l, 'Protección por TPS', 'TPS protection'), T(l, 'La designación ya no está vigente', 'The designation is no longer in effect')]],
      note: aviso(l),
      sources: leido(l, T(l, `Página de USCIS sobre el TPS, revisada el ${fecha(t.paginaFecha, l)}; formulario G-1055, edición 11/19/26`, `USCIS TPS page, reviewed on ${fecha(t.paginaFecha, l)}; Form G-1055, edition 11/19/26`)),
    };
  },
});
