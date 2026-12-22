import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function kdv(tutar, oran, dahil) {
  sayi(tutar, 'Tutar'); sayi(oran, 'KDV oranı');
  const haric = dahil ? y(tutar / (1 + oran / 100)) : y(tutar);
  const toplam = dahil ? y(tutar) : y(tutar * (1 + oran / 100));
  return { haric, kdv: y(toplam - haric), toplam };
}
