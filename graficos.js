/* Gráficos leves em SVG: linha (com período de comparação tracejado) e colunas, com dica ao passar o mouse. */
const reg = new Map();
const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (v) => new Intl.NumberFormat("pt-BR").format(Math.round(v || 0));
function escala(max) { if (max <= 4) return [0, 1, 2, 3, 4].filter((x) => x <= Math.max(max, 4)); const p = Math.pow(10, Math.floor(Math.log10(max))); const passo = [1, 2, 2.5, 5, 10].map((m) => m * p).find((s) => max / s <= 4) || p * 10; const out = []; for (let v = 0; v <= max + passo * 0.001; v += passo) out.push(v); if (out[out.length - 1] < max) out.push(out[out.length - 1] + passo); return out; }

function desenhaUm(el) {
  const d = reg.get(el.dataset.g); if (!d) return;
  const W = Math.max(el.clientWidth, 280), H = d.opts.altura || 220, pl = 34, pr = 10, pt = 10, pb = 26;
  const iw = W - pl - pr, ih = H - pt - pb, N = d.labels.length;
  const max = Math.max(1, ...d.a, ...(d.b || [])); const ticks = escala(max); const top = ticks[ticks.length - 1];
  const x = (i) => pl + (N <= 1 ? iw / 2 : (i / (N - 1)) * iw), y = (v) => pt + ih - (v / top) * ih;
  const passoRot = Math.ceil(N / Math.max(2, Math.floor(iw / 62)));
  let s = `<svg class="graf" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(d.opts.nome)}"><defs><linearGradient id="gradCh" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--ch)" stop-opacity=".22"/><stop offset="1" stop-color="var(--ch)" stop-opacity="0"/></linearGradient></defs>`;
  ticks.forEach((t) => (s += `<line class="grade-l" x1="${pl}" x2="${W - pr}" y1="${y(t)}" y2="${y(t)}"/><text x="${pl - 8}" y="${y(t) + 4}" text-anchor="end">${t >= 1000 ? fmt(t / 1000) + " mil" : fmt(t)}</text>`));
  if (d.tipo === "colunas") {
    const bw = Math.max(2, Math.min(28, (iw / N) * 0.62)), xc = (i) => pl + (i + 0.5) * (iw / N);
    d.a.forEach((v, i) => { const h = Math.max(v ? 2 : 0, ih - (y(v) - pt)); const yy = pt + ih - h; const r = Math.min(4, bw / 2, h); s += h ? `<path class="bar" d="M${xc(i) - bw / 2},${pt + ih} V${yy + r} Q${xc(i) - bw / 2},${yy} ${xc(i) - bw / 2 + r},${yy} H${xc(i) + bw / 2 - r} Q${xc(i) + bw / 2},${yy} ${xc(i) + bw / 2},${yy + r} V${pt + ih} Z"/>` : ""; });
    d.labels.forEach((l, i) => { if ((i % passoRot === 0 && N - 1 - i >= passoRot * 0.6) || i === N - 1) s += `<text x="${xc(i)}" y="${H - 6}" text-anchor="middle">${esc(l)}</text>`; });
    d.xs = d.labels.map((_, i) => xc(i));
  } else {
    const path = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
    if (d.b) s += `<path class="ln cmp" d="${path(d.b.slice(0, N))}"/>`;
    s += `<path class="area" d="${path(d.a)} L${x(N - 1)},${pt + ih} L${x(0)},${pt + ih} Z"/><path class="ln" d="${path(d.a)}"/>`;
    if (N === 1) s += `<circle class="ponto" cx="${x(0)}" cy="${y(d.a[0])}" r="4"/>`;
    d.labels.forEach((l, i) => { if ((i % passoRot === 0 && N - 1 - i >= passoRot * 0.6) || i === N - 1) s += `<text x="${x(i)}" y="${H - 6}" text-anchor="${i === 0 ? "start" : i === N - 1 ? "end" : "middle"}">${esc(l)}</text>`; });
    d.xs = d.labels.map((_, i) => x(i));
  }
  s += `<line class="mira" x1="0" x2="0" y1="${pt}" y2="${pt + ih}" visibility="hidden"/><circle class="ponto" r="4.5" visibility="hidden"/><rect class="hov" x="${pl}" y="0" width="${iw}" height="${H}"/></svg>`;
  el.innerHTML = s + (d.b ? `<div class="legenda"><span><i></i>${esc(d.opts.nome)}</span><span><i class="cmp"></i>${esc(d.opts.nomeB || "comparação")}</span></div>` : "");
  const svg = el.querySelector("svg"), mira = svg.querySelector(".mira"), pto = svg.querySelector("circle.ponto:last-of-type");
  let dica = document.querySelector(".dicagraf"); if (!dica) { dica = document.createElement("div"); dica.className = "dicagraf"; dica.hidden = true; document.body.appendChild(dica); }
  const some = () => { dica.hidden = true; mira.setAttribute("visibility", "hidden"); pto.setAttribute("visibility", "hidden"); };
  svg.querySelector(".hov").addEventListener("mousemove", (e) => {
    const bx = svg.getBoundingClientRect(); const mx = e.clientX - bx.left; let i = 0, best = 1e9;
    d.xs.forEach((xx, k) => { const dd = Math.abs(xx - mx); if (dd < best) { best = dd; i = k; } });
    mira.setAttribute("x1", d.xs[i]); mira.setAttribute("x2", d.xs[i]); mira.setAttribute("visibility", "visible");
    if (d.tipo !== "colunas") { pto.setAttribute("cx", d.xs[i]); pto.setAttribute("cy", y(d.a[i])); pto.setAttribute("visibility", "visible"); }
    dica.innerHTML = `<b>${esc(d.labels[i])}</b><div><span>${esc(d.opts.nome)}</span><strong>${fmt(d.a[i])}</strong></div>${d.b && d.b[i] != null ? `<div><span>${esc(d.opts.nomeB || "comparação")}</span><strong>${fmt(d.b[i])}</strong></div>` : ""}`;
    dica.hidden = false; const dx = e.clientX + 14 + 170 > innerWidth ? e.clientX - 184 : e.clientX + 14; dica.style.left = dx + "px"; dica.style.top = e.clientY - 20 + "px";
  });
  svg.querySelector(".hov").addEventListener("mouseleave", some);
}
export const G = {
  linha(id, labels, a, b, opts = {}) { reg.set(id, { tipo: "linha", labels, a, b, opts }); return `<div class="graf-box" data-g="${id}" style="min-height:${opts.altura || 220}px"></div>`; },
  colunas(id, labels, a, opts = {}) { reg.set(id, { tipo: "colunas", labels, a, opts }); return `<div class="graf-box" data-g="${id}" style="min-height:${opts.altura || 220}px"></div>`; },
  desenha() { document.querySelectorAll(".graf-box[data-g]").forEach(desenhaUm); },
};
let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(G.desenha, 150); });
