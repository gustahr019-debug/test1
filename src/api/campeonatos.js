// src/api/campeonatos.js
import { supabase } from "./http";

const campeonatosApi = {
  // Lista todos os campeonatos e traz os times inscritos para contagem
  listar: async () => {
    const { data, error } = await supabase
      .from("campeonatos")
      .select(
        `
        *,
        times_campeonato (
          id_time
        )
      `,
      )
      .order("id_campeonato", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Lista apenas os campeonatos de um administrador específico
  listarPorAdmin: async (idUsuario) => {
    const { data, error } = await supabase
      .from("campeonatos")
      .select(
        `
        *,
        times_campeonato (
          id_time
        )
      `,
      )
      .eq("id_criador", idUsuario)
      .order("id_campeonato", { ascending: false });

    if (error) throw error;
    return data || [];
  },

  // Cria um novo campeonato
  criar: async (dados) => {
    const { data, error } = await supabase
      .from("campeonatos")
      .insert(dados)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Atualiza um campeonato existente
  atualizar: async (idCampeonato, dados) => {
    const { data, error } = await supabase
      .from("campeonatos")
      .update(dados)
      .eq("id_campeonato", idCampeonato)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

export default campeonatosApi;
