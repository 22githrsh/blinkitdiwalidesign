// --- ThemeData.js ---
// Constants for bulbs, colors, themes, and cards

export const NUM_BULBS_PER_ROW = 40;

export const FESTIVE_COLORS = [
  '#FFD700', // Gold
  '#FFC72C', // Yellow-Gold
  '#FFFACD', // Soft White
  '#FF69B4', // Pink
];

export const THEMES = [
  { name: 'Gold Saffron', bgFrom: 'from-[#6E3C00]', bgTo: 'to-[#FFD700]', text: 'text-yellow-200', cardBg: 'bg-yellow-800/70' },
  { name: 'Royal Magenta', bgFrom: 'from-purple-900', bgTo: 'to-fuchsia-700', text: 'text-pink-300', cardBg: 'bg-purple-800/70' },
  { name: 'Deep Maroon', bgFrom: 'from-[#4D0000]', bgTo: 'to-[#FF4500]', text: 'text-red-200', cardBg: 'bg-red-800/70' },
  { name: 'Teal and Cyan', bgFrom: 'from-teal-900', bgTo: 'to-cyan-400', text: 'text-teal-200', cardBg: 'bg-teal-800/70' },
];

export const CARDS = [
  { title: "Lights, Diya & Rangoli", icon: "🪔" },
  { title: "Chocolate Packs & More", icon: "🍫" },
  { title: "Dry Fruits", icon: "🥜" },
  { title: "Electronics", icon: "🎧" },
  { title: "Diwali Gifting", icon: "🎁" },
  { title: "Indian Sweets", icon: "🍮" },
  { title: "Home Makeover", icon: "🛋️" },
  { title: "Dhanteras & Pooja Needs", icon: "💰" },
];
