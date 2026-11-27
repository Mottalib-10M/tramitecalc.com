/** Une page = UN fichier dans `src/content/` : deux langues, texte, FAQ, sources, outil ; le cœur du site le lit seul. */
import type { SourceKey, Params } from './engine/params';
export type Lang = 'es' | 'en';
export interface FAQ { q: string; a: string }
/** Outils d'écriture passés au corps : liens internes, nombres et dates au format de la langue, moteur. */
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  usd: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  M: typeof import('./engine/index');
  today: string;
}
export interface PageText {
  slug: string; nav: string; card: string;
  /** 50 à 60 caractères, terme-clé en tête (§11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (§21). */
  resume: (h: Helpers) => string;
  /** Exemple chiffré de la page, sorti du résumé (testeurs du 26/11 : « l'exemple de María reste sous mon résultat ») :
   *  [titre, texte HTML], rendu dans <Exemple>, replié dès la première saisie dans l'outil. */
  exemple?: (h: Helpers) => [string, string];
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}
export interface PageDef { id: string; order: number; mini: string; related: string[]; sources: SourceKey[]; es: PageText; en: PageText }
export const defineGuide = (g: PageDef): PageDef => g;
