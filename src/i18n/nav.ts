import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  es: { home: 'Fechas clave del asilo', method: 'Método y fuentes', about: 'Quiénes somos', widget: 'Insertar la calculadora', contact: 'Contacto', editorial: 'Política editorial', privacy: 'Privacidad', terms: 'Aviso legal', cookies: 'Cookies' },
  en: { home: 'Key asylum dates', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
// Menu par situation du lecteur (§17.9) : ≤ 7 rubriques, libellés courts (en-tête à 1 024 px), une ligne `sub` chacune.
const SITUACIONES: Array<{ es: [string, string]; en: [string, string]; ids: string[] }> = [
  { es: ['Trabajar', 'El permiso de trabajo: cuánto cuesta y desde cuándo'], en: ['Working', 'The work permit: what it costs and from when'], ids: ['permiso-de-trabajo', 'formulario-i-765'] },
  { es: ['Protección', 'Asilo, TPS, parole y visa U'], en: ['Protection', 'Asylum, TPS, parole and the U visa'], ids: ['asilo-politico', 'tps', 'parole-humanitario', 'visa-u'] },
  { es: ['Visas', 'Lotería de visas y trabajo temporal H-2'], en: ['Visas', 'The visa lottery and H-2 temporary work'], ids: ['loteria-green-card', 'visa-h-2a', 'visa-h-2b'] },
  { es: ['Impuestos y deudas', 'El número ITIN y la bancarrota'], en: ['Taxes and debt', 'The ITIN number and bankruptcy'], ids: ['itin', 'bancarrota'] },
];
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUACIONES.map((s) => ({ label: s[lang][0], sub: s[lang][1], links: s.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
export const pagesHorsMenu = () => PAGES.filter((p) => !SITUACIONES.some((s) => s.ids.includes(p.id))).map((p) => p.id);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'es' ? 'El sitio' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
