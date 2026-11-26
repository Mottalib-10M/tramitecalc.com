/**
 * Moteur du site : fonctions pures, chiffres lus dans params-2026.json. Dates en ISO « AAAA-MM-JJ », calculées en UTC.
 * Le site chiffre et oriente : chaque fonction applique une règle publiée, jamais une prévision de délai.
 */
import { P, FY_ACTUAL, type FY } from './params';
export { P, FY_ACTUAL } from './params';

const D = (iso: string) => new Date(`${iso}T00:00:00Z`);
const I = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => { const d = D(iso); d.setUTCDate(d.getUTCDate() + n); return I(d); };
/** Même jour N années plus tard (29 février → 28 février). */
export const addYears = (iso: string, n: number) => { const [y, m, j] = iso.split('-').map(Number); const fin = new Date(Date.UTC(y + n, m, 0)).getUTCDate(); return `${y + n}-${String(m).padStart(2, '0')}-${String(Math.min(j, fin)).padStart(2, '0')}`; };
export const diasEntre = (a: string, b: string) => Math.round((D(b).getTime() - D(a).getTime()) / 86400000);
/** Date valide ? (« 2026-02-31 » ne l'est pas). */
export const fechaValida = (iso: string) => /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(D(iso).getTime()) && I(D(iso)) === iso;

// Jours fériés fédéraux (5 U.S.C. 6103), calculés : n-ième jour de semaine du mois, ou date fixe.
const nth = (y: number, m: number, dow: number, n: number) => { const d = new Date(Date.UTC(y, m - 1, 1)); const off = (dow - d.getUTCDay() + 7) % 7; return I(new Date(Date.UTC(y, m - 1, 1 + off + 7 * (n - 1)))); };
const last = (y: number, m: number, dow: number) => { const d = new Date(Date.UTC(y, m, 0)); const off = (d.getUTCDay() - dow + 7) % 7; return I(new Date(Date.UTC(y, m, -off))); };
export function feriadosFederales(y: number): string[] {
  const fijos = [`${y}-01-01`, `${y}-06-19`, `${y}-07-04`, `${y}-11-11`, `${y}-12-25`];
  // Un férié tombant un dimanche est observé le lundi (le samedi → vendredi : sans effet sur un report vers l'avant).
  const observados = fijos.map((f) => (D(f).getUTCDay() === 0 ? addDays(f, 1) : f));
  return [...new Set([...fijos, ...observados, nth(y, 1, 1, 3), nth(y, 2, 1, 3), last(y, 5, 1), nth(y, 9, 1, 1), nth(y, 10, 1, 2), nth(y, 11, 4, 4)])].sort();
}
export const esHabil = (iso: string) => { const w = D(iso).getUTCDay(); return w !== 0 && w !== 6 && !feriadosFederales(Number(iso.slice(0, 4))).includes(iso); };
export const siguienteHabil = (iso: string) => { let d = iso; while (!esHabil(d)) d = addDays(d, 1); return d; };

/** Asile : dernier jour du délai d'un an (8 CFR 208.4(a)(2)(ii)), reporté si samedi, dimanche ou férié. */
export function plazoAsilo(llegada: string) {
  const aniversario = addYears(llegada, P.asilo.plazoAnios);
  const limite = siguienteHabil(aniversario);
  return { aniversario, limite, trasladado: limite !== aniversario };
}
/** Asile : premier jour pour déposer l'I-765 (150 j) et premier jour de délivrance possible (180 j), 8 CFR 208.7(a)(1). */
export const relojAsilo = (i589: string) => ({ presentar: addDays(i589, P.asilo.eadDias), emitir: addDays(i589, P.asilo.eadMinDias) });
/** Coût de l'asile : frais au dépôt + frais annuel pour chaque année d'attente entamée après la première. */
export function costoAsilo(aniosPendiente: number, fy: FY = FY_ACTUAL) {
  const h = P.fy[fy].hr1; const n = Math.max(0, Math.floor(aniosPendiente));
  return { inicial: h.i589, anual: h.asiloAnual, anuales: n * h.asiloAnual, total: h.i589 + n * h.asiloAnual };
}

export type CatEad = 'asilo' | 'tps' | 'parole' | 'daca' | 'visaU' | 'general';
/** Permis de travail (I-765) : frais USCIS + frais H.R. 1 selon la catégorie (G-1055, Annexe C). */
export function costoEad(cat: CatEad, renovacion: boolean, enLinea: boolean, fy: FY = FY_ACTUAL) {
  const h = P.fy[fy].hr1; const base = enLinea ? P.i765.linea : P.i765.papel;
  let uscis = base, hr1 = 0;
  if (cat === 'visaU') uscis = P.visaU.eadInicial;
  else if (cat === 'asilo') { uscis = renovacion ? base : 0; hr1 = renovacion ? h.eadRenovAsilo : h.eadInicial; }
  else if (cat === 'tps' || cat === 'parole') hr1 = renovacion ? h.eadRenov : h.eadInicial;
  return { uscis, hr1, total: uscis + hr1 };
}
/** Prolongation automatique d'un permis en renouvellement (8 CFR 274a.13(d), (e)) : seulement si déposé avant le 30.10.2025. */
export function prorrogaEad(presentado: string, vence: string) {
  const si = presentado < P.ead.autoExtFin;
  return { si, hasta: si ? addDays(vence, P.ead.autoExtDias) : null, renovarDesde: addDays(vence, -P.ead.renovarDesdeDias), renovarAntes: addDays(vence, -P.ead.renovarMinDias) };
}

