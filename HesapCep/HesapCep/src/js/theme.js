export function temaKur(anahtar) {
  anahtar.checked = true;
  const uygula = () => { document.documentElement.dataset.tema = anahtar.checked ? 'koyu' : 'acik'; };
  anahtar.addEventListener('change', uygula); uygula();
}
