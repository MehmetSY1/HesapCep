const kucult = s => s.toLocaleLowerCase('tr-TR');
export const ara = (liste, q) => liste.filter(m => kucult(`${m.ad} ${m.aciklama} ${m.kategori}`).includes(kucult(q.trim())));
