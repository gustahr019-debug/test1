import { supabase } from "./http";

const usuariosApi = {
  // =========================================================
  // LISTAR TODOS OS USUÁRIOS
  // =========================================================
  listar: async () => {
    const { data, error } = await supabase
      .from("usuario")
      .select("*")
      .order("id_usuario");

    if (error) throw error;
    return data;
  },

  // =========================================================
  // BUSCAR USUÁRIO PELO E-MAIL
  // =========================================================
  buscarPorEmail: async (email) => {
    const emailLimpo = email.trim().toLowerCase();
    const { data, error } = await supabase
      .from("usuario")
      .select("*")
      .eq("email", emailLimpo)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  // =========================================================
  // CRIAR USUÁRIO
  // =========================================================
  criar: async (dados) => {
    const emailLimpo = dados.email.trim().toLowerCase();
    console.log("Tentando criar usuário com email:", emailLimpo);

    // Verifica se o e-mail já está cadastrado
    const existente = await usuariosApi.buscarPorEmail(emailLimpo);

    if (existente) {
      throw new Error("Email já cadastrado");
    }

    const { data, error } = await supabase
      .from("usuario")
      .insert({
        nome: dados.nome.trim(),
        email: emailLimpo,
        senha: dados.senha,
        tipo: dados.tipo,
      })
      .select()
      .single();

    if (error) {
      console.error("Erro do Supabase ao inserir:", error);
      throw error;
    }

    console.log("Usuário criado com sucesso:", data);
    return data;
  },

  // =========================================================
  // LOGIN
  // =========================================================
  login: async (email, senha) => {
    const emailLimpo = email.trim().toLowerCase();
    console.log("Tentando fazer login para o email:", emailLimpo);

    const { data, error } = await supabase
      .from("usuario")
      .select("*")
      .eq("email", emailLimpo)
      .eq("senha", senha)
      .maybeSingle();

    if (error) {
      console.error("Erro do Supabase no login:", error);
      throw error;
    }

    if (!data) {
      console.warn("Nenhum usuário encontrado com esse e-mail e senha.");
      throw new Error("E-mail ou senha incorretos");
    }

    console.log("Login bem-sucedido para:", data);
    return data;
  },
};

export default usuariosApi;
