import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function maas(ucret, saat, gun) {
  sayi(ucret, 'Saatlik ücret'); pozitif(saat, 'Günlük saat'); tam(gun, 'Haftalık gün', 1, 7);
  if (saat > 24) throw new Error('Günlük saat 24’ü aşamaz.');
  const gunluk = ucret * saat, haftalik = gunluk * gun;
  return { gunluk: y(gunluk), haftalik: y(haftalik), aylik: y(haftalik * 52 / 12), yillik: y(haftalik * 52), yillikSaat: saat * gun * 52 };
}
