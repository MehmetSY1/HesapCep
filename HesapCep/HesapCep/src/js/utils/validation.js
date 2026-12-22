export function sayi(v, ad, { negatif = false } = {}) {
  if (!Number.isFinite(v)) throw new Error(`${ad}: geçerli bir sayı girin.`);
  if (!negatif && v < 0) throw new Error(`${ad}: negatif olamaz.`);
  if (Math.abs(v) > 1e12) throw new Error(`${ad}: sayı çok büyük.`);
  return v;
}
export function pozitif(v, ad) { if (sayi(v, ad) === 0) throw new Error(`${ad}: sıfırdan büyük olmalı.`); return v; }
export function tam(v, ad, min, max) {
  if (!Number.isInteger(v) || v < min || v > max) throw new Error(`${ad}: ${min} ile ${max} arasında tam sayı girin.`);
  return v;
}
export const yuvarla = x => Math.sign(x) * Math.round((Math.abs(x) + Number.EPSILON) * 100) / 100;
