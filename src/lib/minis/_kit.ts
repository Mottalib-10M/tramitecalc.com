/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatNumber, displayDate } from '../format';
import type { MiniInput } from '../mini-types';
import { P } from '../engine/params';
import { fechaValida } from '../engine';
/** Le personnage d'exemple unique du site (params-2026.json). */
export const EX = P.exemple.valeurs;
export type L = 'es' | 'en';
export const T = <A>(l: L, es: A, en: A) => (l === 'en' ? en : es);
export const usd = (x: number, l: L) => formatMoney(x, 0, l);
export const num = (x: number, l: L) => formatNumber(x, 0, l);
export const fecha = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-US' : 'es-US');
export const siNo = (l: L) => [{ value: '1', label: T(l, 'Sí', 'Yes') }, { value: '2', label: 'No' }];
const MESES = { es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/** Une date = trois champs (jour, mois, année) : MiniSim ne connaît que des nombres. `que` : « de llegada », « of arrival ». */
export function fechaCampos(l: L, pre: string, que: string, iso: string, anios: [number, number], extra: Partial<MiniInput> = {}): MiniInput[] {
  const [y, m, d] = iso.split('-').map(Number);
  const ys = Array.from({ length: anios[1] - anios[0] + 1 }, (_, i) => String(anios[1] - i));
  return [
    { id: `${pre}D`, label: T(l, `Día ${que}`, `Day ${que}`), def: d, max: 31, ...extra },
    { id: `${pre}M`, label: T(l, `Mes ${que}`, `Month ${que}`), def: m, options: MESES[l].map((n, i) => ({ value: String(i + 1), label: n.charAt(0).toUpperCase() + n.slice(1) })), ...extra },
    { id: `${pre}A`, label: T(l, `Año ${que}`, `Year ${que}`), def: y, options: ys.map((a) => ({ value: a, label: a })), ...extra },
  ];
}
/** Date ISO lue dans les trois champs ; `null` si elle n'existe pas (31 février). */
export function isoDe(v: Record<string, number>, pre: string): string | null {
  const iso = `${v[`${pre}A`]}-${String(v[`${pre}M`]).padStart(2, '0')}-${String(Math.round(v[`${pre}D`] || 0)).padStart(2, '0')}`;
  return fechaValida(iso) ? iso : null;
}
export const fechaMala = (l: L) => ({ vide: true, head: [T(l, 'Fecha', 'Date'), T(l, 'Esa fecha no existe', 'That date does not exist')] as [string, string], rows: [] });
/** Mention posée sous chaque résultat : le site chiffre et oriente, il ne conseille pas. */
export const aviso = (l: L) => T(l, 'Cálculo con la regla publicada, no asesoría legal. Para su caso: un abogado o un representante acreditado por el Departamento de Justicia.', 'A calculation from the published rule, not legal advice. For your case: an attorney or a DOJ-accredited representative.');
export const leido = (l: L, que: string) => T(l, `${que}. Leído el ${fecha(P.retrieved_at, l)}.`, `${que}. Read on ${fecha(P.retrieved_at, l)}.`);
