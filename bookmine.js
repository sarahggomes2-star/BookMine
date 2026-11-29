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
