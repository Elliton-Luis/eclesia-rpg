// Traço do jogo: cada peça recebe sombra, base e luz a partir de uma cor só,
// com a luz sempre vindo do alto à esquerda.
export const INK = '#1a1320';

const toneCache = new Map();

// Skin em uso durante um desenho: troca cada cor antes de ela chegar à tela.
let dye = color => color;
export function withDye(change, paint) {
  const before = dye;
  dye = change;
  paint();
  dye = before;
}

export function toHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, l = (max + min) / 2;
  if (d === 0) return [250, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}

function towardHue(h, target, amount) {
  const diff = ((target - h + 540) % 360) - 180;
  return h + Math.max(-amount, Math.min(amount, diff));
}

const css = (h, s, l) => `hsl(${h.toFixed(1)} ${(Math.min(1, s) * 100).toFixed(1)}% ${(Math.min(1, l) * 100).toFixed(1)}%)`;

export function tones(hex) {
  let t = toneCache.get(hex);
  if (!t) {
    const [h, s, l] = toHsl(hex);
    t = {
      deep: css(towardHue(h, 265, 26), s * 0.95 + 0.04, l * 0.42),
      shade: css(towardHue(h, 265, 14), s, l * 0.68),
      base: hex,
      light: css(towardHue(h, 48, 12), s * 0.92, Math.min(l + (1 - l) * 0.24, l * 1.32 + 0.035))
    };
    toneCache.set(hex, t);
  }
  return t;
}

// Peça com volume. `depth` é a espessura da sombra; `line` é o traço interno.
export function part(ctx, path, color, { depth = 2.5, line = 1.1, shine = true } = {}) {
  const t = tones(dye(color));
  ctx.save();
  ctx.clip(path);
  ctx.fillStyle = t.shade;
  ctx.fill(path);
  ctx.translate(-depth, -depth * 0.8);
  ctx.fillStyle = t.base;
  ctx.fill(path);
  if (shine) {
    ctx.translate(-depth * 1.5, -depth * 1.3);
    ctx.fillStyle = t.light;
    ctx.fill(path);
  }
  ctx.restore();
  if (line) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = line;
    ctx.lineJoin = 'round';
    ctx.stroke(path);
  }
}

export function flat(ctx, path, color) {
  ctx.fillStyle = dye(color);
  ctx.fill(path);
}

export function stroke(ctx, path, color, width) {
  ctx.strokeStyle = dye(color);
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke(path);
}

export const shape = d => new Path2D(d);

export function oval(x, y, rx, ry = rx, angle = 0) {
  const p = new Path2D();
  p.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  return p;
}

export function poly(...points) {
  const p = new Path2D();
  for (let i = 0; i < points.length; i += 2) p.lineTo(points[i], points[i + 1]);
  p.closePath();
  return p;
}

// Membro: cápsula que afina de w1 para w2.
export function limb(x1, y1, x2, y2, w1, w2 = w1) {
  const a = Math.atan2(y2 - y1, x2 - x1), q = Math.PI / 2;
  const p = new Path2D();
  p.arc(x1, y1, w1, a + q, a - q);
  p.arc(x2, y2, w2, a - q, a + q);
  p.closePath();
  return p;
}

// Luzes ficam fora da silhueta: sem isto, o contorno viraria uma mancha escura.
let glowEnabled = true;

export function paintSolid(ctx, paint) {
  glowEnabled = false;
  paint(ctx);
  glowEnabled = true;
}

export function glow(ctx, x, y, r, color) {
  if (!glowEnabled) return;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}
