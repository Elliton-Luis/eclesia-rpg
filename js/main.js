import { GAME } from './game.js';
import { installCheatConsole } from './systems/cheat-console.js';

window.addEventListener('load', () => {
  GAME.init();
  installCheatConsole(GAME);
});
