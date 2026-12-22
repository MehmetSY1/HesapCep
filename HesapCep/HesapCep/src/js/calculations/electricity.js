import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function elektrik(watt, saat, gun, fiyat) {
  pozitif(watt, 'Güç'); sayi(saat, 'Günlük saat'); tam(gun, 'Gün sayısı', 1, 3660); sayi(fiyat, 'Birim fiyat');
  if (saat > 24) throw new Error('Günlük saat 24’ü aşamaz.');
  const gunluk = watt * saat / 1000, toplam = gunluk * gun;
  return { gunluk, toplam, maliyet: y(toplam * fiyat) };
}
