import { Clipboard } from '@capacitor/clipboard';
export const kopyala = metin => Clipboard.write({ string: metin });
