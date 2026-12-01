import { supabase } from "./http";

const partidasApi = {
  // Busca as partidas com os nomes dos times e dados do campeonato
  listar: async () => {
    const { data, error } = await supabase
      .from("partidas")
      .select(
        `
        *,
        time_1:id_time_1 ( id_time, nome, cidade ),
        time_2:id_time_2 ( id_time, nome, cidade ),
        campeonato:id_campeonato ( * )
      `,
      )
      .order("id_partida", { ascending: false });

    if (error) throw error;
    return data;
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
};

export default partidasApi;
