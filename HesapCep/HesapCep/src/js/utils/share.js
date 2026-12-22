import { Share } from '@capacitor/share';
export const paylas = metin => Share.share({ title: 'HesapCep', text: metin });
