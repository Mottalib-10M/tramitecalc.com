import { tpsDe, costoTps, costoEad, tpsFechaPasada, P } from '../engine';
import { T, usd, fecha, aviso, leido, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** TPS : statut du pays tel que USCIS le publie, date, et frais d'inscription. */
export default (l: L): MiniSpec => ({
  title: T(l, 'El TPS de su país, hoy', 'TPS for your country, today'),
  cta: T(l, 'Calcular el permiso de trabajo por TPS', 'Work out the TPS work permit fee'),
  ensuite: { texte: T(l, 'Lea en la página de USCIS de su país quién puede inscribirse y en qué plazo.', 'Read on the USCIS page for your country who can register and by when.'), lien: [T(l, 'TPS en USCIS →', 'TPS at USCIS →'), P.sources.tps.url] },
  inputs: [{ id: 'pais', label: T(l, 'País', 'Country'), def: 0, choisir: T(l, 'Elija su país', 'Choose your country'), rapides: ['5', '6', '1', '9'], options: P.tps.paises.map((p, i) => ({ value: String(i + 1), label: p[l] })) }],
  run: (v) => {
    const p = tpsDe(P.tps.paises[v.pais - 1]?.id ?? '')!; const t = P.tps;
    const ini = costoTps(true), re = costoTps(false), ead = costoEad('tps', false, true);
    const nota: Record<string, string> = {
      sinFecha: T(l, 'USCIS anunciará su decisión «en el momento oportuno»; mientras tanto, quienes ya tienen TPS conservan la protección.', 'USCIS will announce its decision “at the appropriate time”; until then, people who already hold TPS keep their protection.'),
      terminacion: T(l, `El DHS publicó el ${fecha(t.lbTerminacionAviso, l)} la terminación de la designación: el TPS y los permisos de trabajo ligados a él terminan el ${fecha(p.fecha ?? '', l)}. Página de USCIS revisada el ${fecha(t.lbRevisado, l)}.`, `DHS posted the termination of the designation on ${fecha(t.lbTerminacionAviso, l)}: TPS and the work permits tied to it end on ${fecha(p.fecha ?? '', l)}. USCIS page reviewed on ${fecha(t.lbRevisado, l)}.`),
      terminacionSd: T(l, `El DHS publicó el ${fecha(t.sdTerminacionPublicacion, l)} en el Federal Register (91 FR 83270) la terminación de la designación: el TPS termina el ${fecha(p.fecha ?? '', l)} a las 11:59 p. m. El aviso prorroga hasta esa fecha ciertos permisos de trabajo ligados a él (categoría A-12 o C-19). Aviso leído el ${fecha(t.sdRevisado, l)}.`, `DHS published the termination of the designation in the Federal Register (91 FR 83270) on ${fecha(t.sdTerminacionPublicacion, l)}: TPS ends at 11:59 p.m. on ${fecha(p.fecha ?? '', l)}. The notice extends through that date certain work permits tied to it (category A-12 or C-19). Notice read on ${fecha(t.sdRevisado, l)}.`),
      litigio: T(l, `Un juez federal anuló la terminación el ${fecha(t.litigioVacatur, l)}, pero la corte de apelaciones suspendió esa orden el ${fecha(t.litigioStay, l)}: la terminación sigue en efecto.`, `A federal judge vacated the termination on ${fecha(t.litigioVacatur, l)}, but the appeals court stayed that order on ${fecha(t.litigioStay, l)}: the termination remains in effect.`),
      scotus: T(l, `USCIS cita la decisión de la Corte Suprema del ${fecha(t.scotus, l)} sobre las terminaciones de TPS.`, `USCIS cites the Supreme Court decision of ${fecha(t.scotus, l)} on TPS terminations.`),
      venezuela: T(l, `La designación de 2023 terminó el ${fecha(t.venezuela2023, l)}; la de 2021, el ${fecha(p.fecha ?? '', l)}.`, `The 2023 designation ended on ${fecha(t.venezuela2023, l)}; the 2021 designation on ${fecha(p.fecha ?? '', l)}.`),
    };
    // Jour du lecteur (le calcul tourne dans son navigateur) : une date de fin publiée et passée n'est plus affichée comme « en vigueur ».
    const pasada = tpsFechaPasada(p, new Date().toISOString().slice(0, 10));
    const vigente = p.estado === 'vigente' && !pasada;
    const estado = pasada ? T(l, 'Fecha publicada ya pasada: verifique en USCIS', 'Published end date has passed: check USCIS') : vigente ? T(l, 'Vigente', 'In effect') : p.estado === 'terminado' ? T(l, `Terminado el ${fecha(p.fecha ?? '', l)}`, `Terminated on ${fecha(p.fecha ?? '', l)}`) : T(l, 'Designación anterior, ya terminada', 'Earlier designation, now ended');
    return {
      reponse: estado,
      head: [T(l, `TPS de ${p.es}, fecha publicada por USCIS`, `TPS for ${p.en}, date published by USCIS`), p.fecha ? fecha(p.fecha, l) : T(l, 'sin fecha publicada', 'no date published')],
      ensuite: pasada ? { texte: T(l, 'Lea la página de USCIS de su país antes de actuar: la fecha publicada ya pasó.', 'Read the USCIS page for your country before you act: the published date has passed.'), lien: p.id === 'sd' ? [T(l, 'Aviso sobre Sudán en el Federal Register →', 'Sudan notice in the Federal Register →'), P.sources.frSdFin.url] : [T(l, 'TPS del Líbano en USCIS →', 'TPS for Lebanon at USCIS →'), P.sources.tpsLb.url] }
        : vigente ? { texte: T(l, 'Vigente no quiere decir que usted califique: lea en la página de USCIS de su país quién puede inscribirse y en qué plazo.', 'In effect does not mean you qualify: read on the USCIS page for your country who can register and by when.'), lien: [T(l, 'TPS en USCIS →', 'TPS at USCIS →'), P.sources.tps.url] }
        : { texte: T(l, 'Para su caso, consulte a un abogado o a un representante acreditado por el Departamento de Justicia.', 'For your case, see an attorney or a DOJ-accredited representative.') },
      alert: p.nota ? nota[p.nota] : undefined,
      rows: vigente ? [
        [T(l, 'Primera inscripción (I-821 y datos biométricos)', 'First registration (I-821 and biometrics)'), usd(ini.total, l)],
        [T(l, 'Reinscripción (I-821 y datos biométricos)', 'Re-registration (I-821 and biometrics)'), usd(re.total, l)],
        [T(l, 'Primer permiso de trabajo, en línea (opcional)', 'First work permit, online (optional)'), usd(ead.total, l)],
      ] : [[T(l, 'Protección por TPS', 'TPS protection'), pasada ? T(l, 'Sin confirmar después de esa fecha', 'Not confirmed after that date') : T(l, 'La designación ya no está vigente', 'The designation is no longer in effect')]],
      note: aviso(l),
      sources: leido(l, T(l, `Página de USCIS sobre el TPS, revisada el ${fecha(t.paginaFecha, l)}; formulario G-1055, edición 11/30/26, releída el 10 de diciembre de 2026`, `USCIS TPS page, reviewed on ${fecha(t.paginaFecha, l)}; Form G-1055, edition 11/30/26, re-read on December 10, 2026`)),
    };
  },
});
