export function ayristir(metin) {
  const s = String(metin).trim().replace(/\s/g, '');
  const binlik = /^-?[1-9]\d{0,2}(\.\d{3})+$/;
  if (s.includes(',')) {
    const [t, k, fazla] = s.split(',');
    if (fazla !== undefined || !(/^-?\d+$/.test(t) || binlik.test(t)) || !/^\d*$/.test(k)) return NaN;
    return Number(t.replaceAll('.', '') + '.' + k);
  }
  if (binlik.test(s)) return Number(s.replaceAll('.', ''));
  return /^-?\d+(\.\d+)?$/.test(s) ? Number(s) : NaN;
}
export function bicim(x, hane = 2) {
  if (!Number.isFinite(x)) throw new Error('Sonuç hesaplanamayacak kadar büyük.');
  return x.toLocaleString('tr-TR', { minimumFractionDigits: Math.min(2, hane), maximumFractionDigits: hane });
}
export const tl = x => bicim(x) + ' TL';
