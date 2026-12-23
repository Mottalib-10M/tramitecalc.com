import { describe, it, expect } from 'vitest';
import * as M from './index';
const { P } = M;
describe('dates', () => {
  it('jours fériés fédéraux 2027', () => {
    const f = M.feriadosFederales(2027);
    for (const d of ['2027-01-01', '2027-01-18', '2027-02-15', '2027-05-31', '2027-06-19', '2027-07-04', '2027-07-05', '2027-09-06', '2027-10-11', '2027-11-11', '2027-11-25', '2027-12-25']) expect(f, d).toContain(d);
  });
  it('report au jour ouvré suivant', () => {
    expect(M.siguienteHabil('2027-01-16')).toBe('2027-01-19'); // samedi, puis dimanche, puis MLK
    expect(M.siguienteHabil('2027-01-12')).toBe('2027-01-12');
    expect(M.siguienteHabil('2027-07-04')).toBe('2027-07-06'); // dimanche, férié observé le lundi
  });
  it('dates invalides', () => { expect(M.fechaValida('2026-02-31')).toBe(false); expect(M.fechaValida('2026-02-28')).toBe(true); });
});
describe('asile', () => {
  it('délai d’un an : María, arrivée le 12 janvier 2026', () => { expect(M.plazoAsilo('2026-01-12')).toEqual({ aniversario: '2027-01-12', limite: '2027-01-12', trasladado: false }); });
  it('anniversaire un samedi → lundi', () => { expect(M.plazoAsilo('2026-02-20').limite).toBe('2027-02-22'); });
  it('29 février', () => { expect(M.plazoAsilo('2024-02-29').aniversario).toBe('2025-02-28'); });
  it('150 et 180 jours après réception de l’I-589', () => { expect(M.relojAsilo('2026-03-02')).toEqual({ presentar: '2026-07-30', emitir: '2026-08-29' }); });
  it('coût : dépôt + frais annuels', () => { expect(M.costoAsilo(0).total).toBe(100); expect(M.costoAsilo(2)).toMatchObject({ anuales: 210, total: 310 }); expect(M.costoAsilo(1, '2026').total).toBe(202); });
});
describe('permis de travail (G-1055 édition 11/30/26, FY 2027)', () => {
  const c = (...a: Parameters<typeof M.costoEad>) => M.costoEad(...a).total;
  it('asile', () => { expect(c('asilo', false, false)).toBe(570); expect(c('asilo', false, true)).toBe(570); expect(c('asilo', true, false)).toBe(795); expect(c('asilo', true, true)).toBe(745); });
  it('TPS et parole', () => { expect(c('tps', false, false)).toBe(1090); expect(c('parole', false, true)).toBe(1040); expect(c('tps', true, false)).toBe(800); expect(c('parole', true, true)).toBe(750); });
  it('DACA, général, visa U', () => { expect(c('daca', true, false)).toBe(520); expect(c('general', false, true)).toBe(470); expect(c('visaU', false, false)).toBe(0); expect(c('visaU', true, true)).toBe(0); });
  it('FY 2026 : 560 $ au lieu de 570 $', () => { expect(c('asilo', false, false, '2026')).toBe(560); expect(c('tps', false, false, '2026')).toBe(1080); });
  it('prolongation automatique : seulement avant le 30 octobre 2025', () => {
    expect(M.prorrogaEad('2025-10-29', '2025-12-01')).toMatchObject({ si: true, hasta: '2027-05-25' });
    expect(M.prorrogaEad('2025-10-30', '2025-12-01')).toMatchObject({ si: false, hasta: null });
    expect(M.prorrogaEad('2026-11-26', '2027-03-15').renovarDesde).toBe('2026-09-16');
  });
});
describe('TPS, parole, visa U, ITIN', () => {
  it('TPS', () => { expect(M.costoTps(true).total).toBe(550); expect(M.costoTps(false).total).toBe(30); expect(M.costoTps(true, '2026').total).toBe(540); expect(M.tpsDe('ve')?.estado).toBe('terminado'); expect(M.tpsDe('sv')?.estado).toBe('vigente'); });
  it('TPS : Soudan, fin publiée au 16.02.2027 (91 FR 83270)', () => { const sd = M.tpsDe('sd')!; expect(sd.fecha).toBe('2027-02-16'); expect(sd.estado).toBe('vigente'); expect(M.tpsFechaPasada(sd, '2027-02-16')).toBe(false); expect(M.tpsFechaPasada(sd, '2027-02-17')).toBe(true); });
  it('TPS : date de fin publiée passée (Liban, terminaison au 12.02.2027)', () => { const lb = M.tpsDe('lb')!; expect(lb.fecha).toBe('2027-02-12'); expect(M.tpsFechaPasada(lb, '2027-02-12')).toBe(false); expect(M.tpsFechaPasada(lb, '2027-02-13')).toBe(true); expect(M.tpsFechaPasada(M.tpsDe('sv')!, '2030-01-01')).toBe(false); });
  it('parole', () => { expect(M.costoParole(false, false).total).toBe(1680); expect(M.costoParole(true, true)).toEqual({ i131: 580, parole: 1050, ead: 1040, total: 2670 }); });
  it('visa U', () => { expect(M.visaU('2026-03-10')).toEqual({ fin: '2030-03-10', ajusteDesde: '2029-03-10' }); });
  it('ITIN', () => {
    expect(M.itin('2026-11-26', false)).toMatchObject({ largo: false, desde: '2027-01-14', hasta: '2027-01-14' });
    expect(M.itin('2027-02-01', false)).toMatchObject({ temporada: true, desde: '2027-04-05', hasta: '2027-04-19' });
    expect(M.itin('2026-11-26', true).semanasMax).toBe(11);
  });
});
describe('H-2', () => {
  it('garantie des trois quarts', () => { expect(M.h2a('2027-03-01', 30, 6, 8)).toMatchObject({ horasOfrecidas: 1440, horasGarantizadas: 1080, mitad: '2027-06-14', fin: '2027-09-27' }); });
  it('maximum de 3 ans', () => { expect(M.h2Estancia(22)).toMatchObject({ max: 36, quedan: 14, agotado: false }); expect(M.h2Estancia(40).agotado).toBe(true); });
});
describe('DV', () => {
  it('études ou expérience, et passeport', () => { expect(M.dvCumple(true, false, true).cumple).toBe(true); expect(M.dvCumple(false, false, true).cumple).toBe(false); expect(M.dvCumple(false, true, false).cumple).toBe(false); });
});
describe('faillite', () => {
  it('médiane du Texas (table du 1er décembre 2026)', () => { expect(M.medianaDe('TX', 3)).toBe(102464); expect(M.medianaDe('TX', 6)).toBe(120989 + 2 * 11100); expect(M.medianaDe('CA', 1)).toBe(81663); });
  it('María : 3 600 $ par mois, foyer de 3 au Texas', () => { expect(M.bancarrota('TX', 3, 3600)).toMatchObject({ anual: 43200, bajo: true, cap7: 338, cap13: 313 }); expect(M.bancarrota('TX', 1, 6000).bajo).toBe(false); });
  it('51 États + DC + Porto Rico, 4 tailles chacun', () => { expect(M.ESTADOS.length).toBe(52); for (const e of M.ESTADOS) expect(P.bancarrota.mediana[e].length).toBe(4); });
});
