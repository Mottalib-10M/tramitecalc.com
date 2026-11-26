/** Paramètres lus une seule fois dans `data/params-2026.json` (MASTERFACTORY §4). */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type FY = '2026' | '2027';
/** Exercice fédéral en vigueur (frais H.R. 1). */
export const FY_ACTUAL: FY = '2027';
