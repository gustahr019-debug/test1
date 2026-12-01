import { supabase } from "./http";

export const authApi = {
  // Registar novo utilizador no Auth e salvar os dados extras na tabela usuarios
  cadastrar: async ({ nome, email, senha }) => {
    // 1. Criar o utilizador no sistema de autenticação do Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password: senha,
    });

    if (authError) throw authError;

    const user = authData.user;
    if (user) {
      // 2. Inserir as informações adicionais na tabela "usuarios"
      const { error: perfilError } = await supabase.from("usuarios").insert([
        {
          id: user.id,
          nome,
          email,
          tipo: "usuario", // por defeito entra como utilizador normal
        },
      ]);

      if (perfilError) throw perfilError;
    }

    return authData;
  },

  // Fazer login
  login: async ({ email, senha }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: senha,
    });

    if (error) throw error;
    return data;
  },

  // Terminar sessão
  logout: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
};
