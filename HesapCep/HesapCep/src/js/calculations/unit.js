import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export const birimler = {
  Uzunluk: { mm: .001, cm: .01, m: 1, km: 1000, 'inç': .0254, ft: .3048, mil: 1609.344 },
  'Ağırlık': { mg: .000001, g: .001, kg: 1, ton: 1000, oz: .028349523125, lb: .45359237 },
  Hacim: { ml: .001, L: 1, 'm³': 1000, 'galon (ABD)': 3.785411784 },
  'Sıcaklık': { '°C': 0, '°F': 0, K: 0 }
};
export function cevir(deger, tur, kaynak, hedef) {
  const t = birimler[tur];
  if (!t || !(kaynak in t) || !(hedef in t)) throw new Error('Aynı türden iki birim seçin.');
  sayi(deger, 'Değer', { negatif: tur === 'Sıcaklık' });
  if (tur !== 'Sıcaklık') return deger * t[kaynak] / t[hedef];
  const k = kaynak === '°C' ? deger + 273.15 : kaynak === '°F' ? (deger - 32) * 5 / 9 + 273.15 : deger;
  if (k < -1e-9) throw new Error('Mutlak sıfırın altında sıcaklık olamaz.');
  return hedef === '°C' ? k - 273.15 : hedef === '°F' ? (k - 273.15) * 9 / 5 + 32 : k;
}
