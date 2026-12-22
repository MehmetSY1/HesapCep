import { sayi, pozitif, tam, yuvarla as y } from '../utils/validation.js';
export function vki(kg, cm) { pozitif(kg, 'Kilo'); pozitif(cm, 'Boy'); return kg / (cm / 100) ** 2; }
