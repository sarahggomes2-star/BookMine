// Configuração do Supabase. A chave "publishable" pode ficar no site: quem protege os dados são as regras do banco.
// NUNCA coloque aqui a chave secreta (sb_secret_...) nem a service_role.
const SUPABASE_URL = "https://zlrvdkrprovatzgljsql.supabase.co";
const SUPABASE_KEY = "sb_publishable_FvKTOigGWWWn-wNGxk4f_g_ZWkisSkr";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Endereço da pasta atual do site (usado no link de confirmação de e-mail)
const SITE = location.origin + location.pathname.replace(/[^/]*$/, "");

function msg(el, texto, tipo) {
  el.textContent = texto;
  el.className = "aviso" + (tipo ? " " + tipo : "");
  el.hidden = !texto;
  if (texto && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "center" });
}

function traduzir(err) {
  const m = ((err && err.message) || "").toLowerCase();
  if (m.includes("invalid login")) return "E-mail ou senha incorretos.";
  if (m.includes("not confirmed")) return "Confirme seu e-mail antes de entrar. Procure o link na sua caixa de entrada.";
  if (m.includes("already registered")) return "Este e-mail já tem cadastro. Tente entrar.";
  if (m.includes("at least")) return "A senha precisa ter pelo menos 8 caracteres.";
  if (m.includes("rate limit")) return "Muitas tentativas. Aguarde alguns minutos e tente de novo.";
  return "Algo deu errado. Tente de novo.";
}

// Barra de navegação (muda se a pessoa está logada ou não)
async function montarNav() {
  const { data: { session } } = await sb.auth.getSession();
  const h = document.querySelector("header");
  h.innerHTML = '<a class="logo" href="descobrir.html">book<b>mine</b></a>';
  const nav = document.createElement("nav");
  const links = session
    ? [["Descobrir", "descobrir.html"], ["Criar clube", "criar-clube.html"], ["Perfil", "perfil.html"]]
    : [["Descobrir", "descobrir.html"], ["Entrar", "entrar.html"], ["Criar conta", "cadastro.html"]];
  links.forEach(([t, u]) => { const a = document.createElement("a"); a.textContent = t; a.href = u; nav.appendChild(a); });
  h.appendChild(nav);
  return session;
}

// Páginas que exigem login: manda para a tela de entrar se não houver sessão
async function exigirLogin() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) location.replace("entrar.html");
  return session;
}
