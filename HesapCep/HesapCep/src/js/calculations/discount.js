import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function indirim(fiyat, oran) {
  sayi(fiyat, 'İlk fiyat'); sayi(oran, 'İndirim oranı');
  if (oran > 100) throw new Error('İndirim oranı 100’den büyük olamaz.');
  const tutar = y(fiyat * oran / 100);
  return { tutar, son: y(fiyat - tutar) };
}
