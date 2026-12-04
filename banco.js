/* Acesso ao banco do escritório (Supabase). Em localhost roda com dados de demonstração. */
const CFG = window.PC_BANCO || {};
const DEMO = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !/[?&]real=1/.test(location.search);

let sb = null;
async function cliente() {
  if (sb) return sb;
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm");
  sb = createClient(CFG.url, CFG.chave, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "implicit", storageKey: "pc-painel-auth" } });
  return sb;
}
const ok = ({ data, error }) => { if (error) throw new Error(error.message || "erro no banco"); return data; };
async function todas(montaConsulta, max = 60000) {
  const out = []; const passo = 1000;
  for (let i = 0; i < max; i += passo) { const parte = ok(await montaConsulta().range(i, i + passo - 1)); out.push(...parte); if (parte.length < passo) break; }
  return out;
}

const Real = {
  async sessao() {
    const c = await cliente(); const { data } = await c.auth.getSession(); const u = data.session?.user; if (!u) return null;
    return { email: u.email, nome: u.user_metadata?.nome || "", ultimo: u.last_sign_in_at };
  },
  async entrar(email, volta) { const c = await cliente(); ok(await c.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: volta } })); },
  async sair() { const c = await cliente(); await c.auth.signOut(); },
  async salvaNome(nome) { const c = await cliente(); ok(await c.auth.updateUser({ data: { nome } })); },
  async leads() { const c = await cliente(); return todas(() => c.from("leads").select("*").order("criado_em", { ascending: false })); },
  async eventos(de, ate) { const c = await cliente(); return todas(() => c.from("site_events").select("id,criado_em,tipo,dados").gte("criado_em", de.toISOString()).lte("criado_em", ate.toISOString()).order("criado_em", { ascending: true })); },
  async eventosVisitante(vid, de, ate) { const c = await cliente(); return ok(await c.from("site_events").select("id,criado_em,tipo,dados").eq("dados->>vid", vid).gte("criado_em", de.toISOString()).lte("criado_em", ate.toISOString()).order("criado_em", { ascending: true }).limit(400)); },
  async atualizaLead(id, patch) { const c = await cliente(); const r = ok(await c.from("leads").update(patch).eq("id", id).select("id")); if (!r.length) throw new Error("sem permissão para alterar"); },
  async apagaLead(id) { const c = await cliente(); ok(await c.from("leads").delete().eq("id", id)); },
  async config() { const c = await cliente(); return ok(await c.from("config").select("chave,valor")); },
  async salvaConfig(chave, valor) { const c = await cliente(); ok(await c.from("config").upsert({ chave, valor, atualizado_em: new Date().toISOString() })); },
  async enviaFoto(chave, arquivo) {
    const c = await cliente(); const ext = (arquivo.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z]/g, "") || "jpg";
    const caminho = `fotos/${chave}-${Date.now()}.${ext}`;
    ok(await c.storage.from("site").upload(caminho, arquivo, { cacheControl: "31536000", upsert: false, contentType: arquivo.type }));
    return c.storage.from("site").getPublicUrl(caminho).data.publicUrl;
  },
  async estado() {
    const c = await cliente();
    const [l, e, u] = await Promise.all([c.from("leads").select("id", { count: "exact", head: true }), c.from("site_events").select("id", { count: "exact", head: true }), c.from("site_events").select("criado_em").order("criado_em", { ascending: false }).limit(1)]);
    if (l.error) throw new Error(l.error.message);
    return { ok: true, leads: l.count, eventos: e.count, ultimo: u.data?.[0]?.criado_em };
  },
};

