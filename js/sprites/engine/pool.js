// Fila de desenhos pesados. Eles rodam em Web Workers, fora do laço do jogo.
const FORGET_AFTER = 1000; // ms: pedido de cenário que ninguém repete já saiu da tela
const queue = new Map();   // pedidos que ainda não começaram
const running = new Map();
let workers = null, runHere = null;

function finish(key, result) {
  const { done } = running.get(key);
  running.delete(key);
  done(result);
}

function startWorkers() {
  workers = [];
  const count = (navigator.hardwareConcurrency || 4) > 4 ? 2 : 1;
  for (let i = 0; i < count; i++) {
    const worker = new Worker(new URL('../../workers/painter.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => { worker.busy = null; finish(data.key, data.result); dispatch(); };
    worker.onerror = () => abandon(worker);
    workers.push(worker);
  }
}

// Navegador sem Worker de módulo: os desenhos voltam para o laço do jogo, um por vez.
function abandon(worker) {
  worker.terminate();
  workers = workers.filter(w => w !== worker);
  if (worker.busy) { queue.set(worker.busy, running.get(worker.busy)); running.delete(worker.busy); }
  if (!workers.length && !runHere) import('../../workers/jobs.js').then(m => { runHere = m.runJob; dispatch(); });
}

function nextKey() {
  const now = performance.now();
  let best = null;
  for (const [key, entry] of queue) {
    if (entry.fades && now - entry.asked > FORGET_AFTER) queue.delete(key);
    else if (!best || entry.priority < queue.get(best).priority) best = key;
  }
  return best;
}

function take(key) {
  const entry = queue.get(key);
  queue.delete(key);
  running.set(key, entry);
  return entry.job;
}

function dispatch() {
  for (const worker of workers) {
    if (worker.busy) continue;
    const key = nextKey();
    if (!key) return;
    worker.busy = key;
    worker.postMessage({ key, job: take(key) });
  }
  if (!runHere || running.size) return;
  const key = nextKey();
  if (key) { const result = runHere(take(key)); setTimeout(() => { finish(key, result); dispatch(); }, 0); }
}

// Pede um desenho. Menor `priority` sai primeiro. Repetir o pedido só atualiza a prioridade.
export function requestDrawing(key, job, priority, done, fades = false) {
  if (running.has(key)) return;
  queue.set(key, { job, priority, done, fades, asked: performance.now() });
  if (!workers) startWorkers();
  dispatch();
}
