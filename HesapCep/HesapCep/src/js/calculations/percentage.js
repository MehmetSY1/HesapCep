import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function yuzde(tur, a, b) {
  sayi(a, 'Birinci değer'); sayi(b, 'İkinci değer');
  if (tur === 'xy') return a * b / 100;
  if (tur === 'degisim') { if (a === 0) throw new Error('Başlangıç 0 ise yüzde değişim tanımsızdır.'); return (b - a) / a * 100; }
  if (b === 0) throw new Error('B sıfır olamaz.');
  return a / b * 100;
}
