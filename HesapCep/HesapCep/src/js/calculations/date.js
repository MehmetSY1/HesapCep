import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
const GUN = 86400000;
function oku(s) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s ?? '');
  const t = m && Date.UTC(+m[1], m[2] - 1, +m[3]);
  if (!m || +m[1] < 1900 || new Date(t).toISOString().slice(0, 10) !== s) throw new Error('Geçerli bir tarih seçin (1900 ve sonrası).');
  return t;
}
export function fark(a, b) { const g = Math.abs(oku(b) - oku(a)) / GUN; return { gun: g, hafta: Math.floor(g / 7), kalan: g % 7 }; }
export function ekle(a, n) { tam(n, 'Gün', -100000, 100000); return new Date(oku(a) + n * GUN).toISOString().slice(0, 10); }
