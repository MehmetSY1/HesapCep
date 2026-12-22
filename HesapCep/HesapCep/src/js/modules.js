import { indirim } from './calculations/discount.js';
import { kdv } from './calculations/tax.js';
import { yuzde } from './calculations/percentage.js';
import { yakit } from './calculations/fuel.js';
import { cevir, birimler } from './calculations/unit.js';
import { maas } from './calculations/wage.js';
import { taksit } from './calculations/installment.js';
import { elektrik } from './calculations/electricity.js';
import { fark, ekle } from './calculations/date.js';
import { vki } from './calculations/bmi.js';
import { bahsis } from './calculations/tip.js';
import { bicim as b, tl } from './utils/formatter.js';

const tumBirimler = Object.entries(birimler).flatMap(([t, u]) => Object.keys(u).map(k => [`${t}|${k}`, `${k} (${t})`]));
const trTarih = s => s.split('-').reverse().join('.');
// Alan: [anahtar, etiket, tür ('n' sayı, 'd' tarih) veya seçenek listesi]
const M = (id, ikon, ad, kategori, aciklama, alanlar, formul, hesapla) => ({ id, ikon, ad, kategori, aciklama, alanlar, formul, hesapla });

export const moduller = [
  M('indirim', '🏷️', 'İndirim', 'Alışveriş', 'İndirimli fiyatı ve kazancını bul', [['f', 'İlk fiyat (TL)'], ['o', 'İndirim oranı (%)']], 'Son fiyat = fiyat − fiyat × oran / 100',
    v => { const r = indirim(v.f, v.o); return [['Son fiyat', tl(r.son)], ['İndirim (fark)', tl(r.tutar)]]; }),
  M('kdv', '🧾', 'KDV', 'Alışveriş', 'KDV ekle veya içinden ayır', [['d', 'İşlem', [['0', 'KDV hariç tutara ekle'], ['1', 'KDV dahil tutardan ayır']]], ['t', 'Tutar (TL)'], ['o', 'KDV oranı (%)']], 'Toplam = hariç × (1 + oran / 100)',
    v => { const r = kdv(v.t, v.o, v.d === '1'); return [['Toplam (dahil)', tl(r.toplam)], ['Hariç tutar', tl(r.haric)], ['KDV', tl(r.kdv)]]; }),
  M('yuzde', '％', 'Yüzde', 'Matematik', 'Oran ve yüzde değişimi', [['t', 'Soru', [['xy', 'A’nın yüzde B’si'], ['degisim', 'A’dan B’ye değişim'], ['oran', 'A, B’nin yüzde kaçı']]], ['a', 'A'], ['b', 'B']], 'Değişim = (B − A) / A × 100',
    v => { const r = yuzde(v.t, v.a, v.b); return [['Sonuç', v.t === 'xy' ? b(r, 4) : '%' + b(r)]]; }),
  M('yakit', '⛽', 'Yakıt ve yol', 'Araç', 'Yolculuğun yakıt maliyeti', [['l', 'Tüketim (L/100 km)'], ['k', 'Mesafe (km)'], ['p', 'Litre fiyatı (TL)'], ['g', 'Yolculuk', [['0', 'Tek yön'], ['1', 'Gidiş-dönüş']]]], 'Litre = km × tüketim / 100',
    v => { const r = yakit(v.l, v.k, v.p, v.g === '1'); return [['Maliyet', tl(r.maliyet)], ['Yakıt', b(r.litre) + ' litre'], ['Km başı', tl(r.kmBasi)], ['Toplam yol', b(r.yol) + ' km']]; }),
  M('birim', '📏', 'Birim dönüştürücü', 'Matematik', 'Uzunluk, ağırlık, sıcaklık, hacim', [['d', 'Değer'], ['x', 'Kaynak birim', tumBirimler], ['z', 'Hedef birim', tumBirimler]], 'Katsayıyla; sıcaklıkta ayrı formüllerle',
    v => { const [t, k] = v.x.split('|'), [t2, h] = v.z.split('|'); if (t !== t2) throw new Error('Aynı türden iki birim seçin.'); return [['Sonuç', `${b(cevir(v.d, t, k, h), 6)} ${h}`]]; }),
  M('maas', '💼', 'Maaş ve çalışma', 'Para', 'Saatlik ücretten kazanç', [['u', 'Saatlik ücret (TL)'], ['s', 'Günlük saat'], ['g', 'Haftalık gün']], 'Yıllık = haftalık × 52; aylık = yıllık / 12. Vergi ve kesintiler dahil değil.',
    v => { const r = maas(v.u, v.s, v.g); return [['Aylık', tl(r.aylik)], ['Günlük', tl(r.gunluk)], ['Haftalık', tl(r.haftalik)], ['Yıllık', tl(r.yillik)], ['Yıllık saat', b(r.yillikSaat)]]; }),
  M('taksit', '🗓️', 'Taksit', 'Para', 'Faizli veya faizsiz aylık ödeme', [['a', 'Tutar (TL)'], ['r', 'Aylık faiz (%), faizsizse 0'], ['n', 'Taksit sayısı (ay)']], 'Anüite: A × r / (1 − (1+r)^−n). KKDF, BSMV ve masraflar dahil değil; banka planı farklı olabilir.',
    v => { const r = taksit(v.a, v.r, v.n); return [['Aylık taksit', tl(r.aylik)], ['Toplam ödeme', tl(r.toplam)], ['Toplam faiz', tl(r.faiz)]]; }),
  M('elektrik', '⚡', 'Elektrik tüketimi', 'Ev', 'Cihazın kWh ve maliyeti', [['w', 'Güç (watt)'], ['s', 'Günlük saat'], ['g', 'Gün sayısı'], ['p', 'kWh birim fiyatı (TL)']], 'kWh = watt × saat × gün / 1000. Vergi ve dağıtım bedeli fiyata dahil değilse fatura daha yüksek olur.',
    v => { const r = elektrik(v.w, v.s, v.g, v.p); return [['Tahmini maliyet', tl(r.maliyet)], ['Günlük', b(r.gunluk, 3) + ' kWh'], ['Toplam', b(r.toplam) + ' kWh']]; }),
  M('fark', '📅', 'Tarih farkı', 'Tarih', 'İki tarih arasındaki gün', [['a', 'Başlangıç', 'd'], ['z', 'Bitiş', 'd']], 'Takvim günü farkı (bitiş günü sayılmaz)',
    v => { const r = fark(v.a, v.z); return [['Gün', String(r.gun)], ['Hafta + gün', `${r.hafta} hafta ${r.kalan} gün`]]; }),
  M('ekle', '➕', 'Gün ekle veya çıkar', 'Tarih', 'Yeni tarihi bul', [['a', 'Tarih', 'd'], ['y', 'İşlem', [['1', 'Gün ekle'], ['-1', 'Gün çıkar']]], ['n', 'Gün sayısı']], 'Artık yıllar hesaba katılır',
    v => [['Yeni tarih', trTarih(ekle(v.a, v.n * Number(v.y)))]]),
  M('vki', '⚖️', 'VKİ bilgilendirme', 'Sağlık', 'Vücut kitle indeksi değeri', [['k', 'Kilo (kg)'], ['c', 'Boy (cm)']], 'VKİ = kg / m². Tanı koymaz; değerlendirme için sağlık uzmanına danışın.',
    v => [['VKİ', b(vki(v.k, v.c), 1) + ' kg/m²']]),
  M('bahsis', '🍽️', 'Bahşiş ve bölüştürme', 'Alışveriş', 'Hesabı kişilere böl', [['h', 'Hesap (TL)'], ['o', 'Bahşiş (%)'], ['k', 'Kişi sayısı']], 'Kişi başı = (hesap + bahşiş) / kişi. Kuruş yuvarlaması olabilir.',
    v => { const r = bahsis(v.h, v.o, v.k); return [['Kişi başı', tl(r.kisiBasi)], ['Bahşiş', tl(r.b)], ['Genel toplam', tl(r.toplam)]]; })
];
