import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function yakit(tuketim, km, fiyat, gidisDonus) {
  pozitif(tuketim, 'Tüketim'); pozitif(km, 'Mesafe'); sayi(fiyat, 'Litre fiyatı');
  const yol = gidisDonus ? km * 2 : km, litre = yol * tuketim / 100, maliyet = y(litre * fiyat);
  return { yol, litre, maliyet, kmBasi: maliyet / yol };
}
