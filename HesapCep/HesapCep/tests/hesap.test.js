import test from 'node:test';
import assert from 'node:assert/strict';
import { moduller } from '../src/js/modules.js';
import { ayristir } from '../src/js/utils/formatter.js';
const h = (id, v) => moduller.find(m => m.id === id).hesapla(v)[0][1];
test('Türkçe sayı girişi', () => {
  assert.equal(ayristir('1.250,50'), 1250.5); assert.equal(ayristir('2.5'), 2.5);
  assert.equal(ayristir('0.125'), 0.125); assert.ok(Number.isNaN(ayristir('1,2,3')));
});
test('12 ekranın örnek sonuçları', () => {
  const o = [['indirim',{f:200,o:25},'150,00 TL'],['kdv',{d:'1',t:120,o:20},'120,00 TL'],['yuzde',{t:'xy',a:200,b:15},'30,00'],
  ['yakit',{l:6,k:100,p:50,g:'0'},'300,00 TL'],['birim',{d:100,x:'Sıcaklık|°C',z:'Sıcaklık|°F'},'212,00 °F'],['maas',{u:100,s:8,g:5},'17.333,33 TL'],
  ['taksit',{a:1200,r:0,n:12},'100,00 TL'],['elektrik',{w:1000,s:2,g:30,p:3},'180,00 TL'],['fark',{a:'2024-02-28',z:'2024-03-01'},'2'],
  ['ekle',{a:'2024-02-28',y:'1',n:1},'29.02.2024'],['vki',{k:70,c:175},'22,9 kg/m²'],['bahsis',{h:100,o:10,k:4},'27,50 TL']];
  for (const [id, v, beklenen] of o) assert.equal(h(id, v), beklenen, id);
});
test('hatalı girişler reddedilir', () => {
  assert.throws(() => h('yuzde', {t:'degisim',a:0,b:5}), /tanımsız/);
  assert.throws(() => h('bahsis', {h:1,o:0,k:0}), /Kişi/);
  assert.throws(() => h('fark', {a:'2025-02-29',z:'2025-03-01'}), /tarih/);
});
