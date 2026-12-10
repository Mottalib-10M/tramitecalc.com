/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://tramitecalc.com";
export const SITE_NAMES: Record<string, string> = {"es": "TramiteCalc", "en": "TramiteCalc"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "Calc";
export const LANG_TAGS: Record<string, string> = {"es": "es-US", "en": "en-US"};
export const OG_LOCALES: Record<string, string> = {"es": "es_US", "en": "en_US"};
export const LOCALE_TAG = 'es-US';
export const CURRENCY = 'USD';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier commit qui touche le contenu (scripts/date-maj.mjs, MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"es": "Editor independiente de calculadoras de trámites migratorios y legales en Estados Unidos: permiso de trabajo, asilo, TPS, parole, visa U, ITIN, visas H-2 y bancarrota", "en": "Independent publisher of calculators for US immigration and legal filings: work permit, asylum, TPS, parole, U visa, ITIN, H-2 visas and bankruptcy"};
export const AUTHOR_DESC: Record<string, string> = {"es": "Radif Partners lee por sí mismo la fuente oficial de cada calculadora: el formulario G-1055 de tarifas de USCIS, los avisos del Federal Register que ajustan cada año las tarifas de la ley H.R. 1, los reglamentos del eCFR (8 CFR y 20 CFR), las páginas de USCIS sobre TPS y DACA, el IRS para el ITIN y los tribunales federales para la bancarrota. Con esas reglas, su navegador calcula el costo total de un trámite y las fechas que fija el reglamento. No somos abogados, no damos asesoría legal sobre ningún caso y no vendemos ningún trámite.", "en": "Radif Partners reads the official source behind every calculator itself: the USCIS G-1055 fee schedule, the Federal Register notices that adjust the H.R. 1 fees each year, the eCFR regulations (8 CFR and 20 CFR), the USCIS pages on TPS and DACA, the IRS for the ITIN and the federal courts for bankruptcy. From those rules your browser works out the total cost of a filing and the dates the regulations set. We are not lawyers, give no legal advice on any case and sell no filing service."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"es": ["Tarifas de USCIS (formulario G-1055)", "Tarifas de la ley H.R. 1 (Pub. L. 119-21) y su ajuste anual", "Permiso de trabajo (formulario I-765) por categoría", "Plazo de un año para pedir asilo", "Estatus de Protección Temporal (TPS)", "Parole humanitario", "Visa U para víctimas de delitos", "Número ITIN del IRS", "Visas H-2A y H-2B", "Tarifas de bancarrota capítulo 7 y 13"], "en": ["USCIS fees (Form G-1055)", "H.R. 1 (Pub. L. 119-21) fees and their annual adjustment", "Employment authorization (Form I-765) by category", "The one-year asylum filing deadline", "Temporary Protected Status (TPS)", "Humanitarian parole", "U visas for crime victims", "IRS ITIN numbers", "H-2A and H-2B visas", "Chapter 7 and chapter 13 bankruptcy filing fees"]};
export const CONTACT_EMAIL = "contacto@tramitecalc.com";
export const THEME_COLOR = '#0A3161';
export const LOGO_SYMBOL = 'TC';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-VNZCD03ZQX';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkoz1lb9x1';
export const INDEXNOW_KEY = 'b315655b9d01624ef7020fe6a471314f';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "NIF-IVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