/* ---------------- demonstração (só em localhost) ---------------- */
function geraDemo() {
  let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); const pick = (a) => a[Math.floor(r() * a.length)];
  const AREAS = ["Sucessões e inventário", "Família", "Planejamento patrimonial", "Trabalhista", "Direito médico e do paciente", "Cível e consumidor", "Condomínios", "Trânsito"];
  const SLUG = ["sucessoes-e-inventario", "familia", "planejamento-patrimonial", "trabalhista", "direito-medico-e-do-paciente", "civel-e-consumidor", "condominios", "transito"];
  const ORIG = [["instagram", "social", "bio"], ["google", "organic", ""], ["direto", "none", ""], ["google", "cpc", "sucessoes_rj"], ["instagram", "social", "stories"], ["google_perfil", "local", "perfil_empresa"], ["chatgpt", "ia", ""], ["meta", "paid_social", "familia_dez"]];
  const NOMES = ["Mariana Souza", "Carlos Henrique", "Ana Paula Lima", "Roberto Alves", "Fernanda Costa", "João Pedro Rocha", "Luciana Martins", "Ricardo Gomes", "Patrícia Duarte", "Eduardo Nunes", "Beatriz Farias", "Gustavo Ramos", "Juliana Teixeira", "Marcelo Pinto", "Camila Barros", "André Moreira", "Sandra Vieira", "Felipe Cardoso"];
  const BOT = ["topo_agendar", "menu_fale_conosco", "area_pagina_familia_topo", "area_pagina_sucessoes-e-inventario_final", "cta_final_agendar", "area_saiba_trabalhista", "processo_agendar"];
  const ev = [], leads = []; const agora = Date.now();
  for (let d = 120; d >= 0; d--) {
    const base = agora - d * 864e5; const visitas = Math.round(18 + 14 * Math.sin(d / 9) + r() * 16 + (120 - d) * 0.12);
    for (let v = 0; v < visitas; v++) {
      const vid = "v" + d + "_" + v, sid = "s" + d + "_" + v, o = pick(ORIG), t0 = base - r() * 12 * 36e5, disp = r() < 0.68 ? "celular" : r() < 0.95 ? "computador" : "tablet";
      const origem = { fonte: o[0], meio: o[1], campanha: o[2] }; const pags = ["/"]; if (r() < 0.55) pags.push("/areas/" + pick(SLUG) + "/"); if (r() < 0.2) pags.push("/");
      pags.forEach((p, i) => ev.push({ id: "e" + ev.length, criado_em: new Date(t0 + i * 60000).toISOString(), tipo: "page_view", dados: { vid, sid, pagina: p, dispositivo: disp, origem } }));
      [25, 50, 75, 90].forEach((m, i) => { if (r() < 0.8 - i * 0.18) ev.push({ id: "e" + ev.length, criado_em: new Date(t0 + 30000 + i * 5000).toISOString(), tipo: "scroll_depth", dados: { vid, sid, pagina: pags[0], dispositivo: disp, origem, botao: "rolagem_" + m, posicao: m + "%" } }); });
      if (r() < 0.12) ev.push({ id: "e" + ev.length, criado_em: new Date(t0 + 90000).toISOString(), tipo: "whatsapp_click", dados: { vid, sid, pagina: pags[pags.length - 1], dispositivo: disp, origem, botao: pick(["menu_fale_conosco", "flutuante_whatsapp", "rodape_whatsapp"]), posicao: pick(["menu", "flutuante", "rodape"]), rotulo: "Fale conosco" } });
      if (r() < 0.06) ev.push({ id: "e" + ev.length, criado_em: new Date(t0 + 50000).toISOString(), tipo: pick(["instagram_click", "maps_click", "video_click", "nav_click", "phone_click"]), dados: { vid, sid, pagina: pags[0], dispositivo: disp, origem, botao: pick(["rodape_instagram", "rodape_mapa", "conteudo_assistir_1", "menu_areas", "rodape_telefone"]), posicao: "rodape" } });
      if (r() < 0.07) {
        const bt = pick(BOT); ev.push({ id: "e" + ev.length, criado_em: new Date(t0 + 100000).toISOString(), tipo: "form_open", dados: { vid, sid, pagina: pags[pags.length - 1], dispositivo: disp, origem, botao: bt, posicao: bt.split("_")[0] } });
        if (r() < 0.45) {
          const idade = (agora - t0) / 864e5; const st = idade < 1.5 ? (r() < 0.75 ? "novo" : "contatado") : pick(["contatado", "agendado", "cliente", "perdido", "contatado", "agendado", "novo"]);
          leads.push({ id: "l" + leads.length, criado_em: new Date(t0 + 160000).toISOString(), status: st, notas: st === "agendado" ? "Consulta marcada para a próxima semana." : "",
            dados: { nome: pick(NOMES), whatsapp: "55219" + String(Math.floor(r() * 1e8)).padStart(8, "0"), area: pick(AREAS), mensagem: r() < 0.6 ? pick(["Meu pai faleceu e preciso entender como fazer o inventário.", "Quero saber sobre divórcio em cartório.", "Fui demitido e acho que não recebi tudo.", "O plano de saúde negou meu tratamento.", "Recebi uma multa que não reconheço."]) : "", pagina: pags[pags.length - 1], botao: bt, posicao: bt.split("_")[0], dispositivo: disp, vid, sid, origem, primeiro_toque: origem, consentimento_contato: true, consentimento_cookies: "sim" } });
        }
      }
    }
  }
  leads.sort((a, b) => new Date(b.criado_em) - new Date(a.criado_em));
  return { ev, leads, config: { destinos: {}, tags: {}, conteudo: {}, secoes: {}, imagens: {} } };
}
let D = null; const dd = () => (D ||= geraDemo()); const espera = (v) => new Promise((ok) => setTimeout(() => ok(v), 120));
const Demo = {
  async sessao() { return /[?&]sair=1/.test(location.search) || sessionStorage.getItem("pc-demo-saiu") ? null : { email: "luiz@sparkmarketing.com.br", nome: localStorage.getItem("pc-nome") || "Luiz", ultimo: new Date().toISOString() }; },
  async entrar() { sessionStorage.removeItem("pc-demo-saiu"); return espera(); },
  async sair() { sessionStorage.setItem("pc-demo-saiu", "1"); },
  async salvaNome() {},
  async leads() { return espera(dd().leads.map((l) => ({ ...l }))); },
  async eventos(de, ate) { return espera(dd().ev.filter((e) => { const t = new Date(e.criado_em); return t >= de && t <= ate; })); },
  async eventosVisitante(vid, de, ate) { return espera(dd().ev.filter((e) => e.dados.vid === vid)); },
  async atualizaLead(id, p) { const l = dd().leads.find((x) => x.id === id); Object.assign(l, p); return espera(); },
  async apagaLead(id) { dd().leads = dd().leads.filter((x) => x.id !== id); return espera(); },
  async config() { return espera(Object.entries(dd().config).map(([chave, valor]) => ({ chave, valor }))); },
  async salvaConfig(chave, valor) { dd().config[chave] = valor; return espera(); },
  async enviaFoto(k, f) { return URL.createObjectURL(f); },
  async estado() { return { ok: true, leads: dd().leads.length, eventos: dd().ev.length, ultimo: dd().ev[dd().ev.length - 1].criado_em }; },
};
export const Banco = DEMO ? Demo : Real;
export const MODO_DEMO = DEMO;
