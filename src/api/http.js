// http.js
//
// Neste projeto NÃO existe um backend Express: o frontend fala direto
// com o banco de dados através do Supabase, usando a "publishable
// key" (nome antigo: "anon key") - uma chave pública, feita para ser
// usada no navegador, cujas permissões são controladas pelo próprio
// banco (veja o schema.sql na raiz deste projeto).
//
// Este arquivo continua se chamando "http.js", e continua sendo
// importado do mesmo jeito por todas as páginas (import { mensagemDeErro }
// from "../../api/http") só para não precisar mexer em mais nenhum
// arquivo fora da camada api/. O que ele faz agora é: (1) criar o
// cliente do Supabase, usado pelos outros arquivos desta pasta
// (usuarios.js, livros.js, reservas.js), e (2) continuar traduzindo
// erros para uma mensagem de texto pronta para a tela - exatamente
// o mesmo papel que tinha antes, só que lendo o erro do Supabase em
// vez do erro do axios.

import { createClient } from "@supabase/supabase-js";

// import.meta.env é como o Vite expõe variáveis de ambiente para o
// código do navegador. Só variáveis que começam com "VITE_" chegam
// até aqui (veja o arquivo .env na raiz deste projeto).
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  // Lançar o erro aqui, assim que o app sobe, deixa óbvio de cara que
  // falta configurar o .env - em vez de um erro confuso lá na frente,
  // só quando alguém tentar salvar um formulário.
  throw new Error(
    "Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY no " +
      "arquivo .env (veja as instruções no topo desse arquivo, na raiz " +
      "do projeto).",
  );
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey);

// Transforma qualquer erro de uma chamada ao Supabase numa mensagem
// de texto pronta para mostrar na tela.
//
// Quando uma consulta ao Supabase falha, o erro já vem com uma
// mensagem pronta em "error.message" (ex: quando o e-mail duplicado
// esbarra na trava do banco). Os arquivos usuarios.js e livros.js
// também usam "error.code" para reconhecer alguns erros específicos
// do PostgreSQL (ex: "23503", violação de chave estrangeira) e trocar
// por uma mensagem mais amigável antes mesmo de chegar aqui.
export function mensagemDeErro(erro) {
  if (erro?.message) {
    return erro.message;
  }
  return "Ocorreu um erro inesperado. Tente novamente.";
}
