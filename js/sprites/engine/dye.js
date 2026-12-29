import { SKINS } from '../../data/skins.js';
import { INK, toHsl, withDye } from './ink.js';

const KEEP = new Set([INK, '#b98f74', '#e9b98d', '#f2cba4']); // contorno e pele não mudam
const NEAR_BLACK = 0.07, GREY = 0.17, GOLD_HUES = [26, 56], BRIGHT = { s: 0.75, l: 0.55 };

function toHex(h, s, l) {
  const a = s * Math.min(l, 1 - l);
  const channel = n => {
    const k = (n + h / 30) % 12;
    return Math.round((l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0');
  };
  return `#${channel(0)}${channel(8)}${channel(4)}`;
}

// Decide pelo tom se a peça é pano, aço, ouro ou luz, e aplica a cor da skin.
function dyeColor(skin, hex) {
  const [h, s, l] = toHsl(hex);
  if (l < NEAR_BLACK || l > 0.97) return hex;
  if (s > BRIGHT.s && l > BRIGHT.l) return skin.spark === undefined ? hex : toHex(skin.spark, s, l);
  const golden = h >= GOLD_HUES[0] && h <= GOLD_HUES[1] && s >= 0.3 && l > 0.3;
  const [hue, sat, light] = golden ? skin.trim : s < GREY ? skin.metal : skin.cloth;
  return toHex(hue, sat, Math.min(0.88, l * light));
}

const dyers = new Map();
function dyerOf(id) {
  if (!dyers.has(id)) {
    const known = new Map();
    dyers.set(id, color => {
      if (color[0] !== '#' || color.length !== 7 || KEEP.has(color)) return color;
      if (!known.has(color)) known.set(color, dyeColor(SKINS[id], color));
      return known.get(color);
    });
  }
  return dyers.get(id);
}

// Devolve a mesma função de desenho, com as cores da skin.
export const dyed = (id, paint) => (id ? (ctx => withDye(dyerOf(id), () => paint(ctx))) : paint);
