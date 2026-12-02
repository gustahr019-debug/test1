// src/api/times.js
import { supabase } from "./http";

const timesApi = {
  // Lista todos os times cadastrados
  listar: async () => {
    const { data, error } = await supabase
      .from("time")
      .select("*")
      .order("nome");

    if (error) throw error;
    return data;
  },

  // Lista todos os campeonatos em que um time específico está inscrito
  listarInscricoes: async (id_time) => {
    const { data, error } = await supabase
      .from("times_campeonato")
      .select(
        `
        id_times_campeonato,
        id_time,
        campeonatos (
          id_campeonato,
          nome,
          descricao,
          modalidade,
          formato,
          data_inicio,
          data_fim,
          status,
          local,
          max_times
        )
      `,
      )
      .eq("id_time", id_time);

    if (error) throw error;
    return (data || []).map((inscricao) => inscricao.campeonatos);
  },

  // Lista os times inscritos em TODOS os campeonatos
  listarInscritos: async () => {
    const { data, error } = await supabase
      .from("times_campeonato")
      .select(
        `
        *,
        time (id_time, nome, cidade),
        campeonatos (nome)
      `,
      )
      .order("id_campeonato");

    if (error) throw error;
    return data;
  },

  // Lista apenas os times inscritos em um campeonato específico
  // Lista apenas os times inscritos em um campeonato específico
  listarPorCampeonato: async (idCampeonato) => {
    const { data, error } = await supabase
      .from("times_campeonato")
      .select(
        `
        id_times_campeonato,
        id_time,
        id_campeonato,
        time (
          id_time,
          nome,
          cidade
        )
      `,
      )
      .eq("id_campeonato", idCampeonato);

    if (error) throw error;

    // Mapeia para achatar e garantir que devolvemos diretamente os dados do time com o id correto
    return (data || []).map((item) => {
      if (item.time) {
        return {
          id_time: item.time.id_time,
          nome: item.time.nome,
          cidade: item.time.cidade,
        };
      }
      return item;
    });
  },

  // Busca o time de um usuário
  buscarPorUsuario: async (idUsuario) => {
    const { data, error } = await supabase
      .from("time")
      .select("*")
      .eq("id_usuario", idUsuario)
      .order("id_time")
      .limit(1)
      .maybeSingle();

    if (error) throw error;
    return data;
  },

  // Inscreve um time num campeonato
  inscreverNoCampeonato: async (id_time, id_campeonato) => {
    const { data, error } = await supabase
      .from("times_campeonato")
      .insert({ id_time, id_campeonato })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Cria um time
  criar: async (dados) => {
    const { data, error } = await supabase
      .from("time")
      .insert(dados)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
};

export default timesApi;
