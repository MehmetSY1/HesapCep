import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function taksit(ana, aylikFaiz, ay) {
  pozitif(ana, 'Tutar'); sayi(aylikFaiz, 'Aylık faiz'); tam(ay, 'Taksit sayısı', 1, 600);
  const r = aylikFaiz / 100;
  const aylik = y(r === 0 ? ana / ay : ana * r / (1 - Math.pow(1 + r, -ay)));
  const toplam = r === 0 ? y(ana) : y(aylik * ay);
  return { aylik, toplam, faiz: y(toplam - ana) };
}
