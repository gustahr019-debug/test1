// src/api/partidas.js
import { supabase } from "./http";

const partidasApi = {
  // Busca as partidas e garante os dados dos times
  listar: async () => {
    // 1. Busca as partidas
    const { data: partidasData, error: partidasError } = await supabase
      .from("partidas")
      .select("*")
      .order("id_partida", { ascending: false });

    if (partidasError) throw partidasError;
    if (!partidasData || partidasData.length === 0) return [];

    // 2. Busca todos os times para garantir o mapeamento caso a relação do Supabase falhe
    const { data: timesData } = await supabase
      .from("time")
      .select("id_time, nome, cidade");

    const mapaTimes = {};
    (timesData || []).forEach((t) => {
      mapaTimes[t.id_time] = t;
    });

    // 3. Associa os nomes corretos a cada partida
    const partidasCompletas = partidasData.map((p) => {
      return {
        ...p,
        time_1: p.time_1 ||
          mapaTimes[p.id_time_1] || { nome: `Time #${p.id_time_1}` },
        time_2: p.time_2 ||
          mapaTimes[p.id_time_2] || { nome: `Time #${p.id_time_2}` },
      };
    });

    return partidasCompletas;
  },

  criar: async (dados) => {
    const { data, error } = await supabase
      .from("partidas")
      .insert(dados)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Salva os gols/pontos da partida e finaliza o jogo
  registrarResultado: async (idPartida, gols1, gols2) => {
    const { data, error } = await supabase
      .from("partidas")
      .update({
        gols_1: Number(gols1),
        gols_2: Number(gols2),
        status: "Finalizada",
      })
      .eq("id_partida", idPartida)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Zera o placar e volta a partida para "Agendada"
  limparResultado: async (idPartida) => {
    const { data, error } = await supabase
      .from("partidas")
      .update({
        gols_1: 0,
        gols_2: 0,
        status: "Agendada",
      })
      .eq("id_partida", idPartida)
      .select()
      .single();

    if (error) throw error;
    return data;
  },
  // Exclui uma partida pelo ID
  excluir: async (idPartida) => {
    const { error } = await supabase
      .from("partidas")
      .delete()
      .eq("id_partida", idPartida);

    if (error) throw error;
    return true;
  },
};

export default partidasApi;
