import { App } from '@capacitor/app';
const $ = s => document.querySelector(s);
export function sekmeAc(ad) {
  document.querySelectorAll('[data-ekran]').forEach(e => { e.hidden = e.dataset.ekran !== ad; });
  document.querySelectorAll('nav button').forEach(x => x.toggleAttribute('aria-current', x.dataset.sekme === ad));
  window.scrollTo(0, 0);
}
export function navKur() {
  document.querySelectorAll('nav button').forEach(x => { x.onclick = () => sekmeAc(x.dataset.sekme); });
  App.addListener('backButton', () => {
    if ($('#hesap').open) $('#hesap').close();
    else if ($('[data-ekran="ana"]').hidden) sekmeAc('ana');
    else App.exitApp();
  });
  sekmeAc('ana');
}
