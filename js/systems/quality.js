import { ZOOM } from '../data/constants.js';

const MAX_PIXELS = 1920 * 1080;  // telas maiores ampliam a imagem em vez de desenhar mais
const WINDOW = 3;                // segundos de cada medição
const MIN_FPS = 42;
const STEP_DOWN = 0.8, MIN_QUALITY = 0.6;

export const quality = {
  quality: 1,

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const native = Math.min(window.devicePixelRatio || 1, 2);
    const ratio = Math.min(native, Math.sqrt(MAX_PIXELS / (w * h))) * this.quality;
    // cw e ch medem a área visível em unidades do mundo, já com o zoom.
    this.cw = w / ZOOM;
    this.ch = h / ZOOM;
    this.pixelRatio = ratio * ZOOM;
    this.canvas.width = Math.floor(w * ratio);
    this.canvas.height = Math.floor(h * ratio);
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
    this.cam.w = this.cw;
    this.cam.h = this.ch;
  },

  // Computador lento: baixa a resolução do desenho até o jogo ficar fluido.
  watchSpeed(elapsed) {
    if (this.state !== 'play' || document.hidden) { this.speedTime = this.speedFrames = 0; return; }
    this.speedTime = (this.speedTime || 0) + elapsed;
    this.speedFrames = (this.speedFrames || 0) + 1;
    if (this.speedTime < WINDOW) return;
    const fps = this.speedFrames / this.speedTime;
    this.speedTime = this.speedFrames = 0;
    this.slowWindows = fps < MIN_FPS ? (this.slowWindows || 0) + 1 : 0;
    // a primeira janela lenta pode ser só o carregamento da região
    if (this.slowWindows < 2 || this.quality <= MIN_QUALITY) return;
    this.slowWindows = 0;
    this.quality = Math.max(MIN_QUALITY, this.quality * STEP_DOWN);
    this.resize();
  }
};
