/* Painel Prudente & Canalini · app.prudenteecanalini.com.br
   Lê o mesmo banco do site (Supabase do escritório): leads, site_events e config.
   Telas: Hoje, Dashboard, Contatos (lista e funil), Resultados do site, Editor do site e Ajustes. */
import { Banco } from "./banco.js";
import { G } from "./graficos.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SITE = (window.PC_SITE || "").replace(/\/?$/, "/");
const ic = (d) => `<svg viewBox="0 0 24 24">${d}</svg>`;
const I = {
  hoje: ic('<path d="M3 11 12 4l9 7v8a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
  dash: ic('<rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/>'),
  leads: ic('<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.7"/>'),
  funil: ic('<path d="M3 4h18l-7 8v6l-4 2v-8z"/>'),
  insta: ic('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>'),
  result: ic('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
  site: ic('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>'),
  texto: ic('<path d="M4 7V5h16v2M9 19h6M12 5v14"/>'),
  contato: ic('<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19 19 0 0 1 2.5 5.2 2 2 0 0 1 4.5 3h3a2 2 0 0 1 2 1.7l.4 2.6a2 2 0 0 1-.6 1.8L8 10.4a16 16 0 0 0 5.6 5.6l1.3-1.3a2 2 0 0 1 1.8-.6l2.6.4a2 2 0 0 1 1.7 2z"/>'),
  tag: ic('<path d="M20 12 12 20l-9-9V4h7z"/><circle cx="7.5" cy="7.5" r="1.3"/>'),
  link: ic('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
  equipe: ic('<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>'),
  banco: ic('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  menu: ic('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  x: ic('<path d="M6 6l12 12M18 6 6 18"/>'),
  zap: ic('<path d="M3 21l1.7-5A9 9 0 1 1 8 19.4z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.4 1.6c-3.7.3-8-4-7.7-7.7L10.2 7l1 2z"/>'),
  baixar: ic('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
  olho: ic('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  olhoX: ic('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1"/>'),
  pc: ic('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/>'),
  cel: ic('<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'),
  recarrega: ic('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>'),
  externo: ic('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'),
  copiar: ic('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>'),
  foto: ic('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>'),
  historico: ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>'),
  seta: ic('<path d="M7 17 17 7M8 7h9v9"/>'),
};

/* ---------------- textos e regras do escritório ---------------- */
const STATUS = [
  ["novo", "Novo"], ["contatado", "Em contato"], ["agendado", "Consulta agendada"], ["cliente", "Virou cliente"], ["perdido", "Não seguiu"],
];
const STATUS_NOME = Object.fromEntries(STATUS);
const AREAS = ["Sucessões e inventário", "Família", "Planejamento patrimonial", "Trabalhista", "Direito médico e do paciente", "Cível e consumidor", "Condomínios", "Trânsito", "Outro assunto"];
const PAGINAS_AREA = {
  "sucessoes-e-inventario": "Sucessões e inventário", familia: "Família", "planejamento-patrimonial": "Planejamento patrimonial", trabalhista: "Trabalhista",
  "direito-medico-e-do-paciente": "Direito médico e do paciente", "civel-e-consumidor": "Cível e consumidor", condominios: "Condomínios", transito: "Trânsito",
};
function nomePagina(p) {
  p = String(p || "/").split("?")[0].split("#")[0];
  if (p === "/" || p === "/index.html" || p === "") return "Página inicial";
  const m = p.match(/\/areas\/([^/]+)/); if (m) return "Área · " + (PAGINAS_AREA[m[1]] || m[1]);
  return p;
}
function canal(o) {
  o = o || {}; const f = String(o.fonte || o.utm_source || "").toLowerCase(), m = String(o.meio || o.utm_medium || "").toLowerCase();
  if (/cpc|ppc|paid|ads|anuncio|patrocin/.test(m)) return "Anúncios";
  if (m === "ia" || /chatgpt|openai|perplexity|gemini|copilot|claude/.test(f)) return "Buscas por IA";
  if (m === "local" || /perfil|gmb|meu_negocio|maps/.test(f)) return "Perfil do Google";
  if (m === "organic" || /^(google|bing|yahoo|duckduckgo)$/.test(f)) return "Busca orgânica";
  if (/instagram|^ig$|facebook|^fb$|linkedin|youtube|tiktok|threads/.test(f) || /social|bio|stories|reels/.test(m)) return "Redes sociais";
  if (/whatsapp|^wa$/.test(f)) return "WhatsApp";
  if (/email|newsletter/.test(f + m)) return "E-mail";
  if (!f || f === "direto") return "Direto";
  return "Outros sites";
}
const origemTexto = (o) => { o = o || {}; return [o.fonte, o.meio, o.campanha].filter((x) => x && x !== "none").join(" · ") || "direto"; };
const POS = { topo: "topo", final: "final", meio: "meio" };
const nomeBotao = (b) => {
  b = String(b || ""); if (!b) return "—";
  let m = b.match(/^area_pagina_([a-z-]+?)_(\w+)$/); if (m) return "Página " + (PAGINAS_AREA[m[1]] || m[1]) + " · " + m[2].replace(/_/g, " ");
  m = b.match(/^area_saiba_([a-z-]+)$/); if (m) return "Saiba mais · " + (PAGINAS_AREA[m[1]] || m[1]);
  const t = b.replace(/^cta_final/, "chamada final").replace(/^cta/, "chamada").replace(/_/g, " ").replace(/\bwhatsapp\b/i, "WhatsApp");
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const ehPrevia = (d) => d && d.origem && d.origem.fonte === "painel";

/* ---------------- formatação ---------------- */
const nf = new Intl.NumberFormat("pt-BR");
const n = (v) => nf.format(Math.round(v || 0));
const pct = (v, casas = 1) => (isFinite(v) ? (v * 100).toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: 0 }) : "0") + "%";
const dia = (d) => new Date(d).toLocaleDateString("sv-SE"); // AAAA-MM-DD no fuso do aparelho
const dataCurta = (d) => new Date(d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" }).replace(".", "");
const dataHora = (d) => new Date(d).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
const diaRot = (k) => { const [a, m, d] = k.split("-"); return d + "/" + m; };
function ha(d) {
  const min = (Date.now() - new Date(d)) / 60000;
  if (min < 1) return "agora"; if (min < 60) return "há " + Math.round(min) + " min";
  const h = min / 60; if (h < 24) return "há " + Math.round(h) + " h";
  const dd = h / 24; return dd < 2 ? "ontem" : "há " + Math.round(dd) + " dias";
}
const fone = (z) => { z = String(z || "").replace(/\D/g, ""); if (z.startsWith("55") && z.length > 11) z = z.slice(2); return z.length >= 10 ? `(${z.slice(0, 2)}) ${z.slice(2, -4)}-${z.slice(-4)}` : z; };
const zapLink = (z, msg) => { z = String(z || "").replace(/\D/g, ""); if (!z.startsWith("55")) z = "55" + z; return `https://wa.me/${z}?text=${encodeURIComponent(msg || "")}`; };
const primeiroNome = (s) => String(s || "").trim().split(/\s+/)[0] || "";
function delta(a, b) {
  if (b == null) return "";
  if (!b && !a) return `<span class="igual">igual ao período anterior</span>`;
  if (!b) return `<span class="sobe">▲ novo</span> <span>antes 0</span>`;
  const v = (a - b) / b; const cls = v > 0.001 ? "sobe" : v < -0.001 ? "desce" : "igual";
  return `<span class="${cls}">${v > 0.001 ? "▲" : v < -0.001 ? "▼" : "="} ${pct(Math.abs(v), 0)}</span> <span>vs. ${esc(Estado.rotCmp)} (${n(b)})</span>`;
}
function toast(t) { const el = $("#toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (el.hidden = true), 2600); }
function csv(nome, linhas) {
  const s = linhas.map((l) => l.map((c) => { c = String(c ?? ""); return /[;"\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c; }).join(";")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + s], { type: "text/csv;charset=utf-8" }));
  a.download = nome + ".csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ---------------- período (igual ao Dashboard da Spark) ---------------- */
const PERIODOS = [["hoje", "Hoje"], ["7", "7 dias"], ["30", "30 dias"], ["90", "90 dias"], ["mes", "Este mês"], ["ano", "Este ano"], ["12m", "12 meses"], ["pers", "Personalizado"]];
const COMPARA = [["anterior", "Período anterior"], ["ano", "Mesmo período do ano passado"], ["nao", "Não comparar"]];
const Estado = {
  periodo: lerLocal("pc-periodo") || "30", compara: lerLocal("pc-compara") || "anterior",
  de: lerLocal("pc-de") || "", ate: lerLocal("pc-ate") || "", rotCmp: "período anterior",
};
function lerLocal(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function gravaLocal(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function inicioDia(d) { d = new Date(d); d.setHours(0, 0, 0, 0); return d; }
function fimDia(d) { d = new Date(d); d.setHours(23, 59, 59, 999); return d; }
function faixa() {
  const hoje = new Date(); let de, ate = fimDia(hoje);
  const p = Estado.periodo;
  if (p === "hoje") de = inicioDia(hoje);
  else if (p === "mes") de = inicioDia(new Date(hoje.getFullYear(), hoje.getMonth(), 1));
  else if (p === "ano") de = inicioDia(new Date(hoje.getFullYear(), 0, 1));
  else if (p === "12m") { de = inicioDia(hoje); de.setFullYear(de.getFullYear() - 1); de.setDate(de.getDate() + 1); }
  else if (p === "pers" && Estado.de && Estado.ate) { de = inicioDia(Estado.de + "T00:00"); ate = fimDia(Estado.ate + "T00:00"); }
  else { const k = +p || 30; de = inicioDia(hoje); de.setDate(de.getDate() - (k - 1)); }
  let cde = null, cate = null;
  if (Estado.compara === "anterior") { const ms = ate - de + 1; cate = new Date(de - 1); cde = new Date(de - ms); Estado.rotCmp = "período anterior"; }
  else if (Estado.compara === "ano") { cde = new Date(de); cde.setFullYear(cde.getFullYear() - 1); cate = new Date(ate); cate.setFullYear(cate.getFullYear() - 1); Estado.rotCmp = "ano passado"; }
  return { de, ate, cde, cate };
}
function diasEntre(de, ate) { const out = []; const d = inicioDia(de); while (d <= ate) { out.push(dia(d)); d.setDate(d.getDate() + 1); } return out; }
function controlePeriodo(comparar = true) {
  const f = faixa();
  return `<div class="periodo">
    <select id="selPeriodo" aria-label="Período">${PERIODOS.map(([v, t]) => `<option value="${v}" ${Estado.periodo === v ? "selected" : ""}>${t}</option>`).join("")}</select>
    <span id="persCampos" ${Estado.periodo === "pers" ? "" : "hidden"}><input type="date" id="pDe" value="${Estado.de}" aria-label="De"> <span class="rot">até</span> <input type="date" id="pAte" value="${Estado.ate}" aria-label="Até"></span>
    ${comparar ? `<span class="rot">Comparar</span><select id="selCompara" aria-label="Comparar com">${COMPARA.map(([v, t]) => `<option value="${v}" ${Estado.compara === v ? "selected" : ""}>${t}</option>`).join("")}</select>` : ""}
  </div>`;
}
function textoFaixa() {
  const f = faixa(); const fm = (d) => d.toLocaleDateString("pt-BR");
  return `${fm(f.de)} – ${fm(f.ate)}${f.cde ? ` · comparando com ${fm(f.cde)} – ${fm(f.cate)}` : ""}`;
}
function ligaPeriodo(recarrega) {
  $("#selPeriodo")?.addEventListener("change", (e) => { Estado.periodo = e.target.value; gravaLocal("pc-periodo", Estado.periodo); if (Estado.periodo === "pers") { $("#persCampos").hidden = false; if (!Estado.de) return; } recarrega(); });
  $("#selCompara")?.addEventListener("change", (e) => { Estado.compara = e.target.value; gravaLocal("pc-compara", Estado.compara); recarrega(); });
  ["pDe", "pAte"].forEach((id) => $("#" + id)?.addEventListener("change", () => { Estado.de = $("#pDe").value; Estado.ate = $("#pAte").value; gravaLocal("pc-de", Estado.de); gravaLocal("pc-ate", Estado.ate); if (Estado.de && Estado.ate) recarrega(); }));
}

/* ---------------- dados em memória ---------------- */
const Dados = {
  leads: null, eventosCache: new Map(), config: null,
  async carregaLeads(forca) { if (!this.leads || forca) this.leads = (await Banco.leads()).filter((l) => !ehPrevia(l.dados)); atualizaSino(); return this.leads; },
  async eventos(de, ate) {
    const k = de.toISOString() + "|" + ate.toISOString();
    if (!this.eventosCache.has(k)) this.eventosCache.set(k, Banco.eventos(de, ate).then((r) => r.filter((e) => !ehPrevia(e.dados))));
    return this.eventosCache.get(k);
  },
  async cfg(forca) { if (!this.config || forca) { this.config = {}; (await Banco.config()).forEach((r) => (this.config[r.chave] = r.valor || {})); } return this.config; },
};
const leadsEntre = (de, ate) => (Dados.leads || []).filter((l) => { const t = new Date(l.criado_em); return t >= de && t <= ate; });

/* ---------------- métricas a partir dos eventos ---------------- */
function metricas(evs, leads) {
  const pv = evs.filter((e) => e.tipo === "page_view");
  const pessoas = new Set(pv.map((e) => e.dados.vid).filter(Boolean));
  const visitas = new Set(pv.map((e) => e.dados.sid).filter(Boolean));
  const cont = (t) => evs.filter((e) => e.tipo === t).length;
  const contato = evs.filter((e) => /^(whatsapp_click|phone_click|email_click)$/.test(e.tipo)).length;
  return {
    pessoas: pessoas.size, visitas: visitas.size, paginas: pv.length,
    whatsapp: cont("whatsapp_click"), contato, formAberto: cont("form_open"), leads: leads.length,
    clientes: leads.filter((l) => l.status === "cliente").length,
    agendados: leads.filter((l) => l.status === "agendado" || l.status === "cliente").length,
  };
}
function contaPor(lista, chave, limite) {
  const m = new Map(); lista.forEach((x) => { const k = chave(x); if (k == null || k === "") return; m.set(k, (m.get(k) || 0) + 1); });
  const arr = [...m.entries()].sort((a, b) => b[1] - a[1]); return limite ? arr.slice(0, limite) : arr;
}
function porDia(lista, dias, quando = (x) => x.criado_em) { const m = Object.fromEntries(dias.map((d) => [d, 0])); lista.forEach((x) => { const k = dia(quando(x)); if (k in m) m[k]++; }); return dias.map((d) => m[d]); }
function pessoasPorDia(evs, dias) { const m = Object.fromEntries(dias.map((d) => [d, new Set()])); evs.forEach((e) => { if (e.tipo !== "page_view") return; const k = dia(e.criado_em); if (m[k]) m[k].add(e.dados.vid); }); return dias.map((d) => m[d].size); }
function barras(arr, opts = {}) {
  if (!arr.length) return `<div class="vazio">${opts.vazio || "Ainda sem dados no período."}</div>`;
  const max = Math.max(...arr.map((a) => a[1])) || 1, total = arr.reduce((s, a) => s + a[1], 0);
  return `<div class="barras">${arr.map(([k, v]) => `<div class="l" title="${esc(k)}: ${n(v)}"><span>${esc(opts.nome ? opts.nome(k) : k)}</span><b>${n(v)}${opts.pct ? `<small>${pct(v / total, 0)}</small>` : ""}</b><i><u style="width:${(v / max) * 100}%"></u></i></div>`).join("")}</div>`;
}
function funilHtml(leads) {
  const total = leads.length;
  const et = [["Chegaram", total], ["Em contato", leads.filter((l) => ["contatado", "agendado", "cliente"].includes(l.status)).length], ["Agendaram", leads.filter((l) => ["agendado", "cliente"].includes(l.status)).length], ["Viraram clientes", leads.filter((l) => l.status === "cliente").length]];
  return `<div class="funil">${et.map(([r, v], i) => `<div class="et"><span>${r}</span><div class="bx"><u style="width:${total ? Math.max((v / total) * 100, v ? 6 : 0) : 0}%"></u><em>${n(v)}</em></div><span class="tx">${i ? pct(total ? v / total : 0, 0) : "100%"}</span></div>`).join("")}</div>`;
}

/* ---------------- interface base ---------------- */
const MENU = [
  { g: "Escritório" },
  { id: "hoje", t: "Hoje", i: I.hoje, h: "#/hoje" },
  { id: "dashboard", t: "Dashboard", i: I.dash, h: "#/dashboard" },
  { id: "leads", t: "Contatos", i: I.leads, h: "#/leads", badge: true },
  { id: "funil", t: "Funil de atendimento", i: I.funil, h: "#/leads?ver=funil" },
  { sep: 1 }, { g: "Redes" },
  { id: "instagram", t: "Instagram e YouTube", i: I.insta, h: "/instagram/" },
  { sep: 1 }, { g: "Site" },
  { id: "resultados", t: "Resultados do site", i: I.result, h: "#/resultados/visao-geral" },
  { id: "site", t: "Editar o site", i: I.site, h: "#/site/paginas" },
  { id: "contatos-site", t: "Contatos e botões", i: I.contato, h: "#/site/contatos" },
  { sep: 1 }, { g: "Ajustes" },
  { id: "tags", t: "Tags e pixels", i: I.tag, h: "#/ajustes/tags" },
  { id: "utm", t: "Gerador de links", i: I.link, h: "#/ajustes/links" },
  { id: "acesso", t: "Equipe e acesso", i: I.equipe, h: "#/ajustes/acesso" },
];
function montaMenu(rotaAtiva) {
  $("#menu").innerHTML = MENU.map((m) => m.g ? `<div class="grupo">${m.g}</div>` : m.sep ? `<div class="sep"></div>` :
    `<a href="${m.h}" data-id="${m.id}" class="${rotaAtiva === m.id ? "on" : ""}" title="${m.t}">${m.i}<span>${m.t}</span>${m.badge ? `<b class="badge-novo" hidden></b>` : ""}</a>`).join("");
  const cel = [["hoje", "Hoje", I.hoje, "#/hoje"], ["leads", "Contatos", I.leads, "#/leads"], ["dashboard", "Números", I.dash, "#/dashboard"], ["site", "Site", I.site, "#/site/paginas"]];
  $("#barraCel").innerHTML = cel.map(([id, t, i, h]) => `<a href="${h}" class="${rotaAtiva === id || (id === "leads" && rotaAtiva === "funil") ? "on" : ""}">${i}<span>${t}</span>${id === "leads" ? `<b class="badge-novo" hidden></b>` : ""}</a>`).join("") + `<button id="celMenu">${I.menu}<span>Menu</span></button>`;
  $("#celMenu").onclick = () => $("#lateral").classList.add("aberta");
  atualizaSino();
}
function atualizaSino() {
  const novos = (Dados.leads || []).filter((l) => l.status === "novo").length;
  $("#sinoN").hidden = !novos; $("#sinoN").textContent = novos;
  $$(".badge-novo").forEach((b) => { b.hidden = !novos; b.textContent = novos; });
}
const tela = () => $("#tela");
function cab(titulo, sub, acoes = "", abas = "") { return `<div class="cab"><div><h1>${titulo}</h1>${sub ? `<p>${sub}</p>` : ""}${abas}</div>${acoes ? `<div class="acoes">${acoes}</div>` : ""}</div>`; }
function abas(lista, ativa) { return `<nav class="abas">${lista.map(([h, t, id]) => `<a href="${h}" class="${id === ativa ? "on" : ""}">${t}</a>`).join("")}</nav>`; }
const carregando = (t = "Carregando…") => `<div class="carregando">${t}</div>`;

/* =====================================================================
   HOJE
   ===================================================================== */
async function telaHoje() {
  tela().innerHTML = carregando();
  const hoje0 = inicioDia(new Date()), ontem0 = new Date(hoje0 - 86400000), agora = new Date();
  const ok = vivo();
  const [leads, evs] = await Promise.all([Dados.carregaLeads(), Dados.eventos(new Date(hoje0 - 13 * 86400000), fimDia(agora))]);
  if (!ok()) return;
  const evHoje = evs.filter((e) => new Date(e.criado_em) >= hoje0), evOntem = evs.filter((e) => { const t = new Date(e.criado_em); return t >= ontem0 && t < hoje0; });
  const mH = metricas(evHoje, leadsEntre(hoje0, agora)), mO = metricas(evOntem, leadsEntre(ontem0, new Date(hoje0 - 1)));
  const novos = leads.filter((l) => l.status === "novo"), agendados = leads.filter((l) => l.status === "agendado");
  const h = agora.getHours(), saud = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
  const quem = primeiroNome(Usuario.nome);
  const dias14 = diasEntre(new Date(hoje0 - 13 * 86400000), agora);
  const resumo = novos.length ? `${novos.length === 1 ? "1 pessoa espera" : novos.length + " pessoas esperam"} o primeiro retorno${agendados.length ? ` e ${agendados.length === 1 ? "há 1 consulta agendada" : "há " + agendados.length + " consultas agendadas"}` : ""}.` : agendados.length ? `Nenhum contato esperando retorno. ${agendados.length} consulta(s) agendada(s).` : "Nenhum contato esperando retorno. Tudo em dia.";
  const linhaLead = (l) => `<div class="cartao" data-lead="${esc(l.id)}" style="cursor:pointer">
      <div class="r" style="margin:0"><span class="n" style="color:var(--ink);font-size:14px">${esc(l.dados.nome)}</span>${new Date() - new Date(l.criado_em) > 864e5 && l.status === "novo" ? `<span class="atraso">Atrasado · ${ha(l.criado_em)}</span>` : `<span>${ha(l.criado_em)}</span>`}</div>
      <div class="s">${esc(l.dados.area || "Sem assunto")} · ${esc(canal(l.dados.origem))}</div>
      ${l.dados.mensagem ? `<div class="s" style="color:var(--mut)">“${esc(l.dados.mensagem.slice(0, 120))}${l.dados.mensagem.length > 120 ? "…" : ""}”</div>` : ""}
      <div class="linha-b" style="margin-top:8px"><a class="btn zap peq" target="_blank" rel="noopener" href="${zapLink(l.dados.whatsapp, `Olá, ${primeiroNome(l.dados.nome)}! Aqui é do Prudente & Canalini Advogados. Recebemos seu contato pelo site sobre ${String(l.dados.area || "o seu caso").toLowerCase()}.`)}" data-para="1">${I.zap} Responder no WhatsApp</a></div>
    </div>`;
  tela().innerHTML = `
  <div class="grade" style="margin-top:18px">
    <div class="card c8 destaque ola"><span class="tag">Hoje · ${agora.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span>
      <h1 style="margin-top:16px">${saud}${quem ? `, <em>${esc(quem)}</em>` : ""}.</h1>
      <p class="mut" style="margin-top:8px;max-width:560px">${resumo}</p>
      <div class="linha-b"><a class="btn esc" href="#/leads?status=novo"><span>Ver contatos novos</span><i>${I.seta}</i></a><a class="btn" href="#/dashboard">Abrir o Dashboard</a></div>
    </div>
    <div class="card c4"><h3>No site hoje <span class="dica">até ${agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</span></h3>
      <div class="corpo-c" style="display:grid;gap:14px">
        ${[["Pessoas", mH.pessoas, mO.pessoas], ["Cliques no WhatsApp", mH.whatsapp, mO.whatsapp], ["Contatos pelo formulário", mH.leads, mO.leads]].map(([r, a, b]) => `<div style="display:flex;justify-content:space-between;align-items:baseline"><span class="mut">${r}</span><span><b class="num" style="font-size:22px">${n(a)}</b> <small class="${a > b ? "sobe" : a < b ? "desce" : "igual"}" style="font-size:11.5px">ontem ${n(b)}</small></span></div>`).join("")}
      </div>
    </div>
    <div class="card c7"><h3>Esperando o primeiro retorno <span class="dica">${novos.length} contato(s)</span></h3>
      <div class="corpo-c" style="display:grid;gap:8px">${novos.slice(0, 6).map(linhaLead).join("") || `<div class="vazio">Ninguém esperando. Bom trabalho.</div>`}
      ${novos.length > 6 ? `<a class="btn peq" href="#/leads?status=novo">Ver todos os ${novos.length}</a>` : ""}</div>
    </div>
    <div class="card c5"><h3>Consultas agendadas</h3>
      <div class="corpo-c" style="display:grid;gap:8px">${agendados.slice(0, 6).map(linhaLead).join("") || `<div class="vazio">Nenhuma consulta marcada no funil.<br>Mude o status do contato para “Consulta agendada”.</div>`}</div>
    </div>
    <div class="card c12"><h3>Contatos nos últimos 14 dias <span class="dica">${n(leads.filter((l) => new Date(l.criado_em) >= new Date(hoje0 - 13 * 864e5)).length)} no total</span></h3>
      <div class="corpo-c">${G.colunas("h14", dias14.map(diaRot), porDia(leads, dias14), { nome: "Contatos", altura: 170 })}</div>
    </div>
  </div>`;
  ligaCartoesLead(); G.desenha();
}
function ligaCartoesLead() { $$("[data-lead]").forEach((c) => c.addEventListener("click", (e) => { if (e.target.closest("[data-para]")) return; abreLead(c.dataset.lead); })); }

/* =====================================================================
   DASHBOARD (cartões reorganizáveis, comparação de período)
   ===================================================================== */
const CARTOES = [
  ["kpis", "Indicadores principais"], ["leadsDia", "Contatos por dia"], ["funil", "Funil de atendimento"], ["origem", "Contatos por origem"], ["assunto", "Contatos por assunto"], ["botoes", "Botões que geraram contato"], ["pessoasDia", "Pessoas no site por dia"], ["paginasLead", "Páginas que geraram contato"], ["horario", "Horário dos contatos"],
];
function ordemDash() { let o = null; try { o = JSON.parse(lerLocal("pc-dash") || "null"); } catch (e) {} if (!o || !o.length) return CARTOES.map(([id]) => ({ id, on: true })); CARTOES.forEach(([id]) => { if (!o.find((x) => x.id === id)) o.push({ id, on: true }); }); return o.filter((x) => CARTOES.find((c) => c[0] === x.id)); }
async function telaDashboard() {
  tela().innerHTML = cab("Dashboard", "Os números do escritório cruzados no mesmo lugar: site, contatos e atendimento.", controlePeriodo(true) + `<button class="btn" id="personalizar">Editar</button>`) + `<div id="dashCorpo">${carregando()}</div>`;
  ligaPeriodo(telaDashboard); $("#personalizar").onclick = personalizarDash;
  const f = faixa();
  const ok = vivo();
  const [ , evs, evsC] = await Promise.all([Dados.carregaLeads(), Dados.eventos(f.de, f.ate), f.cde ? Dados.eventos(f.cde, f.cate) : Promise.resolve(null)]);
  if (!ok()) return;
  const L = leadsEntre(f.de, f.ate), LC = f.cde ? leadsEntre(f.cde, f.cate) : null;
  const m = metricas(evs, L), mc = evsC ? metricas(evsC, LC) : null;
  const dias = diasEntre(f.de, f.ate), diasC = f.cde ? diasEntre(f.cde, f.cate) : null;
  const taxa = m.pessoas ? m.leads / m.pessoas : 0, taxaC = mc && mc.pessoas ? mc.leads / mc.pessoas : null;
  const leadsD = porDia(L, dias), leadsDC = LC ? porDia(LC, diasC).slice(0, dias.length) : null;
  const kpi = (rot, v, b, fmt = n, info = "") => `<div class="card c3 kpi"><h3>${rot}${info ? `<span class="dica" title="${esc(info)}">ⓘ</span>` : ""}</h3><div class="v">${fmt(v)}</div><div class="d">${b == null ? "" : fmt === n ? delta(v, b) : `<span class="${v > b ? "sobe" : v < b ? "desce" : "igual"}">${v > b ? "▲" : v < b ? "▼" : "="} ${pct(Math.abs(v - b), 1).replace("%", " p.p.")}</span> <span>antes ${fmt(b)}</span>`}</div></div>`;
  const C = {
    kpis: () => kpi("Contatos recebidos", m.leads, mc?.leads) + kpi("Viraram clientes", m.clientes, mc?.clientes, n, "Contatos do período que hoje estão como “Virou cliente”") + kpi("Taxa de contato do site", taxa, taxaC, (v) => pct(v, 1), "Contatos pelo formulário ÷ pessoas que visitaram o site (quem aceitou cookies)") + kpi("Cliques no WhatsApp", m.whatsapp, mc?.whatsapp),
    leadsDia: () => `<div class="card c12"><h3>Contatos por dia <span class="dica">${n(m.leads)} no período</span></h3><div class="corpo-c">${G.linha("dLeads", dias.map(diaRot), leadsD, leadsDC, { nome: "Contatos", nomeB: Estado.rotCmp })}</div></div>`,
    funil: () => `<div class="card c6"><h3>Funil de atendimento</h3><p class="sub">Dos contatos que chegaram no período, até onde foram.</p>${funilHtml(L)}
      <div class="pares" style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line)"><div><span>Esperando retorno</span><b class="num">${n(L.filter((l) => l.status === "novo").length)}</b></div><div><span>Não seguiram</span><b class="num">${n(L.filter((l) => l.status === "perdido").length)}</b></div><div><span>Contato → cliente</span><b class="num">${pct(L.length ? m.clientes / L.length : 0, 1)}</b></div><div><span>Atrasados (+24 h sem retorno)</span><b class="num" style="color:var(--ruim)">${n(L.filter((l) => l.status === "novo" && Date.now() - new Date(l.criado_em) > 864e5).length)}</b></div></div></div>`,
    assunto: () => `<div class="card c6"><h3>Contatos por assunto</h3><div class="corpo-c">${barras(contaPor(L, (l) => l.dados.area || "Sem assunto"), { pct: true })}</div></div>`,
    origem: () => `<div class="card c6"><h3>Contatos por origem</h3><div class="corpo-c">${barras(contaPor(L, (l) => canal(l.dados.origem)), { pct: true })}</div></div>`,
    pessoasDia: () => `<div class="card c12"><h3>Pessoas no site por dia <span class="dica">${n(m.pessoas)} pessoas · ${n(m.paginas)} páginas vistas</span></h3><div class="corpo-c">${G.linha("dPess", dias.map(diaRot), pessoasPorDia(evs, dias), evsC ? pessoasPorDia(evsC, diasC).slice(0, dias.length) : null, { nome: "Pessoas", nomeB: Estado.rotCmp })}</div></div>`,
    botoes: () => `<div class="card c6"><h3>Botões que geraram contato</h3><div class="corpo-c">${barras(contaPor(L, (l) => l.dados.botao || "direto no formulário", 8), { nome: nomeBotao })}</div></div>`,
    horario: () => { const fx = [["Manhã (6h–12h)", 6, 12], ["Tarde (12h–18h)", 12, 18], ["Noite (18h–24h)", 18, 24], ["Madrugada (0h–6h)", 0, 6]]; return `<div class="card c6"><h3>Horário dos contatos</h3><p class="sub">Ajuda a decidir quem fica de plantão no WhatsApp.</p><div class="corpo-c">${barras(fx.map(([r, a, b]) => [r, L.filter((l) => { const h = new Date(l.criado_em).getHours(); return h >= a && h < b; }).length]), { pct: true })}</div></div>`; },
    paginasLead: () => `<div class="card c6"><h3>Páginas que geraram contato</h3><div class="corpo-c">${barras(contaPor(L, (l) => nomePagina(l.dados.pagina), 8))}</div></div>`,
  };
  $("#dashCorpo").innerHTML = `<p class="faixa">${textoFaixa()}</p><div class="grade">${ordemDash().filter((c) => c.on && C[c.id]).map((c) => C[c.id]()).join("")}</div>
    <p class="mini" style="margin-top:14px">Visitas e cliques contam quem aceitou os cookies do site. Contatos contam todos os formulários enviados.</p>`;
  G.desenha();
}
function personalizarDash() {
  let ordem = ordemDash(); CARTOES.forEach(([id]) => { if (!ordem.find((o) => o.id === id)) ordem.push({ id, on: true }); });
  const nome = Object.fromEntries(CARTOES);
  const pinta = () => `<button class="ico fecha" data-fecha>${I.x}</button><h2>Editar o Dashboard</h2><p class="mut" style="margin-top:6px">Escolha os blocos e a ordem. Fica salvo neste aparelho.</p>
    <div class="ordem" style="margin-top:18px">${ordem.map((o, i) => `<div class="${o.on ? "" : "off"}"><input type="checkbox" data-on="${i}" ${o.on ? "checked" : ""} aria-label="Mostrar ${esc(nome[o.id])}"><span>${esc(nome[o.id])}</span><button class="ico" data-sobe="${i}" title="Subir" ${i ? "" : "disabled"}>↑</button><button class="ico" data-desce="${i}" title="Descer" ${i < ordem.length - 1 ? "" : "disabled"}>↓</button></div>`).join("")}</div>
    <div class="linha-b"><button class="btn esc" data-ok><span>Salvar</span><i>${I.seta}</i></button><button class="btn" data-padrao>Voltar ao padrão</button></div>`;
  abreGaveta(pinta());
  $("#gaveta").onclick = (e) => {
    const t = e.target.closest("button,input"); if (!t) return;
    if (t.dataset.on != null) { ordem[+t.dataset.on].on = t.checked; }
    else if (t.dataset.sobe != null) { const i = +t.dataset.sobe; [ordem[i - 1], ordem[i]] = [ordem[i], ordem[i - 1]]; }
    else if (t.dataset.desce != null) { const i = +t.dataset.desce; [ordem[i + 1], ordem[i]] = [ordem[i], ordem[i + 1]]; }
    else if (t.hasAttribute("data-padrao")) { ordem = CARTOES.map(([id]) => ({ id, on: true })); }
    else if (t.hasAttribute("data-ok")) { gravaLocal("pc-dash", JSON.stringify(ordem)); fechaGaveta(); telaDashboard(); return; }
    else if (t.hasAttribute("data-fecha")) { fechaGaveta(); return; }
    $("#gaveta").innerHTML = pinta();
  };
}

/* =====================================================================
   CONTATOS (lista com filtros e CSV · funil arrastável · detalhe)
   ===================================================================== */
const Filtro = { q: "", status: "", area: "", canal: "", de: "", ate: "", limite: 100 };
function filtraLeads() {
  const q = Filtro.q.trim().toLowerCase();
  return (Dados.leads || []).filter((l) => {
    const d = l.dados || {};
    if (Filtro.status && l.status !== Filtro.status) return false;
    if (Filtro.area && d.area !== Filtro.area) return false;
    if (Filtro.canal && canal(d.origem) !== Filtro.canal) return false;
    if (Filtro.de && new Date(l.criado_em) < inicioDia(Filtro.de + "T00:00")) return false;
    if (Filtro.ate && new Date(l.criado_em) > fimDia(Filtro.ate + "T00:00")) return false;
    if (q && ![d.nome, d.whatsapp, d.area, d.mensagem, origemTexto(d.origem), d.botao, l.notas, canal(d.origem)].join(" ").toLowerCase().includes(q)) return false;
    return true;
  });
}
async function telaLeads(params) {
  if (params.get("status") != null) Filtro.status = params.get("status");
  const ver = params.get("ver") === "funil" ? "funil" : lerLocal("pc-ver-leads") === "funil" && !params.has("status") && !params.has("ver") ? "funil" : "lista";
  tela().innerHTML = cab(ver === "funil" ? "Funil de atendimento" : "Contatos", "Quem pediu atendimento pelo site, de onde veio e em que pé está.",
    `<div class="seg"><button data-ver="lista" class="${ver === "lista" ? "on" : ""}">Lista</button><button data-ver="funil" class="${ver === "funil" ? "on" : ""}">Funil</button></div><button class="btn" id="csvLeads">${I.baixar} CSV</button>`) + `<div id="leadsCorpo">${carregando()}</div>`;
  $$("[data-ver]").forEach((b) => (b.onclick = () => { gravaLocal("pc-ver-leads", b.dataset.ver); location.hash = b.dataset.ver === "funil" ? "#/leads?ver=funil" : "#/leads"; }));
  const ok = vivo(); await Dados.carregaLeads(); if (!ok()) return;
  const canais = [...new Set(Dados.leads.map((l) => canal(l.dados.origem)))].sort();
  $("#leadsCorpo").innerHTML = `<div class="filtros">
      <input class="cresce" id="fQ" placeholder="Buscar por nome, WhatsApp, assunto, origem ou nota" value="${esc(Filtro.q)}">
      <select id="fStatus"><option value="">Todos os status</option>${STATUS.map(([v, t]) => `<option value="${v}" ${Filtro.status === v ? "selected" : ""}>${t}</option>`).join("")}</select>
      <button class="btn so-cel" id="fMais">Filtros</button>
    </div><div class="filtros recolhe" id="fRecolhe">
      <select id="fArea"><option value="">Todos os assuntos</option>${AREAS.map((a) => `<option ${Filtro.area === a ? "selected" : ""}>${a}</option>`).join("")}</select>
      <select id="fCanal"><option value="">Todas as origens</option>${canais.map((c) => `<option ${Filtro.canal === c ? "selected" : ""}>${c}</option>`).join("")}</select>
      <span class="rot">De</span><input type="date" id="fDe" value="${Filtro.de}"><span class="rot">até</span><input type="date" id="fAte" value="${Filtro.ate}">
      <button class="btn peq" id="fLimpa">Limpar filtros</button>
    </div><p class="contagem" id="contagem"></p><div id="lista"></div>`;
  const pinta = () => {
    const L = filtraLeads();
    $("#contagem").textContent = `${n(L.length)} de ${n(Dados.leads.length)} contato(s) · o CSV leva o que estiver filtrado`;
    $("#lista").innerHTML = ver === "funil" ? quadroHtml(L) : tabelaHtml(L);
    $("#maisLeads")?.addEventListener("click", () => { Filtro.limite = (Filtro.limite || 100) + 100; pinta(); });
    if (ver === "funil") ligaQuadro(); else $$("#lista tr[data-id]").forEach((tr) => (tr.onclick = (e) => { if (!e.target.closest("[data-para]")) abreLead(tr.dataset.id); }));
    $$("#lista [data-lead]").forEach((c) => c.addEventListener("click", (e) => { if (!e.target.closest("[data-para]")) abreLead(c.dataset.lead); }));
  };
  const liga = (id, k, ev = "input") => $("#" + id).addEventListener(ev, (e) => { Filtro[k] = e.target.value; pinta(); });
  $("#fMais").onclick = () => $("#fRecolhe").classList.toggle("aberto");
  liga("fQ", "q"); liga("fStatus", "status", "change"); liga("fArea", "area", "change"); liga("fCanal", "canal", "change"); liga("fDe", "de", "change"); liga("fAte", "ate", "change");
  $("#fLimpa").onclick = () => { Object.keys(Filtro).forEach((k) => (Filtro[k] = "")); Filtro.limite = 100; telaLeads(new URLSearchParams(ver === "funil" ? "ver=funil" : "")); };
  $("#csvLeads").onclick = () => {
    const L = filtraLeads();
    csv("contatos-prudente-canalini-" + dia(new Date()), [["Data", "Nome", "WhatsApp", "Assunto", "Mensagem", "Status", "Notas", "Origem", "Fonte", "Meio", "Campanha", "Conteúdo", "Primeiro toque", "Página", "Botão", "Aparelho"],
      ...L.map((l) => { const d = l.dados; return [dataHora(l.criado_em), d.nome, fone(d.whatsapp), d.area, d.mensagem, STATUS_NOME[l.status], l.notas, canal(d.origem), d.origem?.fonte, d.origem?.meio, d.origem?.campanha, d.origem?.conteudo, origemTexto(d.primeiro_toque), nomePagina(d.pagina), nomeBotao(d.botao), d.dispositivo]; })]);
  };
  pinta();
}
function tabelaHtml(L) {
  if (!L.length) return `<div class="card vazio">Nenhum contato com esses filtros.</div>`;
  const total = L.length; L = L.slice(0, Filtro.limite || 100);
  return `<div class="tab-wrap"><table class="tabela"><thead><tr><th>Pessoa</th><th class="esconde-cel">Assunto</th><th class="esconde-cel">Origem</th><th>Status</th><th class="dir">Quando</th></tr></thead><tbody>${L.map((l) => {
    const d = l.dados; const atrasado = l.status === "novo" && Date.now() - new Date(l.criado_em) > 864e5;
    return `<tr data-id="${esc(l.id)}"><td><div class="nome">${esc(d.nome)}</div><div class="sec">${esc(fone(d.whatsapp))}<span class="esconde-cel"> · ${esc(nomePagina(d.pagina))}</span></div></td>
      <td class="esconde-cel">${esc(d.area || "—")}</td>
      <td class="esconde-cel">${esc(canal(d.origem))}${canal(d.origem) === "Direto" ? "" : `<div class="sec">${esc(origemTexto(d.origem))}</div>`}</td>
      <td><span class="chip st-${l.status}">${STATUS_NOME[l.status] || l.status}</span>${atrasado ? `<div class="atraso" style="margin-top:4px">Atrasado</div>` : ""}</td>
      <td class="dir">${dataCurta(l.criado_em)}<div class="sec">${new Date(l.criado_em).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}</div></td></tr>`;
  }).join("")}</tbody></table></div>${total > L.length ? `<div class="linha-b" style="justify-content:center"><button class="btn" id="maisLeads">Mostrar mais ${Math.min(100, total - L.length)} de ${total - L.length}</button></div>` : ""}`;
}
function quadroHtml(L) {
  return `<div class="quadro">${STATUS.map(([s, t]) => { const todos = L.filter((l) => l.status === s), col = todos.slice(0, 40); return `<div class="coluna" data-status="${s}"><header><span>${t}</span><b>${todos.length}</b></header>${col.map((l) => `<div class="cartao" draggable="true" data-lead="${esc(l.id)}"><span class="n">${esc(l.dados.nome)}</span><span class="s">${esc(l.dados.area || "Sem assunto")}</span><div class="r"><span>${esc(canal(l.dados.origem))}</span>${s === "novo" && Date.now() - new Date(l.criado_em) > 864e5 ? `<span class="atraso">Atrasado · ${dataCurta(l.criado_em)}</span>` : `<span>${dataCurta(l.criado_em)}</span>`}</div></div>`).join("") || `<div class="vazio" style="padding:18px 0">Arraste um contato para cá</div>`}${todos.length > 40 ? `<p class="mini" style="text-align:center;padding:6px">+ ${todos.length - 40} mais antigos. Use a busca ou o período.</p>` : ""}</div>`; }).join("")}</div>`;
}
function ligaQuadro() {
  let arrastado = null;
  $$(".cartao[draggable]").forEach((c) => { c.addEventListener("dragstart", (e) => { arrastado = c.dataset.lead; c.classList.add("arrastando"); e.dataTransfer.effectAllowed = "move"; }); c.addEventListener("dragend", () => c.classList.remove("arrastando")); });
  $$(".coluna").forEach((col) => {
    col.addEventListener("dragover", (e) => { e.preventDefault(); col.classList.add("sobre"); });
    col.addEventListener("dragleave", () => col.classList.remove("sobre"));
    col.addEventListener("drop", async (e) => { e.preventDefault(); col.classList.remove("sobre"); if (!arrastado) return; await mudaStatus(arrastado, col.dataset.status); arrastado = null; rota(); });
  });
}
async function mudaStatus(id, status) {
  const l = Dados.leads.find((x) => x.id === id); if (!l || l.status === status) return;
  const antes = l.status; l.status = status;
  try { await Banco.atualizaLead(id, { status }); toast(`${primeiroNome(l.dados.nome)}: ${STATUS_NOME[status]}`); atualizaSino(); }
  catch (e) { l.status = antes; toast("Não salvou: " + e.message); }
}
async function abreLead(id) {
  const l = (Dados.leads || []).find((x) => x.id === id); if (!l) return;
  const d = l.dados || {}, o = d.origem || {}, p = d.primeiro_toque || {};
  abreGaveta(`<button class="ico fecha" data-fecha aria-label="Fechar">${I.x}</button>
    <span class="chip st-${l.status}" id="chipSt">${STATUS_NOME[l.status]}</span>
    <h2 style="margin-top:12px">${esc(d.nome)}</h2>
    <p class="mut" style="margin-top:4px">Chegou ${dataHora(l.criado_em)} · ${ha(l.criado_em)}</p>
    <div class="linha-b"><a class="btn zap" target="_blank" rel="noopener" href="${zapLink(d.whatsapp, `Olá, ${primeiroNome(d.nome)}! Aqui é do Prudente & Canalini Advogados. Recebemos seu contato pelo site sobre ${String(d.area || "o seu caso").toLowerCase()}.`)}">${I.zap} ${esc(fone(d.whatsapp))}</a>
      <button class="btn peq" id="copiaZap">${I.copiar} Copiar número</button></div>
    <div class="bloco"><h4>O que a pessoa pediu</h4><div class="pares"><div><span>Assunto</span><b>${esc(d.area || "—")}</b></div><div><span>Aparelho</span><b>${esc(d.dispositivo || "—")}</b></div>
      <div class="todo"><span>Mensagem</span><b style="white-space:pre-wrap">${esc(d.mensagem || "Sem mensagem")}</b></div></div></div>
    <div class="bloco"><h4>De onde veio</h4><div class="pares">
      <div><span>Origem</span><b>${esc(canal(o))}</b></div><div><span>Fonte · meio</span><b>${esc([o.fonte, o.meio].filter(Boolean).join(" · ") || "—")}</b></div>
      <div><span>Campanha</span><b>${esc(o.campanha || "—")}</b></div><div><span>Conteúdo</span><b>${esc(o.conteudo || "—")}</b></div>
      <div><span>Página do contato</span><b>${esc(nomePagina(d.pagina))}</b></div><div><span>Botão que abriu o formulário</span><b>${esc(nomeBotao(d.botao))}</b></div>
      <div class="todo"><span>Primeira visita (primeiro toque)</span><b>${esc(canal(p))} · ${esc(origemTexto(p))}</b></div>
      ${o.referrer ? `<div class="todo"><span>Veio do link</span><b>${esc(o.referrer)}</b></div>` : ""}
    </div></div>
    <div class="bloco" id="caminho"><h4>Caminho no site</h4><div class="mini">Carregando…</div></div>
    <div class="campo"><label for="ldStatus">Status do atendimento</label><select id="ldStatus">${STATUS.map(([v, t]) => `<option value="${v}" ${l.status === v ? "selected" : ""}>${t}</option>`).join("")}</select></div>
    <div class="campo"><label for="ldNotas">Notas da equipe</label><textarea id="ldNotas" rows="5" placeholder="Ex.: ligou dia 05, agendou consulta com o Dr. Aislan para terça às 15h.">${esc(l.notas || "")}</textarea><span class="ajuda">Ninguém de fora vê as notas.</span></div>
    <div class="linha-b"><button class="btn esc" id="ldSalva"><span>Salvar notas</span><i>${I.seta}</i></button><span class="mini" id="ldMsg"></span>
      <button class="btn perigo peq" id="ldApaga" style="margin-left:auto">Excluir contato</button></div>
    <p class="mini" style="margin-top:14px">Autorizou contato: ${d.consentimento_contato ? "sim" : "—"} · Cookies: ${esc(d.consentimento_cookies || "—")}</p>`);
  $("[data-fecha]").onclick = fechaGaveta;
  $("#copiaZap").onclick = () => { navigator.clipboard?.writeText(fone(d.whatsapp)); toast("Número copiado"); };
  $("#ldStatus").onchange = async (e) => { await mudaStatus(l.id, e.target.value); const c = $("#chipSt"); c.className = "chip st-" + l.status; c.textContent = STATUS_NOME[l.status]; rotaSilenciosa(); };
  $("#ldSalva").onclick = async () => { try { await Banco.atualizaLead(l.id, { notas: $("#ldNotas").value }); l.notas = $("#ldNotas").value; $("#ldMsg").textContent = "Salvo"; } catch (e) { $("#ldMsg").textContent = "Não salvou: " + e.message; } };
  $("#ldApaga").onclick = async (e) => {
    const b = e.currentTarget; if (!b.dataset.conf) { b.dataset.conf = 1; b.textContent = "Confirmar: excluir de vez"; return; }
    try { await Banco.apagaLead(l.id); Dados.leads = Dados.leads.filter((x) => x.id !== l.id); fechaGaveta(); atualizaSino(); toast("Contato excluído"); rota(); } catch (err) { toast("Não excluiu: " + err.message); }
  };
  // caminho no site: visitas do mesmo visitante até o envio
  try {
    const ate = new Date(l.criado_em), de = new Date(ate - 30 * 864e5);
    const evs = d.vid ? await Banco.eventosVisitante(d.vid, de, new Date(+ate + 60000)) : [];
    const passos = evs.filter((e) => e.tipo === "page_view" || /click|form_open/.test(e.tipo));
    $("#caminho").innerHTML = `<h4>Caminho no site</h4>` + (passos.length ? `<div class="trilha">${passos.slice(-14).map((e) => `<div><span>${e.tipo === "page_view" ? "Abriu " + esc(nomePagina(e.dados.pagina)) : "Clicou: " + esc(nomeBotao(e.dados.botao))}<br><small>${esc(canal(e.dados.origem))}</small></span><small>${dataHora(e.criado_em)}</small></div>`).join("")}<div><span><b>Enviou o formulário</b></span><small>${dataHora(l.criado_em)}</small></div></div>` : `<p class="mini">Sem passos registrados: a pessoa não aceitou os cookies de estatística ou entrou direto no formulário.</p>`);
  } catch (e) { $("#caminho").innerHTML = `<h4>Caminho no site</h4><p class="mini">Não foi possível ler os passos.</p>`; }
}

/* =====================================================================
   RESULTADOS DO SITE
   ===================================================================== */
async function telaResultados(sub) {
  sub = sub || "visao-geral";
  const lista = [["#/resultados/visao-geral", "Visão geral", "visao-geral"], ["#/resultados/trafego", "Tráfego", "trafego"], ["#/resultados/conversoes", "Conversões", "conversoes"], ["#/resultados/botoes", "Botões", "botoes"]];
  const host = SITE.replace(/^https?:\/\//, "").replace(/\/$/, "");
  tela().innerHTML = cab("Resultados do site", `${esc(host)} · medição própria do escritório`, controlePeriodo(true) + `<button class="btn" id="csvRes">${I.baixar} CSV</button>`, abas(lista, sub)) + `<div id="resCorpo">${carregando()}</div>`;
  ligaPeriodo(() => telaResultados(sub));
  const f = faixa();
  const ok = vivo();
  const [ , evs, evsC] = await Promise.all([Dados.carregaLeads(), Dados.eventos(f.de, f.ate), f.cde ? Dados.eventos(f.cde, f.cate) : Promise.resolve(null)]);
  if (!ok()) return;
  const L = leadsEntre(f.de, f.ate), m = metricas(evs, L), mc = evsC ? metricas(evsC, leadsEntre(f.cde, f.cate)) : null;
  const dias = diasEntre(f.de, f.ate), pv = evs.filter((e) => e.tipo === "page_view");
  const sessoes = new Map(); pv.forEach((e) => { const s = e.dados.sid; if (!s) return; if (!sessoes.has(s)) sessoes.set(s, []); sessoes.get(s).push(e); });
  sessoes.forEach((a) => a.sort((x, y) => new Date(x.criado_em) - new Date(y.criado_em)));
  const kpi = (r, v, b, ex = "") => `<div class="card c3 kpi"><h3>${r}</h3><div class="v">${n(v)}</div><div class="d">${delta(v, b)}</div>${ex ? `<div class="d">${ex}</div>` : ""}</div>`;
  const cliques = evs.filter((e) => /_click$|form_open/.test(e.tipo));
  const TIPO = { whatsapp_click: "WhatsApp", form_open: "Abriu o formulário", phone_click: "Telefone", email_click: "E-mail", instagram_click: "Instagram", maps_click: "Mapa", video_click: "Vídeos", nav_click: "Menu e navegação", ui_click: "Setas, menu do celular e avisos" };
  let html = "";
  if (sub === "visao-geral") {
    html = `<div class="grade">${kpi("Pessoas", m.pessoas, mc?.pessoas, `${n(m.visitas)} visitas`)}${kpi("Páginas vistas", m.paginas, mc?.paginas)}${kpi("Cliques de contato", m.contato, mc?.contato, `${n(m.whatsapp)} no WhatsApp`)}${kpi("Contatos pelo formulário", m.leads, mc?.leads, `${pct(m.pessoas ? m.leads / m.pessoas : 0, 1)} das pessoas`)}
      <div class="card c8"><h3>Pessoas por dia</h3><div class="corpo-c">${G.colunas("rPess", dias.map(diaRot), pessoasPorDia(evs, dias), { nome: "Pessoas" })}</div></div>
      <div class="card c4"><h3>De onde vêm <span class="dica">visitas por canal</span></h3><div class="corpo-c">${barras(contaPor([...sessoes.values()].map((a) => a[0]), (e) => canal(e.dados.origem)), { pct: true })}</div></div>
      <div class="card c6"><h3>Páginas mais vistas</h3><div class="corpo-c">${barras(contaPor(pv, (e) => nomePagina(e.dados.pagina), 10))}</div></div>
      <div class="card c6"><h3>Assuntos procurados <span class="dica">contatos por assunto</span></h3><div class="corpo-c">${barras(contaPor(L, (l) => l.dados.area || "Sem assunto"), { pct: true })}</div></div></div>`;
  } else if (sub === "trafego") {
    const prim = [...sessoes.values()].map((a) => a[0]), ult = [...sessoes.values()].map((a) => a[a.length - 1]);
    const rol = (p) => evs.filter((e) => e.tipo === "scroll_depth" && e.dados.botao === "rolagem_" + p).length;
    html = `<div class="grade">
      <div class="card c4"><h3>Canais <span class="dica">visitas</span></h3><div class="corpo-c">${barras(contaPor(prim, (e) => canal(e.dados.origem)), { pct: true })}</div></div>
      <div class="card c4"><h3>Aparelhos <span class="dica">visitas</span></h3><div class="corpo-c">${barras(contaPor(prim, (e) => e.dados.dispositivo || "—"), { pct: true, nome: (k) => k.charAt(0).toUpperCase() + k.slice(1) })}</div></div>
      <div class="card c4"><h3>Campanhas <span class="dica">utm_campaign</span></h3><div class="corpo-c">${barras(contaPor(prim, (e) => e.dados.origem?.campanha, 8), { vazio: "Nenhuma visita com campanha marcada. Use o Gerador de links." })}</div></div>
      <div class="card c6"><h3>Por onde entram <span class="dica">primeira página da visita</span></h3><div class="corpo-c">${barras(contaPor(prim, (e) => nomePagina(e.dados.pagina), 10))}</div></div>
      <div class="card c6"><h3>Onde saem <span class="dica">última página da visita</span></h3><div class="corpo-c">${barras(contaPor(ult, (e) => nomePagina(e.dados.pagina), 10))}</div></div>
      <div class="card c6"><h3>Fontes detalhadas <span class="dica">fonte · meio</span></h3><div class="corpo-c">${barras(contaPor(prim, (e) => [e.dados.origem?.fonte, e.dados.origem?.meio].filter((x) => x && x !== "none").join(" · ") || "direto", 10))}</div></div>
      <div class="card c6"><h3>Até onde leem <span class="dica">rolagem da página</span></h3><div class="corpo-c">${barras([25, 50, 75, 90].map((p) => [p + "% da página", rol(p)]), { vazio: "Sem dados de rolagem." })}<p class="mini" style="margin-top:10px">${n(m.paginas)} páginas vistas no período.</p></div></div>
    </div>`;
  } else if (sub === "conversoes") {
    const comLead = L.filter((l) => l.dados.vid);
    html = `<div class="grade">${kpi("Abriram o formulário", m.formAberto, mc?.formAberto)}${kpi("Enviaram o formulário", m.leads, mc?.leads, m.formAberto ? `${pct(Math.min(m.leads / m.formAberto, 1), 0)} de quem abriu` : "")}${kpi("Cliques no WhatsApp", m.whatsapp, mc?.whatsapp)}${kpi("Viraram clientes", m.clientes, mc?.clientes)}
      <div class="card c6"><h3>Cliques por tipo</h3><div class="corpo-c">${barras(contaPor(cliques.filter((e) => !/nav_click|ui_click/.test(e.tipo)), (e) => TIPO[e.tipo] || e.tipo))}</div></div>
      <div class="card c6"><h3>Cliques de contato por lugar <span class="dica">página e posição do botão</span></h3><div class="corpo-c">${barras(contaPor(cliques.filter((e) => /whatsapp_click|form_open|phone_click|email_click/.test(e.tipo)), (e) => nomePagina(e.dados.pagina) + " · " + (e.dados.posicao || "—"), 10))}</div></div>
      <div class="card c12"><h3>Caminho de cada contato <span class="dica">da primeira página até o formulário</span></h3><div class="corpo-c" id="caminhos">${comLead.length ? carregando("Montando os caminhos…") : `<div class="vazio">Nenhum contato no período.</div>`}</div></div></div>`;
    tela().querySelector("#resCorpo").innerHTML = `<p class="faixa">${textoFaixa()}</p>` + html; G.desenha();
    if (comLead.length) {
      const todos = await Dados.eventos(new Date(f.de - 30 * 864e5), f.ate); if (!ok()) return;
      $("#caminhos").innerHTML = `<div class="barras" style="gap:4px">${comLead.slice(0, 40).map((l) => {
        const passos = todos.filter((e) => e.dados.vid === l.dados.vid && e.tipo === "page_view" && new Date(e.criado_em) <= new Date(l.criado_em)).map((e) => nomePagina(e.dados.pagina));
        const limpo = passos.filter((p, i) => p !== passos[i - 1]);
        return `<div class="cartao" data-lead="${esc(l.id)}" style="cursor:pointer;flex-direction:row;align-items:center;gap:12px;flex-wrap:wrap"><b style="font-weight:500;min-width:140px">${esc(l.dados.nome)}</b><span class="mut" style="flex:1">${esc(canal(l.dados.origem))} → ${limpo.length ? limpo.slice(-6).map(esc).join(" → ") : esc(nomePagina(l.dados.pagina))} → <b style="color:var(--ch)">formulário</b></span><small class="mini">${passos.length} página(s) · ${dataCurta(l.criado_em)}</small></div>`;
      }).join("")}</div>`;
      ligaCartoesLead();
    }
  } else if (sub === "botoes") {
    const porBotao = contaPor(cliques, (e) => e.dados.botao || "—");
    html = `<div class="card"><h3>Todos os botões clicados <span class="dica">${n(cliques.length)} cliques · ${porBotao.length} botões</span></h3>
      <div class="tab-wrap" style="margin-top:12px"><table class="tabela"><thead><tr><th>Botão</th><th class="esconde-cel">Tipo</th><th class="esconde-cel">Página</th><th class="dir">Cliques</th><th class="dir">Contatos</th></tr></thead><tbody>${porBotao.slice(0, 80).map(([b, v]) => {
        const ex = cliques.find((e) => (e.dados.botao || "—") === b); const leadsB = L.filter((l) => l.dados.botao === b).length;
        return `<tr style="cursor:default"><td><div class="nome" style="font-size:13px">${esc(nomeBotao(b))}</div><div class="sec">${esc(ex?.dados.rotulo || "")}</div></td><td class="esconde-cel">${esc(TIPO[ex?.tipo] || ex?.tipo || "")}</td><td class="esconde-cel">${esc(nomePagina(ex?.dados.pagina))}</td><td class="dir num">${n(v)}</td><td class="dir num">${leadsB ? n(leadsB) : "—"}</td></tr>`;
      }).join("") || `<tr><td colspan="5" class="vazio">Nenhum clique no período.</td></tr>`}</tbody></table></div></div>`;
  }
  if (sub !== "conversoes") { $("#resCorpo").innerHTML = `<p class="faixa">${textoFaixa()}</p>` + html + `<p class="mini" style="margin-top:14px">Visitas, páginas e cliques contam quem aceitou os cookies de estatística. Contatos contam todos os formulários enviados.</p>`; G.desenha(); ligaCartoesLead(); }
  $("#csvRes").onclick = () => {
    const pd = pessoasPorDia(evs, dias), pg = porDia(pv, dias), wz = porDia(evs.filter((e) => e.tipo === "whatsapp_click"), dias), fo = porDia(evs.filter((e) => e.tipo === "form_open"), dias), ld = porDia(L, dias);
    csv("resultados-site-" + dias[0] + "-a-" + dias[dias.length - 1], [["Dia", "Pessoas", "Páginas vistas", "Cliques no WhatsApp", "Abriram o formulário", "Contatos"], ...dias.map((d, i) => [d, pd[i], pg[i], wz[i], fo[i], ld[i]])]);
  };
}

/* =====================================================================
   EDITOR DO SITE (seções, textos, fotos, prévia ao vivo, versões)
   ===================================================================== */
const PAGINAS_ED = [{
  id: "inicio", nome: "Página inicial", url: "", secoes: [
    { id: "inicio", nome: "Topo (foto e chamada principal)", desc: "Primeira tela do site: título, texto de apoio, botão de agendar e a foto da equipe.", fixa: true, textos: [["hero_titulo", "Título principal", "Frase grande sobre a foto. Use Enter para quebrar a linha."], ["hero_texto", "Texto de apoio", ""], ["hero_botao", "Texto do botão", "Abre o formulário de agendamento."]], fotos: [["hero", "Foto do topo", "Larga, de preferência 2560 × 1200."]] },
    { id: "sobre", nome: "O escritório", desc: "Frase que aparece revelando ao rolar e o texto sobre o escritório.", textos: [["escritorio_frase", "Frase em destaque", ""], ["escritorio_texto", "Texto sobre o escritório", ""]], fotos: [["escritorio", "Foto do escritório", ""]] },
    { id: "areas", nome: "Áreas de atuação e números", desc: "Cartões das 8 áreas e o bloco de atuação técnica.", textos: [["areas_titulo", "Título das áreas", ""], ["numeros_titulo", "Título do bloco de atuação", ""], ["numeros_texto", "Texto do bloco de atuação", ""]], fotos: [["sala-reuniao", "Foto da sala de reunião", ""]] },
    { id: "processo", nome: "Como trabalhamos", desc: "Os passos do primeiro contato à solução.", textos: [["processo_titulo", "Título", ""]], fotos: [["aislan-mesa", "Foto do Dr. Aislan à mesa", ""]] },
    { id: "equipe", nome: "Equipe", desc: "Quem cuida dos casos, com foto de cada profissional.", textos: [["equipe_titulo", "Título", ""], ["equipe_texto", "Texto da equipe", ""]], fotos: [["equipe", "Foto da equipe", ""], ["leena", "Dra. Leena", "Retrato vertical."], ["aislan", "Dr. Aislan", "Retrato vertical."], ["joao", "Dr. João", "Retrato vertical."]] },
    { id: "perguntas", nome: "Perguntas frequentes", desc: "Perguntas com resposta e base legal, em carrossel.", textos: [], fotos: [] },
    { id: "chamada", nome: "Chamada final", desc: "Convite para agendar a consulta, antes dos vídeos.", textos: [["cta_titulo", "Título", ""], ["cta_texto", "Texto", ""]], fotos: [["cta", "Foto da chamada", ""]] },
    { id: "conteudos", nome: "Conteúdos em vídeo", desc: "Reels do Dr. Aislan. Os links de cada vídeo ficam em Contatos e botões.", textos: [["conteudos_titulo", "Título", ""], ["conteudos_texto", "Texto", ""]], fotos: [] },
    { id: "rodape", nome: "Rodapé", desc: "Frase final, contatos e endereço.", fixa: true, textos: [["rodape_frase", "Frase do rodapé", ""]], fotos: [] },
  ],
}, { id: "areas-pg", nome: "Páginas de área (8)", url: "areas/familia/", secoes: [], lista: Object.entries(PAGINAS_AREA) }];

const Ed = { pagina: "inicio", secao: "inicio", orig: null, cfg: null, previaPronta: false, modo: "pc", suporte: null };
async function siteSuportaPrevia() {
  if (Ed.suporte != null) return Ed.suporte;
  try { const t = await (await fetch(SITE + "sistema.js", { cache: "no-store" })).text(); Ed.suporte = t.includes("pc-previa"); } catch (e) { Ed.suporte = false; }
  return Ed.suporte;
}
async function textosOriginais() {
  if (Ed.orig) return Ed.orig;
  Ed.orig = {};
  try {
    const r = await fetch(SITE + "index.html", { cache: "no-store" }); const doc = new DOMParser().parseFromString(await r.text(), "text/html");
    doc.querySelectorAll("[data-edit]").forEach((el) => { const c = el.cloneNode(true); c.querySelectorAll("i,svg").forEach((x) => x.remove()); c.querySelectorAll("br").forEach((b) => b.replaceWith("\n")); Ed.orig[el.getAttribute("data-edit")] = c.textContent.replace(/[ \t]+/g, " ").replace(/ ?\n ?/g, "\n").trim(); });
    doc.querySelectorAll("img[data-img]").forEach((im) => (Ed.orig["img:" + im.getAttribute("data-img")] = new URL(im.getAttribute("src"), SITE).href));
  } catch (e) {}
  return Ed.orig;
}
function enviaPrevia(extra = {}) {
  const f = $("#previaFrame"); if (!f || !Ed.cfg) return;
  try { f.contentWindow.postMessage({ tipo: "pc-previa", conteudo: Ed.cfg.conteudo || {}, secoes: Ed.cfg.secoes || {}, imagens: Ed.cfg.imagens || {}, ...extra }, new URL(SITE).origin); } catch (e) {}
}
addEventListener("message", (e) => { if (e.data && e.data.tipo === "pc-previa-pronta") { Ed.previaPronta = true; enviaPrevia({ ir: Ed.pagina === "inicio" ? "#" + Ed.secao : null }); } });

async function telaSite() {
  tela().innerHTML = cab("Editar o site", "Textos, fotos e seções do site. O que você salva aqui vai para o ar na hora.", `<a class="btn" href="${SITE}" target="_blank" rel="noopener">${I.externo} Abrir o site</a>`) + `<div id="edCorpo">${carregando()}</div>`;
  const ok = vivo(); const [cfg, orig, sup] = await Promise.all([Dados.cfg(true), textosOriginais(), siteSuportaPrevia()]); if (!ok()) return;
  Ed.cfg = { conteudo: { ...(cfg.conteudo || {}) }, secoes: { ...(cfg.secoes || {}) }, imagens: { ...(cfg.imagens || {}) }, historico: cfg.conteudo_historico?.versoes || [] };
  const pg = PAGINAS_ED.find((p) => p.id === Ed.pagina) || PAGINAS_ED[0];
  const sec = pg.secoes.find((s) => s.id === Ed.secao) || pg.secoes[0];
  const srcPrevia = SITE + pg.url + "?previa=1&utm_source=painel&utm_medium=previa" + (sec && pg.id === "inicio" ? "#" + sec.id : "");
  $("#edCorpo").innerHTML = `<div class="editor">
    <div>
      <input id="edBusca" placeholder="Buscar seção ou texto…" style="width:100%;margin-bottom:12px">
      <div class="card" style="padding:8px">
        ${PAGINAS_ED.map((p) => `<details class="secao-ed" ${p.id === pg.id ? "open" : ""} style="margin:0;padding:6px 10px"><summary data-pg="${p.id}" style="font-size:15px">${esc(p.nome)}</summary>
          ${p.secoes.length ? `<div style="display:flex;flex-direction:column;gap:2px;margin:6px 0 4px">${p.secoes.map((s) => `<div class="linha-sec" data-busca="${esc((s.nome + " " + s.textos.map((t) => (Ed.cfg.conteudo[t[0]] || orig[t[0]] || "")).join(" ")).toLowerCase())}" style="display:flex;align-items:center;gap:8px;border-radius:9px;padding:2px 4px 2px 10px;${s.id === sec?.id && p.id === pg.id ? "background:var(--ch-fundo);box-shadow:inset 0 0 0 1px var(--ch-borda)" : ""}">
              <button data-sec="${s.id}" style="flex:1;text-align:left;padding:7px 0;color:${Ed.cfg.secoes[s.id] === false ? "var(--mut2)" : "var(--ink)"}">${esc(s.nome)}${s.textos.some((t) => Ed.cfg.conteudo[t[0]]) || s.fotos.some((f) => Ed.cfg.imagens[f[0]]) ? ` <span class="mud" style="font:500 10.5px var(--san);color:var(--ch)">· editado</span>` : ""}</button>
              ${s.fixa || !sup ? `<span class="mini" title="${s.fixa ? "Seção fixa" : "Disponível depois da atualização do site"}" style="padding:0 9px">—</span>` : `<button class="ico" data-olho="${s.id}" title="${Ed.cfg.secoes[s.id] === false ? "Escondida: clique para mostrar" : "Visível: clique para esconder"}">${Ed.cfg.secoes[s.id] === false ? I.olhoX : I.olho}</button>`}</div>`).join("")}</div>`
            : `<p class="mini" style="padding:6px 0 8px">Páginas com conteúdo jurídico revisado (base legal, perguntas e regras da OAB). Ajustes de texto delas são feitos pela Spark.</p><div style="display:flex;flex-direction:column;gap:2px;margin-bottom:6px">${(p.lista || []).map(([slug, nm]) => `<a href="${SITE}areas/${slug}/" target="_blank" rel="noopener" style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;color:var(--mut)" onmouseover="this.style.background='var(--card2)'" onmouseout="this.style.background=''">${esc(nm)} ${I.externo}</a>`).join("")}</div>`}
        </details>`).join("")}
      </div>
      ${sec && pg.id === "inicio" ? `<div class="card" style="margin-top:14px" id="secEd">
        <h2 class="ser" style="font-size:24px">${esc(sec.nome)}</h2><p class="mut" style="margin-top:4px">${esc(sec.desc)}</p>
        ${sup ? "" : `<p class="mini" style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--ch-fundo);color:var(--ch)">Os textos já podem ser editados e publicados. Prévia ao vivo enquanto digita, troca de fotos e esconder seções ficam disponíveis depois da atualização do site.</p>`}
        ${sec.fixa || !sup ? "" : `<label class="chave-l"><span>Seção visível no site</span><input type="checkbox" class="chave" id="secVis" ${Ed.cfg.secoes[sec.id] === false ? "" : "checked"}></label>`}
        ${sec.textos.length ? `<h3 style="margin-top:18px">Textos</h3>` : ""}
        ${sec.textos.map(([k, rot, dica]) => { const v = Ed.cfg.conteudo[k] || ""; return `<div class="ed-campo"><div class="topo-c"><label for="t_${k}">${esc(rot)}</label>${v ? `<span class="orig" data-restaura="${k}">Restaurar padrão</span>` : ""}</div>
          <textarea id="t_${k}" data-k="${k}" rows="${(v || orig[k] || "").length > 90 ? 4 : 2}" class="${v ? "alterado" : ""}" placeholder="${esc(orig[k] || "")}">${esc(v || orig[k] || "")}</textarea>${dica ? `<span class="mini">${esc(dica)}</span>` : ""}</div>`; }).join("")}
        ${sup && sec.fotos.length ? `<h3 style="margin-top:20px">Fotos desta seção</h3>` : ""}
        ${(sup ? sec.fotos : []).map(([k, rot, dica]) => { const atual = Ed.cfg.imagens[k] || orig["img:" + k] || SITE + "img/" + k + ".webp"; return `<div class="ed-campo"><div class="topo-c"><label>${esc(rot)}</label>${Ed.cfg.imagens[k] ? `<span class="orig" data-restfoto="${k}">Restaurar padrão</span>` : ""}</div>
          <div style="display:flex;gap:12px;align-items:center"><img src="${esc(atual)}" alt="" style="width:96px;height:72px;object-fit:cover;border-radius:8px;box-shadow:inset 0 0 0 1px var(--line2);background:var(--card2)"><div style="display:flex;flex-direction:column;gap:6px"><label class="btn peq" style="cursor:pointer">${I.foto} Trocar foto<input type="file" accept="image/jpeg,image/png,image/webp" data-foto="${k}" hidden></label><span class="mini">${esc(dica || "JPG, PNG ou WEBP até 5 MB. A pessoa da foto não pode ser alterada por IA.")}</span></div></div></div>`; }).join("")}
        <div class="salvar-barra"><span class="mini" id="edEstado">Tudo salvo</span><div style="display:flex;gap:8px"><button class="btn peq" id="edVersoes">${I.historico} Versões anteriores</button><button class="btn esc" id="edSalva" disabled><span>Publicar</span><i>${I.seta}</i></button></div></div>
      </div>` : ""}
    </div>
    <div class="previa ${Ed.modo === "cel" ? "cel" : ""}" id="previa"><header><span class="bolas"><i></i><i></i><i></i></span><span class="url">${esc((SITE + pg.url).replace(/^https?:\/\//, ""))} · prévia</span>
      <div class="seg"><button data-modo="pc" class="${Ed.modo === "pc" ? "on" : ""}" title="Computador">${I.pc}</button><button data-modo="cel" class="${Ed.modo === "cel" ? "on" : ""}" title="Celular">${I.cel}</button></div><button class="ico" id="edRecarrega" title="Recarregar">${I.recarrega}</button></header>
      <iframe id="previaFrame" src="${esc(srcPrevia)}" title="Prévia do site" loading="lazy"></iframe></div>
  </div>`;
  let sujo = false;
  const marca = () => { sujo = true; $("#edSalva").disabled = false; $("#edEstado").textContent = "Alterações não publicadas"; $("#edEstado").style.color = "var(--ch)"; };
  $$("[data-pg]").forEach((s) => s.addEventListener("click", (e) => { const p = s.dataset.pg; if (p !== Ed.pagina) { e.preventDefault(); Ed.pagina = p; Ed.secao = (PAGINAS_ED.find((x) => x.id === p).secoes[0] || {}).id; Ed.previaPronta = false; telaSite(); } }));
  $$("[data-sec]").forEach((b) => (b.onclick = () => { if (sujo && !confirmaSaida()) return; Ed.secao = b.dataset.sec; telaSite().then(() => { enviaPrevia({ ir: "#" + Ed.secao }); $("#secEd")?.scrollIntoView({ behavior: "smooth", block: "start" }); }); }));
  $$("[data-olho]").forEach((b) => (b.onclick = async () => { const id = b.dataset.olho; Ed.cfg.secoes[id] = Ed.cfg.secoes[id] === false ? true : false; await salvaConfig("secoes", Ed.cfg.secoes); toast(Ed.cfg.secoes[id] === false ? "Seção escondida do site" : "Seção visível de novo"); telaSite(); }));
  $("#edBusca").oninput = (e) => { const q = e.target.value.toLowerCase().trim(); $$(".linha-sec").forEach((l) => (l.style.display = !q || l.dataset.busca.includes(q) ? "" : "none")); if (q) $$(".secao-ed").forEach((d) => (d.open = true)); };
  $$("[data-modo]").forEach((b) => (b.onclick = () => { Ed.modo = b.dataset.modo; $("#previa").classList.toggle("cel", Ed.modo === "cel"); $$("[data-modo]").forEach((x) => x.classList.toggle("on", x === b)); }));
  $("#edRecarrega").onclick = () => { const f = $("#previaFrame"); f.src = f.src.split("#")[0] + "&v=" + Date.now() + (Ed.pagina === "inicio" ? "#" + Ed.secao : ""); };
  if (!$("#secEd")) return;
  $$("#secEd textarea[data-k]").forEach((t) => {
    t.addEventListener("input", () => { const k = t.dataset.k; const v = t.value; if (v.trim() && v.trim() !== (orig[k] || "").trim()) Ed.cfg.conteudo[k] = v; else delete Ed.cfg.conteudo[k]; t.classList.toggle("alterado", !!Ed.cfg.conteudo[k]); marca(); enviaPrevia(); });
    t.addEventListener("focus", () => enviaPrevia({ campo: t.dataset.k }));
  });
  $$("[data-restaura]").forEach((s) => (s.onclick = () => { const k = s.dataset.restaura; delete Ed.cfg.conteudo[k]; const t = $("#t_" + k); t.value = orig[k] || ""; t.classList.remove("alterado"); s.remove(); marca(); enviaPrevia(); }));
  $("#secVis")?.addEventListener("change", (e) => { Ed.cfg.secoes[Ed.secao] = e.target.checked; marca(); enviaPrevia({ ir: e.target.checked ? "#" + Ed.secao : null }); });
  $$("[data-foto]").forEach((inp) => inp.addEventListener("change", async () => {
    const f = inp.files[0]; if (!f) return; if (f.size > 5 * 1024 * 1024) return toast("A foto passa de 5 MB");
    $("#edEstado").textContent = "Enviando a foto…";
    try { const url = await Banco.enviaFoto(inp.dataset.foto, f); Ed.cfg.imagens[inp.dataset.foto] = url; inp.closest(".ed-campo").querySelector("img").src = url; marca(); enviaPrevia({ campo: inp.dataset.foto }); }
    catch (e) { toast("Não enviou: " + e.message); $("#edEstado").textContent = "Falhou o envio da foto"; }
  }));
  $$("[data-restfoto]").forEach((s) => (s.onclick = () => { const k = s.dataset.restfoto; delete Ed.cfg.imagens[k]; s.closest(".ed-campo").querySelector("img").src = orig["img:" + k] || SITE + "img/" + k + ".webp"; s.remove(); marca(); enviaPrevia(); }));
  $("#edSalva").onclick = async () => {
    const b = $("#edSalva"); b.disabled = true; $("#edEstado").textContent = "Publicando…";
    try {
      const atual = Dados.config || {};
      const versoes = [{ em: new Date().toISOString(), por: Usuario.email, conteudo: atual.conteudo || {}, secoes: atual.secoes || {}, imagens: atual.imagens || {} }, ...(Ed.cfg.historico || [])].slice(0, 20);
      await salvaConfig("conteudo_historico", { versoes });
      await salvaConfig("conteudo", Ed.cfg.conteudo); await salvaConfig("secoes", Ed.cfg.secoes); await salvaConfig("imagens", Ed.cfg.imagens);
      Ed.cfg.historico = versoes; sujo = false; if (!sup) setTimeout(() => $("#edRecarrega")?.click(), 400); $("#edEstado").textContent = "Publicado " + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); $("#edEstado").style.color = "var(--ok)"; toast("Publicado no site");
    } catch (e) { b.disabled = false; $("#edEstado").textContent = "Não publicou: " + e.message; }
  };
  $("#edVersoes").onclick = () => {
    const vs = Ed.cfg.historico || [];
    abreGaveta(`<button class="ico fecha" data-fecha>${I.x}</button><h2>Versões anteriores</h2><p class="mut" style="margin-top:6px">Cada vez que alguém publica, a versão que estava no ar fica guardada aqui (até 20).</p>
      <div class="ordem" style="margin-top:18px">${vs.map((v, i) => `<div><span>${dataHora(v.em)}<br><small class="mini">antes da publicação de ${esc(v.por || "—")} · ${Object.keys(v.conteudo || {}).length} texto(s) editado(s)</small></span><button class="btn peq" data-volta="${i}">Restaurar</button></div>`).join("") || `<div class="vazio">Ainda não há versões. Elas aparecem a partir da primeira publicação.</div>`}</div>`);
    $("[data-fecha]").onclick = fechaGaveta;
    $$("[data-volta]").forEach((b) => (b.onclick = () => { const v = vs[+b.dataset.volta]; Ed.cfg.conteudo = { ...(v.conteudo || {}) }; Ed.cfg.secoes = { ...(v.secoes || {}) }; Ed.cfg.imagens = { ...(v.imagens || {}) }; fechaGaveta(); Dados.config = { ...Dados.config }; toast("Versão carregada na prévia. Confira e clique em Publicar."); const keep = Ed.cfg; telaSite().then(() => { Ed.cfg = { ...keep, historico: vs }; enviaPrevia(); }); }));
  };
  function confirmaSaida() { return window.confirm("Há alterações não publicadas nesta seção. Sair sem publicar?"); }
}
async function salvaConfig(chave, valor) { await Banco.salvaConfig(chave, valor); if (Dados.config) Dados.config[chave] = valor; }

/* ---------------- Contatos e botões do site ---------------- */
const DESTINOS = [
  ["whatsapp", "WhatsApp do escritório", "Só números, com DDI e DDD. Ex.: 5521992087912", "texto"],
  ["msg_whatsapp", "Mensagem dos botões de WhatsApp", "Texto que já vem escrito quando a pessoa abre o WhatsApp.", "area"],
  ["msg_area", "Mensagem a partir de uma página de área", "Use {area} para o nome da área.", "area"],
  ["msg_lead", "Mensagem depois do formulário", "Use {nome}, {area} e {mensagem}.", "area"],
  ["telefone", "Telefone", "Ex.: +5521992087912", "texto"], ["email", "E-mail", "", "texto"],
  ["instagram", "Instagram", "Link completo do perfil.", "texto"], ["mapa", "Link do mapa", "Link do Google Maps do endereço.", "texto"],
];
const FABRICA = { whatsapp: "5521992087912", msg_whatsapp: "Olá! Vim pelo site do Prudente & Canalini e gostaria de agendar uma consulta.", msg_area: "Olá! Vim pelo site do Prudente & Canalini e gostaria de falar sobre {area}.", msg_lead: "Olá! Sou {nome} e acabei de preencher o formulário do site sobre {area}.{mensagem}", instagram: "https://www.instagram.com/prudenteecanalini/", email: "contato@prudenteecanalini.com.br", telefone: "+5521992087912", mapa: "https://www.google.com/maps/search/?api=1&query=Av.%20Franklin%20Roosevelt%2C%2039%20-%20Centro%2C%20Rio%20de%20Janeiro%20-%20RJ" };
const VIDEOS = [["video_inventario", "Vídeo: inventário"], ["video_previdencia", "Vídeo: previdência"], ["video_separacao_total", "Vídeo: separação total de bens"], ["video_sumula_377", "Vídeo: Súmula 377"]];
async function telaContatosSite() {
  tela().innerHTML = cab("Contatos e botões", "Para onde os botões do site levam: WhatsApp, mensagens prontas, redes e vídeos.") + carregando();
  const ok = vivo(); const cfg = await Dados.cfg(true); if (!ok()) return; const d = { ...(cfg.destinos || {}) };
  const campo = ([k, rot, ajuda, tipo]) => `<div class="campo ${tipo === "area" ? "todo" : ""}"><label for="d_${k}">${rot}</label>${tipo === "area" ? `<textarea id="d_${k}" data-k="${k}" rows="2" placeholder="${esc(FABRICA[k] || "")}">${esc(d[k] || "")}</textarea>` : `<input id="d_${k}" data-k="${k}" value="${esc(d[k] || "")}" placeholder="${esc(FABRICA[k] || (k.startsWith("video_") ? "https://www.instagram.com/reel/…" : ""))}">`}${ajuda ? `<span class="ajuda">${esc(ajuda)}</span>` : ""}</div>`;
  tela().innerHTML = cab("Contatos e botões", "Para onde os botões do site levam: WhatsApp, mensagens prontas, redes e vídeos.") + `
    <div class="grade"><div class="card c7"><h3>Contato</h3><p class="sub">Campo vazio usa o valor de fábrica do site.</p><div class="form-g">${DESTINOS.map(campo).join("")}</div></div>
    <div class="card c5"><h3>Vídeos do Dr. Aislan</h3><p class="sub">Cole o link de cada Reel. Sem link, o botão “Assistir” leva ao Instagram.</p>${VIDEOS.map(([k, r]) => campo([k, r, "", "texto"])).join("")}
      <div class="campo"><label>Testar o WhatsApp</label><a class="btn zap" id="testaZap" target="_blank" rel="noopener">${I.zap} Abrir conversa de teste</a></div></div></div>
    <div class="salvar-barra"><span class="mini" id="dEstado">Tudo salvo</span><button class="btn esc" id="dSalva"><span>Salvar e publicar</span><i>${I.seta}</i></button></div>`;
  const atualizaTeste = () => { const z = ($("#d_whatsapp").value || FABRICA.whatsapp).replace(/\D/g, ""); $("#testaZap").href = `https://wa.me/${z}?text=${encodeURIComponent($("#d_msg_whatsapp").value || FABRICA.msg_whatsapp)}`; };
  atualizaTeste(); $$("[data-k]").forEach((i) => i.addEventListener("input", () => { $("#dEstado").textContent = "Alterações não salvas"; atualizaTeste(); }));
  $("#dSalva").onclick = async () => {
    const novo = {}; $$("[data-k]").forEach((i) => { const v = i.value.trim(); if (v) novo[i.dataset.k] = v; });
    for (const k of ["instagram", "mapa", ...VIDEOS.map((v) => v[0])]) if (novo[k] && !/^https:\/\//.test(novo[k])) return toast("O link de " + k.replace("video_", "vídeo ") + " precisa começar com https://");
    try { await salvaConfig("destinos", novo); $("#dEstado").textContent = "Publicado"; toast("Contatos publicados no site"); } catch (e) { toast("Não salvou: " + e.message); }
  };
}

/* =====================================================================
   AJUSTES
   ===================================================================== */
const TAGS = [["ga4", "Google Analytics 4", "Formato G-XXXXXXXXXX"], ["meta_pixel", "Pixel do Meta", "Só números"], ["ads_id", "Google Ads", "Formato AW-XXXXXXXXX"], ["ads_rotulo_lead", "Rótulo de conversão: formulário", "Parte depois da barra em AW-…/rótulo"], ["ads_rotulo_whatsapp", "Rótulo de conversão: clique no WhatsApp", ""]];
async function telaTags() {
  tela().innerHTML = cab("Tags e pixels", "IDs das ferramentas de medição. Só disparam depois que o visitante aceita os cookies.") + carregando();
  const ok = vivo(); const cfg = await Dados.cfg(true); if (!ok()) return; const t = cfg.tags || {};
  const liga = (k) => (t[k] ? `<span class="chip st-cliente">Ligado</span>` : `<span class="chip st-perdido">Vazio</span>`);
  tela().innerHTML = cab("Tags e pixels", "IDs das ferramentas de medição. Só disparam depois que o visitante aceita os cookies.") + `
  <div class="grade"><div class="card c7"><h3>IDs</h3>${TAGS.map(([k, r, a]) => `<div class="campo"><div style="display:flex;justify-content:space-between"><label for="g_${k}">${r}</label>${liga(k)}</div><input id="g_${k}" data-k="${k}" value="${esc(t[k] || "")}" placeholder="${esc(a)}"></div>`).join("")}
    <div class="linha-b"><button class="btn esc" id="gSalva"><span>Salvar e publicar</span><i>${I.seta}</i></button></div></div>
  <div class="card c5"><h3>O que cada evento vira</h3><div class="tab-wrap" style="margin-top:12px"><table class="tabela" style="box-shadow:none"><thead><tr><th>Ação no site</th><th>GA4</th><th>Meta</th></tr></thead><tbody>
    ${[["Visita", "page_view", "PageView"], ["Clique no WhatsApp", "whatsapp_click", "Contact"], ["Abriu o formulário", "form_open", "ViewContent"], ["Enviou o formulário", "generate_lead", "Lead"], ["Telefone / e-mail", "phone/email_click", "Contact"], ["Instagram, mapa, vídeos", "*_click", "personalizado"]].map((r) => `<tr style="cursor:default"><td>${r[0]}</td><td class="mini">${r[1]}</td><td class="mini">${r[2]}</td></tr>`).join("")}</tbody></table></div>
    <p class="mini" style="margin-top:12px">Conversões do Google Ads: formulário enviado e clique no WhatsApp, pelos rótulos ao lado.</p></div></div>`;
  $("#gSalva").onclick = async () => {
    const novo = {}; $$("[data-k]").forEach((i) => { const v = i.value.trim(); if (v) novo[i.dataset.k] = v; });
    if (novo.ga4 && !/^G-[A-Z0-9]+$/i.test(novo.ga4)) return toast("O ID do GA4 começa com G-");
    if (novo.ads_id && !/^AW-\d+$/i.test(novo.ads_id)) return toast("O ID do Google Ads começa com AW-");
    if (novo.meta_pixel && !/^\d+$/.test(novo.meta_pixel)) return toast("O pixel do Meta tem só números");
    try { await salvaConfig("tags", novo); toast("Tags publicadas"); telaTags(); } catch (e) { toast("Não salvou: " + e.message); }
  };
}

const PRESETS = [
  ["Instagram · link da bio", "instagram", "social", "bio"], ["Instagram · stories", "instagram", "social", "stories"], ["Instagram · direct", "instagram", "social", "direct"],
  ["YouTube · descrição do vídeo", "youtube", "social", "descricao"], ["Perfil do Google", "google_perfil", "local", "perfil_empresa"], ["LinkedIn", "linkedin", "social", "post"],
  ["WhatsApp · status ou lista", "whatsapp", "social", "status"], ["E-mail · assinatura", "email", "email", "assinatura"], ["Anúncio Meta", "meta", "paid_social", ""], ["Anúncio Google", "google", "cpc", ""],
];
async function telaLinks() {
  tela().innerHTML = cab("Gerador de links", "Links rastreados para cada canal. Assim o painel mostra de onde veio cada contato.") + carregando();
  const ok = vivo(); const [cfg] = await Promise.all([Dados.cfg(true), Dados.carregaLeads()]); if (!ok()) return; let salvos = cfg.links_utm?.lista || [];
  const paginas = [["", "Página inicial"], ...Object.entries(PAGINAS_AREA).map(([s, nm]) => ["areas/" + s + "/", "Área · " + nm])];
  const pinta = () => `<div class="grade"><div class="card c7"><h3>Montar link</h3>
      <div class="campo"><label>Modelo pronto</label><select id="uPre"><option value="">Escolha um canal…</option>${PRESETS.map((p, i) => `<option value="${i}">${p[0]}</option>`).join("")}</select></div>
      <div class="form-g">
        <div class="campo todo"><label for="uPag">Página de destino</label><select id="uPag">${paginas.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></div>
        <div class="campo"><label for="uSrc">Fonte (utm_source)</label><input id="uSrc" placeholder="instagram"></div><div class="campo"><label for="uMed">Meio (utm_medium)</label><input id="uMed" placeholder="social"></div>
        <div class="campo"><label for="uCamp">Campanha (utm_campaign)</label><input id="uCamp" placeholder="bio"></div><div class="campo"><label for="uCont">Conteúdo (utm_content)</label><input id="uCont" placeholder="opcional"></div>
      </div>
      <div class="link-final"><code id="uOut">—</code><button class="btn" id="uCopia">${I.copiar} Copiar</button></div>
      <div class="campo"><label for="uNome">Nome para guardar (opcional)</label><div style="display:flex;gap:8px"><input id="uNome" placeholder="Ex.: Bio do Instagram" style="flex:1"><button class="btn" id="uGuarda">Guardar</button></div></div></div>
    <div class="card c5"><h3>Links guardados <span class="dica">contatos que cada um trouxe</span></h3><div class="corpo-c" style="display:flex;flex-direction:column;gap:8px">${salvos.map((s, i) => {
      const u = new URL(s.url); const camp = u.searchParams.get("utm_campaign"), src = u.searchParams.get("utm_source");
      const qtd = (Dados.leads || []).filter((l) => (l.dados.origem?.campanha === camp && l.dados.origem?.fonte === src) || (l.dados.primeiro_toque?.campanha === camp && l.dados.primeiro_toque?.fonte === src)).length;
      return `<div class="cartao" style="cursor:default"><div class="r" style="margin:0"><span class="n" style="color:var(--ink)">${esc(s.nome)}</span><b class="num" style="color:var(--ch)">${qtd} contato(s)</b></div><span class="s" style="word-break:break-all">${esc(s.url)}</span><div class="r"><button class="btn peq" data-cp="${i}">${I.copiar} Copiar</button><button class="btn peq perigo" data-rm="${i}">Remover</button></div></div>`;
    }).join("") || `<div class="vazio">Nenhum link guardado ainda.</div>`}</div></div></div>`;
  tela().innerHTML = cab("Gerador de links", "Links rastreados para cada canal. Assim o painel mostra de onde veio cada contato.") + `<div id="uCorpo">${pinta()}</div>`;
  const liga = () => {
    const monta = () => { const u = new URL(SITE + $("#uPag").value); [["utm_source", "uSrc"], ["utm_medium", "uMed"], ["utm_campaign", "uCamp"], ["utm_content", "uCont"]].forEach(([k, id]) => { const v = $("#" + id).value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\s+/g, "_"); if (v) u.searchParams.set(k, v); }); $("#uOut").textContent = $("#uSrc").value ? u.href : "Preencha pelo menos a fonte."; return $("#uSrc").value ? u.href : ""; };
    $("#uPre").onchange = (e) => { const p = PRESETS[+e.target.value]; if (!p) return; $("#uSrc").value = p[1]; $("#uMed").value = p[2]; $("#uCamp").value = p[3]; $("#uNome").value = p[0]; monta(); };
    ["uPag", "uSrc", "uMed", "uCamp", "uCont"].forEach((id) => $("#" + id).addEventListener("input", monta)); $("#uPag").onchange = monta;
    $("#uCopia").onclick = () => { const l = monta(); if (l) { navigator.clipboard?.writeText(l); toast("Link copiado"); } };
    $("#uGuarda").onclick = async () => { const l = monta(); if (!l) return toast("Preencha pelo menos a fonte"); salvos = [{ nome: $("#uNome").value.trim() || l, url: l, em: new Date().toISOString() }, ...salvos]; await salvaConfig("links_utm", { lista: salvos }); toast("Link guardado"); $("#uCorpo").innerHTML = pinta(); liga(); };
    $$("[data-cp]").forEach((b) => (b.onclick = () => { navigator.clipboard?.writeText(salvos[+b.dataset.cp].url); toast("Link copiado"); }));
    $$("[data-rm]").forEach((b) => (b.onclick = async () => { salvos.splice(+b.dataset.rm, 1); await salvaConfig("links_utm", { lista: salvos }); $("#uCorpo").innerHTML = pinta(); liga(); }));
    monta();
  };
  liga();
}

async function telaAcesso() {
  const ref = (window.PC_BANCO || {}).projeto || "";
  tela().innerHTML = cab("Equipe e acesso", "Quem entra no painel e o estado do banco de dados.") + carregando();
  let info = { leads: "—", eventos: "—", ultimo: null, ok: true };
  const ok = vivo(); try { info = await Banco.estado(); } catch (e) { info.ok = false; info.erro = e.message; } if (!ok()) return;
  tela().innerHTML = cab("Equipe e acesso", "Quem entra no painel e o estado do banco de dados.") + `<div class="grade">
    <div class="card c6"><h3>Sua conta</h3><div class="pares corpo-c"><div><span>E-mail</span><b>${esc(Usuario.email)}</b></div><div><span>Último acesso</span><b>${Usuario.ultimo ? dataHora(Usuario.ultimo) : "agora"}</b></div></div>
      <div class="campo"><label for="meuNome">Como quer ser chamado(a) na tela Hoje</label><div style="display:flex;gap:8px"><input id="meuNome" value="${esc(Usuario.nome)}" style="flex:1"><button class="btn" id="salvaNome">Salvar</button></div></div>
      <div class="linha-b"><button class="btn" id="trocaTema">Trocar tema claro / escuro</button><button class="btn perigo" id="sair2">Sair do painel</button></div></div>
    <div class="card c6"><h3>Quem pode entrar</h3><p class="sub" style="margin-top:8px;line-height:1.6">O painel não tem cadastro aberto: só entra quem for convidado. O acesso é por link no e-mail, sem senha.</p>
      <ol class="mut" style="margin:12px 0 0 18px;line-height:1.8;font-size:13px"><li>Abra os usuários do banco (botão abaixo).</li><li>Clique em <b>Add user › Send invitation</b> e digite o e-mail da pessoa.</li><li>A pessoa entra em <b>${esc(location.host)}</b> com esse e-mail.</li></ol>
      <div class="linha-b"><a class="btn esc" target="_blank" rel="noopener" href="https://supabase.com/dashboard/project/${ref}/auth/users"><span>Convidar alguém</span><i>${I.seta}</i></a></div></div>
    <div class="card c12"><h3>Banco de dados</h3><div class="grade corpo-c" style="gap:10px">
      <div class="c3"><span class="mini">Conexão</span><div class="num" style="font-size:18px;margin-top:4px;color:${info.ok ? "var(--ok)" : "var(--ruim)"}">${info.ok ? "Funcionando" : "Com erro"}</div>${info.erro ? `<span class="mini">${esc(info.erro)}</span>` : ""}</div>
      <div class="c3"><span class="mini">Contatos guardados</span><div class="num" style="font-size:18px;margin-top:4px">${n(info.leads)}</div></div>
      <div class="c3"><span class="mini">Eventos do site</span><div class="num" style="font-size:18px;margin-top:4px">${n(info.eventos)}</div></div>
      <div class="c3"><span class="mini">Último evento</span><div class="num" style="font-size:18px;margin-top:4px">${info.ultimo ? ha(info.ultimo) : "—"}</div></div></div>
      <p class="mini" style="margin-top:14px">Supabase do escritório · projeto ${esc(ref)} · região São Paulo. O site só grava contatos e eventos; ler e editar exige login.</p></div>
  </div>`;
  $("#salvaNome").onclick = async () => { Usuario.nome = $("#meuNome").value.trim(); try { await Banco.salvaNome(Usuario.nome); } catch (e) {} gravaLocal("pc-nome", Usuario.nome); $("#avatar").textContent = iniciais(); toast("Nome salvo"); };
  $("#trocaTema").onclick = trocaTema; $("#sair2").onclick = sair;
}

/* =====================================================================
   gaveta, paleta Ctrl K, tema, rotas
   ===================================================================== */
function abreGaveta(html) { $("#gaveta").innerHTML = html; $("#gaveta").hidden = false; $("#veu").hidden = false; $("#gaveta").onclick = (e) => { if (e.target.closest("[data-fecha]")) fechaGaveta(); }; setTimeout(() => $("#gaveta").focus?.(), 30); }
function fechaGaveta() { $("#gaveta").hidden = true; $("#veu").hidden = true; $("#gaveta").onclick = null; }
$("#veu").onclick = fechaGaveta;

function abrePaleta() {
  $("#paleta").hidden = false; const inp = $("#paletaIn"); inp.value = ""; let sel = 0;
  const itens = () => {
    const q = inp.value.trim().toLowerCase();
    const telas = MENU.filter((m) => m.t).map((m) => ({ t: m.t, h: m.h, s: "tela" }));
    const extras = [["Resultados · Tráfego", "#/resultados/trafego"], ["Resultados · Conversões", "#/resultados/conversoes"], ["Resultados · Botões", "#/resultados/botoes"], ["Contatos novos", "#/leads?status=novo"]].map(([t, h]) => ({ t, h, s: "tela" }));
    const pessoas = q.length > 1 ? (Dados.leads || []).filter((l) => (l.dados.nome + " " + l.dados.whatsapp).toLowerCase().includes(q)).slice(0, 6).map((l) => ({ t: l.dados.nome, s: STATUS_NOME[l.status], lead: l.id })) : [];
    return [...telas, ...extras].filter((x) => !q || x.t.toLowerCase().includes(q)).concat(pessoas);
  };
  const pinta = () => { const L = itens(); sel = Math.min(sel, Math.max(L.length - 1, 0)); $("#paletaLista").innerHTML = L.map((x, i) => `<li class="${i === sel ? "on" : ""}" data-i="${i}">${x.lead ? I.leads : I.seta}<span>${esc(x.t)}</span><small>${esc(x.s)}</small></li>`).join("") || `<li>Nada encontrado</li>`; return L; };
  let L = pinta(); inp.focus();
  const vai = (x) => { fechaPaleta(); if (!x) return; if (x.lead) { location.hash = "#/leads"; setTimeout(() => abreLead(x.lead), 400); } else location.hash = x.h; };
  inp.oninput = () => { sel = 0; L = pinta(); };
  inp.onkeydown = (e) => { if (e.key === "ArrowDown") { sel = Math.min(sel + 1, L.length - 1); L = pinta(); e.preventDefault(); } else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); L = pinta(); e.preventDefault(); } else if (e.key === "Enter") vai(L[sel]); else if (e.key === "Escape") fechaPaleta(); };
  $("#paletaLista").onclick = (e) => { const li = e.target.closest("li[data-i]"); if (li) vai(L[+li.dataset.i]); };
}
function fechaPaleta() { $("#paleta").hidden = true; }
$("#paleta").addEventListener("click", (e) => { if (e.target.id === "paleta") fechaPaleta(); });
$("#abreBusca").onclick = abrePaleta;
addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); abrePaleta(); }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") { e.preventDefault(); $("#lateral").classList.toggle("aberta"); }
  if (e.key === "Escape") { fechaGaveta(); fechaPaleta(); $("#lateral").classList.remove("aberta"); }
});
$("#latAbrir").onclick = () => $("#lateral").classList.toggle("aberta");
$("#menu").addEventListener("click", (e) => { if (e.target.closest("a") && matchMedia("(max-width:820px)").matches) $("#lateral").classList.remove("aberta"); });
document.addEventListener("click", (e) => { const lat = $("#lateral"); if (lat.classList.contains("aberta") && !lat.contains(e.target) && !e.target.closest("#celMenu")) lat.classList.remove("aberta"); });
function trocaTema() { const novo = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro"; document.documentElement.dataset.tema = novo; gravaLocal("pc-tema", novo); G.desenha(); }
$("#tema").onclick = trocaTema;
addEventListener("scroll", () => $(".topo")?.classList.toggle("rolou", scrollY > 4), { passive: true });

let rotaAtual = ""; let Gen = 0;
const vivo = () => { const g = Gen; return () => g === Gen; };
function rotaSilenciosa() { if (rotaAtual.startsWith("leads")) { const atual = location.hash; rota(true); } }
async function rota(silencioso) {
  const [caminho, qs] = (location.hash.replace(/^#\/?/, "") || "hoje").split("?");
  const partes = caminho.split("/"); const params = new URLSearchParams(qs || "");
  rotaAtual = caminho; Gen++;
  const ativo = partes[0] === "leads" ? (params.get("ver") === "funil" ? "funil" : "leads") : partes[0] === "resultados" ? "resultados" : partes[0] === "site" ? (partes[1] === "contatos" ? "contatos-site" : "site") : partes[0] === "ajustes" ? ({ tags: "tags", links: "utm", acesso: "acesso" }[partes[1]] || "tags") : partes[0];
  montaMenu(ativo);
  const nomes = { hoje: "Hoje", dashboard: "Dashboard", leads: "Contatos", funil: "Funil", resultados: "Resultados do site", site: "Editar o site", "contatos-site": "Contatos e botões", tags: "Tags e pixels", utm: "Gerador de links", acesso: "Equipe e acesso" };
  document.title = (nomes[ativo] || "Painel") + " · Prudente & Canalini";
  if (!silencioso) { fechaGaveta(); scrollTo(0, 0); }
  try {
    if (partes[0] === "dashboard") await telaDashboard();
    else if (partes[0] === "leads") await telaLeads(params);
    else if (partes[0] === "resultados") await telaResultados(partes[1]);
    else if (partes[0] === "site" && partes[1] === "contatos") await telaContatosSite();
    else if (partes[0] === "site") await telaSite();
    else if (partes[0] === "ajustes" && partes[1] === "links") await telaLinks();
    else if (partes[0] === "ajustes" && partes[1] === "acesso") await telaAcesso();
    else if (partes[0] === "ajustes") await telaTags();
    else await telaHoje();
  } catch (e) {
    console.error(e);
    tela().innerHTML = `<div class="card" style="margin-top:24px"><h3>Algo deu errado</h3><p class="mut" style="margin-top:8px">${esc(e.message || e)}</p><div class="linha-b"><button class="btn" onclick="location.reload()">Recarregar</button></div></div>`;
  }
}
addEventListener("hashchange", () => rota());

/* ---------------- entrada ---------------- */
const Usuario = { email: "", nome: "", ultimo: null };
const iniciais = () => (Usuario.nome || Usuario.email).split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join("");
async function sair() { await Banco.sair(); location.hash = ""; location.reload(); }
$("#sair").onclick = sair;

async function inicia() {
  const sessao = await Banco.sessao();
  if (!sessao) {
    $("#entrada").hidden = false; $("#app").hidden = true;
    const erroUrl = new URLSearchParams(location.hash.replace(/^#/, "")).get("error_description");
    if (erroUrl) { $("#avisoEntrada").textContent = "O link expirou ou já foi usado. Peça um novo."; $("#avisoEntrada").className = "aviso erro"; }
    $("#formEntrada").onsubmit = async (e) => {
      e.preventDefault(); const em = $("#email").value.trim(); const av = $("#avisoEntrada"); av.className = "aviso";
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { av.textContent = "Digite um e-mail válido."; av.className = "aviso erro"; return; }
      const b = e.submitter || $("#formEntrada button"); b.disabled = true; av.textContent = "Enviando…";
      try { await Banco.entrar(em, location.origin + location.pathname); av.textContent = `Pronto! Abra o link que enviamos para ${em}.`; }
      catch (err) { av.textContent = /signups not allowed|not found|Database error/i.test(err.message) ? "Este e-mail não tem acesso. Peça um convite à equipe." : "Não foi possível enviar: " + err.message; av.className = "aviso erro"; b.disabled = false; }
    };
    return;
  }
  Usuario.email = sessao.email; Usuario.nome = sessao.nome || lerLocal("pc-nome") || ""; Usuario.ultimo = sessao.ultimo;
  $("#avatar").textContent = iniciais(); $("#avatar").title = Usuario.email;
  $("#entrada").hidden = true; $("#app").hidden = false;
  if (/access_token|type=magiclink/.test(location.hash)) history.replaceState(null, "", location.pathname + "#/hoje");
  Dados.carregaLeads().catch(() => {});
  rota();
}
inicia();
