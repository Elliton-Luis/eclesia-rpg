import { GAME } from './game.js';
import { DEV } from './dev.js';
import { installCheatConsole } from './systems/cheat-console.js';

window.addEventListener('load', () => {
  GAME.init();
  if (DEV) installCheatConsole(GAME);
});
