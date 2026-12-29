// Peças em SVG dos ícones. O centro do desenho é (0,0) e a área visível vai de -24 a 24.
const INK = '#1a1320';
export const STEEL = '#c5cbd8', GOLD = '#f0bb3c', WOOD = '#8a5a2e', BONE = '#efe2ba', RED = '#d23a3f', GREEN = '#5fcf6a', SKY = '#8fd3f5', VIOLET = '#a873f0', FIRE = '#ff8a2b', LIGHT = '#fff0a8';

export const fill = (d, color, width = 2.4) => `<path d="${d}" fill="${color}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round"/>`;
export const flat = (d, color) => `<path d="${d}" fill="${color}"/>`;
export const line = (d, color, width = 3) => [[INK, width + 3.4], [color, width]].map(([c, w]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
export const at = (x, y, size, inner, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${inner}</g>`;
export const circle = (r, x = 0, y = 0) => `M${x - r} ${y} a${r} ${r} 0 1 1 ${r * 2} 0 a${r} ${r} 0 1 1 ${-r * 2} 0 Z`;

const around = (n, draw) => Array.from({ length: n }, (_, i) => draw(i / n * Math.PI * 2 - Math.PI / 2)).join('');
const dot = (a, r) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
export const rays = (n, from, to, color, width = 2.6) => line(around(n, a => `M${dot(a, from)} L${dot(a, to)} `), color, width);
export const burst = (n, outer, inner, color) => fill(`M${around(n, a => `${dot(a, outer)} L${dot(a + Math.PI / n, inner)} L`).slice(0, -2)} Z`, color);

export const cross = color => fill('M-3.4 -13 H3.4 V-5.4 H10 V1.2 H3.4 V14 H-3.4 V1.2 H-10 V-5.4 H-3.4 Z', color);
export const heart = color => fill('M0 14 C-20 1 -14 -14 -6 -13 C-2.5 -13 0 -10 0 -7 C0 -10 2.5 -13 6 -13 C14 -14 20 1 0 14 Z', color) + flat('M-9 -8 C-12 -6 -12 -2 -10 1 C-10 -3 -9 -5 -6 -8 Z', 'rgba(255,255,255,.6)');
export const star = color => fill('M0 -15 L3.8 -3.8 L15 0 L3.8 3.8 L0 15 L-3.8 3.8 L-15 0 L-3.8 -3.8 Z', color);
export const shield = (color, sign = '') => fill('M-15 -15 L0 -19 L15 -15 V0 C15 10 6 17 0 20 C-6 17 -15 10 -15 0 Z', color) + flat('M-12 -12.6 L0 -16 V17 C-6 14 -12 9 -12 0 Z', 'rgba(255,255,255,.22)') + sign;
export const book = (color, sign = '') => fill('M-16 -19 H13 Q16 -19 16 -16 V19 H-13 Q-16 19 -16 16 Z', color) + fill('M-13 13 H16 V19 H-13 Q-16 19 -16 16 Q-16 13 -13 13 Z', BONE, 2) + line('M-11 -17 V11', GOLD, 1) + at(2.5, -3, 0.62, sign);
export const openBook = (sign = '') => fill('M0 -9 C-6 -14 -15 -14 -21 -11 V12 C-15 9 -6 9 0 14 C6 9 15 9 21 12 V-11 C15 -14 6 -14 0 -9 Z', BONE) + line('M0 -9 V13', '#a98f5f', 1) + flat('M-17 -6 h11 v1.8 h-11 z M-17 -1 h11 v1.8 h-11 z M-17 4 h11 v1.8 h-11 z M6 -6 h11 v1.8 h-11 z M6 -1 h11 v1.8 h-11 z M6 4 h11 v1.8 h-11 z', '#8d7448') + sign;
export const scroll = (sign = '') => fill('M-13 -15 H13 V15 H-13 Z', BONE) + fill('M-17 -19 H17 V-13 H-17 Z', '#cdb27a') + fill('M-17 13 H17 V19 H-17 Z', '#cdb27a') + (sign || flat('M-8 -8 H8 V-6 H-8 Z M-8 -2 H8 V0 H-8 Z M-8 4 H4 V6 H-8 Z', '#7c5a2c'));
export const flask = color => fill('M-4.5 -14 H4.5 V-7 C15 -3 17 7 13 14 Q11 19 5 19 H-5 Q-11 19 -13 14 C-17 7 -15 -3 -4.5 -7 Z', '#d9ecf2') + flat('M-13.6 3 Q-7 0 0 3 T13.6 3 Q14.4 9 12 13.4 Q10.4 17.6 5 17.6 H-5 Q-10.4 17.6 -12 13.4 Q-14.4 9 -13.6 3 Z', color) + fill('M-5.5 -20 H5.5 V-14 H-5.5 Z', WOOD) + flat('M-9 -1 Q-12 2 -11 7 Q-9 2 -6 -1 Z', '#fff');
export const drop = (color, sign = '') => fill('M0 -20 C9 -8 14 -1 14 6 A14 13.5 0 0 1 -14 6 C-14 -1 -9 -8 0 -20 Z', color) + flat('M-9 3 C-9 -1 -6 -5 -4 -8 C-5 -3 -7 0 -6 8 C-8 8 -9 6 -9 3 Z', 'rgba(255,255,255,.65)') + sign;
export const flame = (outer = FIRE, inner = '#ffe27a') => fill('M1 -21 C4 -11 15 -6 14 6 C13 15 7 20 0 20 C-8 20 -14 14 -14 6 C-14 0 -10 -4 -9 -10 C-6 -8 -4 -6 -3 -3 C0 -8 1 -13 1 -21 Z', outer) + flat('M0 -3 C3 3 8 5 7 11 C6 16 3 17.6 0 17.6 C-4 17.6 -7 15 -7 11 C-7 5 -1 4 0 -3 Z', inner);
export const arrow = (feather = RED, tip = STEEL) => line('M0 15 V-8', WOOD, 2.6) + fill('M0 -21 L6.5 -7 L0 -10 L-6.5 -7 Z', tip) + fill('M0 9 L-5 13 V20 L0 16 L5 20 V13 Z', feather, 2);
export const sword = (blade = STEEL) => fill('M-4 7 V-14 L0 -21 L4 -14 V7 Z', blade) + line('M0 -14 V5', '#8e95a6', 0.4) + fill('M-10 7 H10 V11 H-10 Z', GOLD) + fill('M-2.4 11 H2.4 V18 H-2.4 Z', WOOD, 2) + fill(circle(2.8, 0, 19.4), GOLD, 2);
export const boot = (color, wing = '#f7f4ea') => fill('M-7 -18 H6 V3 L16 7 Q19.5 9 18.5 15 H-7 Z', color) + fill('M-7 -18 H6 V-12.5 H-7 Z', BONE, 2) + fill('M-6 -8 L-21 -13 L-17.5 -6 L-22 -5 L-16 0 L-18 4 L-6 4 Z', wing);
export const skull = (color = BONE) => fill('M-9 -10 C-15 -12 -18 -17 -17 -22 C-11 -20 -7 -18 -5 -13 Z M9 -10 C15 -12 18 -17 17 -22 C11 -20 7 -18 5 -13 Z', '#8d5a4a') + fill('M-12 -3 C-12 -17 12 -17 12 -3 V5 L7 9 V16 H-7 V9 L-12 5 Z', color) + flat('M-8.5 -3 L-2 0 L-3 5 L-8 4 Z M8.5 -3 L2 0 L3 5 L8 4 Z M-3 16 V11 h1.6 V16 Z M1.4 16 V11 H3 V16 Z', '#3a0f14');
export const orb = color => fill(circle(14, 0, -3), color) + flat('M-9 -7 A11 11 0 0 1 0 -14 Q-6 -10 -7 -4 Z', 'rgba(255,255,255,.75)') + fill('M-11 12 H11 L15 19 H-15 Z', GOLD);
export const gem = color => fill('M0 -18 L10 -8 L7 12 L0 19 L-7 12 L-10 -8 Z', color) + flat('M0 -15 L-7 -7 L-4.5 9 L-1 13 Z', 'rgba(255,255,255,.45)');
export const eye = color => fill('M-20 0 Q0 -20 20 0 Q0 20 -20 0 Z', BONE) + fill(circle(7.5), color) + flat(circle(3), INK) + flat(circle(1.6, -2.5, -2.5), '#fff');
export const crown = (color = GOLD, jewel = RED) => fill('M-17 12 L-20 -10 L-9 0 L0 -17 L9 0 L20 -10 L17 12 Z', color) + fill('M-17 12 H17 V18 H-17 Z', color) + flat(`${circle(2.8, 0, 6)} ${circle(2, -10, 7)} ${circle(2, 10, 7)}`, jewel);
export const crook = color => line('M-2 21 V-8 C-2 -20 13 -20 13 -10 C13 -3 4 -3 4 -9', color, 4);
export const chalice = (color = GOLD) => fill('M-13 -13 H13 C13 0 8 6 3 7 V13 L10 18 H-10 L-3 13 V7 C-8 6 -13 0 -13 -13 Z', color) + flat('M-10 -9 C-10 -3 -8 1 -5 3 C-7 -1 -7 -5 -6.5 -9 Z', 'rgba(255,255,255,.55)');
export const anvil = () => fill('M-20 -7 H-9 V-11 H18 V-4 C12 -4 7 0 7 5 L12 11 V16 H-12 V11 L-7 5 C-7 1 -12 -2 -20 -7 Z', '#79809a') + flat('M-7 -9 H16 V-7 H-7 Z', 'rgba(255,255,255,.5)');
export const hammer = () => line('M0 20 V-6', WOOD, 3.6) + fill('M-15 -18 H11 L16 -11 L11 -4 H-15 Z', STEEL) + flat('M-13 -16 H10 L12 -13 H-13 Z', 'rgba(255,255,255,.55)');
export const mug = () => line('M10 -5 H17 V9 H10', BONE, 2.6) + fill('M-14 -9 H10 V18 H-14 Z', '#e8a02e') + line('M-7 -3 V12 M2 -3 V12', '#b56f16', 1) + fill('M-16 -8 C-18 -15 -10 -18 -7 -15 C-4 -21 4 -20 5 -15 C11 -18 15 -12 12 -8 C8 -4 4 -7 1 -6 C-4 -3 -10 -6 -16 -8 Z', '#fff8e6');
export const bomb = () => fill(circle(14, -2, 5), '#3f4358') + flat('M-11 2 A10 10 0 0 1 -4 -5 Q-8 0 -9 5 Z', 'rgba(255,255,255,.5)') + line('M6 -7 Q9 -16 15 -14', WOOD, 2) + at(16.5, -15, 0.5, burst(7, 15, 6, '#ffd23f'));
export const bolt = (color = '#ffd23f') => fill('M5 -21 L-12 4 H-2 L-6 21 L13 -6 H2 Z', color);
