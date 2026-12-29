export const byId = id => document.getElementById(id);

// Escrita que só toca na página quando o valor muda: cada escrita repinta o painel inteiro.
export function setText(el, value) {
  const text = String(value);
  if (el.shownText !== text) { el.shownText = text; el.textContent = text; }
}

export function setStyle(el, name, value) {
  const shown = el.shownStyle || (el.shownStyle = {});
  if (shown[name] !== value) { shown[name] = value; el.style.setProperty(name, value); }
}
