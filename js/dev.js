// Cheats: escondidos do público. Abra o site com ?dev=1 para ligar neste navegador e com ?dev=0 para desligar.
const KEY = 'eclesia_dev';

function readDev() {
  try {
    const asked = new URLSearchParams(location.search).get('dev');
    if (asked === '1') localStorage.setItem(KEY, '1');
    if (asked === '0') localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === '1';
  } catch (e) { return false; }
}

export const DEV = readDev();
