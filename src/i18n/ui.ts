import type { Locale } from './routes';
const es = {
  updatedOn: 'Actualizado el', editorialPolicy: 'Política editorial', contactLabel: 'Contacto', reviewedBy: 'Revisado por',
  skipToContent: 'Ir al contenido', mainNav: 'Navegación principal', breadcrumbLabel: 'Ruta de navegación', breadcrumbHome: 'Inicio', menuOpen: 'Abrir el menú',
  faqTitle: 'Preguntas frecuentes', relatedCalculators: 'Otros trámites y calculadoras', sourcesTitle: 'Fuentes', writtenBy: 'Escrito por',
  asOf: 'Cifras de', lastUpdated: 'cifras revisadas el', footerValidated: 'Fuentes: tabla de tarifas G-1055 de USCIS, avisos del Federal Register, reglamentos federales (eCFR), IRS, U.S. Trustee Program y tribunales federales, citadas en cada página', footerBrowser: 'Sin registro · sin correo ni teléfono · resultado al instante · gratis',
  footerDisclaimer: 'Sitio independiente publicado por Radif Partners. No somos USCIS ni ninguna agencia del gobierno, no somos abogados ni notarios y no presentamos trámites: no damos asesoría legal sobre ningún caso, no vendemos nada y no cobramos comisiones. Las calculadoras aplican las reglas y tarifas publicadas en la fecha indicada; los resultados son una estimación orientativa. Para su caso, consulte a un abogado o a un representante acreditado por el Departamento de Justicia.', footerPopular: '', notFound: 'Esta página no existe.',
  readMore: 'Seguir leyendo',
};
const en: typeof es = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Other filings and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: the USCIS G-1055 fee schedule, Federal Register notices, federal regulations (eCFR), the IRS, the U.S. Trustee Program and the federal courts, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. We are not USCIS or any government agency, we are not attorneys or notaries and we file nothing for you: we give no legal advice on any case, sell nothing and take no commission. The calculators apply the rules and fees published on the date shown; results are estimates for guidance only. For your case, consult an attorney or a DOJ-accredited representative.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : es; }
