// sessao.js
// Guarda QUEM está logado neste navegador.

const CHAVE = "usuarioLogado";
const CHAVE_TIME = "time";

// Chamada depois do login. A senha NÃO é guardada.
export function salvarSessao(usuario, time) {
  // Guarda o utilizador completo na chave principal
  localStorage.setItem(CHAVE, JSON.stringify(usuario));
  localStorage.setItem("usuario", JSON.stringify(usuario)); // Mantém compatibilidade caso outro componente busque por "usuario"

  // Se houver um time, guarda-o de forma segura
  if (time) {
    const dadosTime = {
      id_time: time.id_time,
      nome: time.nome,
      cidade: time.cidade,
    };
    localStorage.setItem("time", JSON.stringify(time));
    localStorage.setItem(CHAVE_TIME, JSON.stringify(dadosTime));
  } else {
    // Se for administrador ou não tiver time, limpa os dados de time
    localStorage.removeItem("time");
    localStorage.removeItem(CHAVE_TIME);
  }
}

// Devolve o usuário logado, ou null se ninguém fez login.
export function usuarioLogado() {
  const texto = localStorage.getItem(CHAVE);
  return texto ? JSON.parse(texto) : null;
}

export function timeLogado() {
  const texto = localStorage.getItem(CHAVE_TIME);
  return texto ? JSON.parse(texto) : null;
}

// Chamada no botão "Sair".
export function sair() {
  localStorage.removeItem(CHAVE);
  localStorage.removeItem(CHAVE_TIME);
  localStorage.removeItem("usuario");
  localStorage.removeItem("time");
}

export function atualizarUsuarioSessao(usuario) {
  const atual = usuarioLogado();

  if (!atual) return;

  localStorage.setItem(
    CHAVE,
    JSON.stringify({
      ...atual,
      ...usuario,
    }),
  );
}