export type PaisTps = (typeof P.tps.paises)[number];
export const tpsDe = (id: string): PaisTps | undefined => P.tps.paises.find((p) => p.id === id);
/** TPS : la date de fin publiée d'une désignation en vigueur est passée (le statut n'est plus affirmé sans relecture). */
export const tpsFechaPasada = (p: PaisTps, hoy: string) => p.estado === 'vigente' && 'fecha' in p && !!p.fecha && hoy > p.fecha;
/** TPS : frais de l'I-821 (inscription initiale ou réinscription), biométrie comprise, hors permis de travail. */
export function costoTps(inicial: boolean, fy: FY = FY_ACTUAL) {
  const form = inicial ? P.fy[fy].hr1.tps : P.i821.reinscripcion;
  return { form, biometria: P.i821.biometria, total: form + P.i821.biometria };
}
/** Parole : I-131 + frais de parole H.R. 1 (payé à l'entrée) + permis de travail (c)(11) initial si demandé. */
export function costoParole(enLinea: boolean, conEad: boolean, fy: FY = FY_ACTUAL) {
  const i131 = enLinea ? P.i131.linea : P.i131.papel; const parole = P.fy[fy].hr1.parole;
  const ead = conEad ? costoEad('parole', false, enLinea, fy).total : 0;
  return { i131, parole, ead, total: i131 + parole + ead };
}
/** Visa U : fin du statut (4 ans au plus) et date à partir de laquelle 3 ans de présence sont atteints. */
export const visaU = (aprobada: string) => ({ fin: addYears(aprobada, P.visaU.anios), ajusteDesde: addYears(aprobada, P.visaU.presenciaAnios) });
/** ITIN : fenêtre de réponse de l'IRS (7 semaines ; 9 à 11 en saison fiscale ou depuis l'étranger). */
export function itin(envio: string, exterior: boolean) {
  const md = envio.slice(5); const temporada = md >= P.itin.temporadaDesde && md <= P.itin.temporadaHasta;
  const largo = exterior || temporada;
  const min = largo ? P.itin.semanasLargoMin : P.itin.semanas, max = largo ? P.itin.semanasLargoMax : P.itin.semanas;
  return { temporada, largo, semanasMin: min, semanasMax: max, desde: addDays(envio, 7 * min), hasta: addDays(envio, 7 * max) };
}
/** H-2A : heures garanties (3/4 des jours de travail × heures par jour) et jour où la moitié du contrat est atteinte. */
export function h2a(inicio: string, semanas: number, diasSemana: number, horasDia: number) {
  const dias = semanas * diasSemana; const horas = dias * horasDia;
  return { horasOfrecidas: horas, horasGarantizadas: Math.ceil(horas * P.h2.garantia), mitad: addDays(inicio, Math.ceil((semanas * 7) * P.h2.transporte)), fin: addDays(inicio, semanas * 7) };
}
/** H-2B / H-2A : mois restants avant le maximum de 3 ans, et jours hors des États-Unis exigés ensuite. */
export function h2Estancia(mesesAcumulados: number) {
  const max = P.h2.maxAnios * 12; const quedan = Math.max(0, max - mesesAcumulados);
  return { max, quedan, agotado: quedan === 0, fueraDias: P.h2.fueraDias };
}
/** Loterie DV : exigences personnelles de 22 CFR 42.33 (études OU expérience, passeport valide, une seule inscription). */
export const dvCumple = (estudios: boolean, experiencia: boolean, pasaporte: boolean) => ({ formacion: estudios || experiencia, pasaporte, cumple: (estudios || experiencia) && pasaporte });

export type Estado = keyof typeof P.bancarrota.mediana;
export const ESTADOS = Object.keys(P.bancarrota.mediana) as Estado[];
/** Revenu médian de l'État pour la taille du foyer (table du U.S. Trustee, + supplément au-delà de 4 personnes). */
export function medianaDe(estado: Estado, hogar: number) {
  const t = P.bancarrota.mediana[estado]; const n = Math.max(1, Math.round(hogar));
  return n <= 4 ? t[n - 1] : t[3] + (n - 4) * P.bancarrota.extraPorPersona;
}
/** Faillite : 1re étape du means test (revenu mensuel moyen × 12 ≤ médiane de l'État) et frais de dépôt. */
export function bancarrota(estado: Estado, hogar: number, ingresoMes: number) {
  const b = P.bancarrota; const anual = ingresoMes * 12; const mediana = medianaDe(estado, hogar);
  return { anual, mediana, bajo: anual <= mediana, margen: mediana - anual, cap7: b.cap7.ley + b.cap7.admin + b.cap7.sindico, cap13: b.cap13.ley + b.cap13.admin };
}
