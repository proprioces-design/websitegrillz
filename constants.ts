import { Product } from './types';

// Simulate 36 frames for a 360 view (10 degrees per frame)
const grillz360_1 = ['🦷', '🦷', '🦷', '💎', '💎', '💎', '💎', '💎', '💠', '💠', '💠', '💠', '💠', '💍', '💍', '💍', '💍', '💍', '💍', '💍', '💍', '💍', '💠', '💠', '💠', '💠', '💠', '💎', '💎', '💎', '💎', '💎', '🦷', '🦷', '🦷', '🦷'];
const grillz360_2 = ['🦷', '🦷', '⚜️', '⚜️', '⚜️', '⚜️', '🔱', '🔱', '🔱', '🔱', '🏵️', '🏵️', '🏵️', '🏵️', '🏵️', '🔱', '🔱', '🔱', '🔱', '⚜️', '⚜️', '⚜️', '⚜️', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷'];
const grillz360_3 = ['🦷', '🦷', '👑', '👑', '👑', '👑', '🏆', '🏆', '🏆', '🏆', '🥇', '🥇', '🥇', '🥇', '🥇', '🏆', '🏆', '🏆', '🏆', '👑', '👑', '👑', '👑', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷'];
const grillz360_4 = ['🦷', '🦷', '✨', '✨', '✨', '✨', '🌟', '🌟', '🌟', '🌟', '💫', '💫', '💫', '💫', '💫', '🌟', '🌟', '🌟', '🌟', '✨', '✨', '✨', '✨', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷', '🦷'];


export const products: Product[] = [
  {
    id: 1,
    name: 'The Phantom Set',
    category: 'SET COMPLETO',
    price: 9500,
    description: 'Oro bianco 18 carati con incastonatura pavé di diamanti VVS su ogni dente. Il massimo della brillantezza discreta.',
    badge: 'NUOVO',
    images: grillz360_1
  },
  {
    id: 2,
    name: 'The Rose Gold Cut',
    category: 'SINGOLO/COPPIA',
    price: 1800,
    description: 'Un pezzo statement in oro rosa 14 carati. Finitura lucida a specchio con dettagli a taglio profondo.',
    badge: 'CLASSIC',
    images: grillz360_2
  },
  {
    id: 3,
    name: 'The Platinum Elite',
    category: 'SET PREMIUM',
    price: 12500,
    description: 'Platino puro con diamanti taglio brillante. L\'eccellenza assoluta per i veri intenditori.',
    badge: 'ESCLUSIVO',
    images: grillz360_3
  },
  {
    id: 4,
    name: 'The Gold Classic',
    category: 'SINGOLO',
    price: 950,
    description: 'Oro giallo 14 carati, design classico e senza tempo. Perfetto per chi cerca l\'eleganza essenziale.',
    badge: 'BESTSELLER',
    images: grillz360_4
  }
];

export const VEO_LOADING_MESSAGES = [
    "Contattando l'orafo digitale...",
    "Forgiando i pixel in un video...",
    "Lucidando i fotogrammi finali...",
    "Questo può richiedere alcuni minuti. I capolavori richiedono pazienza.",
    "Renderizzando la brillantezza...",
    "Quasi pronto a brillare...",
];
