import { moduller } from './modules.js';
import { ara } from './search.js';
import { temaKur } from './theme.js';
import { navKur } from './navigation.js';
import { ayristir } from './utils/formatter.js';
import { kopyala } from './utils/clipboard.js';
import { paylas } from './utils/share.js';

const $ = s => document.querySelector(s);
const el = (tag, metin = '', sinif = '') => Object.assign(document.createElement(tag), { textContent: metin, className: sinif });
const senaryolar = {}; // yalnızca bellekte; uygulama kapanınca silinir
let aktif, sonMetin = '';

function kart(m) {
  const d = el('button', '', 'kart');
  d.append(el('span', m.ikon, 'ikon'), el('strong', m.ad), el('small', m.aciklama));
  d.onclick = () => ac(m);
  return d;
}
function ac(m) {
  aktif = m; sonMetin = '';
  $('#baslik').textContent = m.ad; $('#formul').textContent = m.formul;
  $('#alanlar').replaceChildren(...m.alanlar.map(([ad, etiket, tur]) => {
    const l = el('label', etiket);
    const g = el(Array.isArray(tur) ? 'select' : 'input');
    g.name = ad;
    if (Array.isArray(tur)) g.append(...tur.map(([v, t]) => new Option(t, v)));
    else if (tur === 'd') g.type = 'date';
    else { g.inputMode = m.id === 'birim' ? 'text' : 'decimal'; g.autocomplete = 'off'; }
    l.append(g); return l;
  }));
  temizle(); karsilastir(); $('#hesap').showModal(); $('#hesap').scrollTop = 0;
}
function temizle() { sonMetin = ''; $('#sonuc').hidden = true; $('#eylemler').hidden = true; $('#mesaj').textContent = ''; }
function karsilastir() {
  const liste = senaryolar[aktif.id] ?? [];
  $('#karsilastirma').replaceChildren(...(liste.length ? [el('h3', 'Karşılaştırma'), ...liste.map((t, i) => el('pre', `Senaryo ${i + 1}\n${t}`))] : []));
}

$('#form').addEventListener('input', temizle);
$('#form').addEventListener('submit', e => {
  e.preventDefault(); temizle();
  try {
    const v = {}, girdi = [];
    for (const [ad, etiket, tur] of aktif.alanlar) {
      const g = $('#form').elements[ad];
      v[ad] = Array.isArray(tur) || tur === 'd' ? g.value : ayristir(g.value);
      if (Number.isNaN(v[ad])) throw new Error(`${etiket}: geçerli bir sayı girin (örnek: 1.250,50).`);
      girdi.push(`${etiket}: ${g.tagName === 'SELECT' ? g.selectedOptions[0].text : g.value}`);
    }
    const sonuc = aktif.hesapla(v);
    $('#sonuc').replaceChildren(...sonuc.map(([k, d]) => { const s = el('div'); s.append(el('span', k), el('b', d)); return s; }));
    $('#sonuc').hidden = false; $('#eylemler').hidden = false;
    sonMetin = [aktif.ad, ...girdi, ...sonuc.map(x => x.join(': '))].join('\n');
    document.activeElement.blur();
    $('#sonuc').scrollIntoView({ block: 'nearest' });
  } catch (h) { $('#mesaj').textContent = h.message; }
});
$('#kapat').onclick = () => $('#hesap').close();
$('#kopyala').onclick = async () => { try { await kopyala(sonMetin); $('#mesaj').textContent = 'Kopyalandı'; } catch { $('#mesaj').textContent = 'Kopyalanamadı. Metni elle seçin.'; } };
$('#paylas').onclick = () => paylas(sonMetin).catch(h => { if (!/cancel/i.test(h.message)) $('#mesaj').textContent = 'Paylaşım açılamadı. Kopyala düğmesini kullanın.'; });
$('#ekle').onclick = () => { senaryolar[aktif.id] = [...(senaryolar[aktif.id] ?? []), sonMetin].slice(-3); karsilastir(); };

const sik = ['indirim', 'kdv', 'yakit', 'taksit'];
function anaListe() {
  const q = $('#ara').value, bulunan = q.trim() ? ara(moduller, q) : moduller.filter(m => sik.includes(m.id));
  $('#hizli').replaceChildren(...(bulunan.length ? bulunan.map(kart) : [el('p', 'Sonuç yok. “KDV” veya “yakıt” gibi bir kelime deneyin.')]));
}
$('#ara').addEventListener('input', anaListe);
$('#tumu').replaceChildren(...[...new Set(moduller.map(m => m.kategori))].flatMap(k => [el('h2', k), ...moduller.filter(m => m.kategori === k).map(kart)]));
anaListe(); temaKur($('#tema')); navKur();
