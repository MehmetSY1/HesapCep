import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function bahsis(hesap, oran, kisi) {
  sayi(hesap, 'Hesap'); sayi(oran, 'Bahşiş oranı'); tam(kisi, 'Kişi sayısı', 1, 1000);
  const b = y(hesap * oran / 100), toplam = y(hesap + b);
  return { b, toplam, kisiBasi: y(toplam / kisi) };
}
